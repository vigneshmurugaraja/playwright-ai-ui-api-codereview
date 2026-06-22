# Playwright AI Copilot

A Playwright + TypeScript UI automation framework using the Page Object Model, with an embedded **code review agent** for test quality checks and an integrated **Playwright MCP** server for VS Code.

## Table of contents

- [Project structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Running tests](#running-tests)
- [Code review agent](#code-review-agent)
- [Playwright MCP setup](#playwright-mcp-setup)
- [Notes](#notes)

## Project structure

```
Playwright-AI-Copilot
├── .vscode/                  # MCP server config for VS Code
├── code-review-agent/        # Local code review agent
│   ├── agent.config.ts       # Scan globs, ignore globs, fail behavior
│   ├── index.ts              # CLI entry point + flags
│   ├── reviewer.ts           # Orchestrates scan + rules
│   ├── rules/                # Lint rules (waits, locators, assertions)
│   ├── types/                # Shared types (Finding, Rule, etc.)
│   └── utils/                # File scanner, git diff, logger, reporter
├── e2e/                      # Example end-to-end specs
├── fixtures/                 # Custom Playwright fixtures
├── pages/                    # Page Object Model classes
├── tests/                    # Test specs (DealCapture, example, Setup)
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
BASE_URL=https://tradingtest.stanwell.com/#/
TRADE_USER=your_username
TRADE_PASS=your_password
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
