# T37 Digital Book & Instagram Service

Mobile-optimized single-page storefront featuring two clean **Pay-to-Reveal / Pay-to-Unlock** sections powered by Razik's UPI QR (`raziknishath@okaxis`) and WhatsApp confirmation:

1. **T37 Colouring Book (₹99)** — Digital Book icon, sample page previews, UPI QR + `upi://pay` deep link, and WhatsApp delivery prompt.
2. **Instagram Service (₹5,000)** — Instagram icon, locked surprise service card, UPI QR + `upi://pay` deep link, and WhatsApp verification prompt.

## Quick Setup
Edit `config.js` to set your WhatsApp number (country code + digits, e.g. `"919876543210"`) and customize `revealedDetails`:
```js
sellerWhatsApp: "919876543210"
```
Deploy directly on Vercel as a static site (root directory `./`).
