import type { DataFrame } from '@grafana/data';

import {
  ALL,
  ALWAYS_DURATION_KEYS,
  ALWAYS_QUOTED_KEYS,
  KEYWORD_KIND_VALUES,
  KEYWORD_STATUS_VALUES,
  MetricFunction,
  VAR_FILTERS_EXPR,
  VAR_DURATION_PERCENTILES_EXPR,
} from '../../../utils/shared';
import {
  formatLabelValue,
  getLabelValue,
  getRawLabelValue,
  toEscapedValue,
  toLabelValueType,
} from '../../../utils/utils';

interface QueryOptions {
  metric: MetricFunction;
  extraFilters?: string;
  groupByKey?: string;
  sample?: boolean;
  /**
   * When grouping without pinning a value, TraceQL needs `key != nil` so spans missing that attribute are excluded.
   * When extraFilters already fixes the attribute (e.g. `key=value`), that predicate is redundant — set to false.
   */
  appendGroupByNilGuard?: boolean;
}

export function generateMetricsQuery({
  metric,
  groupByKey,
  extraFilters,
  sample = false,
  appendGroupByNilGuard = true,
}: QueryOptions) {
  // Generate span set filters
  let filters = `${VAR_FILTERS_EXPR}`;

  if (metric === 'errors') {
    filters += ' && status=error';
  }

  if (extraFilters) {
    filters += ` && ${extraFilters}`;
  }

  if (groupByKey && groupByKey !== ALL && appendGroupByNilGuard) {
    filters += ` && ${groupByKey} != nil`;
  }

  // Generate metrics function
  let metricFn = 'rate()';
  switch (metric) {
    case 'errors':
      metricFn = 'rate()';
      break;
    case 'duration':
      metricFn = `quantile_over_time(duration, ${VAR_DURATION_PERCENTILES_EXPR})`;
      break;
  }

  // Generate group by section
  let groupByAttrs = [];
  if (groupByKey && groupByKey !== ALL) {
    groupByAttrs.push(groupByKey);
  }

  const groupBy = groupByAttrs.length ? `by(${groupByAttrs.join(', ')})` : '';

  const sampleStr = sample ? ' with(sample=true)' : '';

  return `{${filters}} | ${metricFn} ${groupBy}${sampleStr}`;
}

/** TraceQL metrics query for one breakdown tile (group-by attribute + series value), or aggregate when group-by is unset / All. */
export function generateMetricsQueryForBreakdownTile(
  metric: MetricFunction,
  groupByAttribute: string,
  frame: DataFrame
): { query: string; supportsNotebookCapture: boolean } {
  if (!groupByAttribute || groupByAttribute === ALL) {
    return { query: generateMetricsQuery({ metric }), supportsNotebookCapture: false };
  }

  const typedValue = getBreakdownTileValue(frame, groupByAttribute);
  // Existing actions can use a display label. Notebook capture needs an unambiguous TraceQL value.
  const value = typedValue ?? formatLabelValue(getLabelValue(frame, groupByAttribute));
  return {
    query: generateMetricsQuery({
      metric,
      groupByKey: groupByAttribute,
      extraFilters: `${groupByAttribute}=${value}`,
      appendGroupByNilGuard: false,
    }),
    supportsNotebookCapture: typedValue !== undefined,
  };
}

function getBreakdownTileValue(frame: DataFrame, attribute: string): string | undefined {
  const rawValue = getRawLabelValue(frame, attribute);
  if (rawValue == null) {
    return undefined;
  }

  const quoted = rawValue.startsWith('"');
  let value = rawValue;
  if (quoted) {
    try {
      const decoded: unknown = JSON.parse(rawValue);
      if (typeof decoded !== 'string') {
        return undefined;
      }
      value = decoded;
    } catch {
      return undefined;
    }
  }

  const keywords =
    attribute === 'status' || attribute === 'span:status'
      ? KEYWORD_STATUS_VALUES
      : attribute === 'kind' || attribute === 'span:kind'
        ? KEYWORD_KIND_VALUES
        : undefined;
  if (keywords) {
    return keywords.has(value) ? toEscapedValue(toLabelValueType('keyword', value), value) : undefined;
  }
  if (ALWAYS_DURATION_KEYS.has(attribute)) {
    return /[a-zµ]/.test(value) && toLabelValueType('duration', value) === 'bare' ? value : undefined;
  }
  if ((quoted || ALWAYS_QUOTED_KEYS.has(attribute)) && !value.includes('$')) {
    return toEscapedValue(toLabelValueType('string', value), value);
  }
  return undefined;
}

export function getMetricsTempoQuery(options: QueryOptions) {
  return {
    refId: 'A',
    query: generateMetricsQuery(options),
    queryType: 'traceql',
    tableType: 'spans',
    limit: 100,
    spss: 10,
    filters: [],
  };
}
