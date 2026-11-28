# Playwright MCP Agentic Testing Suite

A focused demonstration of agent-assisted browser testing using an MCP-style tool model. The project combines a representative page snapshot, browser automation capabilities, accessibility-oriented checks, and exploratory test planning into a reproducible Node.js workflow.

## Overview

Modern quality engineering increasingly combines deterministic automation with AI-assisted test analysis. This suite demonstrates that concept by modeling the workflow of an intelligent browser-testing agent:

1. Navigate to an application
2. Capture the live page state
3. Identify accessible controls and potential issues
4. Generate an exploratory test plan
5. Produce structured evidence for review

The current implementation is intentionally lightweight and uses a simulated dashboard snapshot, so it can run without external services or browser binaries.

## Key Features

- MCP-style browser tool definitions
- Page URL and title capture
- DOM control inventory
- Accessible-name validation examples
- Autonomous smoke-test scenario generation
- JSON-based exploratory evidence
- Deterministic local execution

## MCP Tool Model

The suite models the following browser operations:

| Tool | Purpose |
| --- | --- |
| `browser_navigate` | Navigate to a target application or route |
| `browser_snapshot` | Capture the current page state |
| `browser_click` | Interact with a page control |
| `browser_type` | Enter text into a field |
| `browser_assert` | Validate an expected condition |

These tool names represent an MCP-oriented browser automation interface. They are currently modeled as part of the report rather than implemented as live Playwright MCP calls.

## Generated Testing Workflow

The demonstration generates a plan that:

- Navigates to the dashboard
- Verifies visible controls have accessible names
- Opens the account creation flow
- Submits a valid account
- Checks success evidence
- Reviews the live DOM state

## Project Structure

```text
playwright-mcp-agentic-suite/
├── src/
│   └── agent.js
├── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm

No additional packages are required by the current implementation.

## Installation

From the repository root:

```bash
git clone https://github.com/AbhishekSanger/qa-automation-portfolio.git
cd qa-automation-portfolio/playwright-mcp-agentic-suite
npm install
```

## Running the Suite

```bash
npm test
```

The script generates an exploratory report and prints it to the console.

## Output

The suite creates:

```text
artifacts/exploratory-report.json
```

The report includes:

- Page snapshot
- Page controls
- Live error status
- MCP-style tool inventory
- Generated exploratory test plan
- Execution outcome

Example report structure:

```json
{
  "snapshot": {
    "url": "https://example.test/dashboard",
    "title": "Account Dashboard",
    "controls": [],
    "liveErrors": []
  },
  "mcpTools": [],
  "plan": [],
  "outcome": "Generated exploratory plan"
}
```

## Quality Engineering Value

This project demonstrates the following QA capabilities:

- Exploratory test planning
- Browser automation concepts
- Accessibility testing awareness
- Structured test evidence
- Maintainable agent workflows
- Human-readable and machine-readable reporting

## Current Scope

This is a conceptual agentic testing example. The dashboard snapshot is simulated and no real browser or external MCP server is launched at runtime.

Potential future enhancements include:

- Live Playwright browser integration
- MCP server implementation
- Connection to an AI planning model
- Real application URL configuration
- Screenshot and trace capture
- Retry and failure classification
- Automated report summaries
- CI/CD pipeline integration

## Back to Portfolio

View the complete QA portfolio: [AbhishekSanger/qa-automation-portfolio](https://github.com/AbhishekSanger/qa-automation-portfolio)
