// src/main.js
import { renderHome } from './pages/home.js';
import { renderAbout } from './pages/about.js';
import { renderMagicMoments } from './pages/magic-moments.js';
import { renderCounselling } from './pages/counselling.js';
import { renderServices } from './pages/services.js';
import { renderOnlineTraining } from './pages/online-training.js';

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  setupRouter();
  setupMobileNav();
  setupHeaderScroll();
  
  // Smooth loader exit
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    const app = document.getElementById('app');
    loader.classList.add('fade-out');
    app.style.display = 'block';
    setTimeout(() => {
      loader.style.display = 'none';
      initAnimations();
    }, 600);
  }, 1000);
}

function setupRouter() {
  window.addEventListener('popstate', handleRoute);
  handleRoute();
  
  document.body.addEventListener('click', e => {
    if (e.target.matches('[data-link]') || e.target.closest('[data-link]')) {
      const link = e.target.matches('[data-link]') ? e.target : e.target.closest('[data-link]');
      if (link.hostname === window.location.hostname && !link.hash) {
        e.preventDefault();
        navigateTo(link.href);
      }
    }
  });
}

const routes = {
  '/': {
    render: renderHome,
    title: 'SUPERBHUMANS | Best Personality Development & Communication Skills Training in India',
    desc: 'Premium personality development courses, communication skills training, public speaking classes, and leadership training programs by SUPERBHUMANS.'
  },
  '/about': {
    render: renderAbout,
    title: 'About SUPERBHUMANS | Our Story & Training Programs',
    desc: 'Learn about SUPERBHUMANS — India\'s fastest-growing coaching company forging champions through experiential learning.'
  },
  '/services': {
    render: renderServices,
    title: 'Services | SUPERBHUMANS — Counselling, Coaching & Leadership',
    desc: 'Explore our full range of services: personal counselling, life coaching, communication breakthrough, and leadership academy.'
  },
  '/magic-moments': {
    render: renderMagicMoments,
    title: 'Magic Moments | SUPERBHUMANS Gallery',
    desc: 'Explore the transformational moments and public speaking events from SUPERBHUMANS coaching.'
  },
  // Legacy redirect — keep /counselling pointing to services
  '/counselling': {
    render: renderServices,
    title: 'Services | SUPERBHUMANS — Counselling, Coaching & Leadership',
    desc: 'Explore our full range of services: personal counselling, life coaching, communication breakthrough, and leadership academy.'
  },
  '/online-training': {
    render: renderOnlineTraining,
    title: 'Online Training Programs | SUPERBHUMANS',
    desc: 'Access premium online training programs by SUPERBHUMANS — SUPERBbrain, SUPERBenglish, SOULFUL PARENTING, SUPERBstudy, SUPERBcareer and more.'
  }
};

function navigateTo(url) {
  history.pushState(null, null, url);
  handleRoute();
}

function handleRoute() {
  const path = window.location.pathname;
  const routeData = routes[path] || routes['/'];
  
  const mainContent = document.getElementById('main-content');
  
  document.title = routeData.title;
  let metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', routeData.desc);

  // Add page entrance class
  mainContent.classList.remove('page-entering');
  void mainContent.offsetWidth; // force reflow
  mainContent.classList.add('page-entering');

  mainContent.innerHTML = `<div class="page-view">${routeData.render()}</div>`;
  mainContent.classList.remove('page-entering');
  
  // Active Nav Links — also handle /counselling → /services visual
  const activePath = path === '/counselling' ? '/services' : path;
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === activePath) {
      link.classList.add('active');
    }
  });
  
  // Close mobile nav
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('menu-toggle');
  if (nav && nav.classList.contains('active')) {
    nav.classList.remove('active');
    toggle && toggle.classList.remove('open');
    toggle && toggle.setAttribute('aria-expanded', 'false');
  }
  
  window.scrollTo(0, 0);
  setTimeout(initAnimations, 80);
}

function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

  // Observe all animation variants
  const animated = document.querySelectorAll(
    '.animate-on-scroll, .animate-from-left, .animate-from-right, .animate-scale-in'
  );
  animated.forEach(el => observer.observe(el));
}

export function openLightbox(src) {
  let lightbox = document.getElementById('global-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'global-lightbox';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close" onclick="document.getElementById('global-lightbox').classList.remove('active')">&times;</button>
      <img src="" alt="Gallery Image" id="lightbox-img" />
    `;
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });
  }
  document.getElementById('lightbox-img').src = src;
  lightbox.classList.add('active');
}

window.openLightbox = openLightbox;

function setupMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('active');
      toggle.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen.toString());
    });
    // Close drawer when clicking outside
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('active') &&
          !nav.contains(e.target) &&
          !toggle.contains(e.target)) {
        nav.classList.remove('active');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

function setupHeaderScroll() {
  const header = document.getElementById('main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }
}
