const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const BOOKING_EMAIL = "phiniesempire@gmail.com";
const CONTACT_PHONE = "+233 546862331";
const WHATSAPP_NUMBER = "233546862331"; // digits only (no +, no spaces)
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    toast.addEventListener("transitionend", () => toast.remove(), { once: true });
  }, 2200);
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 32) siteHeader?.classList.add("scrolled");
  else siteHeader?.classList.remove("scrolled");
});

menuToggle?.addEventListener("click", () => {
  mainNav?.classList.toggle("open");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav?.classList.remove("open");
  });
});

// Fade-up and reveal effects
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal, .fade-up").forEach((el) => observer.observe(el));

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Limited slots urgency (simple dynamic copy)
const limitedSlotsEl = document.getElementById("limitedSlots");
if (limitedSlotsEl) {
  const now = new Date();
  const slotsLeft = Math.max(3, 12 - (now.getDate() % 9));
  limitedSlotsEl.textContent = `Limited slots available - ${slotsLeft} left this week`;
}

function scrollToBooking() {
  const booking = document.getElementById("booking");
  booking?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function formatBookingDetails() {
  const form = document.getElementById("bookingForm");
  if (!form) return "";

  const get = (name) => form.elements[name]?.value?.trim() || "";
  const fullName = get("fullName");
  const phone = get("phone");
  const email = get("email");
  const service = get("service");
  const dateTime = get("dateTime");
  const location = get("location");
  const notes = get("notes");

  const lines = [
    "PHINIES BEAUTY AND HAIR - Booking Request",
    `Full Name: ${fullName}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Service: ${service}`,
    `Preferred Date & Time: ${dateTime}`,
    `Location: ${location}`,
    `Additional Notes: ${notes || "(none)"}`,
  ];

  return lines.join("\n");
}

// Service card -> prefill booking form
document.querySelectorAll(".book-service").forEach((btn) => {
  btn.addEventListener("click", () => {
    const service = btn.getAttribute("data-service") || "";
    const serviceSelect = document.getElementById("serviceSelect");
    if (!serviceSelect || !service) return;

    serviceSelect.value = service;
    serviceSelect.dispatchEvent(new Event("change", { bubbles: true }));

    // Quick consult pricing via WhatsApp (user requested pricing from WhatsApp)
    const message = [
      "Hi PHINIES,",
      "",
      `I'd like a consultation for: ${service}`,
      "Please confirm pricing and availability.",
    ].join("\n");
    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    scrollToBooking();
  });
});

// Copy booking details
const copyBookingBtn = document.getElementById("copyBookingBtn");
copyBookingBtn?.addEventListener("click", async () => {
  try {
    const details = formatBookingDetails();
    if (!details) return;
    await navigator.clipboard.writeText(details);
    showToast("Booking details copied");
  } catch {
    showToast("Copy failed. You can still submit the form.");
  }
});

// Booking form submission -> mailto
const bookingForm = document.getElementById("bookingForm");
bookingForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  // Use native validation UI where possible
  if (typeof bookingForm.reportValidity === "function" && !bookingForm.reportValidity()) return;

  const fd = new FormData(bookingForm);
  const fullName = String(fd.get("fullName") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  const email = String(fd.get("email") || "").trim();
  const service = String(fd.get("service") || "").trim();
  const dateTime = String(fd.get("dateTime") || "").trim();
  const location = String(fd.get("location") || "").trim();
  const notes = String(fd.get("notes") || "").trim();

  const message = [
    "Hi PHINIES,",
    "",
    "I'd like to book the following luxury beauty & hair appointment:",
    `Full Name: ${fullName}`,
    `Phone Number: ${phone}`,
    `Email: ${email}`,
    `Service: ${service || "Service"}`,
    `Preferred Date & Time: ${dateTime}`,
    `Location: ${location}`,
    `Additional Notes: ${notes || "(none)"}`,
    "",
    "Please confirm availability and pricing on WhatsApp.",
  ].join("\n");

  const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

// Product ordering -> WhatsApp
document.querySelectorAll(".order-product").forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = btn.getAttribute("data-product") || "Product";

    const message = [
      "Hi PHINIES,",
      "",
      `I'd like to order: ${product}`,
      "Please confirm price, availability, and pickup/delivery options.",
      "",
      "Name:",
      "Phone Number:",
      "Delivery Location (if applicable):",
      "Notes:",
    ].join("\n");

    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

// Animated counters
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      counterObserver.unobserve(card);

      const values = card.querySelectorAll(".counter-value");
      values.forEach((el) => {
        const target = Number(el.getAttribute("data-target") || "0");
        const suffix = el.getAttribute("data-suffix") || "";
        const decimals = Number(el.getAttribute("data-decimals") || "0");
        const duration = 1100;

        const start = performance.now();
        const animate = (t) => {
          const elapsed = t - start;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          const value = target * eased;

          const formatted =
            decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
          el.textContent = `${formatted}${suffix}`;

          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      });
    });
  },
  { threshold: 0.25 }
);

document.querySelectorAll(".counter-card").forEach((card) => counterObserver.observe(card));
