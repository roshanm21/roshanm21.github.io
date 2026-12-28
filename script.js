// =====================================================================
// ROSHx portfolio — interactions
// =====================================================================
// Mobile menu · contact dialog · 3D cursor tilt on cards · hero letter
// reveal · scroll reveal · scroll-progress bar · ink-wipe page transition
// IMPORTANT: the tilt sets --rx / --ry / --sc, which must match style.css.
// =====================================================================

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// -------- MOBILE MENU ------------------------------------------------
const menuButton = document.querySelector('.menu-button');
const mainNav = document.getElementById('main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

// -------- CONTACT DIALOG ---------------------------------------------
const contactDialog = document.querySelector('.contact-dialog');
const contactButtons = document.querySelectorAll('[data-open-contact]');
const contactClose = document.querySelector('.contact-close');

contactButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    contactDialog?.showModal();
    mainNav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});
contactClose?.addEventListener('click', () => contactDialog?.close());
contactDialog?.addEventListener('click', (e) => {
  if (e.target === contactDialog) contactDialog.close();
});

// -------- HERO LETTER SPLIT ------------------------------------------
// Each letter gets its own clipping wrapper so the title can still wrap
// between words. Spaces stay real spaces (line can break there).
document.querySelectorAll('[data-splittext]').forEach((el) => {
  const text = el.textContent;
  el.textContent = '';
  const words = text.split(' ');
  let charIndex = 0;

  words.forEach((word, wi) => {
    // One nowrap container per word so its letters never split across lines.
    const wordSpan = document.createElement('span');
    wordSpan.className = 'split-word';

    [...word].forEach((char) => {
      const wrap = document.createElement('span');
      wrap.className = 'split-wrap';
      const inner = document.createElement('span');
      inner.className = 'split-char';
      inner.textContent = char;
      inner.style.animationDelay = `${100 + charIndex * 35}ms`;
      charIndex++;
      wrap.appendChild(inner);
      wordSpan.appendChild(wrap);
    });

    el.appendChild(wordSpan);
    // Breakable space between words (lets the line wrap only here).
    if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
});

// -------- SCROLL REVEAL ----------------------------------------------
if ('IntersectionObserver' in window && !prefersReduced) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));
} else {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in-view'));
}

// -------- SCROLL PROGRESS BAR ----------------------------------------
const progressBar = document.querySelector('.scroll-progress');
if (progressBar) {
  const updateProgress = () => {
    const h = document.documentElement;
    const scrollTop = h.scrollTop || document.body.scrollTop;
    const scrollHeight = h.scrollHeight - h.clientHeight;
    const pct = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
    progressBar.style.transform = `scaleX(${pct})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

// -------- 3D CURSOR TILT ON PROJECT CARDS ----------------------------
// Uses pointer events + (hover: hover) so it reliably runs on any device
// with a mouse/trackpad, and stays off on pure touch screens.
const canHover = window.matchMedia('(hover: hover)').matches;

if (canHover && !prefersReduced) {
  const MAX_TILT = 12;    // degrees of rotation at the card edges
  const MAX_SCALE = 1.05; // slight grow on hover

  document.querySelectorAll('.project').forEach((card) => {
    card.addEventListener('pointerenter', () => {
      card.classList.add('tilt-active');
    });

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;  // -0.5 .. 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * MAX_TILT).toFixed(2);
      const ry = (px * MAX_TILT).toFixed(2);
      // Full transform written inline with its own perspective — does not
      // depend on any CSS variable names or on the grid's perspective.
      card.style.transform =
        `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${MAX_SCALE})`;
    });

    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilt-active');
      card.style.transform = '';  // reset to the stylesheet (no transform)
    });
  });
}

// -------- PAGE TRANSITION (ink wipe) ---------------------------------
// Click a [data-page-transition] link -> dark circle expands from the
// click origin, then navigates. The target page runs .page-enter.
document.querySelectorAll('[data-page-transition]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href) return;
    if (
      e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1 ||
      link.target === '_blank' || href.startsWith('#') ||
      (href.startsWith('http') && !href.includes(location.hostname))
    ) return;

    e.preventDefault();

    const rect = link.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    const overlay = document.createElement('div');
    overlay.className = 'page-transition';
    overlay.style.setProperty('--origin-x', `${originX}px`);
    overlay.style.setProperty('--origin-y', `${originY}px`);
    document.body.appendChild(overlay);

    requestAnimationFrame(() => overlay.classList.add('active'));

    setTimeout(() => { window.location.href = href; }, 820);
  });
});
