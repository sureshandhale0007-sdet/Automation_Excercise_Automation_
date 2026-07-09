import type { Page, Locator } from '@playwright/test';

export class Header {
    readonly Home: Locator;
    readonly Products: Locator;
    readonly signUpLogin: Locator;
    readonly testCases: Locator;
    readonly deleteAccount: Locator;
    readonly apiTesting: Locator;
    readonly loggedInAs: Locator;
    readonly logout: Locator;
    readonly cart: Locator;
    readonly contactUs: Locator;
    

constructor (page: Page) {
    const nav = page.locator('#header');
    this.Home = nav.getByRole('link', { name: 'Home' });
    this.Products = nav.getByRole('link', { name: 'Products' });
    this.signUpLogin = nav.getByRole('link', { name: 'Signup / Login' });
    this.testCases= nav.locator('a[href="/test_cases"]');
    this.deleteAccount= nav.locator('a[href="/delete_Account"]');
    this.apiTesting= nav.locator('a[href="/api_Testin"]');
    this.loggedInAs= nav.locator('a:has-text("logged in as")');
    this.logout= nav.locator('a[href="/logout"]');
    this.cart= nav.locator('a[href="/view_cart"]');
    this.contactUs= nav.locator('a[href="/contact_us"]');
    }

async loggedInUserName(): Promise<string | null > {
    if(!await this.loggedInAs.isVisible().catch(()=>false)) return null;
    const text =((await this.loggedInAs.textContent()) ??'');
    return text.replace('logged in as','').trim() || null;
}
}