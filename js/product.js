if (window.headerLoaded) {
  initproductPage();
} else {
  document.addEventListener("header:loaded", initproductPage);
}

function  initproductPage(){
    const param = new URLSearchParams(window.location.search);
    const id = Number(param.get("id"));

    const product = products.find(p => p.id === id);

    if(!product){
         document.getElementById("product-Container").innerHTML =
      "<h2 class='text-center text-xl'>Product not found</h2>";
    return;
    }

    // 3️⃣ Render UI
  renderProduct(product);

  // 4️⃣ Bind events AFTER render
  bindProductEvents(product);


}

function renderProduct(product){
    const container = document.getElementById("product-Container");

    container.innerHTML = `
    <section class="grid md:grid-cols-2 gap-8">

    <!-- image -->
    <div class="bg-white">
    <img 
    src="${product.image}"
    alt="${product.name}"
    class="w-full h-[420px] object-contain">
    </div>
    
    <!-- DETAILS -->
    <div class="flex flex-col gap-4">
    
    <h3 class=" bg-purple-500 text-white text-xl px-3 py-1 rounded">
    ${product.category}
    </h3>

    <h1 class="text-2xl font-bold">
    ${product.name}</h1>

     <div class="flex items-center gap-2">
          <span class="text-yellow-400">★★★★★</span>
          <span class="text-sm text-gray-600">
            (${product.reviews || 1200})
          </span>
        </div>

        <p class="text-gray-700 leading-relaxed">
        ${product.description}</p>

     <div class="grid grid-cols-2 gap-3 text-sm">
          <span>📦 ${product.weight || "300g"}</span>
          <span>🚫 No Preservatives</span>
        </div>

    </div>

    </section>

       <!-- STICKY CART BAR -->

          <div class="fixed bottom-0 left-0 right-0 bg-white border-t shadow-md p-4 flex justify-between items-center">
          <div>
          <p class="">₹${product.price}</p>
            <p class="text-xs text-gray-500">
          Inclusive of all taxes</p>
          </div>

          <button id="add-to-cart"
          class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
          ADD TO CART
          </button>
          
          </div>
    `;
}

function bindProductEvents(product) {
  const addBtn = document.getElementById("add-to-cart");

  if (!addBtn) {
    console.error("Add to cart button not found");
    return;
  }

  addBtn.addEventListener("click", () => {
    addToCart(product);
  });
}