import "./tracking.ts";

// Listas de preço: fechadas no celular, sempre abertas do tablet para cima.
const wide = window.matchMedia("(width >= 48rem)");
const priceGroups = document.querySelectorAll<HTMLDetailsElement>("[data-price-group]");

function syncPriceGroups() {
  for (const group of priceGroups) {
    group.open = wide.matches;
    const summary = group.querySelector("summary");
    if (summary) summary.tabIndex = wide.matches ? -1 : 0;
  }
}

syncPriceGroups();
wide.addEventListener("change", syncPriceGroups);

// Barra de agendar do celular: aparece depois da abertura e some quando
// já existe um botão de agendar na tela, para nunca mostrar dois iguais.
const bar = document.querySelector("[data-book-bar]");
const heroActions = document.querySelector("[data-hero-actions]");

if (bar && heroActions) {
  const inPage = document.querySelectorAll("main .actions .button-book");
  const visible = new Set<Element>();
  let pastHero = false;

  // Desconta a barra do topo, que cobre os primeiros 56px da tela.
  const options = { rootMargin: "-56px 0px 0px" };
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (target === heroActions) pastHero = !isIntersecting && boundingClientRect.top < 56;
      else if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    bar.toggleAttribute("data-visible", pastHero && visible.size === 0);
  }, options);

  observer.observe(heroActions);
  for (const button of inPage) observer.observe(button);
}
