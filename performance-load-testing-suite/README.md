# Performance & Load Testing Suite

A portfolio project demonstrating performance testing practices using **k6**. The suite contains focused scripts for load, stress, and endurance testing, with repeatable virtual-user profiles and automated performance thresholds.

This project is part of the [QA Automation Portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio) and illustrates how performance requirements can be expressed, executed, and evaluated as code.

## Key Features

- Load testing with gradually increasing and decreasing virtual users
- Stress testing to assess behavior under peak demand
- Endurance testing to identify degradation over a sustained period
- Configurable HTTP endpoints
- Automated pass/fail thresholds
- Clear terminal output for quick analysis
- Standalone scripts that require no application framework

## Test Scenarios

| Scenario | Purpose | Default Configuration | Key Thresholds |
|---|---|---|---|
| Load test | Measures normal-to-peak behavior and recovery | Ramps from 20 to 50 VUs over 1.5 minutes | Error rate `< 1%`; p95 duration `< 500 ms` |
| Stress test | Pushes the service beyond normal capacity | Ramps from 100 to 300 VUs over 2.5 minutes | Error rate `< 5%`; p95 duration `< 1,200 ms` |
| Endurance test | Checks stability during sustained activity | 30 VUs for 5 minutes | Error rate `< 1%`; p95 duration `< 700 ms` |

## Project Structure

```text
performance-load-testing-suite/
├── src/
│   ├── load-test.js       # Ramp-up and ramp-down load scenario
│   ├── stress-test.js     # High-concurrency stress scenario
│   └── endurance-test.js  # Sustained-duration reliability scenario
└── README.md
```

## Technology Stack

- **Tool:** k6
- **Language:** JavaScript
- **Protocol:** HTTP/HTTPS
- **Execution:** k6 command-line interface

## Prerequisites

Install k6 using the method recommended for your operating system:

- [k6 installation documentation](https://grafana.com/docs/k6/latest/set-up/install-k6/)

Verify that k6 is available:

```bash
k6 version
```

## Installation

Clone the parent portfolio repository and enter the project directory:

```bash
git clone https://github.com/AbhishekSanger/qa-automation-portfolio.git
cd qa-automation-portfolio/performance-load-testing-suite
```

No npm dependency installation is required for the sample scripts.

## Configure the Target

The scripts currently use placeholder URLs from the `example.test` domain:

- Load test: `https://example.test/api/health`
- Stress test: `https://example.test/api/catalog`
- Endurance test: `https://example.test/api/orders`

Replace these URLs with the endpoints you are authorized to test. For example:

```javascript
const response = http.get('https://api.example.com/health');
```

> Only run performance tests against systems on which you have authorization. Never use production systems without explicit approval and a controlled testing window.

## Running the Tests

### Load test

```bash
k6 run src/load-test.js
```

The load test ramps virtual users up to 50 VUs, maintains load, and then reduces activity to zero.

### Stress test

```bash
k6 run src/stress-test.js
```

The stress test increases concurrency to 300 VUs to evaluate system behavior at or above expected peak capacity.

### Endurance test

```bash
k6 run src/endurance-test.js
```

The endurance test maintains 30 virtual users for five minutes to observe sustained reliability and resource stability.

## Performance Thresholds

Thresholds make the tests return failure status when service performance falls outside defined limits:

- `http_req_failed` validates the HTTP request failure rate.
- `http_req_duration` validates response-time percentiles.
- `p(95)` represents the 95th percentile response time.

A threshold failure indicates that at least one non-functional requirement was not met. Investigate the application, infrastructure, dependencies, and test environment before changing the limit.

## Output and Analysis

For a basic run, k6 prints metrics including:

- HTTP request count
- Request failure rate
- Average response time
- p95 and p99 response times
- Virtual users
- Iteration count
- Data sent and received

A load test can export additional reports or integrate with k6 Cloud or Grafana for dashboards. The scripts can also be extended to produce JSON or HTML evidence for CI/CD pipelines.

## Quality Engineering Practices

- Test scenarios are separated by workload goal.
- Virtual-user profiles are declared declaratively.
- Pass/fail criteria are defined alongside the scenario.
- Endpoints can be changed without altering test logic.
- Ramp-down phases support graceful reduction of load.
- Separate load levels help diagnose capacity and degradation patterns.

## Recommended Test Workflow

1. Establish baseline performance in a representative test environment.
2. Confirm test data, authentication, and endpoint availability.
3. Run a load test to validate normal usage patterns.
4. Run a stress test to determine the upper capacity boundary.
5. Run an endurance test to identify sustained stability issues.
6. Review failures and correlate k6 metrics with application and infrastructure telemetry.
7. Retest after remediation and compare results with the baseline.

## Extending the Suite

The suite can be extended with:

- Environment-specific base URLs
- Authentication and reusable session state
- Custom tags and labels
- Response payload assertions
- Shared test-data generation
- Connection and timeout configuration
- Multiple endpoints and workflows
- Correlation with tracing and application logs
- Baseline and regression comparisons
- JSON output for automated reporting
- GitHub Actions or Jenkins integration

## CI/CD Integration

Example GitHub Actions usage:

```yaml
- name: Install k6
  run: |
    curl -L https://github.com/grafana/k6/releases/download/v0.54.0/k6-v0.54.0-linux-amd64.tar.gz -o k6.tar.gz
    tar -xzf k6.tar.gz

- name: Run load test
  run: ./k6 run performance-load-testing-suite/src/load-test.js
```

Pin a current k6 release and validate the workflow against the repository's supported environment before production use.

## Scope

These scripts are portfolio examples that demonstrate k6 test structure and performance thresholds. They are not a substitute for an application-specific capacity plan, production readiness review, or infrastructure monitoring strategy.

## Related Projects

- [API & Microservices Automation Harness](../api-microservices-automation-harness)
- [Enterprise Playwright TypeScript Framework](../enterprise-playwright-typescript)
- [Agentic Playwright MCP Suite](../playwright-mcp-agentic-suite)
- [Selenium Java Hybrid Framework](../selenium-java-hybrid-framework)

## Portfolio

- **Repository:** [QA Automation Portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio)
- **Author:** [Abhishek Sanger](https://github.com/AbhishekSanger)
