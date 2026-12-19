
import { Page, expect, Locator } from '@playwright/test';
import HomePage from './HomePage';

export default class LoginPage {

    // Locators for the elements on the login page
    private readonly usernameInput: Locator;
    private readonly requiredError: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly alertMsg: Locator;

    // Get the browser page and initialise all the login page locators
    constructor(private readonly page: Page) {

        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });

        this.requiredError = page.getByText('Required');
        this.alertMsg = page.getByRole('alert');
    }

    // Open the login page
    async navToLoginPg() {
        await this.page.goto('auth/login');
        // await this.page.pause();
    }

    // Enter username
    async fillUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    // Enter password
    async fillPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    // Click Login and return the HomePage object for the next steps
    async clickLoginButton(): Promise<HomePage> {

        await this.loginButton
            .click()
            .catch((error) => {
                console.error('Error clicking the login button:', error);
            });

        // Create and return the HomePage object
        const homePage = new HomePage(this.page);
        return homePage;
    }

    // Check that both required field messages are displayed
    async verifyUsernamePasswordRequiredError() {

        await expect(this.requiredError).toHaveCount(2);
        await expect(this.requiredError.first()).toBeVisible();
        await expect(this.requiredError.nth(1)).toBeVisible();
    }

    // Check the required message when username is empty
    async verifyUsernameRequiredError() {
        await expect(this.requiredError).toHaveCount(1);
        await expect(this.requiredError).toBeVisible();
    }

    // Check the required message when password is empty
    async verifyPasswordRequiredError() {
        await expect(this.requiredError).toHaveCount(1);
        await expect(this.requiredError).toBeVisible();
    }

    // Check the error message for invalid login details
    async verifyInvalidCredError() {
        await expect(this.alertMsg).toBeVisible();
        await expect(this.alertMsg).toHaveText('Invalid credentials');
    }

    // Check that the password is hidden when typed
    async verifyPasswordIsMasked() {
        await expect(this.passwordInput).toHaveAttribute('type', 'password');
    }

    // Check that the user is still on the login page
    async verifyLoginPageURL() {
        await expect(this.page).toHaveURL(/auth\/login/);
    }
}
