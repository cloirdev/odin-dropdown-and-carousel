const sidebarItems = document.querySelectorAll("a");
const buttons = document.querySelectorAll("[data-carousel-button]");
const slides = document.querySelector("[data-slides]");
const dotsContainer = document.querySelector("[data-carousel-dots]");

let carouselInterval;

const slideChildren = [...slides.children];
slideChildren.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.classList.add("carousel-dot");
  dot.dataset.index = index;
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".carousel-dot");

function updateDots(newIndex) {
  dots.forEach((dot) => {
    dot.classList.remove("active-dot");
  });
  dots[newIndex].classList.add("active-dot");
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const newIndex = parseInt(dot.dataset.index);

    changeSlide(newIndex);
  });
});

function changeSlide(newIndex) {
  const activeSlide = slides.querySelector("[data-active]");

  slides.children[newIndex].dataset.active = true;
  delete activeSlide.dataset.active;

  updateDots(newIndex);
  startCarousel();
}

function startCarousel() {
  clearInterval(carouselInterval);
  carouselInterval = setInterval(() => {
    const activeSlide = slides.querySelector("[data-active]");
    let newIndex = [...slides.children].indexOf(activeSlide) + 1;
    if (newIndex >= slideChildren.length) newIndex = 0;

    changeSlide(newIndex);
  }, 5000);
}

startCarousel();
updateDots(0);

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const offset = button.dataset.carouselButton === "next" ? 1 : -1;
    const activeSlide = slides.querySelector("[data-active]");
    let newIndex = [...slides.children].indexOf(activeSlide) + offset;
    if (newIndex < 0) newIndex = slides.children.length - 1;
    if (newIndex >= slides.children.length) newIndex = 0;

    changeSlide(newIndex);
  });
});
