import { test, expect, request as playwrightRequest } from '@playwright/test';
import {
  apiGet,
  apiPost,
  apiPut,
  apiPatch,
  apiDelete,
  apiRequestRaw,
  assertStatus,
  bearerToken,
  logger,
} from '../../utils';

// Example domain type
interface Trade {
  id: string;
  market: string;
  volume: number;
  price: number;
  status: string;
}

const BASE = 'https://api.example.com';

test.describe('API client usage examples', () => {
  // ─────────────────────────────────────────────
  // Using the built-in `request` fixture (shares baseURL & auth from config)
  // ─────────────────────────────────────────────
  test('GET — fetch a list of trades', async ({ request }) => {
    logger.step('GET request example');
    const trades = await apiGet<Trade[]>(request, `${BASE}/trades`);
    expect(Array.isArray(trades)).toBeTruthy();
    logger.info(`Fetched ${trades.length} trades`);
  });

  test('GET — with query params', async ({ request }) => {
    const trades = await apiGet<Trade[]>(request, `${BASE}/trades`, {
      params: { market: 'NSW', status: 'Accepted' },
    });
    logger.info(`NSW accepted trades: ${trades.length}`);
  });

  test('POST — create a trade', async ({ request }) => {
    logger.step('POST request example');
    const created = await apiPost<Trade>(request, `${BASE}/trades`, {
      market: 'QLD',
      volume: 250,
      price: 92.0,
    });
    expect(created.id).toBeTruthy();
    expect(created.market).toBe('QLD');
    logger.info(`Created trade: ${created.id}`);
  });

  test('PUT — replace a trade', async ({ request }) => {
    const updated = await apiPut<Trade>(request, `${BASE}/trades/TRD-1001`, {
      market: 'VIC',
      volume: 500,
      price: 88.5,
      status: 'Accepted',
    });
    expect(updated.market).toBe('VIC');
  });

  test('PATCH — partial update', async ({ request }) => {
    const patched = await apiPatch<Trade>(request, `${BASE}/trades/TRD-1001`, {
      status: 'Settled',
    });
    expect(patched.status).toBe('Settled');
  });

  test('DELETE — remove a trade', async ({ request }) => {
    await apiDelete(request, `${BASE}/trades/TRD-1001`);
    logger.info('Trade deleted');
  });

  // ─────────────────────────────────────────────
  // Negative testing with raw response (no auto-assert)
  // ─────────────────────────────────────────────
  test('Negative — 404 for missing resource', async ({ request }) => {
    logger.step('Raw response / negative test example');
    const response = await apiRequestRaw(request, 'get', `${BASE}/trades/DOES-NOT-EXIST`);
    assertStatus(response, 404);
  });

  test('Negative — 201 Created status check', async ({ request }) => {
    const response = await apiRequestRaw(request, 'post', `${BASE}/trades`, {
      market: 'SA',
      volume: 100,
      price: 80,
    });
    assertStatus(response, 201);
    const body = (await response.json()) as Trade;
    logger.info(`Created with status 201: ${body.id}`);
  });

  // ─────────────────────────────────────────────
  // Custom auth header (bearer token)
  // ─────────────────────────────────────────────
  test('GET — with bearer token auth', async ({ request }) => {
    const token = 'your-jwt-token-here';
    const trades = await apiGet<Trade[]>(request, `${BASE}/secure/trades`, {
      headers: bearerToken(token),
    });
    logger.info(`Authenticated request returned ${trades.length} trades`);
  });
});

// ─────────────────────────────────────────────
// Standalone API context (no browser) — fast, ideal for pure API suites
// ─────────────────────────────────────────────
test.describe('Standalone API context', () => {
  test('create + verify + cleanup using independent context', async () => {
    const apiContext = await playwrightRequest.newContext({
      baseURL: BASE,
      extraHTTPHeaders: { Accept: 'application/json' },
    });

    // Create
    const created = await apiPost<Trade>(apiContext, '/trades', {
      market: 'NSW',
      volume: 150,
      price: 85.5,
    });

    // Verify
    const fetched = await apiGet<Trade>(apiContext, `/trades/${created.id}`);
    expect(fetched.id).toBe(created.id);

    // Cleanup
    await apiDelete(apiContext, `/trades/${created.id}`);

    await apiContext.dispose();
  });
});