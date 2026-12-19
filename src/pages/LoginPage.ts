import { Page, expect, Locator } from '@playwright/test';
import HomePage from './HomePage';

export default class LoginPage {

    private readonly usernameInput: Locator;
    private readonly requiredError: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly alertMsg: Locator;


    constructor(private readonly page: Page) {

        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' })
        this.loginButton = page.getByRole('button', { name: 'Login' });

        this.requiredError = page.getByText('Required');
        this.alertMsg = page.getByRole('alert');;



        // this.passwordInput = page.locator('#password');
        // this.loginButton = page.locator('#Login');
    }

    async navToLoginPg() {
        await this.page.goto('auth/login');
        // await this.page.pause();


    }

    async fillUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    

    // async fillEmail(email: string) {
    //     await this.emailInput.fill(email);
    // }

    async fillPassword(password: string) {
        await this.passwordInput.fill(password);
    }


    async clickLoginButton(): Promise<HomePage> {

        await this.loginButton
        .click()
        .catch((error) => {
            console.error('Error clicking the login button:', error);
        });

        // Create HomePage object
        const homePage = new HomePage(this.page);
        // Return HomePage object
        return homePage;
    }

    async verifyUsernamePasswordRequiredError() {

        await expect(this.requiredError).toHaveCount(2);

        await expect(this.requiredError.first()).toBeVisible();
        await expect(this.requiredError.nth(1)).toBeVisible();

    }

    async verifyInvalidCredError() {


        await expect(this.alertMsg).toBeVisible();
        await expect(this.alertMsg).toHaveText('Invalid credentials');


    }

  
   
}