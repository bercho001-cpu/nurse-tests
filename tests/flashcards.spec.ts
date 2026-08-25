import { test, expect } from '@playwright/test';

test.describe('3D Flashcards Trainer', () => {
  test.beforeEach(async ({ page }) => {
    // Directly navigate to flashcards page with target queries
    await page.goto('/flashcards?career=licenciatura-en-enfermeria&year=2-ano&subject=cuidados-del-adulto-y-del-anciano&exam=segundo-parcial');
  });

  test('should display active flashcards dashboard and the first card from PDF', async ({ page }) => {
    // Title is present
    await expect(page.locator('h1')).toContainText('Flashcards');
    
    // Check that we display the total cards count
    await expect(page.locator('text=Tarjeta 1 de')).toBeVisible();

    // Verify first card's front content is loaded (Sepsis definition check)
    const cardFront = page.locator('[data-testid="flashcard-front"]');
    await expect(cardFront).toBeVisible();
    await expect(cardFront).toContainText('sepsis');
  });

  test('should flip card to show back on click', async ({ page }) => {
    const cardContainer = page.locator('[data-testid="flashcard-container"]');
    const cardBack = page.locator('[data-testid="flashcard-back"]');

    // Initially back is hidden or face down, let's click it to flip
    await expect(cardBack).not.toBeVisible(); // or check rotation style if absolute overlap
    await cardContainer.click();

    // After click, back should be visible and contain definition
    await expect(cardBack).toBeVisible();
    await expect(cardBack).toContainText('disfunción orgánica');
  });

  test('should navigate between cards with next and previous buttons', async ({ page }) => {
    const progressLabel = page.locator('[data-testid="flashcard-progress"]');
    await expect(progressLabel).toContainText('Tarjeta 1 de');

    // Click Next
    await page.locator('text=Siguiente').click();
    await expect(progressLabel).toContainText('Tarjeta 2 de');

    // Click Anterior
    await page.locator('text=Anterior').click();
    await expect(progressLabel).toContainText('Tarjeta 1 de');
  });

  test('should filter flashcards by clinical categories', async ({ page }) => {
    // Click category filter "Tuberculosis"
    await page.locator('text=Tuberculosis').first().click();

    // Wait and check that we are on a filtered deck
    const progressLabel = page.locator('[data-testid="flashcard-progress"]');
    await expect(progressLabel).toContainText('Tarjeta 1 de 5'); // Out of our 5 TBC cards

    const cardFront = page.locator('[data-testid="flashcard-front"]');
    await expect(cardFront).toContainText('Mycobacterium tuberculosis');
  });
});
