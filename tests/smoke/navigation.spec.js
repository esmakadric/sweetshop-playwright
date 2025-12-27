import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Smoke - Navigation', () => {
  test('TC_05 Verify Logo Redirects to Home Page', async ({ page }) => {
    const home = new HomePage(page);

    await page.goto('https://sweetshop.netlify.app/login');
    await home.clickLogo();

    await expect(page).toHaveURL('https://sweetshop.netlify.app/');
  });
});