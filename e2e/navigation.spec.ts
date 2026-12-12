import type { Page } from '@playwright/test';

import { AttributeItem } from '../src/types';
import { MetricFunction } from '../src/utils/shared';
import { getTestIdFromAttribute, testIds } from '../src/utils/testIds';
import { expect, test } from './index';
import { RateTabs, TracesExplorePage } from './models/TracesExplore';

test.describe('navigating app', () => {
  test('explore page should render successfully', async ({ tracesExplorePage }) => {
    await tracesExplorePage.assertMissingData();
  });
});

test('should preserve the selected attribute and service filter when drilling into duration', async ({
  tracesExplorePage,
}) => {
  const { page } = tracesExplorePage;
  await page.getByRole('button', { name: 'Include', exact: true }).first().click();
  await tracesExplorePage.assertSelectedLabel('name');

  await tracesExplorePage.clickOnREDPanelRadio('errors');
  await tracesExplorePage.assertSelectedLabel('name');
  await tracesExplorePage.clickOnREDPanelRadio('duration');

  const comparison = page.getByTestId(testIds.comparisonContainer);
  await mockComparisonWithNameFrame(page);

  const plot = page.getByTestId(testIds.durationPanel).locator('section .u-over');
  await plot.dragTo(plot, { sourcePosition: { x: 20, y: 20 }, targetPosition: { x: 100, y: 60 } });

  await tracesExplorePage.assertTabSelected('comparison');
  await tracesExplorePage.assertSelectedLabel('name');
  await expect(page).toHaveURL(/[?&]var-groupBy=name(?:&|$)/);
  await tracesExplorePage.assertAdHocFilterPopulated({
    label: 'service.name',
    scope: 'Resource',
    value: 'resource.service.name',
  });
  await expect(comparison.getByText('checkout-span', { exact: true })).toBeVisible();

  await comparison.getByRole('button', { name: 'All', exact: true }).click();
  await expect(comparison.getByText('Highest difference', { exact: true })).toBeVisible();
});

for (const attribute of ['rootName', 'rootServiceName']) {
  test(`should fall back to All when comparing Root spans grouped by ${attribute}`, async ({ tracesExplorePage }) => {
    const { page } = tracesExplorePage;
    const item = getTestIdFromAttribute({ label: attribute, scope: 'Span', value: attribute });
    await expect(page.getByText('Root spans', { exact: true })).toBeVisible();
    await page.getByTestId(testIds.breakdownContainer).getByTestId(item).click();
    await tracesExplorePage.assertSelectedLabel(attribute);

    await mockComparisonWithNameFrame(page);
    await tracesExplorePage.getTab('comparison').click();
    await tracesExplorePage.assertTabSelected('comparison');
    await tracesExplorePage.assertSelectedLabel('All');
    await expect(page).not.toHaveURL(/[?&]var-groupBy=(rootName|rootServiceName)(?:&|$)/);
    const comparison = page.getByTestId(testIds.comparisonContainer);
    await expect(comparison.getByText('Highest difference', { exact: true })).toBeVisible();
    await expect(comparison.getByTestId(item)).toHaveCount(0);
  });
}

async function mockComparisonWithNameFrame(page: Page) {
  const comparison = page.getByTestId(testIds.comparisonContainer);
  await page.route('**/api/ds/query*', async (route) => {
    if (!route.request().postData()?.includes('| compare(')) {
      return route.fallback();
    }

    await comparison.waitFor();
    const field = { name: 'Value', type: 'number', labels: { name: 'checkout-span', __meta_type: 'selection' } };
    const frame = { schema: { refId: 'A', fields: [field] }, data: { values: [[1]] } };
    await route.fulfill({ json: { results: { A: { frames: [frame] } } } });
  });
}

test.describe('ensure back button works for main actions', () => {
  test('clicking on errors panel, browser back and browser forward should work as expected', async ({
    tracesExplorePage,
  }) => {
    await assertBackAndForwardNavigationWorksForMetrics(tracesExplorePage, 'rate', 'errors');
  });

  test('clicking on duration panel, browser back and browser forward should work as expected', async ({
    tracesExplorePage,
  }) => {
    await assertBackAndForwardNavigationWorksForMetrics(tracesExplorePage, 'rate', 'duration');
  });

  test('clicking on an include button, browser back and browser forward should work as expected', async ({
    tracesExplorePage,
  }) => {
    await assertBackAndForwardNavigationWorksForFilters(tracesExplorePage, 'include');
  });

  test('clicking on an exclude button, browser back and browser forward should work as expected', async ({
    tracesExplorePage,
  }) => {
    await assertBackAndForwardNavigationWorksForFilters(tracesExplorePage, 'exclude');
  });

  test('clicking on the "Service structure" tab, browser back and browser forward should work as expected', async ({
    tracesExplorePage,
  }) => {
    await assertBackAndForwardNavigationWorksForTabs(tracesExplorePage, 'structure');
  });

  test('clicking on the "Comparison" tab, browser back and browser forward should work as expected', async ({
    tracesExplorePage,
  }) => {
    await assertBackAndForwardNavigationWorksForTabs(tracesExplorePage, 'comparison');
  });

  test('clicking on the "Traces" tab, browser back and browser forward should work as expected', async ({
    tracesExplorePage,
  }) => {
    await assertBackAndForwardNavigationWorksForTabs(tracesExplorePage, 'traceList');
  });
});

async function assertBackAndForwardNavigationWorksForMetrics(
  tracesExplorePage: TracesExplorePage,
  startMetric: MetricFunction,
  switchToMetric: MetricFunction
) {
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.assertREDPanelRadioVisible(startMetric);
  await tracesExplorePage.assertREDPanelRadioVisible(switchToMetric);

  await tracesExplorePage.assertCheckedForREDPanelRadio(startMetric);
  await tracesExplorePage.assertUnCheckedForREDPanelRadio(switchToMetric);

  await tracesExplorePage.clickOnREDPanelRadio(switchToMetric);
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.assertCheckedForREDPanelRadio(switchToMetric);
  await tracesExplorePage.assertUnCheckedForREDPanelRadio(startMetric);

  await tracesExplorePage.assertNoErrorState();

  await tracesExplorePage.page.goBack();
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.assertCheckedForREDPanelRadio(startMetric);
  await tracesExplorePage.assertUnCheckedForREDPanelRadio(switchToMetric);

  await tracesExplorePage.assertNoErrorState();

  await tracesExplorePage.page.goForward();
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.assertCheckedForREDPanelRadio(switchToMetric);
  await tracesExplorePage.assertUnCheckedForREDPanelRadio(startMetric);

  await tracesExplorePage.assertNoErrorState();
}

async function assertBackAndForwardNavigationWorksForFilters(
  tracesExplorePage: TracesExplorePage,
  toBeClicked: 'include' | 'exclude'
) {
  const serviceNameAttribute: AttributeItem = {
    label: 'service.name',
    scope: 'Resource',
    value: 'resource.service.name',
  };
  const spanNameAttribute: AttributeItem = { label: 'name', scope: 'Span', value: 'name' };
  const serviceNameTestId = getTestIdFromAttribute(serviceNameAttribute);
  const spanNameTestId = getTestIdFromAttribute(spanNameAttribute);
  // Include adds an equals filter, so the breakdown moves to the next attribute; exclude keeps it on service.name
  const [filteredLabel, filteredSelectedId, filteredNotSelectedId] =
    toBeClicked === 'include'
      ? ['name', spanNameTestId, serviceNameTestId]
      : ['resource.service.name', serviceNameTestId, spanNameTestId];

  await expect(tracesExplorePage.page.getByRole('button', { name: toBeClicked }).first()).toBeVisible();

  await tracesExplorePage.assertAdHocFilterEmpty(serviceNameAttribute);
  await tracesExplorePage.assertSelectedLabel('resource.service.name');
  await tracesExplorePage.assertSelectedAttributes(serviceNameTestId, spanNameTestId);
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.page.getByRole('button', { name: toBeClicked }).first().click();
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.assertAdHocFilterPopulated(serviceNameAttribute);
  await tracesExplorePage.assertSelectedLabel(filteredLabel);
  await tracesExplorePage.assertSelectedAttributes(filteredSelectedId, filteredNotSelectedId);

  await tracesExplorePage.page.goBack();
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.assertAdHocFilterEmpty(serviceNameAttribute);
  await tracesExplorePage.assertSelectedLabel('resource.service.name');
  await tracesExplorePage.assertSelectedAttributes(serviceNameTestId, spanNameTestId);

  await tracesExplorePage.page.goForward();
  await tracesExplorePage.assertNotLoading();

  await tracesExplorePage.assertAdHocFilterPopulated(serviceNameAttribute);
  await tracesExplorePage.assertSelectedLabel(filteredLabel);
  await tracesExplorePage.assertSelectedAttributes(filteredSelectedId, filteredNotSelectedId);
}

async function assertBackAndForwardNavigationWorksForTabs(tracesExplorePage: TracesExplorePage, tabToClick: RateTabs) {
  await tracesExplorePage.assertNotLoading();

  await assertBackAndForwardNavigationWorksForTabsInitialState(tracesExplorePage);

  await tracesExplorePage.getTab(tabToClick).click();
  await tracesExplorePage.assertNotLoading();

  await assertBackAndForwardNavigationWorksForTabsClickedState(tracesExplorePage, tabToClick);

  await tracesExplorePage.page.goBack();
  await tracesExplorePage.assertNotLoading();

  await assertBackAndForwardNavigationWorksForTabsInitialState(tracesExplorePage);

  await tracesExplorePage.page.goForward();
  await tracesExplorePage.assertNotLoading();

  await assertBackAndForwardNavigationWorksForTabsClickedState(tracesExplorePage, tabToClick);
}

async function assertBackAndForwardNavigationWorksForTabsInitialState(tracesExplorePage: TracesExplorePage) {
  await tracesExplorePage.assertTabSelected('breakdown');
  await tracesExplorePage.assertTabNotSelected('structure');
  await tracesExplorePage.assertTabNotSelected('comparison');
  await tracesExplorePage.assertTabNotSelected('traceList');

  await expect(tracesExplorePage.page.getByTestId(testIds.breakdownContainer)).toBeVisible();
  await expect(tracesExplorePage.page.getByTestId(testIds.serviceStructureContainer)).not.toBeVisible();
  await expect(tracesExplorePage.page.getByTestId(testIds.comparisonContainer)).not.toBeVisible();
  await expect(tracesExplorePage.page.getByTestId(testIds.tracesContainer)).not.toBeVisible();
}

async function assertBackAndForwardNavigationWorksForTabsClickedState(
  tracesExplorePage: TracesExplorePage,
  tabToClick: RateTabs
) {
  await tracesExplorePage.assertTabSelected(tabToClick);
  await tracesExplorePage.assertTabNotSelected('breakdown');

  await expect(tracesExplorePage.page.getByTestId(testIds.breakdownContainer)).not.toBeVisible();

  if (tabToClick === 'structure') {
    await expect(tracesExplorePage.page.getByTestId(testIds.serviceStructureContainer)).toBeVisible();
  }

  if (tabToClick === 'comparison') {
    await expect(tracesExplorePage.page.getByTestId(testIds.comparisonContainer)).toBeVisible();
  }

  if (tabToClick === 'traceList') {
    await expect(tracesExplorePage.page.getByTestId(testIds.tracesContainer)).toBeVisible();
  }
}
