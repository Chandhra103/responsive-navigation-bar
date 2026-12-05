const menuToggle = document.querySelector('.menu-toggle');
const navPanel = document.querySelector('.nav-panel');
const navLinks = document.querySelectorAll('.nav-link');
const desktopQuery = window.matchMedia('(min-width: 761px)');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  navPanel.classList.toggle('is-open', open);
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    setMenu(false);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  const clickedInsideMenu = navPanel.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);
  if (!clickedInsideMenu && !clickedToggle) setMenu(false);
});

desktopQuery.addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});
