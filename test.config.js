class TestConfig {

    constructor() {
        // Application URL
        this.appUrl = 'http://localhost/opencart/upload/';
        // this.appUrl = 'https://naveenautomationlabs.com/opencart';
        // this.appUrl = 'https://tutorialsninja.com/demo';

        // Valid login credentials
        this.email = 'pavanol@abc.com';
        this.password = 'test@123';

        // Product details
        this.productName = 'MacBook';
        this.productQuantity = '2';
        this.totalPrice = '$1,204.00';
    }
}

module.exports = { TestConfig };
