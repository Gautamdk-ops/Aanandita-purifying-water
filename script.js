/* ============================================================
   AANANDITA — Shared JavaScript
   Edit the CONFIG object below to update prices, phone number,
   plan details, and service area across the entire site.
   ============================================================ */

// ── CONFIG — Single source of truth for business details ─────
const CONFIG = {
  businessName: "Aanandita",
  tagline: "Pure Water, Every Morning",
  whatsappNumber: "918294633395",       // no + prefix for wa.me links
  phoneDisplay: "+91 82946 33395",      // human-readable display
  phoneLink: "tel:+918294633395",
  callOnlyPhoneDisplay: "+91 81026 29523", // calls only (no WhatsApp)
  callOnlyPhoneLink: "tel:+918102629523",
  pricePerJar: 50,                      // ₹ per 20L jar
  currency: "₹",
  jarSize: "20L",
  serviceArea: "Entire Buxar",
  deliveryTime: "7:00 AM – 8:00 AM",
  workingHours: "Mon–Sun, 6:00 AM – 9:00 PM",

  /* ── Subscription Plans ──────────────────────────────────── */
  plans: {
    single: {
      name: "Single Order",
      duration: "One-time",
      jarsPerDay: 1,
      totalJars: 1,
      price: 50,
      pricePerJar: 50,
      savings: null,
      badge: null,
      benefits: [
        "No commitment",
        "Same-day delivery (if ordered before 6 PM)",
        "Sealed & hygienic jar",
      ],
    },
    weekly: {
      name: "Weekly",
      duration: "7 days",
      jarsPerDay: 1,
      totalJars: 7,
      price: 330,
      pricePerJar: 47,
      savings: "6%",
      badge: null,
      benefits: [
        "1 jar every morning for 7 days",
        "Save ₹20 vs single orders",
        "No long-term commitment",
        "Pause anytime",
      ],
    },
    monthly: {
      name: "Monthly",
      duration: "30 days",
      jarsPerDay: 1,
      totalJars: 30,
      price: 1350,
      pricePerJar: 45,
      savings: "10%",
      badge: "Most Popular",
      benefits: [
        "1 jar every morning for 30 days",
        "Save ₹150 vs single orders",
        "Free jar replacement",
        "Pause or skip days",
        "Priority delivery",
      ],
    },
    yearly: {
      name: "Yearly",
      duration: "365 days",
      jarsPerDay: 1,
      totalJars: 365,
      price: 14600,
      pricePerJar: 40,
      savings: "20%",
      badge: "Best Value",
      benefits: [
        "1 jar every morning for 365 days",
        "Save ₹3,650 vs single orders",
        "Free jar replacement",
        "Pause or skip anytime",
        "Priority morning delivery",
        "Dedicated support",
      ],
    },
  },

  /* ── Bulk Bottle Order Settings (edit prices/case sizes) ── */
  bulkOrder: {
    minPacks: 2, // Minimum total cases required per bulk order
    sizes: {
      "2000ml": {
        label: "2000 ml",
        subtitle: "2 Litre Bottle",
        volumeL: 2,
        bottlesPerPack: 6,
        pricePerPack: null, // Set a number (e.g. 160) to display live ₹ pricing
        badge: null,
        idealFor: "Family gatherings, dining tables & catering",
      },
      "1000ml": {
        label: "1000 ml",
        subtitle: "1 Litre Bottle",
        volumeL: 1,
        bottlesPerPack: 12,
        pricePerPack: null, // Set a number (e.g. 180) to display live ₹ pricing
        badge: null,
        idealFor: "Offices, hotels, conferences & travel",
      },
      "500ml": {
        label: "500 ml",
        subtitle: "Half Litre Bottle",
        volumeL: 0.5,
        bottlesPerPack: 24,
        pricePerPack: null, // Set a number (e.g. 170) to display live ₹ pricing
        badge: "Most Popular",
        idealFor: "Weddings, parties, seminars & retail shops",
      },
      "250ml": {
        label: "250 ml",
        subtitle: "Compact Bottle",
        volumeL: 0.25,
        bottlesPerPack: 24,
        pricePerPack: null, // Set a number (e.g. 140) to display live ₹ pricing
        badge: "Event Pick",
        idealFor: "Meetings, receptions, functions & guests",
      },
    },
  },

  /* ── Service areas (placeholder — edit as needed) ────────── */
  areas: [
    "Buxar City",
    "Naya Bazar",
    "Purani Bazar",
    "Rajpur",
    "Ramna",
    "Simri",
    "Chausa",
    "Itarhi",
    "Dumraon Road",
    "Station Road",
    "Gangi Ghat Area",
    "Civil Lines",
  ],
};

/* ============================================================
   UTILITY — Build WhatsApp link
   ============================================================ */
function waLink(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ============================================================
   MOBILE MENU (hamburger toggle)
   ============================================================ */
function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const overlay = document.getElementById("menu-overlay");
  if (!btn || !menu) return;

  function toggle() {
    const isOpen = !menu.classList.contains("hidden");
    if (isOpen) {
      menu.classList.add("hidden");
      overlay?.classList.add("hidden");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    } else {
      menu.classList.remove("hidden");
      overlay?.classList.remove("hidden");
      btn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
  }

  btn.addEventListener("click", toggle);
  overlay?.addEventListener("click", toggle);

  // Close on link click
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
      overlay?.classList.add("hidden");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    })
  );
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initAccordions() {
  document.querySelectorAll("[data-accordion-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector("[data-accordion-icon]");
      const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";

      // Close all siblings in same group
      const group = btn.closest("[data-accordion-group]");
      if (group) {
        group.querySelectorAll("[data-accordion-btn]").forEach((otherBtn) => {
          const otherContent = otherBtn.nextElementSibling;
          const otherIcon = otherBtn.querySelector("[data-accordion-icon]");
          otherContent.style.maxHeight = "0px";
          otherIcon?.classList.remove("rotate-180");
          otherBtn.setAttribute("aria-expanded", "false");
        });
      }

      if (!isOpen) {
        content.style.maxHeight = content.scrollHeight + "px";
        icon?.classList.add("rotate-180");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ============================================================
   SCROLL REVEAL ANIMATIONS
   ============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* ============================================================
   FLOATING WHATSAPP BUTTON
   ============================================================ */
function initFloatingWA() {
  const fab = document.getElementById("wa-fab");
  if (!fab) return;
  fab.href = waLink("Hi! I'm interested in Aanandita's water delivery service. Please share details.");
}

/* ============================================================
   NAVBAR — active page highlight & scroll shadow
   ============================================================ */
function initNavbar() {
  const nav = document.getElementById("main-nav");
  if (!nav) return;

  // Shadow on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      nav.classList.add("shadow-lg");
    } else {
      nav.classList.remove("shadow-lg");
    }
  });
}

/* ============================================================
   SUBSCRIPTION FORM → WhatsApp
   ============================================================ */
function initSubscriptionForm() {
  const form = document.getElementById("subscription-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#sub-name")?.value.trim();
    const phone = form.querySelector("#sub-phone")?.value.trim();
    const address = form.querySelector("#sub-address")?.value.trim();
    const landmark = form.querySelector("#sub-landmark")?.value.trim();
    const plan = form.querySelector("#sub-plan")?.value;
    const jars = form.querySelector("#sub-jars")?.value;
    const startDate = form.querySelector("#sub-date")?.value;
    const notes = form.querySelector("#sub-notes")?.value.trim();

    // Validation
    const errors = [];
    if (!name) errors.push("Name is required.");
    if (!phone || !/^[6-9]\d{9}$/.test(phone))
      errors.push("Valid 10-digit phone number is required.");
    if (!address) errors.push("Address is required.");
    if (!plan) errors.push("Please select a plan.");
    if (!jars || jars < 1) errors.push("Jars per day must be at least 1.");
    if (!startDate) errors.push("Start date is required.");

    const errBox = document.getElementById("sub-errors");
    if (errors.length) {
      errBox.innerHTML = errors.map((e) => `<p>⚠ ${e}</p>`).join("");
      errBox.classList.remove("hidden");
      errBox.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    errBox.classList.add("hidden");

    const msg =
      `Hello! I want to subscribe to Aanandita water delivery.\n\n` +
      `👤 Name: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `📍 Address: ${address}\n` +
      (landmark ? `🏠 Landmark: ${landmark}\n` : "") +
      `📋 Plan: ${plan}\n` +
      `🧴 Jars per day: ${jars}\n` +
      `📅 Start date: ${startDate}\n` +
      (notes ? `📝 Notes: ${notes}\n` : "") +
      `\nPlease confirm my subscription. Thank you!`;

    window.open(waLink(msg), "_blank");
  });
}

/* ============================================================
   CONTACT / HELP FORM → WhatsApp
   ============================================================ */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#ct-name")?.value.trim();
    const phone = form.querySelector("#ct-phone")?.value.trim();
    const issue = form.querySelector("#ct-issue")?.value;
    const message = form.querySelector("#ct-message")?.value.trim();

    const errors = [];
    if (!name) errors.push("Name is required.");
    if (!phone || !/^[6-9]\d{9}$/.test(phone))
      errors.push("Valid 10-digit phone number is required.");
    if (!issue) errors.push("Please select an issue type.");
    if (!message) errors.push("Message is required.");

    const errBox = document.getElementById("ct-errors");
    if (errors.length) {
      errBox.innerHTML = errors.map((e) => `<p>⚠ ${e}</p>`).join("");
      errBox.classList.remove("hidden");
      errBox.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    errBox.classList.add("hidden");

    const msg =
      `Hello! I need help with my Aanandita water delivery.\n\n` +
      `👤 Name: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `📌 Issue: ${issue}\n` +
      `💬 Message: ${message}\n` +
      `\nPlease assist me. Thank you!`;

    window.open(waLink(msg), "_blank");
  });
}

/* ============================================================
   QUICK ORDER BUTTON (navbar + hero)
   ============================================================ */
function initOrderButtons() {
  document.querySelectorAll("[data-wa-order]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg =
        `Hi! I'd like to order a ${CONFIG.jarSize} filtered water jar from Aanandita.\n` +
        `Please confirm availability and delivery time.`;
      window.open(waLink(msg), "_blank");
    });
  });
}

/* ============================================================
   SUBSCRIBE BUTTONS on plan cards
   ============================================================ */
function initPlanButtons() {
  document.querySelectorAll("[data-wa-plan]").forEach((btn) => {
    const planKey = btn.getAttribute("data-wa-plan");
    const plan = CONFIG.plans[planKey];
    if (!plan) return;

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg =
        `Hi! I'm interested in the *${plan.name}* plan for Aanandita water delivery.\n\n` +
        `📋 Plan: ${plan.name} (${plan.duration})\n` +
        `💰 Price: ${CONFIG.currency}${plan.price}\n` +
        `🧴 Jars per day: ${plan.jarsPerDay}\n\n` +
        `Please share more details and confirm my subscription.`;
      window.open(waLink(msg), "_blank");
    });
  });
}

/* ============================================================
   BULK BOTTLE ORDER BUILDER & FORM → WhatsApp
   ============================================================ */
function initBulkOrderPage() {
  const form = document.getElementById("bulk-order-form");
  const sizeInputs = document.querySelectorAll("[data-bulk-qty]");
  if (!form || !sizeInputs.length) return;

  const { minPacks, sizes } = CONFIG.bulkOrder;
  const summaryList = document.getElementById("bulk-summary-list");
  const summaryEmpty = document.getElementById("bulk-summary-empty");
  const totalPacksEl = document.getElementById("bulk-total-packs");
  const totalBottlesEl = document.getElementById("bulk-total-bottles");
  const totalLitresEl = document.getElementById("bulk-total-litres");
  const totalPriceRow = document.getElementById("bulk-total-price-row");
  const totalPriceEl = document.getElementById("bulk-total-price");
  const minBadge = document.getElementById("bulk-min-status");
  const minBar = document.getElementById("bulk-min-bar");
  const clearBtn = document.getElementById("bulk-clear-btn");
  const dateInput = form.querySelector("#bulk-date");

  // Default delivery date to today (and prevent past dates)
  if (dateInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const today = `${yyyy}-${mm}-${dd}`;
    dateInput.min = today;
    if (!dateInput.value) dateInput.value = today;
  }

  function getQty(input) {
    const val = parseInt(input.value, 10);
    return Number.isFinite(val) && val > 0 ? val : 0;
  }

  function formatLitres(val) {
    return Number.isInteger(val) ? val.toLocaleString("en-IN") : val.toFixed(1);
  }

  function updateSummary() {
    let totalPacks = 0;
    let totalBottles = 0;
    let totalLitres = 0;
    let totalPrice = 0;
    let hasAllPrices = true;
    const selectedItems = [];

    sizeInputs.forEach((input) => {
      const key = input.getAttribute("data-bulk-qty");
      const spec = sizes[key];
      if (!spec) return;

      const packs = getQty(input);
      const bottles = packs * spec.bottlesPerPack;
      const litres = bottles * spec.volumeL;

      const card = document.querySelector(`[data-bulk-card="${key}"]`);
      const cardMeta = document.querySelector(`[data-bulk-meta="${key}"]`);

      if (card) {
        if (packs > 0) {
          card.classList.add("border-brand-400", "ring-1", "ring-brand-200", "shadow-lg", "shadow-brand-100");
          card.classList.remove("border-gray-200");
        } else {
          card.classList.remove("border-brand-400", "ring-1", "ring-brand-200", "shadow-lg", "shadow-brand-100");
          card.classList.add("border-gray-200");
        }
      }

      if (cardMeta) {
        if (packs > 0) {
          const priceSuffix =
            spec.pricePerPack != null
              ? ` · ${CONFIG.currency}${(packs * spec.pricePerPack).toLocaleString("en-IN")}`
              : "";
          cardMeta.textContent = `${packs} ${packs === 1 ? "case" : "cases"} = ${bottles.toLocaleString("en-IN")} bottles (${formatLitres(litres)} L)${priceSuffix}`;
          cardMeta.classList.remove("text-gray-400");
          cardMeta.classList.add("text-brand-600", "font-semibold");
        } else {
          cardMeta.textContent = `1 case = ${spec.bottlesPerPack} bottles (${formatLitres(spec.bottlesPerPack * spec.volumeL)} L)`;
          cardMeta.classList.add("text-gray-400");
          cardMeta.classList.remove("text-brand-600", "font-semibold");
        }
      }

      if (packs > 0) {
        totalPacks += packs;
        totalBottles += bottles;
        totalLitres += litres;
        if (spec.pricePerPack != null) {
          totalPrice += packs * spec.pricePerPack;
        } else {
          hasAllPrices = false;
        }
        selectedItems.push({ key, spec, packs, bottles, litres });
      }
    });

    if (totalPacksEl) totalPacksEl.textContent = totalPacks.toLocaleString("en-IN");
    if (totalBottlesEl) totalBottlesEl.textContent = totalBottles.toLocaleString("en-IN");
    if (totalLitresEl) totalLitresEl.textContent = `${formatLitres(totalLitres)} L`;

    if (totalPriceRow && totalPriceEl) {
      if (selectedItems.length > 0 && hasAllPrices) {
        totalPriceEl.textContent = `${CONFIG.currency}${totalPrice.toLocaleString("en-IN")}`;
        totalPriceRow.classList.remove("hidden");
      } else {
        totalPriceRow.classList.add("hidden");
      }
    }

    if (summaryList && summaryEmpty) {
      if (selectedItems.length === 0) {
        summaryList.innerHTML = "";
        summaryEmpty.classList.remove("hidden");
      } else {
        summaryEmpty.classList.add("hidden");
        summaryList.innerHTML = selectedItems
          .map(
            ({ spec, packs, bottles, litres }) => `
            <div class="flex items-center justify-between py-2 border-b border-brand-100/70 last:border-b-0 text-sm">
              <div>
                <span class="font-semibold text-gray-900">${spec.label}</span>
                <span class="text-gray-500"> · ${bottles.toLocaleString("en-IN")} bottles (${formatLitres(litres)} L)</span>
              </div>
              <span class="font-bold text-brand-700 whitespace-nowrap">${packs} ${packs === 1 ? "case" : "cases"}</span>
            </div>`
          )
          .join("");
      }
    }

    if (minBar) {
      const pct = Math.min(100, Math.round((totalPacks / minPacks) * 100));
      minBar.style.width = `${pct}%`;
      if (totalPacks >= minPacks) {
        minBar.classList.remove("bg-amber-400");
        minBar.classList.add("bg-green-500");
      } else {
        minBar.classList.add("bg-amber-400");
        minBar.classList.remove("bg-green-500");
      }
    }

    if (minBadge) {
      if (totalPacks >= minPacks) {
        minBadge.textContent = `Minimum met (${totalPacks} cases selected)`;
        minBadge.className = "text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full";
      } else {
        const remaining = minPacks - totalPacks;
        minBadge.textContent = `Add ${remaining} more ${remaining === 1 ? "case" : "cases"} (min. ${minPacks})`;
        minBadge.className = "text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full";
      }
    }

    if (clearBtn) {
      clearBtn.classList.toggle("hidden", totalPacks === 0);
    }

    return { selectedItems, totalPacks, totalBottles, totalLitres, totalPrice, hasAllPrices };
  }

  // Stepper buttons
  document.querySelectorAll("[data-bulk-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-target");
      const delta = parseInt(btn.getAttribute("data-bulk-step"), 10);
      const input = document.querySelector(`[data-bulk-qty="${key}"]`);
      if (!input) return;
      const next = Math.max(0, getQty(input) + delta);
      input.value = next;
      updateSummary();
    });
  });

  // Manual quantity input
  sizeInputs.forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value !== "" && getQty(input) < 0) input.value = 0;
      updateSummary();
    });
    input.addEventListener("blur", () => {
      input.value = getQty(input);
      updateSummary();
    });
  });

  // Clear all button
  clearBtn?.addEventListener("click", () => {
    sizeInputs.forEach((input) => {
      input.value = 0;
    });
    updateSummary();
  });

  // Render initial state
  updateSummary();

  // Form submit → WhatsApp
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const { selectedItems, totalPacks, totalBottles, totalLitres, totalPrice, hasAllPrices } = updateSummary();
    const name = form.querySelector("#bulk-name")?.value.trim();
    const phone = form.querySelector("#bulk-phone")?.value.trim();
    const occasion = form.querySelector("#bulk-occasion")?.value;
    const deliveryDate = form.querySelector("#bulk-date")?.value;
    const address = form.querySelector("#bulk-address")?.value.trim();
    const landmark = form.querySelector("#bulk-landmark")?.value.trim();
    const notes = form.querySelector("#bulk-notes")?.value.trim();

    const errors = [];
    if (totalPacks < minPacks)
      errors.push(`Bulk orders require a minimum of ${minPacks} cases (currently ${totalPacks}).`);
    if (!name) errors.push("Name or organization is required.");
    if (!phone || !/^[6-9]\d{9}$/.test(phone))
      errors.push("Valid 10-digit phone number is required.");
    if (!occasion) errors.push("Please select an order type / occasion.");
    if (!deliveryDate) errors.push("Delivery date is required.");
    if (!address) errors.push("Delivery address is required.");

    const errBox = document.getElementById("bulk-errors");
    if (errors.length) {
      errBox.innerHTML = errors.map((err) => `<p>⚠ ${err}</p>`).join("");
      errBox.classList.remove("hidden");
      errBox.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    errBox.classList.add("hidden");

    const itemLines = selectedItems
      .map(
        ({ spec, packs, bottles, litres }) =>
          `• ${spec.label}: ${packs} ${packs === 1 ? "case" : "cases"} (${bottles.toLocaleString("en-IN")} bottles / ${formatLitres(litres)} L)`
      )
      .join("\n");

    const priceLine = hasAllPrices
      ? `💰 Est. Total: ${CONFIG.currency}${totalPrice.toLocaleString("en-IN")}\n`
      : `💰 Pricing: Please share bulk quote\n`;

    const msg =
      `Hello! I'd like to place a *BULK WATER BOTTLE ORDER* with Aanandita.\n\n` +
      `📦 *Order Breakdown:*\n${itemLines}\n` +
      `📊 Total: ${totalPacks} cases · ${totalBottles.toLocaleString("en-IN")} bottles · ${formatLitres(totalLitres)} L\n` +
      priceLine +
      `\n👤 Name / Org: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `🎉 Occasion / Type: ${occasion}\n` +
      `📅 Delivery Date: ${deliveryDate}\n` +
      `📍 Address: ${address}\n` +
      (landmark ? `🏠 Landmark: ${landmark}\n` : "") +
      (notes ? `📝 Notes: ${notes}\n` : "") +
      `\nPlease confirm availability and final pricing. Thank you!`;

    window.open(waLink(msg), "_blank");
  });
}

/* ============================================================
   COUNTER ANIMATION for stats
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-counter"), 10);
          const suffix = el.getAttribute("data-suffix") || "";
          let current = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current.toLocaleString("en-IN") + suffix;
          }, 25);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ============================================================
   INITIALIZE EVERYTHING on DOM ready
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initAccordions();
  initScrollReveal();
  initSmoothScroll();
  initFloatingWA();
  initNavbar();
  initOrderButtons();
  initPlanButtons();
  initSubscriptionForm();
  initContactForm();
  initBulkOrderPage();
  initCounters();
});
