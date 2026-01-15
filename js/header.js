document.addEventListener("header:loaded", () => {
  // ===== ELEMENTS =====
  const shopBtn = document.getElementById("shopBtn");
  const arrow = document.getElementById("arrow");

  const desktopShopMenu = document.getElementById("desktopShopMenu");
  const mobileShopMenu = document.getElementById("mobile-shop-menu");

  const searchBtn = document.getElementById("searchBtn");
  const searchBar = document.getElementById("searchBar");
  const closeBtn = document.getElementById("closeBtn");
  const header = document.getElementById("mainHeader");

  // SAFETY CHECK
  if (!shopBtn || !arrow) return;

  /* =========================
     SHOP MENU (DESKTOP + MOBILE)
  ========================== */
  shopBtn.addEventListener("click", () => {
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      // MOBILE MENU
      mobileShopMenu.classList.toggle("hidden");
      desktopShopMenu.classList.add("hidden");

      const isOpen = !mobileShopMenu.classList.contains("hidden");
      arrow.textContent = isOpen ? "▲" : "▼";
    } else {
      // DESKTOP MENU
      desktopShopMenu.classList.toggle("hidden");
      mobileShopMenu.classList.add("hidden");

      const isOpen = !desktopShopMenu.classList.contains("hidden");
      arrow.textContent = isOpen ? "▲" : "▼";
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
     RESET ON RESIZE
  ========================== */
  window.addEventListener("resize", () => {
    mobileShopMenu.classList.add("hidden");
    desktopShopMenu.classList.add("hidden");
    arrow.textContent = "▼";
  });
});
