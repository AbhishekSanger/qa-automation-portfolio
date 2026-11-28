# API & Microservices Automation Harness

A focused JavaScript automation harness that demonstrates core quality engineering checks for REST APIs, GraphQL services, authentication flows, API contracts, and response schemas.

This project is part of the [QA Automation Portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio) and provides a lightweight, dependency-free example of how API validation can be implemented and executed.

## Project Highlights

- REST API response status and payload validation
- GraphQL response structure and content validation
- Authentication token presence and format checks
- API contract validation for field types
- JSON response schema verification
- Node.js assertion-based test execution
- Clear success and failure reporting through the terminal

## Technology Stack

- **Runtime:** Node.js
- **Language:** JavaScript
- **Assertions:** Native `node:assert/strict` module
- **Package Management:** npm
- **Test Execution:** Node.js script

No external testing or assertion dependencies are required.

## Test Coverage

The harness currently validates representative scenarios for:

| Area | Validation |
|---|---|
| Authentication | Confirms a token is available and follows the expected prefix format |
| REST API | Checks HTTP status, identifiers, and response payload values |
| GraphQL | Verifies the expected `data.account` response structure |
| API contract | Confirms required REST payload fields match their declared types |
| Schema validation | Validates representative `number`, `string`, and `boolean` fields |

## Project Structure

```text
api-microservices-automation-harness/
├── src/
│   └── apiHarness.js
├── package.json
└── README.md
```

- `src/apiHarness.js` contains the API validation scenarios and assertion logic.
- `package.json` defines the project metadata and test command.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, included with Node.js

Verify the installation:

```bash
node --version
npm --version
```

## Installation

Clone the parent portfolio repository:

```bash
git clone https://github.com/AbhishekSanger/qa-automation-portfolio.git
cd qa-automation-portfolio/api-microservices-automation-harness
```

No dependency installation is required because the harness uses built-in Node.js modules.

## Running the Harness

```bash
npm test
```

The test script executes `src/apiHarness.js` directly.

Successful execution prints:

```text
API harness: REST, GraphQL, auth, contract, and schema checks passed
```

A failed assertion writes the error to the terminal and exits with a non-zero status code, making the harness suitable for local execution and future CI/CD integration.

## Example Execution

```bash
npm test
```

```text
> api-microservices-automation-harness@1.0.0 test
> node src/apiHarness.js

API harness: REST, GraphQL, auth, contract, and schema checks passed
```

> The package version shown by npm may vary based on the project configuration.

## Quality Engineering Practices Demonstrated

- Fail-fast assertions for deterministic validation
- Separation of API response data from validation logic
- Explicit checks for both status and payload structure
- Contract-based verification of field data types
- Readable terminal output for quick diagnosis
- Dependency-free setup for easy reproducibility
- Non-zero process exit codes when validation fails

## CI/CD Integration

The harness can be added to a pipeline as a lightweight validation step:

```yaml
- name: Set up Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '18'

- name: Run API harness
  run: |
    cd api-microservices-automation-harness
    npm test
```

## Future Enhancements

Possible production-oriented enhancements include:

- Live REST and GraphQL endpoints
- OAuth 2.0 or OpenID Connect authentication
- Environment-specific configuration
- External JSON Schema validation
- OpenAPI or GraphQL contract testing
- Positive and negative test scenarios
- Data-driven test cases
- Retries and configurable timeouts
- HTML or JSON test reporting
- Secret handling through environment variables
- Parallel test execution
- Integration with GitHub Actions or another CI platform

## Scope

This harness uses representative mock responses to demonstrate validation patterns. It is intended as a portfolio reference for API test design and automation structure, not as a replacement for a live integration test suite.

## Related Project Areas

- [Enterprise Playwright TypeScript Framework](../enterprise-playwright-typescript)
- [Performance Load Testing Suite](../performance-load-testing-suite)
- [Agentic Playwright MCP Suite](../playwright-mcp-agentic-suite)
- [Selenium Java Hybrid Framework](../selenium-java-hybrid-framework)

## Portfolio

For the complete QA automation portfolio, visit:

- **Repository:** [qa-automation-portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio)
- **Author:** [Abhishek Sanger](https://github.com/AbhishekSanger)
