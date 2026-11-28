# Enterprise Playwright TypeScript Framework

A professional end-to-end test automation framework built with **Playwright and TypeScript**. This project demonstrates scalable test architecture, reusable page objects, custom fixtures, cross-browser execution, parallel testing, and rich failure diagnostics.

It is part of the [QA Automation Portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio) and provides a practical example of maintainable enterprise-style browser automation.

## Key Features

- Cross-browser testing with Chromium and Firefox
- Fully parallel test execution
- Configurable worker count and automatic retry support
- Custom Playwright fixtures for reusable test setup
- Page Object Model for maintainable UI interactions
- HTML and terminal test reporting
- Trace, screenshot, and video capture on failures
- TypeScript-based type safety and clearer test authoring

## Technology Stack

| Category | Technology |
|---|---|
| Test Framework | Playwright Test |
| Language | TypeScript |
| Browser Automation | Playwright |
| Browsers | Chromium, Firefox |
| Reporting | HTML Reporter, List Reporter |
| Package Management | npm |

## Project Structure

```text
enterprise-playwright-typescript/
├── fixtures/
│   └── base.fixture.ts       # Custom fixture for shared test dependencies
├── pages/
│   └── dashboard.page.ts     # Reusable page object implementation
├── tests/                    # Playwright test specifications
├── playwright.config.ts      # Browser projects and execution settings
├── package.json
└── README.md
```

## Framework Architecture

### Custom Fixtures

The shared fixture in `fixtures/base.fixture.ts` extends the built-in Playwright test fixture and provides a ready-to-use `DashboardPage` instance for tests. This keeps setup centralized and makes test files easier to read and maintain.

### Page Objects

Reusable page objects encapsulate locators and user interactions. This separation reduces duplication and limits the impact of UI changes to a single location.

### Browser Projects

The framework runs tests against:

- Desktop Chromium
- Desktop Firefox

Additional Playwright device profiles or browser projects can be added in `playwright.config.ts`.

## Execution Configuration

The default configuration includes:

| Setting | Value |
|---|---|
| Test directory | `./tests` |
| Parallel execution | Enabled |
| Workers | 4 |
| Retries | 1 |
| Trace capture | Retained on failure |
| Screenshots | Captured on failure |
| Videos | Retained on failure |
| Reporters | HTML and list |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm
- Internet access for package installation

## Installation

Clone the portfolio repository and enter the project directory:

```bash
git clone https://github.com/AbhishekSanger/qa-automation-portfolio.git
cd qa-automation-portfolio/enterprise-playwright-typescript
```

Install the project dependencies:

```bash
npm install
```

Install the required Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run the complete test suite:

```bash
npm test
```

Run tests through the Playwright CLI:

```bash
npx playwright test
```

Run a single test file:

```bash
npx playwright test tests/<test-file>.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests for a specific browser project:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
```

## Viewing the HTML Report

After a test run, open the Playwright HTML report:

```bash
npm run report
```

The report includes test results, console output, errors, traces, screenshots, and videos where available.

## Debugging Failed Tests

For failure diagnosis, use:

- The HTML test report
- Playwright trace files retained on failure
- Screenshots captured automatically for failed tests
- Videos retained for failed test attempts
- Playwright's debug mode:

```bash
npx playwright test --debug
```

## Quality Engineering Practices

- Independent tests for reliable, repeatable execution
- Stable locators defined within page objects
- Centralized browser and reporting configuration
- Parallel execution for faster feedback
- Automatic retry to distinguish intermittent failures
- Rich failure artifacts for quicker root-cause analysis
- Separation of test logic, fixture setup, and page interactions

## CI/CD Integration

This framework can be integrated into GitHub Actions or another CI platform. A typical pipeline should:

1. Check out the repository
2. Set up Node.js
3. Install npm dependencies
4. Install Playwright browsers
5. Execute the test suite
6. Upload the HTML report and test artifacts

Example:

```bash
npm ci
npx playwright install --with-deps
npm test
```

The HTML report can be archived as a pipeline artifact for review after test completion.

## Extending the Framework

The framework can be extended with:

- Additional page objects and reusable components
- Mobile and tablet viewport projects
- WebKit browser coverage
- Environment-specific base URLs
- Authentication state reuse
- API request and contract testing
- Custom reporters and notifications
- Test data factories
- Allure or other reporting integrations
- CI matrix execution

## Scope

This project demonstrates browser automation patterns and framework design. It is intended as a practical QA engineering portfolio example and can be adapted for application-specific test scenarios.

## Related Projects

- [API & Microservices Automation Harness](../api-microservices-automation-harness)
- [Performance Load Testing Suite](../performance-load-testing-suite)
- [Agentic Playwright MCP Suite](../playwright-mcp-agentic-suite)
- [Selenium Java Hybrid Framework](../selenium-java-hybrid-framework)

## Portfolio

- **Repository:** [QA Automation Portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio)
- **Author:** [Abhishek Sanger](https://github.com/AbhishekSanger)
