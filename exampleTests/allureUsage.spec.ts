import { test, expect } from '../fixtures';
import {
  describeTest,
  step,
  link,
  attachScreenshot,
  attachJson,
  apiGet,
} from '../utils';

test.describe('Allure reporting examples', () => {
  test('trade submission appears in dashboard @smoke', async ({ authPage }) => {
    await describeTest({
      feature: 'Trading',
      story: 'Deal Capture',
      severity: 'critical',
      owner: 'Vignesh Murugaraja',
      tags: ['smoke', 'ui'],
      description: 'Verifies a submitted trade is visible on the dashboard.',
    });
    await link('https://jira.example.com/browse/TRD-101', 'TRD-101', 'tms');

    await step('Open dashboard', async () => {
      await authPage.goto('/');
      await expect(authPage.locator('[data-testid="dashboard"]')).toBeVisible();
    });

    await step('Capture dashboard state', async () => {
      await attachScreenshot(authPage, 'dashboard');
    });
  });

  test('API returns trades @api', async ({ apiContext }) => {
    await describeTest({ feature: 'Trading API', severity: 'normal', tags: ['api'] });

    const trades = await step('GET /trades', async () =>
      apiGet<unknown[]>(apiContext, '/trades')
    );

    await attachJson('trades-response', trades);
    expect(Array.isArray(trades)).toBeTruthy();
  });
});