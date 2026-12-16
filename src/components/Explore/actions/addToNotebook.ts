import { BusEventWithPayload, rangeUtil, type DateTime } from '@grafana/data';
import { config, getDataSourceSrv } from '@grafana/runtime';
import { sceneGraph, SceneDataNode, type VizPanel } from '@grafana/scenes';
import { type Panel } from '@grafana/schema';

import { getCurrentStep } from 'utils/utils';

import { getPanelData } from './addToDashboard';
import { type AlertPanelTarget } from './createAlert/getPanelDataForAlert';

export const ADD_TO_NOTEBOOK_COMPONENT_ID = 'grafana/add-to-notebook-form/v2';

export interface NotebookCapture {
  panel: Panel;
  capturedTimeRange: { from: string; to: string; timeZone?: string; fiscalYearStartMonth?: number };
}

export interface AddToNotebookFormProps {
  onClose: () => void;
  buildPanel: () => Panel;
  capturedTimeRange: NotebookCapture['capturedTimeRange'];
}

export function cloneNotebookPanel(panel: Panel): Panel {
  return JSON.parse(JSON.stringify(panel));
}

function captureBound(raw: DateTime | string, resolved: DateTime): string {
  if (rangeUtil.isRelativeTime(raw)) {
    return String(raw);
  }
  return (typeof raw === 'string' ? resolved : raw).toISOString();
}

export class EventOpenAddToNotebook extends BusEventWithPayload<NotebookCapture> {
  public static readonly type = 'open-add-to-notebook';
}

export function canAddToNotebook(): boolean {
  const permissions = config.bootData.user.permissions;
  return Boolean(permissions?.['notebooks:create'] || permissions?.['notebooks:write']);
}

function getNotebookTileData(vizPanel: VizPanel, targets?: AlertPanelTarget[]) {
  if (
    vizPanel.state.pluginId !== 'timeseries' ||
    !(vizPanel.state.$data instanceof SceneDataNode) ||
    targets?.length !== 1 ||
    targets[0].queryType !== 'traceql' ||
    typeof targets[0].query !== 'string'
  ) {
    return undefined;
  }
  const { panel, range } = getPanelData(vizPanel, targets);
  const panelTargets = panel.targets;
  const query = panelTargets?.[0]?.query;
  const datasource = panel.datasource;
  if (
    !panelTargets?.length ||
    typeof query !== 'string' ||
    !query.trim() ||
    /\$\{[^}]+\}/.test(query) ||
    typeof datasource !== 'object' ||
    datasource?.type !== 'tempo' ||
    !datasource.uid ||
    datasource.uid.startsWith('$')
  ) {
    return undefined;
  }
  // The dashboard adapter assumes Tempo. Verify the selected UID still resolves to that plugin.
  const settings = getDataSourceSrv().getInstanceSettings(datasource.uid);
  if (settings?.type !== 'tempo' || settings.uid !== datasource.uid) {
    return undefined;
  }
  return { panel, range };
}

export function isNotebookTile(vizPanel: VizPanel, targets?: AlertPanelTarget[]): boolean {
  return Boolean(getNotebookTileData(vizPanel, targets));
}

export function captureNotebookTile(vizPanel: VizPanel, targets?: AlertPanelTarget[]): NotebookCapture | undefined {
  const data = getNotebookTileData(vizPanel, targets);
  if (!data) {
    return undefined;
  }
  const { panel, range } = data;
  const notebookPanel = cloneNotebookPanel(panel);
  // Breakdown synchronizes the axis across tiles. A standalone chart should scale to its own series.
  delete notebookPanel.fieldConfig?.defaults?.max;
  const timeRange = sceneGraph.getTimeRange(vizPanel);
  const timeZone = timeRange.getTimeZone();
  const step = getCurrentStep(vizPanel);
  if (step !== undefined) {
    for (const target of notebookPanel.targets ?? []) {
      target.step = step;
    }
  }
  return {
    panel: notebookPanel,
    capturedTimeRange: {
      from: captureBound(range.raw.from, range.from),
      to: captureBound(range.raw.to, range.to),
      timeZone: !timeZone || timeZone === 'browser' ? Intl.DateTimeFormat().resolvedOptions().timeZone : timeZone,
      fiscalYearStartMonth: timeRange.state.fiscalYearStartMonth,
    },
  };
}
