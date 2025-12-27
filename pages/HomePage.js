export class HomePage {
  constructor(page) {
    this.page = page;

    this.logo = page.locator('a.navbar-brand');
    this.addToBasketButtons = page.getByText('Add to Basket');
    this.basketLink = page.getByRole('link', { name: 'Basket' });
  }

  async clickLogo() {
    await this.logo.click();
  }

  async addFirstItemToBasket() {
    await this.addToBasketButtons.first().click();
  }

  async goToBasket() {
    await this.basketLink.click();
  }
}
