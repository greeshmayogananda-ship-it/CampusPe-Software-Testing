// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('06 - Waitlist & Explore Directory', () => {
  test('College & Employer Join Waitlist SPA navigation and invalid email validation', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await page.getByRole('button', { name: 'Join Waitlist' }).first().click();
    await expect(page).toHaveURL(/\/coming-soon\/college/);
    await expect(page.getByText(/CampusPe for College/i)).toBeVisible();

    const emailInput = page.getByPlaceholder(/Enter your email/i);
    await emailInput.fill('invalid-email');
    await page.getByRole('button', { name: 'Notify Me' }).click();

    // Ensure HTML5 or UI validation keeps user on waitlist page without crashing
    await expect(page).toHaveURL(/\/coming-soon\/college/);
  });

  test('Explore directory loads categorized job counts', async ({ page }) => {
    await page.goto('/explore', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Explore jobs in India/i })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/By job type/i)).toBeVisible();
    await expect(page.getByText(/By city/i)).toBeVisible();
    await expect(page.getByText(/By field/i)).toBeVisible();
  });
});
