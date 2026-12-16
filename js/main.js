/**
 * NEW AGE MACHINERY — MAIN JAVASCRIPT (js/main.js)
 * Powers shared navigation, company config binding, hero carousel,
 * homepage categories/featured machines, image fallbacks, and contact form validation.
 */

let CACHED_PRODUCTS = null;

/**
 * Fetches product catalogue from data/products.json with automatic fallback
 * for local file:// viewing.
 */
async function loadMachineryProducts() {
  if (CACHED_PRODUCTS && Array.isArray(CACHED_PRODUCTS)) {
    return CACHED_PRODUCTS;
  }
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      CACHED_PRODUCTS = data;
      return data;
    }
  } catch (err) {
    // Fallback to embedded catalogue if opened via file:// protocol
    if (typeof PRODUCTS_FALLBACK !== "undefined" && Array.isArray(PRODUCTS_FALLBACK)) {
      CACHED_PRODUCTS = PRODUCTS_FALLBACK;
      return PRODUCTS_FALLBACK;
    }
  }
  return typeof PRODUCTS_FALLBACK !== "undefined" ? PRODUCTS_FALLBACK : [];
}

/**
 * Replaces unavailable or broken machine images with a clean industrial placeholder
 */
function handleMachineImageError(imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied === "true") return;
  imgEl.dataset.fallbackApplied = "true";
  const parent = imgEl.parentElement;
  const machineTitle = imgEl.getAttribute("alt") || "Industrial Machine";
  if (parent) {
    parent.innerHTML = `
      <div class="machine-img-fallback" role="img" aria-label="${escapeHtml(machineTitle)} - Machine Image Coming Soon">
        <svg class="w-10 h-10 mb-2 text-[#0C8CE3]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span class="text-xs font-semibold uppercase tracking-wider text-[#555655]">Machine Image Coming Soon</span>
        <span class="text-[11px] text-slate-500 mt-1 line-clamp-1">${escapeHtml(machineTitle)}</span>
      </div>
    `;
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Renders a standard B2B Product Card used on Homepage and Products Page
 */
function createProductCardHtml(product) {
  const modelsText =
    Array.isArray(product.models) && product.models.length > 0
      ? product.models.slice(0, 3).join(", ") + (product.models.length > 3 ? ` +${product.models.length - 3}` : "")
      : "";

  const detailUrl = `product-details.html?id=${encodeURIComponent(product.id)}`;
  const quoteUrl = `contact.html?product=${encodeURIComponent(product.name)}`;

  return `
    <article class="industrial-card flex flex-col justify-between overflow-hidden bg-white h-full">
      <div>
        <a href="${detailUrl}" class="machine-img-box block focus:outline-none" aria-label="View details for ${escapeHtml(product.name)}">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.name)}"
            loading="lazy"
            referrerPolicy="no-referrer"
            onerror="handleMachineImageError(this)"
          />
        </a>
        <div class="p-5">
          <div class="flex items-center gap-1.5 text-xs text-[#555655] mb-1.5">
            <span class="font-medium text-[#0C8CE3]">${escapeHtml(product.category)}</span>
            ${modelsText ? `<span aria-hidden="true">·</span><span class="truncate" title="Models: ${escapeHtml(product.models.join(', '))}">${escapeHtml(modelsText)}</span>` : ""}
          </div>
          <h3 class="text-base font-semibold text-[#1F2328] leading-snug mb-2">
            <a href="${detailUrl}" class="hover:text-[#0C8CE3] transition-colors">
              ${escapeHtml(product.name)}
            </a>
          </h3>
          <p class="text-sm text-[#555655] line-clamp-2 leading-relaxed">
            ${escapeHtml(product.shortDescription)}
          </p>
        </div>
      </div>
      <div class="px-5 pb-5 pt-2 flex items-center gap-2.5 border-t border-slate-100">
        <a
          href="${detailUrl}"
          class="flex-1 inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium text-[#1F2328] bg-[#F7F8FA] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
        >
          View Details
        </a>
        <a
          href="${quoteUrl}"
          class="flex-1 inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium text-white bg-[#0C8CE3] hover:bg-[#0972BA] rounded-lg transition-colors whitespace-nowrap"
        >
          Get Quote
        </a>
      </div>
    </article>
  `;
}

/**
 * Binds central COMPANY configuration values into DOM placeholders across all pages
 */
function bindCompanyConfig() {
  if (typeof COMPANY === "undefined") return;

  // Text bindings
  document.querySelectorAll("[data-company-phone]").forEach((el) => {
    el.textContent = COMPANY.phone || "[PHONE NUMBER]";
  });
  document.querySelectorAll("[data-company-whatsapp]").forEach((el) => {
    el.textContent = COMPANY.whatsapp || "[WHATSAPP NUMBER]";
  });
  document.querySelectorAll("[data-company-email]").forEach((el) => {
    el.textContent = COMPANY.email || "[EMAIL ADDRESS]";
  });
  document.querySelectorAll("[data-company-linkedin-text]").forEach((el) => {
    el.textContent = COMPANY.linkedin || "[LINKEDIN URL]";
  });
  document.querySelectorAll("[data-company-instagram-text]").forEach((el) => {
    el.textContent = COMPANY.instagram || "[INSTAGRAM URL]";
  });
  document.querySelectorAll("[data-company-facebook-text]").forEach((el) => {
    el.textContent = COMPANY.facebook || "[FACEBOOK URL]";
  });
  document.querySelectorAll("[data-company-description]").forEach((el) => {
    el.textContent = COMPANY.shortDescription || "[COMPANY DESCRIPTION]";
  });
  document.querySelectorAll("[data-company-address]").forEach((el) => {
    el.textContent = COMPANY.address || "[OFFICE ADDRESS]";
  });

  // Href bindings
  document.querySelectorAll("[data-map-link]").forEach((el) => {
    const url = typeof getMapUrl === "function" ? getMapUrl() : (COMPANY.mapUrl || "https://maps.app.goo.gl/UD8madzcpfNTN19G8");
    el.setAttribute("href", url);
  });
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    const customMsg = el.getAttribute("data-whatsapp-msg") || "";
    el.setAttribute("href", getWhatsAppUrl(customMsg));
  });
  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.setAttribute("href", getPhoneUrl());
  });
  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.setAttribute("href", getEmailUrl("Machinery Enquiry - New Age Machinery"));
  });
  document.querySelectorAll("[data-linkedin-link]").forEach((el) => {
    const url = getLinkedInUrl();
    el.setAttribute("href", url);
    if (url === "#linkedin-placeholder") {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "contact.html";
      });
    }
  });
  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    const url = typeof getInstagramUrl === "function" ? getInstagramUrl() : "#instagram-placeholder";
    el.setAttribute("href", url);
    if (url === "#instagram-placeholder") {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "contact.html";
      });
    }
  });
  document.querySelectorAll("[data-facebook-link]").forEach((el) => {
    const url = typeof getFacebookUrl === "function" ? getFacebookUrl() : "#facebook-placeholder";
    el.setAttribute("href", url);
    if (url === "#facebook-placeholder") {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "contact.html";
      });
    }
  });
}

/**
 * Sticky Header & Mobile Navigation Menu
 */
function initHeaderAndMobileNav() {
  const header = document.getElementById("site-header");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  if (header) {
    const onScroll = () => {
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (mobileBtn && mobileMenu) {
    const toggleMenu = (forceClose = false) => {
      const isExpanded = mobileBtn.getAttribute("aria-expanded") === "true";
      const nextState = forceClose ? false : !isExpanded;
      mobileBtn.setAttribute("aria-expanded", String(nextState));
      if (nextState) {
        mobileMenu.classList.remove("hidden");
        if (menuIconOpen) menuIconOpen.classList.add("hidden");
        if (menuIconClose) menuIconClose.classList.remove("hidden");
      } else {
        mobileMenu.classList.add("hidden");
        if (menuIconOpen) menuIconOpen.classList.remove("hidden");
        if (menuIconClose) menuIconClose.classList.add("hidden");
      }
    };

    mobileBtn.addEventListener("click", () => toggleMenu(false));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleMenu(true);
    });
  }
}

/**
 * Homepage Hero Carousel (Autoplay, Pause on Hover, Dots, Prev/Next, Keyboard & Touch Swipe)
 */
function initHeroCarousel() {
  const carousel = document.getElementById("hero-carousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");

  if (slides.length === 0) return;

  let currentIndex = 0;
  let timer = null;
  const intervalMs = 2000;

  const showSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isActive = i === currentIndex;
      slide.classList.toggle("active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });
    dots.forEach((dot, i) => {
      const isActive = i === currentIndex;
      dot.setAttribute("aria-current", isActive ? "true" : "false");
      if (isActive) {
        dot.classList.add("bg-[#0C8CE3]", "w-8");
        dot.classList.remove("bg-white/50", "w-2.5");
      } else {
        dot.classList.remove("bg-[#0C8CE3]", "w-8");
        dot.classList.add("bg-white/50", "w-2.5");
      }
    });
  };

  const nextSlide = () => showSlide(currentIndex + 1);
  const prevSlide = () => showSlide(currentIndex - 1);

  const startAutoplay = () => {
    stopAutoplay();
    timer = setInterval(nextSlide, intervalMs);
  };

  const stopAutoplay = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevSlide();
      startAutoplay();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextSlide();
      startAutoplay();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      showSlide(idx);
      startAutoplay();
    });
  });

  // Pause on hover & focus
  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);

  // Keyboard navigation when carousel is focused or hovered
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
      startAutoplay();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
      startAutoplay();
    }
  });

  // Mobile Touch Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;
  carousel.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  carousel.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) nextSlide();
        else prevSlide();
        startAutoplay();
      }
    },
    { passive: true }
  );

  showSlide(0);
  startAutoplay();
}

/**
 * Homepage Categories & Featured Products Rendering
 */
async function initHomepageCatalogue() {
  const categoriesGrid = document.getElementById("home-categories-grid");
  const categoriesToggleBtn = document.getElementById("toggle-all-categories-btn");
  const featuredGrid = document.getElementById("home-featured-grid");

  if (!categoriesGrid && !featuredGrid) return;

  const products = await loadMachineryProducts();

  // Only display categories that have actual products available
  if (categoriesGrid && typeof MACHINERY_CATEGORIES !== "undefined") {
    const activeCategories = MACHINERY_CATEGORIES.filter((cat) =>
      products.some((p) => p.categorySlug === cat.slug || p.category === cat.name)
    );

    let showingAllCategories = false;
    const initialCount = 12;

    const renderCategories = () => {
      const visibleList = showingAllCategories
        ? activeCategories
        : activeCategories.slice(0, initialCount);

      categoriesGrid.innerHTML = visibleList
        .map((cat) => {
          const url = `products.html?category=${encodeURIComponent(cat.slug)}`;
          return `
            <article class="industrial-card flex flex-col justify-between overflow-hidden bg-white">
              <div>
                <a href="${url}" class="machine-img-box block" aria-label="Explore ${escapeHtml(cat.name)}">
                  <img
                    src="${escapeHtml(cat.image)}"
                    alt="${escapeHtml(cat.name)}"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onerror="handleMachineImageError(this)"
                  />
                </a>
                <div class="p-5">
                  <div class="text-xs font-medium text-[#0C8CE3] mb-1">${escapeHtml(cat.group)}</div>
                  <h3 class="text-base font-semibold text-[#1F2328] mb-1.5">
                    <a href="${url}" class="hover:text-[#0C8CE3] transition-colors">${escapeHtml(cat.name)}</a>
                  </h3>
                  <p class="text-sm text-[#555655] line-clamp-2 leading-relaxed">
                    ${escapeHtml(cat.shortDescription)}
                  </p>
                </div>
              </div>
              <div class="px-5 pb-4 pt-2 border-t border-slate-100">
                <a
                  href="${url}"
                  class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C8CE3] hover:text-[#0972BA] transition-colors"
                >
                  <span>View Products</span>
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          `;
        })
        .join("");

      if (categoriesToggleBtn) {
        if (activeCategories.length <= initialCount) {
          categoriesToggleBtn.classList.add("hidden");
        } else {
          categoriesToggleBtn.classList.remove("hidden");
          categoriesToggleBtn.textContent = showingAllCategories
            ? "Show Core Categories (12)"
            : `View All ${activeCategories.length} Machinery Categories`;
        }
      }
    };

    if (categoriesToggleBtn) {
      categoriesToggleBtn.addEventListener("click", () => {
        showingAllCategories = !showingAllCategories;
        renderCategories();
      });
    }

    renderCategories();
  }

  // Render 8 Featured Products on Homepage
  if (featuredGrid) {
    const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
    featuredGrid.innerHTML = featuredProducts.map((p) => createProductCardHtml(p)).join("");
  }
}

/**
 * Contact Page Form Handling, Pre-fill from ?product=..., and Validation
 */
async function initContactPageForm() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  const productInput = document.getElementById("field-product");
  const productSuggestions = document.getElementById("product-datalist");
  const statusBox = document.getElementById("form-status-box");

  // Populate datalist with all machine names from catalogue
  const products = await loadMachineryProducts();
  if (productSuggestions && products.length > 0) {
    productSuggestions.innerHTML = products
      .map((p) => `<option value="${escapeHtml(p.name)}"></option>`)
      .join("");
  }

  // Pre-fill product name if passed via URL parameter (?product=...)
  const params = new URLSearchParams(window.location.search);
  const requestedProduct = params.get("product");
  if (requestedProduct && productInput) {
    productInput.value = requestedProduct;
    const messageField = document.getElementById("field-message");
    if (messageField && !messageField.value.trim()) {
      messageField.value = `Please share technical details and quotation for ${requestedProduct}.`;
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = (document.getElementById("field-name")?.value || "").trim();
    const companyName = (document.getElementById("field-company")?.value || "").trim();
    const email = (document.getElementById("field-email")?.value || "").trim();
    const phone = (document.getElementById("field-phone")?.value || "").trim();
    const machine = (document.getElementById("field-product")?.value || "").trim();
    const message = (document.getElementById("field-message")?.value || "").trim();

    // Validation
    const errors = [];
    if (fullName.length < 2) {
      errors.push("Please enter your full name.");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push("Please enter a valid business or personal email address.");
    }
    const phoneDigits = phone.replace(/[^0-9]/g, "");
    if (phoneDigits.length < 7) {
      errors.push("Please enter a valid contact phone number.");
    }
    if (message.length < 5) {
      errors.push("Please include a brief message or application requirement.");
    }

    if (errors.length > 0) {
      if (statusBox) {
        statusBox.className =
          "mt-4 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm";
        statusBox.innerHTML = `
          <div class="font-semibold mb-1">Please verify the following fields:</div>
          <ul class="list-disc list-inside space-y-0.5">
            ${errors.map((err) => `<li>${escapeHtml(err)}</li>`).join("")}
          </ul>
        `;
        statusBox.classList.remove("hidden");
      }
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "Send Enquiry";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Processing Enquiry...";
    }

    const enquirySummary = [
      `Name: ${fullName}`,
      `Company: ${companyName || "N/A"}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Machine / Product: ${machine || "General Machinery Enquiry"}`,
      `Requirement: ${message}`
    ].join("\n");

    // Option 1: External static form endpoint (Formspree / Web3Forms) if configured in js/config.js
    if (COMPANY.formEndpoint && COMPANY.formEndpoint.startsWith("http")) {
      try {
        const res = await fetch(COMPANY.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: fullName,
            company: companyName,
            email,
            phone,
            product: machine,
            message
          })
        });
        if (!res.ok) throw new Error("Endpoint error");
        if (statusBox) {
          statusBox.className =
            "mt-4 p-5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 text-sm";
          statusBox.innerHTML = `
            <div class="font-semibold text-base mb-1">Enquiry Submitted Successfully</div>
            <p class="text-emerald-800">Thank you, <strong>${escapeHtml(fullName)}</strong>. Our engineering sales team has received your requirement${machine ? ` for <strong>${escapeHtml(machine)}</strong>` : ""} and will respond shortly.</p>
          `;
          statusBox.classList.remove("hidden");
        }
        form.reset();
      } catch (err) {
        if (statusBox) {
          statusBox.className =
            "mt-4 p-4 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 text-sm";
          statusBox.innerHTML = `
            <div class="font-semibold mb-1">Unable to reach external form endpoint</div>
            <p class="mb-2">Please send your enquiry directly via Email or WhatsApp below:</p>
            <div class="flex flex-wrap gap-2">
              <a href="${escapeHtml(getEmailUrl(`Machinery Enquiry: ${machine || "General"}`, enquirySummary))}" class="px-3.5 py-2 rounded-lg bg-[#0C8CE3] text-white font-medium text-xs">Open in Email Client</a>
              <a href="${escapeHtml(getWhatsAppUrl(enquirySummary))}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-[#555655] text-white font-medium text-xs">Send via WhatsApp</a>
            </div>
          `;
          statusBox.classList.remove("hidden");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
      return;
    }

    // Option 2: Static Hosting Mailto + Direct WhatsApp Dispatch Fallback
    const mailtoHref = getEmailUrl(
      `Machinery Quotation Request${machine ? ` - ${machine}` : ""} (${fullName})`,
      enquirySummary
    );
    const whatsappHref = getWhatsAppUrl(
      `Hello New Age Machinery, I would like to submit an enquiry:\n\n${enquirySummary}`
    );

    if (statusBox) {
      statusBox.className =
        "mt-4 p-5 rounded-lg border border-[#0C8CE3]/30 bg-[#EEF7FD] text-[#1F2328] text-sm";
      statusBox.innerHTML = `
        <div class="flex items-start gap-3">
          <svg class="w-5 h-5 text-[#0C8CE3] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div class="flex-1">
            <div class="font-semibold text-base text-[#1F2328] mb-1">Enquiry Details Validated &amp; Ready</div>
            <p class="text-[#555655] mb-3">
              Thank you, <strong>${escapeHtml(fullName)}</strong>. Your enquiry${machine ? ` for <strong>${escapeHtml(machine)}</strong>` : ""} has been prepared. Choose your preferred channel below to dispatch immediately, or your default email client will open automatically.
            </p>
            <div class="flex flex-wrap items-center gap-3">
              <a
                href="${escapeHtml(mailtoHref)}"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0C8CE3] hover:bg-[#0972BA] text-white font-medium text-xs transition-colors"
              >
                <span>Send via Email Client</span>
              </a>
              <a
                href="${escapeHtml(whatsappHref)}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#555655] hover:bg-[#3B3C3B] text-white font-medium text-xs transition-colors"
              >
                <span>Send via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      `;
      statusBox.classList.remove("hidden");
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }

    // Trigger mailto automatically if a real email address has been configured
    if (COMPANY.email && !COMPANY.email.includes("[")) {
      window.location.href = mailtoHref;
    }
  });
}

/**
 * Scroll-to-Top Floating Button
 */
function initScrollToTop() {
  const btn = document.getElementById("scroll-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 400) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    },
    { passive: true }
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindCompanyConfig();
  initHeaderAndMobileNav();
  initHeroCarousel();
  initHomepageCatalogue();
  initContactPageForm();
  initScrollToTop();
});
