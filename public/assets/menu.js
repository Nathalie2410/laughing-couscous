'use strict';
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
const mobile = window.matchMedia('(max-width: 700px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  links.hidden = mobile.matches && !open;
}

function syncLayout() {
  const wasInMenu = links.contains(document.activeElement);
  toggle.hidden = !mobile.matches;
  setMenu(false);
  if (mobile.matches && wasInMenu) toggle.focus();
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!mobile.matches || !link) return;
  setMenu(false);
  if (link.hash) {
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) destination.focus({ preventScroll: true });
  } else {
    toggle.focus();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
mobile.addEventListener('change', syncLayout);
syncLayout();
