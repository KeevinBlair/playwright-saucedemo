import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly productName: Locator;
    readonly productQuantity: Locator;
    readonly productPrice: Locator;
    private checkoutButton: Locator;

    constructor(page: Page) {
        this.productName = page.locator('.cart_item .inventory_item_name');
        this.productQuantity = page.locator('[data-test="item-quantity"]');
        this.productPrice = page.locator('[data-test="inventory-item-price"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async checkout(){
        await this.checkoutButton.click();
    }
}