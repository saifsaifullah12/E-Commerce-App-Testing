import { device, element, by, expect, web } from 'detox';

describe('Mini E-Commerce Flow & Detox Concepts', () => {

    beforeAll(async () => {
        await device.launchApp({ newInstance: true });
    });

    beforeEach(async () => {
        await device.reloadReactNative();
    });

    // 1️⃣ Initial State
    it('should show login screen on app launch', async () => {
        await device.reloadReactNative();
        await expect(element(by.id('login-screen'))).toBeVisible();
        await expect(element(by.id('username-input'))).toBeVisible();
        await expect(element(by.id('password-input'))).toBeVisible();
    });

    // Form validation testing
    it('should validate form and show error for invalid credentials', async () => {
        await element(by.id('username-input')).replaceText('wrong');
        await element(by.id('password-input')).replaceText('wrong');
        await element(by.id('login-button')).tap();

        await expect(element(by.id('login-error'))).toBeVisible();
        await expect(element(by.id('login-error'))).toHaveText('Invalid credentials');
    });

    // 3️⃣ Basic UI navigation testing
    it('should navigate through the basic UI flow sequentially', async () => {
        // Login -> Product List
        await device.reloadReactNative();
        await new Promise(resolve => setTimeout(resolve, 2000));
        await element(by.id('username-input')).replaceText('testuser');
        await new Promise(resolve => setTimeout(resolve, 1000));
        await element(by.id('password-input')).replaceText('password123');
        await new Promise(resolve => setTimeout(resolve, 1000));
        await element(by.id('login-button')).tap();
        await expect(element(by.id('product-list-screen'))).toBeVisible();

        // Scroll to bottom of list and tap a product
        await element(by.id('product-list')).scroll(200, 'down');
        await element(by.id('product-item-104')).tap(); // 4K Monitor
        await expect(element(by.id('product-details-screen'))).toBeVisible();
        await expect(element(by.id('product-title'))).toHaveText('4K Monitor');

        // Add to cart -> Cart -> Order Confirmation
        await element(by.id('add-to-cart-button')).tap();
        // It should auto-navigate to Cart after 500ms
        await expect(element(by.id('cart-screen'))).toBeVisible();

        await element(by.id('checkout-button')).tap();
        await expect(element(by.id('order-confirmation-screen'))).toBeVisible();
    });

    // 4️⃣ Logout Flow
    it('should logout and return to login screen', async () => {
        await device.launchApp({ newInstance: true });

        // Login first
        await new Promise(resolve => setTimeout(resolve, 2000));
        await element(by.id('username-input')).replaceText('testuser');
        await element(by.id('password-input')).replaceText('password123');
        await element(by.id('login-button')).tap();
        await expect(element(by.id('product-list-screen'))).toBeVisible();

        // Tap logout
        await element(by.id('logout-button')).tap();

        // Verify login screen
        await expect(element(by.id('login-screen'))).toBeVisible();
    });

    // 5️⃣ Then Deep Link
    it('should open Product Details directly via Deep Link', async () => {
        // Mocking Open With URL
        const url = 'myapp://product/102';
        await device.launchApp({ newInstance: true, url: url });

        await expect(element(by.id('product-details-screen'))).toBeVisible();
        await expect(element(by.id('product-title'))).toHaveText('Smart Watch');
    });

    // 4️⃣ Then Notifications
    it('should handle mocked User Notification (Order Shipped)', async () => {
        // Android detox notification payload expectation is an intent or JSON structure.
        // We simulate the intent that causes the app to open the deep link for "Order Confirmation"
        // Usually, react-native handles notification routing via deep links.
        await device.launchApp({
            newInstance: true,
            url: 'myapp://order-confirmed'
        });

        await expect(element(by.id('order-confirmation-screen'))).toBeVisible();
        await expect(element(by.id('order-success-text'))).toBeVisible();
    });

    // 5️⃣ Then User Activity
    it('should mock User Activity (Background to Foreground resume)', async () => {
        await device.launchApp({ newInstance: true, url: 'myapp://cart' });
        await expect(element(by.id('cart-screen'))).toBeVisible();

        // Send app to background
        await device.sendToHome();

        // Bring it back to foreground
        await device.launchApp({ newInstance: false });

        // Check if we are still on the cart screen
        await expect(element(by.id('cart-screen'))).toBeVisible();

        // The AppState should be active
        await expect(element(by.id('app-state-indicator'))).toHaveText('active');
    });

    // 6️⃣ Finally WebView
    it('should test WebView interaction and visibility', async () => {
        await device.launchApp({ newInstance: true, url: 'myapp://terms' });

        // Just verify the webview container is technically visible to detox
        await expect(element(by.id('webview-screen'))).toBeVisible();
        await expect(element(by.id('terms-webview'))).toExist();

        // Note: Detox Web API allows deeper assertions: 
        // e.g., await expect(web.element(by.web.cssSelector('body'))).toExist();
        // But since this is an external example.com url, we keep it simple to avoid internet flakiness
        await expect(element(by.id('close-webview-button'))).toBeVisible();
        await element(by.id('close-webview-button')).tap();
    });

});
