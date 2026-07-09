import {test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
// Dynamically import ProductsPage at runtime. If the module isn't present,
// fall back to a minimal stub to avoid build-time module-not-found errors.
import { attachEventLogger } from '../utils/event-logger';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
												   

const AD_HOSTS =
/(googlesyndication|doubleclick|adservice|adtrafficquality|googletagservices|googletagmanager|google-analytics|fundingchoicemessages|pagead|adsbygoogle)/;


interface Pages {
    home: HomePage;
    login : LoginPage;
    products: ProductsPage;	
    productdetails: ProductDetailsPage;					   
    blockAds:void;
    eventLog:void;

}

export const test = base.extend<Pages> ({
    blockAds: [
        async ({page}, use, testInfo ) =>{
            if(testInfo.project.name !=='api') {
                await page.route('**/*', (route: any) =>{
                    AD_HOSTS.test(route.request().url()) ? route.abort() : route.continue();
                });
            }
            await use();
        },
        { auto: true },
    ],

    eventLog:  [
        async ({page}, use , testInfo) => {
            if (testInfo.project.name !=='api') {
                await attachEventLogger(page);
            }
            await use();
        },
        { auto: true },
    ],

    home: async ({page}, use ) =>{
        await use (new HomePage(page));
    },

    login: async ({page}, use ) =>{
        await use (new LoginPage(page));
    },
    products: async ({ page }, use) => {
         await use (new ProductsPage(page));
    },

    productdetails: async ({ page }, use) => {
         await use (new ProductDetailsPage(page));
    },
});

export { expect } from '@playwright/test';