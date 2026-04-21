# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Verify end-to-end trailer flow for shipment SFDCVYU7
- Location: tests\login.spec.js:5:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('combobox').filter({ hasText: /select dock door/i })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for getByRole('combobox').filter({ hasText: /select dock door/i })

```

# Page snapshot

```yaml
- generic:
  - generic:
    - generic:
      - generic:
        - generic:
          - img
        - generic:
          - generic: Arya K U
          - generic: Super Admin
      - generic:
        - link:
          - /url: /home
          - img
          - generic: Home
        - link:
          - /url: /dashboard
          - img
          - generic: Dashboard
        - link:
          - /url: /appointments
          - img
          - generic: Appointments
        - link:
          - /url: /manage-customers
          - img
          - generic: Manage Customers
        - link:
          - /url: /manage-carriers
          - img
          - generic: Manage Carriers
        - link:
          - /url: /manage-dp-users
          - img
          - generic: Manage DP Users
        - link:
          - /url: /manage-dock-doors
          - img
          - generic: Parking/Door Management
        - link:
          - /url: /bulletin-board
          - img
          - generic: Bulletin Board
        - link:
          - /url: /manual-check-in
          - img
          - generic: Manual Check-In
        - link:
          - /url: /trailer-processing
          - img
          - generic: Trailer Processing
        - generic:
          - button:
            - img
            - generic: Reports
            - img
        - generic:
          - button:
            - img
            - generic: Settings
            - img
      - generic:
        - generic:
          - text: PAKYARD
          - generic: v1.1.2
    - generic:
      - banner:
        - generic:
          - generic:
            - button:
              - img
          - generic:
            - generic:
              - button:
                - img
                - generic: Search…
                - img:
                  - generic: Ctrl K
              - generic:
                - heading [level=2]: Command Palette
                - paragraph: Search for a command to run...
          - generic:
            - combobox:
              - generic: DP02
              - img
            - button:
              - img
              - paragraph: Logout
      - generic:
        - heading [level=1]: Manual Check-In (691)
        - generic:
          - generic:
            - generic:
              - generic:
                - button: ← Back to Appointments
                - button: Create Manual Check In
              - generic:
                - generic:
                  - generic: Search
                  - textbox:
                    - /placeholder: Search manual check-ins...
                - generic:
                  - generic: Schedule Type
                  - combobox:
                    - generic: All
                    - img
                - generic:
                  - generic: Status
                  - combobox:
                    - generic: All
                    - img
              - generic:
                - button: Clear
              - generic:
                - generic:
                  - generic:
                    - generic:
                      - table:
                        - rowgroup:
                          - row:
                            - columnheader: Confirmation Number
                            - columnheader: Appointment Number
                            - columnheader: Receipt/Shipment ID
                            - columnheader: Trailer Number
                            - columnheader: Customer
                            - columnheader: Carrier Name
                            - columnheader: Check In time
                            - columnheader: Schedule Type
                            - columnheader: Status
                            - columnheader: Action
                        - rowgroup:
                          - row:
                            - cell: "2561532799"
                            - cell: "2845610734212"
                            - cell: SGHV789
                            - cell: "68888865"
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/21/2026 11:55 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: ON-YARD
                            - cell:
                              - link:
                                - /url: /trailer-processing/1429
                                - button:
                                  - img
                          - row:
                            - cell: "2560325921"
                            - cell: "2888103564906"
                            - cell: SNMHJ89
                            - cell: TN123
                            - cell: TES
                            - cell: Blue Dart Express
                            - cell: 04/21/2026 7:13 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: ON-YARD
                            - cell:
                              - link:
                                - /url: /trailer-processing/1424
                                - button:
                                  - img
                          - row:
                            - cell: "2569121962"
                            - cell: "2893120876739"
                            - cell: SNTET14J89
                            - cell: "34567657"
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/21/2026 4:40 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: ON-YARD
                            - cell:
                              - link:
                                - /url: /trailer-processing/1423
                                - button:
                                  - img
                          - row:
                            - cell: "2561339547"
                            - cell: "2537389789897"
                            - cell: SHGY5
                            - cell: TN123
                            - cell: TES
                            - cell: CMA CGM
                            - cell: 04/21/2026 4:26 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1422
                                - button:
                                  - img
                          - row:
                            - cell: "2566706056"
                            - cell: "2328862125976"
                            - cell: F0OPCVQ
                            - cell: TN123
                            - cell: POPPI
                            - cell: ABF Freight System
                            - cell: 04/21/2026 2:35 AM CST
                            - cell:
                              - generic:
                                - generic: inbound
                            - cell: ON-YARD
                            - cell:
                              - link:
                                - /url: /trailer-processing/1421
                                - button:
                                  - img
                          - row:
                            - cell: "2569931531"
                            - cell: "2409698384736"
                            - cell: H145HU
                            - cell: TN123
                            - cell: TES
                            - cell: Blue Dart Express
                            - cell: 04/21/2026 1:30 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: NOSHOW
                            - cell:
                              - link:
                                - /url: /trailer-processing/1418
                                - button:
                                  - img
                          - row:
                            - cell: "2567129373"
                            - cell: "2979773721613"
                            - cell: PO02E
                            - cell: TN123
                            - cell: TES
                            - cell: Amazon Logistics
                            - cell: 04/21/2026 1:18 AM CST
                            - cell:
                              - generic:
                                - generic: inbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1417
                                - button:
                                  - img
                          - row:
                            - cell: "2568799369"
                            - cell: "2002329491028"
                            - cell: DXP000004
                            - cell: "56890000"
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/20/2026 9:13 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: ON-YARD
                            - cell:
                              - link:
                                - /url: /trailer-processing/1411
                                - button:
                                  - img
                          - row:
                            - cell: "2565643775"
                            - cell: "2502334815629"
                            - cell: PO6QJ0SZ
                            - cell: TN123
                            - cell: DPK
                            - cell: Blue Dart Express
                            - cell: 04/20/2026 8:49 AM CST
                            - cell:
                              - generic:
                                - generic: inbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1410
                                - button:
                                  - img
                          - row:
                            - cell: "2566873543"
                            - cell: "2805659412833"
                            - cell: DXP000002
                            - cell: "56890000"
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/20/2026 8:05 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1409
                                - button:
                                  - img
                  - generic:
                    - generic:
                      - generic:
                        - text: Showing
                        - strong: "1"
                        - text: –
                        - strong: "10"
                        - text: of
                        - strong: "691"
                      - generic:
                        - combobox:
                          - generic: "10"
                          - img
                        - generic: per page
                    - generic:
                      - button [disabled]:
                        - img
                      - button: "1"
                      - button: "2"
                      - button: "3"
                      - generic:
                        - img
                      - button: "70"
                      - button:
                        - img
  - region "Notifications alt+T"
  - alert: Manual Check-In (20)
  - dialog [active] [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e5]: ✓
      - heading "Check-In Successful!" [level=1] [ref=e6]
      - generic [ref=e7]:
        - paragraph [ref=e8]: "Please park in trailer parking spot: P-118"
        - combobox [ref=e10] [cursor=pointer]:
          - generic [ref=e11]: Select...
          - img
      - paragraph [ref=e12]: Thank you for your cooperation.
      - button "Done" [ref=e13] [cursor=pointer]
    - button "Close" [ref=e14]:
      - img
      - generic [ref=e15]: Close
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import testData from './testData.json';
  3   | 
  4   | for (const data of testData) {
  5   |   test(`Verify end-to-end trailer flow for shipment ${data.shipmentId}`, async ({ page }) => {
  6   |   test.slow();
  7   |   
  8   |   // 🔹 Step 0: Restore sessionStorage from localStorage prefixes
  9   |   // This must run BEFORE page.goto to prevent the 'session expired' redirect.
  10  |   await page.addInitScript(() => {
  11  |     for (let i = 0; i < window.localStorage.length; i++) {
  12  |       const key = window.localStorage.key(i);
  13  |       if (key && key.startsWith('relay_session_')) {
  14  |         const originalKey = key.replace('relay_session_', '');
  15  |         window.sessionStorage.setItem(originalKey, window.localStorage.getItem(key) || '');
  16  |       }
  17  |     }
  18  |   });
  19  | 
  20  |   // 🔹 Step 1: Go to dashboard
  21  |   await page.goto('/dashboard');
  22  |   
  23  |   // 🔹 Step 1.1: Wait for navigation to stabilize (handles redirects to /home)
  24  |   await page.waitForURL(url => url.pathname.includes('dashboard') || url.pathname.includes('home') || url.pathname.includes('login'), { timeout: 15000 });
  25  |   await page.waitForLoadState('domcontentloaded');
  26  | 
  27  |   if (page.url().includes('/login')) {
  28  |     throw new Error('❌ SESSION EXPIRED: Run without --no-deps once to refresh user.json via MFA.');
  29  |   }
  30  | 
  31  |   // 🔹 Step 2: Open Appointments
  32  |   const appointmentsLink = page.locator('a').filter({ hasText: /^Appointments$/i }).filter({ visible: true }).first();
  33  |   await expect(appointmentsLink).toBeVisible({ timeout: 30000 });
  34  |   await expect(appointmentsLink).toBeEnabled();
  35  | 
  36  |   await appointmentsLink.click();
  37  | 
  38  |   // 🔹 Step 3: Select OUTBOUND
  39  |   const outboundBtn = page.getByRole('button', { name: /OUTBOUND/i });
  40  |   await expect(outboundBtn).toBeVisible();
  41  |   await outboundBtn.click();
  42  | 
  43  |   // 🔹 Step 4: Locate Row and Action Buttons
  44  |   // We look for any row or container (tr, [role="row"], or border-b div) that contains the shipment ID.
  45  |   const shipmentRow = page.locator('tr, [role="row"], .border-b').filter({ hasText: data.shipmentId }).first();
  46  |   
  47  |   // Wait for the specific row to be visible
  48  |   await expect(shipmentRow).toBeVisible({ timeout: 25000 });
  49  |   await shipmentRow.scrollIntoViewIfNeeded();
  50  | 
  51  |   // 🔹 Step 4.1: Locate and Click Check-In Button (Truck Icon)
  52  |   // We use the exact working path from your checkin.spec.js structure
  53  |   const checkInButton = shipmentRow.locator('.flex.gap-1 > span:nth-child(3) > .inline-flex').first();
  54  | 
  55  |   // Ensure button is ready and perform a regular click (force:true can sometimes miss events)
  56  |   await expect(checkInButton).toBeEnabled({ timeout: 10000 });
  57  |   await checkInButton.click();
  58  | 
  59  |   // 🔹 Step 5: Fill Check-In Form
  60  |   // Scope the dialog to the specific "Manual Check-In" modal to avoid strict mode violations
  61  |   const dialog = page.locator('div[role="dialog"]').filter({ hasText: /Manual Check-In/i });
  62  |   await expect(dialog).toBeVisible({ timeout: 15000 });
  63  | 
  64  |   // Using placeholder locators as they match the snapshot exactly
  65  |   const nameInput = dialog.getByPlaceholder(/full name/i);
  66  |   await nameInput.click();
  67  |   await nameInput.fill(data.DriverName);
  68  | 
  69  |   const trailerInput = dialog.getByPlaceholder(/trailer number/i);
  70  |   await trailerInput.fill(data.trailerNumber);
  71  | 
  72  |   await dialog.getByRole('combobox').filter({ hasText: /Select trailer type/i }).click();
  73  |   await page.getByRole('option', { name: data.trailerType }).click();
  74  | 
  75  |   await dialog.getByRole('combobox').filter({ hasText: /Search and select carrier/i }).click();
  76  |   await page.getByRole('option', { name: data.carrier }).click();
  77  | 
  78  |   // Step 5: Fix Comment Dropdown Selection
  79  |   await dialog.getByRole('combobox').filter({ hasText: /Select comment type/i }).click();
  80  |   const commentOption = page.getByRole('option', { name: data.commentType, exact: true });
  81  |   await expect(commentOption).toBeVisible({ timeout: 10000 });
  82  |   await commentOption.click();
  83  | 
  84  |   const confirmBtn = dialog.getByRole('button', { name: /confirm check-in/i });
  85  |   await expect(confirmBtn).toBeEnabled();
  86  |   await confirmBtn.click();
  87  | 
  88  |   // 🔹 Step 6: Assign Dock
  89  |   // Wait for the "Confirm Check-In" button to be hidden, indicating the dialog has closed.
  90  |   await expect(confirmBtn).toBeHidden({ timeout: 15000 });
  91  | 
  92  |   // Locate the dock combobox globally. Scoping to a specific dialog name often fails here.
  93  |   const dockCombobox = page.getByRole('combobox').filter({ hasText: /select dock door/i });
> 94  |   await expect(dockCombobox).toBeVisible({ timeout: 15000 });
      |                              ^ Error: expect(locator).toBeVisible() failed
  95  |   await dockCombobox.click();
  96  | 
  97  |   // Select the dock door option. We wait for it to be visible to handle animation delays.
  98  |   const dockOption = page.getByRole('option', { name: data.dockDoor, exact: true });
  99  |   await expect(dockOption).toBeVisible({ timeout: 10000 });
  100 |   await dockOption.click();
  101 | 
  102 |   // Now that a selection is made, the "Assign Dock Door" button should be available.
  103 |   const assignDockButton = page.getByRole('button', { name: /assign dock door/i });
  104 |   await expect(assignDockButton).toBeVisible({ timeout: 10000 });
  105 |   await assignDockButton.click();
  106 | 
  107 |   // Click the "Done" button.
  108 |   await page.getByRole('button', { name: /done/i }).click();
  109 | 
  110 |   // 🔹 Step 7: Trailer Processing
  111 |   await page.getByRole('link', { name: /Trailer Processing/i }).click();
  112 |   await page.getByRole('button', { name: /start inspection/i }).first().click();
  113 | 
  114 |   // 🔹 Step 8: Inspection
  115 |   await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.inspectionName);
  116 | 
  117 |   // Improved stability for clicking multiple "Yes" buttons in case the list re-renders
  118 |   while (await page.getByRole('button', { name: 'Yes' }).count() > 0) {
  119 |     await page.getByRole('button', { name: 'Yes' }).first().click();
  120 |   }
  121 | 
  122 |   await page.getByRole('button', { name: /save inspection/i }).click();
  123 | 
  124 |   // 🔹 Step 9: Start Loading
  125 |   await page.getByRole('button', { name: /start loading/i }).click();
  126 | 
  127 |   await page.getByRole('textbox', { name: /please enter the name/i }).fill(data.loadingName);
  128 |   await page.getByRole('textbox', { name: /line count/i }).fill(data.lineCount);
  129 |   await page.getByRole('textbox', { name: /pallet quantity/i }).fill(data.palletQuantity);
  130 | 
  131 |   await page.getByRole('button', { name: /mark as complete/i }).click();
  132 | 
  133 |   // 🔹 Step 10: Seal Verification
  134 |   await page.getByRole('button', { name: /verify seal/i }).click();
  135 |   await page.getByRole('textbox', { name: /seal number/i }).fill(data.sealNumber);
  136 | 
  137 |   await page.setInputFiles('input[type="file"]', data.screenshotPath);
  138 | 
  139 |   await page.getByRole('button', { name: /verify/i }).click();
  140 |   await page.getByRole('button', { name: /start seal verification/i }).click();
  141 |   });
  142 | }
```