document.addEventListener("header:loaded", () => {

  const shopBtn = document.getElementById("shopBtn");
  const arrow = document.getElementById("arrow");

  const mobileShopMenu = document.getElementById("mobile-shop-menu");
  const menuCollection = document.getElementById("menuCollection"); // exists only on index

  // Use semantic main, works on all pages
  const mainContent = document.querySelector("main");

  const searchBtn = document.getElementById("searchBtn");
  const searchBar = document.getElementById("searchBar");
  const closeBtn = document.getElementById("closeBtn");
  const header = document.getElementById("mainHeader");

  let shopOpen = false;

  /* =========================
     SHOP BUTTON (MOBILE ONLY)
  ========================== */
  if (shopBtn && arrow && mobileShopMenu && mainContent) {

    shopBtn.addEventListener("click", () => {
      if (window.innerWidth >= 768) return; // mobile only

      shopOpen = !shopOpen;

      if (shopOpen) {
        // OPEN SHOP MENU
        mobileShopMenu.classList.remove("hidden");

        // menuCollection exists only on index page
        if (menuCollection) {
          menuCollection.classList.add("hidden");
        }

        mainContent.classList.add("hidden");
        document.body.classList.add("overflow-hidden");
        arrow.textContent = "▲";

      } else {
        // CLOSE SHOP MENU
        mobileShopMenu.classList.add("hidden");

        if (menuCollection) {
          menuCollection.classList.remove("hidden");
        }

        mainContent.classList.remove("hidden");
        document.body.classList.remove("overflow-hidden");
        arrow.textContent = "▼";
      }
    });

  } else {
    console.warn("⚠️ Shop core elements missing on this page");
  }

  /* =========================
     SEARCH OPEN / CLOSE
  ========================== */
  if (searchBtn && searchBar && closeBtn && header) {

    searchBtn.addEventListener("click", () => {
      searchBar.classList.remove("hidden");
      header.classList.add("hidden");
    });

    closeBtn.addEventListener("click", () => {
      searchBar.classList.add("hidden");
      header.classList.remove("hidden");
    });

  } else {
    console.warn("⚠️ Search elements missing on this page");
  }

  /* =========================
     CLEANUP ON RESIZE
  ========================== */
  if (mobileShopMenu && mainContent && arrow) {

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) {
        shopOpen = false;

        mobileShopMenu.classList.add("hidden");

        if (menuCollection) {
          menuCollection.classList.remove("hidden");
        }

        mainContent.classList.remove("hidden");
        document.body.classList.remove("overflow-hidden");
        arrow.textContent = "▼";
      }
    });

  }

  //shope button hide when screen size for laptop 

 function handleScreen() {

  if (!shopBtn || !mobileShopMenu || !mainContent || !arrow) return;

  if (window.innerWidth >= 768) {

    shopBtn.classList.add("hidden");
    shopOpen = false;

    mobileShopMenu.classList.add("hidden");

    if (menuCollection) {
      menuCollection.classList.remove("hidden");
    }

    mainContent.classList.remove("hidden");
    document.body.classList.remove("overflow-hidden");
    arrow.textContent = "▼";

  } else {
    shopBtn.classList.remove("hidden");
  }

}
window.addEventListener("resize", handleScreen);
handleScreen(); // run on load

  

});
