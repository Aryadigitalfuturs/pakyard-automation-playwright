import { test, expect } from '@playwright/test';
import testData from './testData.json';

for (const data of testData) {
  test(`Verify end-to-end trailer flow for shipment ${data.shipmentId}`, async ({ page }) => {
  test.slow();
  
  // 🔹 Step 0: Restore sessionStorage from localStorage prefixes
  // This must run BEFORE page.goto to prevent the 'session expired' redirect.
  await page.addInitScript(() => {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith('relay_session_')) {
        const originalKey = key.replace('relay_session_', '');
        window.sessionStorage.setItem(originalKey, window.localStorage.getItem(key) || '');
      }
    }
  });

  // 🔹 Step 1: Go to dashboard
  await page.goto('/dashboard');
  
  // 🔹 Step 1.1: Wait for navigation to stabilize (handles redirects to /home)
  await page.waitForURL(url => url.pathname.includes('dashboard') || url.pathname.includes('home') || url.pathname.includes('login'), { timeout: 15000 });
  await page.waitForLoadState('domcontentloaded');

  if (page.url().includes('/login')) {
    throw new Error('❌ SESSION EXPIRED: Run without --no-deps once to refresh user.json via MFA.');
  }

  // 🔹 Step 2: Open Appointments
  const appointmentsLink = page.locator('a').filter({ hasText: /^Appointments$/i }).filter({ visible: true }).first();
  await expect(appointmentsLink).toBeVisible({ timeout: 30000 });
  await expect(appointmentsLink).toBeEnabled();

  await appointmentsLink.click();

  // 🔹 Step 3: Select OUTBOUND
  const outboundBtn = page.getByRole('button', { name: /OUTBOUND/i });
  await expect(outboundBtn).toBeVisible();
  await outboundBtn.click();

  // 🔹 Step 4: Locate Row and Action Buttons
  // We look for any row or container (tr, [role="row"], or border-b div) that contains the shipment ID.
  const shipmentRow = page.locator('tr, [role="row"], .border-b').filter({ hasText: data.shipmentId }).first();
  
  // Wait for the specific row to be visible
  await expect(shipmentRow).toBeVisible({ timeout: 25000 });
  await shipmentRow.scrollIntoViewIfNeeded();

  // 🔹 Step 4.1: Locate and Click Check-In Button (Truck Icon)
  // We use the exact working path from your checkin.spec.js structure
  const checkInButton = shipmentRow.locator('.flex.gap-1 > span:nth-child(3) > .inline-flex').first();

  // Ensure button is ready and perform a regular click (force:true can sometimes miss events)
  await expect(checkInButton).toBeEnabled({ timeout: 10000 });
  await checkInButton.click();

  // 🔹 Step 5: Fill Check-In Form
  // Scope the dialog to the specific "Manual Check-In" modal to avoid strict mode violations
  const dialog = page.locator('div[role="dialog"]').filter({ hasText: /Manual Check-In/i });
  await expect(dialog).toBeVisible({ timeout: 15000 });

  // Using placeholder locators as they match the snapshot exactly
  const nameInput = dialog.getByPlaceholder(/full name/i);
  await nameInput.click();
  await nameInput.fill(data.DriverName);

  const trailerInput = dialog.getByPlaceholder(/trailer number/i);
  await trailerInput.fill(data.trailerNumber);

  await dialog.getByRole('combobox').filter({ hasText: /Select trailer type/i }).click();
  await page.getByRole('option', { name: data.trailerType }).click();

  await dialog.getByRole('combobox').filter({ hasText: /Search and select carrier/i }).click();
  await page.getByRole('option', { name: data.carrier }).click();

  // Step 5: Fix Comment Dropdown Selection
  await dialog.getByRole('combobox').filter({ hasText: /Select comment type/i }).click();
  const commentOption = page.getByRole('option', { name: data.commentType, exact: true });
  await expect(commentOption).toBeVisible({ timeout: 10000 });
  await commentOption.click();

  const confirmBtn = dialog.getByRole('button', { name: /confirm check-in/i });
  await expect(confirmBtn).toBeEnabled();
  await confirmBtn.click();

  // 🔹 Step 6: Assign Dock
  // Wait for the "Confirm Check-In" button to be hidden, indicating the dialog has closed.
  await expect(confirmBtn).toBeHidden({ timeout: 15000 });

  // Locate the dock combobox globally. Scoping to a specific dialog name often fails here.
  const dockCombobox = page.getByRole('combobox').filter({ hasText: /select dock door/i });
  await expect(dockCombobox).toBeVisible({ timeout: 15000 });
  await dockCombobox.click();

  // Select the dock door option. We wait for it to be visible to handle animation delays.
  const dockOption = page.getByRole('option', { name: data.dockDoor, exact: true });
  await expect(dockOption).toBeVisible({ timeout: 10000 });
  await dockOption.click();

  // Now that a selection is made, the "Assign Dock Door" button should be available.
  const assignDockButton = page.getByRole('button', { name: /assign dock door/i });
  await expect(assignDockButton).toBeVisible({ timeout: 10000 });
  await assignDockButton.click();

  // Click the "Done" button.
  await page.getByRole('button', { name: /done/i }).click();

  // 🔹 Step 7: Trailer Processing
  await page.getByRole('link', { name: /Trailer Processing/i }).click();
  await page.getByRole('button', { name: /start inspection/i }).first().click();

  // 🔹 Step 8: Inspection
  await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.inspectionName);

  // Improved stability for clicking multiple "Yes" buttons in case the list re-renders
  while (await page.getByRole('button', { name: 'Yes' }).count() > 0) {
    await page.getByRole('button', { name: 'Yes' }).first().click();
  }

  await page.getByRole('button', { name: /save inspection/i }).click();

  // 🔹 Step 9: Start Loading
  await page.getByRole('button', { name: /start loading/i }).click();

  await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.loadingName);
  await page.getByRole('textbox', { name: /line count/i }).fill(data.lineCount);
  await page.getByRole('textbox', { name: /pallet quantity/i }).fill(data.palletQuantity);

  await page.getByRole('button', { name: /mark as complete/i }).click();

  // 🔹 Step 10: Seal Verification
  await page.getByRole('button', { name: /verify seal/i }).click();
  await page.getByRole('textbox', { name: /seal number/i }).fill(data.sealNumber);

  await page.setInputFiles('input[type="file"]', data.screenshotPath);

  await page.getByRole('button', { name: /verify/i }).click();
  await page.getByRole('button', { name: /start seal verification/i }).click();
  });
}