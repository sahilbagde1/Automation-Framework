const { LogoutPage } = require('./LogoutPage');

class MyAccountPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.msgHeading = page.locator('h2:has-text("My Account")');
        this.lnkLogout = page.locator("text='Logout'").nth(1);
    }

    // Verify My Account page exists
    async isMyAccountPageExists() {
        try {
            return await this.msgHeading.isVisible();
        } catch (error) {
            console.log('Error checking My Account page:', error);
            return false;
        }
    }

    // Click Logout and navigate to LogoutPage
    async clickLogout() {
        try {
            await this.lnkLogout.click();
            return new LogoutPage(this.page);
        } catch (error) {
            console.log('Error clicking Logout link:', error);
            throw error;
        }
    }

    // Get page title
    async getPageTitle() {
        return await this.page.title();
    }
}

module.exports = { MyAccountPage };