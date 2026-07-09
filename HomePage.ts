import type {Page,Locator } from '@playwright/test';
import { expect } from '@playwright/test'
import { BasePage } from './BasePage';
import { Header } from '../component/Header';
import { Footer } from '../component/Footer';
import { CategorySidebar } from '../component/CategorySidebar';

export class HomePage extends BasePage {
    readonly header: Header;
    readonly footer: Footer;
    readonly sidebar: CategorySidebar;

    readonly sliderHeadline: Locator;
    readonly featuredProducts : Locator;
    readonly recommendedItems: Locator;
    readonly scrollUpArrow: Locator;

    constructor (page:Page){
        super (page);
        this.header = new Header(page);
        this.footer = new Footer(page);
        this.sidebar = new CategorySidebar(page);

        this.sliderHeadline = page.getByText('Full-Fledged practice website for Automation Engineers')
        .first();
        this.featuredProducts = page.locator('.features_items .product-image-wrapper');
        this.recommendedItems = page.locator('.features_items');
        this.scrollUpArrow = page.locator('#scrollUp');
    }

    async assertLoaded(): Promise<void>{
        await expect(this.page).toHaveTitle(/Automation Exercise/i);
        await expect(this.featuredProducts.first()).toBeVisible();
    }
    
    async addFeaturedProductToCart(index: number):Promise<void>{
        const card = this.featuredProducts.nth(index);
        await card.scrollIntoViewIfNeeded();
        await card.hover();
        await card.locator('.product-overlay .add-to-cart').click();
    }

    async addRecommendedItemToCart(): Promise<void>{
        await this.scrollToBottom();
        await expect(this.recommendedItems.getByText('Recommended Items', {exact: false})).toBeVisible();
        await this.recommendedItems.locator('.add-to-cart').first().click();
    }

    async ClickscrollUpArrow():Promise<void>{
        await this.scrollToBottom();
        await expect(this.scrollUpArrow).toBeVisible();
        await this.scrollUpArrow.click();
    }
}
