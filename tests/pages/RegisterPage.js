class RegisterPage {
  constructor(page) {
    this.page = page;
    this.nameInput = page.getByPlaceholder('João Silva');
    this.emailInput = page.getByPlaceholder('joao@exemplo.com');
    this.passwordInputs = page.locator('input[type="password"]');
    this.submitButton = page.getByRole('button', { name: 'Cadastrar' });
  }

  async fillWithMismatchedPasswords() {
    await this.nameInput.fill('Teste QA');
    await this.emailInput.fill('qa.automacao@example.com');
    await this.passwordInputs.nth(0).fill('SenhaForte@123');
    await this.passwordInputs.nth(1).fill('SenhaForte@321');
  }
}

module.exports = { RegisterPage };
