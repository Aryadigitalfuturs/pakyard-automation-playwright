# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Verify end-to-end trailer flow for shipment LK0000001
- Location: tests\login.spec.js:6:7

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: /start seal verification/i })

```

# Test source

```ts
  84  |   await page.getByRole('option', { name: data.carrier }).click();
  85  | 
  86  |   // Step 5: Fix Comment Dropdown Selection
  87  |   await dialog.getByRole('combobox').filter({ hasText: /Select comment type/i }).click();
  88  |   const commentOption = page.getByRole('option', { name: data.commentType, exact: true });
  89  |   await expect(commentOption).toBeVisible({ timeout: 10000 });
  90  |   await commentOption.click();
  91  | 
  92  |   const confirmBtn = dialog.getByRole('button', { name: /confirm check-in/i });
  93  |   await expect(confirmBtn).toBeEnabled();
  94  |   await confirmBtn.click();
  95  | 
  96  |   // 🔹 Step 6: Assign Dock
  97  |   // 🔹 Step 6: Assign Dock
  98  |   // Wait for the "Confirm Check-In" button to be hidden, indicating the initial dialog has closed.
  99  |   await expect(confirmBtn).toBeHidden({ timeout: 15000 });
  100 | 
  101 |   // A new "Check-In Successful!" dialog appears. Scope the combobox search to this dialog.
  102 |   const successDialog = page.locator('div[role="dialog"]').filter({ hasText: /Successful/i });
  103 |   await expect(successDialog).toBeVisible({ timeout: 15000 });
  104 | 
  105 |   const dockCombobox = successDialog.getByRole('combobox').first();
  106 |   await dockCombobox.click();
  107 | 
  108 |   // Select the specific dock door option from the rendered list.
  109 |   const dockOption = page.getByRole('option', { name: data.dockDoor, exact: true });
  110 |   await expect(dockOption).toBeVisible({ timeout: 10000 });
  111 |   await dockOption.click();
  112 | 
  113 |   // Handle the 'Assign' button if it appears, then click 'Done'.
  114 |   const assignBtn = successDialog.getByRole('button', { name: /assign/i });
  115 |   if (await assignBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
  116 |     await assignBtn.click();
  117 |   }
  118 |   await successDialog.getByRole('button', { name: /done/i }).click();
  119 | 
  120 |   // 🔹 Step 6.1: Ensure the success dialog is completely closed before proceeding
  121 |   await expect(successDialog).toBeHidden({ timeout: 15000 });
  122 | 
  123 |   // 🔹 Step 7: Trailer Processing
  124 |   await page.getByRole('link', { name: /Trailer Processing/i }).click();
  125 | 
  126 |   // 🔹 Step 7.1: Locate the specific shipment row in the processing list
  127 |   // We use a regex to ensure we match the ID even if surrounded by extra whitespace
  128 |   const processingRow = page.locator('tr, [role="row"], .border-b').filter({ hasText: new RegExp(data.shipmentId) }).first();
  129 |   await expect(processingRow).toBeVisible({ timeout: 30000 });
  130 | 
  131 |   // 🔹 Step 7.2: Click the View (eye) icon.
  132 |   // We target the button that contains a graphic (SVG/Img) or an icon class.
  133 |   const viewButton = processingRow.locator('button').filter({ 
  134 |     has: page.locator('svg, img, i, .codicon, [class*="icon"]') 
  135 |   }).first();
  136 | 
  137 |   await expect(viewButton).toBeVisible({ timeout: 20000 });
  138 |   await viewButton.click();
  139 | 
  140 |   // Give the UI a moment to expand the details
  141 |   await page.waitForTimeout(1000);
  142 | 
  143 |   // 🔹 Step 7.3: Now click the 'Start Inspection' button. 
  144 |   // It might be inside the expanded row or a side drawer that just appeared.
  145 |   const startInspectionBtn = page.getByRole('button', { name: /start inspection/i }).filter({ visible: true }).first();
  146 |   await expect(startInspectionBtn).toBeVisible({ timeout: 15000 });
  147 |   await startInspectionBtn.click();
  148 | 
  149 |   // 🔹 Step 8: Inspection
  150 |   await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.inspectionName);
  151 | 
  152 |   // 🔹 Step 8.1: Click "Yes" for all inspection questions
  153 |   // Capturing the buttons into an array and iterating through them once
  154 |   // prevents the infinite loop caused by buttons staying in the DOM after clicking.
  155 |   const yesButtonsLocator = page.getByRole('button', { name: 'Yes', exact: true });
  156 |   await expect(yesButtonsLocator.first()).toBeVisible({ timeout: 20000 });
  157 |   
  158 |   const yesButtons = await yesButtonsLocator.all();
  159 |   console.log(`Clicking "Yes" for ${yesButtons.length} questions...`);
  160 |   
  161 |   for (const button of yesButtons) {
  162 |     await button.click();
  163 |     // Brief pause to allow the form to process the state change
  164 |     await page.waitForTimeout(300);
  165 |   }
  166 | 
  167 |   const saveBtn = page.getByRole('button', { name: /save inspection/i });
  168 |   await expect(saveBtn).toBeEnabled({ timeout: 10000 });
  169 |   await saveBtn.click();
  170 | 
  171 |   // 🔹 Step 9: Start Loading
  172 |   await page.getByRole('button', { name: /start loading/i }).click();
  173 | 
  174 |   await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.loadingName);
  175 |   await page.getByRole('textbox', { name: /line count/i }).fill(data.lineCount);
  176 |   await page.getByRole('textbox', { name: /pallet quantity/i }).fill(data.palletQuantity);
  177 | 
  178 |   await page.getByRole('button', { name: /mark as complete/i }).click();
  179 | 
  180 |   // 🔹 Step 10: Seal Verification
  181 |   await page.getByRole('button', { name: /verify seal/i }).click();
  182 |   
  183 |   // CRITICAL: You must start the verification process before the file input becomes available in the DOM
> 184 |   await page.getByRole('button', { name: /start seal verification/i }).click();
      |                                                                        ^ Error: locator.click: Target page, context or browser has been closed
  185 | 
  186 |   await page.getByRole('textbox', { name: /seal number/i }).fill(data.sealNumber);
  187 |   await page.setInputFiles('input[type="file"]', path.resolve(data.screenshotPath));
  188 |   await page.getByRole('button', { name: /verify/i }).click();
  189 |   });
  190 | }
```