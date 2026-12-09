# Instagram Service — Pay to Reveal (₹5,000)

Mobile-optimized single-card page where visitors pay **₹5,000** via Razik's UPI QR (`raziknishath@okaxis`) and enter their payment reference (UTR) to reveal the surprise Instagram service details and connect on WhatsApp.

## Quick Setup
Edit `config.js` to set your WhatsApp number (country code + digits, e.g. `"919876543210"`) and customize `revealedDetails`:
```js
sellerWhatsApp: "919876543210"
```
Deploy directly on Vercel as a static site (root directory `./`).
