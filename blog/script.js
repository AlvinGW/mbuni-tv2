/* Fortune Films - Blog Starter Page JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRevealAnimations();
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
    toggleMenu(navLinks.classList.contains('open'));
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
  }, { threshold: 0.18 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 0.06, 0.35)}s`;
    observer.observe(item);
  });
}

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

function initBlogFilters() {
  const filterButtons = document.querySelectorAll('.category-card');
  const posts = document.querySelectorAll('.blog-post-card');

  if (!filterButtons.length || !posts.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      posts.forEach((post) => {
        const matches = filter === 'all' || post.dataset.category === filter;
        post.classList.toggle('hide', !matches);
      });
    });
  });
}

function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    const input = form.querySelector('input');

    if (!button || !input) return;

    button.innerHTML = 'Subscribed <i class="fa-solid fa-check"></i>';
    input.value = '';

    setTimeout(() => {
      button.innerHTML = 'Subscribe <i class="fa-solid fa-paper-plane"></i>';
    }, 2200);
  });
}

initBlogFilters();
initNewsletterForm();
