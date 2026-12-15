# Payments to Uncle Tony

A small web app for tracking the monthly property installments from the buyer, their conversion to USD by the SPA, the fees, and the remittances sent to Uncle Tony. It runs in the browser; there is no server. Live at https://isaymotion.github.io/UptownPayment/

## What it tracks

- 14 monthly installments of ₱368,103.37 (₱4,950,000 at 6.5% compounded monthly), each due on the last day of the month
- The date the buyer paid, and a 2% late penalty when the buyer pays late
- The BPI rate and date the SPA converted the pesos to USD
- The SPA's $200 service fee per installment, and a 5% broker's fee (₱275,000 on the ₱5,500,000 price) kept in pesos from the last installment, and the $15 bank charge per remittance (taken from Uncle Tony's share, not from the SPA fee)
- When each installment was sent to Uncle Tony, how long it was held, reference numbers and notes
- Photos of the buyer's deposit slip or email, and of each remittance receipt

Sections: **Home**, **Payments**, **Reports** and **Settings** (bottom bar on iPhone; gear button at the top). All terms can be changed in Settings.

## Everyday use

- **Buyer paid today** and **Sent today** buttons record the usual steps in one tap, with Undo.
- **Today** links and **Use last rate** fill the payment form quickly. **Read amount and date from slip** reads a scanned deposit slip (check the result before saving).
- **Catch-up plan** lists installments not yet sent to Uncle Tony; give each a planned date.
- **Remittances by month** keeps adding months past the 14-month term until everything is sent.
- **Statement** makes a PDF for Uncle Tony: all remittances, or one installment with its receipt photo.
- **Calendar reminders** adds due dates and planned send dates to the phone's calendar.
- **Exchange rate** tab charts the BPI rate and shows how each month's rate changed the dollars received.
- On a phone the ledger shows as cards.

## Sync between devices

- **Google Drive** (Settings): sign in once; records and photos sync through a "Payments to Uncle Tony" folder in Drive. Needs a Google OAuth Client ID (Web application) with `https://isaymotion.github.io` as an authorized JavaScript origin, `https://isaymotion.github.io/UptownPayment/` as a redirect URI, and the `drive.file` scope.
- **Files or iCloud**: Save to Files on one device, Open a backup on the other. Opening merges, keeping the newer version of each payment.

## Privacy and safety

- Records stay on the device (and in your Drive if you turn on sync). Backups include photos.
- **App lock** asks for a passcode or Face ID. It hides the screen; it does not encrypt the data.
- Add the app to the Home Screen (Share, Add to Home Screen). It then works offline, and Safari does not clear its data after 7 days of not being used.

## Excel export

**Export to Excel** downloads a workbook with Summary, Payment Ledger (live formulas for USD, fees, bank charge and net), SPA Service Fees and Amortization sheets.

## Files

`index.html` (the whole app), `sw.js` (offline support), `manifest.webmanifest` and the icons. Updating `index.html` on GitHub does not touch saved records.
