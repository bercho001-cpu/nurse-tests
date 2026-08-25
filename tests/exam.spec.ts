import { test, expect } from '@playwright/test';

test.describe('Multiple-Choice Exam Simulator', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate directly to the target exam
    await page.goto('/exam?career=licenciatura-en-enfermeria&year=2-ano&subject=cuidados-del-adulto-y-del-anciano&exam=segundo-parcial');
  });

  test('should load the exam container and show the first question', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Simulador de Examen');
    await expect(page.locator('text=Pregunta 1 de 35')).toBeVisible();

    // The first question text should be present
    const questionText = page.locator('[data-testid="question-text"]');
    await expect(questionText).toBeVisible();
    await expect(questionText).toContainText('septicemia');
  });

  test('should evaluate choice instantly, show explanation, and lock inputs', async ({ page }) => {
    // Look for options on page
    const optionB = page.locator('text=La septicemia es la presencia y multiplicación');
    await expect(optionB).toBeVisible();

    // Explanation should not be visible before answering
    await expect(page.locator('[data-testid="explanation-box"]')).not.toBeVisible();

    // Click the correct answer Option B
    await optionB.click();

    // Explanation box should appear
    await expect(page.locator('[data-testid="explanation-box"]')).toBeVisible();
    await expect(page.locator('[data-testid="explanation-box"]')).toContainText('Consenso Sepsis-3');

    // Clicking options again should be locked (meaning score doesn't change or clicking option A does nothing)
    const optionA = page.locator('text=La septicemia es de origen viral');
    await optionA.click();
    
    // Option B should still be styled as selected/correct (clinical green)
    await expect(optionB).toHaveClass(/bg-green|border-green|text-green/);
  });

  test('should allow stepping through the test and view score at the end', async ({ page }) => {
    // We will step through some questions or mock answers to quickly complete the test
    // To keep E2E tests fast, we can select answers and hit next
    for (let i = 1; i <= 35; i++) {
      // Wait for option container, pick any option
      const option = page.locator('[data-testid="option-button"]').first();
      await option.click();
      
      // Click next button
      const nextBtn = page.locator('[data-testid="next-button"]');
      await expect(nextBtn).toBeEnabled();
      await nextBtn.click();
    }

    // At the end, we should see the results page
    await expect(page.locator('text=Resultado Final')).toBeVisible();
    await expect(page.locator('[data-testid="score-metric"]')).toBeVisible();
    
    // There should be a retry button
    const retryBtn = page.locator('text=Reintentar Examen');
    await expect(retryBtn).toBeVisible();
    await retryBtn.click();

    // Back to question 1
    await expect(page.locator('text=Pregunta 1 de 35')).toBeVisible();
  });
});
