# Beeceptor HTTP Callout Playwright Assignment

## Overview
This project automates Beeceptor's HTTP Callout feature using Playwright and JavaScript.

## Workflow Automated
1. Login using saved Playwright session.
2. Open Beeceptor endpoint dashboard.
3. Reuse existing endpoint.
4. Open and verify HTTP Callout rule.
5. Trigger API request.
6. Verify callout execution.

## Technologies Used
- Playwright
- JavaScript
- Node.js

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npx playwright test
```

## Endpoint Used

```
keerthana-playwright-test
```

## Target Callout Endpoint

```
https://httpbin.org/get
```