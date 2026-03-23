import { expect, type Locator, type Page } from '@playwright/test';

class LeadPage {
    readonly page: Page;
    readonly Newbutton: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly companyName: Locator;
    readonly saveButton: Locator;
    readonly showmoreActions: Locator;
    readonly convertText: Locator;
    readonly convertButton: Locator;

 
    constructor(page: Page) {
        this.page = page;
        this.Newbutton = this.page.locator("//button[@name='New']");
        this.firstName = this.page.locator('input[name="firstName"]');
        this.lastName = this.page.locator('input[name="lastName"]');
        this.companyName = this.page.getByLabel('*Company', { exact: true });
        this.saveButton = this.page.locator("//button[@name='SaveEdit']");
        this.showmoreActions = this.page.getByText("Show more actions");
        this.convertText = this.page.getByText("Convert", { exact: true });
        this.convertButton = this.page.locator("//button[normalize-space()='Convert']");
 
 
    }
 
    async LeadCreation(firstName: string, lastName: string, companyName: string) {
        await this.Newbutton.click();
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.companyName.fill(companyName);
        await this.saveButton.click();  
        console.log('New lead created successfully with name: ' + firstName + ' ' + lastName);  
    }
 
    async LeadConversion() {
        await this.showmoreActions.click();
        await this.convertText.click();
        await this.convertButton.click();
        console.log('Lead conversion process initiated successfully.');  
    }
   
 
   
}
 
module.exports = { LeadPage };