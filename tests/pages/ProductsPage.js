class ProductsPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Digite o nome do produto...');
    this.productRows = page.getByRole('row');
  }

  async firstProductName() {
    const firstProductRow = this.productRows.nth(1);
    await firstProductRow.waitFor();
    return firstProductRow.getByRole('cell').nth(1).innerText();
  }

  async searchFor(productName) {
    await this.searchInput.fill(productName);
  }

  async openFirstProductDetails() {
    const firstProductRow = this.productRows.nth(1);
    const productName = await firstProductRow.getByRole('cell').nth(1).innerText();
    await firstProductRow.getByRole('button', { name: 'Detalhes' }).click();
    return productName;
  }
}

module.exports = { ProductsPage };
