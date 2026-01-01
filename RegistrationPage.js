const { expect } = require('@playwright/test');

class RegistrationPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.txtFirstname = page.locator('#input-firstname');
        this.txtLastname = page.locator('#input-lastname');
        this.txtEmail = page.locator('#input-email');
        this.txtTelephone = page.locator('#input-telephone');
        this.txtPassword = page.locator('#input-password');
        this.txtConfirmPassword = page.locator('#input-confirm');
        this.chkdPolicy = page.locator('input[name="agree"]');
        this.btnContinue = page.locator('input[value="Continue"]');
        this.msgConfirmation = page.locator('h1:has-text("Your Account Has Been Created!")');
    }

    // Set first name
    async setFirstName(firstName) {
        await this.txtFirstname.fill(firstName);
    }

    // Set last name
    async setLastName(lastName) {
        await this.txtLastname.fill(lastName);
    }

    // Set email
    async setEmail(email) {
        await this.txtEmail.fill(email);
    }

    // Set telephone
    async setTelephone(telephone) {
        await this.txtTelephone.fill(telephone);
    }

    // Set password
    async setPassword(password) {
        await this.txtPassword.fill(password);
    }

    // Confirm password
    async setConfirmPassword(password) {
        await this.txtConfirmPassword.fill(password);
    }

    // Accept privacy policy
    async setPrivacyPolicy() {
        await this.chkdPolicy.check();
    }

    // Click Continue button
    async clickContinue() {
        await this.btnContinue.click();
    }

    // Get confirmation message
    async getConfirmationMsg() {
        return await this.msgConfirmation.textContent();
    }

    // Complete registration flow
    async completeRegistration(userData) {
        await this.setFirstName(userData.firstName);
        await this.setLastName(userData.lastName);
        await this.setEmail(userData.email);
        await this.setTelephone(userData.telephone);
        await this.setPassword(userData.password);
        await this.setConfirmPassword(userData.password);
        await this.setPrivacyPolicy();
        await this.clickContinue();
        await expect(this.msgConfirmation).toBeVisible();
    }
}

module.exports = { RegistrationPage };