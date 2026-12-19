import {test} from '@playwright/test'
import LoginPage from '../pages/LoginPage';



test.describe('OrangeHRM Login Tests', () => {

    let loginPage: LoginPage;
    
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navToLoginPg();
    });


    test("should login successfully", async({ page }) =>{

        await loginPage.navToLoginPg();
        await loginPage.fillUsername(process.env.userid!);
        await loginPage.fillPassword(process.env.password!);

        // Click Login once and receive HomePage object
        const homePage = await loginPage.clickLoginButton();

        // Verify successful login
        await homePage.expectDashboardTitleToBeVisible();

    })

    test("should show error message for invalid credentials", async({ page }) =>{


        await loginPage.navToLoginPg();
        await loginPage.fillUsername('invalidUser');
        await loginPage.fillPassword('invPassword');
        await loginPage.clickLoginButton();

        await loginPage.verifyInvalidCredError();
    })

    test("should show required message for missing credentials", async({ page }) =>{

        await loginPage.navToLoginPg();
        await loginPage.fillUsername('');
        await loginPage.fillPassword('');
        await loginPage.clickLoginButton();

        await loginPage.verifyUsernamePasswordRequiredError();
    })

}
)

