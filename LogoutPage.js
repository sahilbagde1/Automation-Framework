const { HomePage } = require('./HomePage');

class LogoutPage {

    constructor(page) {
        this.page = page;

        // Locator
        this.btnContinue = page.locator('.btn.btn-primary');
    }

    // Click Continue button after logout
    async clickContinue() {
        await this.btnContinue.click();
        return new HomePage(this.page);
    }

    // Check if Continue button is visible
    async isContinueButtonVisible() {
        return await this.btnContinue.isVisible();
    }
}

module.exports = { LogoutPage };