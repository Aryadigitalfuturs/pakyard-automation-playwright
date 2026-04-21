import { test, expect } from '@playwright/test';

test('verify outbound check-in process', async ({ page }) => {
  // 1. Restore sessionStorage from the prefixed keys saved in localStorage during setup.
  // This script runs before the page loads, preventing a redirect to the login screen.
  await page.addInitScript(() => {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith('relay_session_')) {
        const originalKey = key.replace('relay_session_', '');
        window.sessionStorage.setItem(originalKey, window.localStorage.getItem(key) || '');
      }
    }
  });

  // 2. Navigate directly to the dashboard
  await page.goto('/dashboard');

  // Ensure the app is loaded before starting the flow
  const appointmentsLink = page.getByRole('link', { name: 'Appointments' }).filter({ visible: true }).first();
  await expect(appointmentsLink).toBeVisible({ timeout: 20000 });

  // 3. Execute the Check-in Flow
  await appointmentsLink.click();
  
  // Using a regex for OUTBOUND to ignore the dynamic count in parentheses
  await page.getByRole('button', { name: /OUTBOUND/ }).click();

  // Click the check-in action for the first available item
  const checkInButton = page.locator('.bg-\\[\\#B6D9FF\\] > .flex.gap-1 > span:nth-child(3) > .inline-flex').first();
  await checkInButton.click();

  // Fill form details
  await page.getByRole('textbox', { name: 'Enter full name' }).fill('ARYA');
  await page.getByRole('textbox', { name: 'Enter trailer number' }).fill('56890000');

  await page.getByRole('combobox').filter({ hasText: 'Select trailer type' }).click();
  await page.getByRole('option', { name: 'Dry Van' }).click();

  await page.getByRole('combobox').filter({ hasText: 'Search and select carrier' }).click();
  await page.getByRole('option', { name: 'ABF Freight System' }).click();

  await page.getByText('Select comment type').first().click();
  await page.getByText('On Time', { exact: true }).last().click();

  await page.getByRole('button', { name: 'Confirm Check-In' }).click();
  await page.getByRole('combobox').click();
  await page.getByRole('option', { name: 'D208' }).click();
  await page.getByRole('button', { name: 'Assign Dock Door' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
});