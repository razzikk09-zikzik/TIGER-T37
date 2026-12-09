// Configuration for Digital Book (₹99) & Instagram Service (₹5,000)
// Edit `sellerWhatsApp` with your WhatsApp number (country code + digits, e.g. "919876543210").
window.SITE_CONFIG = {
  bannerText: "🐯 SPECIALLY FOR GOUTHAMI • SPECIAL DISCOUNT FOR GOUTHAMI • EXCLUSIVE ACCESS 🐅",
  sellerName: "Razik",
  upiId: "raziknishath@okaxis",
  qrImage: "assets/upi-qr.jpg",
  // Set your WhatsApp number here (no '+' or spaces), e.g. "919876543210"
  sellerWhatsApp: "",

  tigerEgg: {
    clicksRequired: 10,
    title: "🐯 ROAR! Secret Tiger Vault Opened!",
    message: "Special VIP surprise unlocked for Gouthami! Enjoy priority support and a special discount on your order—mention code T37GOUTHAMI on WhatsApp.",
    // Set to true if you also want 10 clicks to reveal the locked preview boxes for demos
    alsoRevealCards: false
  },

  book: {
    badge: "Digital Book • T37 PDF",
    title: "T37 Colouring Book",
    price: 99,
    subtitle: "Pay to Unlock",
    description:
      "13-page printable T37 Vandalur Tiger Colouring & Facts Book. Preview sample pages below, pay ₹99 to the UPI QR code, and enter your payment reference to unlock & receive the full PDF on WhatsApp.",
    revealedTitle: "T37 Colouring Book — Unlocked!",
    revealedDetails: [
      "Complete 13-Page Printable PDF (Cover + 12 Activity & Tiger Fact Pages)",
      "High-Resolution Kid-Friendly Outlines + Certificate Page",
      "Direct PDF Delivery via WhatsApp once your ₹99 UTR is verified"
    ]
  },

  service: {
    badge: "Instagram • General Service",
    title: "Instagram Service",
    price: 5000,
    subtitle: "Pay to Reveal",
    description:
      "Exclusive General Instagram Service. Pay ₹5,000 to the UPI QR code below and enter your payment reference to reveal the surprise service & connect on WhatsApp.",
    // Customize what is revealed after the ₹5,000 payment confirmation
    revealedTitle: "Surprise Instagram Service — Unlocked!",
    revealedDetails: [
      "Full Instagram Profile Audit, Bio & Highlights Optimization",
      "Content Strategy, Reels Hook Script & Growth Blueprint",
      "Direct 1-on-1 Execution & Campaign Support via WhatsApp",
      "Priority Onboarding — Send your UTR screenshot on WhatsApp to begin"
    ]
  }
};
