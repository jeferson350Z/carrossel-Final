window.addEventListener('DOMContentLoaded', () => {
  cards.forEach((card, index) => {
    const angle = angleStep * index;
    card.style.transform = `rotateY(${angle}deg) translateZ(500px)`; // centralizado
  });
});

function rotateCarousel(direction) {
  currentAngle += angleStep * direction;
  if (currentAngle >= 360) currentAngle = 0;
  if (currentAngle < 0) currentAngle = 360 - angleStep;
  carousel.style.transform = `rotateY(${currentAngle}deg)`; // sem translateZ no container
}
