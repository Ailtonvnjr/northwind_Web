class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByPlaceholder('seu@email.com');
    this.passwordInput = page.getByPlaceholder('******');
    this.submitButton = page.getByRole('button', { name: 'Entrar' });
  }

  async open() {
    await this.page.goto('https://northwind-test-platform.vercel.app/');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async openRegistration() {
    await this.page.getByRole('link', { name: 'Cadastre-se' }).click();
  }
}

module.exports = { LoginPage };
