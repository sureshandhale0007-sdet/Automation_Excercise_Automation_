import type { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartModel } from '../component/CartModel';


export class ProductDetailsPage extends BasePage {
    readonly productName: Locator;
    readonly category: Locator;
    readonly price: Locator;
    readonly availability: Locator;
    readonly condition: Locator;
    readonly brand: Locator;
    readonly quantityInput: Locator;
    readonly addToCartButton: Locator;
    readonly cartModal: CartModel;

    readonly writeReviewText: Locator;
    readonly reviewNameInput: Locator;
    readonly reviewEmailInput: Locator;
    readonly reviewTextArea: Locator;
    readonly reviewSubmitButton: Locator;
    readonly reviewSuccessMessage: Locator;

    constructor(page: Page) {
        super(page);
        const nav = page.locator('.product-information');

        this.productName = nav.locator('h2');
        this.category = nav.locator('p', { hasText: 'Category:' });
        this.price = nav.locator('span span');
        this.availability = nav.locator('p', { hasText: 'Availability' });
        this.condition = nav.locator('p', { hasText: 'Condition' });
        this.brand = nav.locator('p', { hasText: 'Brand' });
        this.quantityInput = page.locator('#quantity');
        this.addToCartButton = page.locator('button', { hasText: 'Add to cart' });
        this.cartModal = new CartModel(page);

        this.writeReviewText = page.locator('a[href="#reviews"]');
        this.reviewNameInput = page.locator('#name');
        this.reviewEmailInput = page.locator('#email');
        this.reviewTextArea = page.locator('#review');
        this.reviewSubmitButton = page.getByRole('button', { name: 'Submit' })
        this.reviewSuccessMessage = page.locator('#review-section').getByText('Thank you for your review');
    }

    async open(productId: number | string = 1): Promise<void> {
        await super.open(`/product_details/${productId}`);
    }

    async assertLoaded(): Promise<void> {
        await expect(this.productName).toBeVisible();
        await expect(this.price.first()).toBeVisible();
    }

    async getProductName(): Promise<string> {
        return (await this.productName.textContent())?.trim() ?? '';
    }

    async getPrice(): Promise<string> {
        return (await this.price.first().textContent())?.trim() ?? '';
    }

    async setQuantity(qty: number): Promise<void> {
        await this.quantityInput.fill(qty.toString());
    }

    async addToCart(continueShopping = true): Promise<void> {
        await this.addToCartButton.click();
        if (continueShopping) {
            await this.cartModal.clickcontinueShopping();
        }
    }

    async submitReview(name: string, email: string, review: string): Promise<void> {
        await this.writeReviewText.click();
        await this.reviewNameInput.fill(name);
        await this.reviewEmailInput.fill(email);
        await this.reviewTextArea.fill(review);
        await this.reviewSubmitButton.click();
    }

    async isReviewSuccessVisible(): Promise<boolean> {
        return this.reviewSuccessMessage.isVisible().catch(() => false);
    }
}