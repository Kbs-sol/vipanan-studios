// Vipanan Studios — minimal interactions

// Scroll reveal
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Analytics event tracking (GA4 + Clarity) on CTAs
document.querySelectorAll('[data-track]').forEach((el) => {
  el.addEventListener('click', () => {
    const name = el.getAttribute('data-track');
    if (typeof gtag === 'function') {
      gtag('event', name, { event_category: 'cta', transport_type: 'beacon' });
    }
    if (typeof clarity === 'function') {
      clarity('event', name);
    }
  });
});
