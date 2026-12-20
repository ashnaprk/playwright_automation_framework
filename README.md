# Playwright Automation Framework

UI test automation for an event booking web app, written in JavaScript with Playwright.

## Tech
Playwright, JavaScript, Node.js, GitHub Actions

## Tests
- login.spec.js, 15 tests covering valid and invalid logins, empty fields, invalid email formats, case-sensitive passwords, submitting with the Enter key, logout, protected page access after logout and SQL injection style input
- addAnEvent.spec.js, event booking flow

## Setup

- npm install
- npx playwright install
- npx playwright test


## Notes
Test credentials are read from environment variables, not stored in the repo.
