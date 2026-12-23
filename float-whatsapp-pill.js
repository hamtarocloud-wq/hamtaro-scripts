/*!
 * Hamtaro float buttons - mobile v2.1.1
 * Replaces the inline "float-cluster-mobile v1.2.0" snippet in Reparo.
 *
 * What changes vs v1.2.0 (Heba approved option A, 19/12/2026):
 * 1. Mobile: WhatsApp is its own visible green button with the word "اسألنا",
 *    on every page (product, category, cart, home). One tap opens WhatsApp.
 *    The link is read from the theme button #wa-angel a, so it keeps the
 *    product name the theme adds. No phone number lives in this file.
 * 2. Mobile: the "+" button keeps only loyalty / discount / BusinessChat,
 *    and hides any of them whose app did not load (no dead clicks).
 *    If none loaded, the "+" is hidden.
 * 3. Desktop: on pages with no float cluster (category, cart) the theme
 *    WhatsApp button is shown again (it was hidden by refinement CSS).
 * 4. No endless shake animation and no setInterval. Position updates only on
 *    scroll / resize / sticky bar size change.
 * v2.1.1 (Heba 23/12/2026 «صلّحه»): when the cart summary is opened with the
 *   ^ arrow, its details grow upward outside its box; the pill now sits above
 *   the highest visible part, and re-checks after taps.
 * v2.1.0 (Heba approved 22/12/2026): on /cart the pill sat on top of the
 *    "إتمام الطلب" button. The fixed cart summary (salla-cart-summary-card)
 *    now counts like the product sticky bar, so the pill sits just above it.
 *    If the summary is opened to more than half the screen, the pill hides.
 * Rollback: v2.0.0 (same file at the previous commit) or the inline v1.2.0.
 */
(function () {
  'use strict';
  if (window.__peFcMobile) return;
  window.__peFcMobile = true;
  window.__hmFloatVersion = '2.1.1';

  var MQ = '(max-width: 767px)';
  var mq = window.matchMedia(MQ);
  var ORIG = {
    loyalty: '#launcher .lfy-cursor-pointer',
    discount: '#ZN_Widget_Button_ZN_LV',
    bcio: '[data-testid="bcio__popupTeaser"]'
  };

  var css = [
    '@media ' + MQ + '{',
    '#pe-float-cluster{top:auto!important;bottom:140px!important;right:8px!important;left:auto!important;transform:none!important;',
    'display:flex!important;flex-direction:column!important;align-items:center!important;gap:8px!important;',
    'background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;width:auto!important;',
    'animation:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}',
    '#pe-float-cluster .pe-fc-label{display:none!important}',
    '#pe-float-cluster .pe-fc-wa{display:none!important}',
    '#pe-float-cluster .pe-fc-btn.hm-missing{display:none!important}',
    '#pe-float-cluster.hm-empty{display:none!important}',
    '#pe-float-cluster:not(.pe-fcm-open) > .pe-fc-btn{display:none!important}',
    '#pe-float-cluster.pe-fcm-open > .pe-fc-btn{display:flex!important;width:44px!important;height:44px!important;',
    'border-radius:50%!important;background:var(--pe-bar-bg,rgba(20,20,20,.92))!important;animation:none!important;',
    'border:1px solid var(--pe-border-hi,rgba(255,255,255,.18))!important;box-shadow:0 2px 10px rgba(0,0,0,.25)!important}',
    '#pe-fcm-toggle{display:flex!important}',
    '#wa-angel{display:none!important}',
    '#hm-wa-pill.hm-ready{display:flex}',
    '#gomla__container{padding-right:60px!important;box-sizing:border-box!important}',
    '}',
    '@media (min-width: 768px){',
    'html:not(.hm-has-cluster) #wa-angel{opacity:1!important;pointer-events:auto!important}',
    '}',
    '#pe-fcm-toggle{display:none;width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;',
    'align-items:center;justify-content:center;background:#333;color:#fff;box-shadow:0 3px 10px rgba(0,0,0,.25);',
    'padding:0;-webkit-tap-highlight-color:transparent;transition:transform .2s ease}',
    '#pe-fcm-toggle svg{width:20px;height:20px}',
    '#pe-float-cluster.pe-fcm-open #pe-fcm-toggle{transform:rotate(45deg)}',
    '#hm-wa-pill{display:none;position:fixed;right:8px;bottom:16px;z-index:991;height:48px;padding:0 16px 0 14px;',
    'border-radius:24px;background:#059b54;color:#fff!important;font-family:inherit;font-size:15px;font-weight:700;',
    'line-height:1;align-items:center;gap:6px;text-decoration:none!important;box-shadow:0 4px 14px rgba(0,0,0,.28);',
    '-webkit-tap-highlight-color:transparent;white-space:nowrap}',
    '#hm-wa-pill i{font-size:22px;line-height:1;color:#fff}',
    '#hm-wa-pill svg{width:22px;height:22px;flex-shrink:0}'
  ].join('');

  var st = document.createElement('style');
  st.id = 'pe-fcm-styles';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  var waSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.01c-.24.69-1.42 1.32-1.95 1.36-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34l.52.01c.17.01.39-.06.61.47.23.54.77 1.88.84 2.02.07.13.11.29.02.47-.09.18-.13.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.54.16.27.69 1.14 1.48 1.85 1.02.91 1.88 1.19 2.15 1.32.27.13.42.11.58-.07.16-.18.67-.78.85-1.05.18-.27.36-.22.61-.13.25.09 1.58.75 1.85.88.27.13.45.2.52.31.07.12.07.66-.17 1.35z"/></svg>';
  var plus = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';

  var pill = null;
  var cluster = null;
  var toggle = null;
  var ticking = false;

  function waHref() {
    var a = document.querySelector('#wa-angel a[href]');
    return a ? a.getAttribute('href') : '';
  }

  var BARS = '.sticky-product-bar, salla-cart-summary-card';
  var tallBar = false;

  // the cart summary opens upward past its own box (^ arrow): use the highest
  // visible part of it, so the pill sits above the opened details too
  function visibleTop(el, top) {
    if (el.tagName !== 'SALLA-CART-SUMMARY-CARD') return top;
    var d = el.querySelectorAll('*');
    for (var i = 0; i < d.length; i++) {
      var r = d[i].getBoundingClientRect();
      if (r.height < 1 || r.width < 1 || r.top >= top || r.top < 0) continue;
      var cs = window.getComputedStyle(d[i]);
      if (cs.visibility === 'hidden' || cs.opacity === '0') continue;
      top = r.top;
    }
    return top;
  }

  function stickyHeight() {
    var h = 0;
    tallBar = false;
    var bars = document.querySelectorAll(BARS);
    for (var i = 0; i < bars.length; i++) {
      var r = bars[i].getBoundingClientRect();
      if (r.height > 0 && r.top < window.innerHeight && r.bottom >= window.innerHeight - 4) {
        var top = visibleTop(bars[i], r.top);
        if (window.innerHeight - top < window.innerHeight * 0.5) h = Math.max(h, window.innerHeight - top);
        else tallBar = true;
      }
    }
    return h;
  }

  function markMissing() {
    if (!cluster) return;
    var any = false;
    Object.keys(ORIG).forEach(function (k) {
      var b = cluster.querySelector('.pe-fc-' + k);
      if (!b) return;
      var ok = !!document.querySelector(ORIG[k]);
      b.classList.toggle('hm-missing', !ok);
      if (ok) any = true;
    });
    cluster.classList.toggle('hm-empty', !any);
  }

  function place() {
    ticking = false;
    if (!mq.matches) {
      if (cluster) cluster.style.removeProperty('bottom');
      return;
    }
    var base = stickyHeight();
    var pillBottom = base > 0 ? base + 12 : 16;
    if (pill) {
      var href = waHref();
      if (href && pill.getAttribute('href') !== href) pill.setAttribute('href', href);
      pill.classList.toggle('hm-ready', !!href && !tallBar);
      pill.style.bottom = pillBottom + 'px';
    }
    if (cluster) {
      markMissing();
      var above = pill && pill.classList.contains('hm-ready') ? pillBottom + 48 + 10 : pillBottom;
      cluster.style.setProperty('bottom', above + 'px', 'important');
    }
  }

  function schedule() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(place);
  }

  function buildPill() {
    if (pill || !document.body) return;
    pill = document.createElement('a');
    pill.id = 'hm-wa-pill';
    pill.target = '_blank';
    pill.rel = 'noopener';
    pill.setAttribute('aria-label', 'اسألنا على واتساب');
    pill.innerHTML = waSvg + '<span>اسألنا</span>';
    pill.addEventListener('click', function () {
      var href = waHref();
      if (href) pill.setAttribute('href', href);
    });
    document.body.appendChild(pill);
  }

  function enhance(c) {
    if (!c || c.querySelector('#pe-fcm-toggle')) return;
    cluster = c;
    document.documentElement.classList.add('hm-has-cluster');
    toggle = document.createElement('button');
    toggle.id = 'pe-fcm-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'عروض ونقاط');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = plus;
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      markMissing();
      var open = cluster.classList.toggle('pe-fcm-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    cluster.appendChild(toggle);
    cluster.addEventListener('click', function (e) {
      if (e.target.closest('#pe-fcm-toggle')) return;
      if (e.target.closest('.pe-fc-btn')) {
        setTimeout(function () {
          cluster.classList.remove('pe-fcm-open');
          toggle.setAttribute('aria-expanded', 'false');
        }, 300);
      }
    });
    document.addEventListener('click', function (e) {
      if (cluster && !cluster.contains(e.target) && cluster.classList.contains('pe-fcm-open')) {
        cluster.classList.remove('pe-fcm-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    schedule();
  }

  function init() {
    buildPill();
    var c = document.getElementById('pe-float-cluster');
    if (c) enhance(c);
    if (!c || !document.querySelector('#wa-angel a')) {
      var obs = new MutationObserver(function () {
        var cc = document.getElementById('pe-float-cluster');
        if (cc && !cluster) enhance(cc);
        if (document.querySelector('#wa-angel a')) schedule();
        if (cluster && document.querySelector('#wa-angel a')) obs.disconnect();
      });
      obs.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 30000);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    // opening/closing the cart summary does not resize its box: re-place after taps
    document.addEventListener('click', function () {
      [50, 350, 800].forEach(function (t) { setTimeout(schedule, t); });
    }, true);
    window.addEventListener('resize', schedule);
    if (mq.addEventListener) mq.addEventListener('change', schedule);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(schedule);
      var watched = false;
      var watchBar = function () {
        if (watched) return;
        var bars = document.querySelectorAll(BARS);
        for (var i = 0; i < bars.length; i++) { ro.observe(bars[i]); watched = true; }
      };
      watchBar();
      window.addEventListener('load', function () { watchBar(); schedule(); });
    } else {
      window.addEventListener('load', schedule);
    }
    // apps (Loyalfy, Zaboon, BusinessChat) load late: re-check a few times, then stop
    [1500, 4000, 9000].forEach(function (t) { setTimeout(schedule, t); });
    schedule();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
