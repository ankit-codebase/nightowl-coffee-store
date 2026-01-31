// Step 1: Read ID from URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");//something buggy

console.log("Product ID from URL:", id);

// Step 2: Find product
const product = products.find(p => p.id == id);

console.log("Found product:", product);

//for example

const addBtn = document.getElementById("add-to-cart");

addBtn.addEventListener("click",()=>{
    addToCart(product);
})


//

if(!product){
    document.body.innerHTML = "<h2>Product not found </h2>";
}else{
    const nameE1 = document.getElementById("productName");
    const imageE1 = document.getElementById("productImg");
    const priceE1 = document.getElementById("productPrice");
    const descE1 = document.getElementById("productDesc");

    nameE1.textContent = product.name;
    imageE1.src = product.image;
    priceE1.textContent = product.price;
    descE1.textContent = product.description;
}