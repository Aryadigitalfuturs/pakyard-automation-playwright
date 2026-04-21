import { test as setup, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page, context, baseURL }) => {
  // Increase the test timeout to allow for manual MFA approval
  setup.setTimeout(150000); 

  // Use environment variables for security. Fallback to hardcoded only for local dev if safe.
  const email = process.env.AUTH_EMAIL || 'arya.ku@digitalfuturus.com';
  const password = process.env.AUTH_PASSWORD || '8137080229@galaxy';

  // Ensure the directory for the auth file exists
  const authDir = path.dirname(authFile);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }

  // Check if we already have a valid session to skip login
  if (fs.existsSync(authFile)) {
    try {
      const storage = JSON.parse(fs.readFileSync(authFile, 'utf-8'));
      await context.addCookies(storage.cookies);
      
      // Restore localStorage for the check (so sessionStorage workaround works)
      for (const originState of storage.origins) {
        if (originState.origin === baseURL) {
          await page.addInitScript((data) => {
            data.forEach(item => window.localStorage.setItem(item.name, item.value));
            for (let i = 0; i < window.localStorage.length; i++) {
              const key = window.localStorage.key(i);
              if (key && key.startsWith('relay_session_')) {
                window.sessionStorage.setItem(key.replace('relay_session_', ''), window.localStorage.getItem(key) || '');
              }
            }
          }, originState.localStorage);
        }
      }

      await page.goto(`${baseURL}/dashboard`);
      const appointmentsLink = page.getByRole('link', { name: 'Appointments' });
      if (await appointmentsLink.isVisible({ timeout: 10000 }).catch(() => false)) {
        console.log('Skipping login flow: Valid session found in user.json');
        return;
      }
    } catch (e) {
      console.log('Existing session invalid or expired. Proceeding to login...');
    }
  }

  try {
    await page.goto(`${baseURL}/login`, { waitUntil: 'commit', timeout: 30000 });
  } catch (error) {
    if (!page.url().includes('dashboard') && !page.url().includes('login')) throw error;
  }
  
  // 🔹 Only proceed if we aren't already logged in
  if (!page.url().includes('dashboard') && !page.url().includes('home')) {
    // Wait for the specific button to be ready before interacting
    const microsoftButton = page.locator('button, [role="button"]').filter({ hasText: /Microsoft/i }).first();
    await expect(microsoftButton).toBeVisible({ timeout: 30000 });
    
    // Use force: true to bypass transparent overlays and click even if 'un-actionable'
    await microsoftButton.click({ force: true });

    // 🔹 Wait for either the Microsoft login page OR an immediate redirect back to the app
    await page.waitForURL(url => 
      url.host.includes('login.microsoftonline.com') || url.pathname.includes('dashboard') || url.pathname.includes('home'), 
      { timeout: 30000 }
    );

    // 🔹 If we landed on the Microsoft login page, perform the steps
    if (page.url().includes('login.microsoftonline.com')) {
      const emailInput = page.getByRole('textbox', { name: /email|phone|username/i });
      const accountPicker = page.getByText(email, { exact: false });

      await Promise.race([
        emailInput.waitFor({ state: 'visible', timeout: 15000 }),
        accountPicker.waitFor({ state: 'visible', timeout: 15000 })
      ]).catch(() => {}); 

      if (await accountPicker.isVisible()) {
        await accountPicker.click();
      } else {
        await emailInput.fill(email);
        await page.getByRole('button', { name: 'Next' }).click();
      }

      const passwordInput = page.locator('input[name="passwd"]');
      await passwordInput.waitFor({ state: 'visible', timeout: 15000 });
      await passwordInput.fill(password);
      await page.getByRole('button', { name: 'Sign in' }).click();

      const mfaPrompt = page.getByText('Approve sign in request');
      try {
        await mfaPrompt.waitFor({ state: 'visible', timeout: 5000 });
        console.warn('MFA prompt detected. Please approve on your phone.');
        // Wait for user to approve on phone
        await page.waitForURL(url => !url.host.includes('login.microsoftonline.com'), { timeout: 60000 });
      } catch (e) {}

      try {
        await page.getByRole('button', { name: 'Yes' }).click({ timeout: 5000 });
      } catch (e) {}
    }
  }

  // Ensure we are in the app and it's fully loaded
  await page.waitForURL(url => url.pathname.includes('dashboard') || url.pathname.includes('home'), { timeout: 30000 });
  await page.waitForLoadState('networkidle');

  // Add an assertion for a known element on the dashboard to confirm successful login
  await expect(page.getByRole('link', { name: 'Appointments' })).toBeVisible({ timeout: 20000 });

  // WORKAROUND: Playwright storageState does not capture sessionStorage.
  // We copy sessionStorage items to localStorage with a prefix so they are saved to user.json.
  await page.evaluate(() => {
    Object.keys(sessionStorage).forEach(key => {
      localStorage.setItem('relay_session_' + key, sessionStorage.getItem(key) || '');
    });
  });

  await context.storageState({ path: authFile });
});