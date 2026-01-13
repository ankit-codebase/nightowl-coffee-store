const searchBtn = document.getElementById("searchBtn");
const searchBar = document.getElementById("searchBar");
const closeBtn = document.getElementById("closeBtn");
const header = document.getElementById("mainHeader");
const shopBtn = document.getElementById("shopBtn");
const mobileShop = document.getElementById("mobile-shop-menu")
const desktopShopMenu = document.getElementById("desktopShopMenu");
const arrow = document.getElementById("arrow");

searchBtn.addEventListener("click",()=>{
    searchBar.classList.remove("hidden");
    header.classList.add("hidden");
    

});

closeBtn.addEventListener("click",()=>{
    searchBar.classList.add("hidden");
    header.classList.remove("hidden");
});

// Shop MENU
shopBtn.addEventListener("click", ()=>{
  const isMobile =window.innerWidth <768;
    if(isMobile){
 mobileShop.classList.toggle("hidden");

  const isOpen = !mobileShop.classList.contains("hidden");
    arrow.textContent = isOpen ? "▲" : "▼";

    }else{
        desktopShopMenu.classList.toggle("hidden");
          const isOpen = !desktopShopMenu.classList.contains("hidden");
    arrow.textContent = isOpen ? "▲" : "▼";
    }
});

// reset on resize
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    mobileShop.classList.add("hidden");
    arrow.textContent = "▼";
  }else{
    desktopShopMenu.classList.add("hidden");
    arrow.textContent = "▼";
  }
});


