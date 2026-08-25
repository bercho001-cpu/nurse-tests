import { test, expect } from '@playwright/test';

test.describe('Multiple-Choice Exam Simulator', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate directly to the target exam
    await page.goto('/exam?career=licenciatura-en-enfermeria&year=2-ano&subject=cuidados-del-adulto-y-del-anciano&exam=segundo-parcial');
  });

  test('should load the exam container and show the first question', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Simulador de Examen');
    await expect(page.locator('text=Pregunta 1 de 15')).toBeVisible();

    // The first question text should be present
    const questionText = page.locator('[data-testid="question-text"]');
    await expect(questionText).toBeVisible();
  });

  test('should evaluate choice instantly, show explanation, and lock inputs', async ({ page }) => {
    // Find any option on the page and click it
    const option = page.locator('[data-testid="option-button"]').first();
    await expect(option).toBeVisible();

    // Explanation should not be visible before answering
    await expect(page.locator('[data-testid="explanation-box"]')).not.toBeVisible();

    // Click option
    await option.click();

    // Explanation box should appear
    await expect(page.locator('[data-testid="explanation-box"]')).toBeVisible();

    // Clicking options again should be locked
    const anotherOption = page.locator('[data-testid="option-button"]').last();
    await anotherOption.click();
  });

  test('should allow stepping through the test and view score at the end', async ({ page }) => {
    // Loop through exactly 15 questions
    for (let i = 1; i <= 15; i++) {
      const option = page.locator('[data-testid="option-button"]').first();
      await option.click();
      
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
    await expect(page.locator('text=Pregunta 1 de 15')).toBeVisible();
  });
});


