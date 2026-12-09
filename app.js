'use strict';
/* ============ Masyu · iiddon ============ */
const VERSION = 2, VERSION_DATE = '10 Des 2026';
const $ = (id) => document.getElementById(id);
const TIERS = [
  { id: 'mudah', name: 'Mudah' }, { id: 'sedang', name: 'Sedang' },
  { id: 'sulit', name: 'Sulit' }, { id: 'ahli', name: 'Ahli' },
];
const HINTS_PER_PUZZLE = 3;
const DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1];
const DIRNAME = ['atas', 'kanan', 'bawah', 'kiri'];

/* ---------- icons ---------- */
const IC = {
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  stats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.5 6.7 19.3l1.1-5.9L3.4 9.3l6-.8z"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
  restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
  line: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--p)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18V6h12v8"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="none" stroke="var(--a)" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
  redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 2 3-3z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};
function paintIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    if (el.dataset.painted) return;
    el.insertAdjacentHTML('afterbegin', IC[el.dataset.icon] || '');
    el.dataset.painted = '1';
  });
}

/* ---------- themes ---------- */
const L = { card: '#FFFFFF', ink: '#1E2240', muted: '#5A6080', grid: '#E3E6F2', blk: '#1E2240', blks: '#1E2240', wht: '#FFFFFF', onp: '#FFFFFF' };
const D = { card: '#1C2033', ink: '#EEF0FA', muted: '#A9AFCB', grid: '#2E3450', blk: '#05060C', blks: '#EEF0FA', wht: '#FFFFFF', onp: '#0E1020', dark: 1 };
const THEMES = [
  { id: 'nila', name: 'Nila', p: '#3B4BA8', a: '#C2482A', bg: '#F4F5FA', glow: '#F07A4A', orn: 'rings', conf: ['#3B4BA8', '#F07A4A', '#F2B84B', '#7C8BE0'], ...L },
  { id: 'samudra', name: 'Samudra', p: '#0B6E8A', a: '#B8572A', bg: '#EEF6F8', glow: '#F0915A', orn: 'bubbles', conf: ['#0B6E8A', '#5FC3D9', '#F0915A', '#FFFFFF'], ...L },
  { id: 'hutan', name: 'Hutan', p: '#2F6B3F', a: '#9A5B12', bg: '#F1F6EF', glow: '#E2A64B', orn: 'leaves', conf: ['#2F6B3F', '#8CC084', '#E2A64B', '#C96F3B'], ...L },
  { id: 'senja', name: 'Senja', p: '#8A3B5C', a: '#B5521B', bg: '#FBF1EE', glow: '#F29A5E', orn: 'suns', conf: ['#8A3B5C', '#F29A5E', '#F6C85F', '#D45D79'], ...L },
  { id: 'sakura', name: 'Sakura', p: '#A33A63', a: '#6E52A8', bg: '#FCF1F4', glow: '#F28DB0', orn: 'petals', conf: ['#F28DB0', '#FBD3E0', '#A33A63', '#FFFFFF'], ...L },
  { id: 'lavender', name: 'Lavender', p: '#5B45A6', a: '#B04A7A', bg: '#F5F2FB', glow: '#C79BE8', orn: 'stars', conf: ['#5B45A6', '#C79BE8', '#F2B6D3', '#FFFFFF'], ...L },
  { id: 'mint', name: 'Mint', p: '#1F7A6B', a: '#B4493A', bg: '#EEF8F5', glow: '#6FD3B8', orn: 'bubbles', conf: ['#1F7A6B', '#6FD3B8', '#F2C46D', '#FFFFFF'], ...L },
  { id: 'kopi', name: 'Kopi', p: '#6B4630', a: '#2F6B7A', bg: '#F7F1EA', glow: '#D9A066', orn: 'dots', conf: ['#6B4630', '#D9A066', '#F3E0C7', '#2F6B7A'], ...L, ink: '#2B1F18', blk: '#2B1F18', blks: '#2B1F18', muted: '#6E5E54', grid: '#EADFD2' },
  { id: 'jeruk', name: 'Jeruk', p: '#B4541A', a: '#2F5DA8', bg: '#FFF5EC', glow: '#FFB067', orn: 'suns', conf: ['#FF8A2B', '#FFC15E', '#B4541A', '#2F5DA8'], ...L },
  { id: 'ceri', name: 'Ceri', p: '#B0263B', a: '#2D6A8A', bg: '#FDF0F1', glow: '#F27A8B', orn: 'hearts', conf: ['#B0263B', '#F27A8B', '#FFD1D8', '#2D6A8A'], ...L },
  { id: 'langit', name: 'Langit', p: '#2B63B8', a: '#C0581F', bg: '#EFF5FD', glow: '#7FB2F0', orn: 'clouds', conf: ['#2B63B8', '#7FB2F0', '#FFD66B', '#FFFFFF'], ...L },
  { id: 'pasir', name: 'Pasir', p: '#7E611C', a: '#2E6E73', bg: '#FAF5E8', glow: '#E8C46F', orn: 'waves', conf: ['#C8A24A', '#E8C46F', '#2E6E73', '#7E611C'], ...L },
  { id: 'zamrud', name: 'Zamrud', p: '#0F7A55', a: '#A3482D', bg: '#ECF8F2', glow: '#4FC79A', orn: 'diamonds', conf: ['#0F7A55', '#4FC79A', '#D7F2E5', '#E0A43B'], ...L },
  { id: 'anggur', name: 'Anggur', p: '#6A2C70', a: '#B5651D', bg: '#F8F0F8', glow: '#C87BD0', orn: 'dots', conf: ['#6A2C70', '#C87BD0', '#F6C85F', '#FFFFFF'], ...L },
  { id: 'salju', name: 'Salju', p: '#3A5A8C', a: '#B23A48', bg: '#F3F7FB', glow: '#9CC3EB', orn: 'snow', conf: ['#FFFFFF', '#9CC3EB', '#3A5A8C', '#D9E7F5'], ...L },
  { id: 'kunyit', name: 'Kunyit', p: '#8C6200', a: '#6B3FA0', bg: '#FFF8E5', glow: '#F2C14E', orn: 'suns', conf: ['#F2C14E', '#8C6200', '#6B3FA0', '#FFE9A8'], ...L },
  { id: 'teratai', name: 'Teratai', p: '#9B3C7E', a: '#2C7A6E', bg: '#FBF0F7', glow: '#E68BC6', orn: 'petals', conf: ['#9B3C7E', '#E68BC6', '#2C7A6E', '#FFFFFF'], ...L },
  { id: 'batik', name: 'Batik', p: '#7A3E1D', a: '#1F5F70', bg: '#F6EEE4', glow: '#D58A4E', orn: 'diamonds', conf: ['#7A3E1D', '#D58A4E', '#1F5F70', '#F1DCC3'], ...L, ink: '#2A1A10', blk: '#2A1A10', blks: '#2A1A10', muted: '#6B5747', grid: '#E8D9C6' },
  { id: 'pelangi', name: 'Pelangi', p: '#4338CA', a: '#C2410C', bg: '#F5F5FF', glow: '#F59E0B', orn: 'stars', conf: ['#EF4444', '#F59E0B', '#22C55E', '#3B82F6', '#A855F7'], ...L },
  { id: 'monokrom', name: 'Monokrom', p: '#2A2A2A', a: '#B3261E', bg: '#F2F2F2', glow: '#9E9E9E', orn: 'rings', conf: ['#2A2A2A', '#9E9E9E', '#FFFFFF', '#B3261E'], ...L, ink: '#1A1A1A', blk: '#1A1A1A', blks: '#1A1A1A', muted: '#5C5C5C', grid: '#E2E2E2' },
  { id: 'malam', name: 'Malam', p: '#8EA2FF', a: '#FFB37A', bg: '#11131F', glow: '#FFB37A', orn: 'stars', conf: ['#8EA2FF', '#FFB37A', '#FFFFFF', '#F6E27F'], ...D },
  { id: 'galaksi', name: 'Galaksi', p: '#C49BFF', a: '#7FE0D0', bg: '#140F24', glow: '#7FE0D0', orn: 'stars', conf: ['#C49BFF', '#7FE0D0', '#FF9AD5', '#FFFFFF'], ...D, card: '#221A3A', grid: '#372C55' },
  { id: 'arang', name: 'Arang', p: '#E6E6E6', a: '#FF8A65', bg: '#151515', glow: '#FF8A65', orn: 'dots', conf: ['#E6E6E6', '#FF8A65', '#9E9E9E', '#FFFFFF'], ...D, card: '#222222', grid: '#3A3A3A', muted: '#B0B0B0' },
  { id: 'lautdalam', name: 'Laut Dalam', p: '#5FD3E8', a: '#FFB070', bg: '#071A24', glow: '#5FD3E8', orn: 'bubbles', conf: ['#5FD3E8', '#FFB070', '#FFFFFF', '#2E8FB0'], ...D, card: '#0F2A38', grid: '#1E4254', muted: '#9FC0CC' },
];
const themeById = (id) => THEMES.find((t) => t.id === id) || THEMES[0];

/* ---------- storage ---------- */
const KEY = 'masyu.v1';
function defaults() {
  return { v: 1, theme: 'nila', themesTried: ['nila'], set: { haptic: true, timer: true, glow: true },
    prog: {}, saves: {}, daily: {}, streak: { cur: 0, best: 0, last: null }, badges: {},
    tot: { hints: 0, noHint: 0, checks: 0 }, last: null, lvTier: 'mudah' };
}
function migrate(d) {
  const def = defaults();
  for (const k in def) if (d[k] === undefined) d[k] = def[k];
  for (const k in def.set) if (d.set[k] === undefined) d.set[k] = def.set[k];
  for (const k in def.tot) if (d.tot[k] === undefined) d.tot[k] = def.tot[k];
  d.v = 1;
  return d;
}
function load() { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d === 'object') return migrate(d); } catch (e) {} return defaults(); }
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------- dates ---------- */
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
function dayNum(s) { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
function prettyDate(s) { const [y, m, d] = s.split('-').map(Number); const dt = new Date(y, m - 1, d); return HARI[dt.getDay()] + ', ' + d + ' ' + BULAN[m - 1]; }
const fmt = (ms) => { const s = Math.floor(ms / 1000); const h = Math.floor(s / 3600); const mm = String(Math.floor(s / 60) % 60).padStart(2, '0'); const ss = String(s % 60).padStart(2, '0'); return h ? h + ':' + mm + ':' + ss : mm + ':' + ss; };

/* ---------- puzzles ---------- */
function tierOf(key) { return key.split('-')[0]; }
function getPuzzle(key) {
  const [tier, rest] = [key.split('-')[0], key.slice(key.indexOf('-') + 1)];
  if (tier === 'harian') {
    const list = PUZZLES.harian;
    const i = ((dayNum(rest) % list.length) + list.length) % list.length;
    const q = list[i];
    return { key, tier, n: PUZZLES.size.harian, g: q.g, s: q.s, title: 'Harian', sub: prettyDate(rest), idx: i };
  }
  const idx = Number(rest);
  const q = PUZZLES[tier][idx - 1];
  const n = PUZZLES.size[tier];
  const tn = TIERS.find((t) => t.id === tier).name;
  return { key, tier, n, g: q.g, s: q.s, title: tn + ' #' + idx, sub: n + '×' + n, idx };
}

/* ---------- edge geometry ---------- */
function geo(n) {
  const NH = n * (n - 1), NE = NH + (n - 1) * n;
  const edgeOf = (r, c, d) => {
    if (d === 0) return r > 0 ? NH + (r - 1) * n + c : -1;
    if (d === 1) return c < n - 1 ? r * (n - 1) + c : -1;
    if (d === 2) return r < n - 1 ? NH + r * n + c : -1;
    return c > 0 ? r * (n - 1) + c - 1 : -1;
  };
  const cellsOf = (e) => {
    if (e < NH) { const r = Math.floor(e / (n - 1)), c = e % (n - 1); return [r, c, r, c + 1]; }
    const k = e - NH, r = Math.floor(k / n), c = k % n; return [r, c, r + 1, c];
  };
  return { n, NH, NE, edgeOf, cellsOf };
}
function solutionEdges(p, G) {
  const sol = new Uint8Array(G.NE);
  for (let r = 0; r < p.n; r++) for (let c = 0; c < p.n; c++) {
    const m = parseInt(p.s[r * p.n + c], 16);
    if (m & 2) sol[G.edgeOf(r, c, 1)] = 1;
    if (m & 4) sol[G.edgeOf(r, c, 2)] = 1;
  }
  return sol;
}
function dirsAt(G, K, r, c) {
  const a = [];
  for (let d = 0; d < 4; d++) { const e = G.edgeOf(r, c, d); if (e >= 0 && K[e] === 1) a.push(d); }
  return a;
}
const isStraight = (ds) => ds.length === 2 && ds[1] - ds[0] === 2;
function clueOK(G, K, r, c, t) {
  const ds = dirsAt(G, K, r, c);
  if (ds.length !== 2) return false;
  if (t === 'B') {
    if (isStraight(ds)) return false;
    for (const d of ds) {
      const nd = dirsAt(G, K, r + DR[d], c + DC[d]);
      if (!(isStraight(nd) && nd.includes(d))) return false;
    }
    return true;
  }
  if (!isStraight(ds)) return false;
  return ds.some((d) => { const nd = dirsAt(G, K, r + DR[d], c + DC[d]); return nd.length === 2 && !isStraight(nd); });
}
function isSolved(G, K, grid) {
  const n = G.n; let start = -1, lineCells = 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const k = dirsAt(G, K, r, c).length;
    if (k !== 0 && k !== 2) return false;
    if (k === 2) { lineCells++; if (start < 0) start = r * n + c; }
    const t = grid[r * n + c];
    if (t !== '.' && !clueOK(G, K, r, c, t)) return false;
  }
  if (start < 0) return false;
  const seen = new Set([start]); const st = [start];
  while (st.length) {
    const x = st.pop(), r = Math.floor(x / n), c = x % n;
    for (const d of dirsAt(G, K, r, c)) { const y = (r + DR[d]) * n + c + DC[d]; if (!seen.has(y)) { seen.add(y); st.push(y); } }
  }
  return seen.size === lineCells;
}

/* ---------- mini board svg (static) ---------- */
function boardMarkup(p, K, opt = {}) {
  const n = p.n, G = geo(n), W = n * 100;
  let s = `<svg viewBox="0 0 ${W} ${W}" width="100%" height="100%" aria-hidden="true"><rect width="${W}" height="${W}" rx="${opt.rx ?? 40}" fill="var(--card)"/>`;
  if (!opt.nogrid) { let d = ''; for (let i = 1; i < n; i++) d += `M${i * 100} 0V${W}M0 ${i * 100}H${W}`; s += `<path d="${d}" class="gl"/>`; }
  if (K) {
    for (let e = 0; e < G.NE; e++) if (K[e] === 1) {
      const [r1, c1, r2, c2] = G.cellsOf(e);
      s += `<line x1="${c1 * 100 + 50}" y1="${r1 * 100 + 50}" x2="${c2 * 100 + 50}" y2="${r2 * 100 + 50}" stroke="var(--p)" stroke-width="${opt.lw || 18}" stroke-linecap="round"/>`;
    }
  }
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const t = p.g[r * n + c];
    if (t === '.') continue;
    if (opt.glow) s += `<circle cx="${c * 100 + 50}" cy="${r * 100 + 50}" r="44" fill="var(--glow)" opacity=".3"/>`;
    s += t === 'B' ? `<circle cx="${c * 100 + 50}" cy="${r * 100 + 50}" r="28" class="cb"/>` : `<circle cx="${c * 100 + 50}" cy="${r * 100 + 50}" r="26" class="cw"/>`;
  }
  return s + '</svg>';
}

/* ---------- theme / ornaments ---------- */
function applyTheme() {
  const t = themeById(S.theme);
  const r = document.documentElement.style;
  for (const k of ['p', 'a', 'bg', 'card', 'ink', 'muted', 'grid', 'glow', 'blk', 'blks', 'wht', 'onp']) r.setProperty('--' + k, t[k]);
  document.querySelector('meta[name="theme-color"]').setAttribute('content', t.bg);
  document.documentElement.style.colorScheme = t.dark ? 'dark' : 'light';
  drawOrnaments();
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const ORN = {
  rings: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}" fill="none" stroke="currentColor" stroke-width="3"/>`,
  dots: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s * 0.6}" fill="currentColor"/>`,
  bubbles: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="${x - s * 0.35}" cy="${y - s * 0.35}" r="${s * 0.18}" fill="currentColor"/>`,
  stars: (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s / 12})" d="M0-12l3.5 7.5 8.2 1-6 5.6 1.5 8.1L0 6.3l-7.2 3.9 1.5-8.1-6-5.6 8.2-1z" fill="currentColor"/>`,
  petals: (x, y, s, a) => `<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * 0.55}" transform="rotate(${a} ${x} ${y})" fill="currentColor"/>`,
  leaves: (x, y, s, a) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s / 12})" d="M-12 0C-6-10 6-10 12 0 6 10-6 10-12 0zM-12 0H12" fill="currentColor" stroke="currentColor" stroke-width="1"/>`,
  suns: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s * 0.5}" fill="currentColor"/><circle cx="${x}" cy="${y}" r="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 6"/>`,
  hearts: (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s / 12})" d="M0 10C-14 0-10-12 0-5 10-12 14 0 0 10z" fill="currentColor"/>`,
  clouds: (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s / 14})" d="M-14 6a7 7 0 0 1 3-13 9 9 0 0 1 17-1 7 7 0 0 1 8 14z" fill="currentColor"/>`,
  waves: (x, y, s) => `<path d="M${x - s * 1.5} ${y}q${s * 0.375} ${-s * 0.5} ${s * 0.75} 0t${s * 0.75} 0t${s * 0.75} 0t${s * 0.75} 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  diamonds: (x, y, s) => `<path d="M${x} ${y - s}L${x + s * 0.7} ${y}L${x} ${y + s}L${x - s * 0.7} ${y}z" fill="none" stroke="currentColor" stroke-width="2.5"/>`,
  snow: (x, y, s) => `<path transform="translate(${x} ${y})" d="M0 ${-s}V${s}M${-s * 0.87} ${-s / 2}L${s * 0.87} ${s / 2}M${-s * 0.87} ${s / 2}L${s * 0.87} ${-s / 2}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`,
};
function drawOrnaments() {
  const t = themeById(S.theme), svg = $('orn');
  const w = innerWidth, h = innerHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const R = rng(t.id.length * 7919 + 17);
  const count = Math.max(8, Math.min(26, Math.round((w * h) / 45000)));
  const f = ORN[t.orn] || ORN.dots;
  let s = '';
  const cols = Math.ceil(Math.sqrt(count * w / h)), rows = Math.ceil(count / cols);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = ((i + 0.15 + R() * 0.7) / cols) * w, y = ((j + 0.15 + R() * 0.7) / rows) * h;
    s += f(x.toFixed(1), y.toFixed(1), 8 + R() * 18, Math.round(R() * 180));
  }
  svg.innerHTML = `<g style="color:${t.p}" opacity="${t.dark ? 0.1 : 0.08}">${s}</g>`;
}

/* ---------- toast / dialog ---------- */
let toastT;
function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200); }
let dlgCancel = null;
function dialog(title, body, buttons) {
  $('dlgT').textContent = title; $('dlgB').textContent = body;
  const a = $('dlgA'); a.innerHTML = '';
  buttons.forEach((b) => {
    const el = document.createElement('button');
    el.className = 'btn press ' + (b.kind || 'sec'); el.textContent = b.label;
    el.onclick = () => { closeDialog(); b.act && b.act(); };
    a.appendChild(el);
  });
  dlgCancel = (buttons.find((b) => b.cancel) || {}).act || null;
  $('dialog').hidden = false;
  setTimeout(() => a.lastChild && a.lastChild.focus(), 30);
}
function closeDialog() { $('dialog').hidden = true; dlgCancel = null; maybeReload(); }
$('dialog').addEventListener('click', (e) => { if (e.target.id === 'dialog') { const c = dlgCancel; closeDialog(); c && c(); } });

/* ---------- navigation ---------- */
let screen = 'home';
const SUB = ['levels', 'stats', 'themes', 'badges', 'howto', 'settings'];
let confRun = 0;
function show(id, opt = {}) {
  if (id !== 'win') { confRun++; const cv = $('confetti'); cv.getContext('2d').clearRect(0, 0, cv.width, cv.height); }
  if (screen === 'game' && id !== 'game') leaveGame();
  const prev = $(screen), next = $(id);
  if (screen !== id) {
    prev.classList.remove('active', 'enter');
    next.classList.add('active');
    if (!opt.noanim) { next.classList.remove('enter'); void next.offsetWidth; next.classList.add('enter'); }
  } else next.classList.add('active');
  screen = id;
  if (id === 'home') renderHome();
  if (id === 'levels') renderLevels();
  if (id === 'stats') renderStats();
  if (id === 'themes') renderThemes();
  if (id === 'badges') renderBadges();
  if (id === 'howto') renderHow();
  if (id === 'settings') renderSettings();
  maybeReload();
}
function handleBack() {
  if (!$('lightbox').hidden) return closeLightbox();
  if (!$('dialog').hidden) { const c = dlgCancel; closeDialog(); c && c(); return; }
  if (screen === 'game' && !$('hintCard').hidden) return closeHint();
  if (screen === 'home') {
    if (IN_ARENA) { try { parent.postMessage({ type: 'arena-exit' }, '*'); } catch (e) {} return; }
    return dialog('Keluar dari Masyu?', 'Progres kamu sudah tersimpan.', [{ label: 'Batal', cancel: true }, { label: 'Keluar', kind: 'pri', act: exitApp }]);
  }
  if (screen === 'game') {
    return dialog('Keluar dari permainan?', 'Progres puzzle ini tersimpan, jadi bisa kamu lanjutkan nanti.', [{ label: 'Batal', cancel: true }, { label: 'Keluar', kind: 'pri', act: () => show(gameFrom) }]);
  }
  if (screen === 'win') return show('home');
  show('home');
}

/* back button guard (CloseWatcher + history fallback) */
const LOAD_ID = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const HAS_CW = 'CloseWatcher' in window;
// Dibuka di dalam Arena Logika: tombol kembali diatur oleh Arena
const IN_ARENA = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
if (IN_ARENA) addEventListener('message', (e) => { if (e.source === parent && e.data && e.data.type === 'arena-back') handleBack(); });
let cw = null, armed = false, exiting = false;
function arm() {
  if (exiting || IN_ARENA) return;
  if (HAS_CW) {
    if (!cw) { try { cw = new CloseWatcher(); cw.onclose = () => { cw = null; if (!exiting) handleBack(); }; } catch (e) {} }
    return;
  }
  if (!armed) { try { history.pushState({ masyu: LOAD_ID }, ''); armed = true; } catch (e) {} }
}
['click', 'pointerup', 'touchend', 'keydown'].forEach((t) => addEventListener(t, arm, { capture: true, passive: true }));
addEventListener('popstate', (e) => {
  if (HAS_CW || exiting) return;
  if (e.state && e.state.masyu === LOAD_ID) return;
  armed = false; handleBack();
});
function exitApp() {
  exiting = true;
  if (cw) { try { cw.destroy(); } catch (e) {} cw = null; }
  try { window.close(); } catch (e) {}
  if (!HAS_CW) history.go(armed ? -2 : -1);
  setTimeout(() => { exiting = false; }, 800);
}

/* ---------- HOME ---------- */
function streakNow() {
  const t = today(), y = ymd(new Date(Date.now() - 864e5));
  return S.streak.last === t || S.streak.last === y ? S.streak.cur : 0;
}
function tierDone(id) { let k = 0; for (let i = 1; i <= PUZZLES[id].length; i++) if (S.prog[id + '-' + i]) k++; return k; }
function renderHome() {
  const t = today(), dkey = 'harian-' + t, dd = S.daily[t];
  $('dailyDate').textContent = prettyDate(t);
  const best = Object.values(S.daily).reduce((m, v) => (v && v.time && (m == null || v.time < m) ? v.time : m), null);
  const ns = PUZZLES.size.harian;
  $('dailyMeta').textContent = dd ? `Selesai dalam ${fmt(dd.time)} · sampai jumpa besok` : `${ns}×${ns} · Sedang` + (best ? ` · rekor kamu ${fmt(best)}` : '');
  const sk = streakNow();
  $('streakPill').innerHTML = IC.flame + (sk ? `${sk} hari beruntun` : 'Mulai beruntun');
  $('dailyCard').classList.toggle('done', !!dd);
  $('dailyBtn').innerHTML = dd ? 'Lihat lagi' : (S.saves[dkey] ? 'Lanjutkan' : 'Main sekarang') + IC.arrow;
  // continue
  const last = S.last && S.saves[S.last] ? S.last : null;
  const cc = $('contCard');
  if (last && !last.startsWith('harian-')) {
    const p = getPuzzle(last), sv = S.saves[last], K = decodeK(sv.k, geo(p.n).NE);
    const sol = solutionEdges(p, geo(p.n)); let tot = 0, ok = 0;
    for (let e = 0; e < K.length; e++) { if (sol[e]) { tot++; if (K[e] === 1) ok++; } }
    $('contMini').innerHTML = boardMarkup(p, K, { lw: 30, rx: 60 });
    $('contTitle').textContent = p.title + ' · ' + fmt(sv.t || 0);
    $('contBar').style.width = Math.round((ok / tot) * 100) + '%';
    cc.hidden = false; cc.onclick = () => startGame(last, 'home');
  } else cc.hidden = true;
  // tiers
  $('tierGrid').innerHTML = TIERS.map((tr) => {
    const n = PUZZLES.size[tr.id], k = tierDone(tr.id), N = PUZZLES[tr.id].length;
    return `<button class="tier press" data-tier="${tr.id}"><b>${tr.name}</b><div class="tprev">${boardMarkup({ n, g: PUZZLES[tr.id][0].g }, null, { rx: 24 })}</div><span>${n}×${n} · ${k}/${N}<em class="wide"> selesai</em></span><div class="bar"><i style="width:${(k / N) * 100}%"></i></div></button>`;
  }).join('');
}
$('tierGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-tier]'); if (!b) return; S.lvTier = b.dataset.tier; save(); show('levels'); });
$('dailyBtn').onclick = () => {
  const t = today();
  if (S.daily[t]) { showWinFor('harian-' + t, S.daily[t].time, null, true); return; }
  startGame('harian-' + t, 'home');
};
document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => show(b.dataset.go)));
$('btnSettings').onclick = () => show('settings');
document.querySelectorAll('[data-back]').forEach((b) => (b.onclick = () => show('home')));

/* ---------- LEVELS ---------- */
function renderLevels() {
  const tid = S.lvTier;
  $('lvTiers').innerHTML = TIERS.map((t) => `<button class="press" data-t="${t.id}" aria-pressed="${t.id === tid}">${t.name}</button>`).join('');
  const N = PUZZLES[tid].length, n = PUZZLES.size[tid];
  $('lvInfo').innerHTML = `<b>${tierDone(tid)} / ${N}</b> selesai · ${n}×${n}`;
  let h = '';
  for (let i = 1; i <= N; i++) {
    const k = tid + '-' + i, pr = S.prog[k], sv = S.saves[k];
    h += `<button class="lv press${pr ? ' done' : ''}" data-k="${k}" aria-label="Puzzle ${i}${pr ? ', selesai' : sv ? ', sedang dikerjakan' : ''}"><b>${i}</b>${pr ? `<span>${fmt(pr.best)}</span><svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>` : sv ? '<span>lanjut</span><i class="dot"></i>' : ''}</button>`;
  }
  const grid = $('lvGrid');
  const keep = grid.parentElement.scrollTop;
  grid.innerHTML = h;
  grid.parentElement.scrollTop = keep;
}
$('lvTiers').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b || b.dataset.t === S.lvTier) return; S.lvTier = b.dataset.t; save(); renderLevels(); $('lvGrid').parentElement.scrollTop = 0; });
$('lvGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) startGame(b.dataset.k, 'levels'); });
$('lvRandom').onclick = () => {
  const tid = S.lvTier, N = PUZZLES[tid].length;
  let pool = []; for (let i = 1; i <= N; i++) if (!S.prog[tid + '-' + i]) pool.push(i);
  if (!pool.length) for (let i = 1; i <= N; i++) pool.push(i);
  startGame(tid + '-' + pool[Math.floor(Math.random() * pool.length)], 'levels');
};

/* ---------- GAME ---------- */
let G = null, gameFrom = 'home';
const svgNS = 'http://www.w3.org/2000/svg';
function encodeK(K) { return Array.from(K).join(''); }
function decodeK(s, NE) { const K = new Uint8Array(NE); if (s) for (let i = 0; i < NE && i < s.length; i++) K[i] = +s[i] || 0; return K; }

function startGame(key, from) {
  gameFrom = from || 'home';
  const p = getPuzzle(key), g = geo(p.n), sv = S.saves[key];
  G = Object.assign(g, {
    key, p, K: decodeK(sv && sv.k, g.NE), sol: solutionEdges(p, g),
    undo: [], redo: [], t: (sv && sv.t) || 0, hl: sv ? sv.hl : HINTS_PER_PUZZLE, hu: (sv && sv.hu) || 0,
    checks: (sv && sv.ch) || 0, done: false, mode: 'line', pending: null, bad: new Set(), tick: performance.now(),
  });
  S.last = key; save();
  $('gTitle').textContent = p.title;
  buildBoard();
  setMode('line');
  closeHint(true);
  updateAll();
  $('gTimer').hidden = !S.set.timer;
  show('game');
  sizeBoard();
}
function leaveGame() { if (G && !G.done) { stepTimer(); persist(); } }

function el(tag, attrs, parent) { const e = document.createElementNS(svgNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; }
function buildBoard() {
  const svg = $('board'), n = G.n, W = n * 100;
  svg.innerHTML = '';
  svg.setAttribute('viewBox', `-6 -6 ${W + 12} ${W + 12}`);
  let d = ''; for (let i = 1; i < n; i++) d += `M${i * 100} 0V${W}M0 ${i * 100}H${W}`;
  el('rect', { x: 0, y: 0, width: W, height: W, rx: 14, fill: 'none', stroke: 'var(--grid)', 'stroke-width': 3 }, svg);
  el('path', { d, class: 'gl' }, svg);
  G.hlEl = el('rect', { class: 'hl', x: 0, y: 0, width: 100, height: 100, rx: 12 }, svg);
  const gGlow = el('g', {}, svg), gE = el('g', {}, svg), gX = el('g', {}, svg), gC = el('g', {}, svg);
  G.glowEls = []; G.clues = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const t = G.p.g[r * n + c]; if (t === '.') continue;
    G.clues.push([r, c, t]);
    G.glowEls.push(el('circle', { cx: c * 100 + 50, cy: r * 100 + 50, r: 44, class: 'gw' }, gGlow));
  }
  G.eEls = []; G.xEls = [];
  for (let e = 0; e < G.NE; e++) {
    const [r1, c1, r2, c2] = G.cellsOf(e);
    G.eEls.push(el('line', { x1: c1 * 100 + 50, y1: r1 * 100 + 50, x2: c2 * 100 + 50, y2: r2 * 100 + 50, class: 'e' }, gE));
    const mx = (c1 + c2) * 50 + 50, my = (r1 + r2) * 50 + 50;
    G.xEls.push(el('path', { d: `M${mx - 12} ${my - 12}l24 24M${mx + 12} ${my - 12}l-24 24`, class: 'x' }, gX));
  }
  for (const [r, c, t] of G.clues) el('circle', t === 'B' ? { cx: c * 100 + 50, cy: r * 100 + 50, r: 28, class: 'cb' } : { cx: c * 100 + 50, cy: r * 100 + 50, r: 26, class: 'cw' }, gC);
  svg.classList.remove('win-pulse');
  for (let e = 0; e < G.NE; e++) paintEdge(e);
}
function paintEdge(e) {
  const v = G.K[e];
  G.eEls[e].classList.toggle('on', v === 1);
  G.xEls[e].classList.toggle('on', v === 2);
  const bad = G.bad.has(e);
  G.eEls[e].classList.toggle('bad', bad && v === 1);
  G.xEls[e].classList.toggle('bad', bad && v === 2);
}
function sizeBoard() {
  if (screen !== 'game') return;
  const a = $('bArea'), w = a.clientWidth, h = a.clientHeight;
  const s = Math.max(120, Math.floor(Math.min(w, h)));
  $('bCard').style.width = s + 'px'; $('bCard').style.height = s + 'px';
}
new ResizeObserver(() => sizeBoard()).observe($('bArea'));

function updateAll() {
  let ok = 0;
  G.clues.forEach(([r, c, t], i) => { const s = clueOK(G, G.K, r, c, t); if (s) ok++; G.glowEls[i].classList.toggle('on', s && S.set.glow); });
  $('gSub').innerHTML = `${G.p.sub} · ${ok}/${G.clues.length}<em class="wide"> lingkaran</em>`;
  $('tUndo').disabled = !G.undo.length; $('tRedo').disabled = !G.redo.length;
  $('hintN').textContent = G.hl; $('tHint').disabled = G.hl <= 0 && !G.pending;
  $('gTimer').textContent = fmt(G.t);
}
function persist() {
  if (!G || G.done) return;
  S.saves[G.key] = { k: encodeK(G.K), t: Math.round(G.t), hl: G.hl, hu: G.hu, ch: G.checks };
  save();
}
function setMode(m) { if (G) G.mode = m; $('mLine').setAttribute('aria-pressed', m === 'line'); $('mCross').setAttribute('aria-pressed', m === 'cross'); }
$('mLine').onclick = () => setMode('line');
$('mCross').onclick = () => setMode('cross');

/* timer */
function stepTimer() {
  if (!G) return; const now = performance.now();
  if (screen === 'game' && !G.done && document.visibilityState === 'visible') G.t += now - G.tick;
  G.tick = now;
}
let saveTick = 0;
setInterval(() => {
  if (!G || screen !== 'game' || G.done) { if (G) G.tick = performance.now(); return; }
  stepTimer(); $('gTimer').textContent = fmt(G.t);
  if (++saveTick % 5 === 0) persist();
}, 1000);
document.addEventListener('visibilitychange', () => { if (G) { if (document.visibilityState === 'hidden') { stepTimer(); persist(); } else G.tick = performance.now(); } });

/* edits */
function setEdge(e, v, group) {
  if (G.K[e] === v) return;
  group.push([e, G.K[e], v]);
  G.K[e] = v;
  paintEdge(e);
}
function commit(group) {
  if (!group.length) return;
  G.undo.push(group); if (G.undo.length > 500) G.undo.shift();
  G.redo = [];
  afterChange();
}
function afterChange() {
  if (G.bad.size) { const b = [...G.bad]; G.bad.clear(); b.forEach(paintEdge); }
  if (G.pending) { G.pending = null; G.hlEl.classList.remove('on'); }
  updateAll(); persist();
  if (isSolved(G, G.K, G.p.g)) win();
}
function buzz(ms) { if (S.set.haptic && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
$('tUndo').onclick = () => { const g = G.undo.pop(); if (!g) return; for (let i = g.length - 1; i >= 0; i--) { G.K[g[i][0]] = g[i][1]; paintEdge(g[i][0]); } G.redo.push(g); afterChange(); };
$('tRedo').onclick = () => { const g = G.redo.pop(); if (!g) return; for (const [e, , v] of g) { G.K[e] = v; paintEdge(e); } G.undo.push(g); afterChange(); };
$('gRestart').onclick = () => {
  dialog('Ulang dari awal?', 'Semua garis dan tanda di puzzle ini akan dihapus. Waktu tetap berjalan.', [
    { label: 'Batal', cancel: true },
    { label: 'Ulang', kind: 'warn', act: () => { const grp = []; for (let e = 0; e < G.NE; e++) if (G.K[e]) setEdge(e, 0, grp); commit(grp); } },
  ]);
};
$('gBack').onclick = () => show(gameFrom);

/* pointer input */
let drag = null;
function svgPt(ev) {
  const r = $('board').getBoundingClientRect(), W = G.n * 100 + 12;
  return { x: ((ev.clientX - r.left) / r.width) * W - 6, y: ((ev.clientY - r.top) / r.height) * W - 6 };
}
const clampCell = (v) => Math.max(0, Math.min(G.n - 1, Math.floor(v / 100)));
function nearestEdge(pt, maxFrac) {
  const r = clampCell(pt.y), c = clampCell(pt.x);
  const fx = pt.x / 100 - c, fy = pt.y / 100 - r;
  const ds = [fy, 1 - fx, 1 - fy, fx];
  let best = -1, bd = maxFrac;
  for (let d = 0; d < 4; d++) if (ds[d] < bd && G.edgeOf(r, c, d) >= 0) { bd = ds[d]; best = d; }
  return best < 0 ? -1 : G.edgeOf(r, c, best);
}
const board = $('board');
board.addEventListener('pointerdown', (ev) => {
  if (!G || G.done || !ev.isPrimary) return;
  ev.preventDefault();
  try { board.setPointerCapture(ev.pointerId); } catch (e) {}
  const pt = svgPt(ev);
  drag = { id: ev.pointerId, p0: pt, r: clampCell(pt.y), c: clampCell(pt.x), moved: false, act: null, grp: [], long: false };
  drag.lp = setTimeout(() => {
    if (!drag || drag.moved) return;
    const e = nearestEdge(drag.p0, 0.42); if (e < 0) return;
    drag.long = true; setEdge(e, G.K[e] === 2 ? 0 : 2, drag.grp); buzz(18);
  }, 450);
});
board.addEventListener('pointermove', (ev) => {
  if (!drag || ev.pointerId !== drag.id) return;
  const pt = svgPt(ev);
  if (!drag.moved && Math.hypot(pt.x - drag.p0.x, pt.y - drag.p0.y) > 28) { drag.moved = true; clearTimeout(drag.lp); }
  if (!drag.moved || drag.long) return;
  let tr = clampCell(pt.y), tc = clampCell(pt.x);
  if (tr === drag.r && tc === drag.c) return;
  // hysteresis: must be well inside new cell
  if (Math.abs(pt.x - (tc * 100 + 50)) > 40 || Math.abs(pt.y - (tr * 100 + 50)) > 40) return;
  let guard = 0;
  while ((drag.r !== tr || drag.c !== tc) && guard++ < 30) {
    let d;
    const dr = tr - drag.r, dc = tc - drag.c;
    if (Math.abs(dc) >= Math.abs(dr)) d = dc > 0 ? 1 : 3; else d = dr > 0 ? 2 : 0;
    const e = G.edgeOf(drag.r, drag.c, d);
    if (e >= 0) stepEdge(e);
    drag.r += DR[d]; drag.c += DC[d];
  }
});
function stepEdge(e) {
  const cur = G.K[e];
  if (G.mode === 'line') {
    if (!drag.act) drag.act = cur === 1 ? 'erase' : 'draw';
    if (drag.act === 'draw' && cur !== 1) { setEdge(e, 1, drag.grp); buzz(6); }
    else if (drag.act === 'erase' && cur === 1) { setEdge(e, 0, drag.grp); buzz(4); }
  } else {
    if (!drag.act) drag.act = cur === 2 ? 'erase' : 'mark';
    if (drag.act === 'mark' && cur !== 2) { setEdge(e, 2, drag.grp); buzz(6); }
    else if (drag.act === 'erase' && cur === 2) { setEdge(e, 0, drag.grp); buzz(4); }
  }
  updateLive();
}
let liveRaf = 0;
function updateLive() { if (liveRaf) return; liveRaf = requestAnimationFrame(() => { liveRaf = 0; if (G) updateAll(); }); }
function endDrag(ev, cancel) {
  if (!drag || ev.pointerId !== drag.id) return;
  clearTimeout(drag.lp);
  if (!cancel && !drag.moved && !drag.long) {
    const e = nearestEdge(drag.p0, 0.34);
    if (e >= 0) {
      if (G.mode === 'line') setEdge(e, G.K[e] === 1 ? 0 : 1, drag.grp);
      else setEdge(e, G.K[e] === 2 ? 0 : 2, drag.grp);
      buzz(6);
    }
  }
  const grp = drag.grp; drag = null;
  commit(grp);
}
board.addEventListener('pointerup', (e) => endDrag(e, false));
board.addEventListener('pointercancel', (e) => endDrag(e, true));
board.addEventListener('contextmenu', (e) => e.preventDefault());

/* ---------- check ---------- */
$('tCheck').onclick = () => {
  if (!G || G.done) return;
  G.checks++; S.tot.checks++;
  G.bad.clear();
  for (let e = 0; e < G.NE; e++) {
    if (G.K[e] === 1 && !G.sol[e]) G.bad.add(e);
    if (G.K[e] === 2 && G.sol[e]) G.bad.add(e);
  }
  for (let e = 0; e < G.NE; e++) paintEdge(e);
  const nl = [...G.bad].filter((e) => G.K[e] === 1).length, nx = G.bad.size - nl;
  if (!G.bad.size) toast('Sejauh ini semuanya benar');
  else toast([nl ? nl + ' garis salah' : '', nx ? nx + ' tanda × salah' : ''].filter(Boolean).join(' dan ') + ' (ditandai merah)');
  buzz(G.bad.size ? 30 : 10);
  persist();
};

/* ---------- hints ---------- */
function deduce() {
  // known = user's correct marks only
  const n = G.n, K = new Uint8Array(G.NE);
  for (let e = 0; e < G.NE; e++) { if (G.K[e] === 1 && G.sol[e]) K[e] = 1; if (G.K[e] === 2 && !G.sol[e]) K[e] = 2; }
  const E = (r, c, d) => (r < 0 || c < 0 || r >= n || c >= n ? -1 : G.edgeOf(r, c, d));
  const val = (e) => (e < 0 ? 2 : K[e]); // missing edge acts like a cross
  const lines = (r, c) => { let k = 0; for (let d = 0; d < 4; d++) if (val(E(r, c, d)) === 1) k++; return k; };
  const clue = (r, c) => (r < 0 || c < 0 || r >= n || c >= n ? '.' : G.p.g[r * n + c]);
  const out = [];
  const push = (e, v, cells, why) => { if (e >= 0 && K[e] === 0) out.push({ e, v, cells, why }); };
  // 1. black circles
  for (const [r, c, t] of G.clues) {
    if (t !== 'B') continue;
    for (let d = 0; d < 4; d++) {
      const e1 = E(r, c, d), r1 = r + DR[d], c1 = c + DC[d], e2 = E(r1, c1, d);
      const perpLine = r1 >= 0 && c1 >= 0 && r1 < n && c1 < n && (val(E(r1, c1, (d + 1) % 4)) === 1 || val(E(r1, c1, (d + 3) % 4)) === 1);
      const blocked = val(e1) === 2 || val(e2) === 2 || perpLine;
      if (blocked && K[e1] === 0) {
        const reason = e1 < 0 || e2 < 0 ? 'mentok di tepi papan' : val(e1) === 2 || val(e2) === 2 ? 'terhalang tanda ×' : 'kotak sebelahnya sudah berbelok';
        push(e1, 2, [[r, c], [r1, c1]], `Lingkaran hitam harus lurus 2 kotak ke arah mana pun ia keluar. Ke ${DIRNAME[d]} ${reason}, jadi ruas ini pasti bukan garis.`);
      }
      const o = (d + 2) % 4;
      if (blocked && val(e1) !== 1) push(E(r, c, o), 1, [[r, c], [r + DR[o], c + DC[o]]], `Lingkaran hitam tidak bisa keluar ke ${DIRNAME[d]}, jadi ia pasti keluar ke ${DIRNAME[o]}.`);
      if (val(e1) === 1) {
        push(e2, 1, [[r1, c1], [r1 + DR[d], c1 + DC[d]]], `Garis dari lingkaran hitam ke ${DIRNAME[d]} harus lurus satu kotak lagi sebelum boleh berbelok.`);
        push(E(r, c, o), 2, [[r, c], [r + DR[o], c + DC[o]]], `Lingkaran hitam wajib berbelok. Garisnya sudah ke ${DIRNAME[d]}, jadi tidak boleh lurus ke ${DIRNAME[o]}.`);
      }
    }
  }
  // 2. white circles
  for (const [r, c, t] of G.clues) {
    if (t !== 'W') continue;
    for (const ax of [[1, 3], [0, 2]]) {
      const [a, b] = ax, other = ax[0] === 1 ? [0, 2] : [1, 3];
      const ea = E(r, c, a), eb = E(r, c, b);
      const fa = E(r + DR[a], c + DC[a], a), fb = E(r + DR[b], c + DC[b], b);
      const noTurn = val(fa) === 1 && val(fb) === 1;
      const imp = val(ea) === 2 || val(eb) === 2 || noTurn;
      const axName = a === 1 ? 'mendatar' : 'tegak', oName = a === 1 ? 'tegak' : 'mendatar';
      if (imp) {
        const why = noTurn ? `Kalau lurus ${axName}, garis tidak berbelok di kedua sisi. Jadi lingkaran putih ini harus dilewati ${oName}.`
          : `Lingkaran putih harus dilewati garis lurus. Arah ${axName} terhalang, jadi garisnya ${oName}.`;
        for (const d of other) push(E(r, c, d), 1, [[r, c], [r + DR[d], c + DC[d]]], why);
        for (const d of ax) if (K[E(r, c, d)] === 0) push(E(r, c, d), 2, [[r, c], [r + DR[d], c + DC[d]]], why);
      }
      for (const [x, y] of [[a, b], [b, a]]) {
        if (val(E(r, c, x)) === 1) {
          push(E(r, c, y), 1, [[r, c], [r + DR[y], c + DC[y]]], `Lingkaran putih tidak boleh berbelok. Garis masuk dari ${DIRNAME[x]}, jadi harus lurus keluar ke ${DIRNAME[y]}.`);
          for (const d of other) push(E(r, c, d), 2, [[r, c], [r + DR[d], c + DC[d]]], `Lingkaran putih dilewati ${axName}, jadi tidak ada garis ke ${DIRNAME[d]}.`);
        }
      }
      if (val(ea) === 1 && val(eb) === 1) {
        if (val(fa) === 1 && fb >= 0) push(fb, 2, [[r + DR[b], c + DC[b]], [r + 2 * DR[b], c + 2 * DC[b]]], `Garis harus berbelok di salah satu sisi lingkaran putih. Sisi ${DIRNAME[a]} sudah lurus, jadi di ${DIRNAME[b]} garis wajib berbelok.`);
        if (val(fb) === 1 && fa >= 0) push(fa, 2, [[r + DR[a], c + DC[a]], [r + 2 * DR[a], c + 2 * DC[a]]], `Garis harus berbelok di salah satu sisi lingkaran putih. Sisi ${DIRNAME[b]} sudah lurus, jadi di ${DIRNAME[a]} garis wajib berbelok.`);
      }
    }
  }
  // 3. cell degree
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const k = lines(r, c); const unk = []; for (let d = 0; d < 4; d++) { const e = E(r, c, d); if (e >= 0 && K[e] === 0) unk.push(d); }
    if (!unk.length) continue;
    const isC = clue(r, c) !== '.';
    if (k === 2) unk.forEach((d) => push(E(r, c, d), 2, [[r, c]], 'Kotak ini sudah dilewati 2 garis. Garis tidak boleh bercabang, jadi ruas lainnya pasti kosong.'));
    else if (k === 1 && unk.length === 1) push(E(r, c, unk[0]), 1, [[r, c]], 'Garis tidak boleh berhenti di tengah. Kotak ini hanya punya satu jalan keluar yang tersisa.');
    else if (k === 0 && unk.length === 1 && !isC) push(E(r, c, unk[0]), 2, [[r, c]], 'Kotak ini cuma punya satu jalan. Garis yang masuk tidak akan bisa keluar, jadi ruas ini kosong.');
    else if (k === 0 && unk.length === 2 && isC) unk.forEach((d) => push(E(r, c, d), 1, [[r, c]], 'Setiap lingkaran wajib dilewati, dan lingkaran ini hanya punya 2 jalan.'));
  }
  // 4. premature loop
  const comp = new Int32Array(n * n).fill(-1); let cid = 0, totalLines = 0;
  for (let e = 0; e < G.NE; e++) if (K[e] === 1) totalLines++;
  for (let s = 0; s < n * n; s++) {
    if (comp[s] >= 0 || lines(Math.floor(s / n), s % n) === 0) continue;
    const st = [s]; comp[s] = cid;
    while (st.length) { const x = st.pop(), r = Math.floor(x / n), c = x % n; for (let d = 0; d < 4; d++) if (val(E(r, c, d)) === 1) { const y = (r + DR[d]) * n + c + DC[d]; if (comp[y] < 0) { comp[y] = cid; st.push(y); } } }
    cid++;
  }
  if (cid > 0) for (let e = 0; e < G.NE; e++) {
    if (K[e] !== 0) continue;
    const [r1, c1, r2, c2] = G.cellsOf(e), a = r1 * n + c1, b = r2 * n + c2;
    if (comp[a] < 0 || comp[a] !== comp[b] || lines(r1, c1) !== 1 || lines(r2, c2) !== 1) continue;
    // closing this loop: is something left outside?
    let outside = cid > 1;
    if (!outside) for (const [r, c] of G.clues) if (comp[r * n + c] !== comp[a]) { outside = true; break; }
    if (outside) push(e, 2, [[r1, c1], [r2, c2]], 'Kalau ruas ini digambar, loop tertutup terlalu cepat dan masih ada lingkaran atau garis lain yang tertinggal di luar.');
  }
  return out.find((h) => (h.v === 1) === !!G.sol[h.e]) || null;
}
function hintFor() {
  // wrong marks first
  for (let e = 0; e < G.NE; e++) {
    if (G.K[e] === 1 && !G.sol[e]) { const [r1, c1, r2, c2] = G.cellsOf(e); return { e, v: 0, cells: [[r1, c1], [r2, c2]], why: 'Garis yang ditandai ini tidak ada di jawaban. Coba hapus dulu, lalu lanjutkan dari sana.', fix: 'Hapus' }; }
    if (G.K[e] === 2 && G.sol[e]) { const [r1, c1, r2, c2] = G.cellsOf(e); return { e, v: 0, cells: [[r1, c1], [r2, c2]], why: 'Tanda × ini menutup jalan yang sebenarnya dipakai loop. Hapus tandanya.', fix: 'Hapus' }; }
  }
  const h = deduce();
  if (h) return h;
  // fallback: a solution edge touching the current path
  let cand = -1;
  for (let e = 0; e < G.NE; e++) {
    if (!G.sol[e] || G.K[e] === 1) continue;
    const [r1, c1, r2, c2] = G.cellsOf(e);
    if (dirsAt(G, G.K, r1, c1).length || dirsAt(G, G.K, r2, c2).length) { cand = e; break; }
    if (cand < 0) cand = e;
  }
  if (cand < 0) return null;
  const [r1, c1, r2, c2] = G.cellsOf(cand);
  return { e: cand, v: 1, cells: [[r1, c1], [r2, c2]], why: 'Langkah ini butuh melihat beberapa lingkaran sekaligus. Coba ikuti: ruas yang ditandai adalah bagian dari loop.' };
}
function showHint(h) {
  const [r1, c1] = h.cells[0], [r2, c2] = h.cells[h.cells.length - 1];
  const x = Math.min(c1, c2) * 100, y = Math.min(r1, r2) * 100;
  const hl = G.hlEl;
  hl.setAttribute('x', x + 4); hl.setAttribute('y', y + 4);
  hl.setAttribute('width', (Math.abs(c2 - c1) + 1) * 100 - 8); hl.setAttribute('height', (Math.abs(r2 - r1) + 1) * 100 - 8);
  hl.classList.add('on');
  $('hintText').textContent = h.why;
  $('hintApply').textContent = h.fix || (h.v === 1 ? 'Pasang garis' : 'Pasang ×');
  $('hintCard').hidden = false;
}
$('tHint').onclick = () => {
  if (!G || G.done) return;
  if (G.pending) { showHint(G.pending); return; } // same hint again: free
  if (G.hl <= 0) { toast('Petunjuk untuk puzzle ini sudah habis'); return; }
  const h = hintFor();
  if (!h) { toast('Tidak ada petunjuk saat ini'); return; }
  G.hl--; G.hu++; S.tot.hints++;
  G.pending = h; showHint(h); updateAll(); persist();
  checkBadges();
};
function closeHint() { $('hintCard').hidden = true; }
$('hintClose').onclick = () => { $('hintCard').hidden = true; };
$('hintApply').onclick = () => {
  const h = G && G.pending; if (!h) return;
  $('hintCard').hidden = true;
  const grp = []; setEdge(h.e, h.v, grp); commit(grp);
};

/* ---------- win ---------- */
function win() {
  G.done = true; stepTimer();
  const key = G.key, t = Math.round(G.t);
  $('board').classList.add('win-pulse');
  $('hintCard').hidden = true;
  buzz([20, 60, 30]);
  delete S.saves[key];
  if (S.last === key) S.last = null;
  const prevBest = S.prog[key] ? S.prog[key].best : null;
  let isDaily = key.startsWith('harian-');
  if (isDaily) {
    const d = key.slice(7);
    if (!S.daily[d]) {
      S.daily[d] = { time: t, hints: G.hu };
      if (d === today()) {
        const y = ymd(new Date(Date.now() - 864e5));
        S.streak.cur = S.streak.last === y ? S.streak.cur + 1 : S.streak.last === d ? S.streak.cur : 1;
        S.streak.last = d; S.streak.best = Math.max(S.streak.best, S.streak.cur);
      }
    }
  } else {
    const pr = S.prog[key] || { best: t, n: 0 };
    pr.best = Math.min(pr.best, t); pr.n++; pr.hints = Math.min(pr.hints ?? 99, G.hu); pr.at = Date.now();
    S.prog[key] = pr;
  }
  if (G.hu === 0) S.tot.noHint++;
  const ctx = { key, t, hints: G.hu, checks: G.checks, tier: tierOf(key), hour: new Date().getHours() };
  const fresh = checkBadges(ctx);
  save();
  setTimeout(() => showWinFor(key, t, { prevBest, hints: G.hu, fresh }, false), 650);
}
function showWinFor(key, t, info, review) {
  const p = getPuzzle(key);
  $('wCap').textContent = p.title + (key.startsWith('harian-') ? ' · ' + p.sub : '');
  $('wTitle').textContent = review ? 'Sudah selesai hari ini' : 'Loop sempurna!';
  const g = geo(p.n), sol = solutionEdges(p, g);
  $('wBoard').innerHTML = boardMarkup(p, sol, { glow: true });
  let rec = '–', recSub = 'Terbaik';
  if (info) {
    if (info.prevBest == null) { rec = 'Baru!'; recSub = 'Waktu pertama'; }
    else if (t < info.prevBest) { rec = 'Rekor!'; recSub = '−' + fmt(info.prevBest - t) + ' dari terbaik'; }
    else { rec = fmt(info.prevBest); recSub = 'Terbaik'; }
  }
  const hints = info ? info.hints : (S.daily[key.slice(7)] || {}).hints || 0;
  $('wStats').innerHTML = `<div><b>${fmt(t)}</b><span>Waktu</span></div><div><b style="color:var(--a)">${rec}</b><span>${recSub}</span></div><div><b>${hints}</b><span>Petunjuk</span></div>`;
  const fr = (info && info.fresh) || [];
  $('wBadges').innerHTML = fr.slice(0, 2).map((b) => `<div class="card wbadge"><div class="ico">${badgeIcon(b, true)}</div><div><b>Lencana baru: ${b.name}</b><span>${b.desc}</span></div></div>`).join('') + (fr.length > 2 ? `<div class="cap">+${fr.length - 2} lencana lain</div>` : '');
  const isDaily = key.startsWith('harian-');
  const nb = $('wNext');
  if (isDaily) { nb.textContent = 'Main puzzle lain'; nb.onclick = () => { S.lvTier = 'sedang'; show('levels'); }; }
  else {
    const N = PUZZLES[p.tier].length;
    if (p.idx < N) { nb.textContent = `Puzzle berikutnya · ${TIERS.find((x) => x.id === p.tier).name} #${p.idx + 1}`; nb.onclick = () => startGame(p.tier + '-' + (p.idx + 1), gameFrom === 'home' ? 'levels' : gameFrom); }
    else { nb.textContent = 'Pilih tingkat lain'; nb.onclick = () => show('home'); }
  }
  show('win');
  if (!review) confetti();
}
$('wHome').onclick = () => show('home');

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = $('confetti'), ctx = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const cols = themeById(S.theme).conf, P = [];
  for (let i = 0; i < 120; i++) P.push({ x: innerWidth / 2 + (Math.random() - 0.5) * 120, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 12 - 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, s: 6 + Math.random() * 6, c: cols[i % cols.length], round: Math.random() < 0.3 });
  const t0 = performance.now(), run = ++confRun;
  (function frame(now) {
    if (run !== confRun) return;
    const k = (now - t0) / 1000;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const q of P) {
      q.vy += 0.35; q.vx *= 0.99; q.x += q.vx; q.y += q.vy; q.r += q.vr;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k / 2.4); ctx.translate(q.x, q.y); ctx.rotate(q.r); ctx.fillStyle = q.c;
      if (q.round) { ctx.beginPath(); ctx.arc(0, 0, q.s / 2, 0, 6.28); ctx.fill(); } else ctx.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2);
      ctx.restore();
    }
    if (k < 2.5) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
  })(t0);
}

/* ---------- badges ---------- */
const tierCount = (id) => tierDone(id);
const totalDone = () => Object.keys(S.prog).length + Object.keys(S.daily).length;
const BADGES = [
  { id: 'first', name: 'Langkah Pertama', desc: 'Selesaikan puzzle pertamamu.', glyph: 'loop', test: () => totalDone() >= 1 },
  { id: 'teliti', name: 'Si Teliti', desc: 'Selesaikan puzzle tanpa petunjuk dan tanpa tombol Cek.', glyph: 'eye', test: (c) => c && c.hints === 0 && c.checks === 0 },
  { id: 'kilat', name: 'Kilat', desc: 'Selesaikan puzzle Mudah dalam waktu kurang dari 1 menit.', glyph: 'bolt', test: (c) => c && c.tier === 'mudah' && c.t < 60000 },
  { id: 'harian1', name: 'Pagi yang Baik', desc: 'Selesaikan tantangan harian pertamamu.', glyph: 'sun', test: () => Object.keys(S.daily).length >= 1 },
  { id: 'streak3', name: 'Tiga Hari', desc: 'Selesaikan tantangan harian 3 hari berturut-turut.', glyph: 'flame', test: () => S.streak.best >= 3 },
  { id: 'streak7', name: 'Sepekan Penuh', desc: 'Selesaikan tantangan harian 7 hari berturut-turut.', glyph: 'flame', test: () => S.streak.best >= 7 },
  { id: 'streak30', name: 'Sebulan Setia', desc: 'Selesaikan tantangan harian 30 hari berturut-turut.', glyph: 'crown', test: () => S.streak.best >= 30 },
  { id: 'mandiri', name: 'Mandiri', desc: 'Selesaikan 10 puzzle tanpa petunjuk.', glyph: 'shield', test: () => S.tot.noHint >= 10 },
  { id: 'pelajar', name: 'Pembelajar', desc: 'Pakai 10 petunjuk untuk belajar polanya.', glyph: 'bulb', test: () => S.tot.hints >= 10 },
  { id: 'ahli1', name: 'Berani Ahli', desc: 'Selesaikan satu puzzle Ahli.', glyph: 'mountain', test: () => tierCount('ahli') >= 1 },
  { id: 'tmudah', name: 'Tamat Mudah', desc: 'Selesaikan semua puzzle Mudah.', glyph: 'medal1', test: () => tierCount('mudah') >= PUZZLES.mudah.length },
  { id: 'tsedang', name: 'Tamat Sedang', desc: 'Selesaikan semua puzzle Sedang.', glyph: 'medal2', test: () => tierCount('sedang') >= PUZZLES.sedang.length },
  { id: 'tsulit', name: 'Tamat Sulit', desc: 'Selesaikan semua puzzle Sulit.', glyph: 'medal3', test: () => tierCount('sulit') >= PUZZLES.sulit.length },
  { id: 'tahli', name: 'Tamat Ahli', desc: 'Selesaikan semua puzzle Ahli.', glyph: 'crown', test: () => tierCount('ahli') >= PUZZLES.ahli.length },
  { id: 'k25', name: 'Kolektor', desc: 'Selesaikan 25 puzzle.', glyph: 'gem', test: () => totalDone() >= 25 },
  { id: 'k100', name: 'Maestro Loop', desc: 'Selesaikan 100 puzzle.', glyph: 'trophy', test: () => totalDone() >= 100 },
  { id: 'tema', name: 'Penjelajah Warna', desc: 'Coba 5 tema warna yang berbeda.', glyph: 'palette', test: () => S.themesTried.length >= 5 },
  { id: 'hantu', name: 'Burung Hantu', desc: 'Selesaikan puzzle antara pukul 22.00 dan 04.00.', glyph: 'moon', test: (c) => c && (c.hour >= 22 || c.hour < 4) },
];
const GLYPH = {
  loop: '<path d="M-14-14H14V14H-14Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><circle cx="-14" cy="-14" r="5" fill="#1E2240" stroke="#fff" stroke-width="2"/>',
  eye: '<path d="M-17 0C-10-11 10-11 17 0 10 11-10 11-17 0Z" fill="none" stroke="#fff" stroke-width="3.5"/><circle r="5" fill="#fff"/>',
  bolt: '<path d="M3-18L-10 3H0L-3 18 10-3H0Z" fill="#fff"/>',
  sun: '<circle r="7" fill="#fff"/><path d="M0-17V-12M0 12V17M-17 0H-12M12 0H17M-12-12L-9-9M9 9L12 12M-12 12L-9 9M9-9L12-12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  flame: '<path d="M0-17C2-9 10-7 10 3A10 10 0 0 1-10 3C-10-3-6-5-6-11-2-9 0-7 0-17Z" fill="#fff"/>',
  crown: '<path d="M-16 10L-14-10-6 0 0-14 6 0 14-10 16 10Z" fill="#fff"/>',
  shield: '<path d="M0-17L14-11V0C14 9 7 14 0 17-7 14-14 9-14 0V-11Z" fill="#fff"/>',
  bulb: '<path d="M-4 12H4M-3 16H3M0-16A10 10 0 0 0-6 2C-5 4-4 5-4 8H4C4 5 5 4 6 2A10 10 0 0 0 0-16Z" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  mountain: '<path d="M-18 13L-5-11 3 3 8-4 18 13Z" fill="#fff"/>',
  medal1: '<circle cy="3" r="11" fill="none" stroke="#fff" stroke-width="3.5"/><text y="9" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="system-ui">1</text>',
  medal2: '<circle cy="3" r="11" fill="none" stroke="#fff" stroke-width="3.5"/><text y="9" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="system-ui">2</text>',
  medal3: '<circle cy="3" r="11" fill="none" stroke="#fff" stroke-width="3.5"/><text y="9" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="system-ui">3</text>',
  gem: '<path d="M-14-6L-8-14H8L14-6 0 15Z" fill="#fff"/>',
  trophy: '<path d="M-9-15H9V-3A9 9 0 0 1-9-3ZM-3 6H3V11H8V16H-8V11H-3Z" fill="#fff"/><path d="M-9-11H-15C-15-3-11-1-8-1M9-11H15C15-3 11-1 8-1" fill="none" stroke="#fff" stroke-width="3"/>',
  palette: '<circle r="15" fill="#fff"/><circle cx="-6" cy="-5" r="3.5" fill="#E8683A"/><circle cx="4" cy="-8" r="3.5" fill="#3B4BA8"/><circle cx="8" cy="3" r="3.5" fill="#2F8A4C"/>',
  moon: '<path d="M6-15A15 15 0 1 0 15 6 11 11 0 1 1 6-15Z" fill="#fff"/>',
};
const BCOL = ['#3B4BA8', '#C2482A', '#2F7A4E', '#8A3B9C', '#0B6E8A', '#B4541A'];
function badgeIcon(b, unlocked) {
  if (!unlocked) return '<svg viewBox="-30 -30 60 60" width="100%" height="100%"><circle r="27" fill="var(--grid)"/><text y="10" text-anchor="middle" font-size="28" font-weight="800" fill="var(--muted)" font-family="system-ui">?</text></svg>';
  const col = BCOL[BADGES.indexOf(b) % BCOL.length];
  return `<svg viewBox="-30 -30 60 60" width="100%" height="100%"><circle r="27" fill="${col}"/><circle r="23" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>${GLYPH[b.glyph] || ''}</svg>`;
}
function checkBadges(ctx) {
  const fresh = [];
  for (const b of BADGES) {
    if (S.badges[b.id]) continue;
    let ok = false; try { ok = !!b.test(ctx); } catch (e) {}
    if (ok) { S.badges[b.id] = Date.now(); fresh.push(b); }
  }
  if (fresh.length) save();
  return fresh;
}
function renderBadges() {
  const got = BADGES.filter((b) => S.badges[b.id]).length;
  $('bdTitle').textContent = `Lencana · ${got}/${BADGES.length}`;
  $('bdGrid').innerHTML = BADGES.map((b, i) => { const u = !!S.badges[b.id]; return `<button class="card bd press${u ? '' : ' lock'}" data-i="${i}"><div class="ico">${badgeIcon(b, u)}</div><b>${u ? b.name : '?'}</b></button>`; }).join('');
}
$('bdGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) openLightbox(+b.dataset.i); });
let lbI = 0;
function lbPaint(dir) {
  const b = BADGES[lbI], u = !!S.badges[b.id];
  const sl = $('lbSlide');
  const fill = () => {
    $('lbIco').innerHTML = badgeIcon(b, u);
    $('lbT').textContent = u ? b.name : 'Lencana rahasia';
    $('lbD').textContent = u ? b.desc + ' Didapat ' + new Date(S.badges[b.id]).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : 'Terus bermain untuk membuka lencana ini.';
    $('lbN').textContent = `${lbI + 1} / ${BADGES.length}`;
  };
  if (!dir || matchMedia('(prefers-reduced-motion: reduce)').matches) { fill(); return; }
  sl.style.transition = 'none'; fill(); sl.style.transform = `translateX(${dir * 40}px)`; void sl.offsetWidth;
  sl.style.transition = ''; sl.style.transform = 'none';
}
function openLightbox(i) { lbI = i; lbPaint(0); $('lightbox').hidden = false; }
function closeLightbox() { $('lightbox').hidden = true; }
$('lbPrev').onclick = () => { lbI = (lbI + BADGES.length - 1) % BADGES.length; lbPaint(-1); };
$('lbNext').onclick = () => { lbI = (lbI + 1) % BADGES.length; lbPaint(1); };
$('lbClose').onclick = closeLightbox;
$('lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
let sw0 = null;
$('lbCard').addEventListener('pointerdown', (e) => { sw0 = { x: e.clientX, y: e.clientY }; });
$('lbCard').addEventListener('pointerup', (e) => {
  if (!sw0) return; const dx = e.clientX - sw0.x, dy = e.clientY - sw0.y; sw0 = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? $('lbNext') : $('lbPrev')).onclick();
});

/* ---------- stats ---------- */
function renderStats() {
  const dailyN = Object.keys(S.daily).length;
  let h = `<div class="sgrid">
    <div class="card stat"><b>${totalDone()}</b><span>Puzzle selesai</span></div>
    <div class="card stat"><b>${dailyN}</b><span>Tantangan harian</span></div>
    <div class="card stat"><b>${streakNow()}</b><span>Hari beruntun</span></div>
    <div class="card stat"><b>${S.streak.best}</b><span>Beruntun terbaik</span></div>
    <div class="card stat"><b>${S.tot.noHint}</b><span>Tanpa petunjuk</span></div>
    <div class="card stat"><b>${S.tot.hints}</b><span>Petunjuk dipakai</span></div>
  </div>
  <div class="card ttable"><div class="row h"><span>Tingkat</span><span>Selesai</span><span>Terbaik</span><span>Rata-rata</span></div>`;
  for (const t of TIERS) {
    const ts = []; for (let i = 1; i <= PUZZLES[t.id].length; i++) { const p = S.prog[t.id + '-' + i]; if (p) ts.push(p.best); }
    const best = ts.length ? fmt(Math.min(...ts)) : '–', avg = ts.length ? fmt(ts.reduce((a, b) => a + b, 0) / ts.length) : '–';
    h += `<div class="row"><b>${t.name}</b><span>${ts.length}/${PUZZLES[t.id].length}</span><span>${best}</span><span>${avg}</span></div>`;
  }
  const dts = Object.values(S.daily).map((d) => d.time);
  h += `<div class="row"><b>Harian</b><span>${dts.length}</span><span>${dts.length ? fmt(Math.min(...dts)) : '–'}</span><span>${dts.length ? fmt(dts.reduce((a, b) => a + b, 0) / dts.length) : '–'}</span></div></div>`;
  if (!totalDone()) h += `<div class="card sec" style="text-align:center"><p>Belum ada data. Selesaikan puzzle pertamamu untuk melihat statistik di sini.</p><button class="btn pri press" id="stGo" style="align-self:center">Main Mudah #1</button></div>`;
  $('statsBody').innerHTML = h;
  const g = $('stGo'); if (g) g.onclick = () => startGame('mudah-1', 'home');
}

/* ---------- themes ---------- */
function renderThemes() {
  $('thGrid').innerHTML = THEMES.map((t) => `<button class="th press" data-th="${t.id}" aria-pressed="${t.id === S.theme}" style="background:${t.card};color:${t.ink}">
    <div class="pv" style="background:${t.bg}"><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M10 8H50V32H30V20H10Z" fill="none" stroke="${t.p}" stroke-width="4" stroke-linejoin="round"/><circle cx="10" cy="8" r="5" fill="${t.blk}" stroke="${t.blks}" stroke-width="1.5"/><circle cx="40" cy="8" r="4.5" fill="${t.wht}" stroke="${t.blk}" stroke-width="1.8"/><circle cx="50" cy="32" r="3" fill="${t.a}"/></svg></div>
    <b>${t.name}</b></button>`).join('');
}
$('thGrid').addEventListener('click', (e) => {
  const b = e.target.closest('[data-th]'); if (!b) return;
  S.theme = b.dataset.th; if (!S.themesTried.includes(S.theme)) S.themesTried.push(S.theme);
  save(); applyTheme();
  document.querySelectorAll('#thGrid .th').forEach((x) => x.setAttribute('aria-pressed', x.dataset.th === S.theme));
  const f = checkBadges(); if (f.length) toast('Lencana baru: ' + f[0].name);
});

/* ---------- how to ---------- */
function exSvg(lines, circles, marks) {
  let s = '<svg viewBox="0 0 300 300" aria-hidden="true"><path d="M100 0V300M200 0V300M0 100H300M0 200H300" class="gl"/>';
  for (const [x1, y1, x2, y2] of lines) s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--p)" stroke-width="16" stroke-linecap="round"/>`;
  for (const [x, y] of marks || []) s += `<path d="M${x - 12} ${y - 12}l24 24M${x + 12} ${y - 12}l-24 24" stroke="var(--bad)" stroke-width="7" stroke-linecap="round"/>`;
  for (const [x, y, t] of circles) s += t === 'B' ? `<circle cx="${x}" cy="${y}" r="26" class="cb"/>` : `<circle cx="${x}" cy="${y}" r="24" class="cw"/>`;
  return s + '</svg>';
}
function renderHow() {
  if ($('howBody').dataset.done) return;
  $('howBody').dataset.done = 1;
  $('howBody').innerHTML = `
  <div class="card sec"><h3>Tujuan</h3><p>Gambar <b>satu loop tertutup</b> yang menyambung kotak ke kotak lewat tengahnya. Loop tidak boleh bercabang atau bersilang, dan harus melewati <b>semua lingkaran</b>. Kotak kosong boleh dilewati, boleh juga tidak.</p></div>
  <div class="card sec"><h3>Lingkaran hitam</h3><p>Garis <b>berbelok</b> tepat di lingkaran, lalu <b>lurus minimal 2 kotak</b> ke kedua arahnya.</p>
    <div class="ex"><figure>${exSvg([[50, 150, 150, 150], [150, 150, 250, 150], [50, 150, 50, 50]], [[50, 150, 'B']])}<figcaption><span class="ok">Benar</span>: belok, lalu lurus 2 kotak</figcaption></figure>
    <figure>${exSvg([[50, 150, 150, 150], [150, 150, 150, 250], [50, 150, 50, 50]], [[50, 150, 'B']], [[150, 200]])}<figcaption><span class="no">Salah</span>: berbelok lagi setelah 1 kotak</figcaption></figure></div></div>
  <div class="card sec"><h3>Lingkaran putih</h3><p>Garis <b>lurus</b> melewati lingkaran, dan <b>berbelok</b> di setidaknya salah satu kotak sebelahnya.</p>
    <div class="ex"><figure>${exSvg([[50, 150, 150, 150], [150, 150, 250, 150], [250, 150, 250, 50]], [[150, 150, 'W']])}<figcaption><span class="ok">Benar</span>: lurus, lalu belok di kanan</figcaption></figure>
    <figure>${exSvg([[0, 150, 150, 150], [150, 150, 300, 150]], [[150, 150, 'W']], [[50, 100], [250, 100]])}<figcaption><span class="no">Salah</span>: tidak berbelok di kedua sisi</figcaption></figure></div></div>
  <div class="card sec"><h3>Cara menggambar</h3><ul>
    <li><b>Seret jari</b> dari kotak ke kotak untuk menarik garis.</li>
    <li>Seret di atas garis yang sudah ada untuk <b>menghapusnya</b>.</li>
    <li><b>Ketuk</b> batas antara dua kotak untuk menyalakan atau mematikan satu ruas.</li>
    <li>Pakai mode <b>Tanda ×</b>, atau <b>tekan lama</b> sebuah ruas, untuk menandai ruas yang pasti kosong.</li>
    <li><b>Petunjuk</b> menjelaskan alasan langkahnya. Ada 3 petunjuk per puzzle, dan membuka petunjuk yang sama lagi tidak mengurangi jatah.</li>
    <li><b>Cek</b> menandai garis yang salah dengan warna merah.</li></ul></div>
  <button class="btn pri press" id="howTry">Coba Mudah #1</button>`;
  $('howTry').onclick = () => startGame('mudah-1', 'howto');
}

/* ---------- settings ---------- */
function renderSettings() {
  $('setHaptic').checked = S.set.haptic; $('setTimer').checked = S.set.timer; $('setGlow').checked = S.set.glow;
  $('verText').textContent = `Masyu · versi ${VERSION} (${VERSION_DATE})`;
}
$('setHaptic').onchange = (e) => { S.set.haptic = e.target.checked; save(); if (S.set.haptic) buzz(10); };
$('setTimer').onchange = (e) => { S.set.timer = e.target.checked; save(); };
$('setGlow').onchange = (e) => { S.set.glow = e.target.checked; save(); };
$('btnReset').onclick = () => dialog('Hapus semua progres?', 'Puzzle yang selesai, rekor waktu, hari beruntun, dan lencana akan hilang. Tema tetap dipakai. Ini tidak bisa dibatalkan.', [
  { label: 'Batal', cancel: true },
  { label: 'Hapus', kind: 'warn', act: () => { const th = S.theme, tt = S.themesTried; S = defaults(); S.theme = th; S.themesTried = tt; save(); toast('Progres sudah dihapus'); renderSettings(); } },
]);

/* ---------- keyboard ---------- */
addEventListener('keydown', (e) => {
  if (screen === 'game' && G && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); (e.shiftKey ? $('tRedo') : $('tUndo')).onclick(); }
  if (e.key === 'Escape' && !HAS_CW && (!$('dialog').hidden || !$('lightbox').hidden)) handleBack();
  if (!$('lightbox').hidden && e.key === 'ArrowRight') $('lbNext').onclick();
  if (!$('lightbox').hidden && e.key === 'ArrowLeft') $('lbPrev').onclick();
});

/* ---------- no pinch zoom ---------- */
['gesturestart', 'gesturechange', 'gestureend'].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
document.addEventListener('touchstart', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

/* ---------- PWA / update ---------- */
let pendingReload = false;
function maybeReload() { if (pendingReload && screen === 'home' && $('dialog').hidden) location.reload(); }
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  let had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
    reg.update().catch(() => {});
    setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) { had = true; return; } pendingReload = true; maybeReload(); });
}

/* ---------- boot ---------- */
let rsT;
addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { drawOrnaments(); sizeBoard(); }, 120); });
paintIcons();
applyTheme();
show('home', { noanim: true });
window.__masyu = { get G() { return G; }, get S() { return S; }, startGame, show, handleBack, win: () => win() };
