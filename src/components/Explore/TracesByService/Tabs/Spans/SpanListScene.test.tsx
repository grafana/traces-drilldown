import React from 'react';
import { render, screen } from '@testing-library/react';
import { FieldType, LoadingState, PanelData, getDefaultTimeRange, toDataFrame } from '@grafana/data';
import { SceneDataNode, SceneFlexItem, sceneGraph } from '@grafana/scenes';
import { ErrorStateScene } from 'components/states/ErrorState/ErrorStateScene';
import { SpanListScene } from './SpanListScene';
import { SpansScene } from './SpansScene';
import { testIds } from 'utils/testIds';

jest.mock('utils/utils', () => ({
  getSpanListColumnsVariable: () => ({ getValue: () => [], useState: () => ({}) }),
  getTraceByServiceScene: () => ({ useState: () => ({ attributes: [] }) }),
}));
jest.mock('components/Explore/AttributesSidebar', () => ({ AttributesSidebar: () => null }));

describe('trace list highlight anchor', () => {
  it('should anchor the list content on an element with a layout box', () => {
    const body = { Component: () => <div>Trace table</div> };
    const model = { useState: () => ({ body }) } as unknown as SpansScene;
    render(<SpansScene.Component model={model} />);

    const anchor = screen.getByTestId(testIds.tracesContainer);
    expect(anchor).toContainElement(screen.getByText('Trace table'));
    expect(getComputedStyle(anchor).display).not.toBe('contents');
    expect(screen.getAllByTestId(testIds.tracesContainer)).toHaveLength(1);
  });
});

describe('SpanListScene data states', () => {
  const panelData = (state: LoadingState, extra: Partial<PanelData> = {}): PanelData => ({
    state,
    series: [],
    timeRange: getDefaultTimeRange(),
    ...extra,
  });

  const setup = () => {
    const source = new SceneDataNode({ data: panelData(LoadingState.Loading) });
    const list = new SpanListScene({});
    new SceneFlexItem({ $data: source, body: new SceneFlexItem({ body: list }) }).activate();
    list.activate();
    return { source, list };
  };

  const errorMessage = (list: SpanListScene) => sceneGraph.findDescendents(list, ErrorStateScene)[0]?.state.message;

  it('should show the query error when the query fails', () => {
    const { source, list } = setup();

    source.setState({ data: panelData(LoadingState.Error, { errors: [{ message: 'context canceled' }] }) });

    expect(list.state.dataState).toBe('error');
    expect(errorMessage(list)).toBe('context canceled');
  });

  it('should replace the error with results when a later query succeeds', () => {
    const { source, list } = setup();
    source.setState({ data: panelData(LoadingState.Error, { errors: [{ message: 'context canceled' }] }) });

    source.setState({
      data: panelData(LoadingState.Done, {
        series: [toDataFrame({ fields: [{ name: 'traceIdHidden', type: FieldType.string, values: ['abc'] }] })],
      }),
    });

    expect(list.state.dataState).toBe('done');
  });
});
