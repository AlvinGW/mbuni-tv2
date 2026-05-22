/* Fortune Films - Shared Homepage JavaScript
   Fixed to avoid duplicate variable names and errors when some sections are missing.
*/

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeroSlideshow();
  initAboutAnimation();
  initServicesAnimation();
  initGalleryCarousel();
  initBlogAnimations();
  initTestimonialsCarousel();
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
   Hero Slideshow
--------------------------------------------------- */
function initHeroSlideshow() {
  const heroSlides = document.querySelectorAll('.hero-slideshow .slide');

  if (!heroSlides.length) return;

  let currentHeroSlide = 0;
  const slideInterval = 6000;

  heroSlides[currentHeroSlide].classList.add('active');

  if (heroSlides.length <= 1) return;

  setInterval(() => {
    heroSlides[currentHeroSlide].classList.remove('active');
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    heroSlides[currentHeroSlide].classList.add('active');
  }, slideInterval);
}

/* ---------------------------------------------------
   About Section Animation
--------------------------------------------------- */
function initAboutAnimation() {
  const aboutSectionEl = document.querySelector('.about-us-section');

  if (!aboutSectionEl) return;

  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('active', entry.isIntersecting);
    });
  }, { threshold: 0.1 });

  aboutObserver.observe(aboutSectionEl);
}

/* ---------------------------------------------------
   Services Section Animation
--------------------------------------------------- */
function initServicesAnimation() {
  const servicesTitle = document.querySelector('.services-title');
  const servicesLine = document.querySelector('.services-accent-line');
  const servicesSubtitle = document.querySelector('.services-subtitle');
  const servicesItems = document.querySelectorAll('.services-list li');
  const servicesImage = document.querySelector('.services-video');

  if (!servicesTitle || !servicesLine || !servicesSubtitle || !servicesImage) return;

  const servicesObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const inView = entry.isIntersecting;

      servicesTitle.classList.toggle('in-view', inView);
      servicesLine.classList.toggle('in-view-line', inView);
      servicesSubtitle.classList.toggle('in-view', inView);
      servicesImage.classList.toggle('in-view', inView);

      servicesItems.forEach((item, index) => {
        if (inView) {
          setTimeout(() => item.classList.add('in-view'), index * 150);
        } else {
          item.classList.remove('in-view');
        }
      });
    });
  }, { threshold: 0.3 });

  servicesObserver.observe(servicesTitle);
  servicesObserver.observe(servicesImage);
}

/* ---------------------------------------------------
   Gallery Carousel
--------------------------------------------------- */
function initGalleryCarousel() {
  const track = document.querySelector('.carousel-track');
  const gallerySlides = Array.from(document.querySelectorAll('.carousel-slide'));
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const accent = document.querySelector('.gallery-accent-line');

  if (!track || !gallerySlides.length || !prevBtn || !nextBtn) return;

  let slidesPerView = getSlidesPerView();
  let currentIndex = 0;
  let autoTimer = null;
  const autoInterval = 3000;

  function getSlidesPerView() {
    const width = window.innerWidth;
    if (width <= 600) return 1;
    if (width <= 992) return 2;
    return 3;
  }

  function moveTo(index) {
    slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, gallerySlides.length - slidesPerView);
    currentIndex = Math.max(0, Math.min(index, maxIndex));

    const slideWidth = gallerySlides[0].getBoundingClientRect().width + 14;
    track.style.transform = `translateX(${-slideWidth * currentIndex}px)`;
  }

  function next() {
    const maxIndex = Math.max(0, gallerySlides.length - slidesPerView);
    moveTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }

  function prev() {
    moveTo(currentIndex - 1);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(next, autoInterval);
  }

  function setSlideWidths() {
    slidesPerView = getSlidesPerView();
    document.documentElement.style.setProperty('--gallery-slide-width', `${100 / slidesPerView}%`);
    moveTo(currentIndex);
  }

  let startX = 0;
  let isDragging = false;

  track.addEventListener('touchstart', (e) => {
    stopAuto();
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    if (!isDragging) return;

    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;
    isDragging = false;

    if (Math.abs(diff) > 40) {
      diff < 0 ? next() : prev();
    }

    startAuto();
  }, { passive: true });

  nextBtn.addEventListener('click', () => {
    next();
    startAuto();
  });

  prevBtn.addEventListener('click', () => {
    prev();
    startAuto();
  });

  window.addEventListener('resize', setSlideWidths);

  setSlideWidths();
  startAuto();

  if (accent) {
    setTimeout(() => {
      accent.style.width = '80px';
    }, 250);
  }
}

/* ---------------------------------------------------
   Blog Animations
--------------------------------------------------- */
function initBlogAnimations() {
  const elementsToAnimate = document.querySelectorAll(
    '.blog-header, .blog-accent-line, .blog-subtitle, .featured-blog, .blog-card'
  );

  if (!elementsToAnimate.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('show', entry.isIntersecting);
    });
  }, { threshold: 0.2 });

  elementsToAnimate.forEach((el) => observer.observe(el));

  document.querySelectorAll('.blog-card').forEach((card, index) => {
    card.style.transitionDelay = `${0.15 * index}s`;
  });

  const floatingIcon = document.querySelector('.blog-floating-icon');

  if (floatingIcon) {
    floatingIcon.addEventListener('mouseenter', () => {
      floatingIcon.style.transition = '0.4s ease';
      floatingIcon.style.transform = 'scale(1.1)';
      floatingIcon.style.color = 'rgba(193, 18, 31, 0.25)';
    });

    floatingIcon.addEventListener('mouseleave', () => {
      floatingIcon.style.transform = 'scale(1)';
      floatingIcon.style.color = 'rgba(0, 31, 84, 0.12)';
    });
  }
}

/* ---------------------------------------------------
   Testimonials Carousel
--------------------------------------------------- */
function initTestimonialsCarousel() {
  const track = document.querySelector('.t-track');
  const testimonialSlides = Array.from(document.querySelectorAll('.t-slide'));
  const prevBtn = document.querySelector('.t-btn.prev');
  const nextBtn = document.querySelector('.t-btn.next');
  const header = document.querySelector('.testimonials-header');
  const accent = document.querySelector('.testimonials-accent');

  if (!track || !testimonialSlides.length || !prevBtn || !nextBtn) return;

  let slidesPerView = getSlidesPerView();
  let currentIndex = 0;
  let timer = null;
  const autoInterval = 5000;

  function getSlidesPerView() {
    const width = window.innerWidth;
    if (width >= 992) return 3;
    if (width >= 600) return 2;
    return 1;
  }

  function moveTo(index) {
    slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, testimonialSlides.length - slidesPerView);
    currentIndex = Math.max(0, Math.min(index, maxIndex));

    const slideWidth = testimonialSlides[0].getBoundingClientRect().width + 18;
    track.style.transform = `translateX(${-slideWidth * currentIndex}px)`;
  }

  function next() {
    const maxIndex = Math.max(0, testimonialSlides.length - slidesPerView);
    moveTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }

  function prev() {
    moveTo(currentIndex - 1);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, autoInterval);
  }

  nextBtn.addEventListener('click', () => {
    next();
    startAuto();
  });

  prevBtn.addEventListener('click', () => {
    prev();
    startAuto();
  });

  let startX = 0;
  let isDragging = false;

  track.addEventListener('touchstart', (e) => {
    stopAuto();
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    if (!isDragging) return;

    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;
    isDragging = false;

    if (Math.abs(diff) > 40) {
      diff < 0 ? next() : prev();
    }

    startAuto();
  }, { passive: true });

  if (header) {
    const headerObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          header.classList.add('show');
          if (accent) accent.classList.add('show');
          startAuto();
        } else {
          header.classList.remove('show');
          if (accent) accent.classList.remove('show');
          stopAuto();
        }
      });
    }, { threshold: 0.25 });

    headerObserver.observe(header);
  }

  window.addEventListener('resize', () => moveTo(currentIndex));

  moveTo(currentIndex);
  startAuto();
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
