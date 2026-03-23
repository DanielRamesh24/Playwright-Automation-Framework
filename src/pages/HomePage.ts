import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly verifyID: Locator;
  readonly HomeObject: Locator;
  readonly submit: Locator;
  readonly appLauncher: Locator;
  readonly searchApp: Locator;
  readonly LeadsObject: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.verifyID = this.page.locator('//h2[contains(text(),"Verify Your Identity")]');
    this.HomeObject = this.page.locator("//a").getByTitle('Home');
    this.submit = this.page.locator('input[name="Login"]');
    this.appLauncher = this.page.getByTitle('App Launcher');
    this.searchApp = this.page.getByRole('combobox', { name: 'Search apps and items...' });
    this.LeadsObject = this.page.locator('div.slds-grid.slds-grid--vertical-align-center.al-text-wrapper').getByText('Leads');
 
 
  }
 
    async HomePage_Validation() {
        
        if (await this.verifyID.isVisible()) {
            await this.page.pause();
        } else if (this.page.on('dialog', async dialog => {
                console.log(dialog.message()); // Print the alert text
                await dialog.accept();   
                await expect(this.HomeObject).toBeVisible();
                console.log('Navigated to the Home page after successful login.');      // Click "OK"
            })) {
           
        }
    }
 
    async SearchObjectName(objectName: string) {
        await this.appLauncher.click();
        await this.searchApp.fill(objectName);
        await expect(this.LeadsObject).toBeVisible();
        await this.LeadsObject.click();
    }
 
   
}

