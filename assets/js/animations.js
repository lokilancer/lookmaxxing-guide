export function initAnimations() {
  const cards = document.querySelectorAll('.pillar-card, .diagram-card, .exercise-card');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  cards.forEach((card) => {
    card.classList.add('reveal');
    observer.observe(card);
  });
}
