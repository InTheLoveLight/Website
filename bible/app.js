'use strict';
{
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const store = {
  get(k, d) { try { return JSON.parse(STO().getItem('lampstand.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { STO().setItem('lampstand.' + k, JSON.stringify(v)); return true; } catch { return false; } }
};

// ---------------------------------------------------------------- data
const SECS = {
  ot: ['Old Testament', '39 books, in the order most English Bibles use.', ['#8c1c3f', '#a02a4e', '#771433']],
  dc: ['Deuterocanon and Apocrypha', 'In Catholic and Orthodox Old Testaments. Many Protestant Bibles leave them out or print them separately.', ['#9a5b00', '#855000', '#a8660c']],
  ox: ['Orthodox additions', 'Septuagint and Slavonic books found in Orthodox Bibles, some of them as appendices.', ['#1f4e9e', '#2a5db3', '#184185']],
  nt: ['New Testament', '27 books, shared by nearly all churches.', ['#4b1238', '#64204d', '#5a1744']],
  en: ['Enoch, Jubilees and other Old Testament writings', 'Books in the names of Enoch, Abraham, Moses and others, outside most Bibles. Enoch and Jubilees are scripture in the Ethiopian Orthodox Church.', ['#0f6b62', '#1a7a70', '#0b5a52']],
  na: ['New Testament Apocrypha', 'Later gospels, acts and visions about Jesus, Mary and the apostles. No church counts them as scripture today.', ['#2b5f75', '#366f87', '#224f62']],
  gn: ['Nag Hammadi and other Gnostic writings', 'Gospels, dialogues and visions, most of them found in Egypt in 1945. Many manuscripts are damaged, so gaps are shown as [...].', ['#5a5f1e', '#6b7029', '#4a4f17']],
  fa: ['Early Christian writings', 'Letters, teaching and visions, mostly from the late first and second centuries.', ['#3f3d4d', '#524f63', '#343240']],
  de: ['Devotional classics', 'Two of the most widely read Christian books outside the Bible.', ['#b23a1e', '#9c3018']],
  my: ['My books', 'Texts you add yourself.', ['#5b4a9c', '#6a58ad', '#4e3e8a']]
};
const KINDS = { bible: ['Bible', ['ot', 'nt']], apo: ['Apocrypha', ['dc', 'ox', 'en', 'na', 'gn']], other: ['Other books', ['fa', 'de', 'my']] };
let books = [], byId = {};
// Alphabetical by the main word, so that 1 and 2 Maccabees sit together under M
const abc = n => n.replace(/^(\d+)\s+(.*)$/, '$2 $1').replace(/^The\s+/, '');
const byName = (a, b) => abc(a.name).localeCompare(abc(b.name), 'en', { numeric: true });
const inKind = k => { const l = books.filter(b => KINDS[k][1].includes(b.sec)); return k === 'bible' ? l : l.sort(byName); };
const cache = {}, own = {};
// In the order the version lists show them
const VERS = { kjv: ['King James Version', 'KJV'], ylt: ['Young’s Literal Translation, 1898', 'YLT'], asv: ['American Standard Version, 1901', 'ASV'], bsb: ['Berean Standard Bible', 'BSB'], dby: ['Darby Bible, 1890', 'DBY'], dra: ['Douay-Rheims Bible', 'DRA'], jps: ['Jewish Publication Society Tanakh, 1917', 'JPS'], wbs: ['Webster Bible, 1833', 'WBS'], web: ['World English Bible', 'WEB'], grk: ['Ancient Greek, other books', 'GRK'], vam: ['Greek Bible, Vamvas 1850', 'VAM'], byz: ['Greek NT, Byzantine', 'BYZ'], n04: ['Greek NT, Nestle 1904', 'N1904'], ant: ['Greek NT, Patriarchal 1904', 'PATR'], lxx: ['Greek Septuagint (Swete)', 'LXX'], mgr: ['Modern Greek, by Condor', 'Condor'] };
const GREEK = ['lxx', 'ant', 'byz', 'n04', 'grk', 'vam', 'mgr'], MODERN = ['vam', 'mgr'];
// Each Greek version covers only some books, so a Greek reader gets the other books in Greek too, where there is one
const verOf = b => b.vers?.[prefs.ver] ? prefs.ver : GREEK.includes(prefs.ver) ? (MODERN.includes(prefs.ver) ? [...MODERN, ...GREEK] : GREEK).find(k => b.vers?.[k]) || 'web' : 'web';
const size = b => verOf(b) === 'web' ? [b.n, b.first || '1'] : b.vers[verOf(b)];
const verName = b => verOf(b) === 'web' ? b.tr : VERS[verOf(b)][0];
const plain = t => t.replace(/‖[^‖]*‖/g, ' ').replace(/[¶{}‹›]/g, '').replace(/\s+/g, ' ').trim();
// The Greek of a few books is divided in another way, and has its own chapter names
const labs = b => verOf(b) === 'grk' && b.glabels || b.labels;
const chLabel = (b, i) => labs(b)?.[i] ?? null;
const refOf = (b, c, i) => c === '0' ? b.name + ' Prologue' : b.labels ? (b.id === 'T12' ? 'Testament of ' + labs(b)[i] : b.name + ' ' + labs(b)[i]) : (b.id === 'PS2' ? 'Psalm 151' : (b.id === 'PSA' ? 'Psalm' : b.name) + (size(b)[0] > 1 || b.id === 'LJE' ? ' ' + c : ''));
const verseRef = (b, c, i, v) => { const r = refOf(b, c, i); return r + (/\d$/.test(r) && (size(b)[0] > 1 || b.labels || b.id === 'LJE' || b.id === 'PS2') ? ':' : ' ') + v; };

function load(id) {
  if (own[id]) return Promise.resolve(own[id]);
  // The three Greek New Testaments share one file per book; some versions have several books to a file
  const v = verOf(byId[id]), three = ['ant', 'byz', 'n04'].includes(v), low = id.toLowerCase(), pk = byId[id].vers?.[v]?.[2], k = (v === 'web' ? 'text' : three ? 'gnt' : v) + '/' + (pk ?? low) + '.json';
  const p = cache[k] ||= fetch(k + '?v=4624f7ce').then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).catch(e => { delete cache[k]; throw e; });
  return three ? p.then(x => x[v]) : pk !== undefined ? p.then(x => x[low]) : p;
}

// Books people add live in IndexedDB, since they can be large
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('lampstand', 1); r.onupgradeneeded = () => r.result.createObjectStore('books', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function idbDo(mode, fn) { const d = await idb(); return new Promise((ok, no) => { const t = d.transaction('books', mode), r = fn(t.objectStore('books')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); }
function register(o) {
  own[o.id] = o.chapters;
  const b = { id: o.id, name: o.name, sec: 'my', n: o.chapters.length, size: Math.round(o.chapters.reduce((s, c) => s + c.v.reduce((x, v) => x + v[1].length, 0), 0) / 1000), about: 'Added by you.', tr: '', nv: 1 };
  if (o.chapters.some(c => c.l)) b.labels = o.chapters.map(c => c.l || c.c);
  books.push(b); byId[b.id] = b;
}
function parseOwn(text) {
  const chs = []; let cur = null, buf = [];
  const flush = () => { const t = buf.join(' ').replace(/[‖¶{}]/g, '').replace(/\s+/g, ' ').trim(); buf = []; if (!t) return; if (!cur) chs.push(cur = { c: String(chs.length + 1), v: [] }); cur.v.push([String(cur.v.length + 1), '¶' + t]); };
  const lines = text.replace(/\r\n?/g, '\n').split('\n'), blank = lines.filter(l => !l.trim()).length > 1;
  for (const l of lines) {
    const s = l.trim();
    if (/^(#{1,3}\s+\S|chapter\b)/i.test(s) && s.length < 90) { flush(); chs.push(cur = { c: String(chs.length + 1), t: s.replace(/^#+\s*/, ''), v: [] }); }
    else if (!s) flush(); else { buf.push(s); if (!blank) flush(); }
  }
  flush(); return chs.filter(c => c.v.length).map((c, i) => ({ ...c, c: String(i + 1) }));
}

// ---------------------------------------------------------------- saved state
const prefs = Object.assign({ size: 19, lead: 1.65, face: '', nums: true, red: true, rate: 1, voice: 'auto', auto: true, ver: 'web', kind: 'bible' }, store.get('prefs', {}));
const marks = store.get('marks', {});           // "JHN-3-16": {c:colour, n:note, x:text, r:reference, t:time} or {del:1, t}
let last = store.get('last', { id: 'JHN', c: '1' });
let db = null, uid = null, saveFails = false;
const live = () => Object.entries(marks).filter(([, m]) => !m.del);
function persist() { saveFails = !store.set('marks', marks); showSync(); }
const queue = {};
function push(k) { // one write at a time per verse
  if (!db) return;
  const run = async () => { const m = marks[k]; try { await db.doc('data/users/' + uid + '/' + k).set({ ...m }); } catch { syncBad = true; showSync(); } };
  queue[k] = (queue[k] || Promise.resolve()).then(run);
}
let syncBad = false;
function setMark(k, m) { marks[k] = { ...m, t: Date.now() }; persist(); push(k); }
function showSync() {
  $('sync').textContent = saveFails && !db ? 'This browser is not letting the app save. Copy your notes before you close the page.' : syncBad ? 'Some notes could not reach your account. They are saved in this browser.' : db ? 'Saved to your account, so they follow you to other devices.' : KEPT ? 'Saved on this device.' : 'Your notes and highlights last only until you close this page.';
}
async function startSync() {
  const use = n => window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
  const [d, u] = await Promise.all([use('db'), use('user')]);
  if (!d || !u) return;
  try { uid = await u.id(); } catch { return; }
  if (!uid) return;
  let first = true;
  try {
    d.collection('data/users/' + uid).onSnapshot(s => {
      let ch = false; const seen = new Set();
      for (const x of s.docs) { const m = x.data(), k = x.id; seen.add(k); if (m && (!marks[k] || (m.t || 0) > (marks[k].t || 0))) { marks[k] = { ...m }; ch = true; } else if (m && first && !s.metadata?.fromCache && (marks[k].t || 0) > (m.t || 0)) seen.delete(k); }
      if (!s.metadata?.fromCache && first) { first = false; db = d; for (const k in marks) if (!seen.has(k)) push(k); }
      if (ch) { persist(); paint(); if (!$('notes').hidden) drawNotes(); }
      showSync();
    }, () => { syncBad = true; showSync(); });
  } catch { }
}

// ---------------------------------------------------------------- toast and dialogs
let toastT;
function toast(msg, undo) {
  const t = $('toast'), b = t.querySelector('button'); t.firstElementChild.textContent = msg; b.hidden = !undo; b.onclick = () => { t.hidden = true; undo(); };
  t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, undo ? 8000 : 3500);
}
async function copy(t) { try { await navigator.clipboard.writeText(t); toast('Copied'); } catch { toast('Copying was blocked by the browser'); } }
for (const b of document.querySelectorAll('[data-x]')) b.onclick = () => b.closest('dialog').close();
for (const d of document.querySelectorAll('dialog')) d.addEventListener('click', e => { if (e.target === d) d.close(); });

// ---------------------------------------------------------------- library
function drawShelves() {
  const f = $('find').value.trim().toLowerCase(), box = $('shelves'); box.replaceChildren(); let any = 0;
  for (const [s, [name, about, cols]] of Object.entries(SECS)) {
    if (!f && !KINDS[prefs.kind][1].includes(s)) continue;
    const list = books.filter(b => b.sec === s && (!f || b.name.toLowerCase().includes(f))); if (s !== 'ot' && s !== 'nt') list.sort(byName);
    if (!list.length && (f || s !== 'my')) continue;
    any += list.length;
    const sec = el('section', 'shelf'), row = el('div', 'row');
    sec.append(el('h2', '', name), el('p', '', about), row);
    list.forEach((b, i) => {
      const btn = el('button', 'sp'), sp = el('span', '', b.name);
      btn.style.setProperty('--c', cols[i % cols.length]);
      btn.append(sp); btn.onclick = () => openBook(b); row.append(btn);
    });
    if (s === 'my' && !f) { const a = el('button', '', 'Add a book'); a.id = 'addBook'; a.onclick = () => $('dAdd').showModal(); row.append(a); }
    box.append(sec);
  }
  if (!any && f) { const r = parseRef(f), p = el('p', '', r ? '' : 'No book has that name. To look inside the books, use Search.'); p.id = 'none'; if (r) { const b = el('button', 'btn', 'Open ' + r.label); b.onclick = () => go(r.id, r.c, r.v); p.append(b); } box.append(p); }
}
// The three kinds of book, and the pull-down list for the one chosen
function closeMenu(focus) { if ($('menu').hidden) return; $('menu').hidden = true; $('mBtn').setAttribute('aria-expanded', 'false'); if (focus) $('mBtn').focus(); }
function drawMenu() {
  for (const b of $('kinds').children) b.setAttribute('aria-pressed', String(b.dataset.k === prefs.kind));
  const l = inKind(prefs.kind), m = $('menu'); m.replaceChildren(); let sec = null;
  $('mTxt').textContent = prefs.kind === 'bible' ? 'Choose a book of the Bible' : prefs.kind === 'apo' ? 'Choose an apocryphal book' : 'Choose another book';
  for (const b of l) {
    if (prefs.kind === 'bible' && b.sec !== sec) { if (sec) { const h = el('hr'); m.append(h); } m.append(el('p', '', SECS[b.sec][0])); sec = b.sec; }
    const o = el('button', '', b.name); o.type = 'button'; o.setAttribute('role', 'menuitem'); o.onclick = () => { closeMenu(); openBook(b); }; m.append(o);
  }
}
for (const k in KINDS) { const b = el('button', '', KINDS[k][0]); b.dataset.k = k; b.onclick = () => { prefs.kind = k; savePrefs(); $('find').value = ''; closeMenu(); drawMenu(); drawShelves(); }; $('kinds').append(b); }
$('mBtn').onclick = () => { const open = $('menu').hidden; $('menu').hidden = !open; $('mBtn').setAttribute('aria-expanded', String(open)); if (open) { $('menu').scrollTop = 0; $('menu').querySelector('button')?.focus({ preventScroll: true }); } };
$('menu').onkeydown = e => {
  const l = [...$('menu').querySelectorAll('button')], i = l.indexOf(document.activeElement);
  // Up and down go to the nearest book in the row above or below, left and right to the neighbour
  const near = d => { const r = l[i] && l[i].getBoundingClientRect(); if (!r) return 0; const c = l.map((x, n) => [x.getBoundingClientRect(), n]).filter(([q]) => d > 0 ? q.top > r.top + 4 : q.top < r.top - 4); if (!c.length) return i; const t = (d > 0 ? Math.min : Math.max)(...c.map(([q]) => q.top)); return c.filter(([q]) => Math.abs(q.top - t) < 4).sort((x, y) => Math.abs(x[0].left - r.left) - Math.abs(y[0].left - r.left))[0][1]; };
  let j = { ArrowDown: () => near(1), ArrowUp: () => near(-1), ArrowRight: () => i + 1, ArrowLeft: () => i - 1, Home: () => 0, End: () => l.length - 1 }[e.key]?.();
  if (j === undefined && /^[a-z0-9]$/i.test(e.key)) { const hit = x => (prefs.kind === 'bible' && !/\d/.test(e.key) ? x.textContent.replace(/^\d\s/, '') : /\d/.test(e.key) ? x.textContent : abc(x.textContent)).toLowerCase().startsWith(e.key.toLowerCase()); j = l.findIndex((x, n) => n > i && hit(x)); if (j < 0) j = l.findIndex(hit); if (j < 0) return; }
  if (j !== undefined) { e.preventDefault(); l[Math.min(l.length - 1, Math.max(0, j))].focus(); }
};
document.addEventListener('pointerdown', e => { if (!e.target.closest('#pickBook')) closeMenu(); });
document.addEventListener('focusin', e => { if (!e.target.closest('#pickBook')) closeMenu(); });

function openBook(b, cur) {
  const tr = verName(b); if (size(b)[0] === 1 && !cur) return go(b.id, size(b)[1]);
  $('bT').textContent = b.name; $('bA').textContent = b.about; $('bA').hidden = !b.about; $('bS').textContent = tr ? 'Version: ' + tr : ''; $('bS').hidden = !tr;
  const g = $('bG'); g.className = b.labels && labs(b).some(l => l.length > 6) ? 'grid w' : 'grid'; g.replaceChildren();
  const add = cs => cs.forEach((c, i) => { const x = el('button', '', chLabel(b, i) || (c.c === '0' ? 'Prologue' : c.c)); if (cur === c.c) x.setAttribute('aria-current', 'true'); x.onclick = () => { $('dBook').close(); go(b.id, c.c); }; g.append(x); });
  if (own[b.id]) add(own[b.id]); else { g.append(el('p', 'soft', 'Loading…')); load(b.id).then(cs => { g.replaceChildren(); add(cs); g.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }); }, () => g.replaceChildren(el('p', '', 'This book did not load. Check your connection and try again.'))); }
  $('bRem').hidden = b.sec !== 'my'; $('bRem').onclick = () => removeOwn(b);
  $('dBook').showModal();
}
async function removeOwn(b) {
  const keep = { id: b.id, name: b.name, chapters: own[b.id] };
  try { await idbDo('readwrite', s => s.delete(b.id)); } catch { }
  delete own[b.id]; delete byId[b.id]; books = books.filter(x => x !== b); $('dBook').close(); if (last.id === b.id) last = { id: 'JHN', c: '1' }; location.hash = 'library'; showLib(); drawScopes();
  toast('Removed ' + b.name, async () => { register(keep); drawMenu(); drawShelves(); drawScopes(); try { await idbDo('readwrite', s => s.put(keep)); } catch { toast('It is back for now, but could not be saved'); } });
}
const ALIAS = { thomas: 'GTH', mary: 'GMY', judas: 'GJU', truth: 'GTR', mt: 'MAT', mk: 'MRK', lk: 'LUK', jn: 'JHN', ps: 'PSA', psalm: 'PSA', gn: 'GEN', ex: 'EXO', lv: 'LEV', nm: 'NUM', dt: 'DEU', jas: 'JAS', phil: 'PHP', phlm: 'PHM', ecclesiasticus: 'SIR', enoch: '1EN', 'book of enoch': '1EN', 'song of songs': 'SNG', apocalypse: 'REV', hermas: 'HER', barnabas: 'EBA', diognetus: 'DIO', imitation: 'IMI', augustine: 'CON', wisdom: 'WIS', acts: 'ACT', isa: 'ISA', jude: 'JUD', job: 'JOB' };
function parseRef(s) {
  const m = s.trim().toLowerCase().match(/^((?:[1-4]\s*)?[a-z][a-z\s]*?)\.?\s*(\d+(?:\.\d+)?)?(?:\s*[:,]\s*(\d+))?$/); if (!m) return null;
  const n = m[1].replace(/^(\d)\s*/, '$1 ').trim();
  const b = byId[ALIAS[n]] || books.find(b => b.name.toLowerCase() === n) || (n.replace(/\W/g, '').length > 1 && books.find(b => b.name.toLowerCase().startsWith(n)));
  if (!b) return null;
  let c = m[2], v = m[3]; const [n1, f1] = size(b);
  if (!c) c = f1;
  else if (b.labels) { const i = labs(b).findIndex(l => l === c); if (i >= 0) c = String(i + 1); else if (+c > n1) return null; }
  else if (n1 === 1 && c !== f1) { if (v) return null; v = c; c = f1; }
  else if (n1 > 1 && +c > n1 + (b.id === 'ESG' ? 9 : 0)) return null;
  return { id: b.id, c, v, label: v ? verseRef(b, c, c - 1, v) : refOf(b, c, c - 1) };
}
$('find').oninput = drawShelves;
$('find').onkeydown = e => { if (e.key !== 'Enter') return; const r = parseRef(e.target.value); if (r) { e.target.value = ''; go(r.id, r.c, r.v); } };

// ---------------------------------------------------------------- reader
let now = null; // {b, chs, i, ch}
const sel = new Set();
// The Septuagint, the Douay-Rheims and the ancient Greek of the other books number many verses differently, so their marks are kept apart; the other versions share theirs
const APART = { lxx: 'LXX_', dra: 'DRA_', grk: 'GRK_' };
const key = v => (APART[now.ver] || '') + now.b.id + '-' + now.ch.c + '-' + v;
const go = (id, c, v) => { const h = [id.toLowerCase(), c, v].filter(Boolean).join('-'); if (location.hash === '#' + h) route(); else location.hash = h; };
let turn = 0;
async function read(id, c, v) {
  const b = byId[id], my = ++turn; let chs;
  if (!now || now.b !== b) $('refT').textContent = 'Opening ' + b.name + '…';
  try { chs = await load(id); } catch { if (my === turn) { show('reader'); now = null; $('rh').textContent = b.name; $('rt').textContent = ''; $('text').replaceChildren(el('p', '', 'This book did not load. Check your connection, then open it again from the library.')); } return; }
  if (my !== turn) return;
  let i = chs.findIndex(x => x.c === c); if (i < 0) { i = chs.findLastIndex(x => +x.c <= +c); if (i < 0) i = 0; }
  now = { b, chs, i, ch: chs[i], ver: verOf(b) }; drawVer(); closeSheet(); render(); show('reader');
  last = { id, c: chs[i].c }; store.set('last', last);
  if (v) { const t = spans(v)[0]; if (t) { t.scrollIntoView({ block: 'center' }); spans(v).forEach(s => s.animate?.([{ backgroundColor: 'var(--gold)' }, {}], 1800)); } } else scrollTo(0, 0);
}
function render() {
  const { b, ch, chs, i } = now, box = $('text'); box.replaceChildren();
  const r = refOf(b, ch.c, i); $('refT').textContent = r + (now.ver === 'web' ? '' : ' · ' + VERS[now.ver][1]); $('rh').textContent = r; box.lang = MODERN.includes(now.ver) ? 'el' : GREEK.includes(now.ver) ? 'grc' : 'en'; $('rt').textContent = ch.t || ''; $('rt').hidden = !ch.t; document.title = r + ' · Lampstand';
  let block = null; const fresh = (cls, tag = 'p') => { block = el(tag, cls); box.append(block); return block; };
  for (const [id, text] of ch.v) {
    if (!id) { fresh('', 'h3').textContent = text; block = null; continue; }
    if (b.sec === 'en' && !b.nv) block = null;
    let firstSeg = true, red = false, it = false;
    for (const tok of text.split(/(\n\n?\t?|¶|‖[^‖]*‖)/)) {
      if (!tok) continue;
      if (tok === '¶') { fresh(''); continue; }
      if (tok[0] === '\n') { fresh((tok.includes('\t') ? 'l2' : 'l') + (tok.startsWith('\n\n') ? ' gap' : ''), 'div'); continue; }
      if (tok[0] === '‖') { fresh('', 'h3').textContent = tok.slice(1, -1); block = null; continue; }
      if (!block) fresh('');
      const s = el('span', 'v'); s.dataset.v = id;
      if (firstSeg) { s.tabIndex = 0; if (!b.nv || now.ver === 'grk') s.append(el('sup', '', id.replace(/b+$/, ''))); firstSeg = false; }
      for (const p of tok.split(/([{}‹›])/)) { if (p === '{') red = true; else if (p === '}') red = false; else if (p === '‹') it = true; else if (p === '›') it = false; else if (p) s.append(red || it ? el(it ? 'i' : 'span', red ? 'r' : '', p) : p); }
      block.append(s, ' ');
    }
  }
  const nb = (x, j, w) => { x.style.visibility = chs[j] ? '' : 'hidden'; x.textContent = chs[j] ? w[0] + refOf(b, chs[j].c, j) + w[1] : ''; x.onclick = () => go(b.id, chs[j].c); };
  nb($('prev'), i - 1, ['← ', '']); nb($('next'), i + 1, ['', ' →']);
  paint(); markSay();
}
const spans = v => [...$('text').querySelectorAll('.v')].filter(s => s.dataset.v === v);
const COL = { gold: 'Yellow', rose: 'Pink', sky: 'Blue', sage: 'Green', lilac: 'Purple' };
function paint() {
  if (!now) return;
  $('text').querySelectorAll('.nt').forEach(x => x.remove()); const lastSpan = {};
  for (const s of $('text').querySelectorAll('.v')) {
    const m = marks[key(s.dataset.v)]; s.classList.remove(...Object.keys(COL)); if (m && !m.del && COL[m.c]) s.classList.add(m.c);
    s.classList.toggle('sel', sel.has(s.dataset.v)); if (m && !m.del && m.n) lastSpan[s.dataset.v] = s;
  }
  for (const v in lastSpan) { const b = el('button', 'nt'); b.setAttribute('aria-label', 'Open note on ' + v); b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 4h14v11l-5 5H5zM14 20v-5h5"/></svg>'; b.onclick = e => { e.stopPropagation(); sel.clear(); sel.add(v); sheet(true); }; lastSpan[v].after(b); }
}
function toggle(v) { sel.has(v) ? sel.delete(v) : sel.add(v); sel.size ? sheet() : closeSheet(); }
$('text').onclick = e => { if (!getSelection().isCollapsed) return; const s = e.target.closest('.v'); if (s) toggle(s.dataset.v); };
$('text').onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('v')) { e.preventDefault(); toggle(e.target.dataset.v); } };
const picked = () => now.ch.v.filter(([id]) => id && sel.has(id));
function rangeRef() {
  const ids = now.ch.v.map(v => v[0]).filter(Boolean), out = []; let s = null, p = -2;
  ids.forEach((id, i) => { if (!sel.has(id)) return; if (i !== p + 1) out.push([id, id]); else out[out.length - 1][1] = id; p = i; });
  return verseRef(now.b, now.ch.c, now.i, out.map(([a, z]) => a === z ? a : a + '–' + z).join(', '));
}
let draft = null;
function sheet(openNote) {
  $('player').hidden = true; $('sheet').hidden = false; $('selR').textContent = rangeRef(); const ms = picked().map(([v]) => marks[key(v)]).filter(m => m && !m.del);
  for (const b of $('sws').children) b.setAttribute('aria-pressed', String(ms.length > 0 && ms.every(m => m.c === b.dataset.c)));
  $('bClear').hidden = !ms.some(m => m.c);
  const n = noteKey(), m = n && marks[n]; if (openNote !== undefined) $('nbox').hidden = !openNote;
  if (openNote) { $('note').value = draft && draft.k === n ? draft.t : (m && !m.del && m.n) || ''; $('note').focus(); }
  $('nDel').hidden = !(m && !m.del && m.n); paint();
}
// A note belongs to the first selected verse that already has one, or else to the first selected
const noteKey = () => { const p = picked().map(v => v[0]); if (!p.length) return null; return key(p.find(v => { const m = marks[key(v)]; return m && !m.del && m.n; }) || p[0]); };
function closeSheet() { sel.clear(); $('sheet').hidden = true; $('nbox').hidden = true; $('player').hidden = !au.on; paint(); }
const base = v => ({ ...(marks[key(v[0])]?.del ? {} : marks[key(v[0])]), x: plain(v[1]).slice(0, 260), r: verseRef(now.b, now.ch.c, now.i, v[0].replace(/b+$/, '')) + (now.ver === 'web' ? '' : ' ' + VERS[now.ver][1]), w: now.ver });
function colour(c) { for (const v of picked()) { const m = base(v); if (c) m.c = c; else delete m.c; setMark(key(v[0]), m.c || m.n ? m : { del: 1 }); } sheet(); }
for (const c in COL) { const b = el('button', 'sw ' + c); b.dataset.c = c; b.setAttribute('aria-label', 'Highlight ' + COL[c].toLowerCase()); b.onclick = () => { const on = b.getAttribute('aria-pressed') === 'true'; colour(on ? null : c); }; $('sws').append(b); }
$('bClear').onclick = () => colour(null); $('bX').onclick = closeSheet; $('bNote').onclick = () => sheet($('nbox').hidden);
$('note').oninput = e => { draft = { k: noteKey(), t: e.target.value }; };
$('nOk').onclick = () => { const k = noteKey(), v = picked().find(v => key(v[0]) === k), n = $('note').value.trim(), m = base(v); if (n) m.n = n; else delete m.n; setMark(k, m.c || m.n ? m : { del: 1 }); draft = null; closeSheet(); toast(!n ? 'Note removed' : KEPT ? 'Note saved' : 'Note kept until you close the page. To save it, see Notes.'); };
$('nDel').onclick = () => { const k = noteKey(), old = marks[k], m = { ...old }; delete m.n; setMark(k, m.c ? m : { del: 1 }); draft = null; closeSheet(); toast('Note deleted', () => { setMark(k, old); paint(); }); };
$('bCopy').onclick = () => copy(picked().map(v => plain(v[1])).join(' ') + '\n' + rangeRef() + (verName(now.b) ? ' (' + verName(now.b) + ')' : ''));
$('bHear').onclick = () => { const v = picked()[0][0]; closeSheet(); listen(v); };

// ---------------------------------------------------------------- listening
const au = { on: false, paused: false, id: null, c: null, i: 0, tok: 0 };
let tts = null, muted = false; const synth = window.speechSynthesis; let keepU;
const useClaude = () => tts && prefs.voice !== 'device' && !prefs.voice.startsWith('d:');
function msg(t) { $('pmsg').textContent = t || ''; $('pmsg').hidden = !t; }
const items = () => au.ch.v.filter(v => v[0] && plain(v[1]));
const aloud = v => plain(v[1]).replace(/\[\d+\]\s*/g, '');
function markSay(scroll) {
  const here = au.on && now && now.b.id === au.id && now.ch.c === au.c, v = au.on ? items()[au.i]?.[0] : null; let f;
  for (const s of $('text').querySelectorAll('.v')) { const y = here && s.dataset.v === v; s.classList.toggle('say', !!y); if (y && !f) f = s; }
  if (scroll && f) { const r = f.getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight - 160) f.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  if (au.on) $('pr').textContent = verseRef(au.b, au.c, au.ci, (v || '').replace(/b+$/, ''));
  $('pI').setAttribute('d', au.paused ? 'M7 5l12 7-12 7z' : 'M8 5v14M16 5v14'); $('pP').setAttribute('aria-label', au.paused ? 'Play' : 'Pause');
}
function chunks(t, n) { const out = []; let s = ''; for (const w of t.split(/(?<=[.!?;:,])\s+|(?<=\S{40})\s+/)) { if (s && (s + ' ' + w).length > n) { out.push(s); s = w; } else s = s ? s + ' ' + w : w; } if (s) out.push(s); return out.flatMap(x => x.match(new RegExp('[\\s\\S]{1,1900}', 'g'))); }
function listen(v) {
  if (!now) return;
  Object.assign(au, { on: true, paused: false, id: now.b.id, b: now.b, lang: GREEK.includes(now.ver) ? 'el' : 'en', c: now.ch.c, ci: now.i, ch: now.ch, chs: now.chs });
  au.i = Math.max(0, items().findIndex(x => x[0] === v)); msg(''); $('player').hidden = false; play();
}
function silence() { au.tok++; try { synth?.cancel(); } catch { } if (tts?.active()) tts.stop().catch(() => { }); }
function play() {
  silence(); const tok = au.tok; au.paused = false; markSay(true);
  if (muted) return halt('Reading aloud is turned off for this page. You can turn it back on in the page’s Permissions menu.');
  if (useClaude()) return playClaude(tok);
  if (!synth || !window.SpeechSynthesisUtterance) return halt('This browser has no voice for reading aloud. Try the page in Chrome, Edge or Safari.');
  playDevice(tok);
}
function halt(m) { au.paused = true; markSay(); msg(m); }
function playDevice(tok) {
  const v = items()[au.i]; if (!v) return ended(tok);
  const cs = chunks(aloud(v), 220); let j = 0; markSay(true);
  const step = () => {
    if (tok !== au.tok) return; if (j >= cs.length) { au.i++; return playDevice(tok); }
    const u = keepU = new SpeechSynthesisUtterance(cs[j++]); u.lang = au.lang; u.rate = prefs.rate;
    const vo = prefs.voice.startsWith('d:') && synth.getVoices().find(x => x.voiceURI === prefs.voice.slice(2)); if (vo && au.lang === 'en') { u.voice = vo; u.lang = vo.lang; } else { const all = synth.getVoices(), mine = all.filter(x => x.localService && x.lang.toLowerCase().startsWith(au.lang)); if (mine.length) { u.voice = mine.find(x => x.default) || mine[0]; u.lang = u.voice.lang; } else if (all.length) return halt('Your device has no voice of its own for this language. You can add one in its settings.'); }
    u.onend = step; u.onerror = e => { if (tok === au.tok && !/cancel|interrupt/.test(e.error)) halt('The voice stopped. Press play to try again.'); };
    synth.speak(u);
  };
  step();
}
function playClaude(tok) {
  const list = items(), q = []; for (let i = au.i; i < list.length; i++) for (const t of chunks(aloud(list[i]), 1500)) q.push({ text: t, id: tok + ':' + i });
  let at = 0; au.feed = null;
  const send = how => {
    const part = q.slice(at, at + 40); if (!part.length) return; at += part.length; const end = at >= q.length;
    au.feed = end ? null : { when: +part[Math.max(0, part.length - 8)].id.split(':')[1], go: () => send('add') };
    tts[how](part, { rate: prefs.rate, language: au.lang }).then(() => { if (end && tok === au.tok) { au.i = list.length; ended(tok); } }, e => {
      if (tok !== au.tok) return; au.tok++;
      if (e.code === 'not_granted') { muted = true; return play(); }
      halt(e.code === 'rate_limited' ? 'That is all the Claude voice can read for now. Try later, or choose a device voice in reading settings.' : e.code === 'busy' ? 'The microphone is in use. Press play when it is free.' : e.code === 'stopped' ? '' : 'The Claude voice is not available right now. Try again, or choose a device voice in reading settings.');
    });
  };
  send('speak');
}
async function ended(tok) {
  if (tok !== au.tok) return; const n = au.chs[au.ci + 1];
  if (!prefs.auto || !n) return stop();
  const follow = now && now.b.id === au.id && now.ch.c === au.c && !$('reader').hidden;
  Object.assign(au, { ci: au.ci + 1, ch: n, c: n.c, i: 0 }); if (follow) go(au.id, n.c); play();
}
function stop() { silence(); au.on = false; au.paused = false; $('player').hidden = true; markSay(); }
$('goPlay').onclick = () => { if (au.on) { closeSheet(); return $('player').hidden = false; } if ($('reader').hidden || !now) { pendingListen = true; go(last.id, last.c); return; } listen(sel.size ? picked()[0][0] : null); };
let pendingListen = false;
$('pP').onclick = () => { if (au.paused) { msg(''); if (useClaude() && tts.active()) { au.paused = false; tts.resume().catch(play); markSay(); } else play(); } else { au.paused = true; if (useClaude()) tts.pause().catch(() => { }); else { au.tok++; synth?.cancel(); } markSay(); } };
const jump = d => { au.i = Math.min(items().length - 1, Math.max(0, au.i + d)); msg(''); play(); };
$('pB').onclick = () => jump(-1); $('pF').onclick = () => jump(1); $('pS').onclick = stop;
$('rate').onchange = e => { prefs.rate = +e.target.value; savePrefs(); if (useClaude()) tts.setRate?.(prefs.rate); else if (au.on && !au.paused) play(); };
addEventListener('pagehide', () => synth?.cancel());
function drawVoices() {
  const s = $('voice'); s.replaceChildren(); const add = (v, t) => { const o = el('option', '', t); o.value = v; s.append(o); };
  if (tts) add('auto', 'Claude voice'); add(tts ? 'device' : 'auto', 'Device voice');
  for (const v of synth?.getVoices() || []) if (v.localService && /^en/i.test(v.lang)) add('d:' + v.voiceURI, v.name + ' (' + v.lang + ')');
  s.value = prefs.voice; if (!s.value) s.selectedIndex = 0;
}
if (synth) synth.onvoiceschanged = drawVoices;

// ---------------------------------------------------------------- versions
// The Septuagint, followed by the Douay-Rheims, joins and splits some psalms; the Septuagint also orders the second half of Jeremiah differently
const psTo = n => n < 10 ? n : n < 114 ? n - 1 : n < 116 ? 113 : n === 116 ? 114 : n < 147 ? n - 1 : n === 147 ? 146 : n;
const psFrom = n => n < 10 ? n : n < 113 ? n + 1 : n === 113 ? 114 : n < 116 ? 116 : n < 146 ? n + 1 : n < 148 ? 147 : n;
const jeTo = n => ({ 46: 26, 47: 29, 48: 31, 49: 30, 50: 27, 51: 28 })[n] ?? (n > 25 && n < 46 ? n + 7 : n);
const jeFrom = n => ({ 26: 46, 27: 50, 28: 51, 29: 47, 30: 49, 31: 48, 32: 25 })[n] ?? (n > 32 && n < 52 ? n - 7 : n);
function setVer(v, quiet) {
  if (v === prefs.ver) return; const from = now?.ver; for (const x of [prefs.ver, v]) prefs[GREEK.includes(x) ? 'gr' : 'en'] = x; prefs.ver = v; savePrefs(); if (au.on) stop(); drawVer(); if (quiet) return;
  if ($('reader').hidden) { if (!$('library').hidden) showLib(); return; }
  if (!now) return; const to = verOf(now.b); let c = +now.ch.c; if (to === from) return drawVer();
  if (now.b.id === 'PSA') { if (APART[from]) c = psFrom(c); if (APART[to]) c = psTo(c); } else if (now.b.id === 'JER') { if (from === 'lxx') c = jeFrom(c); if (to === 'lxx') c = jeTo(c); }
  // Where the Greek divides a book into other chapters, start at its beginning
  if ((to === 'grk' || from === 'grk') && now.b.vers.grk[0] !== now.b.n) c = size(now.b)[1];
  sel.clear(); go(now.b.id, String(c));
}
function drawVer() {
  const fill = (s, ks, b) => { const os = ks.map(k => { const o = el('option', '', k === 'web' && b && !['ot', 'dc', 'ox', 'nt'].includes(b.sec) ? 'English' + (b.tr ? ' (' + b.tr.split(',')[0] + ')' : '') : VERS[k][0]); o.value = k; return o; }), grp = (t, l) => { const g = el('optgroup'); g.label = t; g.append(...l); return g; }, gr = os.filter(o => GREEK.includes(o.value)), en = os.filter(o => !GREEK.includes(o.value)); s.replaceChildren(...(gr.length ? [grp('English', en), grp('Greek', gr)] : en)); s.value = b ? verOf(b) : prefs.ver; };
  fill($('verLib'), Object.keys(VERS)); if (!now) return;
  const b = now.b, ks = Object.keys(VERS).filter(k => k === 'web' || b.vers?.[k]); fill($('verRead'), ks, b); $('verL').hidden = ks.length < 2; $('lang').hidden = !GREEK.some(k => b.vers?.[k]); $('lang').textContent = GREEK.includes(verOf(b)) ? 'Read in English' : 'Ελληνικά'; $('lang').lang = GREEK.includes(verOf(b)) ? 'en' : 'el';
  const is = verOf(b), ai = is === 'mgr', gr = GREEK.includes(prefs.ver) && is !== prefs.ver && (prefs.ver !== 'mgr' || is === 'web');
  const miss = prefs.ver !== 'web' && (prefs.ver !== 'mgr' || is === 'web') && !b.vers?.[prefs.ver] && ['ot', 'dc', 'ox', 'nt'].includes(b.sec);
  const inDra = prefs.ver === 'dra' && { ESG: 'Esther', LJE: 'Baruch 6', S3Y: 'Daniel 3', SUS: 'Daniel 13', BEL: 'Daniel 14' }[b.id];
  $('verNo').hidden = !miss && !ai && !gr; $('verNo').textContent = ai ? 'Νεοελληνικό κείμενο από τα αγγλικά, από τον Condor με τη βοήθεια τεχνητής νοημοσύνης. Δεν έχει ελεγχθεί ακόμα από άνθρωπο. Μπορεί να υπάρχουν λάθη. · Modern Greek from the English, by Condor with the help of AI. Not yet checked by a person. There might be errors.' : gr ? (is === 'web' ? 'This book is not in Greek here yet, so this is the English.' : 'The Greek version you chose does not include this book, so this is another one: ' + VERS[is][0] + '.') : !miss ? '' : inDra ? 'In the Douay-Rheims, this is part of ' + inDra + '. This is the World English Bible.' : 'The ' + VERS[prefs.ver][0] + ' does not include this book, so this is the ' + VERS[verOf(b)][0] + '.';
}
$('verLib').onchange = $('verRead').onchange = e => setVer(e.target.value);
// One tap between Greek and English; each side remembers the version last chosen
$('lang').onclick = () => setVer(GREEK.includes(now.ver) ? prefs.en || 'web' : prefs.gr || 'mgr');

// ---------------------------------------------------------------- Strong's numbers
let strongs = null, sIdx = {};
const loadStrongs = () => strongs ||= fetch('strongs.json?v=4624f7ce').then(r => { if (!r.ok) throw 0; return r.json(); }).then(a => { a.forEach((e, i) => sIdx[e[0]] = i); return a; }).catch(e => { strongs = null; throw e; });
const bare = s => norm(s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')).replace(/[ʼʻ'\u0591-\u05c7]/g, '').replace(/iy/g, 'i').replace(/uw/g, 'u');
const linked = (tag, text) => { const p = el(tag); for (const t of text.split(/\b([HG]0*\d+)\b/)) { const m = t.match(/^([HG])0*(\d+)$/); if (m && sIdx[m[1] + m[2]] !== undefined) { const b = el('button', 'lk', m[1] + m[2]); b.type = 'button'; b.onclick = () => location.hash = 'strongs-' + (m[1] + m[2]).toLowerCase(); p.append(b); } else p.append(t); } return p; };
function entry(e, all) {
  const [n, lemma, tl, pron, der, def, kjv] = e, a = el('article', 'se'), w = el('p', 'lem', lemma), heb = n[0] === 'H'; w.lang = heb ? 'he' : 'grc'; w.dir = heb ? 'rtl' : 'ltr';
  const d = el('dl'), row = (t, x) => { if (x) { const dd = linked('dd', x); d.append(el('dt', '', t), dd); } };
  a.append(el('h2', '', n + ' · ' + (heb ? (/^\(Aramaic\)/.test(der) ? 'Aramaic' : 'Hebrew') : 'Greek')), w, el('p', 'soft', tl + (pron ? ' (say: ' + pron + ')' : '')));
  row('Definition', def); row('Origin', der); row('In the King James', kjv.replace(/\[idiom\]/g, '(idiom)')); a.append(d);
  const nav = el('div', 'ctl'), i = sIdx[n]; for (const [j, t] of [[i - 1, '← '], [i + 1, '']]) { const o = all[j]; if (o && o[0][0] === n[0]) { const b = el('button', 'alt', t + o[0] + (t ? '' : ' →')); b.onclick = () => location.hash = 'strongs-' + o[0].toLowerCase(); nav.append(b); } } a.append(nav);
  return a;
}
let sRun = 0;
async function lookUp() {
  const my = ++sRun, q = $('sq').value.trim(), out = $('sOut'), st = $('sSt'); out.replaceChildren(); if (!q) { st.textContent = 'Hebrew and Aramaic words run from H1 to H8674, Greek words from G1 to G5624.'; return; }
  let all; st.textContent = 'Opening the dictionary…'; try { all = await loadStrongs(); } catch { if (my === sRun) st.textContent = 'The dictionary did not load. Check your connection and try again.'; return; } if (my !== sRun) return;
  const m = q.match(/^(?:strong'?s?\s*)?([hg])?\s*0*(\d+)$/i);
  if (m) {
    const ks = (m[1] ? [m[1].toUpperCase()] : ['H', 'G']).map(k => k + m[2]).filter(k => sIdx[k] !== undefined);
    st.textContent = !ks.length ? 'There is no entry with that number. Strong skipped a few Greek numbers, and the lists end at H8674 and G5624.' : m[1] ? '' : 'Hebrew and Greek are numbered separately. Add H or G to see just one.'; ks.forEach(k => out.append(entry(all[sIdx[k]], all))); return;
  }
  const w = bare(q); if (w.length < 2) { st.textContent = 'Type a number or at least two letters.'; return; }
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), re = new RegExp('(?<![\\p{L}])' + esc + '(?![\\p{L}])', 'u'), hits = [];
  for (const e of all) { const s = bare(e[1]) === w || bare(e[2]) === w ? 0 : re.test(norm(e[6])) ? 1 : re.test(norm(e[5])) ? 2 : -1; if (s >= 0) hits.push([s, e]); }
  hits.sort((a, b) => a[0] - b[0]); st.textContent = hits.length ? hits.length + (hits.length === 1 ? ' word' : ' words') + (hits.length > 80 ? ', showing the first 80' : '') : 'No word matches. Try a simpler English word, or a number such as G26.';
  for (const [, e] of hits.slice(0, 80)) { const b = el('button', 'hit'), l = el('span', '', e[1]); l.lang = e[0][0] === 'H' ? 'he' : 'grc'; b.append(el('strong', '', e[0]), l, ' ' + e[2] + ': ' + (e[5] || e[4])); b.onclick = () => location.hash = 'strongs-' + e[0].toLowerCase(); out.append(b); }
}
let sT; $('sq').oninput = () => { clearTimeout(sT); sT = setTimeout(lookUp, 250); }; $('stf').onsubmit = e => { e.preventDefault(); clearTimeout(sT); lookUp(); };
for (const b of document.querySelectorAll('.goStr')) b.onclick = () => location.hash = 'strongs';

// ---------------------------------------------------------------- search
let run = 0, found = [], shown = 0;
// One character in, one out, so that a match in the folded text sits at the same place in the original
const fold = {};
const norm = s => s.normalize('NFC').replace(/[^\x00-\x7f]/g, c => fold[c] ??= /[’‘]/.test(c) ? "'" : /[“”]/.test(c) ? '"' : (c.normalize('NFD')[0].toLowerCase()[0] || c).replace('ς', 'σ')).toLowerCase();
function drawScopes() {
  const s = $('scope'), v = s.value; s.replaceChildren(); const add = (v, t) => { const o = el('option', '', t); o.value = v; s.append(o); };
  add('', 'Every book'); if (now) add('b:' + now.b.id, 'Only ' + now.b.name);
  for (const k in SECS) if (books.some(b => b.sec === k)) add('s:' + k, SECS[k][0]);
  s.value = v; if (s.selectedIndex < 0) s.selectedIndex = 0;
}
async function search() {
  const my = ++run, q = norm($('q').value.trim()), sc = $('scope').value; found = []; shown = 0; $('hits').replaceChildren(); $('more').hidden = true; $('sp').hidden = true;
  const r = parseRef(q);
  if (r && /\d/.test(q.replace(/^\d/, ''))) { const b = el('button', 'btn', 'Open ' + r.label); b.onclick = () => go(r.id, r.c, r.v); $('hits').append(b); }
  if (q.length < 3) { $('ss').textContent = 'Type at least three letters.'; return; }
  const words = $('how').value === 'phrase' ? [q] : q.split(/\s+/), esc = w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const res = words.map(w => new RegExp('(?<![\\p{L}\\p{N}])' + esc(w), 'u')), all = new RegExp('(?<![\\p{L}\\p{N}])(' + words.map(esc).join('|') + ')', 'gu');
  const only = prefs.ver !== 'web';
  const list = Object.keys(SECS).flatMap(k => books.filter(b => b.sec === k)).filter(b => !sc || sc === 'b:' + b.id || sc === 's:' + b.sec);
  $('sp').hidden = false; $('sp').max = list.length; let bad = 0;
  let nextUp = 6; list.slice(0, nextUp).forEach(b => load(b.id).catch(() => { }));
  for (let i = 0; i < list.length; i++) {
    if (list[nextUp]) load(list[nextUp].id).catch(() => { }); nextUp++;
    const b = list[i]; let chs; try { chs = await load(b.id); } catch { bad++; continue; }
    if (my !== run) return;
    chs.forEach((c, ci) => c.v.forEach(v => { if (!v[0]) return; const t = v.p ||= plain(v[1]).normalize('NFC'), n = v.q ||= norm(t); if (res.every(r => r.test(n))) found.push({ b, c: c.c, ci, v: v[0], t, n, all }); }));
    $('sp').value = i + 1; $('ss').textContent = found.length.toLocaleString('en') + ' found so far, ' + (i + 1) + ' of ' + list.length + ' books';
    if (shown < 60 && found.length > shown) more(60 - shown);
    if (i % 8 === 7) await new Promise(r => setTimeout(r));
    if (my !== run) return;
  }
  $('sp').hidden = true; const nb = new Set(found.map(f => f.b.id)).size;
  $('ss').textContent = (found.length ? found.length.toLocaleString('en') + (found.length === 1 ? ' passage in ' : ' passages in ') + nb + (nb === 1 ? ' book.' : ' books.') : 'Nothing found. Try fewer words, or search every book.') + (only ? ' Books that are not in “' + VERS[prefs.ver][0] + '” were searched in another version.' : '') + (bad ? ' ' + bad + ' books did not load, so the results may be incomplete.' : '');
  $('more').hidden = shown >= found.length;
}
function more(n) {
  for (const f of found.slice(shown, shown + n)) {
    const b = el('button', 'hit'); b.append(el('strong', '', verseRef(f.b, f.c, f.ci, f.v.replace(/b+$/, ''))));
    const ms = [...f.n.matchAll(f.all)], st = f.t.length > 300 ? Math.max(0, (ms[0]?.index || 0) - 90) : 0, end = Math.min(f.t.length, st + 300); let p = st; if (st) b.append('…');
    for (const m of ms) { if (m.index < p || m.index + m[0].length > end) continue; b.append(f.t.slice(p, m.index), el('mark', '', f.t.slice(m.index, p = m.index + m[0].length))); }
    b.append(f.t.slice(p, end) + (end < f.t.length ? '…' : '')); b.onclick = () => go(f.b.id, f.c, f.v); $('hits').append(b);
  }
  shown = Math.min(found.length, shown + n); $('more').hidden = shown >= found.length;
}
let qT; $('q').oninput = () => { clearTimeout(qT); qT = setTimeout(search, 400); };
$('sf').onsubmit = e => { e.preventDefault(); clearTimeout(qT); search(); }; $('scope').onchange = $('how').onchange = search; $('more').onclick = () => more(60);

// ---------------------------------------------------------------- notes
function noteList() {
  const f = $('nq').value.trim().toLowerCase(), k = $('nk').value;
  return live().filter(([, m]) => (!k || (k === 'n' ? m.n : m.c === k)) && (!f || ((m.r || '') + ' ' + (m.x || '') + ' ' + (m.n || '')).toLowerCase().includes(f))).sort((a, b) => b[1].t - a[1].t);
}
function drawNotes() {
  const box = $('marks'), l = noteList(); box.replaceChildren(); showSync();
  if (!l.length) box.append(el('p', '', live().length ? 'Nothing matches this filter.' : 'Nothing here yet. While you read, tap a verse to highlight it or write a note.'));
  for (const [k, m] of l) {
    const d = el('article', 'mk'), h = el('button', 'hit'), q = el('q', COL[m.c] ? m.c : '', m.x || ''); h.append(el('strong', '', m.r || k), q); const [id0, c, v] = k.split('-'), ap = Object.keys(APART).find(x => id0.startsWith(APART[x])), id = ap ? id0.slice(4) : id0; const to = () => { if (ap) setVer(ap, 1); else if (APART[verOf(byId[id])]) setVer(m.w || 'web', 1); go(id, c, v); };
    if (GREEK.includes(m.w)) h.lang = MODERN.includes(m.w) ? 'el' : 'grc'; h.onclick = () => byId[id] ? to() : toast('That book is no longer on your shelf'); d.append(h);
    if (m.n) d.append(el('p', '', m.n));
    const r = el('div'), e = el('button', '', m.n ? 'Edit note' : 'Add note'), x = el('button', '', 'Delete');
    e.onclick = async () => { if (!byId[id]) return toast('That book is no longer on your shelf'); editNote = v; to(); };
    x.onclick = () => { setMark(k, { del: 1 }); drawNotes(); paint(); toast('Deleted', () => { setMark(k, m); drawNotes(); paint(); }); };
    r.append(e, x); d.append(r); box.append(d);
  }
}
let editNote = null;
$('nq').oninput = $('nk').onchange = drawNotes;
const asText = () => noteList().map(([, m]) => m.r + '\n' + m.x + (m.n ? '\nNote: ' + m.n : '')).join('\n\n');
$('ncopy').onclick = () => copy(asText());

// ---------------------------------------------------------------- settings and own books
function applyPrefs() {
  const p = $('page'); document.documentElement.style.setProperty('--read', prefs.size + 'px'); document.documentElement.style.setProperty('--lead', prefs.lead);
  p.classList.toggle('sans', prefs.face === 'sans'); p.classList.toggle('nonum', !prefs.nums); p.classList.toggle('nored', !prefs.red);
  $('size').value = prefs.size; $('lead').value = prefs.lead; $('face').value = prefs.face; $('nums').checked = prefs.nums; $('redl').checked = prefs.red; $('auto').checked = prefs.auto; $('rate').value = String(prefs.rate);
}
function savePrefs() { store.set('prefs', prefs); applyPrefs(); sizeCommon(); }
$('size').oninput = e => { prefs.size = +e.target.value; savePrefs(); }; $('lead').oninput = e => { prefs.lead = +e.target.value; savePrefs(); }; $('face').onchange = e => { prefs.face = e.target.value; savePrefs(); };
$('nums').onchange = e => { prefs.nums = e.target.checked; savePrefs(); }; $('redl').onchange = e => { prefs.red = e.target.checked; savePrefs(); }; $('auto').onchange = e => { prefs.auto = e.target.checked; savePrefs(); };
$('voice').onchange = e => { prefs.voice = e.target.value; savePrefs(); if (au.on && !au.paused) play(); };
const count = () => { const c = parseOwn($('aX').value), n = c.reduce((s, x) => s + x.v.length, 0); $('aI').textContent = n ? c.length + (c.length === 1 ? ' chapter, ' : ' chapters, ') + n + (n === 1 ? ' paragraph' : ' paragraphs') : ''; return c; };
$('aX').oninput = count;
$('up').onchange = async e => { const f = e.target.files[0]; if (!f) return; if (f.size > 8e6) return $('aI').textContent = 'That file is over 8 MB. Split it into parts first.'; $('aX').value = await f.text(); if (!$('aT').value) $('aT').value = f.name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' '); count(); };
$('af').onsubmit = async e => {
  e.preventDefault(); const chapters = count(), name = $('aT').value.trim(); if (!chapters.length || !name) return $('aI').textContent = 'Add a title and some text first.';
  const o = { id: 'U' + Date.now().toString(36).toUpperCase(), name, chapters }; let ok = true; if (KEPT) try { await idbDo('readwrite', s => s.put(o)); } catch { ok = false; }
  register(o); prefs.kind = 'other'; savePrefs(); drawMenu(); drawShelves(); drawScopes(); e.target.reset(); $('aI').textContent = ''; $('dAdd').close(); go(o.id, '1'); toast(ok ? 'Added ' + name + (KEPT ? '' : ', until you close the page') : 'Added for now, but this browser would not save it');
};

// ---------------------------------------------------------------- views
function show(id) {
  for (const s of ['library', 'reader', 'search', 'notes', 'strongs', 'common']) $(s).hidden = s !== id;
  for (const [b, s] of [['goLib', 'library'], ['goSearch', 'search'], ['goNotes', 'notes'], ['goStr', 'strongs']]) s === id ? $(b).setAttribute('aria-current', 'page') : $(b).removeAttribute('aria-current');
  if (id !== 'reader') { sel.clear(); $('sheet').hidden = true; $('player').hidden = !au.on; $('refT').textContent = 'Lampstand'; document.title = 'Lampstand Bible reader'; }
}
function showLib() { turn++; show('library'); closeMenu(); drawMenu(); drawShelves(); drawVer(); const b = byId[last.id] || byId.JHN; $('contT').textContent = refOf(b, last.c, last.c - 1); }
// The pages that all of Condor's apps share. They are shown as they are, in a shadow root, so that their style and the app's do not mix.
const COMMON = { books: 'Books', apps: 'Apps', about: 'About', contact: 'Contact', copyright: 'Copyright' };
let commonCss = null;
const getText = async f => { const r = await fetch('common/' + f); if (!r.ok) throw 0; return r.text(); };
async function showCommon(name) {
  const t = ++turn, box = $('common'), root = box.shadowRoot || box.attachShadow({ mode: 'open' });
  root.replaceChildren(); show('common'); $('refT').textContent = COMMON[name]; document.title = COMMON[name] + ' · Lampstand'; scrollTo(0, 0);
  try {
    const [css, html] = await Promise.all([commonCss || getText('style.css'), getText(name + '.html')]); if (t !== turn) return;
    if (!commonCss) { // fonts have to be declared in the document itself
      commonCss = css; document.head.append(el('style', '', (css.match(/@font-face\{[^}]*\}/g) || []).join('\n').replaceAll('url(fonts/', 'url(common/fonts/')));
    }
    const mains = [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('main')], greek = GREEK.includes(prefs.ver) && mains.find(m => m.lang === 'el'), page = document.adoptNode(greek || mains[0]);
    page.hidden = false; if (greek) $('refT').textContent = { books: 'Βιβλία', apps: 'Ἐφαρμογές' }[name] || COMMON[name];
    for (const i of page.querySelectorAll('img')) i.src = 'common/' + i.getAttribute('src');
    for (const a of page.querySelectorAll('a[href^="https:"]')) { a.target = '_blank'; a.rel = 'noopener'; }
    // this app needs no link to itself, and the other links need the internet
    const self = page.querySelector('[data-app=lampstand]'), list = page.querySelector('.books');
    if (self) { const d = el('div', self.className); d.append(...self.childNodes); d.querySelector('u').replaceWith(el('small', '', greek ? 'Χρησιμοποιεῖτε αὐτὴ τὴν ἐφαρμογή' : 'You are using this app')); self.replaceWith(d); }
    if (list) list.after(el('p', 's net', greek ? 'Οἱ σύνδεσμοι ἀνοίγουν τὴν ἱστοσελίδα καὶ χρειάζονται ἴντερνετ.' : 'The links open the website and need the internet.'));
    const body = el('div', 'page'); body.append(page);
    root.replaceChildren(el('style', '', css.replace(/@font-face\{[^}]*\}\s*/g, '').replace(/^(:root|html)\{/gm, ':host{').replace(/^body\{/m, '.page{') + '\n:host{display:block;min-height:calc(100vh - 56px);background:#fff}:host([hidden]){display:none}'
      // with large text, a long word gets a little smaller so that it still fits the screen
      + 'h1{font-size:min(clamp(2rem,4.6vw,3.1rem),13vw/var(--z))}h2{font-size:min(clamp(1.5rem,3vw,2.1rem),10vw/var(--z))}a[href^=mailto]{font-size:min(1em,6vw/var(--z))}p,li{overflow-wrap:break-word}.net{margin:2rem 0 0}.w{container-type:inline-size}div.book:hover img{box-shadow:none}h3{font-size:min(1.45rem,9vw/var(--z))}'
      // on a very narrow screen, or with large text, the picture goes above the words
      + '@container(max-width:19rem){.book{grid-template-columns:1fr;gap:1rem}.book img{width:8.5rem}.app img{width:6rem}.book b{font-size:min(1.35rem,10.5vw/var(--z))}}'), body);
    NEWEST(root, name); sizeCommon();
  } catch { if (t === turn) root.replaceChildren(el('p', '', 'This page did not load. Check your connection and try again.')); }
}
// follows the text size of the reading settings
function sizeCommon() { const p = $('common').shadowRoot?.querySelector('.page'); if (p) { p.style.zoom = prefs.size / 19; p.style.setProperty('--z', prefs.size / 19); } }
let where = '';
async function route() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)).toLowerCase(); } catch { }
  const [id, c, v] = h.split('-'), b = byId[id.toUpperCase()];
  if (b) { await read(b.id, c || size(b)[1], v); if (editNote && now && editNote === v) { sel.clear(); sel.add(v); sheet(true); } editNote = null; if (pendingListen && now) listen(); pendingListen = false; }
  else if (h === 'search') { turn++; show('search'); drawScopes(); scrollTo(0, 0); $('q').focus(); }
  else if (id === 'strongs') { turn++; show('strongs'); if (c) $('sq').value = c.toUpperCase(); lookUp(); scrollTo(0, 0); if (!c) $('sq').focus(); }
  else if (h === 'condor') location.replace('#books'); // the old name of the page
  else if (COMMON[h]) await showCommon(h);
  else if (h === 'notes') { turn++; show('notes'); drawNotes(); scrollTo(0, 0); }
  else { showLib(); if (where) scrollTo(0, 0); }
  where = h;
}
$('goLib').onclick = $('bAll').onclick = () => { $('dBook').close(); location.hash = 'library'; }; $('goSearch').onclick = () => location.hash = 'search'; $('goNotes').onclick = () => location.hash = 'notes';
$('goSet').onclick = () => { drawVoices(); $('dSet').showModal(); }; $('cont').onclick = () => go(last.id, last.c);
$('ref').onclick = () => { if (!$('reader').hidden && now) openBook(now.b, now.ch.c); else location.hash = 'library'; };
for (const b of document.querySelectorAll('[data-go]')) b.onclick = () => location.hash = b.dataset.go;
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('menu').hidden) { e.preventDefault(); return closeMenu(true); }
  if (e.key === 'Escape' && !$('sheet').hidden) { e.preventDefault(); return closeSheet(); }
  if (e.target.closest('input,textarea,select,dialog') || $('reader').hidden || !now || e.ctrlKey || e.metaKey || e.altKey) return;
  const j = now.i + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0); if (j !== now.i && now.chs[j]) go(now.b.id, now.chs[j].c);
});

async function start(d = {}) {
  applyPrefs();
  try { const r = await fetch('books.json?v=4624f7ce'); if (!r.ok) throw 0; books = await r.json(); } catch { $('shelves').replaceChildren(el('p', '', 'The library did not load. Check your connection and reload the page.')); return; }
  for (const b of books) byId[b.id] = b;
  if (KEPT) try { for (const o of await idbDo('readonly', s => s.getAll())) register(o); } catch { }
  if (!byId[last.id]) last = { id: 'JHN', c: '1' };
  if (d.draft) draft = d.draft; if (d.q) $('q').value = d.q; if (d.aX) { $('aX').value = d.aX; $('aT').value = d.aT || ''; }
  drawScopes(); await route();
  if (d.draft && now && d.draft.k.startsWith(key(''))) { sel.add(d.draft.k.split('-')[2]); sheet(true); } else if (d.q && !$('search').hidden) search();
  $('nsave').hidden = false; $('nsave').onclick = () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([asText()], { type: 'text/plain' })); a.download = 'lampstand-notes.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  startSync();
  const use = n => window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
  use('tts').then(t => { if (!t) return; tts = t; t.onLine(({ id }) => { const [k, i] = String(id).split(':'); if (+k !== au.tok) return; au.i = +i; markSay(true); if (au.feed && au.i >= au.feed.when) { const f = au.feed; au.feed = null; f.go(); } }); drawVoices(); });
  use('downloads').then(dl => { if (!dl) return; $('nsave').hidden = false; $('nsave').onclick = () => dl.save({ filename: 'lampstand-notes.txt', data: asText() }).catch(() => { }); });
}
window.LAMP = { async keep() { store.set('prefs', prefs); store.set('marks', marks); store.set('last', last); for (const b of books) if (b.sec === 'my') await idbDo('readwrite', s => s.put({ id: b.id, name: b.name, chapters: own[b.id] })); }, sync: showSync, notes: () => live().length };
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ draft, q: $('q').value, aX: $('aX').value, aT: $('aT').value }));
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
