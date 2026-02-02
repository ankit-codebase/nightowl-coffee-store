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

  // 🔥 FORCE cart badge update AFTER header exists
if (typeof updateCartCount === "function") {
  updateCartCount();
}
 window.headerLoaded = true;
  document.dispatchEvent(new Event("header:loaded"));
  console.log("📢 header:loaded event fired");

//fotter load
  const footerContainer = document.getElementById("footer");

  if(!footerContainer){
    console.log("footer container not found on this page");
    return;
  }

  try{
    const res = await fetch("./footer.html");
    const html = await res.text();
    footerContainer.innerHTML = html;
    console.log("✅ Footer HTML injected");
  }catch(err){
    console.error("footer load failed", err);
  }

  console.log("✅ Header HTML injected");



});
