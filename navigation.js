// Menu links remain in the page when JavaScript is disabled.
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
const header = menu.closest('header');
const mobile = window.matchMedia('(max-width: 760px)');

// Only the homepage links to sections within the current document.
const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')];
if (sectionLinks.length) {
  function updateCurrentSection() {
    const current = sectionLinks.find(link => link.hash === location.hash) || sectionLinks[0];
    for (const link of sectionLinks) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  updateCurrentSection();
  window.addEventListener('hashchange', updateCurrentSection);
}

function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
}

menu.hidden = false;
setMenuOpen(false);
mobile.addEventListener('change', () => setMenuOpen(false));
menu.addEventListener('click', () => {
  setMenuOpen(nav.hidden);
  if (!nav.hidden) nav.querySelector('a').focus({ preventScroll: true });
});
nav.addEventListener('click', () => setMenuOpen(false));
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenuOpen(false);
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    setMenuOpen(false);
    menu.focus();
  }
});
