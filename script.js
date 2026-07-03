const track = document.querySelector("[data-carousel-track]");
const previousButton = document.querySelector("[data-carousel-prev]");
const nextButton = document.querySelector("[data-carousel-next]");

let currentIndex = 0;

function updateCarousel() {
  if (!track) return;

  const cards = Array.from(track.children);
  const maxIndex = cards.length - 1;
  currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

  cards.forEach((card, index) => {
    card.classList.toggle("is-active", index === currentIndex);
  });
}

previousButton?.addEventListener("click", () => {
  currentIndex -= 1;
  updateCarousel();
});

nextButton?.addEventListener("click", () => {
  const totalCards = track?.children.length || 0;
  currentIndex = currentIndex + 1 >= totalCards ? 0 : currentIndex + 1;
  updateCarousel();
});

window.addEventListener("resize", updateCarousel);
updateCarousel();
