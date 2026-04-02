/* ===========================
   RASYLER BAKERY — Scripts
   =========================== */

// SCROLL PROGRESS + BACK TO TOP + NAVBAR SHADOW
const progressBar = document.getElementById('scroll-progress');
const backTop     = document.getElementById('back-to-top');
const navbar      = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const s   = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.width = (s / max * 100) + '%';
  if (backTop)     backTop.classList.toggle('visible', s > 400);
  if (navbar)      navbar.classList.toggle('scrolled', s > 10);
});
if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
  document.addEventListener('click', e => {
    if (navbar && !navbar.contains(e.target)) navLinks.classList.remove('active');
  });
}

// ACTIVE NAV LINK
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

// CAROUSEL
let idx = 0;
const slidesEl  = document.getElementById('slides');
const allSlides = document.querySelectorAll('.slide');
const dots      = document.querySelectorAll('.dot');
let timer;

function goTo(n) {
  idx = (n + allSlides.length) % allSlides.length;
  if (slidesEl) slidesEl.style.transform = `translateX(${-idx * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === idx));
}
window.changeSlide = dir => { goTo(idx + dir); reset(); };
dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); reset(); }));
function reset() {
  clearInterval(timer);
  timer = setInterval(() => goTo(idx + 1), 5500);
}
reset();

// SCROLL REVEAL
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => ro.observe(el));

// CONTACT FORM AUTO-RESPONSE
const form    = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message'; btn.disabled = false;
      if (formMsg) formMsg.classList.add('show');
      form.reset();
      setTimeout(() => formMsg && formMsg.classList.remove('show'), 5000);
    }, 1500);
  });
}

// DELIVERY ORDER → CONTACT
const deliveryBtn = document.querySelector('.delivery-btn');
if (deliveryBtn) deliveryBtn.addEventListener('click', () => window.location.href = 'contact.html');

// ABOUT CTA → MENU
const ctaBtn = document.querySelector('.about-cta button, .cta-btn');
if (ctaBtn) ctaBtn.addEventListener('click', () => window.location.href = 'menu.html');

// SPECIALS CARD BUTTONS → MENU
document.querySelectorAll('.card button').forEach(b => {
  b.addEventListener('click', () => window.location.href = 'menu.html');
});
