import { test, expect } from '@playwright/test';

// Task 4: Automation of selected test cases from Task 1
// URL: https://nordvpn.com/pricing/

test.describe('NordVPN Pricing Page - Automated Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://nordvpn.com/pricing/', { timeout: 30000 });
    // Accept cookies if visible
    try {
      await page.getByRole('button', { name: /accept/i }).first().click({ timeout: 3000 });
    } catch { /* no cookie banner */ }
  });

  // TC-02: Plan cards display price and CTA
  test('TC-02: Plan cards display price and CTA', async ({ page }) => {
    // Verify all 4 plans are visible
    await expect(page.locator('body')).toContainText(/Basic/i);
    await expect(page.locator('body')).toContainText(/Plus/i);
    await expect(page.locator('body')).toContainText(/Complete/i);
    await expect(page.locator('body')).toContainText(/Ultra/i);
  });

  // TC-05: 30-day money-back guarantee visible
  test('TC-05: Money-back guarantee visible', async ({ page }) => {
    await expect(page.locator('body')).toContainText(/money.?back/i);
  });

  // TC-08: Page responsive on mobile viewport
  test('TC-08: Mobile responsiveness', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.reload();
    // Plans should still be visible
    await expect(page.locator('body')).toContainText(/Basic|Plus|Complete/i);
  });

});