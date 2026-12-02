// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('01 - Smoke & Core Navigation', () => {
  test('Homepage loads with HTTP 200, hero heading, nav controls, and zero page errors', async ({ page }) => {
    const consoleErrors = [];
    const pageErrors = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/CampusPe/i);

    await expect(page.getByRole('heading', { name: /Connect 10X Faster/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Jobs' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign Up' }).first()).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Opportunity Feed, App Showcase carousel, and JD prompt template interact cleanly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const feedHeading = page.getByText('CampusPe Opportunity Feed');
    await feedHeading.scrollIntoViewIfNeeded();
    await expect(feedHeading).toBeVisible();

    const reactChip = page.getByRole('button', { name: /Frontend Eng \(React\)/i });
    await reactChip.scrollIntoViewIfNeeded();
    await reactChip.click();
    await expect(page.getByLabel('Job description')).not.toHaveValue('');

    const slide2Btn = page.getByRole('button', { name: 'Show app screen 2' });
    await slide2Btn.scrollIntoViewIfNeeded();
    await slide2Btn.click();
    await expect(slide2Btn).toBeVisible();
  });

  test('Navigate from Homepage to /jobs via Explore Jobs CTA', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Explore Jobs' }).click();

    await expect(page).toHaveURL(/\/jobs/);
    await expect(page.getByText(/available jobs/i)).toBeVisible({ timeout: 15000 });
  });
});
