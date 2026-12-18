import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly productsTitle: Locator;
    private addToCart: Locator;
    private cartIcon: Locator;

    constructor(page: Page) {
        this.productsTitle = page.getByText('Products', { exact: true });

        this.addToCart = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    }

    async addItemToCart(){
        await this.addToCart.click();
}
    async openCart(){
        await this.cartIcon.click();
}
}