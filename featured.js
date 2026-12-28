// Manual carousel. The first game and the full catalog work without JavaScript.
(() => {
  const hero = document.querySelector('.featured');
  const slides = hero.querySelectorAll('.slide');
  const controls = hero.querySelector('.feature-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const dots = controls.querySelectorAll('.pagination button');
  let index = 0;

  function showGame(number) {
    const target = (number + slides.length) % slides.length;
    if (target === index) return;
    const restoreFocus = slides[index].contains(document.activeElement);
    slides[index].hidden = true;
    dots[index].removeAttribute('aria-current');
    index = target;
    slides[index].classList.add('revealed');
    slides[index].hidden = false;
    dots[index].setAttribute('aria-current', 'true');
    if (restoreFocus) slides[index].querySelector('a').focus({ preventScroll: true });
  }

  previous.addEventListener('click', () => showGame(index - 1));
  next.addEventListener('click', () => showGame(index + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showGame(i)));
  hero.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') showGame(index - 1);
    if (event.key === 'ArrowRight') showGame(index + 1);
  });

  let start;
  hero.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  hero.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(50, 1.5 * Math.abs(dy))) {
      showGame(index + (dx < 0 ? 1 : -1));
    }
  });
  controls.hidden = false;
})();
