export class LoginPage {
  constructor(page) {
    this.page = page;

    // ✅ koristimo label tekst (najsigurnije)
    this.email = page.getByLabel('Email address');
    this.password = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });

    this.welcomeText = page.getByText('Welcome back');
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
