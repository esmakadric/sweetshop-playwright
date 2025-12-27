export class BasketPage {
  constructor(page) {
    this.page = page;

    // buttons
    this.emptyBasketLink = page.getByText('Empty Basket');
    this.continueCheckoutBtn = page.getByText('Continue to checkout');

    // ⚠️ Skip radio buttons (0,1)
    const inputs = page.locator('input');

    this.firstName = inputs.nth(2);
    this.lastName = inputs.nth(3);
    this.email = inputs.nth(4);
    this.address = inputs.nth(5);
    this.address2 = inputs.nth(6);
    this.zip = inputs.nth(7);

    // payment
    this.nameOnCard = inputs.nth(8);
    this.cardNumber = inputs.nth(9);
    this.expiration = inputs.nth(10);
    this.cvv = inputs.nth(11);
  }

  async fillCheckoutForm({ firstName, lastName, email, address, zip }) {
    if (firstName !== undefined) await this.firstName.fill(firstName);
    if (lastName !== undefined) await this.lastName.fill(lastName);
    if (email !== undefined) await this.email.fill(email);
    if (address !== undefined) await this.address.fill(address);
    if (zip !== undefined) await this.zip.fill(zip);
  }

  async continueCheckout() {
    await this.continueCheckoutBtn.click();
  }

  async emptyBasket() {
    this.page.once('dialog', dialog => dialog.accept());
    await this.emptyBasketLink.click();
  }
}
