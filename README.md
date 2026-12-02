# CampusPe Software Testing Internship Assignment

This repository contains all QA deliverables, manual test documentation, defect reports with evidence, API test artifacts, UI/UX findings, and Playwright (JavaScript) automation scripts for testing the CampusPe pre-production environment (`https://preprod-5927.campuspe.com/`).

---

## Project Structure

- `01-Test-Plan/` — [`Test-Plan.md`](./01-Test-Plan/Test-Plan.md): Master Test Plan, scope, Requirement Traceability Matrix (RTM), synthetic test data plan, severity/priority matrix, and risks.
- `02-Test-Cases/` — [`Test-Cases.md`](./02-Test-Cases/Test-Cases.md) & Excel-ready [`Test-Cases.csv`](./02-Test-Cases/Test-Cases.csv): 70 test cases (`TC-001` to `TC-070`) covering Positive, Negative, Boundary, Edge-Case, E2E, API, AI, Security, UI/UX, and Blocked items.
- `03-Bug-Reports/` — [`Bug-Reports.md`](./03-Bug-Reports/Bug-Reports.md) & `evidence/`: 9 verified defects (`BUG-001` to `BUG-009`) with reproduction steps, severity/priority, user impact, and screenshots.
- `04-Automation-Playwright/` — Playwright with JavaScript test suite (`6` spec files, `19` automated tests), [`playwright.config.js`](./04-Automation-Playwright/playwright.config.js), setup [`README.md`](./04-Automation-Playwright/README.md), and `execution-results/`.
- `05-API-Testing/` — [`API-Test-Report.md`](./05-API-Testing/API-Test-Report.md) & [`CampusPe-Preprod.postman_collection.json`](./05-API-Testing/CampusPe-Preprod.postman_collection.json).
- `06-UI-UX-Compatibility/` — [`UI-UX-and-Compatibility-Report.md`](./06-UI-UX-Compatibility/UI-UX-and-Compatibility-Report.md) & `screenshots/` (Desktop, Tablet, Mobile, Modals, Job Details, Resume Match).
- `07-Final-QA-Summary/` — [`Final-QA-Summary.md`](./07-Final-QA-Summary/Final-QA-Summary.md): Executive summary, critical issues, limitations, blocked areas, and release readiness recommendation.

---

## Quick Technical Interview Walkthrough (For Freshers)

1. **How did you start?**
   - Followed STLC: first explored the pre-production site (`https://preprod-5927.campuspe.com/`) safely without submitting real applications or touching production. Identified live features (`/`, `/jobs`, `/explore`, Sign In/Sign Up, AI Resume Match) vs. Coming Soon features (College/Employer dashboards, Mobile Apps).
2. **What test design techniques did you use?**
   - **Equivalence Partitioning & Boundary Value Analysis (BVA)**: Tested Sign Up password rules (`7` vs `8` vs `64` vs `65` chars), Mobile `+91` (`9` vs `10` vs `11` digits), and API `limit` boundaries (`-5`, `0`, `99999`).
   - **Positive, Negative, Edge & E2E**: Tested valid journeys, invalid inputs (`ZzzInvalidCity999`, `.txt` resume), XSS input safety (`<script>alert(1)</script>`), and full discovery journeys.
3. **What is the difference between `Fail` and `Blocked` in your report?**
   - **Fail** means the feature is available and broken (e.g., `BUG-001` direct URL `/coming-soon/college` returning HTTP `404`, `BUG-002` WhatsApp popup & floating search bar overlapping `View Details`/`Auto Apply`, `BUG-003` copy-pasted `"LinkedIn setup"` API error message).
   - **Blocked** means testing cannot proceed due to missing prerequisites or unavailable modules (e.g., Coming Soon College/Employer portals, unavailable Chrome Extension, or authenticated flows without pre-seeded credentials).
4. **Why Playwright with JavaScript?**
   - Supports fast browser E2E testing, automatic waiting, cross-browser execution (Chrome & Edge), responsive viewport testing (`1280×800`, `768×1024`, `375×812`), and built-in API testing (`request` fixture) in one unified framework.
