import type {Page, Locator} from '@playwright/test';
import { env } from '../config/env';
import { logger } from '../utils/logger';

export abstract class BasePage {
    constructor(protected readonly page: Page) {}

    async open(path = '/'): Promise<void> {
        logger.info(`Nevigating to ${env.baseURL} ${path}`);
        await this.page.goto(path,{ waitUntil: 'domcontentloaded'});
        await this.dismissAdConsentIfPresent();
    }

    async dismissAdConsentIfPresent (): Promise<void> {
        const consent = this.page.locator('');
        if (
            await consent
            .first()
            .isVisible()
            .catch(() => false)
        ){
            await consent
            .first()
            .isVisible()
            .catch(() => false)
        }
    }

    async scrollTo(locator: Locator): Promise<Locator> {
        await locator.scrollIntoViewIfNeeded();
        return locator;
    }   

    async scrollToBottom(): Promise<void> {
        await this.page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
    }
    async scrollToTop(): Promise<void> {
        await this.page.evaluate(()=>window.scrollTo(0,0))
    }
    async getPageTitle(): Promise<string> {
        return this.page.title();
    }   

}

 