# Playwright AI Copilot

A Playwright + TypeScript UI & API automation framework using the Page Object Model, a rich reusable **utility library**, composable **fixtures**, an embedded **code review agent**, and an integrated **Playwright MCP** server for VS Code.

**Author:** Vignesh Murugaraja

> 📐 For framework design, fixtures composition, and the utility catalogue, see **[ARCHITECTURE.md](ARCHITECTURE.md)**.

## Table of contents

- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Running tests](#running-tests)
- [Writing a test](#writing-a-test)
- [Code review agent](#code-review-agent)
- [Playwright MCP setup](#playwright-mcp-setup)
- [Notes](#notes)

## Project structure

```
Playwright-AI-Copilot
├── .vscode/                  # MCP server config for VS Code
├── code-review-agent/        # Local code review agent (lint rules for tests)
├── e2e/                      # Example end-to-end specs
├── fixtures/                 # Composable Playwright fixtures (UI + API)
│   ├── uiFixtures.ts         # Page-object / browser fixtures
│   ├── apiFixtures.ts        # Authenticated API context + token
│   ├── index.ts              # Merges UI + API into a single `test`
│   └── fixtures.ts           # Back-compat shim (re-exports from index)
├── pages/                    # Page Object Model classes
├── tests/                    # Test specs (DealCapture, example, Setup)
├── utils/                    # Reusable utility library (see ARCHITECTURE.md)
├── playwright.config.ts      # Playwright configuration
├── tsconfig.json             # TypeScript config with path aliases
└── package.json              # Scripts and dependencies
```

## Prerequisites

- Node.js (LTS recommended)
- Install dependencies:

```powershell
npm install
npx playwright install
```

## Setup

Create a `.env` file in the project root:

```ini
# Application
BASE_URL=https://tradingtest.stanwell.com/#/
TRADE_USER=your_username
TRADE_PASS=your_password

# Optional: supply a token to skip the API login round-trip (great for CI)
API_TOKEN=

# Database (optional — only needed for DB validation tests)
DB_SERVER=your-sql-server.database.windows.net
DB_NAME=TradingDB
DB_USER=your_db_user
DB_PASS=your_db_password
DB_PORT=1433
```

## Running tests

```powershell
# Run all tests
npm test

# Headed mode
npm run test:headed

# Interactive UI mode
npm run test:ui

# Debug mode
npm run test:debug

# Smoke tests only (tagged @smoke)
npm run test:smoke

# Trading app POM spec
npm run test:trade

# Open the HTML report
npm run report

# Generate tests with codegen
npm run codegen
```

## Writing a test

Import `test` and `expect` from the **fixtures barrel** — you get UI and API fixtures together, resolved lazily (only what you destructure is initialized).

```typescript
import { test, expect } from '../fixtures';
import { apiPost, apiDelete, assertVisible } from '../utils';

// UI-only — API auth is NOT triggered
test('dashboard loads', async ({ tradingHome }) => {
  await tradingHome.open();
});

// API-only — no browser spun up
test('fetch trades', async ({ apiContext }) => {
  const res = await apiContext.get('/trades');
  expect(res.ok()).toBeTruthy();
});

// Hybrid — seed via API, verify via UI, clean up via API
test('seed then verify', async ({ apiContext, tradingHome }) => {
  const trade = await apiPost<{ id: string }>(apiContext, '/trades', {
    market: 'NSW', volume: 150, price: 85.5,
  });
  await tradingHome.open();
  await assertVisible(tradingHome.page, `[data-trade-id="${trade.id}"]`);
  await apiDelete(apiContext, `/trades/${trade.id}`);
});
```

For data-driven, DB validation, and the full utility catalogue, see **[ARCHITECTURE.md](ARCHITECTURE.md)** and the runnable references in `tests/example/`.

## Code review agent

A local agent that scans test, page, and fixture files for common Playwright anti-patterns and reports findings to the terminal or a Markdown file.

### Rules

| Rule | Severity | Description |
| --- | --- | --- |
| `no-hard-wait` | error | Flags `waitForTimeout`; prefer web-first assertions / auto-waiting. |
| `no-raw-xpath` | warning | Flags raw XPath selectors; prefer `getByTestId` / `getByRole`. |
| `prefer-web-first-assertion` | info | Flags `toBeTruthy`; prefer `toBeVisible` / `toHaveText`. |

### Commands

```powershell
# Full scan (tests, pages, fixtures)
npm run review

# Review only changed files (staged + unstaged + untracked)
npm run review:changed

# Review only staged files (about to be committed)
npm run review:staged

# Full scan and write a Markdown report to review-report/report.md
npm run review:report
```

### Configuration

Edit [`code-review-agent/agent.config.ts`](code-review-agent/agent.config.ts) to change:

- `scanGlobs` — which files are scanned
- `ignoreGlobs` — which paths are excluded
- `failOnError` — set `true` to exit non-zero when errors are found (useful for CI/hooks)

### Output

- Terminal: color-coded findings with file, line, rule, and message.
- Markdown: summary table + per-finding details under `review-report/` (git-ignored).

## Playwright MCP setup

This workspace is configured to use the official Playwright MCP server with VS Code.

### What was added

- `.vscode/mcp.json` to register the MCP server in this workspace
- `.vscode/playwright.mcp.config.json` for Playwright MCP runtime options
- `.gitignore` entries for generated artifacts

### Start using it in VS Code

1. Open the Command Palette.
2. Run `MCP: List Servers`.
3. Start the `playwright` server if it is not already running.
4. Trust the server when VS Code prompts you.
5. Open Chat and ask for a browser task, for example:
   - Go to https://playwright.dev and take a screenshot.
   - Open my app and generate Playwright test steps for the login flow.

### Current configuration

The server runs with:

- `npx -y @playwright/mcp@latest`
- headed browser mode (`headless: false`)
- output saved under `test-artifacts/mcp`
- TypeScript code generation enabled

## Notes

- First run can take longer because Playwright may download browser binaries.
- For background-only automation, set `headless` to `true` in `.vscode/playwright.mcp.config.json`.
- For isolated sessions per run, add `"isolated": true` under `browser` in `.vscode/playwright.mcp.config.json`.
- The `review-report/` folder is generated and should remain git-ignored.
- `chalk` is pinned to v4 (CommonJS) for compatibility with the `ts-node` setup.
