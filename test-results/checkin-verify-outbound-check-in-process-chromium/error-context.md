# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkin.spec.js >> verify outbound check-in process
- Location: tests\checkin.spec.js:3:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('combobox') resolved to 4 elements:
    1) <button type="button" role="combobox" data-state="closed" aria-expanded="false" aria-haspopup="dialog" data-slot="popover-trigger" aria-controls="radix-_r_b7_" class="inline-flex items-center hover:shadow-md! cursor-pointer! gap-2 whitespace-nowrap rounded-md text-xs font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-…>…</button> aka getByRole('combobox').filter({ hasText: 'Select license state' })
    2) <button dir="ltr" type="button" role="combobox" data-state="closed" data-size="default" aria-expanded="false" aria-autocomplete="none" data-slot="select-trigger" aria-controls="radix-_r_aq_" class="border-border bg-popover cursor-pointer data-[placeholder]:text-muted-foreground/50 [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-in…>…</button> aka getByRole('combobox').filter({ hasText: 'Dry Van' })
    3) <button type="button" role="combobox" data-state="closed" aria-expanded="false" aria-haspopup="dialog" data-slot="popover-trigger" aria-controls="radix-_r_ar_" class="inline-flex items-center hover:shadow-md! cursor-pointer! gap-2 whitespace-nowrap rounded-md text-xs font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-…>…</button> aka getByRole('combobox').filter({ hasText: 'ABF Freight System' })
    4) <button dir="ltr" type="button" role="combobox" data-state="closed" data-size="default" aria-expanded="false" aria-autocomplete="none" data-slot="select-trigger" aria-controls="radix-_r_as_" class="border-border bg-popover cursor-pointer data-[placeholder]:text-muted-foreground/50 [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-primary focus-visible:ring-primary/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-in…>…</button> aka getByRole('combobox').filter({ hasText: 'On Time' })

Call log:
  - waiting for getByRole('combobox')

```

# Page snapshot

```yaml
- generic [active]:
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
        - heading [level=1]: Manual Check-In (724)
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
                            - cell: "2560249125"
                            - cell: "2616530936102"
                            - cell: SNL547
                            - cell: TN123
                            - cell: POPPI
                            - cell: Agility Logistics
                            - cell: 04/24/2026 3:19 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1493
                                - button:
                                  - img
                          - row:
                            - cell: "2566036923"
                            - cell: "2741335724801"
                            - cell: POH881GZU
                            - cell: TN123
                            - cell: DPK
                            - cell: United States Postal Service
                            - cell: 04/24/2026 3:05 AM CST
                            - cell:
                              - generic:
                                - generic: inbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1492
                                - button:
                                  - img
                          - row:
                            - cell: "2561755941"
                            - cell: "2798588991897"
                            - cell: SNT323
                            - cell: TN123
                            - cell: POPPI
                            - cell: ABF Freight System
                            - cell: 04/24/2026 1:49 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1491
                                - button:
                                  - img
                          - row:
                            - cell: "2567175007"
                            - cell: "2929482134583"
                            - cell: POJ8XR3QEI
                            - cell: TN123
                            - cell: POPPI
                            - cell: ABF Freight System
                            - cell: 04/24/2026 1:27 AM CST
                            - cell:
                              - generic:
                                - generic: inbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1490
                                - button:
                                  - img
                          - row:
                            - cell: "2567014521"
                            - cell: "2733325340898"
                            - cell: SXP00004
                            - cell: TL34567657
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/23/2026 7:42 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1489
                                - button:
                                  - img
                          - row:
                            - cell: "2563141193"
                            - cell: "2064094708509"
                            - cell: SXP000010
                            - cell: "56890000"
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/23/2026 6:49 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1488
                                - button:
                                  - img
                          - row:
                            - cell: "2562348817"
                            - cell: "2702399673642"
                            - cell: SXP00002
                            - cell: "56890000"
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/23/2026 5:48 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1486
                                - button:
                                  - img
                          - row:
                            - cell: "2562771275"
                            - cell: "2587380755118"
                            - cell: SXP00001
                            - cell: "56890000"
                            - cell: TES
                            - cell: ABF Freight System
                            - cell: 04/23/2026 3:44 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: ON-YARD
                            - cell:
                              - link:
                                - /url: /trailer-processing/1471
                                - button:
                                  - img
                          - row:
                            - cell: "2561323796"
                            - cell: "2432936717164"
                            - cell: POPCVL
                            - cell: TN123
                            - cell: POPPI
                            - cell: ABF Freight System
                            - cell: 04/23/2026 2:09 AM CST
                            - cell:
                              - generic:
                                - generic: inbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1469
                                - button:
                                  - img
                          - row:
                            - cell: "2560398863"
                            - cell: "2925251881586"
                            - cell: SN98734
                            - cell: TN123
                            - cell: TES
                            - cell: BNSF Railway
                            - cell: 04/23/2026 1:22 AM CST
                            - cell:
                              - generic:
                                - generic: outbound
                            - cell: COMPLETED
                            - cell:
                              - link:
                                - /url: /trailer-processing/1468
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
                        - strong: "724"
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
                      - button: "73"
                      - button:
                        - img
  - region "Notifications alt+T"
  - alert: Manual Check-In
  - dialog "Manual Check-In" [ref=e2]:
    - generic [ref=e3]:
      - heading "Manual Check-In" [level=2] [ref=e4]
      - paragraph [ref=e5]: Complete the check-in details for this appointment
    - generic [ref=e6]:
      - heading "Appointment Details" [level=3] [ref=e7]
      - generic [ref=e8]:
        - generic [ref=e9]:
          - text: "Appointment Number:"
          - generic [ref=e10]: "2790017254525"
        - generic [ref=e11]:
          - text: "Order Type:"
          - generic [ref=e12]: Outbound
        - generic [ref=e13]:
          - generic [ref=e14]: "Shipment ID:"
          - generic [ref=e15]: LK0000001
        - generic [ref=e16]:
          - text: "Company:"
          - generic [ref=e17]: TRB
        - generic [ref=e18]:
          - text: "Appointment Date:"
          - generic [ref=e19]: 2026-04-24
        - generic [ref=e20]:
          - text: "Time Slot:"
          - generic [ref=e21]: 04:00 - 05:00
    - generic [ref=e22]:
      - generic [ref=e23]:
        - generic [ref=e24]:
          - generic [ref=e25]: Driver Name *
          - textbox "Enter full name" [disabled]: ARYA
        - generic [ref=e26]:
          - generic [ref=e27]:
            - generic [ref=e28]: Driver Cell
            - img [ref=e30]
          - textbox "+1 XXX-XXX-XXXX" [disabled] [ref=e32]
        - generic [ref=e33]:
          - generic [ref=e34]: Trailer Number *
          - textbox "Enter trailer number" [disabled]: "56890000"
        - generic [ref=e35]:
          - generic [ref=e36]: License Number
          - textbox "Enter license number" [disabled]
        - generic [ref=e37]:
          - generic [ref=e38]: License State
          - combobox [ref=e39] [cursor=pointer]:
            - generic [ref=e40]: Select license state
            - img
        - generic [ref=e41]:
          - generic [ref=e42]: Tractor Number
          - textbox "Enter tractor number" [disabled]
        - generic [ref=e43]:
          - generic [ref=e44]: Trailer Type *
          - combobox [ref=e45] [cursor=pointer]:
            - generic: Dry Van
            - img
          - combobox [ref=e46]
        - generic [ref=e47]:
          - generic [ref=e48]: Carrier *
          - combobox [ref=e49] [cursor=pointer]:
            - generic [ref=e50]: ABF Freight System
            - img
        - generic [ref=e51]:
          - generic [ref=e52]: Comment*
          - combobox [ref=e53] [cursor=pointer]:
            - generic: On Time
            - img
          - combobox [ref=e54]
      - generic [ref=e55]:
        - generic [ref=e56]: Upload Documents (Optional)
        - generic [ref=e57] [cursor=pointer]:
          - img [ref=e58]
          - paragraph [ref=e61]: Click to upload documents
          - paragraph [ref=e62]: PDF, PNG, JPG up to 10MB
    - generic [ref=e63]:
      - button "Cancel" [disabled]
      - button "Processing check-in..." [disabled]:
        - img
        - text: Processing check-in...
    - button "Close" [ref=e64]:
      - img
      - generic [ref=e65]: Close
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('verify outbound check-in process', async ({ page }) => {
  4  |   // 1. Restore sessionStorage from the prefixed keys saved in localStorage during setup.
  5  |   // This script runs before the page loads, preventing a redirect to the login screen.
  6  |   await page.addInitScript(() => {
  7  |     for (let i = 0; i < window.localStorage.length; i++) {
  8  |       const key = window.localStorage.key(i);
  9  |       if (key && key.startsWith('relay_session_')) {
  10 |         const originalKey = key.replace('relay_session_', '');
  11 |         window.sessionStorage.setItem(originalKey, window.localStorage.getItem(key) || '');
  12 |       }
  13 |     }
  14 |   });
  15 | 
  16 |   // 2. Navigate directly to the dashboard
  17 |   await page.goto('/dashboard');
  18 | 
  19 |   // Ensure the app is loaded before starting the flow
  20 |   const appointmentsLink = page.getByRole('link', { name: 'Appointments' }).filter({ visible: true }).first();
  21 |   await expect(appointmentsLink).toBeVisible({ timeout: 20000 });
  22 | 
  23 |   // 3. Execute the Check-in Flow
  24 |   await appointmentsLink.click();
  25 |   
  26 |   // Using a regex for OUTBOUND to ignore the dynamic count in parentheses
  27 |   await page.getByRole('button', { name: /OUTBOUND/ }).click();
  28 | 
  29 |   // Click the check-in action for the first available item
  30 |   const checkInButton = page.locator('.bg-\\[\\#B6D9FF\\] > .flex.gap-1 > span:nth-child(3) > .inline-flex').first();
  31 |   await checkInButton.click();
  32 | 
  33 |   // Fill form details
  34 |   await page.getByRole('textbox', { name: 'Enter full name' }).fill('ARYA');
  35 |   await page.getByRole('textbox', { name: 'Enter trailer number' }).fill('56890000');
  36 | 
  37 |   await page.getByRole('combobox').filter({ hasText: 'Select trailer type' }).click();
  38 |   await page.getByRole('option', { name: 'Dry Van' }).click();
  39 | 
  40 |   await page.getByRole('combobox').filter({ hasText: 'Search and select carrier' }).click();
  41 |   await page.getByRole('option', { name: 'ABF Freight System' }).click();
  42 | 
  43 |   await page.getByText('Select comment type').first().click();
  44 |   await page.getByText('On Time', { exact: true }).last().click();
  45 | 
  46 |   await page.getByRole('button', { name: 'Confirm Check-In' }).click();
> 47 |   await page.getByRole('combobox').click();
     |                                    ^ Error: locator.click: Error: strict mode violation: getByRole('combobox') resolved to 4 elements:
  48 |   await page.getByRole('option', { name: 'D208' }).click();
  49 |   await page.getByRole('button', { name: 'Assign Dock Door' }).click();
  50 |   await page.getByRole('button', { name: 'Done' }).click();
  51 | });
```