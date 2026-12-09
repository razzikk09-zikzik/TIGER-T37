// Simple single-page configuration for Razik's T37 Tiger PDF & Instagram Service
// Edit `sellerWhatsApp` with your WhatsApp number (country code + digits, e.g. "919876543210").
window.SITE_CONFIG = {
  sellerName: "Razik",
  upiId: "raziknishath@okaxis",
  qrImage: "assets/upi-qr.jpg",
  // Set your WhatsApp number here (no '+' or spaces), e.g. "919876543210"
  sellerWhatsApp: "",

  block1: {
    id: "t37-pdf",
    badge: "Block 1 • Digital PDF",
    title: "T37 Vandalur Tiger — Book & PDF",
    price: 99,
    description:
      "Get the complete 13-page T37 Vandalur Tiger Colouring & Facts Book PDF. Preview sample pages below, pay ₹99 via the QR code, and receive the full PDF directly on WhatsApp.",
    whatsappPromptLabel: "Pay ₹99 to this QR code — full PDF will be shared directly via WhatsApp."
  },

  block2: {
    id: "instagram-service",
    badge: "Block 2 • General Service",
    title: "Instagram Service (Pay ₹5,000 to Reveal)",
    price: 5000,
    lockedText:
      "General Instagram growth, profile optimization & content service. Pay ₹5,000 to the UPI QR code below and submit your UPI reference to reveal the full service package & start on WhatsApp.",
    // Customize what is revealed after the ₹5,000 payment confirmation
    revealedTitle: "Instagram General Service — Unlocked!",
    revealedDetails: [
      "Full Instagram Profile Audit, Bio & Highlights Optimization",
      "Content Strategy, Reels Hook Script & Hashtag Blueprint",
      "Direct 1-on-1 Execution & Campaign Support via WhatsApp",
      "Priority Onboarding — Send your UTR screenshot on WhatsApp to begin immediately"
    ]
  }
};
