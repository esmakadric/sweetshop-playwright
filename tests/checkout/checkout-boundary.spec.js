import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { BasketPage } from '../../pages/BasketPage';

test('TC_08 Verify Checkout with One-Character Names', async ({ page }) => {
  const home = new HomePage(page);
  const basket = new BasketPage(page);

  await page.goto('https://sweetshop.netlify.app/sweets');
  await home.addFirstItemToBasket();
  await home.goToBasket();

  await basket.continueCheckout();

  await basket.fillCheckoutForm({
    firstName: 'e',
    lastName: 'k',
    email: 'test@user.com',
    address: 'Main Street 1',
    zip: '12345'
  });

  await basket.continueCheckout();

  // Boundary behaviour: checkout is blocked
  await expect(page).toHaveURL(/basket/);
});
