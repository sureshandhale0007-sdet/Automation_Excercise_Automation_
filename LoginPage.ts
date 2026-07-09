import type{ Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { BasePage } from './BasePage'

export class LoginPage extends BasePage {
    readonly newUserHeading: Locator;
    readonly loginHeading: Locator;
    readonly signUpName: Locator;
    readonly signUpEmail: Locator;
    readonly signUpButton: Locator;
    readonly loginEmail: Locator;
    readonly loginPassword: Locator;
    readonly loginButton: Locator;
    readonly loginError: Locator;
    readonly signUpError: Locator;

    constructor(page:Page) {
        super(page);
        this.newUserHeading= page.getByRole('heading', { name: 'New User Signup!' });
        this.loginHeading= page.getByRole('heading', { name: 'Login to your account' });
        this.signUpName= page.getByRole('button', { name: 'Signup' });
        this.signUpEmail= page.locator('form').filter({ hasText: 'Signup' }).getByPlaceholder('Email Address');
        this.signUpButton= page.getByRole('button', { name: 'Signup' });
        this.loginButton= page.getByRole('button', { name: 'Login' });
        this.loginEmail=   page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
        this.loginPassword=  page.getByRole('textbox', { name: 'Password' });
        this.loginError= page
        .locator('form')
        .filter({hasText: 'Login to your accout'})
        .getByAltText('Your Email or Password is incorrect');
        this.signUpError= page
        .getByAltText('Email Address already Exist');
    }
    async startSignup(name: string, email:string): Promise<void> {
        await expect(this.newUserHeading).toBeVisible();
        await this.signUpName.fill(name);
        await this.signUpEmail.fill(email);
        await this.signUpButton.click();
    }
    
    async login(email: string, password: string): Promise<void> {
        await expect(this.loginHeading).toBeVisible();
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
    }
}


