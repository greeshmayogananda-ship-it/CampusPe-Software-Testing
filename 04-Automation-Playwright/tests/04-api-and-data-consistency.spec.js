// @ts-check
const { test, expect } = require('@playwright/test');

const API_BASE = 'https://api-preprod.campuspe.com';
const HEADERS = {
  Origin: 'https://preprod-5927.campuspe.com',
  Referer: 'https://preprod-5927.campuspe.com/',
};

test.describe('04 - Authorized API & Data Consistency Tests', () => {
  test('GET /api/auth/me returns 200 (user: null) or 429 rate-limit when unauthenticated', async ({ request }) => {
    const res = await request.get(`${API_BASE}/api/auth/me`, { headers: HEADERS });
    expect([200, 429]).toContain(res.status());
    if (res.status() === 200) {
      const json = await res.json();
      expect(json).toHaveProperty('data');
      expect(json.data.user).toBeNull();
    }
  });

  test('GET /api/jobs/live validates schema, pagination, and zero duplicate IDs across pages', async ({ request }) => {
    const page1Res = await request.get(`${API_BASE}/api/jobs/live?country=india&sort=recommended&limit=10&offset=0`, { headers: HEADERS });
    expect(page1Res.status()).toBe(200);
    const p1 = await page1Res.json();

    expect(Array.isArray(p1.data.jobs)).toBe(true);
    expect(p1.data.jobs.length).toBeLessThanOrEqual(10);
    expect(typeof p1.data.total).toBe('number');

    const firstJob = p1.data.jobs[0];
    expect(firstJob).toHaveProperty('id');
    expect(firstJob).toHaveProperty('title');
    expect(firstJob).toHaveProperty('company');
    expect(firstJob).toHaveProperty('location');
    expect(firstJob).toHaveProperty('type');

    const page2Res = await request.get(`${API_BASE}/api/jobs/live?country=india&sort=recommended&limit=10&offset=10`, { headers: HEADERS });
    expect(page2Res.status()).toBe(200);
    const p2 = await page2Res.json();

    const ids1 = p1.data.jobs.map((j) => j.id);
    const ids2 = p2.data.jobs.map((j) => j.id);
    const duplicates = ids1.filter((id) => ids2.includes(id));
    expect(duplicates).toEqual([]);
  });

  test('GET /api/jobs/live handles negative/extreme query boundaries safely (no 500)', async ({ request }) => {
    const cases = [
      `${API_BASE}/api/jobs/live?limit=-5`,
      `${API_BASE}/api/jobs/live?limit=0`,
      `${API_BASE}/api/jobs/live?limit=99999`,
      `${API_BASE}/api/jobs/live?sort=invalid_sort`,
    ];

    for (const url of cases) {
      const res = await request.get(url, { headers: HEADERS });
      expect(res.status()).toBe(400);
      const body = await res.json();
      expect(body).toHaveProperty('error');
      expect(body.error.code).toBe('VALIDATION_ERROR');
    }
  });

  test('UI available job count on /jobs matches API data.total', async ({ page, request }) => {
    const apiRes = await request.get(`${API_BASE}/api/jobs/live?country=india&sort=recommended&limit=20&offset=0`, { headers: HEADERS });
    const apiJson = await apiRes.json();
    const apiTotal = apiJson.data.total;

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Jobs' }).first().click();
    const countLocator = page.getByText(/\d[\d,]*\s+available jobs/i);
    await expect(countLocator).toBeVisible({ timeout: 15000 });

    const uiText = await countLocator.innerText();
    const uiTotal = Number(uiText.replace(/[^\d]/g, ''));
    expect(uiTotal).toBe(apiTotal);
  });
});
