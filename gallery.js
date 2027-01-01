// Keep swiping and native keyboard scrolling available alongside the buttons.
(function () {
  const gallery = document.getElementById('screenshots');
  const controls = document.querySelector('.gallery-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const images = [...gallery.querySelectorAll('img')];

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

  // One modal per gallery. The original strip still works without JavaScript.
  const viewer = document.createElement('dialog');
  viewer.className = 'screenshot-viewer';
  viewer.setAttribute('aria-label', 'Full-screen screenshots');
  viewer.innerHTML = `
    <button type="button" class="viewer-close" aria-label="Close screenshot viewer" autofocus>
      <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg>
    </button>
    <img draggable="false" alt="" />
    <button type="button" class="viewer-prev" aria-label="Previous screenshot">
      <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
    </button>
    <span role="status" aria-atomic="true"></span>
    <button type="button" class="viewer-next" aria-label="Next screenshot">
      <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
    </button>`;
  document.body.append(viewer);
  const fullImage = viewer.querySelector('img');
  const counter = viewer.querySelector('[role="status"]');
  let index = 0;

  function show(number) {
    index = (number + images.length) % images.length;
    const image = images[index];
    fullImage.src = image.src;
    fullImage.alt = image.alt;
    counter.textContent = `${index + 1} / ${images.length}`;

    // Show the cached thumbnail while the higher-resolution capture loads.
    if (image.dataset.full) {
      const large = new Image();
      large.onload = () => {
        if (images[index] === image) fullImage.src = large.src;
      };
      large.src = image.dataset.full;
    }
  }

  images.forEach((image, position) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', `${image.alt} (open full screen)`);
    image.replaceWith(button);
    button.append(image);
    button.addEventListener('click', () => {
      show(position);
      viewer.showModal();
    });
  });

  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.viewer-prev').addEventListener('click', () => show(index - 1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => show(index + 1));
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
  });

  // Keep taps on the backdrop distinct from horizontal swipes across it.
  let start;
  viewer.addEventListener('pointerdown', event => {
    start = null;
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    start = event;
    event.target.setPointerCapture(event.pointerId);
  });
  viewer.addEventListener('pointercancel', () => { start = null; });
  viewer.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    const backdrop = start.target === viewer;
    start = null;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.25)) {
      show(index + (dx < 0 ? 1 : -1));
    } else if (backdrop && Math.hypot(dx, dy) < 8) {
      viewer.close();
    }
  });
  updateControls();
})();
