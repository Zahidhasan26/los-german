import { S } from './store.js';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const bn = () => S.set.lang === 'bn';
export const t = (en, b) => bn() ? b : en;                       // text in the chosen help language
const D = '০১২৩৪৫৬৭৮৯';
export const n = x => bn() ? String(x).replace(/\d/g, d => D[d]) : String(x); // Bangla digits
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const P = { today: 'M4 11 L12 4 L20 11 V20 H4 Z', learn: 'M5 5 H19 M5 12 H19 M5 19 H13', words: 'M4 6 H16 V20 H4 Z M8 6 V3 H20 V17 H16', stories: 'M12 6 C9 4 6 4 3 5 V19 C6 18 9 18 12 20 C15 18 18 18 21 19 V5 C18 4 15 4 12 6 Z M12 6 V20', exam: 'M6 3 H18 V21 H6 Z M9 8 H15 M9 12 H15 M9 16 H12', close: 'M5 5 L19 19 M19 5 L5 19', back: 'M15 5 L8 12 L15 19', play: 'M8 5 L19 12 L8 19 Z', stop: 'M7 7 H17 V17 H7 Z', mic: 'M12 3 C10 3 9 4.5 9 6 V11 C9 13 10 14 12 14 C14 14 15 13 15 11 V6 C15 4.5 14 3 12 3 Z M5 11 C5 15 8 18 12 18 C16 18 19 15 19 11 M12 18 V21', sound: 'M4 9 V15 H8 L13 19 V5 L8 9 Z M16 9 C17.5 11 17.5 13 16 15 M18.5 6.5 C21.5 10 21.5 14 18.5 17.5', check: 'M4 12 L10 18 L20 6', next: 'M5 12 H19 M13 6 L19 12 L13 18', me: 'M12 4 A4 4 0 1 0 12 12 A4 4 0 1 0 12 4 M4 21 C4 16 8 14 12 14 C16 14 20 16 20 21', lock: 'M6 11 H18 V20 H6 Z M8 11 V8 C8 5 10 4 12 4 C14 4 16 5 16 8 V11', pen: 'M4 20 L5 15 L16 4 L20 8 L9 19 Z' };
export const ic = (k, s = 22, w = 2) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${P[k]}"/></svg>`;
export const shape = (g, s = 14) => `<svg aria-hidden="true" class="g${g}" width="${s}" height="${s}" viewBox="0 0 20 20" fill="currentColor">${{ der: '<rect x="1" y="1" width="18" height="18"/>', die: '<circle cx="10" cy="10" r="9.5"/>', das: '<path d="M10 1 L20 19 L0 19 Z"/>' }[g]}</svg>`;
export const logo = `<a class="logo" href="#today"><span>${shape('der', 15)}${shape('die', 15)}${shape('das', 15)}</span>Los!</a>`;
export const de = s => `<span lang="de">${esc(s)}</span>`;
export const wordHtml = (w, s = 14) => w.art ? `<span class="w" lang="de">${shape(w.art, s)}<span><b class="g${w.art}">${w.art}</b> ${esc(w.de)}</span></span>` : `<span lang="de">${esc(w.de)}</span>`;
export const subs = o => `${S.set.subEn && o.en ? `<div class="sub" lang="en">${esc(o.en)}</div>` : ''}${S.set.subBn && o.bn ? `<div class="sub" lang="bn">${esc(o.bn)}</div>` : ''}`;
export const help = o => bn() ? `<span lang="bn">${esc(o.bn)}</span>` : `<span lang="en">${esc(o.en)}</span>`;
const NAME = { de: ['German', 'জার্মান'], en: ['English', 'ইংরেজি'], bn: ['Bangla', 'বাংলা'] };
export const snd = (text, lang = 'de', cls = '') => `<button class="ib ${cls}" data-say="${esc(text)}" data-lang="${lang}" aria-label="${t('Play in ' + NAME[lang][0], NAME[lang][1] + ' শুনুন')}">${ic('sound', cls.includes('big') ? 36 : 21)}</button>`;
export const voiceBtn = (text, lang) => `<button class="btn gh sml" data-say="${esc(text)}" data-lang="${lang}">${ic('sound', 18)}${t(NAME[lang][0], NAME[lang][1])}</button>`;
export const voices3 = o => `<div class="row wrap g6">${voiceBtn(o.de, 'de')}${o.en ? voiceBtn(spoken(o.en), 'en') : ''}${o.bn ? voiceBtn(o.bn, 'bn') : ''}</div>`;
export const spoken = s => s.replace(/\(.*?\)/, '').trim(); // same clean-up as when the voices were recorded
export const subToggles = () => `<div class="seg" role="group" aria-label="${t('Subtitles', 'সাবটাইটেল')}"><button data-act="sub" data-k="subEn" aria-pressed="${S.set.subEn}">English</button><button data-act="sub" data-k="subBn" aria-pressed="${S.set.subBn}"><span lang="bn">বাংলা</span></button><button data-act="sub" data-k="slow" aria-pressed="${S.set.slow}">${t('Slow voice', 'ধীর কণ্ঠ')}</button></div>`;
let tt; export function toast(m) { const e = document.getElementById('toast'); e.textContent = m; e.style.display = 'block'; clearTimeout(tt); tt = setTimeout(() => (e.style.display = 'none'), 3500); }
// Small geometric picture per unit.
const I = '#14161B', B = '#1F57D6', R = '#CC2F2A', G = '#167547', W = '#fff';
const r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`, c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`, p = (d, f) => `<path d="${d}" fill="${f}"/>`;
const A = [
  c(45, 38, 22, R) + p('M10 110 A35 40 0 0 1 80 110 Z', I) + c(108, 48, 18, B) + p('M78 110 A30 34 0 0 1 138 110 Z', W),
  c(75, 62, 50, W) + c(75, 62, 50, 'none') + r(72, 26, 7, 40, I) + r(72, 60, 32, 7, R) + c(75, 63, 7, I) + r(20, 116, 110, 8, B),
  c(38, 40, 18, B) + p('M12 112 V78 A26 22 0 0 1 64 78 V112 Z', I) + c(104, 36, 18, R) + p('M78 112 L104 58 L130 112 Z', W) + c(72, 74, 12, G) + p('M58 112 A14 20 0 0 1 86 112 Z', G),
  c(112, 34, 30, R) + p('M18 50 H102 A42 42 0 0 1 18 50 Z', W) + r(18, 50, 84, 8, I) + `<path d="M100 60 A15 15 0 0 1 100 90" fill="none" stroke="#fff" stroke-width="9"/>` + r(8, 102, 112, 9, I) + r(34, 14, 8, 26, B) + r(54, 6, 8, 34, B) + r(74, 14, 8, 26, B),
  c(112, 34, 24, W) + r(14, 40, 80, 58, B) + r(22, 48, 28, 22, W) + r(58, 48, 28, 22, W) + c(34, 100, 12, I) + c(76, 100, 12, I) + r(8, 112, 130, 7, I),
  r(22, 22, 84, 58, I) + r(30, 30, 68, 42, W) + r(56, 80, 16, 18, I) + r(10, 98, 130, 9, B) + r(112, 66, 20, 32, R),
  p('M44 18 L20 38 L32 56 L42 48 V112 H102 V48 L112 56 L124 38 L100 18 A28 20 0 0 1 44 18 Z', B) + r(62, 60, 22, 22, W) + c(73, 71, 6, R),
  p('M75 10 L138 58 H12 Z', R) + r(26, 58, 98, 54, W) + r(84, 74, 22, 38, I) + r(40, 72, 26, 22, B) + r(8, 112, 134, 7, I),
  c(75, 62, 52, W) + r(63, 26, 24, 72, R) + r(39, 50, 72, 24, R) + r(20, 116, 110, 7, I),
  c(98, 42, 30, R) + c(44, 66, 20, W) + c(72, 58, 26, W) + r(40, 62, 60, 24, W) + r(44, 96, 6, 20, B) + r(66, 96, 6, 26, B) + r(88, 96, 6, 20, B),
  p('M14 30 H100 A34 34 0 0 1 134 72 V90 H14 Z', B) + r(26, 42, 24, 20, W) + r(58, 42, 24, 20, W) + c(40, 98, 11, I) + c(76, 98, 11, I) + c(112, 98, 11, I) + r(4, 111, 142, 7, I),
  p('M75 8 L132 40 H18 Z', I) + r(26, 44, 14, 54, W) + r(54, 44, 14, 54, W) + r(82, 44, 14, 54, W) + r(110, 44, 14, 54, W) + r(14, 100, 122, 10, B) + c(75, 28, 7, R)];
export const art = i => `<svg class="art" aria-hidden="true" viewBox="0 0 150 130">${A[(i - 1) % 12]}</svg>`;
