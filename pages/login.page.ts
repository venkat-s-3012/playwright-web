
import{test, expect, Page, Locator} from '@playwright/test'
import { BasePage } from './base.page'
import { th } from '@faker-js/faker';

export class LoginPage extends BasePage{
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly signinBtn: Locator;
    readonly signinError: Locator;

    constructor(page: Page){
        super(page)
        this.emailField = page.getByPlaceholder('you@email.com')
        this.passwordField = page.getByRole('textbox', {name:'password'})
        this.signinBtn = page.getByRole('button', {name: 'Sign In'})
        this.signinError = page.getByText('Invalid email or password', {exact: true})

    }

    async navigateToLoginPage():Promise<void>{
        await this.navigateToUrl('/login')

    }

    private async enterEmail(email:string){
        await this.fillText(this.emailField, email)
    }

    private async enterPassword(password:string){
        await this.fillText(this.passwordField, password)
    }

    async clickSigninBtn(){
        await this.clickElement(this.signinBtn)
    }

    async login(email:string, password:string){
        await this.enterEmail(email)
        await this.enterPassword(password)
        await this.clickSigninBtn()
    }

    async expectSignInError(){
        await this.expectVisible(this.signinError)
    }

    async expectSignInBtnPresent(){
        await this.expectVisible(this.signinBtn)
    }

    async expectSignInBtnEnabled(){
        await this.expectEnabled(this.signinBtn)
    }

    async expectSignInBtnDisabled(){
        await this.expectDisabled(this.signinBtn)
    }
}