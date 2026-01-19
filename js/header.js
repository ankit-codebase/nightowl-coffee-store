document.addEventListener("header:loaded", () => {
  const shopBtn = document.getElementById("shopBtn");
  const arrow = document.getElementById("arrow");

  const mobileShopMenu = document.getElementById("mobile-shop-menu");
  const menuCollection = document.getElementById("menuCollection");
  const mainContent = document.getElementById("mainContent");

  const searchBtn = document.getElementById("searchBtn");
  const searchBar = document.getElementById("searchBar");
  const closeBtn = document.getElementById("closeBtn");
  const header = document.getElementById("mainHeader");

  // Safety check
  if (!shopBtn || !arrow || !mobileShopMenu || !menuCollection || !mainContent) return;

  let shopOpen = false;

  /* =========================
     SHOP BUTTON (MOBILE ONLY)
  ========================== */
  shopBtn.addEventListener("click", () => {
    if (window.innerWidth >= 768) return; // mobile only

    shopOpen = !shopOpen;

    if (shopOpen) {
      // OPEN MOBILE SHOP PAGE
      mobileShopMenu.classList.remove("hidden");
      menuCollection.classList.add("hidden");
      mainContent.classList.add("hidden");
      document.body.classList.add("overflow-hidden");
      arrow.textContent = "▲";
    } else {
      // CLOSE MOBILE SHOP PAGE
      mobileShopMenu.classList.add("hidden");
      menuCollection.classList.remove("hidden");
      mainContent.classList.remove("hidden");
      document.body.classList.remove("overflow-hidden");
      arrow.textContent = "▼";
    }
  });

  /* =========================
     SEARCH OPEN / CLOSE
  ========================== */
  searchBtn?.addEventListener("click", () => {
    searchBar.classList.remove("hidden");
    header.classList.add("hidden");
  });

  closeBtn?.addEventListener("click", () => {
    searchBar.classList.add("hidden");
    header.classList.remove("hidden");
  });

  /* =========================
     CLEANUP WHEN LEAVING MOBILE
  ========================== */
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      shopOpen = false;
      mobileShopMenu.classList.add("hidden");
      menuCollection.classList.remove("hidden");
      mainContent.classList.remove("hidden");
      document.body.classList.remove("overflow-hidden");
      arrow.textContent = "▼";
    }
  });
});
