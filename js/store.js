// Saves progress. To use a database later (for example Firebase), replace `adapter` with one that has the same two functions.
const KEY = 'los-german-v1';
let memory = null;
export const adapter = {
  load() { try { return localStorage.getItem(KEY); } catch { return memory; } },
  save(text) { memory = text; try { localStorage.setItem(KEY, text); return true; } catch { return false; } }
};
const fresh = () => ({ v: 1, set: { lang: '', subEn: true, subBn: true, exam: '', mins: 25, level: 'A1', slow: false, auto: true }, done: {}, cards: {}, miss: {}, days: {}, exam: [], read: {} });
const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
const num = (x, d = 0) => (typeof x === 'number' && isFinite(x) ? x : d);
const DAY = /^\d{4}-\d\d-\d\d$/;
// Keeps only known fields with the right types, so a damaged backup can't break the app.
export function clean(d) {
  const f = fresh(); if (!isObj(d) || d.v !== 1) return null;
  const s = isObj(d.set) ? d.set : {};
  f.set = { lang: ['en', 'bn'].includes(s.lang) ? s.lang : '', subEn: s.subEn !== false, subBn: s.subBn !== false, exam: DAY.test(s.exam) ? s.exam : '', mins: [15, 25, 40].includes(s.mins) ? s.mins : 25, level: ['A1', 'A2', 'B1', 'B2'].includes(s.level) ? s.level : 'A1', slow: s.slow === true, auto: s.auto !== false };
  const id = k => /^[\w:.-]{1,60}$/.test(k);
  for (const k of ['done', 'read']) if (isObj(d[k])) for (const [a, b] of Object.entries(d[k])) if (id(a) && DAY.test(b)) f[k][a] = b;
  if (isObj(d.cards)) for (const [a, c] of Object.entries(d.cards)) if (id(a) && isObj(c)) f.cards[a] = { e: Math.min(3, Math.max(1.3, num(c.e, 2.3))), i: Math.max(0, num(c.i)), d: DAY.test(c.d) ? c.d : today(), r: num(c.r) };
  if (isObj(d.miss)) for (const [a, m] of Object.entries(d.miss)) if (id(a) && isObj(m)) f.miss[a] = { n: num(m.n, 1), ok: num(m.ok) };
  if (isObj(d.days)) for (const [a, m] of Object.entries(d.days)) if (DAY.test(a) && isObj(m)) f.days[a] = { n: num(m.n), ok: num(m.ok), rev: num(m.rev) };
  if (Array.isArray(d.exam)) f.exam = d.exam.filter(e => isObj(e) && DAY.test(e.date) && ['hoeren', 'lesen', 'schreiben', 'sprechen'].includes(e.part)).map(e => ({ date: e.date, part: e.part, score: num(e.score), max: num(e.max, 15) || 15, lv: ['A1', 'A2', 'B1', 'B2'].includes(e.lv) ? e.lv : 'A1' }));
  return f;
}
const pad = n => String(n).padStart(2, '0');
export const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => iso(new Date());
export const addDays = (day, n) => { const [y, m, d] = day.split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };
export const daysUntil = day => { const [y, m, d] = day.split('-').map(Number), n = new Date(); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); };
const read = () => { try { return clean(JSON.parse(adapter.load())); } catch { return null; } };
export let S = read() || fresh();
export const save = () => adapter.save(JSON.stringify(S));
export const reset = () => { const set = S.set; S = fresh(); S.set = { ...set }; save(); };
export const exportText = () => JSON.stringify(S, null, 1);
export function importText(text) { let d; try { d = clean(JSON.parse(text)); } catch { d = null; } if (!d) return false; S = d; return save(), true; }
export function log(right) { const d = (S.days[today()] ||= { n: 0, ok: 0, rev: 0 }); d.n++; if (right) d.ok++; }
export function miss(id, right) {
  const m = S.miss[id];
  if (!right) S.miss[id] = { n: (m ? m.n : 0) + 1, ok: 0 };
  else if (m && ++m.ok >= 2) delete S.miss[id];
}
// Spaced review: the better you know a word, the longer until you see it again.
export const learned = id => { if (!S.cards[id]) S.cards[id] = { e: 2.3, i: 0, d: addDays(today(), 1), r: 0 }; };
export const due = () => Object.keys(S.cards).filter(k => S.cards[k].d <= today()).sort((a, b) => S.cards[a].d < S.cards[b].d ? -1 : 1);
export function nextGap(c, grade) {
  if (grade === 0) return 0;
  if (!c.i) return [0, 1, 2, 4][grade];
  return Math.min(180, Math.max(c.i + 1, Math.round(c.i * [0, 1.2, c.e, c.e * 1.35][grade])));
}
export function grade(id, g) {
  const c = S.cards[id]; const i = nextGap(c, g);
  c.i = i; c.e = Math.min(3, Math.max(1.3, c.e + [-.2, -.12, 0, .12][g])); c.r++; c.d = addDays(today(), i);
}
