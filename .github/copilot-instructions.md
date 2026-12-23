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

## PR Merge Workflow

1. Inspect the current Git status.
2. Review incoming changes.
3. Identify conflicts.
4. Explain the proposed resolution.
5. Resolve conflicts while preserving intended behviour.
6. Run tests.
7. Commit to the same branch in remote and then perform a PR merge.
8. Post merging, pull the latest set of code from the remote to local. So, local is still upd to date.
9. Perform cleanup by removing merged branches both in local and Github repo.