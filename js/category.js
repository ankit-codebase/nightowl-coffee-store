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
        <p>₹${p.price}</p>
      </a>
        `;
        listE1.appendChild(card);
    });
}