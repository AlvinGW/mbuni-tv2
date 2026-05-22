/* Fortune Films - About Page JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRevealAnimations();
  initCounters();
  initFooterReveal();
  initWhatsAppReveal();
});

/* ---------------------------------------------------
   Mobile Menu
--------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (!hamburger || !navLinks) return;

  function toggleMenu(forceClose = false) {
    const shouldClose = forceClose || navLinks.classList.contains('open');

    navLinks.classList.toggle('open', !shouldClose);
    hamburger.classList.toggle('active', !shouldClose);
    hamburger.innerHTML = !shouldClose
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  }

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.contains('open');
    toggleMenu(isOpen);
  });

  document.addEventListener('click', (e) => {
    const menuIsOpen = navLinks.classList.contains('open');
    const clickedOutside = !navLinks.contains(e.target) && !hamburger.contains(e.target);

    if (menuIsOpen && clickedOutside) {
      toggleMenu(true);
    }
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      toggleMenu(true);
    }
  });
}

/* ---------------------------------------------------
   Reveal Animations
--------------------------------------------------- */
function initRevealAnimations() {
  const revealItems = document.querySelectorAll('.reveal-item');

  if (!revealItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 0.06, 0.35)}s`;
    observer.observe(item);
  });
}

/* ---------------------------------------------------
   Counter Animation
--------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const statsSection = document.querySelector('.about-stats-section');

  if (!counters.length || !statsSection) return;

  let hasAnimated = false;

  function animateCounter(counter) {
    const target = Number(counter.dataset.target || 0);
    const duration = 1600;
    const startTime = performance.now();

    function update(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      counter.textContent = value;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counters.forEach(animateCounter);
      }
    });
  }, { threshold: 0.35 });

  observer.observe(statsSection);
}

/* ---------------------------------------------------
   Footer Reveal
--------------------------------------------------- */
function initFooterReveal() {
  const footer = document.querySelector('.footer');

  if (!footer) return;

  const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        footer.classList.add('in-view');
      }
    });
  }, { threshold: 0.2 });

  footerObserver.observe(footer);
}

/* ---------------------------------------------------
   Floating WhatsApp Reveal
--------------------------------------------------- */
function initWhatsAppReveal() {
  const whatsappBtn = document.querySelector('.whatsapp-float');
  const triggerElement = document.querySelector('footer') || document.body;

  if (!whatsappBtn || !triggerElement) return;

  const whatsappObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        whatsappBtn.classList.add('in-view');
      }
    });
  }, { threshold: 0.1 });

  whatsappObserver.observe(triggerElement);
}
