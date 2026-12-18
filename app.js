/* Impact Beauty · concept preview by Local Form.
   MENU = every bookable service on their Square page (book.squareup.com, read 2026-11-30).
   Prices and times are Square's own; names tidied for reading. p = price in $ (null = "price varies"),
   from = true when Square says "and up"/"start at", t = minutes, plus = Square shows "min+". */
const SQUARE = 'https://book.squareup.com/appointments/xe2u8icr244vry/location/P6MJ2DZJJKKSF/services';
const HOURS = { 0: null, 1: [10, 19], 2: null, 3: [10, 19], 4: [10, 19], 5: [10, 19], 6: [8, 17] }; // Google, 2026-11-30
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const MENU = {
  hair: {
    label: 'Hair', groups: [
      { id: 'cuts', name: 'Cuts', img: 'hair-cut', items: [
        ['cwb-s', 'Cut, wash & blow-dry · short', 45, 45],
        ['cwb-m', 'Cut, wash & blow-dry · medium', 50, 60],
        ['cwb-l', 'Cut, wash & blow-dry · long', 55, 60],
        ['cwb-xl', 'Cut, wash & blow-dry · extra long', 65, 30],
        ['cut-wash', 'Cut & wash (no blow-dry)', 35, 30],
        ['cut', 'Haircut only (no wash or dry)', 30, 30],
        ['frame', 'Face-frame cut', 15, 15],
        ['bangs', 'Bangs cut', 10, 10],
      ] },
      { id: 'colour', name: 'Colour', img: 'hair-colour', items: [
        ['colour', 'Hair colour', 150, 150],
        ['roots', 'Root touch-up (no blow-dry or cut)', null, 30, { plus: 1 }],
        ['deep', 'Deep conditioner (with any hair service)', 15, 25],
      ] },
      { id: 'style', name: 'Styling', img: 'hair-style', items: [
        ['silk', 'Silk press, curly hair', 46, 90, { from: 1, to: 75 }],
        ['updo', 'Ponytails, buns, braids & curls', null, 30, { plus: 1 }],
        ['blow', 'Wash & blow-dry (flat iron $10 extra)', null, 25, { plus: 1 }],
        ['wash', 'Wash only', 15, 10],
      ] },
      { id: 'men', name: 'Men & kids', img: 'hair-men', items: [
        ['m-cut', "Men's haircut", 18, 30, { from: 1 }],
        ['m-cutwash', "Men's cut & wash with blow-dry", 30, 30],
        ['m-colour', "Men's colour", 40, 35],
        ['m-beard', 'Beard trim', 7, 5],
        ['m-shape', 'Shape-up', 10, 5],
        ['m-wash', "Men's wash only", 10, 5],
        ['b-cut', "Boys' haircut", 20, 20],
        ['g-cut', "Girls' haircut (no wash or dry)", 25, 25],
        ['g-cutwash', "Girls' cut & wash, 10 and under", 30, 30],
        ['g-cwb', "Girls' wash, cut & blow-dry, 8 and under", 40, 30],
      ] },
    ] },
  nails: {
    label: 'Nails', groups: [
      { id: 'mani', name: 'Manicure', img: 'nail-mani', items: [
        ['gel-mani', 'Gel manicure', 40, 30],
        ['fr-gel-mani', 'French gel manicure', 45, 45],
        ['mani', 'Regular manicure', null, 20, { plus: 1 }],
        ['fr-mani', 'French manicure', 30, 30],
        ['gel-change', 'Gel colour change', 35, 30],
        ['polish', 'Polish change', 12, 15],
        ['g-gel', "Girls' gel manicure", 30, 30],
      ] },
      { id: 'pedi', name: 'Pedicure', img: 'nail-gel', items: [
        ['spa-pedi', 'Spa pedicure', 45, 45],
        ['spa-gel-pedi', 'Spa gel pedicure', 58, 60],
        ['gel-pedi', 'Gel pedicure', 40, 30],
        ['fr-gel-pedi', 'French gel pedicure', 45, 45],
        ['pedi', 'Regular pedicure', 28, 30],
        ['fr-pedi', 'Regular French pedicure', 33, 40],
        ['m-pedi', "Men's pedicure", 30, 35],
        ['toe', 'Toe polish change', 12, 15],
        ['callus', 'Callus removal', 10, 10],
      ] },
      { id: 'sets', name: 'Full sets', img: 'nail-set', items: [
        ['sns', 'SNS dip powder full set', 50, 90],
        ['sns-ombre', 'Ombré SNS full set', 58, 90],
        ['sns-fr', 'French SNS full set', 58, 90],
        ['sns-own', 'French SNS on your own nails', 55, 30],
        ['uv', 'UV gel full set', 65, 30],
        ['acr-off', 'Acrylic removal + regular manicure', 35, 30],
        ['off', 'Gel or SNS removal', 8, 10],
      ] },
      { id: 'combo', name: 'Mani + pedi', img: 'nail-combo', items: [
        ['gel-reg', 'Gel manicure + regular pedicure', 65, 90],
        ['fr-gel-both', 'French gel mani + French gel pedi', 85, 90],
        ['fr-reg-both', 'French mani + French pedi', 60, 90],
        ['g-both', "Girls' manicure + pedicure", 35, 30],
      ] },
    ] },
};
const BROWS = [['brow', 'Eyebrow wax or thread', 10, 10], ['brow-tint', 'Eyebrow wax or thread + tint', 20, 20], ['tint', 'Eyebrow tint only', 10, 15], ['lip', 'Lip wax or thread', 6, 5], ['chin', 'Chin wax or thread', 7, 10], ['sides', 'Sideburns wax or thread', 12, 10], ['face', 'Full face wax or thread', 30, 30]];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = n => `assets/img/${n}.webp`;
const find = (chair, id) => { for (const g of MENU[chair].groups) for (const it of g.items) if (it[0] === id) return { g, it }; return null; };
const mins = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}` : `${m} min`;
const priceOf = it => { const o = it[4] || {}; if (it[2] == null) return 'price at the salon'; if (o.to) return `$${it[2]}–${o.to}`; return `${o.from ? 'from ' : ''}$${it[2]}`; };
const timeOf = it => mins(it[3]) + ((it[4] || {}).plus ? '+' : '');

const state = { hair: 'cwb-m', nails: 'gel-mani', brow: null };
const q = new URLSearchParams(location.search);
if (q.has('hair')) state.hair = q.get('hair') === 'none' ? null : (find('hair', q.get('hair')) ? q.get('hair') : state.hair);
if (q.has('nails')) state.nails = q.get('nails') === 'none' ? null : (find('nails', q.get('nails')) ? q.get('nails') : state.nails);

/* ---------- hero: the two chairs ---------- */
function paintHalf(chair, swap) {
  const half = $(`.half[data-chair="${chair}"]`);
  const pick = state[chair] && find(chair, state[chair]);
  const img = pick ? pick.g.img : (chair === 'hair' ? 'hair-cut' : 'nail-mani');
  const layers = $$('.half-img', half);
  const on = layers.find(l => l.classList.contains('on')) || layers[0];
  if (on.dataset.img !== img) {
    const off = layers.find(l => l !== on);
    off.src = IMG(img); off.dataset.img = img; off.alt = ALT[img] || '';
    const show = () => { off.classList.add('on'); on.classList.remove('on'); };
    off.complete ? show() : off.addEventListener('load', show, { once: true });
  }
  const [nm, variant] = pick ? pick.it[1].split(' · ') : [];
  $('.half-pick b', half).textContent = pick ? nm.replace(/ \(.*\)$/, '') : `No ${chair} this time`;
  $('.half-pick small', half).textContent = pick ? [variant && variant[0].toUpperCase() + variant.slice(1), timeOf(pick.it), priceOf(pick.it)].filter(Boolean).join(' · ') : 'Tap to add';
  half.classList.toggle('is-empty', !pick);
  if (swap && !reduce) { half.classList.remove('gloss'); void half.offsetWidth; half.classList.add('gloss'); }
}
const ALT = {
  'hair-cut': 'A short brown bob cut at Impact Beauty', 'hair-colour': 'Blonde balayage done at Impact Beauty', 'hair-style': 'Long silver curls styled at Impact Beauty', 'hair-men': 'Layered cut with ash highlights at Impact Beauty',
  'nail-mani': 'Sage green gel manicure with a glitter accent', 'nail-gel': 'Red French tips with hearts', 'nail-set': 'Nude set with black and gold swirls', 'nail-combo': 'Bright almond set with ombré and leaf art',
};

function totals() {
  const its = ['hair', 'nails'].map(c => state[c] && find(c, state[c]).it).filter(Boolean);
  if (state.brow) its.push(BROWS.find(b => b[0] === state.brow));
  let t = 0, p = 0, varies = false, from = false, plus = false;
  its.forEach(it => { t += it[3]; const o = it[4] || {}; if (it[2] == null) varies = true; else p += it[2]; if (o.from) from = true; if (o.plus) plus = true; });
  return { its, t, p, varies, from, plus };
}
function paintTicket() {
  const T = totals();
  const names = T.its.map(it => it[1].replace(/ \(.*\)$/, ''));
  $('#tk-what').textContent = names.length ? names.join(' + ') : 'Pick a hair or nail service';
  $('#tk-time').textContent = T.its.length ? `About ${mins(T.t)}${T.plus ? '+' : ''}` : '—';
  $('#tk-price').textContent = !T.its.length ? '' : (T.p ? `${T.from ? 'from ' : ''}$${T.p}${T.varies ? ' + salon price' : ''}` : 'price at the salon');
  $('#tk-note').textContent = T.its.length > 1 ? 'Times added back to back. Prices from their Square booking.' : 'Prices from their Square booking.';
  $('#tk-brow').textContent = state.brow ? BROWS.find(b => b[0] === state.brow)[1] : 'Add brows or wax';
  $('#tk-brow').closest('button').classList.toggle('is-on', !!state.brow);
  const line = T.its.length ? `${mins(T.t)}${T.plus ? '+' : ''}${T.p ? ` · ${T.from ? 'from ' : ''}$${T.p}${T.varies ? '+' : ''}` : ''}` : 'Nothing picked yet';
  $('#dock-sum').textContent = line;
  $('#sheet-sum').textContent = `Your visit now: ${line}`;
  const u = new URL(location.href); u.searchParams.set('hair', state.hair || 'none'); u.searchParams.set('nails', state.nails || 'none');
  history.replaceState(null, '', u.search + location.hash);
}

/* ---------- the picker sheet ---------- */
const sheet = $('#sheet');
let sheetChair = null, lastFocus = null;
function openSheet(chair) {
  sheetChair = chair; lastFocus = document.activeElement;
  const data = chair === 'brows' ? null : MENU[chair];
  $('#sheet-title').textContent = chair === 'brows' ? 'Brows & wax' : `${data.label} chair`;
  const cur = chair === 'brows' ? state.brow : state[chair];
  const groups = chair === 'brows' ? [{ id: 'brows', name: 'Brows & wax', items: BROWS }] : data.groups;
  const curG = (cur && groups.find(g => g.items.some(i => i[0] === cur))) || groups[0];
  $('#sheet-tabs').innerHTML = groups.length > 1 ? groups.map(g => `<button type="button" role="tab" data-g="${g.id}" aria-selected="${g === curG}">${g.name}</button>`).join('') : '';
  const list = g => g.items.map(it => `<li><button type="button" class="opt" data-id="${it[0]}" aria-pressed="${it[0] === cur}"><span>${it[1]}</span><small>${timeOf(it)} · ${priceOf(it)}</small></button></li>`).join('')
    + `<li><button type="button" class="opt opt-none" data-id="" aria-pressed="${!cur}"><span>${chair === 'brows' ? 'No brows or wax' : `No ${data.label.toLowerCase()} this time`}</span></button></li>`;
  const showG = g => { $('#sheet-list').innerHTML = list(g); $$('#sheet-tabs [role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.g === g.id)); };
  showG(curG);
  $('#sheet-tabs').onclick = e => { const b = e.target.closest('[data-g]'); if (b) showG(groups.find(g => g.id === b.dataset.g)); };
  sheet.dataset.chair = chair;
  sheet.hidden = false; document.documentElement.classList.add('sheet-open');
  requestAnimationFrame(() => { sheet.classList.add('open'); ($('.opt[aria-pressed=true]', sheet) || $('.opt', sheet)).focus({ preventScroll: true }); });
}
function closeSheet() {
  sheet.classList.remove('open'); document.documentElement.classList.remove('sheet-open');
  setTimeout(() => { if (!sheet.classList.contains('open')) sheet.hidden = true; if (typeof placeDock === 'function') placeDock(); }, reduce ? 0 : 260);
  lastFocus && lastFocus.focus({ preventScroll: true });
}
$('#sheet-list').addEventListener('click', e => {
  const b = e.target.closest('.opt'); if (!b) return;
  const id = b.dataset.id || null;
  if (sheetChair === 'brows') state.brow = id; else { state[sheetChair] = id; paintHalf(sheetChair, true); }
  paintTicket(); closeSheet();
});
$$('[data-close]').forEach(b => b.addEventListener('click', closeSheet));
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
$$('.half').forEach(h => h.addEventListener('click', () => openSheet(h.dataset.chair)));
$('#tk-brow-btn').addEventListener('click', () => openSheet('brows'));

/* ---------- open today (New York time) ---------- */
function nyNow() {
  const pin = q.get('now'); if (pin) return new Date(pin);
  const s = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }); return new Date(s);
}
const fmtH = h => { const ap = h >= 12 ? 'pm' : 'am'; const x = h % 12 || 12; return `${x}${ap}`; };
function openLine() {
  const n = nyNow(), d = n.getDay(), h = HOURS[d], hr = n.getHours() + n.getMinutes() / 60;
  if (h && hr >= h[0] && hr < h[1]) return `Open today until ${fmtH(h[1])}`;
  if (h && hr < h[0]) return `Opens today at ${fmtH(h[0])}`;
  for (let i = 1; i < 8; i++) { const dd = (d + i) % 7; if (HOURS[dd]) return `Closed now · opens ${i === 1 ? 'tomorrow' : DAYS[dd]} at ${fmtH(HOURS[dd][0])}`; }
  return 'Call for hours';
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Every hero swap photo, by path (warmed after load so a swap is instant).
const SWAPS = ['assets/img/hair-colour.webp', 'assets/img/hair-style.webp', 'assets/img/hair-men.webp', 'assets/img/nail-gel.webp', 'assets/img/nail-set.webp', 'assets/img/nail-combo.webp'];
addEventListener('load', () => setTimeout(() => SWAPS.forEach(src => { const i = new Image(); i.decoding = 'async'; i.src = src; }), 600));
paintHalf('hair'); paintHalf('nails'); paintTicket();
$('#open-line').textContent = openLine();
$$('a[data-square]').forEach(a => a.href = SQUARE);
requestAnimationFrame(() => document.documentElement.classList.add('ready'));

/* ---------- full menu with Add ---------- */
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function menuPanel(chair) {
  const groups = chair === 'brows' ? [{ id: 'brows', name: 'Brows & wax', items: BROWS }] : MENU[chair].groups;
  const wide = matchMedia('(min-width: 900px)').matches;
  const low = g => { const p = g.items.map(i => i[2]).filter(x => x != null); return p.length ? `from $${Math.min(...p)}` : ''; };
  return `<div class="m-grid">${groups.map((g, gi) => `<details class="m-card" data-reveal${wide || gi === 0 ? ' open' : ''}><summary><h3>${g.name}</h3><small>${g.items.length} · ${low(g)}</small></summary><ul>${g.items.map(it =>
    `<li><span class="m-name">${esc(it[1])}</span><span class="m-meta">${timeOf(it)} · <b>${priceOf(it)}</b></span><button type="button" class="m-add" data-chair="${chair}" data-id="${it[0]}" aria-label="Add ${esc(it[1])} to my visit">Add</button></li>`).join('')}</ul></details>`).join('')}</div>`;
}
['hair', 'nails', 'brows'].forEach(c => { $(`#mp-${c}`).innerHTML = menuPanel(c); });
const mtabs = $$('.menu-tabs [role=tab]');
function showTab(b, focus) {
  mtabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
  $$('#' + b.getAttribute('aria-controls') + ' [data-reveal]').forEach(e => e.classList.add('is-visible'));
  if (focus) b.focus();
}
mtabs.forEach((b, i) => {
  b.addEventListener('click', () => showTab(b));
  b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); showTab(mtabs[(i + d + mtabs.length) % mtabs.length], true); } });
});
function markAdded() { $$('.m-add').forEach(b => { const on = (b.dataset.chair === 'brows' ? state.brow : state[b.dataset.chair]) === b.dataset.id; b.classList.toggle('is-on', on); b.textContent = on ? 'In your visit' : 'Add'; }); }
$('.menu').addEventListener('click', e => {
  const b = e.target.closest('.m-add'); if (!b) return;
  const c = b.dataset.chair, id = b.dataset.id;
  if (c === 'brows') state.brow = id; else { state[c] = id; paintHalf(c, true); }
  paintTicket(); markAdded(); bumpDock();
});
/* ---------- the docked mini ticket: the visit stays in view while you add from the menu ---------- */
const dock = $('#dock'), plan = $('#plan'), req = $('#request');
function placeDock() {
  const r = plan.getBoundingClientRect(), f = req.getBoundingClientRect();
  const show = r.bottom < $('.bar').offsetHeight &&!(f.top < innerHeight && f.bottom > 0) && sheet.hidden;
  dock.classList.toggle('show', show);
}
let dockRaf = 0;
addEventListener('scroll', () => { if (!dockRaf) dockRaf = requestAnimationFrame(() => { dockRaf = 0; placeDock(); }); }, { passive: true });
addEventListener('resize', placeDock);
function bumpDock() { placeDock(); if (reduce) return; dock.classList.toggle('bump', false); void dock.offsetWidth; dock.classList.toggle('bump', true); }

/* ---------- back to top: every #top link really goes to the top ---------- */
$$('a[href="#top"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  history.replaceState(null, '', location.pathname + location.search);
  $('.brand').focus({ preventScroll: true });
}));

/* ---------- request form ---------- */
const fHair = $('#f-hair'), fNails = $('#f-nails'), fDay = $('#f-day');
const opts = chair => `<option value="">No ${chair === 'hair' ? 'hair' : 'nails'} this time</option>` + MENU[chair].groups.map(g => `<optgroup label="${g.name}">${g.items.map(it => `<option value="${it[0]}">${esc(it[1])}</option>`).join('')}</optgroup>`).join('');
fHair.innerHTML = opts('hair'); fNails.innerHTML = opts('nails');
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
fDay.min = ymd(nyNow());
function syncForm() { fHair.value = state.hair || ''; fNails.value = state.nails || ''; }
syncForm();
$('#tk-request').addEventListener('click', () => {
  syncForm();
  if (state.brow) { const n = $('#f-notes'); const b = BROWS.find(x => x[0] === state.brow)[1]; if (!n.value.includes(b)) n.value = (n.value ? n.value + '\n' : '') + 'Also: ' + b; }
  setTimeout(() => $('#f-name').focus({ preventScroll: true }), reduce ? 0 : 500);
});
fDay.addEventListener('change', () => {
  const h = $('#f-day-hint'); if (!fDay.value) { h.textContent = ''; return; }
  const d = new Date(fDay.value + 'T12:00').getDay();
  h.textContent = HOURS[d] ? `${DAYS[d]}: open ${fmtH(HOURS[d][0])} – ${fmtH(HOURS[d][1])}` : `They're closed on ${DAYS[d]}s. Pick another day?`;
  h.classList.toggle('warn', !HOURS[d]);
});
$('#req-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, err = $('#f-err');
  const name = f.elements.name.value.trim(), phone = f.elements.phone.value.replace(/\D/g, '');
  const bad = !name ? ['f-name', 'Add your name so the salon knows who to call.'] : phone.length < 10 ? ['f-phone', 'Add a phone number (10 digits) for the confirmation.'] : null;
  $$('#req-form [aria-invalid]').forEach(x => x.removeAttribute('aria-invalid'));
  if (bad) { err.textContent = bad[1]; err.hidden = false; const el = $('#' + bad[0]); el.setAttribute('aria-invalid', 'true'); el.focus(); return; }
  err.hidden = true;
  const sv = id => { for (const c of ['hair', 'nails']) { const x = id && find(c, id); if (x) return x.it[1]; } return null; };
  const what = [sv(fHair.value), sv(fNails.value)].filter(Boolean).join(' + ') || 'A visit';
  const day = fDay.value ? new Date(fDay.value + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : 'the first day that works';
  const time = (f.querySelector('input[name=time]:checked') || {}).value || 'any time';
  $('#done-what').textContent = `${what}, ${day}, ${time}, for ${name.split(' ')[0]}.`;
  f.hidden = true; const d = $('#done'); d.hidden = false; d.focus();
});
$('#done-again').addEventListener('click', () => { const f = $('#req-form'); f.reset(); syncForm(); $('#f-day-hint').textContent = ''; $('#done').hidden = true; f.hidden = false; $('#f-name').focus(); });

/* ---------- today's hours ---------- */
const todayRow = $(`.hours tr[data-d="${nyNow().getDay()}"]`);
if (todayRow) { todayRow.classList.add('today'); todayRow.querySelector('th').insertAdjacentHTML('beforeend', ' <span class="today-tag">today</span>'); }
markAdded();

/* ---------- reveal (house snippet) ---------- */
(() => {
  const els = $$('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-visible')); return; }
  const n = new Map();
  els.forEach(e => { const p = e.parentElement, i = n.get(p) || 0; e.style.setProperty('--d', Math.min(i, 6) * .08 + 's'); n.set(p, i + 1); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } }), { threshold: .01, rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
  setTimeout(() => els.forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('is-visible'); }), 1500);
})();

/* photo rail: the quiet "Swipe for more" hint fades once the rail has been moved (2026-12-17) */
(() => { const r = document.querySelector('.ph-rail'), h = document.getElementById('ph-hint'); if (!r || !h) return; r.addEventListener('scroll', () => { if (r.scrollLeft > 40) h.classList.add('gone'); }, { passive: true }); })();
