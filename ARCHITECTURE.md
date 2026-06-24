# Framework Architecture

This document explains the design of the Playwright AI Copilot framework: its layers, fixtures composition, the reusable utility library, and the testing patterns it enables. For setup and commands, see [README.md](README.md).

## Table of contents

- [Design principles](#design-principles)
- [Layered architecture](#layered-architecture)
- [Fixtures](#fixtures)
- [Utility library](#utility-library)
- [Testing patterns](#testing-patterns)
- [Data-driven testing](#data-driven-testing)
- [Database validation](#database-validation)
- [Path aliases](#path-aliases)
- [Extending the framework](#extending-the-framework)

## Design principles

1. **Stateless utilities** — every helper accepts `Page`, `Locator`, or a context as a parameter (no global `page`). Safe for full parallelism.
2. **Composition over inheritance** — fixtures are merged, not subclassed, so UI and API concerns stay independent.
3. **Lazy resolution** — Playwright only initializes a fixture when a test destructures it, so UI-only tests pay no API/auth cost and vice versa.
4. **Single import surface** — tests import `test`/`expect` from `fixtures` and helpers from `utils`, regardless of how many files sit behind them.
5. **Web-first assertions** — auto-waiting assertions over manual sleeps (enforced by the code review agent).

## Layered architecture

```
┌─────────────────────────────────────────────┐
│                   Tests                      │  specs in tests/, e2e/
├─────────────────────────────────────────────┤
│                 Fixtures                     │  UI + API, merged via mergeTests
├──────────────────────┬──────────────────────┤
│      Page Objects     │     Utilities        │  pages/ + utils/
├──────────────────────┴──────────────────────┤
│              Playwright + Node                │
└─────────────────────────────────────────────┘
```

Tests orchestrate; fixtures provide ready-to-use dependencies; page objects model the UI; utilities provide reusable, app-agnostic operations.

## Fixtures

Fixtures live in `fixtures/` and are split by concern, then merged.

| File | Provides | Scope |
| --- | --- | --- |
| `uiFixtures.ts` | `authContext`, `authPage`, page objects (`tradingHome`, `gasAuction`, `googleHome`) | test |
| `apiFixtures.ts` | `apiContext` (authenticated), `authToken` | test |
| `index.ts` | `test = mergeTests(uiTest, apiTest)` + `uiTest` / `apiTest` exports | — |
| `fixtures.ts` | Back-compat shim re-exporting from `index.ts` | — |

### Composition

```typescript
// fixtures/index.ts
export const test = mergeTests(uiTest, apiTest);
```

`mergeTests` produces one `test` exposing **all** fixtures. Because resolution is lazy:

- `test('x', async ({ tradingHome }) => …)` → only UI fixtures initialize.
- `test('y', async ({ apiContext }) => …)` → only API fixtures initialize.
- `test('z', async ({ apiContext, tradingHome }) => …)` → both initialize.

### Single-domain runners

For suites that should never touch the other domain, import the focused runner:

```typescript
import { uiTest as test } from '../fixtures';   // pure UI, no API auth
import { apiTest as test } from '../fixtures';   // pure API, no browser
```

### Adding a new fixture domain

To add, e.g., database fixtures: create `dbFixtures.ts` exporting `dbTest`, then extend the merge:

```typescript
// fixtures/index.ts
export const test = mergeTests(uiTest, apiTest, dbTest);
```

## Utility library

All helpers live in `utils/` and are exposed through a single barrel (`utils/index.ts`). Import anything via `import { ... } from '../utils'`.

| File | Responsibility |
| --- | --- |
| `actions.ts` | Clicks, fills, hover, drag/drop, upload, scroll |
| `waits.ts` | Visibility, enabled, text, URL, network-idle, spinner waits |
| `assertions.ts` | Web-first UI assertions (visible, text, value, count, URL, attribute) |
| `elementState.ts` | Value-returning getters (text, attribute, isVisible, count) |
| `navigation.ts` | goto, reload, back, forward, current URL |
| `dropdowns.ts` | Native + custom dropdown selection |
| `tables.ts` | Row count, cell text, column values, row actions |
| `frames.ts` | iframe interactions |
| `files.ts` | Download + file-chooser upload |
| `keyboard.ts` | Key presses, copy/paste, select-all |
| `network.ts` | Wait for response, mock, block requests |
| `storage.ts` | localStorage + cookies |
| `screenshots.ts` | Full-page + element screenshots |
| `retry.ts` | Retry a flaky async operation |
| `poll.ts` | Poll a condition until true (eventual consistency) |
| `dates.ts` | Date formatting/arithmetic helpers |
| `strings.ts` | Random strings/emails, whitespace, number extraction |
| `testData.ts` | Structured fake data (users, prices, ints) |
| `dataProvider.ts` | JSON/CSV read-write, dependency-free CSV parser, type coercion |
| `env.ts` | Centralized, validated environment variable access |
| `auth.ts` | Storage-state save/load, generic UI login |
| `database.ts` | Pooled SQL Server connection, query/execute helpers |
| `dbAssertions.ts` | Assertions over query results |
| `apiClient.ts` | CRUD over `APIRequestContext`, raw response, status assert, bearer token |
| `logger.ts` | Color-coded step/info/pass/fail logging |

> Naming note: DB row count is `getDbRowCount` to avoid clashing with the table helper `getRowCount`.

## Testing patterns

The framework supports the full test pyramid from one `test` import.

| Pattern | Fixtures used | Use case |
| --- | --- | --- |
| UI | `tradingHome`, `authPage` | Classic end-to-end UI flows |
| API | `apiContext` | Fast contract/data validation, no browser |
| Hybrid | `apiContext` + page object | Seed via API, verify via UI (fast setup) |
| Full-stack | `apiContext` + page object + DB helpers | API create → UI action → DB assertion |

Runnable references live in `tests/example/` (API client usage, data-driven, DB validation, fixtures usage, and the utility catalogue).

## Data-driven testing

`utils/dataProvider.ts` loads JSON or CSV and returns rows. Generate one test per row:

```typescript
import { loadData } from '../utils';

const trades = loadData('tests/data/trades.json'); // or .csv

for (const trade of trades) {
  test(`trade ${trade.market} @ ${trade.price}`, async ({ apiContext }) => {
    // ...
  });
}
```

The CSV parser is dependency-free and handles quoted fields, escaped quotes, and embedded commas. For very large/complex CSVs, swap in `csv-parse` while keeping the same function signatures. `coerce` converts string cells to `number`/`boolean`/`array`.

## Database validation

`utils/database.ts` provides a pooled SQL Server connection (via `mssql`) with parameterized queries to prevent injection:

```typescript
import { query, queryScalar, disconnectDb } from '../utils';

const rows = await query('SELECT * FROM Trades WHERE Market = @m', { m: 'NSW' });
const total = await queryScalar<number>('SELECT COUNT(*) FROM Trades');
// Always disconnect in afterAll / global teardown
await disconnectDb();
```

`utils/dbAssertions.ts` adds `assertRecordExists`, `assertRowCount`, `assertColumnEquals`, etc. Pair with `poll.ts` to wait for asynchronous backend state:

```typescript
import { pollUntil, queryScalar } from '../utils';

await pollUntil(
  async () => (await queryScalar<string>(
    'SELECT Status FROM Trades WHERE TradeId = @id', { id })
  ) === 'Settled',
  { timeoutMs: 30_000, intervalMs: 2_000, message: 'Trade did not settle' }
);
```

## Path aliases

Configured in `tsconfig.json` (e.g. `@pages/*`). Prefer aliases over deep relative paths in page objects and fixtures. Keep aliases in sync if you reorganize folders.

## Extending the framework

| To add… | Do this |
| --- | --- |
| A new utility | Create `utils/<name>.ts`, export from `utils/index.ts`. Keep it stateless. |
| A new page object | Add under `pages/`, expose it via a fixture in `uiFixtures.ts`. |
| A new fixture domain | Create `<domain>Fixtures.ts` exporting `<domain>Test`, add to `mergeTests` in `index.ts`. |
| A new review rule | Add under `code-review-agent/rules/`, register it, document in README. |
| Excel data support | Extend `dataProvider.ts` with the `xlsx` package behind the same `loadData` signature. |

### Conventions

- Utilities take `Page`/`Locator`/context as the first argument — never use a global.
- Prefer web-first assertions; avoid `waitForTimeout` (the review agent flags it).
- Prefer `getByRole`/`getByTestId` over raw XPath.
- Name DB-specific helpers distinctly to avoid collisions with UI helpers.