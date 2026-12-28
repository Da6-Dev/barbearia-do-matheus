import "./tracking.ts";

// No celular, a barra de agendar só aparece depois que os botões da abertura saem da tela.
const bar = document.querySelector("[data-book-bar]");
const heroActions = document.querySelector("[data-hero-actions]");

if (bar && heroActions) {
  new IntersectionObserver(([entry]) => {
    const passed = entry && !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.toggleAttribute("data-visible", Boolean(passed));
  }).observe(heroActions);
}
