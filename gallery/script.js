/* Fortune Films - Gallery Page JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRevealAnimations();
  initGalleryFilter();
  initLightbox();
  initVideoModal();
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
    const clickedOutside = !navLinks.contains(event.target) && !hamburger.contains(event.target);
    if (navLinks.classList.contains('open') && clickedOutside) toggleMenu(true);
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) toggleMenu(true);
  });
}

function initRevealAnimations() {
  const revealItems = document.querySelectorAll('.reveal-item');
  if (!revealItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 0.035, 0.28)}s`;
    observer.observe(item);
  });
}

function initGalleryFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.gallery-card');

  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      buttons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightboxImage');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  const cards = Array.from(document.querySelectorAll('.gallery-card'));

  if (!lightbox || !image || !cards.length) return;

  let activeIndex = 0;

  function visibleCards() {
    return cards.filter((card) => !card.classList.contains('is-hidden'));
  }

  function openLightbox(card) {
    const currentCards = visibleCards();
    activeIndex = Math.max(currentCards.indexOf(card), 0);

    const img = currentCards[activeIndex].querySelector('img');
    image.src = img.getAttribute('src');
    image.alt = img.getAttribute('alt') || 'Fortune Films gallery image';

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    image.src = '';
    document.body.style.overflow = '';
  }

  function moveImage(direction) {
    const currentCards = visibleCards();
    if (!currentCards.length) return;

    activeIndex = (activeIndex + direction + currentCards.length) % currentCards.length;
    const img = currentCards[activeIndex].querySelector('img');
    image.src = img.getAttribute('src');
    image.alt = img.getAttribute('alt') || 'Fortune Films gallery image';
  }

  cards.forEach((card) => {
    const openBtn = card.querySelector('.gallery-open');
    if (openBtn) {
      openBtn.addEventListener('click', () => openLightbox(card));
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => moveImage(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => moveImage(1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;

    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') moveImage(-1);
    if (event.key === 'ArrowRight') moveImage(1);
  });
}

function initVideoModal() {
  const modal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideo');
  const closeBtn = document.querySelector('.video-close');
  const videoCards = document.querySelectorAll('.video-card');

  if (!modal || !modalVideo || !videoCards.length) return;

  function openVideo(src) {
    if (!src) return;

    modalVideo.src = src;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const playPromise = modalVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }

  function closeVideo() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    document.body.style.overflow = '';
  }

  videoCards.forEach((card) => {
    const btn = card.querySelector('.play-video');
    if (!btn) return;

    btn.addEventListener('click', () => {
      openVideo(card.dataset.video);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeVideo);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeVideo();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeVideo();
  });
}

function initFooterReveal() {
  const footerItems = document.querySelectorAll('.fade-stagger');
  if (!footerItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.12 });

  footerItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 0.08, 0.4)}s`;
    observer.observe(item);
  });
}

function initWhatsAppReveal() {
  const whatsApp = document.querySelector('.whatsapp-float');
  if (!whatsApp) return;

  setTimeout(() => whatsApp.classList.add('show'), 700);
}
