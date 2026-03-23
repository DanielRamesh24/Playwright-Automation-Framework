import { chromium, BrowserContext, Page } from 'playwright';
 
/**
 * Launches a persistent browser context using the supplied user data directory.
 * This keeps cookies, localStorage and other session state between runs.
 *
 * @param userDataDir path to the folder where the session will be stored
 * @returns an object containing the context and the first opened page
 */
export async function launchPersistentContext(userDataDir: string): Promise<{ context: BrowserContext; page: Page }> {
  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: false,
    viewport: { width: 1280, height: 720 },
  });
  const page = context.pages()[0];
  return { context, page };
}