    const { expect } = require('@playwright/test');

    class CheckoutPage {

        constructor(page) {
            this.page = page;

            // Locators
            this.radioGuest = page.locator('input[value="guest"]');
            this.btnContinue = page.locator('#button-account');

            this.txtFirstName = page.locator('#input-payment-firstname');
            this.txtLastName = page.locator('#input-payment-lastname');
            this.txtAddress1 = page.locator('#input-payment-address-1');
            this.txtAddress2 = page.locator('#input-payment-address-2');
            this.txtCity = page.locator('#input-payment-city');
            this.txtPin = page.locator('#input-payment-postcode');

            this.drpCountry = page.locator('#input-payment-country');
            this.drpState = page.locator('#input-payment-zone');

            this.btnContinueBillingAddress = page.locator('#button-payment-address');
            this.btnContinueDeliveryAddress = page.locator('#button-shipping-address');

            this.txtDeliveryMethod = page.locator('textarea[name="comment"]');
            this.btnContinueShippingAddress = page.locator('#button-shipping-method');

            this.chkboxTerms = page.locator('input[name="agree"]');
            this.btnContinuePaymentMethod = page.locator('#button-payment-method');

            this.lblTotalPrice = page.locator('strong:has-text("Total:") + td');
            this.btnConfirmOrder = page.locator('#button-confirm');
            this.lblOrderConfirmMsg = page.locator('#content h1');
        }

        // Verify checkout page
        async isCheckoutPageExists() {
            try {
                await expect(this.page).toHaveTitle('Checkout');
                return true;
            } catch {
                return false;
            }
        }

        // Checkout option
        async chooseCheckoutOption(option) {
            if (option === 'Guest Checkout') {
                await this.radioGuest.click();
            }
        }

        async clickOnContinue() {
            await this.btnContinue.click();
        }

        // Billing form
        async setFirstName(firstName) {
            await this.txtFirstName.fill(firstName);
        }

        async setLastName(lastName) {
            await this.txtLastName.fill(lastName);
        }

        async setAddress1(address1) {
            await this.txtAddress1.fill(address1);
        }

        async setAddress2(address2) {
            await this.txtAddress2.fill(address2);
        }

        async setCity(city) {
            await this.txtCity.fill(city);
        }

        async setPin(pin) {
            await this.txtPin.fill(pin);
        }

        async setCountry(country) {
            await this.drpCountry.selectOption({ label: country });
        }

        async setState(state) {
            await this.drpState.selectOption({ label: state });
        }

        // Continue buttons
        async clickOnContinueAfterBillingAddress() {
            await this.btnContinueBillingAddress.click();
        }

        async clickOnContinueAfterDeliveryAddress() {
            await this.btnContinueDeliveryAddress.click();
        }

        // Delivery method
        async setDeliveryMethodComment(comment) {
            await this.txtDeliveryMethod.fill(comment);
        }

        async clickOnContinueAfterDeliveryMethod() {
            await this.btnContinueShippingAddress.click();
        }

        // Payment
        async acceptTermsAndConditions() {
            await this.chkboxTerms.check();
        }

        async clickOnContinueAfterPaymentMethod() {
            await this.btnContinuePaymentMethod.click();
        }

        // Order confirmation
        async getTotalPriceBeforeConfirmOrder() {
            return await this.lblTotalPrice.textContent();
        }

        async clickOnConfirmOrder() {
            await this.btnConfirmOrder.click();
        }

        async isOrderPlaced() {
            try {
                this.page.on('dialog', dialog => dialog.accept());
                await expect(this.lblOrderConfirmMsg).toHaveText('Your order has been placed!');
                return true;
            } catch (error) {
                console.log('Order placement failed:', error);
                return false;
            }
        }
    }

    module.exports = { CheckoutPage };