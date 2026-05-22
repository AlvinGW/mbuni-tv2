/* Fortune Films - Services Page JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRevealAnimations();
  initFaqAccordion();
  initFooterReveal();
  initWhatsAppReveal();
});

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

  hamburger.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = navLinks.classList.contains('open');
    toggleMenu(isOpen);
  });

  document.addEventListener('click', (event) => {
    const menuIsOpen = navLinks.classList.contains('open');
    const clickedOutside = !navLinks.contains(event.target) && !hamburger.contains(event.target);

    if (menuIsOpen && clickedOutside) {
      toggleMenu(true);
    }
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      toggleMenu(true);
    }
  });
}

function initRevealAnimations() {
  const revealItems = document.querySelectorAll('.reveal-item');
  if (!revealItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 0.05, 0.35)}s`;
    observer.observe(item);
  });
}

function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) otherItem.classList.remove('active');
      });
      item.classList.toggle('active');
    });
  });
}

function initFooterReveal() {
  const footer = document.querySelector('.footer');
  if (!footer) return;

  const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) footer.classList.add('in-view');
    });
  }, { threshold: 0.2 });

  footerObserver.observe(footer);
}

function initWhatsAppReveal() {
  const whatsappBtn = document.querySelector('.whatsapp-float');
  const triggerElement = document.querySelector('footer') || document.body;
  if (!whatsappBtn || !triggerElement) return;

  const whatsappObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) whatsappBtn.classList.add('in-view');
    });
  }, { threshold: 0.1 });

  whatsappObserver.observe(triggerElement);
}
