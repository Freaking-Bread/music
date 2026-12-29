// Помощники для ABC-нотации: разбор нот, подписи «до-ре-ми» под каждой нотой,
// пустая левая рука с паузами той же длины, проверка длительностей тактов.

const SOLF = { C: 'до', D: 'ре', E: 'ми', F: 'фа', G: 'соль', A: 'ля', B: 'си' };
const STEP = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

const RE_BAR = /^(:\|:|::|\|\]|\|\||\[\||:\||\|:|\|)/;
const RE_NOTE = /^(\^\^|__|\^|_|=)?([A-Ga-g])([',]*)(\d*\/*\d*)/;
const RE_REST = /^([zxZ])(\d*\/*\d*)/;

export function clean(src) {
  return String(src || '').replace(/\s+/g, ' ').trim();
}

export function tokenize(src) {
  const s = clean(src);
  const out = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    const rest = s.slice(i);
    if (ch === ' ') { i++; continue; }
    if (ch === '"' || ch === '!' || ch === '{') {
      const close = ch === '{' ? '}' : ch;
      const j = s.indexOf(close, i + 1);
      if (j < 0) throw new Error(`Нет закрывающего ${close}: ${rest.slice(0, 12)}`);
      out.push({ t: ch === '"' ? 'ann' : ch === '!' ? 'deco' : 'grace', v: s.slice(i, j + 1) });
      i = j + 1;
      continue;
    }
    let m = rest.match(RE_BAR);
    if (m) { out.push({ t: 'bar', v: m[1] }); i += m[1].length; continue; }
    m = rest.match(/^\((\d)/);
    if (m) { out.push({ t: 'tuplet', n: +m[1], v: m[0] }); i += m[0].length; continue; }
    if ('()-.~'.includes(ch)) { out.push({ t: 'misc', v: ch }); i++; continue; }
    if (ch === '[') {
      const j = s.indexOf(']', i + 1);
      const inner = s.slice(i + 1, j);
      const len = s.slice(j + 1).match(/^(\d*\/*\d*)/)[1];
      const notes = [...inner.matchAll(/(\^\^|__|\^|_|=)?([A-Ga-g])([',]*)/g)]
        .map((n) => ({ acc: n[1] || '', letter: n[2], oct: n[3] }));
      out.push({ t: 'chord', notes, len, v: s.slice(i, j + 1 + len.length) });
      i = j + 1 + len.length;
      continue;
    }
    m = rest.match(RE_NOTE);
    if (m) { out.push({ t: 'note', acc: m[1] || '', letter: m[2], oct: m[3], len: m[4], v: m[0] }); i += m[0].length; continue; }
    m = rest.match(RE_REST);
    if (m) { out.push({ t: 'rest', kind: m[1], len: m[2], v: m[0] }); i += m[0].length; continue; }
    throw new Error(`Не разобрать ABC: «${rest.slice(0, 14)}»`);
  }
  return out;
}

export function lenVal(len) {
  if (!len) return 1;
  const m = len.match(/^(\d*)(\/*)(\d*)$/);
  const num = m[1] ? +m[1] : 1;
  let den = 1;
  if (m[2]) den = m[3] ? +m[3] * 2 ** (m[2].length - 1) : 2 ** m[2].length;
  return num / den;
}

function pitch(n) {
  const up = n.letter === n.letter.toLowerCase();
  let oct = up ? 5 : 4;
  for (const c of n.oct) oct += c === "'" ? 1 : -1;
  return oct * 7 + STEP[n.letter.toUpperCase()];
}

// Сколько единиц L в такте размера M (null — свободный размер).
export function measureUnits(M, L) {
  if (!M || M === 'none') return null;
  const [a, b] = M.split('/').map(Number);
  const [c, d] = L.split('/').map(Number);
  return (a / b) / (c / d);
}

// Делит голос на такты: [{ dur, bar }] — длительность и черта, которой такт закончился.
export function bars(src, M, L) {
  const units = measureUnits(M, L);
  const res = [];
  let dur = 0;
  let tuplet = 0;
  for (const tk of tokenize(src)) {
    if (tk.t === 'bar') { res.push({ dur, bar: tk.v }); dur = 0; continue; }
    if (tk.t === 'tuplet') { tuplet = tk.n; continue; }
    let d = 0;
    if (tk.t === 'note' || tk.t === 'chord') d = lenVal(tk.len);
    else if (tk.t === 'rest') d = tk.kind === 'Z' ? (units || 0) : lenVal(tk.len);
    else continue;
    if (tuplet > 0) { d *= 2 / 3; tuplet--; }
    dur += d;
  }
  if (dur > 0) res.push({ dur, bar: '' });
  return res;
}

function fmtLen(d) {
  if (Math.abs(d - Math.round(d)) < 1e-9) return String(Math.round(d));
  for (const den of [2, 4, 8, 16]) {
    const n = d * den;
    if (Math.abs(n - Math.round(n)) < 1e-9) return `${Math.round(n)}/${den}`;
  }
  return String(d);
}

// Левая рука без нот: в каждом такте невидимая пауза той же длины, что и в правой руке,
// чтобы такты обеих рук стояли ровно друг под другом.
export function restVoice(rh, M, L) {
  return bars(rh, M, L)
    .map(({ dur, bar }) => `${dur > 0 ? `x${fmtLen(dur)}` : ''} ${bar}`.trim())
    .join(' ');
}

// Восьмые и шестнадцатые внутри одной доли соединяются вязкой (как в обычных нотах).
export function autoBeam(src, M, L) {
  const units = measureUnits(M, L);
  const [a, b] = M && M !== 'none' ? M.split('/').map(Number) : [4, 4];
  const [c, d] = L.split('/').map(Number);
  const lv = c / d;
  const beat = (b === 8 && a % 3 === 0 ? 3 / 8 : 1 / b) / lv;
  let out = '';
  let pos = 0;
  let prevBeat = null;
  let pending = '';
  let tuplet = 0;
  let glue = false;
  for (const tk of tokenize(src)) {
    if (tk.t === 'bar') { out += ` ${tk.v}`; pos = 0; prevBeat = null; continue; }
    if (tk.t === 'ann' || tk.t === 'deco' || tk.t === 'grace') { pending += tk.v; continue; }
    if (tk.t === 'misc' && tk.v === '-') { out += '-'; continue; }
    if (tk.t === 'tuplet') { out += ` ${tk.v}`; tuplet = tk.n; glue = true; prevBeat = null; continue; }
    if (tk.t === 'misc') { out += ` ${tk.v}`; prevBeat = null; continue; }
    let dur = tk.t === 'rest' && tk.kind === 'Z' ? units || 0 : lenVal(tk.len);
    if (tuplet > 0) { dur *= 2 / 3; tuplet--; }
    const isNote = tk.t === 'note' || tk.t === 'chord';
    const short = isNote && dur * lv < 1 / 4 - 1e-9;
    const bi = Math.floor((pos + 1e-9) / beat);
    out += (glue || (short && prevBeat === bi) ? '' : ' ') + pending + tk.v;
    glue = false;
    pending = '';
    prevBeat = short ? bi : null;
    pos += dur;
  }
  return out.trim();
}

// Подписи под нотами. Для аккорда — столбик подписей сверху вниз.
// mode: 'all' — все ноты аккорда, 'low' — только нижняя, 'top' — только верхняя.
export function labelRows(src, mode = 'all') {
  const items = [];
  let tied = false; // нота, к которой ведёт лига, не подписывается — это продолжение предыдущей
  for (const tk of tokenize(src)) {
    if (tk.t === 'misc' && tk.v === '-') { tied = true; continue; }
    if (tk.t === 'note' || tk.t === 'chord') {
      if (tied) { items.push([]); tied = false; continue; }
    }
    if (tk.t === 'note') items.push([SOLF[tk.letter.toUpperCase()]]);
    else if (tk.t === 'chord') {
      let labs = tk.notes.slice().sort((a, b) => pitch(b) - pitch(a)).map((n) => SOLF[n.letter.toUpperCase()]);
      if (mode === 'low') labs = [labs[labs.length - 1]];
      if (mode === 'top') labs = [labs[0]];
      items.push(labs);
    } else if (tk.t === 'rest') tied = false;
  }
  if (!items.some((x) => x.length)) return [];
  const depth = Math.max(1, ...items.map((x) => x.length));
  const rows = [];
  for (let r = 0; r < depth; r++) rows.push(items.map((x) => x[r] || '*').join(' '));
  return rows;
}

export function firstLabels(src, n = 10) {
  const row = labelRows(src, 'top')[0] || '';
  return row.split(' ').filter((w) => w !== '*').slice(0, n);
}

export function partMeta(song, part) {
  return {
    M: part.M || song.M || '4/4',
    L: part.L || song.L || '1/8',
    K: part.K || song.K || 'C',
    chords: part.chords || song.chords || 'all',
  };
}

export function buildAbc(song, part) {
  const { M, L, K, chords } = partMeta(song, part);
  const rh = autoBeam(part.rh, M, L);
  const lh = part.lh ? autoBeam(part.lh, M, L) : restVoice(rh, M, L);
  const lines = [
    'X:1',
    `M:${M}`,
    `L:${L}`,
    '%%score {RH | LH}',
    '%%stretchlast true',
    '%%vocalfont Manrope 13 bold',
    '%%annotationfont Manrope 13 bold',
    'V:RH clef=treble',
    'V:LH clef=bass',
    `K:${K}`,
    'V:RH',
    rh,
    ...labelRows(rh, chords).map((r) => `w: ${r}`),
    'V:LH',
    lh,
  ];
  if (part.lh) lines.push(...labelRows(lh, chords).map((r) => `w: ${r}`));
  return lines.join('\n');
}
