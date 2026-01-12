const searchBtn = document.getElementById("searchBtn");
const searchBar = document.getElementById("searchBar");
const closeBtn = document.getElementById("closeBtn");
const header = document.getElementById("mainHeader");
const shopBtn = document.getElementById("shopBtn");
const mobileShop = document.getElementById("mobile-shop-menu")
const desktopShopMenu = document.getElementById("desktopShopMenu");

searchBtn.addEventListener("click",()=>{
    searchBar.classList.remove("hidden");
    header.classList.add("hidden");
    

});

closeBtn.addEventListener("click",()=>{
    searchBar.classList.add("hidden");
    header.classList.remove("hidden");
});

shopBtn.addEventListener("click", ()=>{
    if(window.innerWidth <768){
 mobileShop.classList.toggle("hidden");
    }else{
        desktopShopMenu.classList.toggle("hidden");
    }
});

// reset on resize
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    mobileShop.classList.add("hidden");
  }else{
    desktopShopMenu.classList.add("hidden");
  }
});


