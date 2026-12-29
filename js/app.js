import { SONGS, CATEGORIES } from './songs.js';
import { buildAbc, firstLabels } from './abc.js';

const view = document.getElementById('view');
const ZOOMS = [0.8, 0.9, 1, 1.15, 1.3, 1.5, 1.75];
const state = {
  cat: 'all',
  q: '',
  zoom: ZOOMS.includes(+localStorage.getItem('mus_zoom')) ? +localStorage.getItem('mus_zoom') : 1,
};
const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (name) => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || '';

function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/* ───────── маршруты ───────── */

function route() {
  const [mode, id] = location.hash.replace(/^#\/?/, '').split('/');
  const instrument = mode === 'guitar' ? 'guitar' : 'piano';
  document.querySelectorAll('.switch-btn').forEach((a) => a.classList.toggle('is-active', a.dataset.mode === instrument));
  document.body.dataset.mode = instrument;
  sheets = [];
  if (instrument === 'guitar') renderGuitar();
  else if (id) renderSong(decodeURIComponent(id));
  else renderPiano();
}

/* ───────── пианино: список ───────── */

function card(song) {
  const notes = firstLabels(song.parts[0].rh, 9);
  return `
    <a class="card" href="#/piano/${song.id}" data-cat="${song.cat}">
      <span class="card-title">${esc(song.title)}</span>
      <span class="card-artist">${esc(song.artist)}</span>
      <span class="card-notes">${notes.map(esc).join('<i>·</i>')}</span>
    </a>`;
}

function renderPiano() {
  document.title = 'Пианино · ShopenBach';
  const n = SONGS.length;
  view.innerHTML = `
    <section class="hero">
      <h1 class="hero-title">Пианино</h1>
      <p class="hero-sub">${n} ${plural(n, 'мелодия', 'мелодии', 'мелодий')}</p>
    </section>
    <div class="tools">
      <label class="search">
        ${icon('search')}
        <input id="q" type="search" placeholder="Найти песню" autocomplete="off" value="${esc(state.q)}">
      </label>
      <div class="chips" role="tablist">
        <button class="chip" data-cat="all">Все</button>
        ${CATEGORIES.map((c) => `<button class="chip" data-cat="${c.id}">${esc(c.name)}</button>`).join('')}
      </div>
    </div>
    <div id="list"></div>`;

  const q = document.getElementById('q');
  q.addEventListener('input', () => { state.q = q.value; renderList(); });
  view.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { state.cat = b.dataset.cat; renderList(); }));
  renderList();
  window.scrollTo(0, 0);
}

function renderList() {
  view.querySelectorAll('.chip').forEach((b) => b.classList.toggle('is-active', b.dataset.cat === state.cat));
  const query = state.q.trim().toLowerCase();
  const songs = SONGS.filter((s) =>
    (state.cat === 'all' || s.cat === state.cat) &&
    (!query || `${s.title} ${s.artist}`.toLowerCase().includes(query)));
  const list = document.getElementById('list');
  if (!songs.length) { list.innerHTML = '<p class="empty">Ничего не нашлось</p>'; return; }
  const groups = CATEGORIES.map((c) => ({ ...c, songs: songs.filter((s) => s.cat === c.id) })).filter((g) => g.songs.length);
  list.innerHTML = groups.map((g) => `
    <section class="group" data-cat="${g.id}">
      ${state.cat === 'all' ? `<h2 class="group-title">${esc(g.name)}<span>${g.songs.length}</span></h2>` : ''}
      <div class="grid">${g.songs.map(card).join('')}</div>
    </section>`).join('');
}

/* ───────── пианино: песня ───────── */

let sheets = [];
let lastWidth = 0;

function renderSong(id) {
  const song = SONGS.find((s) => s.id === id);
  if (!song) { location.hash = '#/piano'; return; }
  document.title = `${song.title} · ShopenBach`;
  view.innerHTML = `
    <div class="song-bar">
      <a class="back" href="#/piano">${icon('back')}<span>Все песни</span></a>
      <div class="zoom" aria-label="Размер нот">
        <button class="zoom-btn" data-z="-1" aria-label="Мельче">${icon('minus')}</button>
        <span class="zoom-val" id="zoomVal"></span>
        <button class="zoom-btn" data-z="1" aria-label="Крупнее">${icon('plus')}</button>
      </div>
    </div>
    <header class="song-head" data-cat="${song.cat}">
      <p class="song-cat">${esc(catName(song.cat))}</p>
      <h1 class="song-title">${esc(song.title)}</h1>
      <p class="song-artist">${esc(song.artist)}</p>
    </header>
    ${song.parts.map((p, i) => `
      <section class="part">
        ${song.parts.length > 1 ? `<h2 class="part-name"><span>${i + 1}</span>${esc(p.name)}</h2>` : `<h2 class="part-name part-name--solo">${esc(p.name)}</h2>`}
        <div class="sheet" data-i="${i}"></div>
      </section>`).join('')}`;

  view.querySelectorAll('.zoom-btn').forEach((b) => b.addEventListener('click', () => {
    const i = Math.min(ZOOMS.length - 1, Math.max(0, ZOOMS.indexOf(state.zoom) + Number(b.dataset.z)));
    state.zoom = ZOOMS[i];
    localStorage.setItem('mus_zoom', String(state.zoom));
    drawSheets();
  }));

  sheets = [...view.querySelectorAll('.sheet')].map((el) => ({ el, abc: buildAbc(song, song.parts[+el.dataset.i]) }));
  window.scrollTo(0, 0);
  fontsReady.then(drawSheets);
}

function drawSheets() {
  const val = document.getElementById('zoomVal');
  if (val) val.textContent = `${Math.round(state.zoom * 100)}%`;
  if (!sheets.length || !window.ABCJS) return;
  const width = sheets[0].el.clientWidth;
  lastWidth = width;
  const base = Math.max(220, Math.round(width / state.zoom) - 12);
  const narrow = width < 560;
  for (const { el, abc } of sheets) {
    let staffwidth = base;
    // Если один плотный такт не влез в строку — рисуем этот лист чуть мельче, чтобы ничего не обрезалось.
    for (let attempt = 0; attempt < 4; attempt++) {
      window.ABCJS.renderAbc(el, abc, {
        add_classes: true,
        responsive: 'resize',
        staffwidth,
        wrap: { minSpacing: narrow ? 1.2 : 1.6, maxSpacing: narrow ? 3.8 : 2.8, preferredMeasuresPerLine: 4 },
        paddingtop: 4,
        paddingbottom: 4,
        paddingleft: 2,
        paddingright: 16,
        minPadding: 6,
      });
      const svg = el.querySelector('svg');
      if (!svg || !svg.viewBox || !svg.viewBox.baseVal) break;
      const box = svg.getBBox();
      const right = box.x + box.width;
      const limit = svg.viewBox.baseVal.width;
      if (right <= limit + 1) break;
      staffwidth = Math.round(staffwidth * (right / limit) + 36);
    }
  }
}

let resizeTimer = 0;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (sheets.length && Math.abs(sheets[0].el.clientWidth - lastWidth) > 24) drawSheets();
  }, 150);
});

/* ───────── гитара ───────── */

function renderGuitar() {
  document.title = 'Гитара · ShopenBach';
  view.innerHTML = `
    <section class="hero">
      <h1 class="hero-title">Гитара</h1>
      <p class="hero-sub">0 песен</p>
    </section>
    <div class="empty-card">
      <span class="empty-icon">${icon('guitar')}</span>
      <p>Скоро здесь будут песни для гитары</p>
    </div>`;
  window.scrollTo(0, 0);
}

// Офлайн-режим и установка на экран «Домой»
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

window.addEventListener('hashchange', route);
if (!location.hash) history.replaceState(null, '', '#/piano');
route();
