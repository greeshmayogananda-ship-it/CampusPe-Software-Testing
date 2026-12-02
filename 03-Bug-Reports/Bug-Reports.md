# Bug Reports — CampusPe Pre-Production Platform

- **Environment**: `https://preprod-5927.campuspe.com/` (`https://api-preprod.campuspe.com/`)
- **Date**: 2 December 2026
- **Total Verified Defects**: **9** (`2 High`, `5 Medium`, `2 Low`)
- **Rule**: Every bug listed below was directly observed and reproduced during testing. No defects were invented.

---

## Summary Table

| Bug ID | Title | Module | Severity | Priority | Status |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **BUG-001** | Direct URL navigation or browser refresh on SPA routes (e.g., `/coming-soon/college`) returns HTTP 404 | Routing / Infra | High | P2 | Open |
| **BUG-002** | Auto-opening WhatsApp modal & floating AI search bar intercept/overlap job card `View Details` and `Apply` buttons | `/jobs` UI/UX | High | P2 | Open |
| **BUG-003** | `/api/jobs/live` validation errors return copy-pasted `"Could not save LinkedIn setup..."` message | Backend API | Medium | P3 | Open |
| **BUG-004** | Inconsistent Resume Upload limits & formats between Homepage (`DOC`, `10MB`) and `/jobs` (`PDF/DOCX`, `25MB`) | Resume Upload | Medium | P3 | Open |
| **BUG-005** | Internship count mismatch (`/explore`: `46` vs `/jobs`: `38`) & GBP/global freelance role under default `India` filter | Data Consistency | Medium | P3 | Open |
| **BUG-006** | 17 footer & navigation links use dead `href="#"` placeholders (`About Us`, `Blogs`, `Twitter`, `Cookie Policy`, etc.) | Landing / Footer | Medium | P3 | Open |
| **BUG-007** | Accessibility & drawer UI issues: 12 empty headings (`H2–H4`), blank `Work Experience:`, and waitlist page inconsistency | Accessibility / UI | Medium | P3 | Open |
| **BUG-008** | Copy & AI tagging defects: `"global exposer"` typo, duplicate Resume Match banner, and QA job tagged `"Design"` | Copy / AI Tagging | Low | P4 | Open |
| **BUG-009** | Direct route `/explore/internships` returns `"Automated access to CampusPe is not allowed"` for automated User-Agents | Routing / WAF | Low | P4 | Open |

---

## Detailed Bug Reports

### BUG-001: Direct URL Access / Refresh on SPA Sub-Routes Returns HTTP 404
- **Severity**: High | **Priority**: P2
- **User Impact**: Users who refresh, bookmark, or open a shared link like `/coming-soon/college` or `/coming-soon/company` directly in a new tab receive an HTTP `404 Not Found` error instead of the page.
- **Steps to Reproduce**:
  1. Open a fresh browser tab or run `curl -sIL https://preprod-5927.campuspe.com/coming-soon/college`.
  2. Observe the HTTP redirect and response status.
- **Expected Result**: CloudFront/S3 should serve the SPA `index.html` with `200 OK` so client-side routing renders `/coming-soon/college`.
- **Actual Result**: Server responds with `301 Moved Permanently` to `/coming-soon/college/` followed by `404 Not Found` (`net::ERR_HTTP_RESPONSE_CODE_FAILURE` in Chrome/Playwright). Clicking the button via SPA navigation works, confirming it is a hosting/rewrite configuration issue.
- **Evidence**: Observed `HTTP/1.1 404 Not Found` via `curl -sIL` and `ERR_HTTP_RESPONSE_CODE_FAILURE` in Playwright.

---

### BUG-002: Auto-Opening WhatsApp Modal & Floating Search Bar Overlap Job Card Action Buttons
- **Severity**: High | **Priority**: P2
- **User Impact**: On `/jobs`, an unrequested full-screen `Join CampusPe WhatsApp Community` modal blocks the page shortly after load; even after dismissing it, the sticky bottom `Ask CampusPe anything...` bar sits directly over the bottom visible job card's `View Details` and `Auto Apply` buttons, blocking or obscuring clicks.
- **Steps to Reproduce**:
  1. Navigate to `https://preprod-5927.campuspe.com/jobs`.
  2. Wait 2–3 seconds and attempt to click `View Details` on a job card.
  3. Dismiss the WhatsApp popup (`Maybe later`) and observe the bottom visible job card behind the floating search bar.
- **Expected Result**: Users should be able to browse and click job cards immediately without an intrusive modal blocking pointer events, and sticky search bars should have bottom padding or clear z-index separation so buttons are never obscured.
- **Actual Result**: `<div class="wa-wrap">` intercepts pointer events until dismissed, and the floating `Ask CampusPe anything...` bar overlaps the lower job card's `View Details` / `Auto Apply` buttons.
- **Evidence**:
  - [`05-jobs-desktop-1280x800.png`](../06-UI-UX-Compatibility/screenshots/05-jobs-desktop-1280x800.png)
  - [`09-jobs-after-popup-dismiss.png`](../06-UI-UX-Compatibility/screenshots/09-jobs-after-popup-dismiss.png)

---

### BUG-003: `/api/jobs/live` Returns Copy-Pasted `"Could not save LinkedIn setup..."` Validation Error Message
- **Severity**: Medium | **Priority**: P3
- **User Impact**: API consumers or frontend error banners displaying `error.message` show an unrelated, confusing message mentioning "LinkedIn setup".
- **Steps to Reproduce**:
  1. Send `GET https://api-preprod.campuspe.com/api/jobs/live?limit=-5` (or `limit=0`, `limit=99999`, `offset=9999999`, `sort=invalid_sort`).
  2. Inspect the JSON error response.
- **Expected Result**: `error.message` should accurately describe job search query validation (e.g., `"Invalid job search query parameters. Please check: limit."`).
- **Actual Result**: Returns HTTP `400` with:
  ```json
  {"error":{"code":"VALIDATION_ERROR","message":"Could not save LinkedIn setup. Please check: limit.","details":[{"path":["limit"],"message":"Too small: expected number to be >=1"}]}}
  ```
- **Evidence**: Reproduced across 5 boundary/negative API requests (`limit=-5`, `limit=0`, `limit=99999`, `offset=9999999`, `sort=invalid_sort`).

---

### BUG-004: Inconsistent Resume Upload Formats & Size Limits Between `/` and `/jobs`
- **Severity**: Medium | **Priority**: P3
- **User Impact**: Users see conflicting instructions depending on which page they upload their resume from (`.doc` and `10MB` on Homepage vs. no `.doc` and `25MB` on `/jobs`).
- **Steps to Reproduce**:
  1. Visit `/` and scroll to `TRY IT LIVE` → `Upload your resume` (`PDF, DOC, or DOCX · Up to 10MB`).
  2. Navigate to `/jobs` and click `Upload Resume` (`PDF, DOCX · up to 25MB`).
- **Expected Result**: Both upload flows should advertise and enforce consistent file formats and maximum size limits.
- **Actual Result**: Homepage states `PDF, DOC, or DOCX · Up to 10MB`, while `/jobs` modal states `PDF, DOCX` and `(up to 25MB)`.
- **Evidence**: Verified directly in DOM text and modal inspection on `/` and `/jobs`.

---

### BUG-005: Job Count & Geography Filter Inconsistency (`/explore` vs `/jobs`)
- **Severity**: Medium | **Priority**: P3
- **User Impact**: Candidates see `Internships in India (46)` on `/explore`, but only `38` internships on `/jobs`; also, global GBP freelance listings (`£20–250 GBP`, `Remote · Project`) appear at the top of the default `India` filter.
- **Steps to Reproduce**:
  1. Open `/explore` and note `Internships in India (46)`.
  2. Open `/jobs` (default `India` toggle) and click `Internship` → note `38 jobs match your filters`.
  3. On default `/jobs` (`India`), inspect the first job card (`Microsoft 365 Email Setup Expert`, `£20–250 GBP`, `Remote · Project`).
- **Expected Result**: Category counts should stay synchronized across `/explore` and `/jobs`, and `India` filter should prioritize India-specific roles/INR compensation unless `Worldwide` is selected.
- **Actual Result**: `/explore` shows `46` while `/jobs` returns `38`; a GBP-denominated global freelance project appears #1 under `India`.
- **Evidence**: Verified via UI and `GET /api/jobs/live?country=india&type=Internship`.

---

### BUG-006: 17 Footer & Feature Links Use Dead `href="#"` Placeholders
- **Severity**: Medium | **Priority**: P3
- **User Impact**: Clicking links like `About Us`, `Blogs`, `Careers`, `Cookie Policy`, `Refund & Cancellation Policy`, `Grievance Redressal`, `Twitter`, or `Facebook` scrolls to the top (`#`) instead of opening real content or showing a "Coming Soon" notice.
- **Steps to Reproduce**:
  1. Scroll to the footer on `https://preprod-5927.campuspe.com/`.
  2. Inspect or click `About Us`, `Blogs`, `Careers`, `Cookie Policy`, `Twitter`, `Facebook`, etc.
- **Expected Result**: All published links should point to real pages or clearly indicate unavailable/coming-soon status.
- **Actual Result**: 17 `<a>` elements have `href="#"`.
- **Evidence**: Automated DOM link audit on `/`.

---

### BUG-007: Accessibility & UI Consistency Gaps (Empty Headings, Blank `Work Experience:`, Waitlist Mismatch)
- **Severity**: Medium | **Priority**: P3
- **User Impact**: Screen-reader users encounter 12 empty heading elements (`H2`, `H3`, `H4`); job details drawer displays an empty `Work Experience:` field with slight sticky-button overlap; `/coming-soon/company` omits the role title header shown on `/coming-soon/college`.
- **Steps to Reproduce**:
  1. Inspect heading tags on `/` (`12` empty `H2`/`H3`/`H4` tags).
  2. Open `View Details` on `Microsoft 365 Email Setup Expert` on `/jobs` and inspect `Work Experience:` and bottom sticky CTA.
  3. Compare `/coming-soon/college` vs `/coming-soon/company`.
- **Expected Result**: No empty headings; hide/show `"Not specified"` for empty experience; consistent headings on both Coming Soon pages.
- **Actual Result**: `12` empty headings on `/`; blank `Work Experience:` and sticky CTA overlap on `Category: Customer Support`; `/coming-soon/company` lacks `"CampusPe for Employers"` label.
- **Evidence**:
  - [`10-job-details-view.png`](../06-UI-UX-Compatibility/screenshots/10-job-details-view.png)
  - [`02-coming-soon-college.png`](../06-UI-UX-Compatibility/screenshots/02-coming-soon-college.png)
  - [`03-coming-soon-company.png`](../06-UI-UX-Compatibility/screenshots/03-coming-soon-company.png)

---

### BUG-008: Spelling Typo, Duplicate Resume Match Banner, and Job Category Misclassification
- **Severity**: Low | **Priority**: P4
- **User Impact**: Minor polish and AI/data-tagging quality issues reduce perceived professionalism.
- **Steps to Reproduce**:
  1. On `/`, inspect the `IIM Bangalore` card in `CampusPe Opportunity Feed` (`"global exposer..."` instead of `"global exposure..."`).
  2. On `/jobs`, upload a synthetic PDF resume and observe both the left sidebar and main feed header (`"Your Resume Did Its Job. Now It's Your Turn!"` appears twice simultaneously).
  3. Search `"QA engineer"` on `/jobs` and inspect API category for `Senior QA Engineer (Selenium, Java, API/UI Automation)` (`"category": "Design"`).
- **Expected Result**: Correct spelling (`exposure`), non-duplicated match banner, and accurate `QA & Testing` category tagging.
- **Actual Result**: Typo `"exposer"`, duplicate banner on `/jobs`, and QA Engineer job tagged as `"Design"`.
- **Evidence**: [`11-jobs-after-synthetic-resume.png`](../06-UI-UX-Compatibility/screenshots/11-jobs-after-synthetic-resume.png) and `/api/jobs/live` JSON response.

---

### BUG-009: Bot-Protection Blocks Direct `/explore/internships` Requests for Default Headless User-Agents
- **Severity**: Low | **Priority**: P4
- **User Impact**: Automated browser monitors or preview crawlers hitting `/explore/internships` directly receive plain text `"Automated access to CampusPe is not allowed. See https://www.campuspe.com/robots.txt"`.
- **Steps to Reproduce**:
  1. Navigate directly to `https://preprod-5927.campuspe.com/explore/internships` using default headless Chromium UA.
- **Expected Result**: Pre-production QA/test environments should allow authorized test runners cleanly (or return a structured 403 page).
- **Actual Result**: Plain text robots block message returned with empty title.
- **Evidence**: Observed during initial Playwright exploration (`explore_pages.js`).
