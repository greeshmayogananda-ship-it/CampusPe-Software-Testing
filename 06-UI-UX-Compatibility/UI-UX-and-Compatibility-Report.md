# UI/UX, Accessibility, Compatibility & Non-Destructive Security Report

- **Environment**: `https://preprod-5927.campuspe.com/`
- **Viewports Tested**: Desktop (`1280×800`), Tablet (`768×1024`), Mobile (`375×812`)
- **Browsers**: Google Chrome & Microsoft Edge (Chromium engine)
- **Screenshots Directory**: [`screenshots/`](./screenshots/)

---

## 1. Responsive Design Findings

| Viewport | Page | Horizontal Overflow | ScrollWidth / ClientWidth | Visual & Usability Assessment | Screenshot |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Desktop (`1280×800`)** | `/` (Home) | None | `1280 / 1280` | Clean 3-column role layout, crisp typography, aligned CTA buttons | [`01-home-desktop-1280x800.png`](./screenshots/01-home-desktop-1280x800.png) |
| **Desktop (`1280×800`)** | `/jobs` | None | `1280 / 1280` | Intrusive auto-popup (`wa-wrap`) blocks initial load; bottom `Ask CampusPe anything...` bar overlaps lower job card buttons | [`05-jobs-desktop-1280x800.png`](./screenshots/05-jobs-desktop-1280x800.png), [`09-jobs-after-popup-dismiss.png`](./screenshots/09-jobs-after-popup-dismiss.png) |
| **Tablet (`768×1024`)** | `/` (Home) | None | `768 / 768` | Clean responsive stacking, hamburger menu visible, no clipped cards | [`06-home-tablet-768x1024.png`](./screenshots/06-home-tablet-768x1024.png) |
| **Mobile (`375×812`)** | `/` (Home) | None | `375 / 375` | Proper single-column layout; floating hero cards adapt cleanly into 2-column compact tiles | [`07-home-mobile-375x812.png`](./screenshots/07-home-mobile-375x812.png) |
| **Mobile (`375×812`)** | `/jobs` | None | `375 / 375` | Mobile menu drawer navigates cleanly; no horizontal scroll | — |

---

## 2. UI/UX & Usability Findings

1. **Blocking Auto-Open Modal on `/jobs` (High UX Friction)**:
   - Shortly after opening `/jobs`, a full-screen `Join CampusPe WhatsApp Community` modal opens automatically (`wa-wrap`) and blocks all clicks behind it until dismissed.
   - **Recommendation**: Trigger this as a non-blocking banner/toast or only when the user clicks `CampusPe Alerts → Join Community`.
2. **Floating Search Bar Obscuring CTA Buttons on `/jobs`**:
   - Even after dismissing the WhatsApp modal, the translucent floating `Ask CampusPe anything...` bar at the bottom overlaps the `View Details` and `Auto Apply` buttons of lower visible job cards ([`09-jobs-after-popup-dismiss.png`](./screenshots/09-jobs-after-popup-dismiss.png), [`11-jobs-after-synthetic-resume.png`](./screenshots/11-jobs-after-synthetic-resume.png)).
   - **Recommendation**: Add bottom padding (`padding-bottom: 96px`) to the job feed container or dock the search bar cleanly above/below the list.
3. **Job Details Drawer Issues**:
   - Displays an empty `Work Experience:` label on roles without experience data, and the sticky `Apply on company site` footer slightly overlaps underlying text (`Category: Customer Support`) while scrolling ([`10-job-details-view.png`](./screenshots/10-job-details-view.png)).
4. **Duplicate Resume Match Banner on `/jobs`**:
   - After uploading a resume, `"Your Resume Did Its Job. Now It’s Your Turn!"` displays simultaneously in both the left sidebar card and the main feed banner ([`11-jobs-after-synthetic-resume.png`](./screenshots/11-jobs-after-synthetic-resume.png)).
5. **Coming Soon Page Inconsistency**:
   - `/coming-soon/college` shows `"— CampusPe for College"` and omits the `"*Don't worry we will not spam you :)"` note; `/coming-soon/company` omits `"CampusPe for Employers"` and includes the no-spam note ([`02-coming-soon-college.png`](./screenshots/02-coming-soon-college.png) vs [`03-coming-soon-company.png`](./screenshots/03-coming-soon-company.png)).
6. **17 Dead `#` Links & Minor Copy Typo**:
   - Footer/feature links (`About Us`, `Blogs`, `Careers`, `Cookie Policy`, `Twitter`, `Facebook`, etc.) point to `#`; homepage card contains typo `"global exposer..."`.
7. **Positive UX Highlights**:
   - Sign Up validation gives instant, helpful feedback (`"1 more digit needed"`, `"Use at least 8 characters"`, `maxlength` enforcement, disabled submit until valid) ([`04-signup-validation.png`](./screenshots/04-signup-validation.png)).

---

## 3. Accessibility Audit Summary

| Check | Result | Details |
| :--- | :---: | :--- |
| **Single H1 per Page** | **Pass** | Homepage has exactly 1 `<h1>` (`Connect 10X Faster.`). |
| **Empty Heading Tags** | **Fail** | `12` empty heading elements (`H2`, `H3`, `H4`) detected in Homepage DOM (likely hidden/skeleton carousel items lacking `aria-hidden="true"`). |
| **Image `alt` Attributes** | **Pass** | `0` images missing `alt` attribute on Homepage. |
| **Keyboard Modal Close (`Esc`)** | **Pass** | Pressing `Escape` closes Sign Up / Sign In modals cleanly. |

---

## 4. Non-Destructive Security & Performance Observations

### 4.1 Security Headers (Verified on `HEAD https://preprod-5927.campuspe.com/`)
- `strict-transport-security: max-age=31536000` — **Pass**
- `content-security-policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self' https://wa.me https://api.whatsapp.com` — **Pass**
- `x-frame-options: DENY` — **Pass**
- `x-content-type-options: nosniff` — **Pass**
- `referrer-policy: strict-origin-when-cross-origin` — **Pass**
- `permissions-policy: camera=(), geolocation=(), payment=(), usb=(), microphone=(self)` — **Pass** (scoped `microphone=(self)` for voice search)
- **CORS**: `access-control-allow-origin: https://preprod-5927.campuspe.com` (strictly scoped, not `*`).
- **Admin Route**: `/admin` redirects to `/#/admin` behind a `Sign in` screen; `GET /api/auth/me` returns `{"data":{"user":null}}` with no leaked session data.
- **XSS Input Safety**: `<script>alert(1)</script>` in `/jobs` Location input does not execute any script.

### 4.2 Performance & Availability Observations
- **Homepage Cold Load**: `2,882 ms` (`HTTP 200`, Amazon S3 + CloudFront).
- **API Latency**: `/api/auth/me` (`197 ms`), `/api/jobs/live` (`243 ms` default; `96–345 ms` on validation checks).
- **Console Errors Observed**: During multi-page navigation, 4x `404` resource/route console errors and 1x `401` (from invalid login test) were recorded.
