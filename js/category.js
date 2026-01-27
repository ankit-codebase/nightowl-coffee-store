const params = new URLSearchParams(window.location.search);

const type = params.get("type");

console.log("category from url:",type );

const titleE1 = document.getElementById("categoryTitle");
titleE1.textContent = type ? type.toUpperCase():"CATRGORY";

const filtered = products.filter(p => p.category === type);

console.log("filtered products:", filtered);

const listE1 = document.getElementById("productList");

if(filtered.length === 0){
    listE1.innerHTML = "<p>No product found in this category.</p>"
}else{
    filtered.forEach(p=>{
        const card = document.createElement("div");
        card.style.border = "1px solid #ddd";
        card.style.padding = "10px";

        card.innerHTML = `
         <a href="product.html?id=${p.id}">
        <img src="${p.image}" width="150" />
        <h3>${p.name}</h3>
        <p>${p.description}</P>
      </a>
      <div class=" flex items-center justify-between ">
      <p class=" font-semibold text-lg " >${p.price}</p>
       <button class="   bg-amber-300 text-blue-600 border border-blue-600 px-2 py-1 rounded text-xs font-semibold"
        data-id="${p.id}">
        + ADD
      </button>
      </div>
      

        `;
        listE1.appendChild(card);
    });
}


//Add to cart button test 

listE1.addEventListener("click",(e)=>{
if(e.target.tagName === "BUTTON"){
    const productId= e.target.dataset.id;

    const product = products.find(p => p.id == productId);
    console.log("check button ");

    addToCart(product);
}
});