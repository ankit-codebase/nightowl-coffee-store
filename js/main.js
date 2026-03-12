document.addEventListener("DOMContentLoaded",()=>{
    const track = document.getElementById("sliderTrack");
    const dots = document.querySelectorAll(".dot");

// hero section slides
    const slides = [
  {
    href: "/hero",
    img: "assets/Xpresso_hero_updated1.jpg",
  },
  {
 href:"product.html?id=6",
    img: "assets/Instant_Hero_Mobile2.jpg",
  },
  {
    href: "/hero",
    img: "assets/Mobile_Matcha_Hero_Banner3.jpg",
  },
  {
    href: "/hero",
    img: "assets/Instant_Hero_Mobile_4.jpg",
  },
  {
    href: "/hero",
    img: "assets/Hero_banner_combo_Mobile5.jpg",
  },
];


//create slides
slides.forEach(slide=>{
const a = document.createElement("a");
a.href= slide.href;
a.className = "block min-w-full h-full";

const img = document.createElement("img");
img.src = slide.img;
img.alt ="Hero Banner";
img.className = " relative w-full h-full object-cover inset-0";

a.appendChild(img);
track.appendChild(a);
})


    if(!track || dots.length === 0) return;

    const slide = track.children;
    const totalSlides = slides.length;
    let currentIndex = 0;
    let interval;

    function goToSlide(index){
        track.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach((dot,i)=>{
            dot.classList.toggle("opacity-100", i === index);
            dot.classList.toggle("opacity-50", i !== index);
        });
    }

    function nextSlide(){
currentIndex = (currentIndex +1) %totalSlides;
goToSlide(currentIndex)
    }
    
    //Auto slide
    interval = setInterval(nextSlide,3000);

     // Dot click support
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      goToSlide(currentIndex);

      // reset timer
      clearInterval(interval);
      interval = setInterval(nextSlide, 3000);
    });
  });
});




const tabs = document.querySelectorAll(".tab-btn");
const Panels = document.querySelectorAll(".tab-panel");

tabs.forEach(tab =>{
  tab.addEventListener("click",()=>{
    tabs.forEach(t => t.classList.remove("active-tab"));
    Panels.forEach(p=> p.classList.add("hidden"));

    tab.classList.add("active-tab");
    document.getElementById(tab.dataset.tab).classList.remove("hidden")
  });
});


const tracker = document.getElementById("RevproductSlider");
const slider = tracker.children;
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index = 0;
const totalsliders = slider.length;
let autoslider;

function updateSlider(index){
  tracker.style.transform = `translateX(-${index*100}%)`;
}

nextBtn.addEventListener("click", ()=>{
  index = (index + 1)%totalsliders
  updateSlider(index);
});

prevBtn.addEventListener("click", ()=>{
  index = (index - 1 + totalsliders) % totalsliders
  updateSlider();
});

autoslider = setInterval(()=>{
  index= (index + 1) % totalsliders;
  updateSlider(index);
},3000);

