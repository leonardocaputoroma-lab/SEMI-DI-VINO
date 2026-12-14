/* ===== v-colorata (18 novembre): carte e menu presi dalla versione colorata ===== */
(() => {
'use strict';
const S = window.SV2; if (!S) return;
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const L = window.SITE_LANG === 'en' ? 'en' : 'it';
const t = v => v == null ? '' : (typeof v === 'string' ? v : (v[L] != null ? v[L] : (v.it || '')));
const ui = k => t(S.ui[k]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* i vecchi collegamenti al menu (#carta) portano al menu nuovo */
addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href="#carta"]'); if (a) a.setAttribute('href', '#menu'); }, true);

/* ---------- carte ---------- */
const M = S.menu;
let setAttivo = new Date().getHours() >= 6 && new Date().getHours() < (M.oraCena || 16) ? 'Pranzo' : 'Cena';
if (!M.sets[setAttivo]) setAttivo = Object.keys(M.sets)[0];
const linkCarta = c => {
  if (c.link === '#prenota') return '#book';
  return c.link;
};
/* il retro di una carta: numero, medaglione con il disegno, titolo, frase, tasto */
const dorso = (c, i) => `
  <div class="dorso-in">
    <span class="num" aria-hidden="true">${esc(c.num || '')}</span>
    ${c.retro ? `<div class="meda"${c.retroPos ? ` style="--rp:${esc(c.retroPos)}"` : ''}><img src="${c.retro}" width="640" height="560" alt="" loading="lazy" decoding="async"></div>` : ''}
    <h3>${esc(t(c.titolo))}</h3>
    <i class="fregio" aria-hidden="true"></i>
    <p>${esc(t(c.testo))}</p>
    <a class="btn btn-rosso" href="${linkCarta(c)}">${esc(t(c.bottone))}</a>
    <button type="button" class="rigira">${esc(ui('rigira'))}</button>
  </div>`;
function renderCarte() {
  if (!$('#carte')) return;
  const C = S.carte;
  $('#carteTit').textContent = t(C.titolo); $('#carteSotto').textContent = t(C.sotto);
  $('#mazzo').innerHTML = C.lista.map((c, i) => `
    <div class="carta${i === 1 ? ' sbircia' : ''}" style="--i:${i};--c:${c.colore}" data-i="${i}">
      <div class="carta-in">
        <button type="button" class="faccia fronte" aria-label="${esc(ui('gira') + ': ' + t(c.titolo))}">
          <img src="${c.img}" width="${c.w}" height="${c.h}" alt="${esc(t(c.alt))}" loading="lazy" decoding="async">
        </button>
        <div class="faccia dorso" inert>${dorso(c, i)}</div>
      </div>
    </div>`).join('');
}

/* telefono: la carta toccata viene avanti, grande, e si gira: così il retro si legge bene */
const zoom = document.createElement('div'); zoom.id = 'czoom'; zoom.className = 'sv2'; zoom.setAttribute('role', 'dialog'); zoom.setAttribute('aria-modal', 'true'); zoom.inert = true;
document.body.appendChild(zoom);
let zoomDa = null;
const apriCarta = i => {
  const c = S.carte.lista[i]; zoomDa = document.activeElement;
  zoom.setAttribute('aria-label', t(c.titolo));
  zoom.innerHTML = `<div class="carta" style="--c:${c.colore}"><div class="carta-in">
    <div class="faccia fronte"><img src="${c.img}" width="${c.w}" height="${c.h}" alt="" loading="lazy" decoding="async"></div>
    <div class="faccia dorso">${dorso(c, i)}</div></div></div>`;
  zoom.inert = false; zoom.classList.add('on');
  requestAnimationFrame(() => requestAnimationFrame(() => zoom.classList.add('girata')));
  setTimeout(() => { const b = $('a.btn', zoom); if (b) b.focus({ preventScroll: true }); }, 700);
};
const chiudiCarta = () => { if (!zoom.classList.contains('on')) return; zoom.classList.remove('girata', 'on'); zoom.inert = true; if (zoomDa && zoomDa.focus) zoomDa.focus({ preventScroll: true }); };
zoom.addEventListener('click', e => { if (e.target.closest('a.btn') || e.target.closest('.rigira') || !e.target.closest('.carta')) chiudiCarta(); });
addEventListener('keydown', e => { if (e.key === 'Escape') chiudiCarta(); });
const piccolo = matchMedia('(max-width:699px)');

/* ---------- la nostra cucina (al posto del menu scritto, per ora) ---------- */
let GAL = S.galleria.lista;
const grande = id => `media/v3/strip_${id}.webp`;
function renderMenu() {
  $('#menuTit').textContent = t(M.titolo);
  $('#menuMotto').textContent = t(M.motto);
  $('#frasi').innerHTML = (M.frasi || []).map((f, i) => `<li style="--i:${i}">${esc(t(f))}</li>`).join('');
  $('#cucinaCta').textContent = t(M.bottone);
}

/* ---------- interazioni (solo dentro carte e menu) ---------- */
document.addEventListener('click', e => {
  const fronte = e.target.closest('#carte .fronte');
  if (fronte) { const c = fronte.closest('.carta');
    if (piccolo.matches) { apriCarta(+c.dataset.i); return; }
    const d = $('.dorso', c); c.classList.add('girata'); fronte.inert = true; d.inert = false;
    setTimeout(() => $('a', d).focus({ preventScroll: true }), 350); return; }
  const rg = e.target.closest('#carte .rigira');
  if (rg) { const c = rg.closest('.carta'), f = $('.fronte', c); c.classList.remove('girata'); $('.dorso', c).inert = true; f.inert = false; f.focus({ preventScroll: true }); return; }
});

/* foto ingrandita */
const lb = $('#sv2lb'), lbImg = $('img', lb); let lbI = 0;
const apriFoto = i => { const n = GAL.length; lbI = (i + n) % n; const f = GAL[lbI]; lbImg.src = grande(f.id); lbImg.alt = t(f.alt); if (!lb.open) lb.showModal(); };
lb.addEventListener('click', e => { if (e.target.closest('.pr')) apriFoto(lbI - 1); else if (e.target.closest('.nx')) apriFoto(lbI + 1); else if (e.target !== lbImg) lb.close(); });
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') apriFoto(lbI - 1); if (e.key === 'ArrowRight') apriFoto(lbI + 1); });
let tx0 = null;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; tx0 = null; if (Math.abs(dx) > 50) apriFoto(lbI + (dx < 0 ? 1 : -1)); }, { passive: true });
$('#sv2lb .x').setAttribute('aria-label', ui('chiudi')); $('#sv2lb .pr').setAttribute('aria-label', ui('prec')); $('#sv2lb .nx').setAttribute('aria-label', ui('succ'));

/* le carte si distribuiscono quando la sezione entra in vista */
if (!$('#carte')) {}
else if ('IntersectionObserver' in window && !RM) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }), { threshold: .22 }).observe($('#carte'));
else $('#carte').classList.add('in');

renderCarte(); renderMenu();

/* le frasi della cucina salgono una dopo l'altra quando arrivi alla sezione */
if ('IntersectionObserver' in window && !RM) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .18 }).observe($('#menu'));
else $('#menu').classList.add('in');
})();
