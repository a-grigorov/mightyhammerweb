// Keep swiping and native keyboard scrolling available alongside the buttons.
(function () {
  const gallery = document.getElementById('screenshots');
  const controls = document.querySelector('.gallery-controls');
  const [previous, next] = controls.querySelectorAll('button');

  function updateControls() {
    const end = gallery.scrollWidth - gallery.clientWidth;
    controls.hidden = end <= 0;
    previous.disabled = gallery.scrollLeft <= 1;
    next.disabled = gallery.scrollLeft >= end - 1;
  }

  function move(direction) {
    const [first, second] = gallery.children;
    const step = second.offsetLeft - first.offsetLeft;
    gallery.scrollBy({ left: direction * step });
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  gallery.addEventListener('scroll', updateControls);
  window.addEventListener('resize', updateControls);
  updateControls();
})();
