// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('02 - Job Search, Filters & Edge Cases', () => {
  test.beforeEach(async ({ page }) => {
    // Automatically dismiss the async WhatsApp Community modal if it blocks interactions (see BUG-002)
    await page.addLocatorHandler(
      page.getByRole('button', { name: /Maybe later/i }),
      async (btn) => { await btn.click(); }
    );

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Jobs' }).first().click();
    await expect(page).toHaveURL(/\/jobs/);
    await expect(page.getByText(/\d[\d,]*\s+available jobs/i)).toBeVisible({ timeout: 15000 });
  });

  test('Live job feed renders job cards and filters by Internship then resets to All Types', async ({ page }) => {
    const viewDetailsButtons = page.locator('button:has-text("View Details")');
    await expect(viewDetailsButtons.first()).toBeVisible({ timeout: 15000 });
    const initialCount = await viewDetailsButtons.count();
    expect(initialCount).toBeGreaterThan(0);

    // Filter by Internship
    await page.getByRole('button', { name: 'Internship', exact: true }).click();
    await expect(page.getByText(/\d[\d,]*\s+(available jobs|jobs match your filters)/i)).toBeVisible();

    // Reset to All Types
    await page.getByRole('button', { name: 'All Types', exact: true }).click();
    await expect(viewDetailsButtons.first()).toBeVisible({ timeout: 15000 });
  });

  test('Geography toggle switches between India and Worldwide', async ({ page }) => {
    const worldwideBtn = page.getByRole('button', { name: 'Worldwide', exact: true });
    await worldwideBtn.click();
    await expect(page.getByText(/\d[\d,]*\s+(available jobs|jobs match your filters)/i)).toBeVisible({ timeout: 15000 });

    const indiaBtn = page.getByRole('button', { name: 'India', exact: true });
    await indiaBtn.click();
    await expect(page.getByText(/\d[\d,]*\s+(available jobs|jobs match your filters)/i)).toBeVisible({ timeout: 15000 });
  });

  test('Location filter handles valid city and invalid city + XSS string safely', async ({ page }) => {
    const locationInput = page.getByPlaceholder('Location');
    await locationInput.fill('Bengaluru');
    await locationInput.press('Enter');
    await page.waitForTimeout(1000);
    await expect(page.getByText(/\d[\d,]*\s+(available jobs|jobs match your filters)/i)).toBeVisible();

    // Negative test: non-existent city
    await locationInput.fill('ZzzInvalidCity999');
    await locationInput.press('Enter');
    await page.waitForTimeout(1000);
    await expect(page.locator('body')).toBeVisible();

    // Security / Edge test: XSS string must not trigger alert dialog
    let dialogTriggered = false;
    page.on('dialog', () => { dialogTriggered = true; });
    await locationInput.fill('<script>alert(1)</script>');
    await locationInput.press('Enter');
    await page.waitForTimeout(1000);
    expect(dialogTriggered).toBe(false);
  });
});
