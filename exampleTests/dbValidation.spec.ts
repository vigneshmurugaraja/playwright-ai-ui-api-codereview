import { test } from '@playwright/test';
import {
  query,
  querySingle,
  queryScalar,
  execute,
  assertRecordExists,
  assertRowCount,
  assertColumnEquals,
  disconnectDb,
  logger,
} from '../../utils';

test.afterAll(async () => {
  await disconnectDb();
});

test('trade is persisted in DB after UI submission', async ({ page }) => {
  const tradeId = `TRD-${Date.now()}`;

  // ... perform UI actions that create the trade ...

  // Validate it landed in the database
  await assertRecordExists(
    'SELECT * FROM Trades WHERE TradeId = @id',
    { id: tradeId }
  );

  await assertColumnEquals(
    'SELECT Status FROM Trades WHERE TradeId = @id',
    'Status',
    'Accepted',
    { id: tradeId }
  );

  const total = await queryScalar<number>(
    'SELECT COUNT(*) FROM Trades WHERE Market = @market',
    { market: 'NSW' }
  );
  logger.info(`Total NSW trades: ${total}`);

  // Cleanup
  const deleted = await execute(
    'DELETE FROM Trades WHERE TradeId = @id',
    { id: tradeId }
  );
  logger.info(`Cleaned up ${deleted} row(s)`);
});