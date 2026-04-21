import { test, expect } from '@playwright/test';

// Reset storage state for this file to avoid loading the missing global auth file,
// allowing you to run this test standalone with the --no-deps flag.
test.use({ storageState: { cookies: [], origins: [] } });

test('verify customer login', async ({ page }) => {
  await page.goto('https://dev.pakyard.drinkpak.com/login');

  await page.getByRole('textbox', { name: 'Username' }).fill('PAKYARD-TES-059');
  await page.getByRole('textbox', { name: 'Password' }).fill('Arya@123');

  await page.getByRole('button', { name: 'Log In' }).click();
  
  // Accept /home, /dashboard, or the base URL as successful login targets
  await expect(page).toHaveURL(/.*(dashboard|home|#\/)/);
});