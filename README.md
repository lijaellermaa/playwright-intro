# Tallinn Delivery Automation Tests

An automated testing project for the Tallinn Delivery application built with Playwright.

## Project Setup

1. Install the dependencies:
   ```bash
   npm install
   ```

## Running Tests

* Run locally (using the default URL):
  ```bash
  npx playwright test
  ```

* Run with a custom application URL (e.g., for testing staging environments):
  ```bash
  APP_URL=https://fe-delivery.tallinn-learning.ee/ npx playwright test
  ```
