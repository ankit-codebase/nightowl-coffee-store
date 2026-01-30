/* =========================
   CART UTILS (SINGLE SOURCE)
   ========================= */

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // 🔥 notify app that cart changed
  document.dispatchEvent(new Event("cart:updated"));
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCountEl = document.getElementById("cart-count");

  // header not loaded yet → safely exit
  if (!cartCountEl) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  if (totalQty > 0) {
    cartCountEl.textContent = totalQty;
    cartCountEl.classList.remove("hidden");
    cartCountEl.classList.add("flex");
  } else {
    cartCountEl.classList.add("hidden");
    cartCountEl.classList.remove("flex");
  }
}

/* =========================
   EVENT WIRING
   ========================= */

// header injected → sync badge
document.addEventListener("header:loaded", updateCartCount);

// cart updated anywhere → sync badge
document.addEventListener("cart:updated", updateCartCount);