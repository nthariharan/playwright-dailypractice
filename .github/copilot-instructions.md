# Copilot Instructions

## Browser Automation

- Use Playwright CLI for all browser exploration
- Do not use Playwright MCP tools.
- Execute Playwright CLI commands through terminal.
- If playwright CLI is unavailable, stop and inform me.


## Workspace Scope

- Work only within the folder specified in my prompt.
- Do not scan or analyze other date-based folders.
- Read only files required for the current task.


## Token Optimization

- Minimize unnecessary tool calls.
- Avoid repeated browser sanpshots.
- Do not repeatedly read unchanged files.
- Avoid unnecessary exploration.
- Keep page object minimal and focused.

## Test Generation

- Use Playwright with TypeScript. If the folder already has files in Javascript then please proceed with JavaScript.
- For efficient use of locators, refer https://playwright.dev/docs/locators
- Test names can be short , precise and professional as though they are part of a larger test suite.
- Follow the Page Object Model(POM) design pattern.
- Keep locators and reusable page interactions inside page classes.
- Avoid hardcoded waits and unnecessary timeouts.
- Generate tests only for requested scenarios.
- Run only relevant tests for validation.
- Wherever possible implement page object methods.