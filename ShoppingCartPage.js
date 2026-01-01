const { CheckoutPage } = require('./CheckoutPage');

class ShoppingCartPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.lblTotalPrice = page.locator(
            "//*[@id='content']/div[2]/div/table//strong[text()='Total:']//following::td"
        );
        this.btnCheckout = page.locator("a.btn.btn-primary");
    }

    // Get total price from shopping cart
    async getTotalPrice() {
        try {
            return await this.lblTotalPrice.textContent();
        } catch (error) {
            console.log('Unable to retrieve total price:', error);
            return null;
        }
    }

    // Click Checkout and navigate to CheckoutPage
    async clickOnCheckout() {
        await this.btnCheckout.click();
        return new CheckoutPage(this.page);
    }

    // Verify shopping cart page is loaded
    async isPageLoaded() {
        try {
            return await this.btnCheckout.isVisible();
        } catch (error) {
            return false;
        }
    }
}

module.exports = { ShoppingCartPage };