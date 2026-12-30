// Checks the learning content for mistakes. Run: node validate.mjs
import { units, A1words } from './js/content.js';
import G from './content/grammar.js'; import B from './content/book1.js'; import EX from "./content/exams.js"; const X = EX.A1;
import { tokenGloss } from './js/gloss.js';
let bad = 0; const err = (...a) => { bad++; console.log('✗', ...a); };
const norm = s => s.replace(/[*.,!?„“"–:]/g, '').replace(/\s+/g, ' ').trim().toLowerCase().split(' ').sort().join(' ');
for (const u of units) {
  const p = `unit ${u.n}:`;
  if (u.words.length !== 20) err(p, 'words', u.words.length);
  for (const w of u.words) for (const k of ['de', 'en', 'bn', 'ex', 'exEn', 'exBn']) if (!w[k]) err(p, w.de, 'missing', k);
  if (u.can.length !== 3 || u.can.some(c => !c.en || !c.bn)) err(p, 'can');
  if (u.sentences.length !== 8 || u.gaps.length !== 8 || u.tips.length !== 2) err(p, 'counts');
  for (const s of u.sentences) { if (!s.bn) err(p, 'bn sentence', s.en); for (const a of s.alt) if (norm(a) !== norm(s.text)) err(p, 'alt differs', a, '≠', s.text); }
  for (const g of u.gaps) { if (!g.why.bn) err(p, 'why bn', g.s); if (g.o.length !== 2 || g.o.includes(g.a) || !g.s.includes('___')) err(p, 'gap', g.s); }
  for (const t of u.tips) { if (!t.titleBn || !t.textBn) err(p, 'tip'); for (const e of t.ex) if (!e.bn) err(p, 'tip ex', e.de); }
  for (const t of u.dialog.turns) if (!t.en || !t.bn) err(p, 'turn', t.de);
  for (const l of u.story.lines) if (!l.en || !l.bn) err(p, 'line', l.de);
  if (u.story.q.length !== 3) err(p, 'q'); for (const q of u.story.q) if (!q.bn || q.o.length !== 3 || !(q.a < 3)) err(p, 'q', q.q);
}
for (const w of A1words) if (!w.en || !w.bn) err('word', w.de);
const ids = new Set(); for (const w of A1words) { if (ids.has(w.id)) err('duplicate word', w.id); ids.add(w.id); }
for (const g of G) { if (g.gaps.length !== 5) err('grammar', g.id); for (const x of g.gaps) if (x.length !== 5 || !x[0].includes('___') || !x[4].includes('|')) err('grammar gap', x[0]); }
const missing = new Map();
const lines = [...units.flatMap(u => u.story.lines.map(l => l.de)), ...B.chapters.flatMap(c => c.lines.trim().split('\n').map(l => l.split('|')[0]))];
for (const c of B.chapters) for (const l of c.lines.trim().split('\n')) if (l.split('|').length !== 3) err('book line', l);
for (const l of lines) for (const t of l.match(/[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé]+)*/g)) if (!tokenGloss(t)) missing.set(t, l);
if (missing.size) err('no gloss for', missing.size, [...missing.keys()].join(' '));
const n = p => p.reduce((s, x) => s + x.items.length, 0), want = { A1: 15, A2: 20, B1: 30, B2: 30 };
for (const [lv, E] of Object.entries(EX)) { if (n(E.hoeren) !== want[lv] || n(E.lesen) !== want[lv]) err('exam counts ' + lv);
  for (const p of [...E.hoeren, ...E.lesen]) { p.items.forEach(i => { if (!i.why || i.why.split('|').length !== 2) err('exam reason ' + lv + ' ' + i.q); if (typeof i.a === 'number' && !(p.opts || i.o)[i.a]) err('exam answer ' + lv + ' ' + i.q); });
    const g = p.aud || p.texts; if (g && g.flatMap(x => x.items).join() !== p.items.map((_, i) => i).join()) err('exam text order ' + lv + ' ' + p.id); } }
console.log(bad ? `${bad} problems` : `OK: ${units.length} units, ${A1words.length} words, ${lines.length} story lines`); process.exit(bad ? 1 : 0);
