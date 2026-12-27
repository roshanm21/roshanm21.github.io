// Minimal script — handles menu toggle and contact dialog only.
// Project cards are now real <a> links, so no JS needed for navigation (better for SEO).

// ========== MENU TOGGLE (mobile) ==========
const menuButton = document.querySelector('.menu-button');
const mainNav = document.getElementById('main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

// Close menu when any nav link is clicked
mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

// ========== CONTACT DIALOG ==========
const contactDialog = document.querySelector('.contact-dialog');
const contactButtons = document.querySelectorAll('[data-open-contact]');
const contactClose = document.querySelector('.contact-close');

contactButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    contactDialog?.showModal();
    // close mobile menu if open
    mainNav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

contactClose?.addEventListener('click', () => contactDialog?.close());

// Click outside the dialog body to close it
contactDialog?.addEventListener('click', (e) => {
  if (e.target === contactDialog) contactDialog.close();
});
