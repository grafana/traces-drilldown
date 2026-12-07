import React from 'react';

import { css } from '@emotion/css';
import { GrafanaTheme2, toOption } from '@grafana/data';
import { Trans } from '@grafana/i18n';
import { SceneComponentProps, SceneFlexItem, SceneObject, SceneObjectBase, SceneObjectState } from '@grafana/scenes';
import { Stack, useStyles2 } from '@grafana/ui';
import { AttributesSidebar } from 'components/Explore/AttributesSidebar';
import { SpanListScene } from 'components/Explore/TracesByService/Tabs/Spans/SpanListScene';
import { reportAppInteraction, USER_EVENTS_PAGES, USER_EVENTS_ACTIONS } from 'utils/analytics';
import { MIN_PANEL_HEIGHT } from 'utils/shared';
import { testIds } from 'utils/testIds';
import { getMetricVariable, getSpanListColumnsVariable, getTraceByServiceScene } from 'utils/utils';

export interface SpansSceneState extends SceneObjectState {
  body?: SceneObject;
}

export class SpansScene extends SceneObjectBase<SpansSceneState> {
  constructor(state: Partial<SpansSceneState>) {
    super({ ...state });

    this.addActivationHandler(this._onActivate.bind(this));
  }

  private _onActivate() {
    this._subs.add(
      getTraceByServiceScene(this).subscribeToState((newState, prevState) => {
        if (newState.$data?.state.key !== prevState.$data?.state.key) {
          this.updateBody();
        }
      })
    );

    this._subs.add(
      getMetricVariable(this).subscribeToState((newState, prevState) => {
        if (newState.value !== prevState.value) {
          this.updateBody();
        }
      })
    );

    this.updateBody();
  }

  private updateBody() {
    this.setState({ body: new SpanListScene({}) });
  }

  public onChange = (columns: string[]) => {
    const variable = getSpanListColumnsVariable(this);
    if (variable.getValue() === columns) {
      return;
    }
    variable.changeValueTo(columns);
    reportAppInteraction(
      USER_EVENTS_PAGES.analyse_traces,
      USER_EVENTS_ACTIONS.analyse_traces.span_list_columns_changed,
      { columns }
    );
  };

  public static Component = ({ model }: SceneComponentProps<SpansScene>) => {
    const { body } = model.useState();
    const styles = useStyles2(getStyles);
    const { attributes } = getTraceByServiceScene(model).useState();
    const columns = getSpanListColumnsVariable(model);
    columns.useState();

    if (!body) {
      return null;
    }

    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.description}>
            <Trans i18nKey="span-list-scene.description">View a list of spans for the current set of filters.</Trans>
          </div>
        </div>
        <div className={styles.content} data-testid={testIds.tracesContainer}>
          <Stack direction="row" gap={2} width="100%">
            <AttributesSidebar
              model={model}
              options={attributes?.map((attribute) => toOption(attribute)) ?? []}
              selected={columns.getValue() as string[]}
              onAttributeChange={(values) => model.onChange(values ?? [])}
              showFavorites
              isMulti
            />
            <body.Component model={body} />
          </Stack>
        </div>
      </div>
    );
  };
}

export function buildSpansScene() {
  return new SceneFlexItem({
    body: new SpansScene({}),
  });
}

const getStyles = (theme: GrafanaTheme2) => {
  return {
    container: css({
      display: 'contents',

      '[role="cell"] > div': {
        display: 'flex',
        width: '100%',
      },

      '.cell-link-wrapper': {
        display: 'flex',
        gap: '4px',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',

        a: {
          padding: 4,
          fontSize: 0,

          ':hover': {
            background: theme.colors.background.secondary,
          },
        },
      },

      '.cell-link': {
        color: theme.colors.text.link,
        cursor: 'pointer',
        maxWidth: '300px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',

        ':hover': {
          textDecoration: 'underline',
        },
      },
    }),
    description: css({
      fontSize: theme.typography.body.fontSize,
      padding: `${theme.spacing(1)} 0 ${theme.spacing(2)} 0`,
    }),
    header: css({
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '10px',
    }),
    content: css({
      flexGrow: 1,
      display: 'flex',
      paddingTop: theme.spacing(0),
      height: 'calc(100vh - 550px)',
      minHeight: MIN_PANEL_HEIGHT,
    }),
  };
};
