// Configuration for Instagram Service (Pay ₹5,000 to Reveal Surprise)
// Edit `sellerWhatsApp` with your WhatsApp number (country code + digits, e.g. "919876543210").
window.SITE_CONFIG = {
  sellerName: "Razik",
  upiId: "raziknishath@okaxis",
  qrImage: "assets/upi-qr.jpg",
  // Set your WhatsApp number here (no '+' or spaces), e.g. "919876543210"
  sellerWhatsApp: "",

  service: {
    badge: "Exclusive • General Service",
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
