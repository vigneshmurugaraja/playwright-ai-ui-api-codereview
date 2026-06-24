import { test } from '@playwright/test';
import {
  // actions
  click,
  clickByRole,
  doubleClick,
  rightClick,
  fill,
  typeSlowly,
  clearField,
  check,
  uncheck,
  hover,
  dragAndDrop,
  uploadFile,
  focus,
  scrollIntoView,
  // waits
  waitForVisible,
  waitForHidden,
  waitForEnabled,
  waitForText,
  waitForUrl,
  waitForNetworkIdle,
  waitForSpinnerToDisappear,
  // assertions
  assertVisible,
  assertHidden,
  assertText,
  assertContainsText,
  assertValue,
  assertEnabled,
  assertDisabled,
  assertChecked,
  assertCount,
  assertUrl,
  assertTitle,
  assertAttribute,
  // navigation
  goto,
  reload,
  goBack,
  goForward,
  getCurrentUrl,
  // dropdowns
  selectByValue,
  selectByLabel,
  selectByIndex,
  getSelectedOption,
  selectCustomOption,
  // tables
  getRowCount,
  getCellText,
  getColumnValues,
  findRowByText,
  clickRowAction,
  // frames
  getFrame,
  clickInFrame,
  fillInFrame,
  // files
  downloadFile,
  uploadViaChooser,
  // keyboard
  pressKey,
  pressEnter,
  pressEscape,
  pressTab,
  selectAll,
  copy,
  paste,
  // network
  waitForResponse,
  mockResponse,
  blockRequests,
  // storage
  setLocalStorage,
  getLocalStorage,
  clearLocalStorage,
  clearCookies,
  // screenshots
  captureFullPage,
  captureElement,
  // retry
  retry,
  // dates
  formatDate,
  addDays,
  today,
  isoDate,
  // strings
  randomString,
  randomEmail,
  normalizeWhitespace,
  extractNumbers,
  // logger
  logger,
} from '../../utils';

/**
 * REFERENCE EXAMPLE — demonstrates every utility function.
 * Selectors below are illustrative; adapt them to the app under test.
 * Not all blocks will pass against a real site — this is a usage catalogue.
 */
test('utility functions usage catalogue', async ({ page }) => {
  // ─────────────────────────────────────────────
  // NAVIGATION
  // ─────────────────────────────────────────────
  logger.step('Navigation utilities');
  await goto(page, '/');
  await reload(page);
  await goBack(page);
  await goForward(page);
  const url = await getCurrentUrl(page);
  logger.info(`Current URL: ${url}`);

  // ─────────────────────────────────────────────
  // STORAGE & COOKIES (good for test setup/teardown)
  // ─────────────────────────────────────────────
  logger.step('Storage utilities');
  await clearCookies(page);
  await clearLocalStorage(page);
  await setLocalStorage(page, 'theme', 'dark');
  const theme = await getLocalStorage(page, 'theme');
  logger.info(`Stored theme: ${theme}`);

  // ─────────────────────────────────────────────
  // NETWORK (mock/intercept before triggering actions)
  // ─────────────────────────────────────────────
  logger.step('Network utilities');
  await mockResponse(page, '**/api/profile', { name: 'Test Trader' });
  await blockRequests(page, '**/analytics/**');

  // ─────────────────────────────────────────────
  // STRING & DATA HELPERS (build dynamic test data)
  // ─────────────────────────────────────────────
  logger.step('String/data utilities');
  const username = `trader_${randomString(6)}`;
  const email = randomEmail('stanwell.com');
  logger.info(`Generated user: ${username} / ${email}`);

  // ─────────────────────────────────────────────
  // ACTIONS — input fields
  // ─────────────────────────────────────────────
  logger.step('Action utilities');
  await fill(page, '#username', username);
  await typeSlowly(page, '#search', 'energy', 80);
  await clearField(page, '#search');
  await focus(page, '#username');
  await scrollIntoView(page, '#footer');

  // ─────────────────────────────────────────────
  // KEYBOARD
  // ─────────────────────────────────────────────
  logger.step('Keyboard utilities');
  await selectAll(page);
  await copy(page);
  await pressTab(page);
  await paste(page);
  await pressKey(page, 'ArrowDown');
  await pressEscape(page);

  // ─────────────────────────────────────────────
  // ACTIONS — clicks
  // ─────────────────────────────────────────────
  await click(page, 'button[type="submit"]');
  await clickByRole(page, 'button', 'Login');
  await doubleClick(page, '#grid-cell');
  await rightClick(page, '#context-target');
  await hover(page, '#menu-trigger');

  // ─────────────────────────────────────────────
  // CHECKBOXES / RADIO
  // ─────────────────────────────────────────────
  await check(page, '#accept-terms');
  await assertChecked(page, '#accept-terms');
  await uncheck(page, '#newsletter');

  // ─────────────────────────────────────────────
  // DROPDOWNS (native + custom)
  // ─────────────────────────────────────────────
  logger.step('Dropdown utilities');
  await selectByValue(page, '#market', 'NSW');
  await selectByLabel(page, '#market', 'Queensland');
  await selectByIndex(page, '#market', 0);
  const selected = await getSelectedOption(page, '#market');
  logger.info(`Selected market: ${selected}`);
  await selectCustomOption(page, '#region-trigger', 'South Australia');

  // ─────────────────────────────────────────────
  // DRAG & DROP / FILE UPLOAD
  // ─────────────────────────────────────────────
  await dragAndDrop(page, '#item-1', '#dropzone');
  await uploadFile(page, '#file-input', 'tests/fixtures/sample.csv');
  await uploadViaChooser(page, '#upload-button', 'tests/fixtures/report.pdf');

  // ─────────────────────────────────────────────
  // WAITS (deterministic synchronization)
  // ─────────────────────────────────────────────
  logger.step('Wait utilities');
  await waitForSpinnerToDisappear(page);
  await waitForVisible(page, '[data-testid="dashboard"]');
  await waitForEnabled(page, '#confirm-button');
  await waitForText(page, '#status', 'Connected');
  await waitForUrl(page, /dashboard/);
  await waitForNetworkIdle(page);
  await waitForHidden(page, '#toast-message');

  // ─────────────────────────────────────────────
  // NETWORK — wait for a real response
  // ─────────────────────────────────────────────
  await Promise.all([
    waitForResponse(page, '/api/trades'),
    click(page, '#load-trades'),
  ]);

  // ─────────────────────────────────────────────
  // TABLES
  // ─────────────────────────────────────────────
  logger.step('Table utilities');
  const rowCount = await getRowCount(page, '#trades-table');
  logger.info(`Trade rows: ${rowCount}`);
  const firstCell = await getCellText(page, '#trades-table', 0, 1);
  logger.info(`First trade ID: ${firstCell}`);
  const prices = await getColumnValues(page, '#trades-table', 3);
  logger.info(`Prices: ${prices.join(', ')}`);
  const row = await findRowByText(page, '#trades-table', 'TRD-1001');
  await assertVisible(page, '#trades-table');
  await clickRowAction(page, '#trades-table', 'TRD-1001', 'button.edit');

  // ─────────────────────────────────────────────
  // IFRAMES
  // ─────────────────────────────────────────────
  logger.step('Frame utilities');
  const frame = getFrame(page, '#payment-iframe');
  await frame.locator('#card-number').isVisible();
  await fillInFrame(page, '#payment-iframe', '#card-number', '4111111111111111');
  await clickInFrame(page, '#payment-iframe', '#pay-now');

  // ─────────────────────────────────────────────
  // ASSERTIONS
  // ─────────────────────────────────────────────
  logger.step('Assertion utilities');
  await assertVisible(page, '[data-testid="dashboard"]');
  await assertHidden(page, '#login-form');
  await assertText(page, '#welcome', `Welcome, ${username}`);
  await assertContainsText(page, '#summary', 'Total');
  await assertValue(page, '#username', username);
  await assertEnabled(page, '#submit');
  await assertDisabled(page, '#cancel');
  await assertCount(page, '.notification', 3);
  await assertUrl(page, /dashboard/);
  await assertTitle(page, /Stanwell Trading/);
  await assertAttribute(page, '#logo', 'alt', 'Stanwell');

  // ─────────────────────────────────────────────
  // DATE HELPERS
  // ─────────────────────────────────────────────
  logger.step('Date utilities');
  const now = today();
  const tomorrow = addDays(now, 1);
  logger.info(`Today: ${formatDate(now)} | ISO: ${isoDate(now)}`);
  logger.info(`Tomorrow ISO: ${isoDate(tomorrow)}`);
  await fill(page, '#settlement-date', isoDate(tomorrow));

  // ─────────────────────────────────────────────
  // STRING POST-PROCESSING
  // ─────────────────────────────────────────────
  const rawText = (await page.locator('#balance').textContent()) ?? '';
  const clean = normalizeWhitespace(rawText);
  const amounts = extractNumbers(clean);
  logger.info(`Balance amounts: ${amounts.join(', ')}`);

  // ─────────────────────────────────────────────
  // RETRY (wrap flaky operations)
  // ─────────────────────────────────────────────
  logger.step('Retry utility');
  await retry(
    async () => {
      await click(page, '#refresh');
      await assertText(page, '#status', 'Up to date');
    },
    3,
    1000
  );

  // ─────────────────────────────────────────────
  // FILE DOWNLOAD
  // ─────────────────────────────────────────────
  logger.step('File download utility');
  const savedPath = await downloadFile(page, '#export-csv', 'downloads');
  logger.info(`Downloaded to: ${savedPath}`);

  // ─────────────────────────────────────────────
  // SCREENSHOTS
  // ─────────────────────────────────────────────
  logger.step('Screenshot utilities');
  await captureElement(page, '#trades-table', 'trades-table');
  await captureFullPage(page, 'dashboard-final');

  logger.success('All utility functions demonstrated.');

  // Avoid unused-variable lint for illustrative locals.
  void url;
  void theme;
  void email;
  void selected;
  void firstCell;
  void prices;
  void row;
  void rowCount;
  void frame;
});