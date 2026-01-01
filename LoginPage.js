class LoginPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.txtEmailAddress = page.locator('#input-email');
        this.txtPassword = page.locator('#input-password');
        this.btnLogin = page.locator('input[value="Login"]');
        this.txtErrorMessage = page.locator('.alert.alert-danger.alert-dismissible');
    }

    // Enter email address
    async setEmail(email) {
        await this.txtEmailAddress.fill(email);
    }

    // Enter password
    async setPassword(password) {
        await this.txtPassword.fill(password);
    }

    // Click Login button
    async clickLogin() {
        await this.btnLogin.click();
    }

    // Complete login flow
    async login(email, password) {
        await this.setEmail(email);
        await this.setPassword(password);
        await this.clickLogin();
    }

    // Get login error message (if any)
    async getLoginErrorMessage() {
        return await this.txtErrorMessage.textContent();
    }
}

module.exports = { LoginPage };