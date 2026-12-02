# Master Test Plan — CampusPe Pre-Production Platform

| Field | Details |
| :--- | :--- |
| **Project** | CampusPe Software Testing Internship Assignment |
| **Application Under Test (AUT)** | CampusPe Web Platform (Pre-Production) |
| **Testing Environment URL** | `https://preprod-5927.campuspe.com/` |
| **Observed Backend API Base** | `https://api-preprod.campuspe.com/api/` |
| **Document Version** | 2.0 (Expanded Scope & Requirement Traceability) |
| **Date** | 2 December 2026 |
| **Automation Stack** | Playwright with JavaScript (to be implemented **only after** Test Cases are reviewed) |

---

## 1. Objective
The objective of this test plan is to systematically evaluate the CampusPe pre-production web platform to:
1. Validate core user workflows across functional, integration, API, authentication, AI evaluation, UI/UX, and compatibility dimensions.
2. Identify reproducible defects, broken workflows, UI overlaps, accessibility gaps, and data inconsistencies.
3. Evaluate AI-assisted capabilities (resume parsing/matching, AI job search, and JD candidate matching) using strictly synthetic data.
4. Provide honest, evidence-backed test results (marking unavailable features as **Blocked**) and practical release-readiness recommendations.

---

## 2. Platform Architecture & Modules Observed
From read-only exploration of `https://preprod-5927.campuspe.com/`, the pre-production platform consists of:

1. **Landing Page (`/`)**:
   - Header Navigation (`CampusPe home`, `Colleges`, `Employers`, `Jobs`, `Sign In`, `Sign Up`) + mobile hamburger drawer (`Open menu`).
   - Hero & Quick Cards (`WhatsApp Alert`, `Resume Builder`, role cards: *College — Coming Soon*, *I'm Looking for a Job — Available Now*, *I'm Hiring — Coming Soon*).
   - *CampusPe Opportunity Feed* preview (filter tabs: `All`, `Colleges`, `Jobs`, `Internships`, `Freelance`, `Part-time`).
   - *TRY IT LIVE (`v2.4 AI Engine`)*: Candidate Resume Upload (`PDF, DOC, or DOCX · Up to 10MB`) and Employer *Find Candidates Now* (`textarea` + `Upload JD` + role prompt templates: `Product Design Intern`, `Frontend Eng (React)`, `Associate Data Analyst`).
   - *Checkout Our App Interface Look* 5-slide interactive showcase + Mobile App badges (*coming soon*).
   - Footer links (Explore links, Student/College/Employer links, Company/Policies, Social links, Contact `mailto:` / `tel:` / `wa.me`).
2. **Job Search & Live Feed (`/jobs`)**:
   - Sidebar (`DISCOVER`: `Jobs`, `Colleges [Soon]`, `CampusPe Alerts -> Join Community`).
   - Live job feed (`4,420+` openings via `GET /api/jobs/live`), job type pills (`All Types`, `Full-Time`, `Part-Time`, `Internship`, `Freelance`, `Gig/Flexible`), geography toggle (`India` / `Worldwide`), `Location` input, filter controls (`Work Mode`, `Experience`, `Sort By`, `Salary`, `Posted`, mobile `More filters`), AI search bar (`Ask CampusPe anything...`, `Search by voice`), `Upload Resume` CTA, and job cards (`View Details`, `Apply`, `Auto Apply`).
3. **SEO Explore Directory (`/explore` and `/explore/*`)**:
   - Aggregated counts and links by job type, city, and field, plus newest jobs list.
4. **Authentication & Role Onboarding (`Sign In` / `Sign Up` Modals)**:
   - **Sign In**: `Continue with Google`, Email + Password, `Remember me`, `Forgot password?` (*Reset Password — 6-digit code*).
   - **Sign Up**: Role selection (`Candidate`, `I Represent a College` -> `/coming-soon/college`, `I'm Hiring` -> `/coming-soon/company`); Candidate registration (`Name`, `Mobile +91`, `Email`, `Password 8–64 characters`, Terms & Privacy checkbox).
   - **Session Endpoint**: `GET /api/auth/me`.
5. **Waitlist / Coming Soon Pages (`/coming-soon/college`, `/coming-soon/company`)**:
   - Email notification signup (`Notify Me`).

---

## 3. Requirement Traceability Matrix (Assignment Mapping)

| Assignment Requirement | Planned Coverage | Target Test Cases | Deliverable Folder |
| :--- | :--- | :--- | :--- |
| **Test planning** | Master Test Plan, scope, strategy, risks, entry/exit criteria | N/A (this document) | `01-Test-Plan/` |
| **Test case creation** | 70 test cases covering Positive, Negative, Boundary, Edge, E2E | `TC-001` to `TC-070` | `02-Test-Cases/` |
| **Manual testing** | Smoke, Functional, Exploratory, Integration, Regression, Usability | `TC-001` to `TC-070` | `02-Test-Cases/` |
| **Bug reporting** | Reproducible defects, severity/priority, impact, screenshots | Logged during execution | `03-Bug-Reports/` |
| **Automation** | >= 5 meaningful scenarios in Playwright (JavaScript) | Selected from `TC-001`..`TC-065` after review | `04-Automation-Playwright/` |
| **API testing** | Status codes, schema, query validation, error handling, data consistency | `TC-049` to `TC-055` | `05-API-Testing/` |
| **Authentication** | Registration, login, password reset, session, roles, access controls | `TC-031` to `TC-042`, `TC-066` | `02-Test-Cases/`, `03-Bug-Reports/` |
| **UI/UX & compatibility** | Usability, accessibility, responsive (`1280x800`, `768x1024`, `375x812`), cross-browser | `TC-056` to `TC-062` | `06-UI-UX-Compatibility/` |
| **Optional challenges** | AI Resume/Search/JD accuracy, non-destructive security headers, page performance, Chrome extension (Blocked) | `TC-043` to `TC-048`, `TC-063` to `TC-065`, `TC-070` | `05-API-Testing/`, `06-UI-UX-Compatibility/`, `07-Final-QA-Summary/` |

---

## 4. Detailed Scope & Assignment Restrictions

### 4.1 Strict Safety & Compliance Rules
- **Environment Restriction**: Test **only** `https://preprod-5927.campuspe.com/` and its pre-prod API `https://api-preprod.campuspe.com/`. Never touch production (`www.campuspe.com`).
- **Non-Destructive Testing Only**: No SQLi/XSS exploitation that alters data, no automated vulnerability scanners, no brute-force login attempts, and no high-volume load/DDoS testing.
- **No Real Job Applications**: Never submit actual applications to third-party or live job listings.
- **Synthetic Test Data Only**: All inputs (names, emails, phones, resumes, JDs) must be synthetic.
- **Honest Reporting**: Never fabricate bugs or pass results. Unavailable or un-testable features must be marked **Blocked** with a clear technical explanation.

### 4.2 Synthetic Test Data Plan
| Data Type | Synthetic Value(s) Used | Purpose |
| :--- | :--- | :--- |
| **Synthetic Email (Valid)** | `qa.synthetic.intern2026@example.com` | Waitlist, Sign Up / Sign In validation |
| **Synthetic Email (Invalid)** | `plainaddress`, `@missinguser.com`, `user@.com` | Negative email validation |
| **Synthetic Phone (+91)** | `9999900001` (valid 10-digit format); `999990000` (9-digit), `99999000012` (11-digit), `abcdefghij` | Mobile validation & boundary checks |
| **Password Boundaries** | `Abc123!` (7 chars), `Test@123` (8 chars), 64-char string, 65-char string | Password length boundary testing (8–64 rule) |
| **Synthetic Resume** | `synthetic_qa_fresher_resume.pdf` (`<1MB`, QA/Playwright/JS skills) | AI Resume Upload & skill extraction accuracy |
| **Invalid / Oversized Files** | `invalid_resume.txt`, `oversized_dummy_11mb.pdf` | File type & >10MB boundary validation |
| **XSS / Edge Strings** | `<script>alert(1)</script>`, 300-char string, `ZzzInvalidCity999` | Safe input handling & empty-state checks |

---

## 5. Test Strategy & Testing Types Explained (Interview Reference)
1. **Smoke Testing**: Quick verification that critical pages (`/`, `/jobs`, `/explore`) load and core APIs respond (`200 OK`) before deeper testing.
2. **Functional Testing**: Verifying every feature against expected behavior using:
   - *Positive cases* (valid inputs produce expected outputs),
   - *Negative cases* (invalid inputs are rejected cleanly),
   - *Boundary Value Analysis (BVA)* (testing edges like `7/8/64/65` password chars and `10MB` file limit),
   - *Edge cases* (special characters, empty states, rapid filter switching).
3. **Integration Testing**: Verifying frontend UI actions match backend API calls and data (e.g., `/jobs` filter clicks trigger updated `/api/jobs/live` queries; `/explore` counts align with `/jobs`).
4. **End-to-End (E2E) Testing**: Simulating full realistic user journeys from Landing Page → Job Search → Multi-filter → Job Details → Back Navigation.
5. **Exploratory Testing**: Unscripted investigation to uncover unexpected bugs (e.g., floating widgets blocking clicks, trailing slash routing issues, dead `#` links).
6. **Regression Testing**: Re-running core automated Playwright tests to verify existing flows remain stable.
7. **API Testing**: Validating status codes (`200`, `204`, `4xx`, never `500`), JSON schema, pagination (`limit`/`offset`), and error handling.
8. **UI/UX, Accessibility & Compatibility**: Checking responsive layouts (Desktop `1280×800`, Tablet `768×1024`, Mobile `375×812`), keyboard navigation (`Tab`/`Esc`), empty headings/labels, and cross-browser rendering (Chrome/Edge/Firefox).

---

## 6. Defect Severity & Priority Classification

| Level | Severity (Technical / User Impact) | Priority (Fix Urgency) |
| :--- | :--- | :--- |
| **Critical / P1** | App crash, core job feed unusable, auth bypass, or 500 server error blocking primary journey | Must fix immediately before release |
| **High / P2** | Major feature broken or blocked (e.g., floating widget blocking `View Details` clicks, broken direct URL routing) | Fix before production release |
| **Medium / P3** | Partial functionality issue with workaround, filter count mismatch, inconsistent UI across pages | Fix in upcoming sprint/patch |
| **Low / P4** | Typos, minor spacing/alignment, placeholder `#` links on secondary footer items | Fix when bandwidth permits |

---

## 7. Entry & Exit Criteria
- **Entry Criteria**: Pre-prod URL accessible; folder structure, Master Test Plan, and 70 Manual Test Cases created and reviewed; synthetic test data ready.
- **Exit Criteria**: All non-blocked test cases executed with real observed results; defects logged with reproducible steps and screenshot/network evidence; `>= 5` Playwright (JavaScript) automated tests implemented and passing; API report + Postman collection, UI/UX report, and Final QA Summary completed.

---

## 8. Risks, Limitations & Mitigation
- **WAF / Bot Protection**: Direct navigation to routes like `/explore/internships` with default headless browser User-Agents can trigger `"Automated access to CampusPe is not allowed"`. Mitigation: Test interactively with realistic browser User-Agent and polite pacing, and document WAF false-positive risks clearly.
- **Unavailable Modules (`Coming Soon`)**: College Portal, Employer Portal, Mobile Apps, and Chrome Extension are unavailable/unprovided and will be formally documented as **Blocked**.
- **Authenticated Flows Without Pre-Seeded Account**: To avoid triggering real OTPs or creating unauthorized accounts, authenticated-only flows requiring verified login will be marked **Blocked** unless an authorized pre-prod test account is available.
