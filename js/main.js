document.addEventListener("DOMContentLoaded",()=>{
    const track = document.getElementById("sliderTrack");
    const dots = document.querySelectorAll(".dot");

    if(!track || dots.length === 0) return;

    const slides = track.children;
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

