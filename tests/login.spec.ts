import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

test ('deve realizar o login com sucesso', async ({page}) => {
    await page.goto('/');

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(productsPage.productsTitle).toBeVisible();
})
