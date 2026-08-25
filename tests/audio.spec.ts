import { test, expect } from '@playwright/test';

test.describe('Global Audio Controller & Persistence', () => {
  test('should display floating mute button on landing page and toggle volume state', async ({ page }) => {
    await page.goto('/');

    // Floating volume control button should be visible
    const volumeBtn = page.locator('[data-testid="volume-toggle-button"]');
    await expect(volumeBtn).toBeVisible();

    // Default should be unmuted (checking for no-mute indicator, e.g. text/icon)
    await expect(volumeBtn).not.toHaveAttribute('data-muted', 'true');

    // Click to mute
    await volumeBtn.click();
    await expect(volumeBtn).toHaveAttribute('data-muted', 'true');

    // Refresh page and assert that it remains muted (persistent storage check)
    await page.reload();
    const volumeBtnReloaded = page.locator('[data-testid="volume-toggle-button"]');
    await expect(volumeBtnReloaded).toHaveAttribute('data-muted', 'true');

    // Click to unmute again
    await volumeBtnReloaded.click();
    await expect(volumeBtnReloaded).not.toHaveAttribute('data-muted', 'true');
  });
});
