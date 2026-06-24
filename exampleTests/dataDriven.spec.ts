import { test } from '@playwright/test';
import { loadData, readCsv, coerce, assertText, fill, click, logger } from '../../utils';

// JSON-driven: one test per data row
const trades = loadData('tests/data/trades.json');

for (const trade of trades) {
  test(`submit trade ${trade.market} @ ${trade.price} -> ${trade.expected}`, async ({ page }) => {
    logger.step(`Testing market=${trade.market}, volume=${trade.volume}`);
    await fill(page, '#market', trade.market);
    await fill(page, '#volume', trade.volume);
    await fill(page, '#price', trade.price);
    await click(page, '#submit-trade');
    await assertText(page, '#trade-status', trade.expected);

    const volumeNum = coerce.toNumber(trade.volume);
    logger.info(`Parsed volume as number: ${volumeNum}`);
  });
}

// CSV-driven login scenarios
const logins = readCsv('tests/data/logins.csv');

for (const cred of logins) {
  test(`login attempt user="${cred.username}" -> ${cred.outcome}`, async ({ page }) => {
    await fill(page, '#username', cred.username);
    await fill(page, '#password', cred.password);
    await click(page, 'button[type="submit"]');

    if (cred.outcome === 'success') {
      await assertText(page, '#welcome', 'Welcome');
    } else {
      await assertText(page, '#error', 'Invalid credentials');
    }
  });
}