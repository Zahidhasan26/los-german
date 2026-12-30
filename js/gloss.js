// Meaning of any word tapped in a story: glossary first, then the word lists with simple verb endings.
import { A1words } from './content.js';
import extra from '../content/glossary.js';
import irregular from '../content/verbs.js';
const map = new Map();
const put = (k, v) => { if (k && !map.has(k)) map.set(k, v); };
for (const l of extra.trim().split('\n')) { const [de, en, bn] = l.split('|'); for (const f of de.split(',')) put(f.trim(), { de: f.trim(), en, bn }); }
const strong = new Map(irregular.trim().split('\n').map(l => { const x = l.split('|'); return [x[0], x]; }));
const SEP = ['zurück', 'zusammen', 'kennen', 'herunter', 'heraus', 'herein', 'hinaus', 'teil', 'statt', 'fern', 'fest', 'nach', 'über', 'unter', 'auf', 'aus', 'ein', 'mit', 'vor', 'weg', 'weiter', 'durch', 'dar', 'bei', 'her', 'hin', 'los', 'ab', 'an', 'um', 'zu'], NOGE = ['be', 'ent', 'emp', 'er', 'ge', 'miss', 'ver', 'zer', 'über', 'unter', 'wider', 'wieder'];
const ends = (f, past) => /e$/.test(f) ? [f, f + 'st', f + 'n', f + 't'] : past ? [f, f + 'st', f + 'en', f + 't'] : [f];
const adj = f => ['', 'e', 'er', 'es', 'en', 'em'].map(e => f + e);
// All forms of a verb: regular ones by rule, irregular ones from content/verbs.js.
function forms(inf) {
  const st = strong.get(inf); if (st) { const [, er, pa, pp, k] = st; return [inf + 'd', ...adj(inf + 'd'), er, er.replace(/t$/, 'st'), ...ends(pa, 1), ...adj(pp), ...(k ? ends(k, 1) : []), 'zu' + inf, ...regular(inf).slice(0, 5)]; }
  for (const p of NOGE) if (inf.startsWith(p) && strong.has(inf.slice(p.length))) { const [b, er, pa, pp, k] = strong.get(inf.slice(p.length)); return [p + er, p + er.replace(/t$/, 'st'), p + b.replace(/en$/, 'e'), ...ends(p + pa, 1), ...adj(p + pp.replace(/^ge/, '')), ...(k ? ends(p + k, 1) : [])]; }
  for (const p of SEP) { const b = inf.slice(p.length); if (inf.startsWith(p) && /n$/.test(b) && b.length > 3) return forms(b).concat(b).map(f => p + f).concat(p + 'zu' + b); }
  return regular(inf);
}
function regular(inf) {
  const s = inf.replace(/e?n$/, ''), t = /([dt]|[^lrhaeiouäöümn][mn])$/.test(s) ? 'et' : 't', ge = NOGE.some(p => inf.startsWith(p) && inf.length > p.length + 3) || /ieren$/.test(inf) ? '' : 'ge';
  return [s + 'e', s + 'st', s + 'est', s + t, s, ...ends(s + t + 'e'), ...adj(ge + s + t), ...adj(inf + 'd')];
}
const later = [];
for (const w of A1words) {
  const v = { de: w.full, en: w.en, bn: w.bn, art: w.art, id: w.id }, d = w.de.replace(/^sich /, '');
  put(d, v); if (w.plural) put(w.plural, { ...v, de: w.full + ', die ' + w.plural });
  later.push([d, w, v]);
}
for (const [d, w, v] of later) {
  if (w.art) { put(d + 's', v); put(d + 'es', v); if (w.plural) put(w.plural + 'n', v); }
  else if (/^[a-zäöüß]+(en|ern|eln|tun|sein)$/.test(d)) for (const f of forms(d)) put(f, v);
}
for (const [d, w, v] of later) if (!w.art && !d.includes(' ')) for (const b of [d, d + 'er', d + 'st', d + 'est']) for (const e of ['', 'e', 'er', 'es', 'en', 'em']) put(b + e, v);
const get = t => map.get(t) || map.get(t.toLowerCase()) || map.get(t[0].toUpperCase() + t.slice(1).toLowerCase());
export const tokenGloss = t => get(t);
