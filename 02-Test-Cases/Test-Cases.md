# Manual Test Cases & Execution Results — CampusPe Pre-Production

- **Environment**: `https://preprod-5927.campuspe.com/`
- **Total Test Cases**: **70** (`TC-001` to `TC-070`)
- **Excel-Ready Results File**: [`Test-Cases.csv`](./Test-Cases.csv)

---

## Execution Summary

| Status | Count | Details |
| :--- | :---: | :--- |
| **Pass** | **48** | Core navigation, job feed, filters, auth client validation, AI skill extraction, API schema/pagination, security headers, responsive layouts |
| **Fail** | **12** | Real defects found and logged (`BUG-001` to `BUG-009`) |
| **Blocked** | **10** | Unavailable Coming Soon portals/apps/extension (`TC-067`–`TC-070`), missing pre-seeded login creds (`TC-066`), safety restrictions against submitting real applications/OTP/waitlist DB writes (`TC-016`, `TC-028`), and time-boxed secondary items (`TC-006`, `TC-013`, `TC-024`) |

*(All 70 test case records with exact Steps, Test Data, Expected Results, Actual Results, Status, and Bug/Blocked Notes are maintained in [`Test-Cases.csv`](./Test-Cases.csv).)*

---

## Highlights of Executed Results by Module

- **Landing Page & Routing (`TC-001`–`TC-017`)**:
  - Homepage loaded cleanly (`200 OK`, `2882 ms`, `0` console errors on load), `3` role cards & contact links verified.
  - **Failed**: Direct URL navigation to `/coming-soon/college` returned `404 Not Found` (`BUG-001`); `17` footer/nav links use `#` placeholders (`BUG-006`); typo `"global exposer"` (`BUG-008`); `/coming-soon/company` missing role header (`BUG-007`).
- **Job Search & Explore (`TC-018`–`TC-030`)**:
  - `4,420` jobs loaded; `Internship` (`38`), `Worldwide` (`country=all`, `423`), `ZzzInvalidCity999` empty state, and XSS safety all passed after dismissing the auto-opening WhatsApp popup.
  - **Failed**: Auto-opening `.wa-wrap` modal & floating search bar blocked/obscured `View Details` and `Auto Apply` (`BUG-002`); `/explore` (`46`) vs `/jobs` (`38`) count discrepancy (`BUG-005`); `/explore/internships` blocked default headless UA (`BUG-009`).
- **Authentication & Security (`TC-031`–`TC-042`)**:
  - Sign Up 3-role selection, disabled empty state, `7` vs `8` char password BVA, `9` vs `10` digit mobile BVA, Sign In generic `"Email or password is incorrect."`, `Esc` modal close, `/api/auth/me` (`user: null`), and `/admin` Sign In gate all **Passed**.
- **AI Features (`TC-043`–`TC-048`)**:
  - Synthetic QA fresher PDF (`synthetic_qa_fresher_resume.pdf`) parsed accurately (`7` QA skills extracted, `years: 0`, matched QA jobs `82%` & `79%`), `.txt` file cleanly rejected, AI query `"QA engineer"` returned `30` QA jobs.
  - **Failed**: Inconsistent Resume Upload format/size rules between `/` (`DOC`, `10MB`) and `/jobs` (`PDF/DOCX`, `25MB`) (`BUG-004`), plus duplicate match banner on `/jobs` (`BUG-008`).
- **API, UI/UX, Compatibility & Security (`TC-049`–`TC-065`)**:
  - `GET /api/auth/me`, `GET /api/jobs/live` schema/pagination (0 duplicate IDs), UI-to-API total sync (`4420`), `1280×800`/`768×1024`/`375×812` zero overflow, and HTTPS security headers (HSTS, CSP, `X-Frame-Options: DENY`, `nosniff`) all **Passed**.
  - **Failed**: `/api/jobs/live` invalid query params returned copy-pasted `"Could not save LinkedIn setup..."` (`BUG-003`); `12` empty heading tags (`H2`–`H4`) on Homepage (`BUG-007`).
- **Blocked (`TC-066`–`TC-070`)**: Post-login candidate flows, College Portal, Employer Portal, Mobile Apps, Chrome Extension.
