/**
 * NEW AGE MACHINERY — PRODUCTS CATALOGUE PAGE (js/products.js)
 * Handles instant search, group filter tabs, 23-category dropdown filter,
 * URL query parameter synchronization, sorting, and empty state.
 */

document.addEventListener("DOMContentLoaded", async () => {
  const gridEl = document.getElementById("catalogue-products-grid");
  if (!gridEl) return;

  const searchInput = document.getElementById("catalogue-search-input");
  const clearSearchBtn = document.getElementById("catalogue-search-clear");
  const categorySelect = document.getElementById("catalogue-category-select");
  const sortSelect = document.getElementById("catalogue-sort-select");
  const groupButtonsContainer = document.getElementById("catalogue-group-buttons");
  const countLabel = document.getElementById("catalogue-results-count");
  const activeFilterBanner = document.getElementById("active-filter-summary");
  const emptyStateEl = document.getElementById("catalogue-empty-state");
  const resetFiltersBtn = document.getElementById("catalogue-reset-btn");
  const emptyResetBtn = document.getElementById("empty-state-reset-btn");

  const allProducts = await loadMachineryProducts();

  // Broad functional groups for quick filter tabs
  const GROUPS = [
    { key: "all", label: "All" },
    { key: "lathe", label: "Lathe" },
    { key: "cnc", label: "CNC" },
    { key: "milling", label: "Milling" },
    { key: "cutting", label: "Cutting" },
    { key: "drilling", label: "Drilling" },
    { key: "grinding", label: "Grinding" },
    { key: "press", label: "Press" },
    { key: "sheet-metal", label: "Sheet Metal" },
    { key: "laser", label: "Laser" },
    { key: "specialized", label: "Specialized" }
  ];

  // Populate 23 specific categories in the dropdown
  if (categorySelect && typeof MACHINERY_CATEGORIES !== "undefined") {
    const activeCats = MACHINERY_CATEGORIES.filter((cat) =>
      allProducts.some((p) => p.categorySlug === cat.slug || p.category === cat.name)
    );
    categorySelect.innerHTML =
      `<option value="all">All 23 Machinery Categories</option>` +
      activeCats
        .map(
          (cat) =>
            `<option value="${escapeHtml(cat.slug)}">${escapeHtml(cat.name)}</option>`
        )
        .join("");
  }

  // State
  let selectedGroup = "all";
  let selectedCategorySlug = "all";
  let searchQuery = "";
  let sortBy = "default";

  // Parse initial URL parameters (?category=... & ?search=...)
  const params = new URLSearchParams(window.location.search);
  const urlCat = (params.get("category") || "").trim().toLowerCase();
  const urlSearch = (params.get("search") || "").trim();

  if (urlSearch) {
    searchQuery = urlSearch;
    if (searchInput) searchInput.value = urlSearch;
  }

  if (urlCat && urlCat !== "all") {
    // Check if urlCat matches a specific categorySlug first
    const matchedExactCat =
      typeof MACHINERY_CATEGORIES !== "undefined"
        ? MACHINERY_CATEGORIES.find(
            (c) =>
              c.slug.toLowerCase() === urlCat ||
              c.name.toLowerCase() === urlCat
          )
        : null;

    // Also check if urlCat matches a broad group (e.g. ?category=press, ?category=drilling)
    const matchedGroup = GROUPS.find(
      (g) => g.key === urlCat || g.label.toLowerCase() === urlCat
    );

    if (matchedExactCat) {
      selectedCategorySlug = matchedExactCat.slug;
      if (categorySelect) categorySelect.value = matchedExactCat.slug;
      const parentGroup = GROUPS.find(
        (g) => g.label.toLowerCase() === matchedExactCat.group.toLowerCase()
      );
      if (parentGroup) selectedGroup = parentGroup.key;
    } else if (matchedGroup) {
      selectedGroup = matchedGroup.key;
    }
  }

  const renderGroupButtons = () => {
    if (!groupButtonsContainer) return;
    groupButtonsContainer.innerHTML = GROUPS.map((g) => {
      const isActive =
        selectedGroup === g.key &&
        (selectedCategorySlug === "all" || g.key !== "all");
      return `
        <button
          type="button"
          data-group-key="${escapeHtml(g.key)}"
          class="px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
            isActive
              ? "bg-[#0C8CE3] text-white shadow-xs"
              : "bg-white text-[#555655] border border-slate-200 hover:border-[#0C8CE3] hover:text-[#0C8CE3]"
          }"
        >
          ${escapeHtml(g.label)}
        </button>
      `;
    }).join("");

    groupButtonsContainer.querySelectorAll("[data-group-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-group-key") || "all";
        selectedGroup = key;
        selectedCategorySlug = "all";
        if (categorySelect) categorySelect.value = "all";
        updateUrlState();
        applyFiltersAndRender();
      });
    });
  };

  const updateUrlState = () => {
    const nextParams = new URLSearchParams();
    if (selectedCategorySlug !== "all") {
      nextParams.set("category", selectedCategorySlug);
    } else if (selectedGroup !== "all") {
      nextParams.set("category", selectedGroup);
    }
    if (searchQuery.trim()) {
      nextParams.set("search", searchQuery.trim());
    }
    const qs = nextParams.toString();
    const newUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    window.history.replaceState({}, "", newUrl);
  };

  const applyFiltersAndRender = () => {
    renderGroupButtons();

    const q = searchQuery.trim().toLowerCase();

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("hidden", q.length === 0);
    }

    let filtered = allProducts.filter((product) => {
      // 1. Specific Category Slug filter
      if (selectedCategorySlug !== "all") {
        if (product.categorySlug !== selectedCategorySlug) {
          return false;
        }
      } else if (selectedGroup !== "all") {
        // 2. Broad Group filter
        const prodGroupNorm = (product.group || "")
          .toLowerCase()
          .replace(/\s+/g, "-");
        const prodCatNorm = (product.categorySlug || "").toLowerCase();
        if (
          prodGroupNorm !== selectedGroup &&
          prodCatNorm !== selectedGroup
        ) {
          return false;
        }
      }

      // 3. Instant Search Query (Name, Models, Category, Short Description, Applications)
      if (q.length > 0) {
        const haystack = [
          product.name,
          product.category,
          product.group,
          product.shortDescription,
          product.description,
          ...(product.models || []),
          ...(product.applications || [])
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(q)) {
          return false;
        }
      }

      return true;
    });

    // 4. Sorting
    if (sortBy === "az") {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "za") {
      filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "category") {
      filtered = [...filtered].sort((a, b) =>
        a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
      );
    }

    // Update Result Count & Active Filter Summary
    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${allProducts.length} industrial machines`;
    }

    const hasActiveFilters =
      selectedGroup !== "all" ||
      selectedCategorySlug !== "all" ||
      q.length > 0 ||
      sortBy !== "default";

    if (resetFiltersBtn) {
      resetFiltersBtn.classList.toggle("hidden", !hasActiveFilters);
    }

    if (activeFilterBanner) {
      const parts = [];
      if (selectedCategorySlug !== "all" && typeof MACHINERY_CATEGORIES !== "undefined") {
        const catObj = MACHINERY_CATEGORIES.find((c) => c.slug === selectedCategorySlug);
        if (catObj) parts.push(`Category: ${catObj.name}`);
      } else if (selectedGroup !== "all") {
        const grpObj = GROUPS.find((g) => g.key === selectedGroup);
        if (grpObj) parts.push(`Group: ${grpObj.label} Machinery`);
      }
      if (q.length > 0) {
        parts.push(`Search: "${searchQuery.trim()}"`);
      }
      activeFilterBanner.textContent = parts.length ? parts.join(" · ") : "All Machinery Categories";
    }

    // Render Grid or Empty State
    if (filtered.length === 0) {
      gridEl.classList.add("hidden");
      if (emptyStateEl) emptyStateEl.classList.remove("hidden");
    } else {
      gridEl.classList.remove("hidden");
      if (emptyStateEl) emptyStateEl.classList.add("hidden");
      gridEl.innerHTML = filtered.map((p) => createProductCardHtml(p)).join("");
    }
  };

  const resetAllFilters = () => {
    selectedGroup = "all";
    selectedCategorySlug = "all";
    searchQuery = "";
    sortBy = "default";
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "all";
    if (sortSelect) sortSelect.value = "default";
    updateUrlState();
    applyFiltersAndRender();
  };

  // Event Listeners
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      updateUrlState();
      applyFiltersAndRender();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      updateUrlState();
      applyFiltersAndRender();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", (e) => {
      const val = e.target.value || "all";
      selectedCategorySlug = val;
      if (val === "all") {
        selectedGroup = "all";
      } else if (typeof MACHINERY_CATEGORIES !== "undefined") {
        const catObj = MACHINERY_CATEGORIES.find((c) => c.slug === val);
        if (catObj) {
          const parentGroup = GROUPS.find(
            (g) => g.label.toLowerCase() === catObj.group.toLowerCase()
          );
          selectedGroup = parentGroup ? parentGroup.key : "all";
        }
      }
      updateUrlState();
      applyFiltersAndRender();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortBy = e.target.value || "default";
      applyFiltersAndRender();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", resetAllFilters);
  }
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener("click", resetAllFilters);
  }

  applyFiltersAndRender();
});
