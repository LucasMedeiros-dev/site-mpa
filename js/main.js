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

/* ── Tracking de clique no WhatsApp (GA4 + conversão Google Ads) ── */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (/wa\.me|api\.whatsapp\.com/i.test(href) && typeof gtag === 'function') {
    /* Evento GA4 */
    gtag('event', 'click_whatsapp', {
      page_location: window.location.href,
      page_title: document.title,
      link_url: link.href,
    });
    /* Conversão Google Ads */
    gtag('event', 'conversion', {
      send_to: 'AW-18232674384/3GjhCOaQ98YcENCQgvZD',
    });
  }
});

/* ── Aviso de cookies (Google Consent Mode v2) ──
   O padrão "denied" é definido no <head> de cada página, antes das tags do Google.
   Aqui só mostramos a barra na primeira visita e liberamos ao clicar em "Aceitar". */
(function () {
  const KEY = 'mpa_cookie_consent';
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'granted' || saved === 'denied') return;

  const mainScript = document.querySelector('script[src$="main.js"]');
  const policyUrl = mainScript
    ? new URL('../politica-de-privacidade.html', mainScript.src).href
    : '/politica-de-privacidade.html';

  const bar = document.createElement('div');
  bar.className = 'cookie-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Aviso de cookies');
  bar.innerHTML =
    '<p>Usamos cookies para medir visitas e o desempenho dos nossos anúncios. ' +
    'Saiba mais na nossa <a href="' + policyUrl + '">Política de Privacidade</a>.</p>' +
    '<div class="cookie-actions">' +
      '<button type="button" class="cookie-btn cookie-decline">Recusar</button>' +
      '<button type="button" class="cookie-btn cookie-accept">Aceitar</button>' +
    '</div>';
  document.body.appendChild(bar);
  document.body.classList.add('has-cookie-bar');

  const root = document.documentElement;
  const syncHeight = () => root.style.setProperty('--cookie-bar-h', bar.offsetHeight + 'px');
  syncHeight();
  const ro = 'ResizeObserver' in window ? new ResizeObserver(syncHeight) : null;
  ro ? ro.observe(bar) : window.addEventListener('resize', syncHeight);

  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    if (value === 'granted' && typeof gtag === 'function') {
      gtag('consent', 'update', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
        analytics_storage: 'granted',
      });
    }
    ro ? ro.disconnect() : window.removeEventListener('resize', syncHeight);
    bar.remove();
    document.body.classList.remove('has-cookie-bar');
    root.style.removeProperty('--cookie-bar-h');
  }
  bar.querySelector('.cookie-accept').addEventListener('click', () => choose('granted'));
  bar.querySelector('.cookie-decline').addEventListener('click', () => choose('denied'));
})();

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
