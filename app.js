/* Jime & Moi · app shell for toronto.html.
   Celular (≤900px): bottom tabs (Mapa · Plan · Lugares · Libreta · Plata), full-screen map with day pills and
   swipeable stop cards, the Plan drawn as a transit line per day, a searchable Lugares grid, the Libreta of tips,
   and a place sheet (photos, menú, horario, cómo llegar, Uber, cerca de acá) for every place.
   Compu: the same place sheet opens from a "Detalles" button in the map popups.
   Uses the globals of planner.js (map, MAP_OK, dayMarkers, spotMarkers, dayLines, photosFor, sizeImg, WXLIVE…). */
(function () {
'use strict';
const MOBILE = matchMedia('(max-width: 900px)').matches;
const INFO = window.PLACE_INFO || {}, TIPS = window.TIPS || [], TODO = window.TODO || [];
const L0 = LODGING[0];
const byId = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/* ===================== places index ===================== */
const CLEAN = /^(Almuerzo|Cena splurge|Cena|Opcional|Poutine de medianoche):\s*/;
const cleanName = n => String(n).replace(/^[\p{Extended_Pictographic}️‍\s]+/u, '').replace(CLEAN, '').trim();
function km(a, b) {
  const R = 6371, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const PLACES = [], BYKEY = {}, SITE2P = new Map();
const add = p => { PLACES.push(p); BYKEY[p.key] = p; return p; };
add({ key: 'airbnb', name: L0.name, cat: 'hotel', ic: '🏠', lat: L0.lat, lng: L0.lng, pk: 'airbnb', note: L0.note, p: '✅ Pagado', grp: 'cerca', visits: [], kind: 'stay' });
TRIP.forEach((d, di) => d.sites.forEach((s, si) => {
  let key = s.pk || ('s' + di + '-' + si), p = BYKEY[key];
  if (p && km(p, s) > 0.6) { key = key + '~' + di + '-' + si; p = BYKEY[key]; }
  if (!p) p = add({ key, name: cleanName(s.name), cat: s.fc, ic: s.ic, lat: s.lat, lng: s.lng, pk: s.pk, note: s.note, p: s.p, hot: s.hot, visits: [], kind: 'site' });
  p.visits.push({ di, si, s });
  SITE2P.set(s, p);
}));
SPOTS.forEach(sp => {
  let p = BYKEY[sp.id];
  if (p && p.kind !== 'spot') { p.grp = p.grp || sp.grp; p.spot = sp; p.hot = p.hot || sp.hot; p.ig = p.ig || sp.ig; p.spotName = sp.name; if (!p.city) p.city = sp.city; }
  else p = add({ key: sp.id, name: sp.name, cat: sp.cat, ic: sp.ic, lat: sp.lat, lng: sp.lng, pk: sp.pk, note: sp.note, p: sp.p, hot: sp.hot, grp: sp.grp, city: sp.city, ig: sp.ig, visits: [], kind: 'spot', spot: sp });
  sp._place = p;
});
PLACES.forEach(p => {
  const inf = INFO[p.key] || INFO[p.key.split('~')[0]] || null;
  p.info = (inf && p.key.includes('~') && inf.name && cleanName(p.visits[0].s.name) !== inf.name) ? null : inf;
  if (p.info && p.info.name) p.name = p.info.name; else if (p.spotName && p.kind !== 'stay') p.name = p.spotName;
  p.dist = km(L0, p);
});
const col = p => FCCOL[p.cat] || '#93A4BC';
const catLbl = p => FCLBL[p.cat] || 'Lugar';
const photos = p => photosFor(p.pk);
const thumb = (p, w) => { const ph = photos(p)[0]; return ph ? `<img loading="lazy" decoding="async" src="${esc(sizeImg(ph.url, w, w))}" alt="" onerror="this.replaceWith(document.createTextNode('${p.ic || '📍'}'))">` : (p.ic || '📍'); };
function distTxt(p) {
  const k = p.dist;
  if (k < 0.12) return 'En el Airbnb';
  if (k < 2.6) return `🚶 ${Math.max(2, Math.round(k * 1.3 / 4.8 * 60))} min a pie del Airbnb`;
  if (k < 40) return `${k < 10 ? k.toFixed(1) : Math.round(k)} km del Airbnb`;
  return `${Math.round(k)} km · ~1h30 en auto`;
}
const LONGW = { Lun: 'Lunes', Mar: 'Martes', 'Mié': 'Miércoles', Jue: 'Jueves', Vie: 'Viernes', 'Sáb': 'Sábado', Dom: 'Domingo' };
const LONGM = { Dic: 'diciembre', Ene: 'enero' };
function longDate(d) { const [w, n, m] = d.date.split(' '); return `${LONGW[w] || w} ${n} de ${LONGM[m] || m}`; }
function wxTxt(di) { const w = WXLIVE[di]; return (w && w.max != null) ? `${wmo(w.code)} ${Math.round(w.max)}° / ${Math.round(w.min)}°` : `🌡️ ${TRIP[di].wx}`; }
function wxShort(di) { const w = WXLIVE[di]; return (w && w.max != null) ? `${wmo(w.code)} ${Math.round(w.max)}°` : TRIP[di].wx.split('/')[0]; }
function daysToGo() { const s = new Date(...CFG.start, 0, 0, 0); return Math.ceil((s - new Date()) / 86400000); }

/* ===================== toast ===================== */
let toastEl, toastT;
function toast(msg) {
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'm-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
  toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2600);
}

/* ===================== place sheet (both) ===================== */
let sheet, back, sheetKey = null, onSheetMap = null;
const saved = new Set(store.get('jm:saved', []));
function buildSheet() {
  back = document.createElement('div'); back.className = 'sh-back';
  sheet = document.createElement('section'); sheet.className = 'sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true');
  sheet.innerHTML = '<div class="sh-grab"><span></span></div><button class="sh-x" aria-label="Cerrar">✕</button><div class="sh-scroll"></div>';
  document.body.append(back, sheet);
  back.onclick = () => closeSheet();
  sheet.querySelector('.sh-x').onclick = () => closeSheet();
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheetKey) closeSheet(); });
  /* drag down to close: from the handle, or anywhere while the content is scrolled to the top */
  let y0 = null, dy = 0;
  const sc = () => sheet.querySelector('.sh-scroll');
  sheet.addEventListener('touchstart', e => { if (sc().scrollTop > 0 && !e.target.closest('.sh-grab')) return; if (e.target.closest('.sh-track,.sh-acts,.sh-near')) return; y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
  sheet.addEventListener('touchmove', e => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 0) { sheet.classList.add('drag'); sheet.style.transform = `translateY(${dy}px)`; } }, { passive: true });
  sheet.addEventListener('touchend', () => { if (y0 == null) return; sheet.classList.remove('drag'); sheet.style.transform = ''; if (dy > 110) closeSheet(); y0 = null; dy = 0; });
}
function act(icon, label, href, cls) {
  const ext = href && /^https?:/.test(href);
  return `<a class="sh-act${cls ? ' ' + cls : ''}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}><span class="i">${icon}</span>${label}</a>`;
}
function row(icon, label, html) { return html ? `<div class="sh-row"><span class="i">${icon}</span><div><b>${label}</b>${html}</div></div>` : ''; }
function sheetHtml(p) {
  const inf = p.info || {}, ph = photos(p), c = col(p);
  const q = encodeURIComponent(p.name + (p.city && p.city !== 'Toronto' ? ', ' + p.city : ', Toronto'));
  const gal = ph.length
    ? `<div class="sh-track">${ph.map(x => `<figure><img decoding="async" loading="lazy" src="${esc(sizeImg(x.url, 860, 640))}" alt="${esc(x.caption || p.name)}" onerror="this.closest('figure').remove()">${x.caption ? `<figcaption>${esc(x.caption)}</figcaption>` : ''}</figure>`).join('')}</div>${ph.length > 1 ? `<span class="sh-count">1 / ${ph.length}</span>` : ''}`
    : `<a class="sh-ph" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener"><span class="e">${p.ic || '📍'}</span><span class="t">Ver fotos en Google Maps</span></a>`;
  const chips = [
    ...p.visits.map(v => { const d = TRIP[v.di]; return `<button class="sh-chip day" style="--dc:${DAYCOL[v.di]}" data-day="${v.di}">Día ${d.n} · ${d.date} · ${esc(v.s.t)}</button>`; }),
    p.hot ? `<span class="sh-chip hot">🔥 ${esc(p.hot)}</span>` : '',
    saved.has(p.key) ? '<span class="sh-chip">⭐ Guardado</span>' : ''
  ].join('');
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
  const uber = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${p.lat}&dropoff[longitude]=${p.lng}&dropoff[nickname]=${encodeURIComponent(p.name)}`;
  const ig = inf.ig || p.ig;
  const acts = [
    act('🧭', 'Cómo llegar', dir, 'go'),
    inf.menu ? act('📖', 'Menú', inf.menu) : '',
    inf.res ? act('📅', 'Reserva', inf.res) : '',
    inf.web ? act('🌐', 'Sitio', inf.web) : '',
    ig ? act('◎', 'Instagram', ig) : '',
    inf.tel ? act('📞', 'Llamar', 'tel:' + inf.tel.replace(/[^+\d]/g, '')) : '',
    p.kind !== 'stay' && p.dist > 1.5 ? act('🚕', 'Uber', uber) : '',
    act('👁', 'Street View', gsv(p.lat, p.lng)),
    `<button class="sh-act${saved.has(p.key) ? ' on' : ''}" data-save><span class="i">${saved.has(p.key) ? '⭐' : '☆'}</span>${saved.has(p.key) ? 'Guardado' : 'Guardar'}</button>`,
    `<button class="sh-act" data-share><span class="i">↗</span>Compartir</button>`
  ].join('');
  const price = p.p || (p.visits.find(v => v.s.p) || {}).s?.p;
  const info = [
    row('📍', 'Dirección', inf.addr ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(inf.addr.split('·')[0] + (p.city && p.city !== 'Toronto' ? ', ' + p.city : ', Toronto'))}" target="_blank" rel="noopener">${esc(inf.addr)}</a>` : ''),
    row('🕒', 'Horario en el viaje', esc(inf.hours || '')),
    row('💵', 'Precio', price ? esc(price.replace(/^[\p{Extended_Pictographic}️]+\s*/u, '')) : ''),
    row(p.cat === 'comer' ? '🍽️' : '👀', p.cat === 'super' ? 'Qué comprar' : p.cat === 'comer' ? 'Qué pedir' : (p.cat === 'vintage' || p.cat === 'shops' || p.cat === 'hype') ? 'Qué buscar' : 'Qué no perderse', esc(inf.order || '')),
    row('🎟️', 'Entrada', esc(inf.entry || '')),
    row('💳', 'Pago', esc(inf.pay || '')),
    row('🧭', 'Distancia', esc(distTxt(p)))
  ].join('');
  /* notes: one per visit when they differ (they carry the day's instructions), else the place note */
  const notes = [...new Set(p.visits.map(v => v.s.note).filter(Boolean))];
  const visitsHtml = p.visits.length > 1 || (p.visits.length === 1 && p.spot)
    ? `<div class="sh-sub">En el plan</div><div class="sh-visits">${p.visits.map(v => `<div class="sh-visit" style="--dc:${DAYCOL[v.di]}"><b>Día ${TRIP[v.di].n} · ${esc(v.s.t)} · ${esc(cleanName(v.s.name))}</b>${esc(v.s.note || '')}</div>`).join('')}</div>${p.spot ? `<p class="sh-note">${esc(p.spot.note)}</p>` : ''}`
    : `<p class="sh-note">${esc(notes[0] || p.note || '')}</p>`;
  const near = PLACES.filter(o => o !== p && o.kind !== 'stay' && !(o.cat === 'ruta'))
    .map(o => ({ o, k: km(p, o) })).filter(x => x.k < 3).sort((a, b) => a.k - b.k).slice(0, 8);
  const nearHtml = near.length ? `<div class="sh-sub">Cerca de acá</div><div class="sh-near">${near.map(({ o, k }) =>
    `<button class="sh-nb" data-key="${esc(o.key)}" style="--cc:${col(o)}"><div class="im">${thumb(o, 300)}</div><div class="tx">${esc(o.name)}<small>${k < 1 ? Math.round(k * 1000) + ' m' : k.toFixed(1) + ' km'} · ${esc(catLbl(o))}</small></div></button>`).join('')}</div>` : '';
  const credits = ph.filter(x => x.credit).map(x => esc(x.credit));
  return `<div class="sh-gal" style="--cc:${c}">${gal}</div>
    <div class="sh-body" style="--cc:${c}">
      <div class="sh-cat">${p.ic || ''} ${esc(catLbl(p))}${p.city && p.city !== 'Toronto' ? ' · ' + esc(p.city) : ''}</div>
      <h2>${esc(p.name)}</h2>
      ${chips ? `<div class="sh-chips">${chips}</div>` : ''}
      <div class="sh-acts">${acts}</div>
      <div class="sh-info">${info}</div>
      ${visitsHtml}
      ${nearHtml}
      ${MAP_OK ? '<button class="sh-mapbtn" data-onmap>Ver en el mapa</button>' : ''}
      ${credits.length ? `<p class="sh-credit">${[...new Set(credits)].join(' · ')}</p>` : ''}
    </div>`;
}
function openSheet(p, fromHistory) {
  if (!p) return;
  if (!sheet) buildSheet();
  const sc = sheet.querySelector('.sh-scroll');
  sc.innerHTML = sheetHtml(p); sc.scrollTop = 0;
  const tr = sc.querySelector('.sh-track'), cnt = sc.querySelector('.sh-count');
  if (tr && cnt) tr.addEventListener('scroll', () => { cnt.textContent = `${Math.round(tr.scrollLeft / tr.clientWidth) + 1} / ${tr.children.length}`; }, { passive: true });
  sc.querySelectorAll('[data-key]').forEach(b => b.onclick = () => openSheet(BYKEY[b.dataset.key]));
  sc.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { closeSheet(); if (MOBILE) { showView('plan'); setPlanDay(+b.dataset.day); } else if (typeof focusDay === 'function' && openDay !== +b.dataset.day) focusDay(+b.dataset.day); });
  const sv = sc.querySelector('[data-save]'); if (sv) sv.onclick = () => { saved.has(p.key) ? saved.delete(p.key) : saved.add(p.key); store.set('jm:saved', [...saved]); openSheet(p, true); toast(saved.has(p.key) ? 'Guardado en Lugares ⭐' : 'Quitado de guardados'); if (MOBILE) renderPlaces(); };
  const sh = sc.querySelector('[data-share]'); if (sh) sh.onclick = async () => {
    const url = location.origin + location.pathname + '#lugar/' + encodeURIComponent(p.key);
    try { if (navigator.share) await navigator.share({ title: p.name, text: (p.info && p.info.addr) || p.name, url }); else { await navigator.clipboard.writeText(url); toast('Link copiado'); } } catch (e) {}
  };
  const om = sc.querySelector('[data-onmap]'); if (om) om.onclick = () => { closeSheet(); showOnMap(p); };
  const wasOpen = !!sheetKey; sheetKey = p.key;
  if (MOBILE && !fromHistory) { const st = { sh: p.key }; wasOpen ? history.replaceState(st, '', '#lugar/' + encodeURIComponent(p.key)) : history.pushState(st, '', '#lugar/' + encodeURIComponent(p.key)); }
  requestAnimationFrame(() => { back.classList.add('on'); sheet.classList.add('on'); sheet.querySelector('.sh-x').focus({ preventScroll: true }); });
}
function closeSheet(fromHistory) {
  if (!sheetKey) return;
  sheetKey = null; sheet.classList.remove('on'); back.classList.remove('on');
  if (MOBILE && !fromHistory && history.state && history.state.sh) history.back();
}
function showOnMap(p) {
  if (!MAP_OK) return;
  if (MOBILE) {
    showView('map');
    const v = p.visits[0];
    if (v) selectDay(v.di, false); else if (p.spot && !layerMatch(p.spot)) { layer = 'all'; renderLayers(); }
    mApply(); renderCards(p);
    setTimeout(() => focusPlace(p, 15), 60);
  } else {
    const m = markerOf(p); if (m) { if (!map.hasLayer(m)) { activeFilter = 'all'; syncChips(); applyVisibility(); } flyToSite(p.lat, p.lng, () => m.openPopup()); }
  }
}
function markerOf(p) {
  if (p.kind === 'stay') return L0._m;
  const v = p.visits[0];
  if (v) return dayMarkers.find(m => m._s === v.s);
  return spotMarkers.find(m => m._sp && m._sp._place === p);
}

/* ===================== desktop hook ===================== */
function hookDesktop() {
  document.addEventListener('click', e => { const a = e.target.closest('a[data-tip]'); if (!a) return; e.preventDefault(); const el = byId('ctip-' + a.dataset.tip); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  if (!MAP_OK) return;
  map.on('popupopen', e => {
    const src = e.popup._source; let p = null;
    if (src._s) p = SITE2P.get(src._s); else if (src._sp) p = src._sp._place; else if (src === L0._m) p = BYKEY.airbnb;
    const el = e.popup.getElement(); if (!p || !el) return;
    const rowEl = el.querySelector('.pp-row'); if (!rowEl || rowEl.querySelector('.pp-more')) return;
    const b = document.createElement('button'); b.className = 'pp-go pp-more'; b.type = 'button'; b.textContent = '☰ Detalles';
    b.onclick = () => { map.closePopup(); openSheet(p); };
    rowEl.prepend(b);
  });
}

/* ===================== mobile shell ===================== */
let selDay = null, layer = 'plan', activeKey = null, view = 'map', planDay = 0, placeFilter = 'all', placeQuery = '';
const LAYERS = [
  { k: 'plan', l: '📍 Solo el plan' }, { k: 'cerca', l: '🏠 Cerca del Airbnb' }, { k: 'comer', l: '🍽️ Comer' }, { k: 'hype', l: '👟 Hype' },
  { k: 'vintage', l: '🧥 Vintage' }, { k: 'shops', l: '🛍️ Shopping' }, { k: 'hot', l: '🔥 Viral' }, { k: 'animales', l: '🐾 Animales' },
  { k: 'temporada', l: '🎄 Temporada' }, { k: 'planes', l: '🎟️ Planes' }, { k: 'zaza', l: '🌿 Zaza' }, { k: 'all', l: '✦ Todo' }
];
const FOODG = ['food', 'burger', 'kbbq', 'jbbq', 'steak'];
function layerMatch(sp) {
  if (layer === 'plan') return false; if (layer === 'all') return true; if (layer === 'hot') return !!sp.hot;
  if (layer === 'comer') return sp.cat === 'comer' || FOODG.includes(sp.grp);
  if (layer === 'vintage') return sp.cat === 'vintage' || sp.grp === 'thrift';
  return sp.grp === layer || sp.cat === layer;
}
const TOP = 118, BOT = () => 178 + (parseFloat(getComputedStyle(document.body).getPropertyValue('--mtab')) || 62);
function padOpts(maxZoom) { return { paddingTopLeft: [26, TOP + 14], paddingBottomRight: [26, BOT() + 10], maxZoom: maxZoom || 14 }; }

function mApply() {
  if (!MAP_OK) return;
  dayMarkers.forEach(m => { const show = selDay === null || m._di === selDay; show ? m.addTo(map) : map.removeLayer(m); });
  spotMarkers.forEach(m => { layerMatch(m._sp) ? m.addTo(map) : map.removeLayer(m); });
  emphasize(null);
}
function emphasize(di) {
  Object.entries(dayLines).forEach(([k, arr]) => arr.forEach(l => {
    const sel = selDay === null ? (di === null || +k === di) : +k === selDay;
    l.setStyle({ opacity: sel ? (selDay === null && di === null ? .8 : 1) : (selDay === null ? .22 : .06), weight: (selDay !== null && sel) || (di !== null && +k === di) ? 5 : 4 });
  }));
}
let selIcons = [];
function markSel(p) {
  selIcons.forEach(el => el.classList.remove('sel')); selIcons = [];
  if (!p || !MAP_OK) return;
  const ms = [...dayMarkers.filter(m => SITE2P.get(m._s) === p && map.hasLayer(m)), ...spotMarkers.filter(m => m._sp._place === p && map.hasLayer(m))];
  if (p.kind === 'stay' && L0._m) ms.push(L0._m);
  ms.forEach(m => { const el = m._icon && m._icon.firstElementChild; if (el) { el.classList.add('sel'); selIcons.push(el); } });
}
function focusPlace(p, zoom) {
  if (!MAP_OK) return;
  const z = Math.max(map.getZoom(), zoom || 13);
  const pt = map.project([p.lat, p.lng], z).add([0, (BOT() - TOP) / 2]);
  const target = map.unproject(pt, z);
  prefetchView(target, z);
  map.flyTo(target, z, { duration: .55 });
  markSel(p);
}
function fitDay(di) {
  if (!MAP_OK) return;
  const pts = di === null ? TRIP.flatMap(d => d.sites.map(s => [s.lat, s.lng])) : TRIP[di].sites.map(s => [s.lat, s.lng]);
  const b = L.latLngBounds(pts), o = padOpts(di === null ? 11 : 14);
  prefetchBounds(b, o); map.flyToBounds(b, { ...o, duration: .7 });
}

/* --- cards --- */
let cards = [], settleT = null, progScroll = false;
function cardList() {
  if (selDay !== null) return TRIP[selDay].sites.map((s, si) => ({ type: 'stop', p: SITE2P.get(s), s, di: selDay, si }));
  if (layer !== 'plan') return spotMarkers.filter(m => layerMatch(m._sp)).map(m => ({ type: 'spot', p: m._sp._place })).sort((a, b) => a.p.dist - b.p.dist);
  return TRIP.map((d, di) => ({ type: 'day', di }));
}
function cardHtml(c, i) {
  if (c.type === 'day') {
    const d = TRIP[c.di], cover = d.sites.map(s => SITE2P.get(s)).find(p => photos(p).length) || SITE2P.get(d.sites[0]);
    return `<button class="mc" data-i="${i}" style="--cc:${DAYCOL[c.di]}"><span class="im">${thumb(cover, 200)}</span><span class="tx"><span class="t">Día ${d.n} · ${d.date}</span><span class="n">${esc(d.title)}</span><span class="m">${d.sites.length} paradas · ${esc(wxShort(c.di))}${d.cost ? ' · ' + esc(d.cost) : ''}</span></span></button>`;
  }
  const p = c.p;
  if (c.type === 'stop') {
    return `<button class="mc" data-i="${i}" style="--cc:${DAYCOL[c.di]}"><span class="im">${thumb(p, 200)}</span><span class="tx"><span class="t">${esc(c.s.t)}</span><span class="n">${esc(cleanName(c.s.name))}</span><span class="m">${esc(c.s.p || catLbl(p))}</span></span></button>`;
  }
  return `<button class="mc" data-i="${i}" style="--cc:${col(p)}"><span class="im">${thumb(p, 200)}</span><span class="tx"><span class="t">${esc(catLbl(p))}</span><span class="n">${esc(p.name)}</span><span class="m">${esc(distTxt(p))}</span></span></button>`;
}
function renderCards(focus) {
  const box = byId('mcards'); cards = cardList();
  box.innerHTML = cards.map(cardHtml).join('');
  box.querySelectorAll('.mc').forEach(el => el.onclick = () => {
    const c = cards[+el.dataset.i];
    if (c.type === 'day') selectDay(c.di, true); else openSheet(c.p);
  });
  activeKey = null; box.scrollLeft = 0;
  if (focus) { const i = cards.findIndex(c => c.p === focus); if (i >= 0) scrollToCard(i, true); }
}
function scrollToCard(i, instant) {
  const box = byId('mcards'), el = box.children[i]; if (!el) return;
  progScroll = true; box.scrollTo({ left: el.offsetLeft - 16, behavior: instant ? 'auto' : 'smooth' });
  setActiveCard(i); setTimeout(() => progScroll = false, 500);
}
function setActiveCard(i) {
  const box = byId('mcards'); [...box.children].forEach((el, j) => el.classList.toggle('on', j === i));
  const c = cards[i]; if (!c) return;
  if (c.type === 'day') { activeKey = 'day' + c.di; emphasize(c.di); markSel(null); return; }
  activeKey = c.p.key; markSel(c.p);
}
function onCardsScroll() {
  clearTimeout(settleT);
  settleT = setTimeout(() => {
    if (progScroll) return;
    const box = byId('mcards'), mid = box.scrollLeft + 16 + 4;
    let best = 0, bd = 1e9;
    [...box.children].forEach((el, j) => { const d = Math.abs(el.offsetLeft - mid); if (d < bd) { bd = d; best = j; } });
    const c = cards[best]; if (!c) return;
    const k = c.type === 'day' ? 'day' + c.di : c.p.key;
    if (k === activeKey) return;
    setActiveCard(best);
    if (c.type !== 'day') focusPlace(c.p, c.type === 'stop' ? 13 : 14);
  }, 130);
}
function onMarker(p) {
  if (!p) return;
  const i = cards.findIndex(c => c.p === p);
  if (i < 0) { openSheet(p); return; }
  if (activeKey === p.key) { openSheet(p); return; }
  scrollToCard(i); markSel(p);
}

/* --- day pills + layers --- */
function renderDays() {
  const row = byId('mtDays');
  row.innerHTML = `<button class="dp${selDay === null ? ' on' : ''}" data-d="all" style="--dc:#EDF2F8"><b>Todo</b>el viaje</button>` +
    TRIP.map((d, di) => { const [w, n] = d.date.split(' '); return `<button class="dp${selDay === di ? ' on' : ''}${di === TODAY_I ? ' today' : ''}" data-d="${di}" style="--dc:${DAYCOL[di]}"><i></i><b>${n}</b>${w}${di === TODAY_I ? ' · hoy' : ''}</button>`; }).join('');
  row.querySelectorAll('.dp').forEach(b => b.onclick = () => selectDay(b.dataset.d === 'all' ? null : +b.dataset.d, true));
  const on = row.querySelector('.dp.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function renderLayers() {
  const row = byId('mtLayers');
  row.innerHTML = LAYERS.map(x => `<button class="lc${layer === x.k ? ' on' : ''}" data-l="${x.k}">${x.l}</button>`).join('');
  row.querySelectorAll('.lc').forEach(b => b.onclick = () => {
    layer = b.dataset.l; renderLayers(); mApply(); renderCards();
    if (MAP_OK && selDay === null) {
      if (layer === 'plan') fitDay(null);
      else { const pts = spotMarkers.filter(m => layerMatch(m._sp)).map(m => m.getLatLng()); if (pts.length) map.flyToBounds(L.latLngBounds(pts), { ...padOpts(14), duration: .7 }); }
    }
  });
}
function selectDay(di, fit) {
  selDay = di; renderDays(); mApply(); renderCards();
  if (fit) fitDay(di);
  replaceHash();
}

/* --- views --- */
function showView(v) {
  view = v;
  document.querySelectorAll('.m-tabs [data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  ['plan', 'places', 'tips'].forEach(k => byId('v-' + k).classList.toggle('on', k === v));
  const onMap = v === 'map';
  ['mt', 'mfab', 'mcards'].forEach(id => { const el = byId(id); if (el) el.style.display = onMap ? '' : 'none'; });
  if (onMap && MAP_OK) setTimeout(() => map.invalidateSize(), 30);
  if (v === 'plan') renderPlan();
  if (v === 'places') renderPlaces();
  replaceHash();
}
function replaceHash() {
  if (sheetKey) return;
  const h = view === 'map' ? (selDay === null ? '#mapa' : '#mapa/' + (selDay + 1)) : view === 'plan' ? '#plan/' + (planDay + 1) : view === 'places' ? '#lugares' : '#libreta';
  if (location.hash !== h) history.replaceState(history.state && history.state.sh ? null : history.state, '', h);
}

/* --- Plan: the day as a line --- */
function setPlanDay(di) { planDay = Math.max(0, Math.min(TRIP.length - 1, di)); renderPlan(); byId('v-plan').scrollTop = 0; replaceHash(); }
function renderPlan() {
  const v = byId('v-plan'), di = planDay, d = TRIP[di], dc = DAYCOL[di];
  const togo = daysToGo();
  const strip = TRIP.map((x, j) => { const [w, n] = x.date.split(' '); return `<button class="pd${j === di ? ' on' : ''}${j === TODAY_I ? ' today' : ''}" data-d="${j}" style="--dc:${DAYCOL[j]}" aria-label="Día ${x.n}, ${x.date}"><span class="w">${w}</span><span class="n">${n}</span><span class="x">${esc(wxShort(j))}</span></button>`; }).join('');
  const skm = ROUTE_SITEKM[di] || [];
  const stops = d.sites.map((s, si) => {
    const p = SITE2P.get(s), home = p && p.kind === 'stay';
    const meta = [s.p, skm[si] != null && skm[si] >= 1 ? `🧭 ${skm[si]} km` : ''].filter(Boolean).map(esc).join(' · ');
    return `<li class="st${s.key ? ' key' : ''}${home ? ' home' : ''}"><time>${esc(s.t)}</time><span class="rail"><i></i></span>
      <button class="stc" data-si="${si}" style="--cc:${col(p)}"><span><span class="n">${esc(cleanName(s.name))}</span>${meta ? `<span class="m">${meta}</span>` : ''}<span class="d">${esc(s.note)}</span></span><span class="im">${thumb(p, 200)}</span></button></li>`;
  }).join('') + (ROUTE_RETURNKM[di] != null ? `<li class="st ret"><time></time><span class="rail"><i></i></span><span class="rt">Vuelta al Airbnb · ${ROUTE_RETURNKM[di]} km</span></li>` : '');
  v.innerHTML = `<div class="pv-strip">${strip}</div>
    <div class="pv-hero" style="--dc:${dc}">
      <div class="pv-date">${longDate(d)} · día ${d.n} de ${TRIP.length}${togo > 0 && di === 0 ? ` · faltan ${togo} días` : ''}</div>
      <h1>${esc(d.title)}</h1>
      <div class="pv-meta"><span>${esc(d.trans)}</span><span>${esc(wxTxt(di))}</span>${d.cost ? `<span>💵 ${esc(d.cost)} · CAD, los dos</span>` : ''}${ROUTE_KM[di] ? `<span>🧭 ${ROUTE_KM[di]} km</span>` : ''}</div>
      <p class="pv-blurb">${esc(d.blurb)}</p>
      ${d.live ? `<a class="pv-live" href="${esc(d.live)}">📍 Ruta en vivo · abrir mapa</a>` : ''}
      <details class="pv-tip"><summary>Tip del día</summary><p>${esc(d.tip)}</p></details>
    </div>
    <ol class="line" style="--dc:${dc}">${stops}</ol>
    <div class="pv-nav" style="--dc:${dc}"><button data-nav="-1"${di === 0 ? ' disabled' : ''}>‹ ${di > 0 ? esc(TRIP[di - 1].date.split(' ').slice(0, 2).join(' ')) : ''}</button>${MAP_OK ? '<button class="map" data-nav="map">Ver en el mapa</button>' : '<span></span>'}<button data-nav="1"${di === TRIP.length - 1 ? ' disabled' : ''}>${di < TRIP.length - 1 ? esc(TRIP[di + 1].date.split(' ').slice(0, 2).join(' ')) : ''} ›</button></div>`;
  v.querySelectorAll('.pd').forEach(b => b.onclick = () => setPlanDay(+b.dataset.d));
  v.querySelectorAll('.stc').forEach(b => b.onclick = () => openSheet(SITE2P.get(d.sites[+b.dataset.si])));
  v.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => { const n = b.dataset.nav; if (n === 'map') { showView('map'); selectDay(di, true); } else setPlanDay(di + +n); });
  const on = v.querySelector('.pd.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
function swipe(el, onLeft, onRight) {
  let x0 = null, y0 = 0;
  el.addEventListener('touchstart', e => { if (e.target.closest('.pv-strip,.sh-track')) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 70 && Math.abs(dy) < 45) (dx < 0 ? onLeft : onRight)(); }, { passive: true });
}

/* --- Lugares --- */
const PF = [
  { k: 'all', l: 'Todos' }, { k: 'saved', l: '⭐ Guardados' }, { k: 'plan', l: '📅 En el plan' }, { k: 'comer', l: '🍽️ Comer' },
  { k: 'shops', l: '🛍️ Shopping' }, { k: 'hype', l: '👟 Hype' }, { k: 'vintage', l: '🧥 Vintage' }, { k: 'hot', l: '🔥 Viral' },
  { k: 'animales', l: '🐾 Animales' }, { k: 'vistas', l: '🏔️ Vistas' }, { k: 'museo', l: '🦖 Museos' }, { k: 'actividad', l: '🎢 Actividades' },
  { k: 'temporada', l: '🎄 Temporada' }, { k: 'cerca', l: '🏠 Cerca del Airbnb' }, { k: 'super', l: '🛒 Súper' }, { k: 'zaza', l: '🌿 Zaza' }
];
function placeMatch(p) {
  if (p.cat === 'ruta' && p.kind !== 'stay' && placeFilter !== 'plan' && placeFilter !== 'all') return false;
  switch (placeFilter) {
    case 'all': return true; case 'saved': return saved.has(p.key); case 'plan': return p.visits.length > 0; case 'hot': return !!p.hot;
    case 'comer': return p.cat === 'comer' || FOODG.includes(p.grp);
    case 'vintage': return p.cat === 'vintage' || p.grp === 'thrift';
    case 'temporada': return p.grp === 'temporada'; case 'cerca': return p.grp === 'cerca' || p.dist < 1.2;
    default: return p.cat === placeFilter || p.grp === placeFilter;
  }
}
const firstVisit = p => p.visits.length ? p.visits[0].di * 100 + p.visits[0].si : 1e6;
function renderPlaces() {
  const q = norm(placeQuery).trim();
  let list = PLACES.filter(p => placeMatch(p) && (!q || norm(p.name + ' ' + (p.note || '') + ' ' + ((p.info && (p.info.addr + ' ' + (p.info.order || ''))) || '') + ' ' + catLbl(p) + ' ' + (p.spot ? p.spot.note : '')).includes(q)));
  list = (placeFilter === 'all' || placeFilter === 'plan' || placeFilter === 'saved') && !q ? list.sort((a, b) => firstVisit(a) - firstVisit(b) || a.dist - b.dist) : list.sort((a, b) => a.dist - b.dist);
  byId('lvCount').textContent = `${list.length} ${list.length === 1 ? 'lugar' : 'lugares'}`;
  byId('lvChips').querySelectorAll('.lc').forEach(b => b.classList.toggle('on', b.dataset.f === placeFilter));
  const grid = byId('lvGrid');
  grid.innerHTML = list.length ? list.map(p => {
    const v = p.visits[0];
    const badge = v ? `<span class="bd" style="--dc:${DAYCOL[v.di]}">Día ${TRIP[v.di].n}${p.visits.length > 1 ? ' +' + (new Set(p.visits.map(x => x.di)).size - 1) : ''}</span>` : p.hot ? '<span class="bd hot">🔥 Viral</span>' : '';
    const price = (p.p || (v && v.s.p) || '').replace(/^[\p{Extended_Pictographic}️]+\s*/u, '');
    return `<button class="pc" data-key="${esc(p.key)}" style="--cc:${col(p)}"><span class="im">${thumb(p, 420)}</span>${badge}${saved.has(p.key) ? '<span class="sv">⭐</span>' : ''}<span class="tx"><span class="c">${p.ic || ''} ${esc(catLbl(p))}</span><span class="n">${esc(p.name)}</span><span class="m">${esc(price || distTxt(p))}</span></span></button>`;
  }).join('') : `<div class="lv-empty">${placeFilter === 'saved' ? 'Todavía no guardaste lugares. Abrí uno y tocá ☆ Guardar.' : 'No hay lugares con eso. Probá con otra palabra o filtro.'}</div>`;
  grid.querySelectorAll('.pc').forEach(b => b.onclick = () => openSheet(BYKEY[b.dataset.key]));
}

/* --- Libreta --- */
function renderTips() {
  const v = byId('v-tips'), done = new Set(store.get('jm:todo', []));
  const secs = [
    { id: 'pendientes', ic: '📌', t: 'Pendientes', s: 'Lo que falta antes de viajar', html: `<div class="todo">${TODO.map(x => `<label class="${x.hot ? 'hot' : ''}${done.has(x.id) ? ' done' : ''}"><input type="checkbox" data-todo="${x.id}"${done.has(x.id) ? ' checked' : ''}><span><b>${esc(x.t)}</b><span>${esc(x.s)}</span></span></label>`).join('')}</div>` },
    ...TIPS,
    { id: 'presupuesto', ic: '💰', t: 'Presupuesto para 2', s: 'Lo que cuesta el viaje completo', html: `<div class="budget budget-m" id="budgetM"></div><p class="tip-note">En CAD, comida con impuesto y propina. Lo tuyo, con contraseña, en <a href="plata.html">💰 Plata</a>.</p>` },
    { id: 'notas', ic: '✍️', t: 'Mis notas', s: 'Se guardan en este teléfono', html: `<textarea class="notes" id="notesM" placeholder="Anotá lo que quieras: códigos, nombres, ideas…"></textarea>` },
    { id: 'offline', ic: '📥', t: 'Mapa offline', s: 'Guardalo con Wi-Fi antes de salir', html: '<div id="offlineSlot"></div>' }
  ];
  v.innerHTML = `<div class="mv-h"><h1>Libreta</h1><p>Tips, pendientes y notas del viaje.</p></div>
    <div class="tv-toc">${secs.map(s => `<button class="tv-t" data-open="${s.id}"><span class="i">${s.ic}</span><b>${esc(s.t)}</b><small>${esc(s.s)}</small></button>`).join('')}</div>
    ${secs.map(s => `<section class="tv-sec" id="tip-${s.id}"><button class="tv-h" aria-expanded="false"><span class="i">${s.ic}</span><span><b>${esc(s.t)}</b><small>${esc(s.s)}</small></span></button><div class="tv-c">${s.html}</div></section>`).join('')}
    <div class="tv-links"><a href="inventario.html">🎒 Inventario</a><a href="viaje.html">🎞️ Presentación</a><a href="plata.html">💰 Plata</a></div>`;
  const openSec = (id, scroll) => { const sec = byId('tip-' + id); if (!sec) return; sec.classList.add('open'); sec.querySelector('.tv-h').setAttribute('aria-expanded', 'true'); if (scroll) sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  v.querySelectorAll('.tv-h').forEach(h => h.onclick = () => { const sec = h.parentNode; const o = sec.classList.toggle('open'); h.setAttribute('aria-expanded', o); });
  v.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openSec(b.dataset.open, true));
  v.querySelectorAll('a[data-tip]').forEach(a => a.onclick = e => { e.preventDefault(); openSec(a.dataset.tip, true); });
  v.querySelectorAll('[data-todo]').forEach(cb => cb.onchange = () => { cb.checked ? done.add(cb.dataset.todo) : done.delete(cb.dataset.todo); store.set('jm:todo', [...done]); cb.closest('label').classList.toggle('done', cb.checked); });
  const nt = byId('notesM'); nt.value = store.get('jm:notes', ''); nt.oninput = () => store.set('jm:notes', nt.value);
  /* budget: same rows as the desktop panel */
  const tot = COSTS.reduce((a, c) => a + c[3], 0);
  byId('budgetM').innerHTML = COSTS.map(([i, n, d, val]) => `<div class="brow2"><span class="bi">${i}</span><span class="bn">${esc(n)}</span><span class="bv">$${fmtN(val)}</span><span class="bd">${esc(d)}</span></div>`).join('') + `<div class="btotal"><b>~$${fmtN(tot)} CAD</b><span>≈ ₡${fmtN(tot * RATES.crc)}</span></div>`;
  /* the offline-map box lives in the desktop panel: move it here */
  const ob = byId('offlineBox'); if (ob) byId('offlineSlot').appendChild(ob); else byId('offlineSlot').innerHTML = '<p class="tip-note">Abrí el mapa una vez con Wi-Fi para poder guardarlo.</p>';
  v._open = openSec;
}

/* --- build --- */
function buildMobile() {
  document.body.classList.add('m-on');
  /* planner.js calls these on its own (today's day at boot): route them to the mobile map */
  window.applyVisibility = mApply;
  window.focusDay = di => selectDay(di, true);
  const ui = document.createElement('div'); ui.className = 'm-ui';
  ui.innerHTML = `
    <div class="mt" id="mt"><div class="mt-row" id="mtDays" aria-label="Días"></div><div class="mt-row" id="mtLayers" aria-label="Qué mostrar en el mapa"></div></div>
    <div class="mfab" id="mfab"><button id="fabLoc" aria-label="Mi ubicación">◎</button><button id="fabStyle" aria-label="Cambiar el estilo del mapa">🛰</button></div>
    <div class="mcards" id="mcards"></div>
    <section class="mv" id="v-plan" aria-label="Plan"></section>
    <section class="mv" id="v-places" aria-label="Lugares">
      <div class="lv-top"><div class="mv-h"><h1>Lugares</h1><p id="lvCount"></p></div>
        <label class="lv-search"><span aria-hidden="true">🔎</span><input id="lvQ" type="search" placeholder="Buscar: ramen, vintage, Queen West…" autocomplete="off"><button id="lvX" aria-label="Borrar búsqueda" hidden>✕</button></label>
        <div class="lv-chips" id="lvChips">${PF.map(f => `<button class="lc" data-f="${f.k}">${f.l}</button>`).join('')}</div></div>
      <div class="lv-grid" id="lvGrid"></div>
    </section>
    <section class="mv" id="v-tips" aria-label="Libreta"></section>
    <nav class="m-tabs" aria-label="Secciones">
      <button data-v="map"><span class="i">🗺️</span>Mapa</button><button data-v="plan"><span class="i">📅</span>Plan</button>
      <button data-v="places"><span class="i">📍</span>Lugares</button><button data-v="tips"><span class="i">📓</span>Libreta</button>
      <a href="plata.html"><span class="i">💰</span>Plata</a>
      <a href="tren.html"><span class="i">🚋</span>TTC</a>
    </nav>`;
  document.body.appendChild(ui);
  if (!MAP_OK) { const nm = document.createElement('div'); nm.className = 'm-nomap'; nm.innerHTML = '<p>El mapa no cargó en esta red. El Plan, los Lugares y la Libreta funcionan igual.</p>'; ui.prepend(nm); }
  ui.querySelectorAll('.m-tabs [data-v]').forEach(b => b.onclick = () => { if (b.dataset.v === view && view !== 'map') { byId('v-' + view).scrollTo({ top: 0, behavior: 'smooth' }); return; } showView(b.dataset.v); });
  byId('mcards').addEventListener('scroll', onCardsScroll, { passive: true });
  /* lugares */
  const q = byId('lvQ'), qx = byId('lvX');
  q.addEventListener('input', () => { placeQuery = q.value; qx.hidden = !q.value; renderPlaces(); });
  qx.onclick = () => { q.value = ''; placeQuery = ''; qx.hidden = true; renderPlaces(); q.focus(); };
  byId('lvChips').querySelectorAll('.lc').forEach(b => b.onclick = () => { placeFilter = b.dataset.f; renderPlaces(); byId('v-places').scrollTop = 0; });
  /* plan swipes */
  swipe(byId('v-plan'), () => planDay < TRIP.length - 1 && setPlanDay(planDay + 1), () => planDay > 0 && setPlanDay(planDay - 1));
  /* map */
  if (MAP_OK) {
    dayMarkers.forEach(m => { m.unbindPopup(); m.off('click'); m.on('click', () => onMarker(SITE2P.get(m._s))); });
    spotMarkers.forEach(m => { m.unbindPopup(); m.off('click'); m.on('click', () => onMarker(m._sp._place)); });
    if (L0._m) { L0._m.unbindPopup(); L0._m.off('click'); L0._m.on('click', () => openSheet(BYKEY.airbnb)); }
    let me = null;
    byId('fabLoc').onclick = () => {
      if (!navigator.geolocation) { toast('Este teléfono no da la ubicación'); return; }
      toast('Buscando tu ubicación…');
      navigator.geolocation.getCurrentPosition(pos => {
        const ll = [pos.coords.latitude, pos.coords.longitude];
        if (!me) me = L.marker(ll, { icon: L.divIcon({ html: '<div class="me-dot"></div>', className: '', iconSize: [18, 18], iconAnchor: [9, 9] }), interactive: false, zIndexOffset: 2000 }).addTo(map);
        else me.setLatLng(ll);
        byId('fabLoc').classList.add('on');
        map.flyTo(ll, Math.max(map.getZoom(), 15), { duration: .6 });
      }, () => toast('No se pudo ver tu ubicación: activá el permiso de ubicación para esta página'), { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
    };
    byId('fabStyle').onclick = () => { const next = curView === 'sat' ? 'dark' : 'sat'; setView(next); byId('fabStyle').textContent = next === 'sat' ? '🛰' : '🗺'; };
  }
  renderTips();
  renderDays(); renderLayers(); mApply();
  /* weather arrives later: refresh what shows it */
  const _rt = window.renderTrail; window.renderTrail = function () { _rt.apply(this, arguments); renderDays(); if (view === 'plan') renderPlan(); else if (view === 'map' && selDay === null && layer === 'plan') renderCards(); };
  /* history: back closes the sheet */
  addEventListener('popstate', e => { if (sheetKey && !(e.state && e.state.sh)) closeSheet(true); else if (e.state && e.state.sh && BYKEY[e.state.sh]) openSheet(BYKEY[e.state.sh], true); });
  addEventListener('resize', (() => { let w = innerWidth; return () => { if ((w > 900) !== (innerWidth > 900)) location.reload(); w = innerWidth; }; })());
  route(true);
}
function route(first) {
  const h = decodeURIComponent(location.hash.slice(1)), [a, b] = h.split('/');
  const today = TODAY_I >= 0 && TODAY_I < TRIP.length ? TODAY_I : null;
  planDay = today != null ? today : 0;
  if (a === 'plan') { if (b) planDay = Math.max(0, Math.min(TRIP.length - 1, (+b || 1) - 1)); showView('plan'); }
  else if (a === 'lugares') showView('places');
  else if (a === 'libreta') { showView('tips'); if (b) byId('v-tips')._open(b, true); }
  else if (a === 'lugar' && BYKEY[b]) { showView(MAP_OK ? 'map' : 'places'); selDay = today; renderDays(); mApply(); renderCards(); if (MAP_OK) fitDay(today); history.replaceState(null, '', MAP_OK ? '#mapa' : '#lugares'); openSheet(BYKEY[b]); return; }
  else { showView(MAP_OK ? 'map' : 'plan'); if (a === 'mapa' && b) selDay = (+b || 1) - 1; else if (first) selDay = today; }
  if (view === 'map') { renderDays(); mApply(); renderCards(); if (MAP_OK) { map.invalidateSize(); fitDay(selDay); } }
}

/* ===================== boot ===================== */
window.APP = { openSheet, PLACES, BYKEY };
try {
  if (MOBILE) buildMobile(); else hookDesktop();
} catch (e) {
  console.error('app shell', e); document.body.classList.remove('m-on');
  const ui = document.querySelector('.m-ui'); if (ui) ui.remove();
}
})();
