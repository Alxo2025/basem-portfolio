// Dark / Light Mode Toggle
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  if(document.body.classList.contains("light")){
    toggle.textContent = "🌙";
  } else {
    toggle.textContent = "☀️";
  }
});

// Language Toggle AR/EN
const langToggle = document.getElementById("langToggle");
langToggle.addEventListener("click", () => {
  document.body.classList.toggle("arabic");
  if(document.body.classList.contains("arabic")){
    document.documentElement.lang = "ar";
    document.body.style.direction = "rtl";
  } else {
    document.documentElement.lang = "en";
    document.body.style.direction = "ltr";
  }
});

// Fade-in animations on scroll
const faders = document.querySelectorAll(".fade");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

faders.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  observer.observe(el);
});