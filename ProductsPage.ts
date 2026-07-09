import type { Page, Locator } from '@playwright/test';
import { expect } from'@playwright/test';
import { BasePage } from './BasePage';
import { CartModel } from '../component/CartModel';

export class ProductsPage extends BasePage {
    readonly title: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchedHeading: Locator;
    readonly productCards: Locator;
    readonly cartModal: CartModel;

    constructor(page: Page){
        super(page);
        this.title = page.getByRole('heading', { name: 'All Products' });
        this.searchInput = page.getByRole('textbox', { name: 'Search Product' });
        this.searchButton = page.locator('#submit_search');
        this.searchedHeading = page.getByRole('heading', { name: 'Searched Products' });
        this.productCards = page.locator('.features_items .product-image-wrapper');
        this.cartModal = new CartModel(page);
    }

    async search(term: string): Promise<void> {
        await this.searchInput.fill(term);
        await this.searchButton.click();
        await expect(this.searchedHeading).toBeVisible();
    }

    async viewProduct(index = 0): Promise<void> {
        await this.productCards.nth(index).getByRole('link', {name: 'View Product'}).click();
    }

    async addProductToCart(index: number, continueShopping = true): Promise<void> {
        const card = this.productCards.nth(index);
        await card.scrollIntoViewIfNeeded();
        await card.hover();
        await card.locator('.product-overlay .add-to-cart').click();
        if(continueShopping) {
            await this.cartModal.clickcontinueShopping();
        }
    }

    async count(): Promise<number> {
        return this.productCards.count();
    }
}