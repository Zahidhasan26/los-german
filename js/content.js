// Loads the content files and turns them into plain objects the app can use.
import u1 from '../content/unit01.js'; import u2 from '../content/unit02.js'; import u3 from '../content/unit03.js';
import u4 from '../content/unit04.js'; import u5 from '../content/unit05.js'; import u6 from '../content/unit06.js';
import u7 from '../content/unit07.js'; import u8 from '../content/unit08.js'; import u9 from '../content/unit09.js';
import u10 from '../content/unit10.js'; import u11 from '../content/unit11.js'; import u12 from '../content/unit12.js';
import b1 from '../content/bn/unit01.js'; import b2 from '../content/bn/unit02.js'; import b3 from '../content/bn/unit03.js';
import b4 from '../content/bn/unit04.js'; import b5 from '../content/bn/unit05.js'; import b6 from '../content/bn/unit06.js';
import b7 from '../content/bn/unit07.js'; import b8 from '../content/bn/unit08.js'; import b9 from '../content/bn/unit09.js';
import b10 from '../content/bn/unit10.js'; import b11 from '../content/bn/unit11.js'; import b12 from '../content/bn/unit12.js';
import bank from '../content/wordbank.js';
import grammarSrc from '../content/grammar.js';
import book1 from '../content/book1.js';

const rows = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
const cap = s => s.replace(/^([„“]?)(.)/, (_, q, c) => q + c.toUpperCase());
const pair = s => { const [en, bn] = s.split('|'); return { en, bn }; };
export const slug = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function word(art, de, pl, en, bn, unit) {
  pl = pl === '-' ? '' : pl;
  return { id: slug((art ? art + '-' : '') + de), art, de, plural: pl === '=' ? '' : pl, onlyPlural: pl === '=', en, bn, unit, full: (art ? art + ' ' : '') + de };
}
function sentence(s, bn) {
  const chunks = s.de.split('|').map(c => ({ t: c.replace('*', '').trim(), verb: c.trim().startsWith('*') }));
  const end = s.end || '.';
  return { en: s.en, bn, chunks, end, text: cap(chunks.map(c => c.t).join(' ')) + end, alt: (s.alt || []).map(a => cap(a) + end) };
}
function build(u, b, n) {
  const bw = rows(b.words), bs = b.sentences.trim().split('\n'), wh = b.whys.trim().split('\n'), tr = b.turns.trim().split('\n');
  const lines = rows(u.story.lines || b.story).map(([de, en, bn]) => ({ de, en, bn }));
  return {
    n, title: u.title, titleBn: b.title, de: u.de, focus: u.focus, can: b.can.map(pair),
    words: rows(u.words).map(([art, de, pl, en, ex, exEn], i) => ({ ...word(art, de, pl, en, (bw[i] || [])[0], n), ex, exEn, exBn: (bw[i] || [])[1] })),
    tips: u.tips.map((t, i) => { const e = b.tips[i].ex.split('|'); return { title: t.title, text: t.text, titleBn: b.tips[i].title, textBn: b.tips[i].text,
      ex: t.ex.map(([d, g], j) => ({ de: cap2(d), chunks: d.split('|').map(c => ({ t: c.replace('*', '').trim(), verb: c.trim().startsWith('*') })), en: g, bn: e[j] })) }; }),
    sentences: u.sentences.map((s, i) => sentence(s, bs[i])),
    gaps: u.gaps.map((g, i) => ({ s: g.s, a: g.a, o: g.o, why: { en: g.why, bn: wh[i] } })),
    dialog: { title: u.dialog.title, titleBn: b.dialogTitle, turns: u.dialog.turns.map((t, i) => ({ me: !!t.me, de: t.me || t.de, en: t.en, bn: tr[i] })) },
    story: { title: u.story.title, lines, q: u.story.q.map((q, i) => ({ ...q, bn: b.q[i] })) }
  };
}
const cap2 = d => d.split('|').map(c => c.replace('*', '').trim()).join(' ');
const U = [u1, u2, u3, u4, u5, u6, u7, u8, u9, u10, u11, u12], Bn = [b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12];
export const units = U.map((u, i) => build(u, Bn[i], i + 1));
export const packs = bank.map(p => ({ ...p, words: rows(p.words).map(([art, de, pl, en, bn]) => word(art, de, pl, en, bn, p.unit)) }));
export const A1words = [...units.flatMap(u => u.words), ...packs.flatMap(p => p.words)];
export const wordById = Object.fromEntries(A1words.map(w => [w.id, w]));
export const grammar = grammarSrc.map(g => ({ ...g, ex: g.ex.map(e => { const [de, en, bn] = e.split('|'); return { de, en, bn }; }), gaps: g.gaps.map(([s, a, o1, o2, why]) => ({ s, a, o: [o1, o2], why: pair(why) })) }));
export const books = [{ ...book1, chapters: book1.chapters.map(c => ({ ...c, lines: rows(c.lines).map(([de, en, bn]) => ({ de, en, bn })) })) }];
