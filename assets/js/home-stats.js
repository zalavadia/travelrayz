/**
 * Home page: odometer style rolling counters for the home stats.
 * Values come from the data attributes that main.js fills from the Sheet.
 * The digits roll once the loader has gone and the card is on screen,
 * and roll again each time it is scrolled back into view.
 */
(function () {
  const section = document.querySelector('.home-stats');
  if (!section) return;

  const counters = Array.from(section.querySelectorAll('.sr-odometer'));
  const grid = counters.length && counters[0].closest('.home-stats-grid');
  if (!grid) return;

  /* The roll was asked for, so it also plays with reduced motion: once only and quicker */
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reelDigits = Array.from({ length: 30 }, (_, i) => `<span>${i % 10}</span>`).join('');

  function build(el) {
    const value = String(Number(el.dataset.countTo) || 0);
    const suffix = el.dataset.countSuffix || '';
    const digits = value.split('').map((d, i) =>
      `<span class="od-digit"><span class="od-reel" data-d="${d}" style="--i:${i}">${reelDigits}</span></span>`
    ).join('');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', value + suffix);
    el.innerHTML = `<span aria-hidden="true" class="od">${digits}<span class="od-suffix"></span></span>`;
    el.querySelector('.od-suffix').textContent = suffix;
  }

  /* Two full turns plus the digit itself; zero puts every reel back at the top */
  function roll(on) {
    section.querySelectorAll('.od-reel').forEach((reel) => {
      reel.style.transform = on ? `translateY(-${20 + Number(reel.dataset.d)}em)` : 'translateY(0)';
    });
  }

  function ready() {
    const loader = document.querySelector('.page-loader');
    const loaderGone = !loader || loader.classList.contains('is-done') || getComputedStyle(loader).display === 'none';
    return loaderGone && !section.classList.contains('is-loading');
  }

  function start() {
    counters.forEach(build);
    if (!('IntersectionObserver' in window)) {
      roll(true);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.6) {
          /* wait a frame so the reels start from zero */
          requestAnimationFrame(() => requestAnimationFrame(() => roll(true)));
        } else if (!entry.isIntersecting && !calm) {
          roll(false);
        }
      });
    }, { root: document.querySelector('.site-shell'), threshold: [0, 0.6] });
    io.observe(grid);
  }

  let tries = 0;
  const wait = setInterval(() => {
    tries += 1;
    if (!ready() && tries < 100) return;
    clearInterval(wait);
    start();
  }, 150);
})();
