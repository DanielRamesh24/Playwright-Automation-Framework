
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { LeadPage } from '../pages/LeadPage';
import { launchPersistentContext } from '../config/browserConfig';


test('Lead record creation', async () => {

  // kickoff browser/session via helper
  const userDataDir = './my-profile';  // Folder where cache/session will be stored
  const { context: browser, page } = await launchPersistentContext(userDataDir);

  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.fillUsername('danielwarnerroy.31086490a6ff@agentforce.com');
  await loginPage.fillPassword('Imaxtest123#');
  await loginPage.clickLoginButton();
  await page.pause();

 //Homepage verification after login:
  const homepage = new HomePage(page);
  await homepage.HomePage_Validation();
  await homepage.SearchObjectName('Leads');

  //New Lead creation steps:
  const lead = new LeadPage(page); 
  await lead.LeadCreation('Priya', 'Kamala', 'Acc Corporation');  
 
  //Lead conversion steps:
  await lead.LeadConversion();

});
