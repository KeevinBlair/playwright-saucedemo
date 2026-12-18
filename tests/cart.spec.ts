import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


test ('deve adicionar item ao carrinho e finalizar checkout', async ({page}) => {
    await page.goto('/');

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(productsPage.productsTitle).toBeVisible();

    await productsPage.addItemToCart();
    await productsPage.openCart();

    await expect(cartPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(cartPage.productQuantity).toHaveText('1');
    await expect(cartPage.productPrice).toHaveText('$29.99');

    await cartPage.checkout();

    await checkoutPage.form('Kevin', 'Blair', '40028922');

    await expect(checkoutPage.subtotal).toHaveText('Item total: $29.99')
    await expect(checkoutPage.tax).toHaveText('Tax: $2.40')
    await expect(checkoutPage.total).toHaveText('Total: $32.39')

    await checkoutPage.finishCheckout();

    await expect(checkoutPage.orderCompleteMessage).toBeVisible();
})
