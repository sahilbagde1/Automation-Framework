const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {
        this.page = page;

        // Locators
        this.lnkMyAccount = page.locator('span:has-text("My Account")');
        this.lnkRegister = page.locator('a:has-text("Register")');
        this.linkLogin = page.locator('a:has-text("Login")');
        this.txtSearchbox = page.locator('input[placeholder="Search"]');
        this.btnSearch = page.locator('#search button[type="button"]');
    }

    // Check if Home Page exists
    async isHomePageExists() {
        const title = await this.page.title();
        return !!title;   // converts value to true/false
    }

    // Click "My Account"
    async clickMyAccount() {
        try {
            await this.lnkMyAccount.click();
        } catch (error) {
            console.log("Error clicking My Account:", error);
            throw error;
        }
    }

    // Click "Register"
    async clickRegister() {
        try {
            await this.lnkRegister.click();
        } catch (error) {
            console.log("Error clicking Register:", error);
            throw error;
        }
    }

    // Click "Login"
    async clickLogin() {
        try {
            await this.linkLogin.click();
        } catch (error) {
            console.log("Error clicking Login:", error);
            throw error;
        }
    }

    // Enter product name in search box
    async enterProductName(productName) {
        try {
            await this.txtSearchbox.fill(productName);
        } catch (error) {
            console.log("Error entering product name:", error);
            throw error;
        }
    }

    // Click Search button
    async clickSearch() {
        try {
            await this.btnSearch.click();
        } catch (error) {
            console.log("Error clicking Search button:", error);
            throw error;
        }
    }
}

module.exports = { HomePage };