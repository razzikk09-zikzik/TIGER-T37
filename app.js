(function () {
  const cfg = window.SITE_CONFIG || {};
  const book = cfg.book || {};
  const svc = cfg.service || {};
  const upiId = cfg.upiId || "raziknishath@okaxis";
  const sellerName = cfg.sellerName || "Razik";
  const bookPrice = book.price || 99;
  const svcPrice = svc.price || 5000;

  // Sync UI with config.js
  if (cfg.bannerText) {
    document.querySelectorAll(".marquee-item").forEach((el) => {
      el.textContent = cfg.bannerText;
    });
  }
  document.getElementById("book-badge").textContent = book.badge || "Digital Book • T37 PDF";
  document.getElementById("book-title").textContent = book.title || "T37 Colouring Book";
  document.getElementById("book-price").textContent = `₹${bookPrice.toLocaleString("en-IN")}`;
  document.getElementById("book-price-note").textContent = book.subtitle || "Pay to Unlock";
  document.getElementById("book-upi-link").href =
    `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(sellerName)}&am=${bookPrice}&cu=INR&tn=${encodeURIComponent("T37 Colouring Book")}`;

  document.getElementById("svc-badge").textContent = svc.badge || "Instagram • General Service";
  document.getElementById("svc-title").textContent = svc.title || "Instagram Service";
  document.getElementById("svc-price").textContent = `₹${svcPrice.toLocaleString("en-IN")}`;
  document.getElementById("svc-price-note").textContent = svc.subtitle || "Pay to Reveal";
  document.getElementById("upi-deep-link").href =
    `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(sellerName)}&am=${svcPrice}&cu=INR&tn=${encodeURIComponent("Instagram Service")}`;

  document.querySelectorAll(".upi-id-text").forEach((el) => {
    el.textContent = upiId;
  });

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3000);
  }

  // Lightbox for PDF previews & QR zoom
  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  const modalCaption = document.getElementById("lightbox-caption");

  function openLightbox(src, caption) {
    modalImg.src = src;
    modalImg.alt = caption;
    modalCaption.textContent = caption;
    modal.classList.remove("hidden");
  }

  document.getElementById("close-lightbox-btn").addEventListener("click", () => {
    modal.classList.add("hidden");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  document.querySelectorAll(".preview-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.locked === "true") {
        showToast("Pay ₹99 via the QR below to unlock & receive the full PDF on WhatsApp!");
        document.getElementById("book-name").focus();
        return;
      }
      openLightbox(btn.dataset.preview, btn.dataset.caption || "T37 PDF Preview");
    });
  });

  document.querySelectorAll("[data-zoom-qr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const amount = btn.dataset.zoomQr === "book" ? bookPrice : svcPrice;
      openLightbox(
        cfg.qrImage || "assets/upi-qr.jpg",
        `Scan to pay ₹${amount.toLocaleString("en-IN")} to ${sellerName} (${upiId})`
      );
    });
  });

  // Terms & Conditions modal
  const termsModal = document.getElementById("terms-modal");
  const openTermsModal = () => termsModal.classList.remove("hidden");
  const closeTermsModal = () => termsModal.classList.add("hidden");

  document.querySelectorAll(".open-terms-trigger").forEach((btn) => {
    btn.addEventListener("click", openTermsModal);
  });
  document.getElementById("close-terms-btn").addEventListener("click", closeTermsModal);
  termsModal.addEventListener("click", (e) => {
    if (e.target === termsModal) closeTermsModal();
  });

  // Copy UPI ID
  document.querySelectorAll(".copy-upi-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(upiId);
        showToast(`Copied UPI ID: ${upiId}`);
      } catch {
        showToast(`UPI ID: ${upiId}`);
      }
    });
  });

  // WhatsApp URL builder
  function buildWhatsAppUrl(message) {
    const cleanNumber = (cfg.sellerWhatsApp || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(message);
    return cleanNumber
      ? `https://wa.me/${cleanNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  function renderRevealedBox(lockedEl, revealedEl, title, details, utr) {
    lockedEl.classList.add("hidden");
    revealedEl.classList.remove("hidden");
    revealedEl.innerHTML = `
      <h3>🔓 ${escapeHtml(title)}</h3>
      <ul>
        ${details.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
      ${utr ? `<p style="margin-top:8px;font-size:0.8rem;color:#b9f6ca;">Unlocked with UPI Ref: <strong>${escapeHtml(utr)}</strong></p>` : ""}
    `;
  }

  function renderWhatsAppPrompt(el, headline, waUrl) {
    const hasSellerNumber = Boolean((cfg.sellerWhatsApp || "").replace(/\D/g, ""));
    el.classList.remove("hidden");
    el.innerHTML = `
      <strong>${escapeHtml(headline)}</strong>
      <p>Tap below to send your payment confirmation on WhatsApp${hasSellerNumber ? ` to ${escapeHtml(sellerName)}` : ""}.</p>
      <a class="btn btn-whatsapp" href="${waUrl}" target="_blank" rel="noopener noreferrer">
        Open WhatsApp &amp; Send Confirmation
      </a>
      ${!hasSellerNumber ? `<small style="color:#a6b0c3;">Owner tip: Set <code>sellerWhatsApp</code> in <code>config.js</code> so buyers go straight to your WhatsApp chat.</small>` : ""}
    `;
  }

  // --- Section 1: Digital Colouring Book (₹99) ---
  const bookForm = document.getElementById("book-order-form");
  const bookLockedBox = document.getElementById("book-locked-box");
  const bookRevealedBox = document.getElementById("book-revealed-box");
  const bookResult = document.getElementById("book-wa-result");

  const savedBookUtr = localStorage.getItem("t37_book_utr");
  if (savedBookUtr) {
    renderRevealedBox(
      bookLockedBox,
      bookRevealedBox,
      book.revealedTitle || "T37 Colouring Book — Unlocked!",
      book.revealedDetails || [],
      savedBookUtr
    );
  }

  bookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("book-name").value.trim();
    const buyerWa = document.getElementById("book-wa").value.trim();
    const utr = document.getElementById("book-utr").value.trim();
    const agreed = document.getElementById("book-terms").checked;

    if (!agreed) {
      showToast("Please accept the Terms & Conditions to continue.");
      return;
    }
    if (!name || !buyerWa || utr.length < 4) {
      showToast("Please enter your name, WhatsApp number, and ₹99 UPI Ref.");
      return;
    }

    localStorage.setItem("t37_book_utr", utr);
    renderRevealedBox(
      bookLockedBox,
      bookRevealedBox,
      book.revealedTitle || "T37 Colouring Book — Unlocked!",
      book.revealedDetails || [],
      utr
    );

    const msg = [
      `Hi ${sellerName}, I have paid ₹${bookPrice.toLocaleString("en-IN")} for the T37 Colouring Book PDF!`,
      `Name: ${name}`,
      `My WhatsApp: ${buyerWa}`,
      `UPI ID Paid To: ${upiId}`,
      `UPI Ref / UTR: ${utr}`,
      `Please send the full 13-page PDF here on WhatsApp.`
    ].join("\n");

    const waUrl = buildWhatsAppUrl(msg);
    renderWhatsAppPrompt(
      bookResult,
      `Book Unlocked! Confirm ₹${bookPrice.toLocaleString("en-IN")} Payment on WhatsApp`,
      waUrl
    );
    showToast("Book unlocked! Opening WhatsApp...");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  // --- Section 2: Instagram General Service (₹5,000) ---
  const igForm = document.getElementById("ig-order-form");
  const igLockedBox = document.getElementById("ig-locked-box");
  const igRevealedBox = document.getElementById("ig-revealed-box");
  const igResult = document.getElementById("ig-wa-result");

  const savedIgUtr = localStorage.getItem("ig_service_utr");
  if (savedIgUtr) {
    renderRevealedBox(
      igLockedBox,
      igRevealedBox,
      svc.revealedTitle || "Surprise Instagram Service — Unlocked!",
      svc.revealedDetails || [],
      savedIgUtr
    );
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
    renderRevealedBox(
      igLockedBox,
      igRevealedBox,
      svc.revealedTitle || "Surprise Instagram Service — Unlocked!",
      svc.revealedDetails || [],
      utr
    );

    const msg = [
      `Hi ${sellerName}, I have paid ₹${svcPrice.toLocaleString("en-IN")} for the Instagram Service!`,
      `Name: ${name}`,
      `Instagram Handle: ${handle}`,
      `My WhatsApp: ${buyerWa}`,
      `UPI ID Paid To: ${upiId}`,
      `UPI Ref / UTR: ${utr}`,
      `Please verify and start my Instagram service.`
    ].join("\n");

    const waUrl = buildWhatsAppUrl(msg);
    renderWhatsAppPrompt(
      igResult,
      `Surprise Revealed! Confirm ₹${svcPrice.toLocaleString("en-IN")} Payment on WhatsApp`,
      waUrl
    );
    showToast("Surprise revealed! Opening WhatsApp...");
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  // --- Pre-Homepage Sealed Tiger Letter Gate (Click 10 times to open) ---
  const egg = cfg.tigerEgg || {};
  const clicksRequired = egg.clicksRequired || 10;
  const introGate = document.getElementById("intro-gate");
  const envelope = document.getElementById("tiger-envelope");
  const sealBtn = document.getElementById("tiger-seal-btn");
  const sealCountEl = document.getElementById("seal-count");
  const envelopeHint = document.getElementById("envelope-hint");
  const enterSiteBtn = document.getElementById("enter-site-btn");
  const tigerBtn = document.getElementById("tiger-tap-btn");
  const tigerSecretModal = document.getElementById("tiger-secret-modal");
  const closeTigerSecretBtn = document.getElementById("close-tiger-secret-btn");
  const burstLayer = document.getElementById("burst-layer");

  document.getElementById("envelope-label").textContent =
    egg.envelopeLabel || "Specially for Gouthami";
  document.getElementById("letter-title").textContent =
    egg.title || "🐯 ROAR! Specially for Gouthami!";
  document.getElementById("letter-msg").textContent =
    egg.message ||
    "Special VIP surprise unlocked! Enjoy exclusive access and mention code T37GOUTHAMI on WhatsApp for your special discount.";
  envelopeHint.textContent =
    egg.envelopeHint || `Tap the 🐯 Tiger Seal ${clicksRequired} times to open the letter`;

  document.getElementById("tiger-secret-title").textContent =
    egg.title || "🐯 ROAR! Specially for Gouthami!";
  document.getElementById("tiger-secret-msg").textContent =
    egg.message ||
    "Special VIP surprise unlocked! Enjoy exclusive access and mention code T37GOUTHAMI on WhatsApp for your special discount.";

  let sealTapCount = 0;
  sealCountEl.textContent = `0/${clicksRequired}`;

  function spawnTigerBurst(originX, originY) {
    const emojis = ["🐯", "🐅", "🐾", "✨", "🔥", "🧡"];
    for (let i = 0; i < 24; i += 1) {
      const span = document.createElement("span");
      span.className = "burst-particle";
      span.textContent = emojis[i % emojis.length];
      const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.3;
      const dist = 110 + Math.random() * 190;
      span.style.left = `${originX}px`;
      span.style.top = `${originY}px`;
      span.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      span.style.setProperty("--ty", `${Math.sin(angle) * dist - 40}px`);
      span.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 320)}deg`);
      burstLayer.appendChild(span);
      setTimeout(() => span.remove(), 1200);
    }
  }

  sealBtn.addEventListener("click", () => {
    if (envelope.classList.contains("is-open")) return;
    sealTapCount += 1;
    sealCountEl.textContent = `${sealTapCount}/${clicksRequired}`;
    sealBtn.classList.remove("is-tapped");
    void sealBtn.offsetWidth;
    sealBtn.classList.add("is-tapped");

    if (sealTapCount < clicksRequired) {
      const remaining = clicksRequired - sealTapCount;
      envelopeHint.textContent = `🐯 ${remaining} more ${remaining === 1 ? "tap" : "taps"} to open the letter!`;
      return;
    }

    // 10th tap: open envelope, slide out letter, fire burst!
    const rect = sealBtn.getBoundingClientRect();
    spawnTigerBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    envelope.classList.add("is-open");
    envelopeHint.textContent = "🐯 Letter opened! Tap Open Homepage below.";

    if (egg.alsoRevealCards) {
      renderRevealedBox(
        bookLockedBox,
        bookRevealedBox,
        book.revealedTitle || "T37 Colouring Book — Unlocked!",
        book.revealedDetails || [],
        "VIP-10-TAP"
      );
      renderRevealedBox(
        igLockedBox,
        igRevealedBox,
        svc.revealedTitle || "Surprise Instagram Service — Unlocked!",
        svc.revealedDetails || [],
        "VIP-10-TAP"
      );
    }
  });

  enterSiteBtn.addEventListener("click", () => {
    introGate.classList.add("is-exiting");
    document.body.classList.remove("intro-locked");
    setTimeout(() => {
      introGate.classList.add("hidden");
    }, 450);
  });

  // Homepage floating 🐯 button lets user view the VIP note anytime
  tigerBtn.addEventListener("click", () => {
    const rect = tigerBtn.getBoundingClientRect();
    spawnTigerBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    tigerSecretModal.classList.remove("hidden");
  });

  closeTigerSecretBtn.addEventListener("click", () => {
    tigerSecretModal.classList.add("hidden");
  });
  tigerSecretModal.addEventListener("click", (e) => {
    if (e.target === tigerSecretModal) tigerSecretModal.classList.add("hidden");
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
