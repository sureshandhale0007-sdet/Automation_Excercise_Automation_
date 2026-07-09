import { test as setup, expect }from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { HomePage } from '../../src/pages/HomePage';
import { credentials } from '../../src/config/env';

const AUTH_FILE = '.auth/user.json';

setup('authenticate', async ({page})=>{
    
    setup.skip(!credentials.email || !credentials.password, 'AE_EMAIL / AE_PASSWORD not set');

    const home = new HomePage(page);
    const Login = new LoginPage(page);

    await home.open('./');
    await home.header.signUpLogin.click();
    await Login.login(credentials.email, credentials.password);
    await expect(home.header.loggedInAs).toBeVisible();

    await page.context().storageState({ path: AUTH_FILE});

});