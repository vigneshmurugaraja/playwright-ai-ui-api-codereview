# Playwright MCP setup

This workspace is configured to use the official Playwright MCP server with VS Code.

## What was added

- `.vscode/mcp.json` to register the MCP server in this workspace
- `.vscode/playwright.mcp.config.json` for Playwright MCP runtime options
- `.gitignore` entries for generated artifacts

## Start using it in VS Code

1. Open the Command Palette.
2. Run `MCP: List Servers`.
3. Start the `playwright` server if it is not already running.
4. Trust the server when VS Code prompts you.
5. Open Chat and ask for a browser task, for example:
   - Go to https://playwright.dev and take a screenshot.
   - Open my app and generate Playwright test steps for the login flow.

## Current configuration

The server runs with:

- `npx -y @playwright/mcp@latest`
- headed browser mode (`headless: false`)
- output saved under `test-artifacts/mcp`
- TypeScript code generation enabled

## Notes

- First run can take longer because Playwright may download browser binaries.
- If you want background-only automation, set `headless` to `true` in `.vscode/playwright.mcp.config.json`.
- If you want isolated sessions per run, add `"isolated": true` under `browser` in `.vscode/playwright.mcp.config.json`.
