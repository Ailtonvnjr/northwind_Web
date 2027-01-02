// @ts-check
import{defineConfig}from'@playwright/test';
import dotenv from 'dotenv';
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { RegisterPage } = require('./pages/RegisterPage');
const { ProductsPage } = require('./pages/ProductsPage');
const { ProductDetailsPage } = require('./pages/ProductDetailsPage');

const demoConsumer = {
  email: 'usuario01@qatest.com',
  password: 'Teste@1234',
};

test.describe('Northwind Test Platform', () => {
  // Cenário 1: login bem-sucedido de um consumidor com conta de demonstração.
  test('deve permitir login com credenciais válidas', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(demoConsumer.email, demoConsumer.password);

    await expect(page).toHaveURL(/\/products$/);
    await expect(page.getByText(demoConsumer.email)).toBeVisible();
  });


  // Cenário 2: a busca pelo nome do produto retorna o item correspondente.
  test('deve filtrar produtos pelo nome', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.open();
    await loginPage.login(demoConsumer.email, demoConsumer.password);
    await expect(page).toHaveURL(/\/products$/);

    const productName = await productsPage.firstProductName();
    await productsPage.searchFor(productName);

    await expect(productsPage.productRows).toHaveCount(2);
    await expect(productsPage.productRows.nth(1)).toContainText(productName);
  });

  // Cenário 3: detalhes do produto selecionado são apresentados no catálogo.
  test('deve abrir os detalhes do primeiro produto', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.open();
    await loginPage.login(demoConsumer.email, demoConsumer.password);
    await expect(page).toHaveURL(/\/products$/);

    const productName = await productsPage.openFirstProductDetails();
    const productDetailsPage = new ProductDetailsPage(page);

    await expect(productDetailsPage.productName(productName)).toBeVisible();
    await expect(productDetailsPage.addToCartButton).toBeVisible();
    await expect(productDetailsPage.closeButton).toBeVisible();
  });
});
