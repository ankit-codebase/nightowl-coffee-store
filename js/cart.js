const cartContainer = document.getElementById("cart-container");
const cartSummary = document.getElementById("cart-summary");
const totalE1 = document.getElementById("cart-total");
const chekoutBtn = document.getElementById("checkout-btn")

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart(){
    cartContainer.innerHTML = "";

    if(cart.length === 0){
        cartContainer.innerHTML = "<p>Cart is empty</p>"
        totalE1.textContent = "Total : ₹0";
        return;
    }

    let total = 0;

    cart.forEach(item =>{
        const div = document.createElement("div");
        div.className = "flex gap-4 items-center border-b py-2 px-2";

        div.innerHTML = `
            <div class= " w-20 h-20"><img src="${item.image}"></div>
            <span class="w-40">${item.name}</span>
            <span>₹${item.price}</span>

            <div class="flex items-center gap-2">
                <button class="decrease" data-id="${item.id}">-</button>
                <span>${item.qty}</span>
                <button class="increase" data-id="${item.id}">+</button>
            </div>
        `;

        cartContainer.appendChild(div);

        total += item.price * item.qty;
    });

    totalE1.textContent = `Total : ₹${total}`;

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
    document.dispatchEvent(new Event("cart:updated"));
    renderCart();
});

if(chekoutBtn){
    chekoutBtn.addEventListener("click",()=>{
        if(cart.length === 0 ){
            alert("Your cart is empty");
            return;
        }

         alert("Checkout coming soon. Total: ₹" + 
            cart.reduce((sum, item) => sum + item.price * item.qty, 0)
        );
    });
}


renderCart();

