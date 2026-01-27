const cartContainer = document.getElementById("cart-container");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart(){
    cartContainer.innerHTML = "";

    if(cart.length === 0){
        cartContainer.innerHTML = "<p>Cart is empty</p>"
        return;
    }

    cart.forEach(item =>{
        const div = document.createElement("div");
        div.className = "flex gap-4 items-center border-b py-2";

        div.innerHTML = `
            <span class="w-40">${item.name}</span>
            <span>₹${item.price}</span>

            <div class="flex items-center gap-2">
                <button class="decrease" data-id="${item.id}">-</button>
                <span>${item.qty}</span>
                <button class="increase" data-id="${item.id}">+</button>
            </div>
        `;

        cartContainer.appendChild(div);
    });

}

cartContainer.addEventListener("click", (e) => {
    const id = e.target.dataset.id;
    if (!id) return;

    const product = cart.find(item => item.id == id);

    if (e.target.classList.contains("increase")) {
        product.qty += 1;
    }

    if (e.target.classList.contains("decrease")) {
        product.qty -= 1;

        if (product.qty <= 0) {
            cart = cart.filter(item => item.id != id);
        }
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
});


renderCart();

