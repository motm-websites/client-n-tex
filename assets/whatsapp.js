/*
 * WhatsApp floating button — the single source of truth for the whole site.
 *
 * Change the number, message or look HERE only. Every page loads this file
 * from its footer (index.html, partials/footer.html, 404.html, and the pSEO
 * pages via `npm run build`), so one edit updates every page.
 *
 * Safe to load more than once: it adds at most one button per page.
 */
(function () {
  'use strict';

  var CONFIG = {
    phone: '919156956437', // country code + number, digits only (+91 91569 56437)
    message: "Hi, I visited your website and I'm interested in your services. Please share more details.",
    label: 'Chat with N-TEX on WhatsApp'
  };

  var CSS = [
    '#wa-float{position:fixed;right:1.25rem;bottom:1.25rem;z-index:2147483001;width:56px;height:56px;border-radius:50%;',
    'background:#25d366;display:flex;align-items:center;justify-content:center;text-decoration:none;',
    'box-shadow:0 8px 24px rgba(0,0,0,0.22);transition:transform 0.2s ease,box-shadow 0.2s ease}',
    '#wa-float:hover,#wa-float:focus-visible{transform:scale(1.08);box-shadow:0 10px 28px rgba(0,0,0,0.28)}',
    '#wa-float:focus-visible{outline:3px solid #128c7e;outline-offset:3px}',
    '#wa-float svg{width:30px;height:30px;display:block}',
    /* Don't cover the mobile menu while it is open */
    'body:has(#nav-mobile.open) #wa-float{display:none}',
    '@media (max-width:640px){#wa-float{right:1rem;bottom:1rem;width:52px;height:52px}',
    /* pSEO pages: their floating CTA spans the full width on phones, so sit above it */
    'body:has(a.pseo-floating-cta) #wa-float{bottom:5rem}}',
    '@media (prefers-reduced-motion:reduce){#wa-float{transition:none}#wa-float:hover,#wa-float:focus-visible{transform:none}}',
    '@media print{#wa-float{display:none}}'
  ].join('');

  var ICON = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="#fff" d="M16.004 3C8.837 3 3.006 8.83 3.006 15.997c0 2.29.6 4.528 1.74 6.5L3 29l6.68-1.712a12.95 12.95 0 0 0 6.32 1.64h.004C23.17 28.928 29 23.098 29 15.93 29 8.764 23.17 3 16.004 3zm0 23.74h-.003a10.77 10.77 0 0 1-5.49-1.503l-.394-.234-3.965 1.016 1.058-3.865-.257-.397a10.74 10.74 0 0 1-1.65-5.76c0-5.957 4.847-10.803 10.806-10.803 5.956 0 10.8 4.846 10.8 10.737 0 5.957-4.846 10.81-10.905 10.81zm5.926-8.09c-.325-.162-1.922-.948-2.22-1.057-.297-.108-.514-.162-.73.163-.217.325-.838 1.056-1.027 1.273-.19.217-.378.244-.703.081-.325-.162-1.372-.506-2.613-1.613-.966-.861-1.618-1.925-1.808-2.25-.19-.325-.02-.5.142-.662.146-.145.325-.379.487-.568.163-.19.217-.325.325-.542.109-.217.055-.406-.027-.569-.081-.162-.73-1.76-1-2.41-.264-.633-.532-.547-.73-.557l-.622-.011a1.19 1.19 0 0 0-.866.406c-.297.325-1.135 1.11-1.135 2.707 0 1.597 1.162 3.14 1.324 3.357.163.217 2.287 3.492 5.54 4.897.774.334 1.378.534 1.849.683.777.247 1.484.212 2.043.129.623-.093 1.922-.786 2.193-1.545.27-.758.27-1.408.19-1.544-.082-.135-.298-.217-.623-.379z"/></svg>';

  function addButton() {
    if (document.getElementById('wa-float')) return; // already on the page

    var style = document.createElement('style');
    style.id = 'wa-float-style';
    style.appendChild(document.createTextNode(CSS));
    document.head.appendChild(style);

    var link = document.createElement('a');
    link.id = 'wa-float';
    link.className = 'notranslate'; // keep Google Translate from rewriting the button
    link.href = 'https://wa.me/' + CONFIG.phone + '?text=' +
      encodeURIComponent(CONFIG.message).replace(/'/g, '%27');
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = 'Chat with us on WhatsApp';
    link.setAttribute('aria-label', CONFIG.label);
    link.innerHTML = ICON;
    document.body.appendChild(link);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addButton);
  } else {
    addButton();
  }

  // GA4: one delegated listener reports every WhatsApp link click (the floating
  // button and the static links in the footer, guides and homepage form).
  // Guarded so the listener is added once even if this file loads twice.
  if (!window.__waClickTracked) {
    window.__waClickTracked = true;
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.href || '';
      if (!/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return;
      try {
        window.dataLayer = window.dataLayer || [];
        if (typeof window.gtag !== 'function') { window.gtag = function () { window.dataLayer.push(arguments); }; }
        window.gtag('event', 'whatsapp_click', { page_path: location.pathname, link_url: href });
      } catch (err) {}
    }, true);
  }
})();
