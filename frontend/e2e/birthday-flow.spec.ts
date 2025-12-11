import { test, expect } from '@playwright/test';

test.describe('Birthday Experience Flow', () => {
  test('should navigate through the entire birthday experience', async ({ page }) => {
    // Start at home page
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Happy Birthday, Sanya');

    // Navigate to wishes
    await page.click('text=Birthday Wishes');
    await expect(page).toHaveURL('/wishes');
    await expect(page.locator('h1')).toContainText('Birthday Wishes');

    // Navigate to moments
    await page.click('text=See Our Moments');
    await expect(page).toHaveURL('/moments');
    await expect(page.locator('h1')).toContainText('Our Silly Moments');

    // Navigate to petals
    await page.click('text=Pick Sunflower Petals');
    await expect(page).toHaveURL('/petals');
    await expect(page.locator('h1')).toContainText('Pick a Sunflower Petal');

    // Navigate to video
    await page.goto('/video');
    await expect(page).toHaveURL('/video');
    await expect(page.locator('h1')).toContainText('open this on a laptop');
  });

  test('should reveal sunflower message on wishes page', async ({ page }) => {
    await page.goto('/wishes');
    
    // Click sunflower to reveal message
    const sunflower = page.locator('div').filter({ hasText: /Click the sunflower/i }).locator('div').first();
    await sunflower.click();
    
    // Check if hidden message is revealed
    await expect(page.locator('text=/P.S./i')).toBeVisible();
  });

  test('should show mobile warning on video page for small screens', async ({ page, viewport }) => {
    test.skip(viewport && viewport.width >= 900, 'Test only for mobile');
    
    await page.goto('/video');
    await expect(page.locator('text=/Best viewed on laptop/i')).toBeVisible();
  });

  test('should allow clicking and revealing petals', async ({ page }) => {
    await page.goto('/petals');
    
    // Click first petal
    await page.click('button:has-text("Petal 1")');
    
    // Check if message is revealed
    const revealedText = page.locator('text=/You laugh like sunshine/i');
    await expect(revealedText).toBeVisible();
  });

  test('should be keyboard accessible', async ({ page }) => {
    await page.goto('/');
    
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Should be able to navigate with keyboard
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(['A', 'BUTTON']).toContain(focused);
  });
});
