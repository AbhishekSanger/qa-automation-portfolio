# Enterprise Playwright TypeScript Framework

A compact TypeScript Playwright framework demonstrating fixtures, reusable pages, parallel execution, traces, and CI reporting.

## Structure

- `fixtures/base.fixture.ts`: shared test dependencies
- `pages/`: reusable page abstractions
- `tests/`: feature tests
- `playwright.config.ts`: projects, workers, retries, and artifacts

## Run

```bash
npm install
npm test
npm run report
```
