/**
 * TRAVELRAYZ — Google Analytics 4 + Microsoft Clarity
 * Loaded from <head> on public pages (not /admin).
 * Paste the IDs below. Leave either blank to skip that product.
 */
(function () {
  var GA_MEASUREMENT_ID = 'G-L8H4V5T6BG';
  var CLARITY_PROJECT_ID = 'zgj4ltzzva';

  var host = location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') return;

  if (/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(ga);
  }

  if (/^[a-z0-9]+$/i.test(CLARITY_PROJECT_ID)) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r);
      t.async = 1;
      t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_PROJECT_ID);
  }
})();
