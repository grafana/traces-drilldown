import { appendFile, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

function env(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing ${key}`);
  }
  return value;
}

function prNumber(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value <= 0) {
    throw new Error('Invalid PR number');
  }
  return value;
}

async function request(path: string, body?: object): Promise<Response> {
  const response = await fetch(`https://api.github.com/repos/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${env('GH_TOKEN')}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
    redirect: 'error',
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    throw new Error('GitHub request failed');
  }
  return response;
}

function artifactContents(number: number) {
  return JSON.stringify({ pr_number: number });
}

async function trigger() {
  const event = JSON.parse(await readFile(env('GITHUB_EVENT_PATH'), 'utf8'));
  const file = join(env('RUNNER_TEMP'), 'pr_info.json');
  await writeFile(file, artifactContents(prNumber(event.number)));
}

async function findArtifact() {
  const response = await request(`${env('SOURCE')}/actions/runs/${env('RUN_ID')}/artifacts?name=pr_info`);
  const data = await response.json();
  if (data.total_count !== 1 || data.artifacts[0]?.expired !== false) {
    console.error('No usable PR artifact. Check for an existing port before reapplying "port downstream".');
    throw new Error('Missing, ambiguous or expired PR artifact');
  }
  await appendFile(env('GITHUB_OUTPUT'), 'found=true\n');
}

async function readArtifactNumber(): Promise<number> {
  const directory = join(env('RUNNER_TEMP'), 'port-input');
  const entries = await readdir(directory, { withFileTypes: true });
  if (entries.length !== 1 || entries[0].name !== 'pr_info.json' || !entries[0].isFile()) {
    throw new Error('Expected only a regular pr_info.json file');
  }
  const contents = await readFile(join(directory, 'pr_info.json'), 'utf8');
  const number = prNumber(JSON.parse(contents)?.pr_number);
  // Match the trigger's exact output, including the absence of duplicate keys.
  if (contents !== artifactContents(number)) {
    throw new Error('Expected exactly one PR number');
  }
  return number;
}

async function validate() {
  const number = await readArtifactNumber();
  const source = env('SOURCE');
  const response = await request(`${source}/pulls/${number}`);
  const pr = await response.json();
  const id = Number(env('REPO_ID'));
  if (
    pr.number === number &&
    pr.merged === true &&
    pr.base.ref === 'main' &&
    pr.base.repo.id === id &&
    pr.base.repo.full_name === source &&
    pr.base.repo.private === false &&
    pr.head.repo?.id === id &&
    pr.labels.some((item: { name: string }) => item.name === 'port downstream')
  ) {
    await appendFile(env('GITHUB_OUTPUT'), `number=${number}\n`);
  }
}

async function dispatch() {
  const repo = env('DESTINATION');
  if (!/^grafana\/[a-z0-9][a-z0-9._-]*$/i.test(repo) || repo.toLowerCase() === env('SOURCE').toLowerCase()) {
    throw new Error('Invalid destination');
  }
  await request(`${repo}/actions/workflows/port-from-oss.yml/dispatches`, {
    ref: 'main',
    inputs: { pr_number: env('PR_NUMBER') },
  });
}

const commands = new Map<string, () => Promise<void>>([
  ['trigger', trigger],
  ['artifact', findArtifact],
  ['validate', validate],
  ['dispatch', dispatch],
]);
const command = commands.get(process.argv[2]);
if (!command) {
  throw new Error('Unknown port command');
}
try {
  await command();
} catch {
  console.error(`Port step failed: ${process.argv[2]}`);
  process.exitCode = 1;
}
