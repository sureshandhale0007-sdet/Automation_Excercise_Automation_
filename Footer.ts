import type { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class Footer {
    readonly heading: Locator;
    readonly EmailInput: Locator;
    readonly SubscriptionButton: Locator;
    readonly SuccessAlert: Locator;

    constructor (page: Page) {
    this.heading= page.getByRole('heading', { name: 'Subscription' });
    this.EmailInput= page.getByRole('textbox', { name: 'Your email address' });
    this.SubscriptionButton= page.locator('#subscribe');
    this.SuccessAlert=page.getByText('You have been successfully');
    }
    
    async subscribe(email: string): Promise<void> {
        await this.EmailInput.fill(email);
        await this.SubscriptionButton.click();
        await expect(this.SuccessAlert).toContainText("You have been successfully Subscribed!")
    }
}