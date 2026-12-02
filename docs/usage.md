# User guide

## Import and edit a payment QR

1. Start with your receiving QR from a Philippine bank or wallet. Under **Import QR**, choose **Upload QR** and select the QR image or screenshot. If you already have the raw QR payload, use **Paste QR text**.
2. Scroll to **Payment details**. Enter the amount manually or use a quick amount preset. **Clear** restores an open amount.
3. Use **Recipient name** and **QR reference** to set those fields. Use **Card note** for display-only text. Under **QR options**, **Name and reference on card only** keeps your edits on the visual card when you have imported a QR. **Restore imported QR** resets the edited payment fields to the imported values.
4. Open **Display**, then verify the recipient and amount using your payment app before handing the QR to a customer.

Manual entry is available under **Enter receiving account** if you already know the Philippine bank’s BIC and the correct receiving account or mobile number. An issuer-provided receiving QR is the simplest starting point.

## Display and export

- **Display** opens the customer-facing QR. Use **Fullscreen** to enlarge it further, or **Classic** to switch that display to black on white.
- In **Export**, the color selector previews the same QR you can save as a standalone **Download QR** or a branded **Download card**.
- If a bank or wallet has trouble scanning a colored QR, use **Classic**. If the issuer still rejects it, use the original QR from your bank or wallet and enter the amount there.

## Run it on a phone

From a computer with the project set up, run:

```sh
npm run build
node serve.cjs 0.0.0.0 8080
```

On the same trusted Wi-Fi network, open `http://YOUR-COMPUTER-LAN-IP:8080` in Safari or your phone’s browser. If you already have the downloaded HTML file, it can also be served from a static website.

The phone needs to reach the host to open or reload a served copy. After loading, the page can generate QRs and export images locally. Payment authorization still uses the bank or wallet’s own connection.

## History and privacy

**QR History** stores generated QRs with their amounts, timestamps, and selected colors in the browser. A different browser, device, or site address has its own history. Clearing site data also clears saved codes. Save PNGs separately when you need to keep them.

Use your receiving bank or wallet’s transaction history to confirm funds arrived. A payment QR encodes receiving details even when the Payment Card leaves those details out of the visible text. Treat QR files and screenshots with the same care as the receiving details they contain.
