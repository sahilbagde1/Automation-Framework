const { ProductPage } = require('./ProductPage');

class SearchResultsPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.searchPageHeader = page.locator('#content h1');
        this.searchProducts = page.locator('h4 > a');
    }

    // Verify search results page exists
    async isSearchResultsPageExists() {
        try {
            const headerText = await this.searchPageHeader.textContent();
            return headerText && headerText.includes('Search -');
        } catch (error) {
            return false;
        }
    }

    // Check if a product exists in search results
    async isProductExist(productName) {
        try {
            const count = await this.searchProducts.count();
            for (let i = 0; i < count; i++) {
                const product = this.searchProducts.nth(i);
                const title = await product.textContent();
                if (title === productName) {
                    return true;
                }
            }
        } catch (error) {
            console.log('Error checking product existence:', error);
        }
        return false;
    }

    // Select a product and navigate to ProductPage
    async selectProduct(productName) {
        try {
            const count = await this.searchProducts.count();
            for (let i = 0; i < count; i++) {
                const product = this.searchProducts.nth(i);
                const title = await product.textContent();
                if (title === productName) {
                    await product.click();
                    return new ProductPage(this.page);
                }
            }
            console.log(`Product not found: ${productName}`);
        } catch (error) {
            console.log('Error selecting product:', error);
        }
        return null;
    }

    // Get number of products in search results
    async getProductCount() {
        return await this.searchProducts.count();
    }
}

module.exports = { SearchResultsPage };