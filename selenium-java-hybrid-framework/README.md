# Selenium Java Hybrid Framework

A Java-based UI test automation framework that demonstrates a maintainable hybrid automation approach using Selenium WebDriver, TestNG, Maven, and the Page Object Model. It is designed as a portfolio project for showcasing practical browser automation, test organization, parallel execution, and reusable test architecture.

## Overview

The framework provides a clear foundation for writing, organizing, and running browser-based tests. It separates page interaction logic from test scenarios and uses TestNG suite configuration to control test execution. Maven manages dependencies and build lifecycle operations, while Java 17 provides the application runtime.

## Key Features

- **Page Object Model:** Encapsulates UI locators and page actions within dedicated page classes.
- **TestNG Integration:** Supports test grouping, suite configuration, assertions, and annotations.
- **Parallel Execution:** Runs test methods concurrently using TestNG's method-level parallelization.
- **Maven Build Management:** Centralizes dependency management and test execution.
- **Reusable Architecture:** Provides a clean package structure that can be extended with base classes, utilities, reports, and additional page objects.
- **Java 17:** Uses a modern, long-term support Java version for development and execution.

## Technology Stack

| Technology | Purpose |
|---|---|
| Java 17 | Primary programming language |
| Selenium WebDriver 4.27.0 | Browser automation and UI interaction |
| TestNG 7.10.2 | Test declaration, execution, assertions, and suite configuration |
| Apache Maven | Dependency and build management |

## Project Structure

```text
selenium-java-hybrid-framework/
├── pom.xml
├── src/
│   └── test/
│       ├── java/
│       │   └── com/qa/portfolio/
│       │       ├── pages/
│       │       │   └── LoginPage.java
│       │       └── tests/
│       │           └── LoginTest.java
│       └── resources/
│           └── testng.xml
└── README.md
```

### Framework Components

- **`pom.xml`**: Defines the Java and Maven configuration, Selenium dependency, and TestNG dependency.
- **`LoginPage`**: Demonstrates the Page Object Model by storing locators and exposing reusable page methods.
- **`LoginTest`**: Contains TestNG test scenarios and assertions.
- **`testng.xml`**: Configures suite-level execution and runs test methods concurrently across four threads.

## Prerequisites

Before running the framework, ensure the following tools are installed:

- Java Development Kit (JDK) 17 or later
- Apache Maven 3.8 or later
- A supported browser, such as Chrome or Firefox
- A compatible browser driver available on your system `PATH`

Verify the installations:

```bash
java -version
mvn -version
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/AbhishekSanger/qa-automation-portfolio.git
cd qa-automation-portfolio/selenium-java-hybrid-framework
```

### 2. Run the Test Suite

Execute all tests configured by Maven:

```bash
mvn clean test
```

Execute the suite explicitly through the TestNG configuration:

```bash
mvn clean test -DsuiteXmlFile=src/test/resources/testng.xml
```

> The current Maven configuration uses TestNG as a test dependency. To execute `testng.xml` by default from Maven, the Surefire plugin may be configured in `pom.xml`.

## TestNG Parallel Execution

The suite in `src/test/resources/testng.xml` is configured to execute test methods in parallel:

```xml
<suite name="Hybrid Selenium Suite" parallel="methods" thread-count="4">
```

This setting enables concurrent test execution with up to four threads. Tests should be isolated and avoid shared mutable state when parallel execution is enabled.

## Example Page Object

The `LoginPage` class encapsulates page-specific elements and operations:

```java
public class LoginPage {
    private final WebDriver driver;
    private final By heading = By.tagName("h1");

    public void open() {
        driver.get("https://example.test/login");
    }

    public boolean isHeadingVisible() {
        return driver.findElement(heading).isDisplayed();
    }
}
```

This separation keeps Selenium implementation details out of test scenarios and makes page behavior easier to maintain.

## Writing Additional Tests

1. Create a page class under `src/test/java/com/qa/portfolio/pages`.
2. Define locators and reusable page actions in the page class.
3. Create a TestNG test class under `src/test/java/com/qa/portfolio/tests`.
4. Instantiate the required page object and add assertions.
5. Register the test class in `src/test/resources/testng.xml`.

## Current Scope

This portfolio framework currently includes:

- One Login page object
- One sample TestNG smoke test
- One parallel TestNG suite configuration
- Selenium and TestNG Maven dependencies

The sample test is an implementation placeholder and can be replaced or expanded with a real browser-based scenario.

## Best Practices Demonstrated

- Separation of test logic and page interaction
- Centralized dependency management
- Suite-level TestNG configuration
- Parallel test execution support
- Clear, package-based code organization
- Readable methods and descriptive test names

## Recommended Enhancements

Potential enhancements include:

- Selenium Manager or WebDriverManager setup for browser driver resolution
- Base test classes for browser setup and teardown
- Thread-safe WebDriver lifecycle management
- Configuration profiles for environments and browsers
- Extent Reports or Allure reporting
- Screenshots on test failure
- Retry and flaky test handling
- CI/CD integration with GitHub Actions
- Cross-browser and headless execution
- Data-driven testing with external data sources
- Logging and centralized exception handling

## Troubleshooting

### Maven Cannot Resolve Dependencies

Confirm that Maven has internet access and can reach Maven Central:

```bash
mvn dependency:resolve
```

### Java Version Mismatch

Ensure `java -version` reports Java 17 or a compatible JDK and that `pom.xml` compiler settings match the installed JDK.

### Browser or Driver Errors

Confirm that:

- A supported browser is installed
- The browser driver matches the browser version
- The driver is available through `PATH`
- Selenium Manager or WebDriverManager is configured when needed

## About This Project

This framework is part of the [QA Automation Portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio), which demonstrates practical skills in test automation, framework design, API testing, UI testing, performance testing, and agentic Playwright workflows.
