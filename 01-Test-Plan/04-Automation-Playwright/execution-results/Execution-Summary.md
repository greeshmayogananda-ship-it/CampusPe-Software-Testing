# Playwright Automation Execution Summary

- **Target Environment**: `https://preprod-5927.campuspe.com/`
- **Framework**: `@playwright/test` (JavaScript)
- **Date**: 2 December 2026

---

## Execution Results by Browser

| Browser Project | Command | Total Tests | Passed | Failed | Duration | Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Google Chrome (`chrome`)** | `npx playwright test --project=chrome` | 19 | **19** | 0 | 1.1m | **PASS** |
| **Microsoft Edge (`msedge`)** | `npx playwright test --project=msedge` | 19 | **19** | 0 | 1.1m | **PASS** |

## Generated Artifacts
- **HTML Report**: [`html-report/index.html`](./html-report/index.html) (run `npm run report` inside `04-Automation-Playwright/` to open interactively)
- **JSON Results**: [`results.json`](./results.json)

## Covered Automated Scenarios (6 Spec Files / 19 Tests)
1. `01-smoke-and-navigation.spec.js` (3 tests): Homepage HTTP 200 & zero console errors, Opportunity Feed / App Showcase / JD template interaction, navigation to `/jobs`.
2. `02-job-search-and-filters.spec.js` (3 tests): Live feed cards & `Internship`/`All Types` reset (using `page.addLocatorHandler` to dismiss async WhatsApp modal from `BUG-002`), `India`/`Worldwide` toggle, Location filter + invalid city + XSS input safety.
3. `03-auth-modal-validation.spec.js` (2 tests): Sign Up 3-role modal & Candidate boundary validation (`7` vs `8` chars, `9` vs `10` digits, `Esc` close), Sign In invalid creds / rate-limit handling & Forgot Password screen.
4. `04-api-and-data-consistency.spec.js` (4 tests): `/api/auth/me`, `/api/jobs/live` schema & pagination (`0` duplicates), negative/extreme query bounds (`400 VALIDATION_ERROR`), UI-to-API total job count match.
5. `05-responsive-and-accessibility.spec.js` (5 tests): Zero horizontal overflow across `1280×800`, `768×1024`, `375×812`; mobile hamburger menu navigation; HTTPS security headers (`HSTS`, `CSP`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`).
6. `06-waitlist-and-explore.spec.js` (2 tests): College Waitlist SPA navigation & invalid email check, `/explore` directory rendering.
