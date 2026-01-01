const { ShoppingCartPage } = require('./ShoppingCartPage');

class ProductPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.txtQuantity = page.locator('input[name="quantity"]');
        this.btnAddToCart = page.locator('#button-cart');
        this.cnfMsg = page.locator('.alert.alert-success.alert-dismissible');
        this.btnItems = page.locator('#cart');
        this.lnkViewCart = page.locator('strong:has-text("View Cart")');
    }

    // Set product quantity
    async setQuantity(quantity) {
        await this.txtQuantity.fill('');
        await this.txtQuantity.fill(quantity);
    }

    // Click Add to Cart
    async addToCart() {
        await this.btnAddToCart.click();
    }

    // Verify confirmation message
    async isConfirmationMessageVisible() {
        try {
            return await this.cnfMsg.isVisible();
        } catch (error) {
            console.log('Confirmation message not visible:', error);
            return false;
        }
    }

    // Click cart items button
    async clickItemsToNavigateToCart() {
        await this.btnItems.click();
    }

    // Click View Cart and navigate to ShoppingCartPage
    async clickViewCart() {
        await this.lnkViewCart.click();
        return new ShoppingCartPage(this.page);
    }

    // Complete add-to-cart workflow
    async addProductToCart(quantity) {
        await this.setQuantity(quantity);
        await this.addToCart();
        await this.isConfirmationMessageVisible();
    }
}

module.exports = { ProductPage };