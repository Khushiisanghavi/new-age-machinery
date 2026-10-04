/**
 * NEW AGE MACHINERY — PRODUCT DETAILS PAGE (js/product-details.js)
 * Dynamically loads product details from products.json by ?id=product-slug,
 * renders specifications table (only non-empty fields), key features,
 * applications, related machinery, SEO metadata, and JSON-LD Product schema.
 */

document.addEventListener("DOMContentLoaded", async () => {
  const detailContainer = document.getElementById("product-detail-root");
  if (!detailContainer) return;

  const products = await loadMachineryProducts();
  const params = new URLSearchParams(window.location.search);
  const requestedId = (params.get("id") || "").trim();

  // Find matching machine or default to the first machine if opened without ?id=
  let product = products.find((p) => p.id === requestedId);
  if (!product && requestedId) {
    // Secondary check by partial slug match
    product = products.find((p) => p.id.includes(requestedId) || requestedId.includes(p.id));
  }
  if (!product && !requestedId && products.length > 0) {
    product = products[0];
  }

  if (!product) {
    detailContainer.innerHTML = `
      <div class="max-w-3xl mx-auto py-16 px-4 text-center">
        <div class="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-slate-100 text-[#555655] mb-4">
          <svg class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-[#1F2328] mb-2">Machine Not Found</h1>
        <p class="text-[#555655] mb-6">The requested industrial machine could not be found in our catalogue.</p>
        <a href="products.html" class="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#0C8CE3] hover:bg-[#0972BA] text-white font-medium text-sm transition-colors">
          Browse All Machinery
        </a>
      </div>
    `;
    return;
  }

  // 1. Dynamically update SEO <title>, Meta Description, Canonical, OpenGraph, and JSON-LD
  const pageTitle = `${product.name} | ${product.category} | New Age Machinery`;
  document.title = pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", product.shortDescription);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", pageTitle);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", product.shortDescription);

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute(
      "href",
      `https://www.newagemachinery.in/product-details.html?id=${encodeURIComponent(product.id)}`
    );
  }

  // Inject clean Product JSON-LD (no fabricated prices, ratings, or reviews)
  const existingSchema = document.getElementById("dynamic-product-schema");
  if (existingSchema) existingSchema.remove();
  const schemaScript = document.createElement("script");
  schemaScript.type = "application/ld+json";
  schemaScript.id = "dynamic-product-schema";
  schemaScript.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: product.category,
    description: product.description || product.shortDescription,
    image: `https://www.newagemachinery.in/${product.image}`,
    brand: {
      "@type": "Brand",
      name: "New Age Machinery"
    },
    manufacturer: {
      "@type": "Organization",
      name: "New Age Machinery",
      url: "https://www.newagemachinery.in"
    },
    model: Array.isArray(product.models) ? product.models.join(", ") : undefined
  });
  document.head.appendChild(schemaScript);

  // 2. Update Breadcrumb
  const bcCategory = document.getElementById("breadcrumb-category");
  const bcProduct = document.getElementById("breadcrumb-product");
  if (bcCategory) {
    bcCategory.textContent = product.category;
    bcCategory.setAttribute("href", `products.html?category=${encodeURIComponent(product.categorySlug)}`);
  }
  if (bcProduct) {
    bcProduct.textContent = product.name;
  }

  // 3. Prepare Specifications Table Rows (ONLY non-empty fields)
  const specsObj = product.specifications || {};
  const validSpecs = Object.entries(specsObj).filter(
    ([key, val]) => key && val !== null && val !== undefined && String(val).trim() !== ""
  );

  const specsTableHtml =
    validSpecs.length > 0
      ? `
        <div class="spec-table-wrapper">
          <table class="spec-table" aria-label="Technical Specifications for ${escapeHtml(product.name)}">
            <thead>
              <tr>
                <th scope="col">Specification</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              ${validSpecs
                .map(
                  ([specName, specValue]) => `
                    <tr>
                      <td>${escapeHtml(specName)}</td>
                      <td>${escapeHtml(String(specValue))}</td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `
      : `<p class="text-sm text-[#555655]">Contact our engineering team for customized technical specifications.</p>`;

  // 4. Prepare Features & Applications
  const featuresList = Array.isArray(product.features) ? product.features.filter(Boolean) : [];
  const applicationsList = Array.isArray(product.applications) ? product.applications.filter(Boolean) : [];
  const modelsList = Array.isArray(product.models) ? product.models.filter(Boolean) : [];

  const quotePageUrl = `contact.html?product=${encodeURIComponent(product.name)}`;
  const whatsappEnquiryUrl = getWhatsAppUrl(
    `Hello New Age Machinery, I would like to request technical details and a quote for: ${product.name}${modelsList.length ? ` (Models: ${modelsList.join(", ")})` : ""}.`
  );
  const callHref = getPhoneUrl();

  // 5. Render Main Product Detail Layout
  detailContainer.innerHTML = `
    <!-- Top Split View: Image Gallery (Left) + Machine Summary & Enquiry Actions (Right) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
      <!-- Left: Large Product Image -->
      <div class="lg:col-span-6">
        <div class="bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden aspect-4/3 flex items-center justify-center p-6">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.name)}"
            class="w-full h-full object-contain max-h-[420px]"
            referrerPolicy="no-referrer"
            onerror="handleMachineImageError(this)"
          />
        </div>
      </div>

      <!-- Right: Product Info & Direct B2B Lead Actions -->
      <div class="lg:col-span-6 flex flex-col justify-between">
        <div>
          <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-[#555655] mb-3">
            <a href="products.html?category=${encodeURIComponent(product.categorySlug)}" class="text-[#0C8CE3] hover:underline">
              ${escapeHtml(product.category)}
            </a>
            ${
              modelsList.length > 0
                ? `<span aria-hidden="true">·</span><span>Models: <strong class="text-[#1F2328] font-semibold">${escapeHtml(modelsList.join(", "))}</strong></span>`
                : ""
            }
          </div>

          <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2328] leading-tight mb-4">
            ${escapeHtml(product.name)}
          </h1>

          <p class="text-base text-[#555655] leading-relaxed mb-6">
            ${escapeHtml(product.shortDescription)}
          </p>

          ${
            modelsList.length > 0
              ? `
                <div class="mb-6 pb-6 border-b border-slate-200">
                  <div class="text-xs font-semibold uppercase tracking-wider text-[#555655] mb-2">Available Models / Series</div>
                  <div class="text-sm font-medium text-[#1F2328] tabular-nums">
                    ${modelsList.map((m) => escapeHtml(m)).join("  /  ")}
                  </div>
                </div>
              `
              : ""
          }

          <!-- Primary CTA Buttons -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
            <a
              href="${quotePageUrl}"
              class="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0C8CE3] hover:bg-[#0972BA] text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Get a Quote</span>
            </a>
            <a
              href="${escapeHtml(whatsappEnquiryUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#555655] hover:bg-[#3B3C3B] text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          <!-- Technical Guidance Reassurance Box -->
          <div class="p-4 rounded-lg bg-[#F7F8FA] border border-slate-200 text-xs text-[#555655] space-y-1.5">
            <div class="font-semibold text-[#1F2328]">Need assistance selecting the right model capacity?</div>
            <p>Share your workpiece dimensions, material grade, and production requirements with our team for a tailored machine recommendation.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Below: Technical Information Sections (Overview, Specifications, Key Features, Applications) -->
    <div class="space-y-12">
      <!-- 1. Overview -->
      <section aria-labelledby="heading-overview" class="pt-8 border-t border-slate-200">
        <h2 id="heading-overview" class="text-xl sm:text-2xl font-bold text-[#1F2328] mb-3">
          Overview
        </h2>
        <p class="text-[#555655] leading-relaxed max-w-4xl">
          ${escapeHtml(product.description || product.shortDescription)}
        </p>
      </section>

      <!-- 2. Technical Specifications -->
      <section aria-labelledby="heading-specs" class="pt-8 border-t border-slate-200">
        <div class="mb-4">
          <h2 id="heading-specs" class="text-xl sm:text-2xl font-bold text-[#1F2328]">
            Technical Specifications
          </h2>
          <p class="text-xs text-[#555655] mt-1">
            Specifications shown below represent standard configurations for the ${escapeHtml(product.name)} series.
          </p>
        </div>
        ${specsTableHtml}
      </section>

      <!-- 3. Key Features & 4. Applications Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-slate-200">
        ${
          featuresList.length > 0
            ? `
              <section aria-labelledby="heading-features" class="bg-[#F7F8FA] border border-slate-200 rounded-xl p-6 sm:p-7">
                <h2 id="heading-features" class="text-lg sm:text-xl font-bold text-[#1F2328] mb-4">
                  Key Features
                </h2>
                <ul class="space-y-3">
                  ${featuresList
                    .map(
                      (feat) => `
                        <li class="flex items-start gap-3 text-sm text-[#3B3C3B]">
                          <svg class="w-4 h-4 text-[#0C8CE3] shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>${escapeHtml(feat)}</span>
                        </li>
                      `
                    )
                    .join("")}
                </ul>
              </section>
            `
            : ""
        }

        ${
          applicationsList.length > 0
            ? `
              <section aria-labelledby="heading-applications" class="bg-[#F7F8FA] border border-slate-200 rounded-xl p-6 sm:p-7">
                <h2 id="heading-applications" class="text-lg sm:text-xl font-bold text-[#1F2328] mb-4">
                  Industrial Applications
                </h2>
                <ul class="space-y-3">
                  ${applicationsList
                    .map(
                      (app) => `
                        <li class="flex items-start gap-3 text-sm text-[#3B3C3B]">
                          <svg class="w-4 h-4 text-[#555655] shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                          <span>${escapeHtml(app)}</span>
                        </li>
                      `
                    )
                    .join("")}
                </ul>
              </section>
            `
            : ""
        }
      </div>

      <!-- 5. Prominent Product Enquiry Box (#20) -->
      <section aria-labelledby="heading-product-enquiry" class="bg-[#555655] text-white rounded-xl p-7 sm:p-10">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div class="max-w-2xl">
            <div class="text-xs font-medium text-sky-300 mb-1">Product Enquiry — ${escapeHtml(product.name)}</div>
            <h2 id="heading-product-enquiry" class="text-2xl sm:text-3xl font-bold mb-2">
              Interested in this machine?
            </h2>
            <p class="text-slate-200 text-sm sm:text-base">
              Send us your requirement and our team will get back to you with technical specifications and a quotation.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="${quotePageUrl}"
              class="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#0C8CE3] hover:bg-[#0972BA] text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              Request a Quote
            </a>
            <a
              href="${escapeHtml(whatsappEnquiryUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-white text-[#1F2328] hover:bg-slate-100 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              WhatsApp
            </a>
            <a
              href="${escapeHtml(callHref)}"
              class="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  `;

  // 6. Related Machinery Section
  const relatedGrid = document.getElementById("related-products-grid");
  if (relatedGrid) {
    let related = products.filter(
      (p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.group === product.group)
    );
    if (related.length < 4) {
      const extras = products.filter(
        (p) => p.id !== product.id && !related.some((r) => r.id === p.id)
      );
      related = [...related, ...extras];
    }
    relatedGrid.innerHTML = related
      .slice(0, 4)
      .map((p) => createProductCardHtml(p))
      .join("");
  }
});
