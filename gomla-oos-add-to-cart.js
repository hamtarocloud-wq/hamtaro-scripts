/*! Hamtaro gomla-oos-add-to-cart v1.0.0 - unchanged code, split out of the float-cluster-mobile Reparo snippet (19/12/2026) */

(function () {
'use strict';
if (window.__peGomlaOos) return;
window.__peGomlaOos = true;
var LABEL = 'أضيفيه للسلة';
function isOutOfStock() {
var btn = document.querySelector('form.product-form salla-add-product-button, salla-add-product-button[product-status]');
var st = btn && (btn.getAttribute('product-status') || '');
if (st) return st.indexOf('out') === 0; 
return false;
}
var css = [
'.pe-goos-btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:8px;',
'height:36px;border-radius:10px;border:0;background:#059b54;color:#fff;font:700 13px/1 inherit;',
'cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .2s ease}',
'.pe-goos-btn:hover{background:#047a43}',
'.pe-goos-btn[disabled]{opacity:.7;cursor:default}',
'.pe-goos-btn.pe-done{background:#0f5132}',
'.pe-goos-btn svg{width:15px;height:15px;flex-shrink:0}'
].join('');
var bag = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
function stop(e) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }
function addButton(card) {
if (!card) return;
var slot = card.closest('.gomla__addon-product-slot') || card;
if (slot.querySelector('.pe-goos-btn') || card.getAttribute('data-pe-goos')) return;
card.setAttribute('data-pe-goos', '1');
var id = card.getAttribute('data-product-id');
if (!id) return;
var hasOptions = card.getAttribute('data-has-options') === 'true';
var b = document.createElement('button');
b.type = 'button';
b.className = 'pe-goos-btn';
b.setAttribute('data-pe-product-id', id);
b.innerHTML = bag + '<span>' + (hasOptions ? 'اختاري وأضيفي' : LABEL) + '</span>';
['pointerdown', 'mousedown', 'touchstart'].forEach(function (ev) {
b.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true });
});
b.addEventListener('click', function (e) {
stop(e);
if (hasOptions) {
window.location.href = '/x/p' + id;
return;
}
var sdk = window.salla || window.Salla;
if (!sdk || !sdk.cart || typeof sdk.cart.addItem !== 'function') return;
var span = b.querySelector('span');
b.disabled = true;
span.textContent = 'جاري الإضافة…';
sdk.cart.addItem({ id: Number(id), quantity: 1 })
.then(function () {
b.classList.add('pe-done');
span.textContent = 'انضاف للسلة ✓';
setTimeout(function () { b.disabled = false; b.classList.remove('pe-done'); span.textContent = LABEL; }, 2500);
})
.catch(function () {
b.disabled = false;
span.textContent = LABEL;
});
}, true);
slot.appendChild(b);
}
function scan() {
var box = document.getElementById('gomla__container');
if (!box) return false;
box.querySelectorAll('.gomla__product-card[data-product-id]').forEach(addButton);
return true;
}
function start() {
if (!isOutOfStock()) return;
if (!document.getElementById('pe-goos-styles')) {
var st = document.createElement('style');
st.id = 'pe-goos-styles';
st.textContent = css;
(document.head || document.documentElement).appendChild(st);
}
scan();
var obs = new MutationObserver(function () { scan(); });
obs.observe(document.body, { childList: true, subtree: true });
setTimeout(function () { obs.disconnect(); }, 60000);
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 300); });
} else {
setTimeout(start, 300);
}
})();