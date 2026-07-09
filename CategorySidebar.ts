import type { Page, Locator }from '@playwright/test'

export class CategorySidebar {
    readonly panel: Locator;
    readonly brandsPanel: Locator;

    constructor (page: Page) {
        this.panel= page.locator('#accordian');
        this.brandsPanel= page.locator('.brands_products');    
    }

    async expandCategory(name: 'Women' | 'Men' | 'Kids'): Promise<void> {
        await this.panel.getByRole('link', { name,exact:false}).first().click();
    }
    
    async openSubCategory(name: string):Promise<void> {
        await this.panel.locator('.panel-collapse.in').getByRole('link', { name, exact:false }).first().click();
    } 

    async openBrand (name: string): Promise<void> {
        await this.brandsPanel.getByRole('link', { name,exact:false}).first().click();
    }
}
