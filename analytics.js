/*
 * MakerWorks Lab enquiry tracking.
 *
 * Off until GA4_ID is set. To switch it on:
 *   1. Create a Google Analytics 4 property for makerworkslab.in
 *      (analytics.google.com > Admin > Create property > Web stream).
 *   2. Copy the Measurement ID (looks like G-XXXXXXXXXX) into GA4_ID below.
 *   3. Bump ?v= on the analytics.js <script> tags (or wait for caches to expire).
 *
 * Once on, it records page views plus these clicks, each with the page path
 * and link text, so you can see which pages bring in enquiries:
 *   whatsapp_click, call_click, email_click, enrol_click, visit_click
 * It respects the browser's Do Not Track / Global Privacy Control signals.
 */
(function () {
  var GA4_ID = ''; // e.g. 'G-XXXXXXXXXX'

  if (!GA4_ID) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  if (!/(^|\.)makerworkslab\.in$/.test(location.hostname)) return; // skip local previews

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA4_ID, { anonymize_ip: true });

  function kind(href) {
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) return 'whatsapp_click';
    if (/^tel:/i.test(href)) return 'call_click';
    if (/^mailto:/i.test(href)) return 'email_click';
    if (/\/enrol\/?(\?|#|$)/i.test(href)) return 'enrol_click';
    if (/\/visit\/?(\?|#|$)/i.test(href)) return 'visit_click';
    return null;
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var abs = a.href || href;
    var name = kind(href) || kind(abs);
    if (!name) return;
    gtag('event', name, {
      page_path: location.pathname,
      link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
      link_url: abs.split('?')[0],
      transport_type: 'beacon'
    });
  }, true);
})();
