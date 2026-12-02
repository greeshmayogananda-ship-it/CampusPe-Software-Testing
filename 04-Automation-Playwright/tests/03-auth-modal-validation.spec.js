// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('03 - Authentication Modal Validation & Boundaries', () => {
  test('Sign Up modal displays 3 roles and validates Candidate form boundaries (synthetic data)', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Sign Up' }).first().click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: /Candidate/i }).first()).toBeVisible();
    await expect(dialog.getByRole('button', { name: /I Represent a College/i })).toBeVisible();
    await expect(dialog.getByRole('button', { name: /I’m Hiring|I'm Hiring/i })).toBeVisible();

    // Select Candidate role
    await dialog.getByRole('button', { name: /Candidate/i }).first().click();

    const createBtn = dialog.getByRole('button', { name: 'Create Account' });
    // Empty state: submit button must stay disabled
    await expect(createBtn).toBeDisabled();

    // Fill synthetic fields with invalid lower-boundary password (7 chars) & 9-digit phone
    await dialog.getByPlaceholder('Enter your name').fill('Aarav Sharma');
    await dialog.getByPlaceholder('10-digit mobile number').fill('999990000');
    await dialog.getByPlaceholder('Enter your email').fill('qa.synthetic.intern2026@example.com');
    await dialog.getByPlaceholder('Enter your password').fill('Abc123!');
    await dialog.locator('input[type="checkbox"]').check();

    // Still invalid -> disabled
    await expect(createBtn).toBeDisabled();

    // Valid lower boundary (8 chars) + valid 10-digit synthetic phone -> button enabled (do NOT submit real OTP)
    await dialog.getByPlaceholder('10-digit mobile number').fill('9999900001');
    await dialog.getByPlaceholder('Enter your password').fill('Test@123');
    await expect(createBtn).toBeEnabled();

    // Close modal with Escape key
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  });

  test('Sign In modal validates wrong synthetic credentials and Forgot Password view', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Sign In' }).first().click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const signInSubmit = dialog.locator('button[type="submit"]').first();
    await expect(signInSubmit).toBeDisabled();

    await dialog.getByPlaceholder('you@example.com').fill('qa.nonexistent.2026@example.com');
    await dialog.getByPlaceholder('Enter your password').fill('WrongPassword123!');
    await expect(signInSubmit).toBeEnabled();
    await signInSubmit.click();

    // Expect graceful error or rate-limit feedback inside dialog (no crash)
    await expect(dialog).toContainText(/invalid|incorrect|not found|failed|error|too many tries|wait a minute/i, { timeout: 10000 });

    // Check Forgot Password screen
    await dialog.getByText(/Forgot password\?/i).click();
    await expect(dialog.getByText(/Reset Password/i)).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Send Code' })).toBeVisible();
  });
});
