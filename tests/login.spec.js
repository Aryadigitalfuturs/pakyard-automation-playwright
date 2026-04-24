import { test, expect } from '@playwright/test';
import path from 'path';
import testData from './testData.json';

for (const data of testData) {
  test(`Verify end-to-end trailer flow for shipment ${data.shipmentId}`, async ({ page }) => {
  test.slow();
  
  // 🔹 Step 0: Restore sessionStorage from localStorage prefixes
  // This must run BEFORE page.goto to prevent the 'session expired' redirect.
  await page.addInitScript(() => {
    Object.keys(window.localStorage).forEach(key => {
      if (key && key.startsWith('relay_session_')) {
        const originalKey = key.replace('relay_session_', '');
        window.sessionStorage.setItem(originalKey, window.localStorage.getItem(key) || '');
      }
    });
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
  // 🔹 Step 4: Locate Shipment Container and Action Buttons
  // Narrow the search to the specific container for the shipment ID. This is critical because 
  // multiple shipments can share the same row (e.g., SXP00001 and SXP00002).
  const shipmentContainer = page.locator('div').filter({ hasText: new RegExp(`Shipment ID: ${data.shipmentId}`) }).filter({ has: page.locator('.flex.gap-1') }).last();

  // Wait for the specific shipment container to be visible
  await expect(shipmentContainer).toBeVisible({ timeout: 25000 });
  await shipmentContainer.scrollIntoViewIfNeeded();

  // 🔹 Step 4.0: Check if shipment is already checked in or completed to avoid clicking disabled buttons
  const rowText = await shipmentContainer.innerText().catch(() => "");
  if (rowText.includes('COMPLETED') || rowText.includes('ON-YARD')) {
    console.log(`Skipping shipment ${data.shipmentId} as it is already ${rowText.includes('COMPLETED') ? 'COMPLETED' : 'ON-YARD'}`);
    return;
  }

  // 🔹 Step 4.1: Locate and Click Check-In Button (Truck Icon)
  const checkInButton = shipmentContainer.locator('.flex.gap-1 > span:nth-child(3) > .inline-flex').first();

  // Ensure button is ready and perform a regular click (force:true can sometimes miss events)
  await expect(checkInButton).toBeEnabled({ timeout: 15000 });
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
  // 🔹 Step 6: Assign Dock
  // Wait for the "Confirm Check-In" button to be hidden, indicating the initial dialog has closed.
  await expect(confirmBtn).toBeHidden({ timeout: 15000 });

  // A new "Check-In Successful!" dialog appears. Scope the combobox search to this dialog.
  const successDialog = page.locator('div[role="dialog"]').filter({ hasText: /Successful/i });
  await expect(successDialog).toBeVisible({ timeout: 15000 });

  const dockCombobox = successDialog.getByRole('combobox').first();
  await dockCombobox.click();

  // Select the specific dock door option from the rendered list.
  const dockOption = page.getByRole('option', { name: data.dockDoor, exact: true });
  await expect(dockOption).toBeVisible({ timeout: 10000 });
  await dockOption.click();

  // Handle the 'Assign' button if it appears, then click 'Done'.
  const assignBtn = successDialog.getByRole('button', { name: /assign/i });
  if (await assignBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await assignBtn.click();
  }
  await successDialog.getByRole('button', { name: /done/i }).click();

  // 🔹 Step 6.1: Ensure the success dialog is completely closed before proceeding
  await expect(successDialog).toBeHidden({ timeout: 15000 });

  // 🔹 Step 7: Trailer Processing
  await page.getByRole('link', { name: /Trailer Processing/i }).click();

  // 🔹 Step 7.1: Locate the specific shipment row in the processing list
  // We use a regex to ensure we match the ID even if surrounded by extra whitespace
  const processingRow = page.locator('tr, [role="row"], .border-b').filter({ hasText: new RegExp(data.shipmentId) }).first();
  await expect(processingRow).toBeVisible({ timeout: 30000 });

  // 🔹 Step 7.2: Click the View (eye) icon.
  // We target the button that contains a graphic (SVG/Img) or an icon class.
  const viewButton = processingRow.locator('button').filter({ 
    has: page.locator('svg, img, i, .codicon, [class*="icon"]') 
  }).first();

  await expect(viewButton).toBeVisible({ timeout: 20000 });
  await viewButton.click();

  // Give the UI a moment to expand the details
  await page.waitForTimeout(1000);

  // 🔹 Step 7.3: Now click the 'Start Inspection' button. 
  // It might be inside the expanded row or a side drawer that just appeared.
  const startInspectionBtn = page.getByRole('button', { name: /start inspection/i }).filter({ visible: true }).first();
  await expect(startInspectionBtn).toBeVisible({ timeout: 15000 });
  await startInspectionBtn.click();

  // 🔹 Step 8: Inspection
  await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.inspectionName);

  // 🔹 Step 8.1: Click "Yes" for all inspection questions
  // Capturing the buttons into an array and iterating through them once
  // prevents the infinite loop caused by buttons staying in the DOM after clicking.
  const yesButtonsLocator = page.getByRole('button', { name: 'Yes', exact: true });
  await expect(yesButtonsLocator.first()).toBeVisible({ timeout: 20000 });
  
  const yesButtons = await yesButtonsLocator.all();
  console.log(`Clicking "Yes" for ${yesButtons.length} questions...`);
  
  for (const button of yesButtons) {
    await button.click();
    // Brief pause to allow the form to process the state change
    await page.waitForTimeout(300);
  }

  const saveBtn = page.getByRole('button', { name: /save inspection/i });
  await expect(saveBtn).toBeEnabled({ timeout: 10000 });
  await saveBtn.click();

  // 🔹 Step 9: Start Loading
  await page.getByRole('button', { name: /start loading/i }).click();

  await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.loadingName);
  await page.getByRole('textbox', { name: /line count/i }).fill(data.lineCount);
  await page.getByRole('textbox', { name: /pallet quantity/i }).fill(data.palletQuantity);

  await page.getByRole('button', { name: /mark as complete/i }).click();

  // 🔹 Step 10: Seal Verification
  await page.getByRole('button', { name: /verify seal/i }).click();
  
  // CRITICAL: You must start the verification process before the file input becomes available in the DOM
  await page.getByRole('button', { name: /start seal verification/i }).click();

  await page.getByRole('textbox', { name: /seal number/i }).fill(data.sealNumber);
  await page.setInputFiles('input[type="file"]', path.resolve(data.screenshotPath));
  await page.getByRole('button', { name: /verify/i }).click();
  });
}