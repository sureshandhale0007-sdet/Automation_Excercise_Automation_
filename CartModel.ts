import type { Page, Locator } from '@playwright/test';

export class CartModel{
    readonly container:Locator;
    readonly continueShopping: Locator;
    readonly viewCartLink: Locator;

    constructor (page:Page){
        this.container= page.locator('#cartModal');
        this.continueShopping=this.container.getByRole('button', { name: 'Continue Shopping' });
        this.viewCartLink=this.container.getByRole('link', { name: 'View Cart' });
    }
    
    async clickcontinueShopping():Promise<void>{
        await this.continueShopping.click();
    }
}
