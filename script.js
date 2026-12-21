const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".nav-dot")];
const nextButton = document.getElementById("nextButton");
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  nextButton.textContent = currentSlide === slides.length - 1 ? "↺" : "›";
}

dots.forEach(dot => {
  dot.addEventListener("click", () => showSlide(Number(dot.dataset.target)));
});

nextButton.addEventListener("click", () => showSlide(currentSlide + 1));

document.getElementById("slides").addEventListener("click", () => showSlide(currentSlide + 1));

const targetDate = new Date("2027-01-08T19:00:00").getTime();

function updateCountdown() {
  const remaining = Math.max(0, targetDate - Date.now());
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
