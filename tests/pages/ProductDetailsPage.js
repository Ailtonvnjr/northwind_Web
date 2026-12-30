class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.closeButton = page.getByRole('button', { name: 'Fechar' });
    this.addToCartButton = page.getByRole('button', { name: 'Adicionar ao Carrinho' });
  }

  productName(name) {
    return this.page.getByText(name, { exact: true }).last();
  }
}

module.exports = { ProductDetailsPage };
