/* MUGLI — main.js  |  Phase 2 */

/* ── Nav: scrolled class ──────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── Mobile nav toggle ───────────────────────────── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ── Active nav link on scroll ───────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.getAttribute('id');
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── Scroll-reveal ────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Sacred geometry: subtle parallax on scroll ─── */
const geoSvg = document.querySelector('.geo-svg');
if (geoSvg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    geoSvg.style.transform = `translateY(${y * 0.08}px)`;
  }, { passive: true });
}

/* ── Album cards: subtle tilt on mouse move ──────── */
document.querySelectorAll('.album-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width  / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `translateY(-8px) rotateY(${dx * 3}deg) rotateX(${-dy * 2}deg)`;
    card.style.transition = 'transform 0.1s';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
  });
});

/* ── Stripe bar pulse on hero intersection ────────── */
const stripeBar = document.querySelector('.stripe-bar');
const heroEl    = document.getElementById('hero');

if (stripeBar && heroEl) {
  const stripeObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      stripeBar.style.opacity = e.isIntersecting ? '1' : '0.3';
    });
  }, { threshold: 0.5 });
  stripeObserver.observe(heroEl);
}

/* ── Manifesto: staggered text on first view ─────── */
const manifestoQuote = document.querySelector('.manifesto-quote');
if (manifestoQuote) {
  const mObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        manifestoQuote.querySelectorAll('p').forEach((p, i) => {
          setTimeout(() => p.classList.add('visible'), i * 180);
        });
        mObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  mObserver.observe(manifestoQuote);
}

/* ── Signal dot: random micro-glitch ─────────────── */
function triggerMicroGlitch() {
  const name = document.querySelector('.hero-name');
  if (!name) return;
  name.style.filter = `blur(0.5px) hue-rotate(${Math.random() * 20}deg)`;
  setTimeout(() => { name.style.filter = ''; }, 80);
}

setInterval(triggerMicroGlitch, 6000 + Math.random() * 4000);

/* ── Smooth anchor scroll (offset for fixed nav) ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
