console.log("Funngro Revamp Loaded Successfully");

const cards = document.querySelectorAll('.card, .step-card, .category-card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.03)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
  });
});