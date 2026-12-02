(() => {
  'use strict';

  /* 1. Navigation Drawer Toggle */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* 2. Centerpiece Tilted Court Gallery Slider */
  const slides = [
    {
      src: 'banner/banner4.jpg',
      alt: 'Two yellow padel balls next to the white court line and black net',
      title: 'Panoramic Blue Turf',
      sub: 'Pro-grade surface & 12mm tempered glass',
    },
    {
      src: 'banner/banenr2.jpg',
      alt: 'Overhead view of two padel rackets and padel balls on a blue court',
      title: 'Match-Ready Equipment',
      sub: 'Carbon rackets & fresh pressurized balls at reception',
    },
    {
      src: 'banner/banner3.jpg',
      alt: 'Padel racket and ball on court under bright evening floodlights',
      title: 'Evening Floodlit Play',
      sub: 'Glare-free LED lighting for clear night rallies',
    },
    {
      src: 'banner/banner1.jpg',
      alt: 'Close-up of a yellow padel ball resting on the diagonal white court line',
      title: 'Built for Every Rally',
      sub: 'Crisp court markings & consistent ball bounce',
    },
  ];

  const imgEl = document.getElementById('spotlight-img');
  const titleEl = document.getElementById('spotlight-title');
  const subEl = document.getElementById('spotlight-sub');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const dots = Array.from(document.querySelectorAll('#slide-dots .dot'));
  let currentIndex = 0;

  const renderSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    const item = slides[currentIndex];
    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (subEl) subEl.textContent = item.sub;
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentIndex);
    });
  };

  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-index'));
      if (!Number.isNaN(idx)) renderSlide(idx);
    });
  });

  /* 3. Copy-to-Clipboard with Accessible Toast */
  const toast = document.getElementById('copy-toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.getAttribute('data-copy');
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard');
      } catch {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        showToast('Copied to clipboard');
      }
    });
  });
})();
