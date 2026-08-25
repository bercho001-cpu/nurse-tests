import { test, expect } from '@playwright/test';

test.describe('Selection Dashboard Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the main portal
    await page.goto('/');
  });

  test('should load the header and show the initial career choice card', async ({ page }) => {
    // Assert clinical-themed title is present
    await expect(page.locator('h1')).toContainText('Portal de Exámenes de Enfermería');
    
    // Career card for Licenciatura en Enfermería should be visible
    const careerCard = page.locator('text=Licenciatura en Enfermería');
    await expect(careerCard).toBeVisible();
  });

  test('should dynamically unlock selections step-by-step and show mode options', async ({ page }) => {
    // Step 1: Select Career
    await page.locator('text=Licenciatura en Enfermería').click();

    // Step 2: Year card should appear and we select it
    const yearCard = page.locator('text=Segundo Año');
    await expect(yearCard).toBeVisible();
    await yearCard.click();

    // Step 3: Subject card should appear and we select it
    const subjectCard = page.locator('text=Cuidados del Adulto y del Anciano');
    await expect(subjectCard).toBeVisible();
    await subjectCard.click();

    // Step 4: Exam card should appear and we select it
    const examCard = page.locator('text=Segundo Parcial');
    await expect(examCard).toBeVisible();
    await examCard.click();

    // Step 5: Mode selection panel should now be visible
    const examBtn = page.locator('text=Iniciar Simulador de Examen');
    const flashcardBtn = page.locator('text=Entrenar con Flashcards');
    
    await expect(examBtn).toBeVisible();
    await expect(flashcardBtn).toBeVisible();
  });

  test('should route correctly to simulator or flashcards with correct search parameters', async ({ page }) => {
    // Complete the path selection
    await page.locator('text=Licenciatura en Enfermería').click();
    await page.locator('text=Segundo Año').click();
    await page.locator('text=Cuidados del Adulto y del Anciano').click();
    await page.locator('text=Segundo Parcial').click();

    // Iniciar Simulador
    await page.locator('text=Iniciar Simulador de Examen').click();
    
    // Check that we got redirected to the exam page with correct parameters
    await expect(page).toHaveURL(/\/exam/);
    await expect(page).toHaveURL(/career=licenciatura-en-enfermeria/);
    await expect(page).toHaveURL(/year=2-ano/);
    await expect(page).toHaveURL(/subject=cuidados-del-adulto-y-del-anciano/);
    await expect(page).toHaveURL(/exam=segundo-parcial/);
    
    // Go back and select flashcards
    await page.goto('/');
    await page.locator('text=Licenciatura en Enfermería').click();
    await page.locator('text=Segundo Año').click();
    await page.locator('text=Cuidados del Adulto y del Anciano').click();
    await page.locator('text=Segundo Parcial').click();
    
    await page.locator('text=Entrenar con Flashcards').click();
    
    // Check that we got redirected to the flashcards page with correct parameters
    await expect(page).toHaveURL(/\/flashcards/);
    await expect(page).toHaveURL(/career=licenciatura-en-enfermeria/);
    await expect(page).toHaveURL(/year=2-ano/);
    await expect(page).toHaveURL(/subject=cuidados-del-adulto-y-del-anciano/);
    await expect(page).toHaveURL(/exam=segundo-parcial/);
  });
});
