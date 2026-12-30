// The practice exam: listening, reading, writing, speaking.
import EXAMS from '../content/exams.js';
import { isOpen } from './content.js';
import { S, save, today } from './store.js';
import { esc, t, n, ic, de, snd, help, toast } from './ui.js';
import { sequence, stop, say } from './audio.js';
const $ = s => document.querySelector(s);
export const PARTS = { hoeren: ['Listening', 'শোনা', 'Hören'], lesen: ['Reading', 'পড়া', 'Lesen'], schreiben: ['Writing', 'লেখা', 'Schreiben'], sprechen: ['Speaking', 'বলা', 'Sprechen'] };
export const ORDER = Object.keys(PARTS);
let X = EXAMS.A1;
export const LEVELS = Object.keys(EXAMS).filter(isOpen);
export const exam = lv => EXAMS[lv];
export const best = (part, lv = 'A1') => S.exam.filter(e => e.part === part && (e.lv || 'A1') === lv).at(-1);
const letters = x => x.schreiben.letters || [x.schreiben.letter];
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
export const maxOf = (part, x = X) => part === 'schreiben' ? (x.schreiben.form ? x.schreiben.form.fields.length : 0) + sum(letters(x), l => sum(l.checks, c => c[0])) : part === 'sprechen' ? sum(x.sprechen, p => p.max) : sum(x[part], p => p.items.length);
// Every part counts for a quarter. A1 and A2 need 60 of 100 in total, B1 and B2 need 60% in every part.
export const total = (lv = 'A1') => { const r = ORDER.map(p => best(p, lv)); return r.every(Boolean) ? Math.min(100, Math.round(sum(r, e => e.score / e.max * 25))) : null; };
export const passed = lv => /^B/.test(lv) ? ORDER.every(p => { const b = best(p, lv); return b && b.score / b.max >= .6; }) : total(lv) >= 60;
let E = null, timer = 0;
export const inExam = () => !!E;
export const running = () => !!E && !E.done; // no word help during the exam
export function leaveExam() { clearInterval(timer); E = null; stop(); }
export function startExam(part, all, lv = 'A1') {
  leaveExam(); X = EXAMS[lv]; E = { part, all, lv, a: {}, played: {}, end: Date.now() + X.minutes[part] * 6e4, done: false, rate: {}, texts: {}, form: {} };
  document.body.classList.add('focus'); draw(); clearInterval(timer); timer = setInterval(tick, 1000); window.scrollTo(0, 0);
}
function tick() { const e = $('#clock'); if (!E || E.done || !e) return; const s = Math.max(0, Math.round((E.end - Date.now()) / 1000)); e.textContent = `${n(Math.floor(s / 60))}:${n(String(s % 60).padStart(2, '0'))}`; if (!s) { toast(t('Time is up. Here are your answers.', 'সময় শেষ। এই যে আপনার উত্তর।')); finish(); } }
const head = () => `<div class="top"><button class="ib" data-act="examquit" aria-label="${t('Leave exam', 'পরীক্ষা থেকে বের হন')}">${ic('close', 24)}</button><h1 class="grow" style="font-size:24px" tabindex="-1">${E.lv} ${t(...PARTS[E.part])} <span class="mut" lang="de" style="font-size:16px">${PARTS[E.part][2]}</span></h1>${E.done ? '' : `<span class="b" id="clock" role="timer"></span>`}</div>`;
function choice(id, opts, right, why, cls = '') {
  const a = E.a[id];
  return `<div class="opts ${cls}">${opts.map(([v, h]) => `<button class="opt ${E.done ? (v === right ? 'ok' : v === a ? 'no' : '') : a === v ? 'sel' : ''}" ${E.done ? 'aria-disabled="true"' : ''} aria-pressed="${a === v}" data-act="exampick" data-id="${id}" data-v="${v}"><span>${h}</span></button>`).join('')}</div>${E.done ? `<p class="sm">${ic(a === right ? 'check' : 'close', 16)} ${help({ en: why.split('|')[0], bn: why.split('|')[1] })}</p>` : ''}`;
}
const rf = [['1', de('Richtig')], ['0', de('Falsch')]], yn = [['1', de('Ja')], ['0', de('Nein')]];
const abc = o => o.map((x, i) => [String(i), `<b>${'abc'[i]})</b> <span lang="de" style="white-space:pre-line">${esc(x)}</span>`]);
const isRf = it => typeof it.a === 'boolean', key = it => isRf(it) ? (it.a ? '1' : '0') : String(it.a);
// p.opts: one shared list of answers (matching tasks); the buttons then only carry the letter
const optList = p => p.opts ? `<div class="card col g6">${p.opts.map((o, i) => `<p lang="de" style="white-space:pre-line"><b>${'abcdefghij'[i]})</b> ${esc(o)}</p>`).join('')}</div>` : '';
const item = (p, it, id, no, extra = '') => `<div class="card col">${extra}<p class="b"><span class="mut">${n(no)}.</span> ${de(it.q)}</p>${p.opts ? choice(id, p.opts.map((o, i) => [String(i), `<b>${'abcdefghij'[i]}</b>`]), key(it), it.why, 'let') : choice(id, isRf(it) ? (p.yn ? yn : rf) : abc(it.o), key(it), it.why)}</div>`;
const playBtn = (p, pi, id, k) => { const left = p.plays - (E.played[id] || 0); return `<div class="row"><button class="btn sml" data-act="examplay" data-p="${pi}" data-i="${k}" ${!E.done && left < 1 ? 'disabled' : ''}>${ic('play', 18)}${E.done ? t('Play', 'শুনুন') : left < 1 ? t('Played', 'শোনা শেষ') : t(`Play (${left} left)`, `শুনুন (${n(left)} বার বাকি)`)}</button></div>${E.done ? `<div class="sub" lang="de">${turns(p, k).map(x => esc(x[1])).join('<br>')}</div>` : ''}`; };
// k is an item number, or "g" + number for a recording that several questions share
const turns = (p, k) => String(k)[0] === 'g' ? p.aud[+String(k).slice(1)].t : p.items[+k].t;
const VW = {
  hoeren() { let no = 0; return X.hoeren.map((p, pi) => `<section class="col"><h2>${t('Part', 'অংশ')} ${n(pi + 1)}</h2><p>${help(p)}</p>${optList(p)}${p.aud ? p.aud.map((g, gi) => `<div class="card col">${g.title ? `<p class="b" lang="de">${esc(g.title)}</p>` : ''}${playBtn(p, pi, p.id + 'g' + gi, 'g' + gi)}</div>${g.items.map(i => item(p, p.items[i], p.id + i, ++no)).join('')}`).join('') : p.items.map((it, i) => item(p, it, p.id + i, ++no, playBtn(p, pi, p.id + i, i))).join('')}</section>`).join(''); },
  lesen() { let no = 0; return X.lesen.map((p, pi) => `<section class="col"><h2>${t('Part', 'অংশ')} ${n(pi + 1)}</h2><p>${help(p)}</p>${optList(p)}${p.texts ? p.texts.map(x => `<div class="mail" lang="de">${x.title ? `<b>${esc(x.title)}</b>\n` : ''}${esc(x.text)}</div>${x.items.map(i => item(p, p.items[i], p.id + i, ++no)).join('')}`).join('') : p.items.map((it, i) => item(p, it, p.id + i, ++no, it.sign ? `<div class="sign" lang="de">${esc(it.sign)}</div>` : '')).join('')}</section>`).join(''); },
  schreiben() { const f = X.schreiben.form, ok = i => f.fields[i].a.includes((E.form[i] || '').trim().toLowerCase()), F = f ? 1 : 0;
    return `${f ? `<section class="col"><h2>${t('Part', 'অংশ')} ${n(1)}</h2><p>${help(f)}</p><div class="card col"><h3 lang="de">${esc(f.title)}</h3>${f.given.map(([a, b]) => `<p lang="de"><span class="mut">${a}:</span> <b>${b}</b></p>`).join('')}${f.fields.map((x, i) => `<label class="col g6"><span class="b" lang="de">${esc(x.l)}</span><input class="inp sm" lang="de" autocomplete="off" data-form-i="${i}" value="${esc(E.form[i] || '')}" ${E.done ? 'readonly' : ''}>${E.done ? `<span class="sm">${ic(ok(i) ? 'check' : 'close', 16)} ${t('Answer', 'উত্তর')}: ${de(x.show)}</span>` : ''}</label>`).join('')}</div></section>` : ''}
    ${letters(X).map((l, k) => `<section class="col"><h2>${t('Part', 'অংশ')} ${n(k + 1 + F)}</h2><p>${help(l)}</p>${l.text ? `<div class="mail" lang="de">${esc(l.text)}</div>` : ''}<div class="card col g6">${l.points.map(p => { const [d, en, b] = p.split('|'); return `<div><p class="b" lang="de">${esc(d)}</p><p class="sub">${help({ en, bn: b })}</p></div>`; }).join('')}</div>
    <label class="vh" for="letter${k || ''}">${t('Your message', 'আপনার বার্তা')}</label><textarea id="letter${k || ''}" data-letter="${k}" class="inp" rows="${l.words > 60 ? 14 : 8}" lang="de" spellcheck="false" ${E.done ? 'readonly' : ''}>${esc(E.texts[k] || '')}</textarea>${E.done ? '' : `<div class="keys">${['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" data-act="lkey" data-l="${k}" data-k="${c}">${c}</button>`).join('')}<span id="wc${k || ''}" class="mut sm" style="align-self:center"></span></div>`}
    ${E.done ? `<div class="card col"><h3>${t('Model answer', 'নমুনা উত্তর')}</h3><p lang="de" style="white-space:pre-line">${esc(l.model)}</p><p class="sub">${help({ en: l.modelEn, bn: l.modelBn })}</p></div><div class="card"><h3>${t('Compare honestly and tick what is true', 'সৎভাবে মিলিয়ে দেখুন ও সঠিকগুলোতে টিক দিন')}</h3>${l.checks.map(([p, en, b], i) => `<label class="chk"><input type="checkbox" data-rate="l${k}.${i}" data-p="${p}" ${E.rate['l' + k + '.' + i] ? 'checked' : ''}><span>${t(en, b)} <span class="mut">(${t(`${p} points`, `${n(p)} নম্বর`)})</span></span></label>`).join('')}</div>` : ''}</section>`).join('')}`; },
  sprechen() { return X.sprechen.map((p, i) => `<section class="col"><h2>${t('Part', 'অংশ')} ${n(i + 1)}</h2><p>${help(p)}</p><div class="row wrap">${p.cards.map(c => `<span class="card b" lang="de" style="padding:14px 18px">${esc(c)}</span>`).join('')}</div>${E.done ? `<div class="card col g6"><h3>${t('Model answers', 'নমুনা উত্তর')}</h3>${p.model.map(m => `<div class="row sp"><span lang="de">${esc(m)}</span>${snd(m)}</div>`).join('')}</div><div class="card col"><h3>${t('How did it go?', 'কেমন হলো?')}</h3><div class="seg" role="group">${[[0, 'Not yet', 'এখনো পারিনি'], [.34, 'A little', 'একটু'], [.67, 'Mostly', 'বেশির ভাগ'], [1, 'All of it', 'পুরোটা']].map(([v, en, b]) => `<button style="background:var(--bg)" data-act="examrate" data-id="s${i}" data-v="${Math.round(v * p.max)}" aria-pressed="${E.rate['s' + i] === Math.round(v * p.max)}">${t(en, b)}</button>`).join('')}</div></div>` : ''}</section>`).join(''); }
};
function score() {
  if (E.part === 'hoeren' || E.part === 'lesen') return X[E.part].reduce((s, p) => s + p.items.filter((it, i) => E.a[p.id + i] === key(it)).length, 0);
  if (E.part === 'schreiben') return (X.schreiben.form ? X.schreiben.form.fields : []).filter((x, i) => x.a.includes((E.form[i] || '').trim().toLowerCase())).length + sum(letters(X), (l) => l.checks.reduce((s, c, i) => s + (E.rate['l' + letters(X).indexOf(l) + '.' + i] ? c[0] : 0), 0));
  return X.sprechen.reduce((s, _, i) => s + (E.rate['s' + i] || 0), 0);
}
const rated = () => E.part === 'sprechen' ? X.sprechen.every((_, i) => E.rate['s' + i] !== undefined) : true;
function draw() {
  const auto = E.part === 'hoeren' || E.part === 'lesen', next = E.all && ORDER[ORDER.indexOf(E.part) + 1];
  $('#view').innerHTML = `${head()}${E.done ? `<div class="card" style="background:var(--yel)" role="status"><p class="stat" id="escore">${n(score())}/${n(maxOf(E.part))}</p><p>${auto ? t('Your answers and the reasons are below.', 'নিচে আপনার উত্তর ও কারণ দেওয়া আছে।') : t('Rate yourself below to finish your score.', 'নম্বর সম্পূর্ণ করতে নিচে নিজেকে মূল্যায়ন করুন।')}</p></div>` : ''}${VW[E.part]()}<div class="foot">${E.done ? `<button class="btn full" data-act="examsave" ${rated() ? '' : 'disabled'}>${next ? t('Save and go to: ' + PARTS[next][0], 'সংরক্ষণ করে পরের অংশ: ' + PARTS[next][1]) : t('Save result', 'ফল সংরক্ষণ করুন')}</button>` : `<button class="btn full" data-act="examdone">${E.part === 'sprechen' ? t('I’ve said everything', 'আমি সব বলেছি') : t('Hand in', 'জমা দিন')}</button>`}</div>`;
  tick(); count();
}
const count = () => document.querySelectorAll('[data-letter]').forEach(l => { const k = +l.dataset.letter, w = $('#wc' + (k || '')), of = letters(X)[k].words || 30; if (!w) return; const c = (l.value.match(/\S+/g) || []).length; w.textContent = t(`${c} of about ${of} words`, `প্রায় ${n(of)}টির মধ্যে ${n(c)}টি শব্দ`); });
function finish() { E.done = true; clearInterval(timer); stop(); draw(); window.scrollTo(0, 0); $('#view h1').focus({ preventScroll: true }); }
export const examActs = {
  examquit() { const lv = E ? E.lv : 'A1'; leaveExam(); location.hash = '#exam/' + lv; },
  exampick(b) { if (E.done) return; E.a[b.dataset.id] = b.dataset.v; b.parentNode.querySelectorAll('.opt').forEach(o => { const on = o === b; o.classList.toggle('sel', on); o.setAttribute('aria-pressed', on); }); },
  examplay(b) { const p = X.hoeren[+b.dataset.p], id = p.id + b.dataset.i; if (!E.done) { if ((E.played[id] || 0) >= p.plays) return; E.played[id] = (E.played[id] || 0) + 1; const left = p.plays - E.played[id]; b.innerHTML = ic('play', 18) + (left < 1 ? t('Played', 'শোনা শেষ') : t(`Play (${left} left)`, `শুনুন (${n(left)} বার বাকি)`)); b.disabled = left < 1; } sequence(turns(p, b.dataset.i).map(x => [x[1], 'de']), null, 400); },
  examdone() { finish(); },
  examrate(b) { E.rate[b.dataset.id] = +b.dataset.v; const y = scrollY; draw(); window.scrollTo(0, y); },
  lkey(b) { const i = $('#letter' + (+b.dataset.l || '')), s = i.selectionStart; i.setRangeText(b.dataset.k, s, i.selectionEnd, 'end'); i.focus(); E.texts[i.dataset.letter] = i.value; count(); },
  examsave() { S.exam.push({ date: today(), part: E.part, score: score(), max: maxOf(E.part), lv: E.lv }); const nx = E.all && ORDER[ORDER.indexOf(E.part) + 1]; const ok = save(); const lv = E.lv; if (nx) startExam(nx, true, lv); else { leaveExam(); location.hash = '#exam/' + lv; toast(ok ? t('Result saved', 'ফল সংরক্ষিত হয়েছে') : t('Could not save on this device', 'এই ডিভাইসে সংরক্ষণ করা যায়নি')); } }
};
document.addEventListener('input', e => { if (!E) return; if (e.target.dataset.letter) { E.texts[e.target.dataset.letter] = e.target.value; count(); } if (e.target.dataset.formI) E.form[e.target.dataset.formI] = e.target.value; if (e.target.dataset.rate) { E.rate[e.target.dataset.rate] = e.target.checked; $('#escore').textContent = `${n(score())}/${n(maxOf(E.part))}`; } });
