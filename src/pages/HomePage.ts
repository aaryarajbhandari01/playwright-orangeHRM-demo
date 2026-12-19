import { Page, Locator, expect } from '@playwright/test';

export default class HomePage {

    // Locators for the elements on the home page
    private readonly dashboardTitle: Locator;

    constructor(private readonly page: Page) {

        this.dashboardTitle = page.getByRole('heading', { name: 'Dashboard' });
    }

    // Check that the Dashboard heading is visible
    async expectDashboardTitleToBeVisible() {
    await expect(this.dashboardTitle).toBeVisible({
        timeout: 15000
    });
}

    
}
