import {Page} from '@playwright/test';


export class LoginPage {  

    private readonly usernameInputSelector = '#username';
    private readonly passwordInputSelector = '#password';
    private readonly loginButtonSelector = '#Login'; 

    constructor(private page: Page) {}


async goto(){
    await this.page.goto("/");
}

async  fillUsername(username: string) {
    await this.page.fill(this.usernameInputSelector, username);
}   

async fillPassword(password: string) {
    await this.page.fill(this.passwordInputSelector, password);
}   

async clickLoginButton() {
    await this.page.click(this.loginButtonSelector).catch((error) => {
        console.error('Error clicking login button:', error);
    });

}

 

}




