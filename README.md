# QR Ph Offline

![QR Ph Offline. Dark payment card with the gold QR Ph logo.](docs/assets/banner.png)

Create, display, and export QR Ph payment cards in your browser. Bring a receiving QR from your Philippine bank or wallet, set a peso amount, and show the result on a screen or save it as a PNG.

**[Download QR Ph Offline](https://github.com/Lanciouss/qr-ph-offline/releases/latest/download/QR-Ph-Offline.html)** · [User guide](docs/usage.md) · [Releases](https://github.com/Lanciouss/qr-ph-offline/releases)

## Get started

1. On a computer, download and open `QR-Ph-Offline.html` in a current browser.
2. Choose **Import QR** on the Payment Card and upload a receiving QR from your bank or wallet.
3. Scroll to **Payment details** to enter an amount or select a preset. Leave the field blank to let the payer enter the amount.
4. Choose **Display** for a larger QR, or go to **Export** to preview a color and download the QR or payment card.

The downloaded file contains the app, fonts, and QR libraries. QR creation and export run offline. Real payments and confirmations happen in the payer’s and recipient’s bank or wallet apps. **QR History** stores generated codes in the current browser.

On iPhone, open a served copy of the app in Safari. The [mobile instructions](docs/usage.md#run-it-on-a-phone) show how to serve it from a computer on the same network.

## Develop locally

For admin sign-in, approved recipients, and shared history, see the [QR Ph Team guide](docs/team-panel.md).

Use Node.js 22 or newer and npm.

```sh
git clone https://github.com/Lanciouss/qr-ph-offline.git
cd qr-ph-offline
npm ci
npm test
npm run build
npm start
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Run `npm run build` after editing source and refresh the page. The generated `QR-Ph-Offline.html` is also the standalone file distributed in releases.

| Path | Role |
| --- | --- |
| `src/app.jsx`, `src/styles.css` | React interface and Astryx styling |
| `src/payment.js` | Payment payload validation, field edits, and checksums |
| `src/qr.js` | Image import, QR scan-back validation, and PNG rendering |
| `src/history.js` | Browser-local QR history in IndexedDB |
| `tests/` | Regression checks using synthetic payment data |

QR Ph Offline is an independent project. See [third-party notices](docs/third-party.md) and the [QR Ph logo used in the app](src/qr-ph.svg).
