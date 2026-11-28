# QA Automation Portfolio

[![GitHub](https://img.shields.io/badge/GitHub-AbhishekSanger-181717?logo=github)](https://github.com/AbhishekSanger)
[![Portfolio](https://img.shields.io/badge/Focus-QA%20Automation-blue)](https://github.com/AbhishekSanger/qa-automation-portfolio)

A portfolio showcasing practical QA automation and software testing engineering projects across **JavaScript, TypeScript, and Java**.

This repository demonstrates expertise in test automation, API testing, UI testing, framework development, CI/CD integration, and quality engineering practices.

---

## 👨‍💻 About This Portfolio

The projects in this repository are designed to demonstrate how automated testing can improve software quality, increase release confidence, and reduce repetitive manual work.

The portfolio covers:

- End-to-end UI automation
- REST API testing
- Component and integration testing
- Test framework architecture
- Continuous integration
- Test reporting
- Page Object Model design
- Maintainable test data management
- BDD-style test scenarios
- Automation best practices

---

## 🧰 Technology Stack

| Category | Technologies |
|---|---|
| Programming Languages | JavaScript, TypeScript, Java |
| UI Test Automation | Playwright, Cypress, Selenium |
| API Testing | REST Assured, Axios, Playwright API, Postman |
| BDD | Cucumber, Gherkin |
| Test Frameworks | Jest, Mocha, JUnit, TestNG |
| Build Tools | Maven, Gradle, npm |
| CI/CD | GitHub Actions, Jenkins |
| Reporting | Allure, HTML Reports, Mochawesome |
| Version Control | Git, GitHub |
| Containers | Docker |
| IDEs | Visual Studio Code, IntelliJ IDEA |

### Repository Language Distribution

- JavaScript — 59.7%
- TypeScript — 25.5%
- Java — 14.8%

---

## 📂 Project Areas

### 1. UI Test Automation

Automated browser testing examples covering:

- Login and authentication flows
- Form validation
- Navigation and routing
- Dynamic elements
- File uploads and downloads
- Responsive behavior
- Cross-browser testing
- Assertions and waits
- Screenshot and trace capture
- Failure debugging

### 2. API Test Automation

REST API testing examples covering:

- HTTP methods
- Request headers and payloads
- Authentication
- Response validation
- Status code verification
- JSON schema validation
- Negative and edge-case testing
- Data-driven scenarios
- API chaining

### 3. Framework Design

Automation frameworks demonstrating:

- Page Object Model
- Screenplay or reusable action patterns
- Centralized configuration
- Environment-based execution
- Fixtures and test data
- Custom assertions
- Utility and helper classes
- Reusable setup and teardown
- Parallel execution
- Maintainable folder structures

### 4. CI/CD and Reporting

Examples of automated test execution in CI pipelines, including:

- Pull request validation
- Scheduled test runs
- Test retries
- Environment selection
- Artifact collection
- HTML and Allure reports
- Screenshots and videos
- Pipeline failure analysis

---

## 🏗️ Typical Test Architecture

```text
qa-automation-portfolio/
├── playwright/          # End-to-end and API tests using Playwright
├── cypress/             # Cypress browser automation examples
├── selenium/            # Selenium-based automation projects
├── rest-assured/        # Java API testing projects
├── framework-utils/     # Shared utilities and configuration
├── test-data/           # Fixtures and sample test data
├── reports/             # Generated test reports
└── .github/workflows/   # CI/CD pipeline definitions
```

The final structure may vary by project.

---

## ▶️ Running the Projects

Each project includes its own setup instructions. In general:

### JavaScript / TypeScript Projects

```bash
git clone https://github.com/AbhishekSanger/qa-automation-portfolio.git
cd qa-automation-portfolio
npm install
npm test
```

For a specific Playwright project:

```bash
npx playwright install
npx playwright test
npx playwright show-report
```

### Java Projects

```bash
git clone https://github.com/AbhishekSanger/qa-automation-portfolio.git
cd qa-automation-portfolio
mvn clean test
```

Or, when Gradle is used:

```bash
./gradlew test
```

> Node.js, Java, Maven/Gradle, and browser dependencies may be required depending on the project.

---

## ✅ Quality Engineering Practices

- Tests are independent and avoid unnecessary shared state
- Selectors prefer stable attributes over brittle CSS or XPath
- Explicit waits are used instead of fixed sleep intervals
- Assertions validate both positive and negative behavior
- Test data is isolated and reusable
- Sensitive values use environment variables
- Failures include screenshots, traces, logs, or reports
- Test suites support local and CI execution
- Framework code follows separation-of-concerns principles
- Test names describe behavior clearly

---

## 🧪 Testing Approach

A typical test follows this pattern:

1. Define the expected behavior.
2. Prepare test data and environment.
3. Perform setup or authentication.
4. Execute the application action.
5. Validate the UI or API response.
6. Capture evidence on success or failure.
7. Clean up test state.

This approach helps ensure tests are:

- Reliable
- Determinable
- Maintainable
- Repeatable
- Easy to diagnose
- Suitable for CI/CD pipelines

---

## 🔍 Example Scenarios

- Verify invalid login displays an appropriate error
- Ensure unauthenticated users cannot access protected pages
- Validate product search returns relevant results
- Confirm an API rejects malformed requests
- Verify a successful order creates the expected database state
- Test form validation for required and invalid fields
- Confirm UI behavior across desktop and mobile viewports
- Validate that pagination returns the correct records

---

## 📊 Reporting and Evidence

Tests can generate:

- Console summaries
- HTML reports
- Allure reports
- Screenshots
- Videos
- Browser traces
- API logs
- Pipeline artifacts
- Failure diagnostics

These artifacts make defects easier to reproduce and help stakeholders understand test coverage.

---

## 🎯 Skills Demonstrated

- Test planning and test analysis
- Manual and automated testing
- Test case design
- Bug lifecycle understanding
- API validation
- UI automation
- Cross-browser testing
- Mobile-responsive testing
- Regression testing
- Smoke testing
- Exploratory testing concepts
- Test framework development
- Continuous testing
- Defect triage
- Quality advocacy
- CI/CD integration
- Risk-based testing

---

## 🚀 Getting Started

1. Clone the repository.
2. Review the project folder you want to explore.
3. Follow that project's setup instructions.
4. Install required dependencies.
5. Configure environment variables if needed.
6. Run the test suite.
7. Review reports and captured artifacts.

---

## 🤝 Contributing

Suggestions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Add or update tests where appropriate.
5. Submit a pull request with a clear description.

---

## 📬 Contact

- GitHub: [AbhishekSanger](https://github.com/AbhishekSanger)
- Portfolio: [qa-automation-portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio)

---

## 📄 License

Add a license file and update this section with the chosen license, such as MIT, Apache 2.0, or GPL-3.0.
