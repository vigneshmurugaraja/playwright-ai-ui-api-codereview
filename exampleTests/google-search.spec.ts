import { expect, test } from '@playwright/test';
import { GoogleHomePage } from '../../pages/example/googleHomePage';

test.use({ httpCredentials: undefined });
test.describe('Google search', () => {
  test.skip('should return results for a standard user search', async ({ browser }) => {
    // create a context that does NOT include global http credentials
    const context = await browser.newContext(); // no httpCredentials here
    const page = await context.newPage();
    try {
      const google = new GoogleHomePage(page);
      await google.goto();
      await google.acceptConsentIfPresent();
      await expect(page).toHaveURL(/google\.com/);
    } finally {
      await context.close();
    }
  });
});
