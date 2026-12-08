# API Challenges — Automated API Tests

An API test automation project for [API Challenges](https://apichallenges.com/), built with **JavaScript** and **Playwright Test**.

## Tech Stack

- **JavaScript (ES Modules)**
- **Node.js**
- **Playwright Test** — API testing and test runner
- **Faker.js** — generating test data

### Architecture

The project uses several design patterns to keep the test code maintainable and reusable:

- **Builder** — `TodoBuilder` and `NoteBuilder` create test data. They support valid and invalid payloads, custom field values, and boundary-value testing.
- **Facade** — the `Api` class provides a single entry point to the API controllers.
- **Controller** — individual controllers encapsulate API requests for specific resources. `BaseController` contains shared request logic and response handling.
- **Fixtures** — the custom `api` fixture creates an API client for each test and performs cleanup of todos created during that test.

A single API Challenges session is created in the global setup. Tests run sequentially because they share the same session and its data.

## Installation

### Prerequisites

- Node.js 20.19+ or 22.13+
- npm 10+

### 1. Clone the repository

```bash
git clone https://github.com/leomilkh/api_challenges.git
cd api_challenges
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Install Playwright browser binaries

```bash
npx playwright install chromium
```

## Running Tests

### Run the entire test suite

```bash
npm test
```

### View the HTML report

After the test run, open the Playwright HTML report:

```bash
npm run report
```

## Test Coverage

The project currently contains **45 API tests**.

| Category | Tests | Coverage |
|---|---:|---|
| GET | 15 | Retrieving todos, filtering, sorting, pagination, response formats, and error handling |
| POST | 15 | Creating and updating todos, payload validation, content types, and session creation |
| PUT | 5 | Replacing todos, mandatory fields, ID validation, and missing resources |
| PATCH | 4 | Partial updates, JSON Merge Patch, JSON Patch, and unsupported operations |
| DELETE | 4 | Deleting individual todos, deleting all todos, and unsupported methods |
| HEAD | 1 | Response headers without a response body |
| OPTIONS | 1 | Checking allowed HTTP methods |
| **Total** | **45** | |

Additional scenarios cover API session management, heartbeat endpoints, and access to protected resources.

## API Challenges Progress

At the beginning of each test run, the global setup creates a new challenger session and prints a progress link in the terminal.

The link appears **above the list of tests** and has the following format:

```text
https://apichallenges.com/gui/challenges/{token}
```

Open this link to access the API Challenges GUI and inspect your progress, including which API requests were actually executed during the test run.

The token is generated automatically, so there is no need to create or configure it manually.
