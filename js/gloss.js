// Meaning of any word tapped in a story: glossary first, then the word lists with simple verb endings.
import { A1words } from './content.js';
import extra from '../content/glossary.js';
const map = new Map();
const put = (k, v) => { if (k && !map.has(k)) map.set(k, v); };
for (const l of extra.trim().split('\n')) { const [de, en, bn] = l.split('|'); for (const f of de.split(',')) put(f.trim(), { de: f.trim(), en, bn }); }
for (const w of A1words) {
  const v = { de: w.full, en: w.en, bn: w.bn, art: w.art, id: w.id };
  put(w.de, v); if (w.plural) put(w.plural, { ...v, de: w.full + ', die ' + w.plural });
  if (!w.art && /^[a-zäöüß]+(en|ern|eln)$/.test(w.de)) { const s = w.de.replace(/e?n$/, ''); for (const e of ['e', 'st', 't', 'est', 'et']) put(s + e, v); }
  if (!w.art) for (const e of ['e', 'er', 'es', 'en']) put(w.de + e, v);
}
const get = t => map.get(t) || map.get(t.toLowerCase()) || map.get(t[0].toUpperCase() + t.slice(1).toLowerCase());
export const tokenGloss = t => get(t);
