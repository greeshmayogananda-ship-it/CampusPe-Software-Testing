# API Testing Report — CampusPe Pre-Production

- **API Base URL**: `https://api-preprod.campuspe.com`
- **Authorized Origin**: `https://preprod-5927.campuspe.com`
- **Postman Collection**: [`CampusPe-Preprod.postman_collection.json`](./CampusPe-Preprod.postman_collection.json)
- **Testing Scope**: Authorized public, session, and job-feed APIs observed via browser traffic (non-destructive, read-only & validation checks).

---

## 1. Summary of API Endpoints Tested

| Endpoint | Method | Scenario | Expected | Actual Status | Latency | Result |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `/api/auth/me` | `GET` | Unauthenticated session check | `200 OK` with `user: null` | `200` | `197 ms` | **Pass** |
| `/api/jobs/live?country=india&sort=recommended&limit=20&offset=0` | `GET` | Default India job feed & schema | `200 OK`, `<= 20` jobs, valid schema | `200` | `243 ms` | **Pass** |
| `/api/jobs/live?country=india&sort=recommended&limit=10&offset=0` & `offset=10` | `GET` | Pagination offset consistency | `200 OK`, `0` duplicate IDs across pages | `200` | — | **Pass** |
| `/api/jobs/live?country=india&type=Internship&limit=10&offset=0` | `GET` | Job type filter (`Internship`) | `200 OK`, all items `type === "Internship"` | `200` | — | **Pass** |
| `/api/jobs/live?country=worldwide&limit=10&offset=0` | `GET` | Worldwide country param probe | Clean 200 or clear validation message | `400` | — | **Observation / Fail** (UI uses a different param or `worldwide` is rejected) |
| `/api/jobs/live?limit=-5` | `GET` | Negative limit boundary | `400 Bad Request` with clear message | `400` | `149 ms` | **Fail (Misleading Error Message)** |
| `/api/jobs/live?limit=0` | `GET` | Zero limit boundary | `400 Bad Request` with clear message | `400` | `345 ms` | **Fail (Misleading Error Message)** |
| `/api/jobs/live?limit=99999` | `GET` | Upper bound > 60 (`limit`) | `400 Bad Request` with clear message | `400` | `250 ms` | **Fail (Misleading Error Message)** |
| `/api/jobs/live?offset=9999999&limit=10` | `GET` | Upper bound > 1000 (`offset`) | `400 Bad Request` with clear message | `400` | `96 ms` | **Fail (Misleading Error Message)** |
| `/api/jobs/live?sort=invalid_sort&limit=5` | `GET` | Invalid sort enum | `400 Bad Request` with clear message | `400` | — | **Fail (Misleading Error Message)** |
| `/api/jobs/live` | `DELETE` | Unsupported HTTP method | `404` or `405` without 500 | `404` | — | **Pass** |
| `/api/nonexistent-endpoint-qa` | `GET` | Unknown API route | `404 NOT_FOUND` JSON | `404` | — | **Pass** |

---

## 2. Detailed Findings & Observations

### 2.1 Defect Found: Copy-Pasted Validation Error Message on `/api/jobs/live`
- **Observed Payload** (when sending `limit=-5`, `limit=0`, `limit=99999`, `offset=9999999`, or `sort=invalid_sort`):
  ```json
  {
    "error": {
      "code": "VALIDATION_ERROR",
      "message": "Could not save LinkedIn setup. Please check: limit.",
      "details": [
        {
          "path": ["limit"],
          "message": "Too small: expected number to be >=1"
        }
      ]
    }
  }
  ```
- **Why this is a bug**: While HTTP `400` and the `details` array are properly enforced (good server-side validation!), the top-level `error.message` says **`"Could not save LinkedIn setup. Please check: limit."`**—a copy-pasted message from an unrelated LinkedIn setup endpoint. If a frontend displays `error.message` to a user, it will confuse them.

### 2.2 Schema & CORS Verification
- **CORS Header**: `access-control-allow-origin: https://preprod-5927.campuspe.com` properly restricts cross-origin access to the authorized pre-production origin rather than wildcard `*`.
- **Job Object Fields Observed**: `id`, `source`, `sourceName`, `title`, `company`, `location`, `india`, `workplace`, `type`, `category`, `experience`, `department`, `salary`, `salaryLpa`, `salaryMin`, `salaryMax`, `unpaid`, `skills`, `publishedAt`, `jobUrl`, `applyUrl`, `autoApply`, `terms`.
- **Metadata Fields Observed**: `jobs`, `facets`, `resumeActive`, `similarActive`, `salaryNote`, `searchNote`, `total` (`4420`), `totalAll`, `indiaTotal`, `updatedAt`, `pagination`.

### 2.3 Data Consistency Observation (`/jobs` API vs `/explore`)
- `GET /api/jobs/live?country=india&type=Internship` returned `data.total = 38`.
- Meanwhile, the `/explore` directory page displayed `Internships in India (46)`.
- **Explanation**: Likely caused by separate cache/aggregation intervals or different filtering rules between the static SEO `/explore` page and the live `/api/jobs/live` feed, which should be documented for product consistency.

### 2.4 Blocked API Areas
- **Authenticated User / Profile / Application / College / Employer APIs**: Not tested because no pre-seeded authenticated test account was provided, and College/Employer portals are marked *Coming Soon*.
