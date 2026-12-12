import { testIds } from '../src/utils/testIds';
import { expect, test } from './index';
import { gte } from 'semver';

test.describe('components', () => {
  test('in header are visible', async ({ tracesExplorePage, selectors }) => {
    await expect(tracesExplorePage.page.getByText('Data source')).toBeVisible();
    await expect(tracesExplorePage.page.getByTestId('plugin-info-button')).toBeVisible();
    // Toolbar time picker only — seeker also mounts TimeRangeInput with the same test id
    await expect(tracesExplorePage.page.getByRole('button', { name: /Time range selected/ })).toBeVisible();
    await expect(tracesExplorePage.getByGrafanaSelector(selectors.components.RefreshPicker.runButtonV2)).toBeVisible();
    await expect(
      tracesExplorePage.getByGrafanaSelector(selectors.components.RefreshPicker.intervalButtonV2)
    ).toBeVisible();
  });

  test('in filters bar are visible', async ({ tracesExplorePage }) => {
    await expect(tracesExplorePage.page.getByText('Root spans')).toBeVisible();
    await expect(tracesExplorePage.page.getByText('All spans')).toBeVisible();
    await expect(tracesExplorePage.page.getByRole('combobox').first()).toBeVisible();
  });

  test('for RED metrics are visible', async ({ tracesExplorePage, selectors }) => {
    await expect(tracesExplorePage.page.getByText('Span rate')).toBeVisible({ timeout: 20000 });
    await expect(
      tracesExplorePage.getByGrafanaSelector(selectors.components.Panels.Panel.title('')).locator('canvas')
    ).toBeVisible({
      timeout: 20000,
    });
    await expect(
      tracesExplorePage
        .getByGrafanaSelector(selectors.components.Panels.Panel.title('Histogram by duration'))
        .locator('canvas')
    ).toBeVisible({
      timeout: 20000,
    });
  });

  test('for tabs are visible', async ({ tracesExplorePage }) => {
    await expect(tracesExplorePage.getTab('breakdown')).toBeVisible();
    await expect(tracesExplorePage.getTab('structure')).toBeVisible();
    await expect(tracesExplorePage.getTab('comparison')).toBeVisible();
    await expect(tracesExplorePage.getTab('traceList')).toBeVisible();
  });

  test('for breakdown tab are visible', async ({ tracesExplorePage }) => {
    await expect(tracesExplorePage.page.getByText('Attributes are ordered by')).toBeVisible();
    await expect(tracesExplorePage.page.getByRole('tab', { name: 'Favorites' })).toBeVisible();
    await expect(tracesExplorePage.page.getByRole('tab', { name: 'All' })).toBeVisible();
    await expect(tracesExplorePage.page.getByRole('tab', { name: 'Resource' })).toBeVisible();
    await expect(tracesExplorePage.page.getByRole('tab', { name: 'Span' })).toBeVisible();

    await expect(tracesExplorePage.page.getByTitle('service.name')).toBeVisible();

    await expect(tracesExplorePage.page.getByText('View', { exact: true })).toBeVisible();
    await expect(tracesExplorePage.page.getByLabel('Single')).toBeVisible();
    await expect(tracesExplorePage.page.getByLabel('Grid')).toBeVisible();
    await expect(tracesExplorePage.page.getByLabel('Rows')).toBeVisible();

    // Breakdown grid filter (ByFrameRepeater); debounced ~250ms before panels re-render.
    const breakdownPanelSearch = tracesExplorePage.page.locator('#searchFieldInput');
    await expect(breakdownPanelSearch).toBeVisible({ timeout: 20000 });
    await breakdownPanelSearch.fill('mythical');
    await expect(
      tracesExplorePage.page.locator('#trace-exploration').getByText('mythical-server', { exact: true })
    ).toBeVisible({
      timeout: 20000,
    });
  });

  test('should keep the Resource section selected when changing trace columns', async ({ tracesExplorePage }) => {
    const { page } = tracesExplorePage;
    // The table does not render columns that are too far outside the viewport.
    await page.setViewportSize({ width: 1920, height: 900 });
    await tracesExplorePage.getTab('traceList').click();
    const list = page.getByTestId(testIds.tracesContainer);
    const resource = list.getByRole('tab', { name: 'Resource', exact: true });
    await resource.click();

    // Grafana's visible checkmark covers the input, so click its wrapping label.
    const checkboxLabel = list.getByTitle('service.name', { exact: true }).locator('label');
    const checkbox = checkboxLabel.getByRole('checkbox');
    const column = list.getByRole('columnheader', { name: /^(resource\.)?service\.name$/ });
    await expect(column).toHaveCount(0);
    await checkboxLabel.click();
    await expect(page).toHaveURL(/[?&]var-spanListColumns=resource\.service\.name(?:&|$)/);
    await expect(column).toBeVisible();
    await expect(resource).toHaveAttribute('aria-selected', 'true');
    await expect(checkbox).toBeChecked();

    await checkboxLabel.click();
    await expect(page).not.toHaveURL(/[?&]var-spanListColumns=resource\.service\.name(?:&|$)/);
    await expect(column).toHaveCount(0);
    await expect(checkbox).not.toBeChecked();
    await expect(resource).toHaveAttribute('aria-selected', 'true');
  });

  test('pathfinder test ids are available', async ({ tracesExplorePage, grafanaVersion, selectors }) => {
    // https://github.com/grafana/grafana/pull/131243
    if (!gte(grafanaVersion, '13.3.0-32698776838')) {
      return;
    }

    // https://github.com/grafana/traces-drilldown/issues/844
    await expect(tracesExplorePage.page.getByTestId(testIds.primarySignalOptionRootSpans)).toBeVisible();
    await expect(tracesExplorePage.page.getByTestId(testIds.primarySignalOptionAllSpans)).toBeVisible();
    await expect(tracesExplorePage.page.getByTestId(testIds.primarySignalOptionServerSpans)).not.toBeVisible();
    await expect(tracesExplorePage.page.getByTestId(testIds.primarySignalOptionConsumerSpans)).not.toBeVisible();
    await expect(tracesExplorePage.page.getByTestId(testIds.primarySignalOptionDatbaseCalls)).not.toBeVisible();
  });
});
