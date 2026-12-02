# Playwright (JavaScript) Automation Suite — CampusPe Pre-Production

This automation framework uses **Playwright Test (`@playwright/test`) with JavaScript** to validate core functional, integration, API, responsive, and security requirements on `https://preprod-5927.campuspe.com/`.

---

## Folder Structure

```text
04-Automation-Playwright/
├── playwright.config.js               # Playwright config (Chrome & Edge projects, reporters, timeouts)
├── package.json                       # Dependencies and npm scripts
├── README.md                          # Setup & execution instructions
├── tests/
│   ├── 01-smoke-and-navigation.spec.js        # Homepage load, nav, Opportunity Feed, carousel, /jobs routing
│   ├── 02-job-search-and-filters.spec.js      # Job feed cards, Internship/All Types, India/Worldwide, Location & XSS
│   ├── 03-auth-modal-validation.spec.js       # Sign Up 3 roles, boundary validation (7 vs 8 chars), Sign In & Reset UI
│   ├── 04-api-and-data-consistency.spec.js    # /api/auth/me, /api/jobs/live schema, pagination, negative params, UI-API sync
│   ├── 05-responsive-and-accessibility.spec.js# Desktop/Tablet/Mobile overflow, mobile drawer, HTTPS security headers
│   └── 06-waitlist-and-explore.spec.js        # Waitlist SPA navigation & validation, /explore directory
└── execution-results/
    ├── html-report/                   # Interactive Playwright HTML Report
    └── results.json                   # Machine-readable JSON test results
```

---

## Setup Instructions

1. **Prerequisites**:
   - Node.js v18+ (tested on Node v24.14.1)
   - Google Chrome and/or Microsoft Edge installed on Windows (or run `npx playwright install chromium` if using bundled Chromium)

2. **Install Dependencies**:
   ```bash
   cd 04-Automation-Playwright
   npm install
   ```

3. **Run Automated Tests**:
   - Run all tests on **Google Chrome**:
     ```bash
     npm run test:chrome
     ```
   - Run cross-browser tests on **Microsoft Edge**:
     ```bash
     npm run test:edge
     ```
   - Run all configured browsers:
     ```bash
     npm test
     ```

4. **View HTML Test Report**:
   ```bash
   npm run report
   ```

---

## Safety & Design Notes (For Technical Interview)
- **Non-Destructive Only**: Scripts never submit real registration OTPs or real job applications.
- **Dynamic Assertions**: Because live pre-prod job listings update continuously, tests verify structural presence, filter behavior, and UI-to-API total synchronization rather than brittle hardcoded job titles.
- **Bot-Protection Handling**: Uses a standard browser `User-Agent` to avoid WAF false-positives triggered by default `HeadlessChrome` strings, while keeping `workers: 1` (sequential execution) to avoid high-volume traffic.
