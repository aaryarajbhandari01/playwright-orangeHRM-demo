import {test} from '@playwright/test'
import LoginPage from '../pages/LoginPage';


// Login Test Suite

test.describe('OrangeHRM Login Tests', () => {

    let loginPage: LoginPage;

    // Check that login credentials are available
    const username = process.env.userid;
    const password = process.env.password;

    if (!username || !password) {
        throw new Error('Login credentials are missing. Check your .env file.');
    }
    
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navToLoginPg();
        await loginPage.verifyLoginPageURL();

    });


    // Login_TC01: Successful login
    test("should login successfully", async({  }) =>{

        await loginPage.fillUsername(username);
        await loginPage.fillPassword(password);

        // Click Login once and receive HomePage object
        const homePage = await loginPage.clickLoginButton();

        // Verify successful login
        await homePage.expectDashboardTitleToBeVisible();

    })

    // Login_TC02: Invalid username and password
    test("should show error message for username and password", async({  }) =>{


        await loginPage.fillUsername('invalidUser');
        await loginPage.fillPassword('invPassword');
        await loginPage.clickLoginButton();

        await loginPage.verifyInvalidCredError();
    })

    // Login_TC03: Both fields empty
    test("should show required message for empty credentials", async({  }) =>{

        await loginPage.fillUsername('');
        await loginPage.fillPassword('');
        await loginPage.clickLoginButton();

        await loginPage.verifyUsernamePasswordRequiredError();
    })

    // TC04: Username empty
    test('should show required message when username is empty', async () => {

        await loginPage.fillUsername('');
        await loginPage.fillPassword('TestPassword123');
        await loginPage.clickLoginButton();

        await loginPage.verifyUsernameRequiredError();
    });

    // TC05: Password empty
    test('should show required message when password is empty', async () => {

        await loginPage.fillUsername(username);
        await loginPage.fillPassword('');
        await loginPage.clickLoginButton();

        await loginPage.verifyPasswordRequiredError();
    });

    // TC06: Verify password masking
    test('should mask password characters', async () => {

        await loginPage.fillPassword('TestPassword123');

        await loginPage.verifyPasswordIsMasked();
    });

    

}
)

