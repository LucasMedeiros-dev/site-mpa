/* ── Nav scroll ── */
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Mobile nav toggle ── */
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
function closeMenu() {
  navLinks?.classList.remove('open');
  toggle?.classList.remove('open');
  document.body.style.overflow = '';
}
toggle?.addEventListener('click', () => {
  const isOpen = navLinks?.classList.toggle('open');
  toggle?.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', closeMenu);
});

/* ── Fade-up observer ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* ── Video start offset (a partir dos 10s) ── */
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  heroVideo.addEventListener('loadedmetadata', () => { heroVideo.currentTime = 10; });
  heroVideo.addEventListener('timeupdate', () => {
    if (heroVideo.duration && heroVideo.currentTime >= heroVideo.duration - 0.3) {
      heroVideo.currentTime = 10;
    }
  });
}
