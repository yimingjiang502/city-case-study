(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return;

  const elements = document.querySelectorAll(
    'main h1, main h2, main p, main ul, main figcaption, main img:not(.urban-comparison img), .urban-comparison'
  );
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      observer.unobserve(element);
      element.style.removeProperty('opacity');
      if (reducedMotion.matches) return;
      element.animate(
        [{opacity: 0, translate: '0 -18px'}, {opacity: 1, translate: '0 0'}],
        {duration: 1450, delay: 120, fill: 'backwards', easing: 'ease-in-out'}
      );
    });
  }, {rootMargin: '0px 0px -' + Math.round(window.innerHeight * 0.18) + 'px 0px', threshold: 0});

  elements.forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
  });

  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    elements.forEach(element => element.style.removeProperty('opacity'));
  });
})();

