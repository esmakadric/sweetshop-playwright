import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { BasketPage } from '../../pages/BasketPage';


test.describe('Checkout', () => {
  test('TC_04 Verify Checkout Without Shipping Address', async ({ page }) => {
    const home = new HomePage(page);
    const basket = new BasketPage(page);

    await page.goto('https://sweetshop.netlify.app/sweets');
    await home.addFirstItemToBasket();
    await home.goToBasket();

    await basket.fillCheckoutForm({
      firstName: 'Test',
      lastName: 'User',
      email: 'test@user.com',
      address: '',       // missing address
      zip: '12345'
    });

    await basket.continueCheckout();

    // stays on basket page (blocked)
    await expect(page).toHaveURL(/basket/);
  });
});
