import { mergeTests } from '@playwright/test';
import { uiTest, UiFixtures } from './uiFixtures';
import { apiTest, ApiFixtures } from './apiFixtures';

/**
 * Combined test runner exposing BOTH UI and API fixtures.
 * Tests import from here and pick whichever fixtures they need:
 *
 *   import { test, expect } from '../../fixtures';
 *
 *   test('ui only',     async ({ tradingHome }) => { ... });
 *   test('api only',    async ({ apiContext })  => { ... });
 *   test('hybrid',      async ({ apiContext, tradingHome }) => { ... });
 */
export const test = mergeTests(uiTest, apiTest);

export { expect } from '@playwright/test';

// Re-export fixture types for use in helpers / page objects if needed.
export type AllFixtures = UiFixtures & ApiFixtures;
export type { UiFixtures } from './uiFixtures';
export type { ApiFixtures } from './apiFixtures';

// Expose individual runners for suites that want ONLY one domain
// (lighter — avoids spinning up API auth for pure UI suites, etc.).
export { uiTest } from './uiFixtures';
export { apiTest } from './apiFixtures';