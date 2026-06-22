import { test } from '@playwright/test';
import { goto, fill, click, assertVisible, waitForSpinnerToDisappear } from '../../utils';

test('login flow', async ({ page }) => {
  await goto(page, '/');
  await fill(page, '#username', 'trader');
  await fill(page, '#password', 'secret');
  await click(page, 'button[type="submit"]');
  await waitForSpinnerToDisappear(page);
  await assertVisible(page, '[data-testid="dashboard"]');
});