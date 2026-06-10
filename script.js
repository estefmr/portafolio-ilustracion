/* ============================================= */
/* SCRIPT.JS - Portfolio Interactivity           */
/* ============================================= */

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById('nav-toggle');
const navLinksContainer = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
  navToggle.classList.toggle('open');
});

// Close menu when clicking a link
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
  });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);

// Add reveal class to elements
const revealSelectors = [
  '.gallery-item',
  '.process-step',
  '.stat-card',
  '.book-description-card',
  '.book-cover-wrap',
  '.about-content',
  '.contact-card',
  '.power-item',
  '.skill-tag',
  '.section-header',
];

revealSelectors.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
});

// ===== GALLERY FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    galleryItems.forEach((item, index) => {
      const category = item.dataset.category;

      if (filter === 'all' || category === filter) {
        item.classList.remove('hidden');
        item.style.animationDelay = `${index * 0.05}s`;
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => {
    lightboxImg.src = '';
  }, 300);
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ===== HANDLE IMG ERRORS =====
function handleImgError(img) {
  const wrap = img.closest('.gallery-img-wrap');
  if (!wrap) return;
  img.style.display = 'none';

  // Create placeholder if not exists
  if (!wrap.querySelector('.gallery-img-placeholder')) {
    const placeholder = document.createElement('div');
    placeholder.className = 'gallery-img-placeholder';

    // Assign an emoji based on alt text
    const alt = img.alt || '';
    let emoji = '🖼️';
    if (alt.toLowerCase().includes('gallo')) emoji = '🐓';
    else if (alt.toLowerCase().includes('ardilla')) emoji = '🐿️';
    else if (alt.toLowerCase().includes('serpiente')) emoji = '🐍';
    else if (alt.toLowerCase().includes('bosque')) emoji = '🌿';
    else if (alt.toLowerCase().includes('portada')) emoji = '📖';

    placeholder.innerHTML = `<span>${emoji}</span>`;
    wrap.prepend(placeholder);
  }
}

// ===== BOOK 3D TILT =====
const book3d = document.getElementById('book-3d');
const bookWrap = document.getElementById('book-cover-wrap');

if (bookWrap && book3d) {
  bookWrap.addEventListener('mousemove', (e) => {
    const rect = bookWrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    book3d.style.transform = `rotateY(${-10 + x * 25}deg) rotateX(${-y * 10}deg)`;
  });

  bookWrap.addEventListener('mouseleave', () => {
    book3d.style.transform = 'rotateY(-20deg)';
  });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== POWER BADGES INTERACTIVE =====
const powerBadges = document.querySelectorAll('.power-badge');
const powerMessages = {
  'badge-amor': '💛 El amor es la fuerza más poderosa del universo',
  'badge-med': '🌿 La meditación abre puertas a la paz interior',
  'badge-ener': '⚡ La energía positiva transforma todo a tu alrededor',
  'badge-mente': '🔮 Tu mente puede crear mundos maravillosos',
  'badge-crea': '🎨 La creatividad no tiene límites ni fronteras',
};

powerBadges.forEach(badge => {
  badge.setAttribute('title', powerMessages[badge.id] || '');
});

console.log('✦ Portafolio de Ilustración cargado correctamente ✦');
