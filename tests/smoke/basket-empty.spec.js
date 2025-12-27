import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { BasketPage } from '../../pages/BasketPage';

test.describe('Basket', () => {
  test('TC_06 Verify Empty Basket Functionality', async ({ page }) => {
    const home = new HomePage(page);
    const basket = new BasketPage(page);

    await page.goto('https://sweetshop.netlify.app/sweets');
    await home.addFirstItemToBasket();
    await home.goToBasket();

    await basket.emptyBasket();

    await expect(page).toHaveURL(/basket/);
  });
});
