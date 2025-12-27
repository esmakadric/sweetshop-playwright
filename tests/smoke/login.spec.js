import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login', () => {
  test('TC_07 Verify Login with Valid Credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await page.goto('https://sweetshop.netlify.app/login');
    await login.login('test@user.com', 'qwerty');

    await expect(login.welcomeText).toBeVisible();
  });
});
