document.addEventListener("DOMContentLoaded", async () => {
  console.log("loadComponents.js: DOMContentLoaded");

  const container = document.getElementById("header-container");

  if (!container) {
    console.error("❌ header-container not found");
    return;
  }

  const files = [
    "./components/header/header.html",
    "./components/header/desktop-shop-menu.html",
    "./components/header/mobile-shop-menu.html",
    "./components/header/search-bar.html"
  ];

  for (const file of files) {
    console.log("Fetching:", file);
    const res = await fetch(file);
    const html = await res.text();
    container.insertAdjacentHTML("beforeend", html);
  }

  console.log("✅ Header HTML injected");

  document.dispatchEvent(new Event("header:loaded"));
  console.log("📢 header:loaded event fired");
});
