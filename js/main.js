/* ============================================================
   KWAME ASANTE — Portfolio JavaScript
   ============================================================ */

'use strict';

/* ─── CURSOR ─── */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor scale on interactive elements
document.querySelectorAll('a, button, select, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    cursorFollower.style.opacity = '0.2';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.opacity = '0.5';
  });
});

/* ─── NAV SCROLL ─── */
const nav = document.getElementById('nav');
const NAV_THRESHOLD = 60;

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > NAV_THRESHOLD);
}, { passive: true });

/* ─── MOBILE NAV ─── */
const navBurger = document.getElementById('navBurger');
const navMobile = document.getElementById('navMobile');

navBurger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
  const isOpen = navMobile.classList.contains('open');
  navBurger.setAttribute('aria-expanded', isOpen);
  // Animate burger
  const spans = navBurger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(4.5px, 4.5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(4.5px, -4.5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    const spans = navBurger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

/* ─── THEME TOGGLE ─── */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('ka-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('ka-theme', next);
});

/* ─── SCROLL REVEAL ─── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay for siblings
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const index = siblings.indexOf(entry.target);
      const delay = Math.min(index * 80, 400);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ─── PROGRESS BARS (hero card) ─── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.hm-bar').forEach(bar => {
        bar.classList.add('animated');
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.hero-card').forEach(card => barObserver.observe(card));

/* ─── SKILL BARS (about section) ─── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.classList.add('animated');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.about-skills-bar').forEach(el => skillObserver.observe(el));

/* ─── SMOOTH ANCHOR SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = nav.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── ACTIVE NAV LINK ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--accent)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

/* ─── CONTACT FORM ─── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  // Loading state
  btn.textContent = 'Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  // Gather form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData.entries());

  // Simulate send (replace with Formspree or EmailJS endpoint)
  await new Promise(resolve => setTimeout(resolve, 1400));

  // Show success (in production: replace simulation with real fetch)
  contactForm.classList.add('hide');
  formSuccess.classList.add('show');

  // Reset after 10 seconds (optional)
  setTimeout(() => {
    contactForm.reset();
    contactForm.classList.remove('hide');
    formSuccess.classList.remove('show');
    btn.textContent = originalText;
    btn.disabled = false;
    btn.style.opacity = '';
  }, 10000);
});

/* ─── PROJECT CARD HOVER PARALLAX ─── */
document.querySelectorAll('.project-mockup').forEach(card => {
  const parent = card.closest('.project-card');
  parent.addEventListener('mousemove', (e) => {
    const rect = parent.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `
      perspective(800px)
      rotateY(${x * 6}deg)
      rotateX(${-y * 4}deg)
      translateY(-4px)
    `;
  });
  parent.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
    setTimeout(() => card.style.transition = '', 500);
  });
});

/* ─── NUMBER COUNTER ANIMATION ─── */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target || el.textContent.replace(/[^0-9.]/g, ''));
  const suffix = el.textContent.replace(/[0-9.]/g, '');
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Observe stat numbers
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num, .result-num');
      nums.forEach(num => {
        if (!num.dataset.animated) {
          num.dataset.original = num.textContent;
          num.dataset.animated = 'true';
          // Only animate pure numbers with common prefixes/suffixes
          const text = num.textContent;
          if (/[\d]/.test(text)) {
            animateCounter(num);
          }
        }
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stats, .project-results').forEach(el => {
  statObserver.observe(el);
});

/* ─── TYPING EFFECT on hero badge ─── */
(function () {
  const badge = document.querySelector('.hero-badge');
  if (!badge) return;
  const texts = [
    'Available for new projects · Based in Accra, Ghana',
    'Fast turnaround · Clear communication',
    'Responsive design · SEO built-in',
  ];
  let i = 0;
  const span = badge.querySelector('span') || badge;

  function cycle() {
    i = (i + 1) % texts.length;
    badge.style.opacity = '0';
    setTimeout(() => {
      // Update text node (keep the dot span)
      const badgeDot = badge.querySelector('.badge-dot');
      badge.textContent = texts[i];
      if (badgeDot) badge.prepend(badgeDot);
      badge.style.opacity = '1';
      badge.style.transition = 'opacity 0.5s';
    }, 400);
  }

  setInterval(cycle, 3500);
})();

/* ─── MARQUEE PAUSE ON HOVER ─── */
const marqueeInner = document.querySelector('.marquee-inner');
if (marqueeInner) {
  marqueeInner.addEventListener('mouseenter', () => {
    marqueeInner.style.animationPlayState = 'paused';
  });
  marqueeInner.addEventListener('mouseleave', () => {
    marqueeInner.style.animationPlayState = 'running';
  });
}

/* ─── PAGE LOAD ANIMATION ─── */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
  // Animate hero elements immediately
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 100 + i * 120);
  });
});

/* ─── FOOTER YEAR ─── */
const yearEl = document.querySelector('.footer-bottom span');
if (yearEl) {
  yearEl.textContent = yearEl.textContent.replace('2025', new Date().getFullYear());
}

/* ─── PERFORMANCE: Passive scroll listeners already set above ─── */
/* ─── SEO: Structured data ─── */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Kwame Asante",
  "jobTitle": "Freelance Web Developer",
  "description": "Kwame Asante is a freelance web developer based in Accra, Ghana, specialising in business websites, landing pages, and booking systems that help businesses grow online.",
  "url": "https://kwameasante.dev",
  "email": "kwame@kwameasante.dev",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Accra",
    "addressCountry": "GH"
  },
  "sameAs": [
    "https://linkedin.com/in/kwameasante",
    "https://github.com/kwameasante"
  ]
};
const script = document.createElement('script');
script.type = 'application/ld+json';
script.textContent = JSON.stringify(structuredData);
document.head.appendChild(script);

console.log('%c👋 Hi there!', 'font-size:1.5rem; font-weight:bold; color:#d4a853;');
console.log('%cBuilt by Kwame Asante · kwame@kwameasante.dev', 'color:#a0a0a8; font-size:0.9rem;');
