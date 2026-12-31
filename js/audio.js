// Plays the recorded voices. Each pack is one file with many short recordings; the index says where each one is.
// If a recording is missing, the device's own voice is used.
import { S } from './store.js';
let low = {}, index = null, indexP = null; const packs = new Map(); const el = new Audio(); let url = '', run = 0, finish = null;
el.preservesPitch = true;
const base = new URL('../audio/', import.meta.url);
export function loadIndex() { return indexP ||= fetch(new URL('index.json', base)).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => { low = {}; for (const k in j.de) if (k.length > 1 && !k.includes(' ')) low[k.replace(/[.!?]$/, '').toLowerCase()] ??= j.de[k]; return (index = j); }).catch(() => { indexP = null; index = null; }); }
// The version in the address makes sure a changed file is never played from an old saved copy.
export const packUrl = f => { const u = new URL(f, base), v = index && index.ver && index.ver[index.files.indexOf(f)]; if (v && 'serviceWorker' in navigator && navigator.serviceWorker.controller) u.search = 'v=' + v; return u; };
const pack = f => { if (!packs.has(f)) packs.set(f, fetch(packUrl(f)).then(r => { if (!r.ok) throw new Error(f); return r.blob(); }).catch(e => { packs.delete(f); throw e; })); return packs.get(f); };
export const packFiles = async () => { await loadIndex(); return index ? index.files : []; };
const clip = (lang, text) => index && (index[lang][text] || (lang === 'de' && low[text.toLowerCase()])); // a single word is found in any spelling of its first letter
export const byPerson = text => !!(clip('de', text) || [])[3]; // recorded by a real speaker, not a computer voice
export const has = (lang, text) => !!clip(lang, text);
export function stop() { run++; el.pause(); try { speechSynthesis.cancel(); } catch {} if (finish) { finish(); finish = null; } }
async function one(text, lang, my) {
  await loadIndex(); if (my !== run) return;
  const c = clip(lang, text);
  if (c) try {
    const b = await pack(index.files[c[0]]); if (my !== run) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(b.slice(c[1], c[1] + c[2], 'audio/mpeg'));
    el.src = url; el.playbackRate = el.defaultPlaybackRate = S.set.slow && lang === 'de' ? .75 : 1;
    await new Promise((ok, no) => { finish = ok; el.onended = ok; el.onerror = no; el.play().catch(e => e.name === 'NotAllowedError' ? ok() : e.name === 'AbortError' ? ok() : no(e)); });
    return;
  } catch { if (my !== run) return; }
  await speak(text, lang);
}
const speak = (text, lang) => new Promise(ok => {
  try {
    const u = new SpeechSynthesisUtterance(text.replace(/[„“”]/g, '')); u.lang = { de: 'de-DE', en: 'en-US', bn: 'bn-BD' }[lang];
    const v = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(lang)); if (v[0]) u.voice = v[0]; else if (lang === 'bn') return ok();
    u.rate = S.set.slow ? .7 : .9; u.onend = u.onerror = ok; finish = ok; speechSynthesis.speak(u); setTimeout(ok, 1500 + text.length * 160);
  } catch { ok(); }
});
export async function say(text, lang = 'de') { stop(); const my = run; await one(text, lang, my); return my === run; }
// Plays [[text, lang], …] one after another. onStep(i) runs before each one.
export async function sequence(list, onStep, gap = 250) {
  stop(); const my = run;
  for (let i = 0; i < list.length; i++) { onStep && onStep(i); await one(list[i][0], list[i][1] || 'de', my); if (my !== run) return false; await new Promise(r => setTimeout(r, gap)); if (my !== run) return false; }
  onStep && onStep(-1); return true;
}
export const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
// Listens for one German sentence. Gives the text, or null if it isn't possible.
export function listen(onState) {
  return new Promise(ok => {
    if (!Recognition) return ok(null);
    let r, done = false; const end = v => { if (!done) { done = true; onState && onState(false); ok(v); } };
    try {
      r = new Recognition(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3;
      r.onresult = e => end([...e.results[0]].map(a => a.transcript)); r.onerror = e => end(e.error === 'no-speech' ? [] : null); r.onend = () => end([]);
      r.start(); onState && onState(true); setTimeout(() => { try { r.stop(); } catch {} }, 9000);
    } catch { end(null); }
  });
}
export const plain = s => s.toLowerCase().replace(/[^a-zäöüß0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
export function match(heard, want) {
  const w = plain(want).split(' ');
  return Math.max(0, ...heard.map(h => { const x = plain(h).split(' '); let n = 0; for (const t of w) { const i = x.indexOf(t); if (i >= 0) { n++; x.splice(i, 1); } } return n / w.length; }));
}
