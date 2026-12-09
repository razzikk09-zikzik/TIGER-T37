(function () {
  const cfg = window.SITE_CONFIG || {};

  // --- Example Book Preview Pages (How to Catch a Tiger & Wild Tiger Facts) ---
  const previewPages = [
    {
      badge: "Sample Page 1 • The Vandalur Story",
      title: "Who is Tiger T37 (GFD-22)?",
      body: "T37 is a 12-year-old male Bengal tiger originally tracked in the Gudalur forests of Tamil Nadu's Nilgiris before being shifted to the Wildlife Rescue and Rehabilitation Centre at Arignar Anna Zoological Park (Vandalur Zoo) in September.",
      bullets: [
        "On December 5, 2026, T37 escaped from its rescue enclosure, triggering an immediate zoo shutdown.",
        "Tigers are solitary, territorial big cats capable of moving silently through dense scrub on padded paws.",
        "Each tiger has a one-of-a-kind stripe pattern—just like a human fingerprint."
      ]
    },
    {
      badge: "Sample Page 2 • How to Catch a Tiger Safely",
      title: "Step-by-Step Humane Rescue Protocol",
      body: "Capturing a free-ranging tiger requires patience, science, and specialized wildlife teams—never panic or crowd confrontation:",
      bullets: [
        "1. Pugmark & Camera Traps: Trackers map fresh footprints and motion-triggered cameras along forest corridors.",
        "2. Thermal Drones: Aerial infrared cameras locate the tiger's body heat signature under dense canopy.",
        "3. Kumki Elephants: Trained elephants (like Bomman & Giri from Mudumalai) carry vet teams safely through thick brush.",
        "4. Tranquilization & Bait Cages: Wildlife veterinarians use calibrated tranquilizer darts or humane trap cages—keeping the tiger alive."
      ]
    },
    {
      badge: "Sample Page 3 • Tiger Superpowers",
      title: "Fascinating Facts About Bengal Tigers",
      body: "Why are tigers so hard to spot during a rescue operation? Evolution built them as stealth masters:",
      bullets: [
        "Night Vision: A tiger's eyes see roughly 6 times better than human eyes in low light.",
        "3 km Roar: A full tiger roar can echo up to 3 kilometres across forest terrain.",
        "Strong Swimmers: Unlike house cats, tigers love water and easily cross rivers and lakes.",
        "Deep Rest: Tigers sleep 16 to 20 hours a day to conserve energy between patrols."
      ]
    },
    {
      badge: "Sample Page 4 • Unlock Full T37 Book",
      title: "Get the Complete 13-Page T37 PDF (₹99)",
      body: "Want all 13 printable pages of 'T37 The Vandalur Tiger' with colouring scenes, paw-print counting, and kid-friendly tiger facts?",
      bullets: [
        "Scroll down to Block 1 and scan Razik's UPI QR code to pay ₹99.",
        "Enter your WhatsApp number & UPI Reference ID.",
        "Receive the complete 13-page PDF directly in your WhatsApp!"
      ]
    }
  ];

  let currentPage = 0;
  const pageEl = document.getElementById("reader-page-content");
  const counterEl = document.getElementById("reader-page-counter");
  const prevBtn = document.getElementById("prev-page-btn");
  const nextBtn = document.getElementById("next-page-btn");

  function renderPreviewPage() {
    const p = previewPages[currentPage];
    counterEl.textContent = `Page ${currentPage + 1} of ${previewPages.length}`;
    pageEl.innerHTML = `
      <span class="reader-page-badge">${escapeHtml(p.badge)}</span>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.body)}</p>
      <ul class="reader-bullets">
        ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ul>
    `;
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === previewPages.length - 1;
  }

  prevBtn.addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage -= 1;
      renderPreviewPage();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentPage < previewPages.length - 1) {
      currentPage += 1;
      renderPreviewPage();
    }
  });

  renderPreviewPage();

  // --- Toast Helper ---
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3000);
  }

  // --- Lightbox Modal for PDF Previews & QR Zoom ---
  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  const modalCaption = document.getElementById("lightbox-caption");
  const closeModalBtn = document.getElementById("close-lightbox-btn");

  function openLightbox(src, caption) {
    modalImg.src = src;
    modalImg.alt = caption;
    modalCaption.textContent = caption;
    modal.classList.remove("hidden");
  }

  function closeLightbox() {
    modal.classList.add("hidden");
  }

  closeModalBtn.addEventListener("click", closeLightbox);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.querySelectorAll(".preview-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.locked === "true") {
        showToast("Pay ₹99 via the QR below to unlock & receive the full PDF on WhatsApp!");
        document.getElementById("pdf-name").focus();
        return;
      }
      openLightbox(btn.dataset.preview, btn.dataset.caption || "T37 PDF Preview");
    });
  });

  document.querySelectorAll("[data-zoom-qr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const amount = btn.dataset.zoomQr;
      openLightbox(
        cfg.qrImage || "assets/upi-qr.jpg",
        `Scan to pay ₹${amount} to ${cfg.sellerName || "Razik"} (${cfg.upiId || "raziknishath@okaxis"})`
      );
    });
  });

  // --- Copy UPI ID ---
  document.querySelectorAll(".copy-upi-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const upi = cfg.upiId || "raziknishath@okaxis";
      try {
        await navigator.clipboard.writeText(upi);
        showToast(`Copied UPI ID: ${upi}`);
      } catch {
        showToast(`UPI ID: ${upi}`);
      }
    });
  });

  // --- WhatsApp URL Builder ---
  function buildWhatsAppUrl(message) {
    const cleanNumber = (cfg.sellerWhatsApp || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(message);
    return cleanNumber
      ? `https://wa.me/${cleanNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  function renderWhatsAppPrompt(container, waUrl, messageText, headline) {
    const hasSellerNumber = Boolean((cfg.sellerWhatsApp || "").replace(/\D/g, ""));
    container.classList.remove("hidden");
    container.innerHTML = `
      <strong>${escapeHtml(headline)}</strong>
      <p>Tap the button below to send your payment confirmation on WhatsApp${hasSellerNumber ? ` to ${escapeHtml(cfg.sellerName || "Razik")}` : ""}.</p>
      <a class="btn btn-whatsapp" href="${waUrl}" target="_blank" rel="noopener noreferrer">
        Open WhatsApp &amp; Send Confirmation
      </a>
      ${!hasSellerNumber ? `<small style="color:#a6b0c3;">Owner tip: Add your WhatsApp number in <code>config.js</code> (<code>sellerWhatsApp</code>) so buyers go directly to your chat.</small>` : ""}
    `;
  }

  // --- Block 1: T37 PDF (₹99) ---
  const pdfForm = document.getElementById("pdf-order-form");
  const pdfResult = document.getElementById("pdf-wa-result");

  pdfForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("pdf-name").value.trim();
    const buyerWa = document.getElementById("pdf-wa").value.trim();
    const utr = document.getElementById("pdf-utr").value.trim();

    if (!name || !buyerWa || utr.length < 4) {
      showToast("Please enter your name, WhatsApp number, and UPI Ref ID.");
      return;
    }

    const msg = [
      `Hi ${cfg.sellerName || "Razik"}, I have paid ₹99 to unlock the T37 Vandalur Tiger PDF Book!`,
      `Name: ${name}`,
      `My WhatsApp: ${buyerWa}`,
      `UPI ID Paid To: ${cfg.upiId || "raziknishath@okaxis"}`,
      `UPI Ref / UTR: ${utr}`,
      `Please share the full T37 Colouring Book PDF here on WhatsApp.`
    ].join("\n");

    const waUrl = buildWhatsAppUrl(msg);
    renderWhatsAppPrompt(
      pdfResult,
      waUrl,
      msg,
      "Payment Submitted! Share on WhatsApp to Receive Your ₹99 PDF"
    );
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  // --- Block 2: Instagram General Service (₹5,000) ---
  const igForm = document.getElementById("ig-order-form");
  const igLockedBox = document.getElementById("ig-locked-box");
  const igRevealedBox = document.getElementById("ig-revealed-box");
  const igResult = document.getElementById("ig-wa-result");

  function revealIgService(utr) {
    const b2 = cfg.block2 || {};
    const details = b2.revealedDetails || [
      "Full Instagram Profile Audit, Bio & Highlights Optimization",
      "Content Strategy, Reels Hook Script & Hashtag Blueprint",
      "Direct 1-on-1 Execution & Campaign Support via WhatsApp"
    ];
    igLockedBox.classList.add("hidden");
    igRevealedBox.classList.remove("hidden");
    igRevealedBox.innerHTML = `
      <h4>🔓 ${escapeHtml(b2.revealedTitle || "Instagram General Service — Unlocked!")}</h4>
      <ul>
        ${details.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
      ${utr ? `<p style="margin-top:8px;font-size:0.8rem;color:#b9f6ca;">Unlocked with UPI Ref: <strong>${escapeHtml(utr)}</strong></p>` : ""}
    `;
  }

  // Restore revealed state if already unlocked in this browser
  const savedIgUtr = localStorage.getItem("ig_service_utr");
  if (savedIgUtr) {
    revealIgService(savedIgUtr);
  }

  igForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ig-name").value.trim();
    const handle = document.getElementById("ig-handle").value.trim();
    const buyerWa = document.getElementById("ig-wa").value.trim();
    const utr = document.getElementById("ig-utr").value.trim();

    if (!name || !handle || !buyerWa || utr.length < 4) {
      showToast("Please fill in your name, Instagram @handle, WhatsApp number, and ₹5,000 UPI Ref.");
      return;
    }

    localStorage.setItem("ig_service_utr", utr);
    revealIgService(utr);

    const msg = [
      `Hi ${cfg.sellerName || "Razik"}, I have paid ₹5,000 for the Instagram General Service!`,
      `Name: ${name}`,
      `Instagram Handle: ${handle}`,
      `My WhatsApp: ${buyerWa}`,
      `UPI ID Paid To: ${cfg.upiId || "raziknishath@okaxis"}`,
      `UPI Ref / UTR: ${utr}`,
      `Please verify and start my Instagram service.`
    ].join("\n");

    const waUrl = buildWhatsAppUrl(msg);
    renderWhatsAppPrompt(
      igResult,
      waUrl,
      msg,
      "Service Revealed! Confirm ₹5,000 Payment on WhatsApp"
    );
    showToast("Instagram Service revealed! Opening WhatsApp confirmation...");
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
