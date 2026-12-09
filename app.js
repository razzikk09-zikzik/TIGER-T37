(function () {
  const cfg = window.SITE_CONFIG || {};
  const svc = cfg.service || {};
  const upiId = cfg.upiId || "raziknishath@okaxis";
  const sellerName = cfg.sellerName || "Razik";
  const price = svc.price || 5000;

  // Sync UI with config.js
  document.getElementById("svc-badge").textContent = svc.badge || "Exclusive • General Service";
  document.getElementById("svc-title").textContent = svc.title || "Instagram Service";
  document.getElementById("svc-price").textContent = `₹${price.toLocaleString("en-IN")}`;
  document.getElementById("svc-price-note").textContent = svc.subtitle || "Pay to Reveal";
  document.getElementById("upi-id-text").textContent = upiId;
  document.getElementById("upi-deep-link").href =
    `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(sellerName)}&am=${price}&cu=INR&tn=${encodeURIComponent("Instagram Service")}`;

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3000);
  }

  // Lightbox for QR zoom
  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  const modalCaption = document.getElementById("lightbox-caption");

  document.getElementById("zoom-qr-btn").addEventListener("click", () => {
    modalImg.src = cfg.qrImage || "assets/upi-qr.jpg";
    modalCaption.textContent = `Scan to pay ₹${price.toLocaleString("en-IN")} to ${sellerName} (${upiId})`;
    modal.classList.remove("hidden");
  });

  document.getElementById("close-lightbox-btn").addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // Terms & Conditions modal
  const termsModal = document.getElementById("terms-modal");
  const openTermsModal = () => termsModal.classList.remove("hidden");
  const closeTermsModal = () => termsModal.classList.add("hidden");

  document.getElementById("open-terms-btn").addEventListener("click", openTermsModal);
  document.getElementById("footer-terms-btn").addEventListener("click", openTermsModal);
  document.getElementById("close-terms-btn").addEventListener("click", closeTermsModal);
  termsModal.addEventListener("click", (e) => {
    if (e.target === termsModal) closeTermsModal();
  });

  // Copy UPI ID
  document.getElementById("copy-upi-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      showToast(`Copied UPI ID: ${upiId}`);
    } catch {
      showToast(`UPI ID: ${upiId}`);
    }
  });

  // WhatsApp URL builder
  function buildWhatsAppUrl(message) {
    const cleanNumber = (cfg.sellerWhatsApp || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(message);
    return cleanNumber
      ? `https://wa.me/${cleanNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  // Reveal logic
  const igForm = document.getElementById("ig-order-form");
  const igLockedBox = document.getElementById("ig-locked-box");
  const igRevealedBox = document.getElementById("ig-revealed-box");
  const igResult = document.getElementById("ig-wa-result");

  function revealService(utr) {
    const details = svc.revealedDetails || [
      "Full Instagram Profile Audit, Bio & Highlights Optimization",
      "Content Strategy, Reels Hook Script & Growth Blueprint",
      "Direct 1-on-1 Execution & Campaign Support via WhatsApp"
    ];

    igLockedBox.classList.add("hidden");
    igRevealedBox.classList.remove("hidden");
    igRevealedBox.innerHTML = `
      <h2>🔓 ${escapeHtml(svc.revealedTitle || "Surprise Instagram Service — Unlocked!")}</h2>
      <ul>
        ${details.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
      ${utr ? `<p style="margin-top:8px;font-size:0.8rem;color:#b9f6ca;">Unlocked with UPI Ref: <strong>${escapeHtml(utr)}</strong></p>` : ""}
    `;
  }

  const savedUtr = localStorage.getItem("ig_service_utr");
  if (savedUtr) {
    revealService(savedUtr);
  }

  igForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ig-name").value.trim();
    const handle = document.getElementById("ig-handle").value.trim();
    const buyerWa = document.getElementById("ig-wa").value.trim();
    const utr = document.getElementById("ig-utr").value.trim();
    const agreed = document.getElementById("ig-terms").checked;

    if (!agreed) {
      showToast("Please accept the Terms & Conditions to continue.");
      return;
    }

    if (!name || !handle || !buyerWa || utr.length < 4) {
      showToast("Please enter your name, Instagram @handle, WhatsApp number, and UPI Ref.");
      return;
    }

    localStorage.setItem("ig_service_utr", utr);
    revealService(utr);

    const msg = [
      `Hi ${sellerName}, I have paid ₹${price.toLocaleString("en-IN")} for the Instagram Service!`,
      `Name: ${name}`,
      `Instagram Handle: ${handle}`,
      `My WhatsApp: ${buyerWa}`,
      `UPI ID Paid To: ${upiId}`,
      `UPI Ref / UTR: ${utr}`,
      `Please verify and start my Instagram service.`
    ].join("\n");

    const waUrl = buildWhatsAppUrl(msg);
    const hasSellerNumber = Boolean((cfg.sellerWhatsApp || "").replace(/\D/g, ""));
    igResult.classList.remove("hidden");
    igResult.innerHTML = `
      <strong>Surprise Revealed! Confirm ₹${price.toLocaleString("en-IN")} Payment on WhatsApp</strong>
      <p>Tap below to send your payment confirmation on WhatsApp${hasSellerNumber ? ` to ${escapeHtml(sellerName)}` : ""}.</p>
      <a class="btn btn-whatsapp" href="${waUrl}" target="_blank" rel="noopener noreferrer">
        Open WhatsApp &amp; Send Confirmation
      </a>
      ${!hasSellerNumber ? `<small style="color:#a6b0c3;">Owner tip: Set <code>sellerWhatsApp</code> in <code>config.js</code> so buyers go straight to your WhatsApp chat.</small>` : ""}
    `;

    showToast("Surprise revealed! Opening WhatsApp...");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
