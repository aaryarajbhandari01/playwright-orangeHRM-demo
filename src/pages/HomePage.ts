import { Page, Locator, expect } from '@playwright/test';

export default class HomePage {

    private readonly dashboardTitle: Locator;

    constructor(private readonly page: Page) {

        this.dashboardTitle = page.getByRole('heading', { name: 'Dashboard' });
    }

    async expectDashboardTitleToBeVisible() {
    await expect(this.dashboardTitle).toBeVisible({
        timeout: 15000
    });
}

    
}
