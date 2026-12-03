/**
 * TRAVELRAYZ — Shared navbar + footer + WhatsApp button
 * Mounts into #site-nav / #site-footer placeholders. body[data-page] marks the active link.
 * Paths are root-absolute for Vercel / custom-domain hosting.
 */
const SiteChrome = {
  mount() {
    const page = document.body.getAttribute('data-page') || '';

    const navHost = document.getElementById('site-nav');
    if (navHost) navHost.outerHTML = this.navHTML(page).trim();

    const footHost = document.getElementById('site-footer');
    if (footHost) footHost.outerHTML = this.footerHTML().trim();

    if (!document.querySelector('.float-btns')) {
      document.body.insertAdjacentHTML('beforeend', this.whatsappHTML());
    }
  },

  isActive(page, names) {
    return names.indexOf(page) !== -1 ? ' class="active"' : '';
  },

  ariaCurrent(page, names) {
    return names.indexOf(page) !== -1 ? ' aria-current="page"' : '';
  },

  logoHTML(href = '/', label = 'TRAVELRAYZ home') {
    return `<a class="logo" href="${href}" aria-label="${label}">
        <img class="logo-img" src="/assets/images/logo-full.png" alt="TRAVELRAYZ" width="220" height="52">
      </a>`;
  },

  navHTML(page) {
    const home = this.isActive(page, ['home']);
    const trips = this.isActive(page, ['trips', 'trip-detail', 'treks', 'tours', 'book']);
    const gallery = this.isActive(page, ['gallery']);
    const testimonials = this.isActive(page, ['testimonials']);
    const about = this.isActive(page, ['about']);
    const contact = this.isActive(page, ['contact']);

    return `
  <header class="navbar" id="navbar">
    <div class="nav-inner">
      ${this.logoHTML('/', 'TRAVELRAYZ home')}
      <nav class="nav-links" aria-label="Primary">
        <a${home} href="/"${this.ariaCurrent(page, ['home'])}>Home</a>
        <a${trips} href="/explore-trips"${this.ariaCurrent(page, ['trips', 'treks', 'tours'])}>Explore Trips</a>
        <a${about} href="/our-story"${this.ariaCurrent(page, ['about'])}>Our Story</a>
        <a${gallery} href="/captured-journeys"${this.ariaCurrent(page, ['gallery'])}>Captured Journeys</a>
        <a${testimonials} href="/travel-stories"${this.ariaCurrent(page, ['testimonials'])}>Travel Stories</a>
        <a${contact} href="/lets-connect"${this.ariaCurrent(page, ['contact'])}>Let's Connect</a>
      </nav>
      <div class="nav-actions">
        <a class="btn btn-primary" href="/explore-trips">Join the Journey</a>
        <button class="nav-toggle" type="button" aria-label="Open menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;
  },

  footerHTML() {
    const raw = (typeof TRAVELRAYZ_CONFIG !== 'undefined' && TRAVELRAYZ_CONFIG.company.mission)
      ? TRAVELRAYZ_CONFIG.company.mission
      : 'Helping organizations build stronger teams, healthier workplaces, and more engaged employees through meaningful experiences beyond the workplace.';
    const mission = typeof TR !== 'undefined' ? TR.sanitize(raw) : raw;

    return `
  <footer class="footer">
    <div class="footer-horizon" aria-hidden="true"></div>
    <div class="footer-watermark" aria-hidden="true">TRAVELRAYZ</div>
    <div class="container">
      <div class="footer-cta" data-reveal="scale">
        <div class="footer-cta__copy">
          <p class="footer-cta__eyebrow">Start the journey</p>
          <p class="footer-cta__title">Your next adventure awaits</p>
        </div>
        <div class="footer-cta__actions">
          <a class="btn btn-primary" href="/explore-trips">Join the Journey</a>
          <a class="btn btn-outline" href="/lets-connect">Let's Connect</a>
        </div>
      </div>

      <div class="footer-main">
        <div class="footer-brand">
          ${this.logoHTML('/', 'TRAVELRAYZ home')}
          <p>${mission}</p>
          <div class="social-links">
            <a data-social="linkedin" href="#" aria-label="LinkedIn" target="_blank" rel="noopener"></a>
            <a data-social="instagram" href="#" aria-label="Instagram" target="_blank" rel="noopener"></a>
            <a data-social="youtube" href="#" aria-label="YouTube" target="_blank" rel="noopener"></a>
          </div>
        </div>

        <nav class="footer-col" aria-label="Explore">
          <h4>Explore</h4>
          <div class="footer-links">
            <a href="/explore-trips">Explore Trips</a>
            <a href="/treks">Treks</a>
            <a href="/tours">Tours</a>
            <a href="/captured-journeys">Captured Journeys</a>
            <a href="/our-story">Our Story</a>
          </div>
        </nav>

        <nav class="footer-col" aria-label="Company">
          <h4>Company</h4>
          <div class="footer-links">
            <a href="/travel-stories">Travel Stories</a>
            <a href="/lets-connect">Let's Connect</a>
            <a href="/booking-policy">Booking Policy</a>
            <a href="/terms">Terms &amp; Conditions</a>
          </div>
        </nav>

        <div class="footer-connect">
          <h4>Connect</h4>
          <ul class="footer-chips">
            <li>
              <a class="footer-chip" href="tel:">
                <span class="footer-chip__icon icon icon-phone" aria-hidden="true"></span>
                <span class="footer-chip__text" data-company-phone></span>
              </a>
            </li>
            <li>
              <a class="footer-chip" href="tel:">
                <span class="footer-chip__icon icon icon-phone" aria-hidden="true"></span>
                <span class="footer-chip__text" data-company-phone2></span>
              </a>
            </li>
            <li>
              <a class="footer-chip footer-chip--email" href="mailto:">
                <span class="footer-chip__icon icon icon-email" aria-hidden="true"></span>
                <span class="footer-chip__text" data-company-email></span>
              </a>
            </li>
            <li>
              <a class="footer-chip footer-chip--wa" data-whatsapp-link href="#" target="_blank" rel="noopener">
                <span class="footer-chip__icon icon icon-whatsapp" aria-hidden="true"></span>
                <span class="footer-chip__text" data-company-whatsapp></span>
              </a>
            </li>
            <li>
              <span class="footer-chip footer-chip--loc">
                <span class="footer-chip__icon icon icon-location" aria-hidden="true"></span>
                <span class="footer-chip__text" data-company-address></span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span class="footer-copy">© <span id="year"></span> TRAVELRAYZ. All rights reserved.</span>
        <span class="footer-tagline" data-company-tagline>Travel to Divine. Return with Peace.</span>
      </div>
    </div>
  </footer>`;
  },

  whatsappHTML() {
    return `
  <div class="float-btns">
    <button type="button" class="to-top" aria-label="Back to top" title="Back to top"></button>
    <a class="float-btn float-whatsapp" data-whatsapp-link href="#" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <span class="fw-circle" aria-hidden="true"></span>
      <span class="float-label">Talk to us?</span>
    </a>
  </div>`;
  }
};
