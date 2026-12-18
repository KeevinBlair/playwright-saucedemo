import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly subtotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    private readonly finishButton: Locator;
    readonly orderCompleteMessage: Locator;


    constructor(page: Page) {
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');

        this.subtotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.orderCompleteMessage = page.getByText('Thank you for your order!')
    }

    async form(firstName: string, lastName: string, postalCode: string){
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);

        await this.continueButton.click();

    }

    async finishCheckout(){
        await this.finishButton.click();    

    }
}