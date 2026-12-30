// The lesson player: one exercise at a time, with feedback, and wrong answers coming back at the end.
import { units, wordById, A1words, grammar } from './content.js';
import { S, save, log, miss, learned, today } from './store.js';
import { esc, t, n, ic, shape, wordHtml, subs, help, snd, voices3, de, shuffle, spoken, subToggles } from './ui.js';
import { say, sequence, stop, listen, match, Recognition } from './audio.js';
const $ = s => document.querySelector(s);

// ---- which exercises a lesson has ----
export const LESSONS = [
  { k: 'wA', en: 'Words 1', bn: 'শব্দ ১', min: 8 }, { k: 'sA', en: 'Sentences 1', bn: 'বাক্য ১', min: 7 }, { k: 'wB', en: 'Words 2', bn: 'শব্দ ২', min: 8 },
  { k: 'sB', en: 'Sentences 2', bn: 'বাক্য ২', min: 7 }, { k: 'sp', en: 'Speak', bn: 'কথা বলা', min: 5 }, { k: 'st', en: 'Story', bn: 'গল্প', min: 6 }, { k: 'ck', en: 'Unit check', bn: 'ইউনিট যাচাই', min: 5 } ];
const lessonSub = { wA: ['10 new words', '১০টি নতুন শব্দ'], wB: ['10 more words', 'আরও ১০টি শব্দ'], sA: ['Grammar tip and building sentences', 'ব্যাকরণ ও বাক্য গঠন'], sB: ['Second grammar tip and more sentences', 'দ্বিতীয় ব্যাকরণ ও আরও বাক্য'], sp: ['Say your part of a talk', 'কথোপকথনে নিজের অংশ বলুন'], st: ['Read, listen and answer', 'পড়ুন, শুনুন ও উত্তর দিন'], ck: ['A mix of everything', 'সবকিছুর মিশ্রণ'] };
export const lessonTitle = k => { const l = LESSONS.find(l => l.k === k); return t(l.en, l.bn); };
export const lessonDesc = k => t(...lessonSub[k]);
export const doneKey = (u, k) => `u${u}-${k}`;
export const nextLesson = () => { const at = units.findIndex(u => u.level === S.set.level); for (const u of units.slice(Math.max(0, at))) for (const l of LESSONS) if (!S.done[doneKey(u.n, l.k)]) return { u, l }; return null; };

const X = {
  intro: w => ({ id: 'in:' + w.id, type: 'intro', w }),
  art: w => ({ id: 'art:' + w.id, type: 'art', w }),
  mean: w => ({ id: 'mean:' + w.id, type: 'mean', w }),
  hear: w => ({ id: 'hear:' + w.id, type: 'hear', w }),
  type: w => ({ id: 'type:' + w.id, type: 'type', w }),
  gap: (u, i) => ({ id: `gap:${u.n}-${i}`, type: 'gap', g: u.gaps[i] }),
  tile: (u, i) => ({ id: `tile:${u.n}-${i}`, type: 'tile', s: u.sentences[i] }),
  tip: (u, i) => ({ id: `tip:${u.n}-${i}`, type: 'tip', tip: u.tips[i] }),
  gr: (g, i) => ({ id: `gr:${g.id}-${i}`, type: 'gap', g: g.gaps[i] })
};
const hasArt = w => w.art && !w.onlyPlural && !w.twoArt;
export function wordSteps(words) {
  const out = [];
  for (let i = 0; i < words.length; i += 5) {
    const p = words.slice(i, i + 5);
    out.push(...p.map(X.intro), ...shuffle(p.filter(hasArt)).slice(0, 4).map(X.art), ...shuffle([...p.slice(0, 3).map(X.mean), ...p.slice(3).map(X.hear)]));
  }
  return [...out, ...shuffle(words).slice(0, 5).map(X.type)];
}
export function lessonSteps(u, k) {
  const a = [0, 1, 2, 3], b = [4, 5, 6, 7], mix = i => i.flatMap(j => [X.gap(u, j), X.tile(u, j)]);
  if (k === 'wA') return wordSteps(u.words.slice(0, 10)); if (k === 'wB') return wordSteps(u.words.slice(10));
  if (k === 'sA') return [X.tip(u, 0), ...mix(a)]; if (k === 'sB') return [X.tip(u, 1), ...mix(b)];
  if (k === 'sp') return u.dialog.turns.map((x, i) => ({ id: `sp:${u.n}-${i}`, type: x.me ? 'speak' : 'turn', x, i, u }));
  if (k === 'st') return [{ id: `st:${u.n}`, type: 'read', u }, ...u.story.q.map((q, i) => ({ id: `q:${u.n}-${i}`, type: 'q', q, u }))];
  const w = shuffle(u.words);
  return shuffle([...w.filter(hasArt).slice(0, 3).map(X.art), ...w.slice(0, 3).map(X.hear), ...w.slice(3, 6).map(X.type), ...shuffle([...a, ...b]).slice(0, 3).map(i => X.gap(u, i)), ...shuffle([...a, ...b]).slice(0, 3).map(i => X.tile(u, i))]);
}
export const grammarSteps = g => g.gaps.map((_, i) => X.gr(g, i));
export function fromId(id) {
  const [k, r] = id.split(/:(.*)/), [a, b] = [r?.replace(/-\d+$/, ''), +(r?.match(/\d+$/) || [])[0]];
  if (['art', 'mean', 'hear', 'type'].includes(k)) return wordById[r] && (k !== 'art' || hasArt(wordById[r])) ? X[k](wordById[r]) : null;
  if (k === 'gap' || k === 'tile') { const u = units[a - 1]; return u && u[k === 'gap' ? 'gaps' : 'sentences'][b] ? X[k](u, b) : null; }
  if (k === 'gr') { const g = grammar.find(g => g.id === a); return g && g.gaps[b] ? X.gr(g, b) : null; }
  return null;
}
export const missLabel = id => { const e = fromId(id); if (!e) return ''; return e.w ? (e.type === 'art' ? `<b>${t('Article', 'আর্টিকেল')}</b> · ${wordHtml(e.w)}` : wordHtml(e.w)) : e.type === 'gap' ? de(e.g.s) : de(e.s.text); };

// ---- article rules ----
export function artRule(w) {
  const m = w.de.match(/(ung|heit|keit|schaft|ion|tät)$/); if (m && w.art === 'die') return [`Words ending in -${m[1]} are always die.`, `-${m[1]} দিয়ে শেষ হওয়া শব্দ সবসময় die।`];
  const c = w.de.match(/(chen|lein)$/); if (c && w.art === 'das') return [`Words ending in -${c[1]} are always das.`, `-${c[1]} দিয়ে শেষ হওয়া শব্দ সবসময় das।`];
  if (/in$/.test(w.de) && w.art === 'die' && /female/.test(w.en)) return ['Words for women ending in -in are always die.', 'নারীদের বোঝানো -in যুক্ত শব্দ সবসময় die।'];
  if (/e$/.test(w.de) && w.art === 'die') return ['Most words ending in -e are die.', '-e দিয়ে শেষ হওয়া বেশির ভাগ শব্দ die।'];
  const p = { der: ['blue square', 'নীল চারকোনা'], die: ['red circle', 'লাল বৃত্ত'], das: ['green triangle', 'সবুজ ত্রিভুজ'] }[w.art];
  return [`No rule here. Picture it together with a ${p[0]}.`, `এখানে কোনো নিয়ম নেই। মনে মনে শব্দটিকে একটি ${p[1]}-এর সঙ্গে ভাবুন।`];
}

// ---- player ----
let P = null;
const near = w => { const u = units[w.unit - 1], pool = u.words.includes(w) ? u.words : A1words.filter(x => x.unit === w.unit); return pool; };
function options(w, field) { const seen = new Set([w[field]]), o = []; for (const x of shuffle([...shuffle(near(w).filter(x => !!x.art === !!w.art)), ...shuffle(near(w)), ...shuffle(A1words).slice(0, 20)])) { if (o.length === 2) break; if (!seen.has(x[field]) && x.en !== w.en && x.bn !== w.bn) { seen.add(x[field]); o.push(x); } } return shuffle([w, ...o]); }

export function play({ steps, title, exit, finish }) {
  P = { steps: steps.slice(), i: 0, title, exit, finish, ok: 0, total: 0, st: {}, again: new Set() };
  document.body.classList.add('focus'); show();
}
export const leave = () => { P = null; stop(); };
export const active = () => !!P;
// While a question is open, a tapped word is only spoken: its meaning or article could give the answer away.
export const open = () => !!P && !P.st.done && !['intro', 'tip', 'turn', 'speak', 'read'].includes(cur().type);
export const answered = () => !!P && P.st.done;
const cur = () => P.steps[P.i];
const canSay = () => S.set.auto;
function frame(body, foot = '') {
  $('#view').innerHTML = `<div class="top"><button class="ib" data-act="quit" aria-label="${t('Leave lesson', 'পাঠ থেকে বের হন')}">${ic('close', 24)}</button><div class="prog" role="progressbar" aria-label="${t('Progress', 'অগ্রগতি')}" aria-valuemin="0" aria-valuemax="${P.steps.length}" aria-valuenow="${P.i}"><i style="width:${100 * P.i / P.steps.length}%"></i></div></div><div class="stage">${body}</div>${foot}`;
}
const contBtn = (label) => `<div class="foot"><button class="btn full" data-act="next">${label || t('Next', 'পরেরটি')} ${ic('next', 20)}</button></div>`;
const H = s => `<h1 style="font-size:24px" tabindex="-1">${s}</h1>`;
const optBtn = (i, html, cls = '') => `<button class="opt ${cls}" data-act="pick" data-i="${i}"><span class="k" aria-hidden="true">${i + 1}</span><span>${html}</span></button>`;
const keys = () => `<div class="keys" aria-label="${t('Special letters', 'বিশেষ অক্ষর')}">${['ä', 'ö', 'ü', 'ß'].map(k => `<button type="button" data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`;

function show() {
  if (P.i >= P.steps.length) return end();
  const e = cur(); P.st = { done: false }; V[e.type](e); window.scrollTo(0, 0);
  const f = $('#view h1'); if (f) f.focus({ preventScroll: true });
}
const V = {
  intro(e) { const w = e.w;
    frame(`<p class="mut b">${t('New word', 'নতুন শব্দ')}</p><div class="card col g20" style="padding:26px 22px"><div class="row sp"><h1 class="big" tabindex="-1">${wordHtml(w, 26)}</h1>${snd(w.full)}</div>
      <div class="col g6">${S.set.subEn || !S.set.subBn ? `<div class="row g6" lang="en" style="font-size:20px">${esc(w.en)}${snd(spoken(w.en), 'en')}</div>` : ''}${S.set.subBn ? `<div class="row g6" lang="bn" style="font-size:20px">${esc(w.bn)}${snd(w.bn, 'bn')}</div>` : ''}</div>
      ${w.plural ? `<div class="row g6 mut">${t('Plural', 'বহুবচন')}: <span lang="de" style="color:var(--ink)"><b>die</b> ${esc(w.plural)}</span>${snd('die ' + w.plural)}</div>` : w.onlyPlural ? `<p class="mut">${t('Only used in the plural', 'শুধু বহুবচনে ব্যবহার হয়')}</p>` : ''}
      ${w.ex ? `<div style="border-top:1px solid var(--line);padding-top:16px"><div class="row sp"><span lang="de" class="b" style="font-size:18px">${esc(w.ex)}</span>${snd(w.ex)}</div>${subs({ en: w.exEn, bn: w.exBn })}</div>` : ''}</div>`, contBtn());
    if (canSay()) say(w.full); },
  art(e) { const w = e.w;
    frame(`${H(t('der, die or das?', 'der, die নাকি das?'))}<div class="row"><span class="big" lang="de">${esc(w.de)}</span></div><p class="mut">${help(w)}</p><div class="genders">${['der', 'die', 'das'].map((g, i) => `<button class="opt g-${g}" data-act="pick" data-i="${i}">${shape(g, 26)}<b lang="de">${g}</b></button>`).join('')}</div>`);
    P.st.right = ['der', 'die', 'das'].indexOf(w.art); P.st.after = () => [...artRule(w), w.full]; },
  mean(e) { const w = e.w, o = options(w, 'en');
    frame(`${H(t('What does it mean?', 'এর মানে কী?'))}<div class="row"><span class="big">${wordHtml(w, 24)}</span>${snd(w.full)}</div><div class="opts">${o.map((x, i) => optBtn(i, help(x))).join('')}</div>`);
    P.st.right = o.indexOf(w); P.st.after = () => [`${w.full} = ${w.en}`, `${w.full} = ${w.bn}`, w.full]; if (canSay()) say(w.full); },
  hear(e) { const w = e.w, o = options(w, 'de');
    frame(`${H(t('What do you hear?', 'আপনি কী শুনছেন?'))}<div class="row" style="justify-content:center;padding:12px">${snd(w.full, 'de', 'big')}</div><div class="opts">${o.map((x, i) => optBtn(i, de(x.full))).join('')}</div>`);
    P.st.right = o.indexOf(w); P.st.after = () => [`${w.full} = ${w.en}`, `${w.full} = ${w.bn}`, w.full]; say(w.full); },
  type(e) { const w = e.w;
    frame(`${H(t('Write it in German', 'জার্মানে লিখুন'))}<p class="big">${help(w)}</p>${w.art ? `<p class="mut">${t('Write the article too.', 'আর্টিকেলসহ লিখুন।')}</p>` : ''}<form class="col" data-form="type"><label class="vh" for="ans">${t('Your answer', 'আপনার উত্তর')}</label><input id="ans" class="inp" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">${keys()}</form>`, `<div class="foot"><button class="btn full" data-act="checktype">${t('Check', 'যাচাই করুন')}</button></div>`);
    $('#ans').focus({ preventScroll: true }); },
  gap(e) { const o = shuffle([e.g.a, ...e.g.o]);
    frame(`${H(t('Which word fits?', 'কোন শব্দটি বসবে?'))}<p class="big" lang="de" style="font-size:26px;line-height:1.5">${esc(e.g.s).replace('___', '<span class="slot v" style="min-width:90px;display:inline-block;line-height:40px">&nbsp;</span>')}</p><div class="opts">${o.map((x, i) => optBtn(i, de(x))).join('')}</div>`);
    P.st.right = o.indexOf(e.g.a); P.st.after = () => [e.g.why.en, e.g.why.bn, e.g.s.replace('___', e.g.a).replace(/ \(.*?\)/g, '')]; },
  tile(e) { P.st.order = shuffle(e.s.chunks.map((_, i) => i)); if (P.st.order.every((x, i) => x === i)) P.st.order.reverse(); P.st.picks = []; tileView(e); },
  tip(e) { const x = e.tip;
    frame(`<p class="mut b">${t('Grammar', 'ব্যাকরণ')}</p><h1 tabindex="-1">${esc(t(x.title, x.titleBn))}</h1><p style="font-size:18px">${esc(t(x.text, x.textBn))}</p><div class="card list" style="padding:4px 18px">${x.ex.map(tipEx).join('')}</div><p class="mut sm">${x.ex.some(z => z.chunks.some(c => c.verb)) ? t('The rounded shape marks the verb.', 'গোল আকৃতি দিয়ে ক্রিয়া দেখানো হয়েছে।') : ''}</p>`, contBtn(t('Practise', 'অনুশীলন করুন'))); },
  turn(e) { frame(`${H(esc(t(e.u.dialog.title, e.u.dialog.titleBn)))}${chat(e)}`, contBtn()); if (canSay()) say(e.x.de); },
  speak(e) { frame(`${H(t('Now it’s your turn', 'এবার আপনার পালা'))}${chat(e, true)}<div class="col" id="spk" style="align-items:center;padding:8px">${speakBox()}</div>`); },
  read(e) { frame(`${readerHtml(e.u.story, 'story')}`, contBtn(t('Answer 3 questions', '৩টি প্রশ্নের উত্তর দিন'))); },
  q(e) { const q = e.q;
    frame(`${H(de(q.q))}<p class="mut">${help(q)}</p><div class="opts">${q.o.map((x, i) => optBtn(i, de(x))).join('')}</div>`);
    P.st.right = q.a; P.st.after = () => ['The answer is: ' + q.o[q.a], 'উত্তর হলো: ' + q.o[q.a], '']; }
};
export const chunksHtml = c => c.map((x, i) => { const s = i ? x.t : x.t[0].toUpperCase() + x.t.slice(1); return x.verb ? `<span class="vb">${esc(s)}</span>` : esc(s); }).join(' ');
const tipEx = z => `<div class="tipx"><div class="b" lang="de" style="font-size:18px">${z.chunks.some(c => c.verb) ? chunksHtml(z.chunks) : esc(z.de.replace(/^(ich|du|er|sie|es|wir|ihr) /, x => x[0].toUpperCase() + x.slice(1)))}</div>${/^(der|die|das) /.test(z.en) ? `<div lang="de">${esc(z.en)}</div>${S.set.subBn ? `<div class="sub" lang="bn">${esc(z.bn)}</div>` : ''}` : subs(z)}</div>`;
export const tipCard = x => `<div class="col"><h3>${esc(t(x.title, x.titleBn))}</h3><p>${esc(t(x.text, x.textBn))}</p><div class="card list" style="padding:4px 18px">${x.ex.map(tipEx).join('')}</div></div>`;
const chat = (e, mine) => { const T = e.u.dialog.turns; return `<div class="col">${T.slice(Math.max(0, e.i - 2), e.i + 1).map((x, j, a) => `<div class="turn ${x.me ? 'me' : ''}" ${j === a.length - 1 ? '' : 'style="opacity:.65"'}><div class="row sp"><span lang="de" class="b">${esc(x.de)}</span>${snd(x.de)}</div>${subs(x)}</div>`).join('')}</div>`; };
const speakBox = () => Recognition ? `<button class="ib big" data-act="mic" aria-label="${t('Speak', 'বলুন')}">${ic('mic', 36)}</button><p class="b">${t('Tap and say the yellow line', 'চাপ দিয়ে হলুদ বাক্যটি বলুন')}</p><button class="btn gh sml" data-act="selfspeak">${t('I can’t use the microphone now', 'এখন মাইক্রোফোন ব্যবহার করতে পারছি না')}</button>`
  : selfBox(t('This browser can’t check speech. Say the line out loud, listen, and compare.', 'এই ব্রাউজার উচ্চারণ যাচাই করতে পারে না। জোরে বলুন, শুনুন ও মিলিয়ে দেখুন।'));
const selfBox = m => `<p class="c">${m}</p><div class="row wrap" style="justify-content:center"><button class="btn gh sml" data-act="selfno">${t('Once more', 'আরেকবার')}</button><button class="btn sml" data-act="next">${t('I said it well', 'ভালো বলেছি')}</button></div>`;
function tileView(e) {
  const s = P.st, full = s.picks.length === e.s.chunks.length;
  const verbs = e.s.chunks.map(c => c.verb);
  frame(`${H(t('Build the sentence', 'বাক্যটি তৈরি করুন'))}<p style="font-size:20px">${help(e.s)}</p>
   <div class="slots">${e.s.chunks.map((_, i) => { const p = s.picks[i], w = p === undefined ? '' : e.s.chunks[p].t; return `<button class="slot ${w ? 'f' : ''} ${verbs[i] ? 'v' : ''}" data-act="untile" data-i="${i}" aria-label="${w ? t('Remove', 'সরান') + ' ' + esc(w) : t('Empty place', 'খালি জায়গা') + ' ' + n(i + 1)}" lang="de">${w ? esc(i ? w : w[0].toUpperCase() + w.slice(1)) : '&nbsp;'}${w && i === e.s.chunks.length - 1 ? e.s.end : ''}</button>`; }).join('')}</div>
   <p class="mut sm">${t('The rounded places are for verbs.', 'গোল জায়গাগুলো ক্রিয়ার জন্য।')}</p>
   <div class="tiles">${s.order.map(i => `<button class="tile" data-act="tile" data-i="${i}" ${s.picks.includes(i) ? 'disabled' : ''} lang="de">${esc(e.s.chunks[i].t)}</button>`).join('')}</div>`,
   s.done ? '' : `<div class="foot"><button class="btn full" data-act="checktile" ${full ? '' : 'disabled'}>${t('Check', 'যাচাই করুন')}</button></div>`);
}
const WORDS_OK = ['Richtig!', 'Genau!', 'Super!', 'Sehr gut!'];
function answer(right, en, b, speak, almost) {
  const e = cur(); if (P.st.done) return; P.st.done = true; P.total++;
  if (right) P.ok++; log(right); if (fromId(e.id)) miss(e.id, right);
  if (!right && !e.retry) P.steps.push({ ...e, retry: true });
  save(); document.querySelectorAll('.foot').forEach(x => x.remove());
  $('#view').insertAdjacentHTML('beforeend', `<div class="fb ${right ? 'ok' : 'no'}" role="status"><div><strong class="t" ${right ? 'lang="de"' : ''}>${right ? (almost || WORDS_OK[P.total % 4]) : t('Not yet', 'এখনো হয়নি')}</strong><p>${esc(t(en, b))}</p></div>${speak ? `<div class="row g6"><span class="b grow" lang="de">${esc(speak)}</span>${snd(speak)}</div>` : ''}<button class="btn full" data-act="next">${t('Next', 'পরেরটি')} ${ic('next', 20)}</button></div>`);
  $('.fb .btn').focus({ preventScroll: true }); if (speak && canSay()) say(speak);
}
function end() {
  const p = P, pc = p.total ? Math.round(100 * p.ok / p.total) : 100; const extra = p.finish ? p.finish(p) : ''; save(); stop(); P = null;
  $('#view').innerHTML = `<div class="stage" style="justify-content:center;align-items:center;text-align:center"><div class="row g6">${shape('der', 40)}${shape('die', 40)}${shape('das', 40)}</div><h1 tabindex="-1">${t('Well done!', 'দারুণ!')}</h1><p style="font-size:18px">${esc(p.title)}</p>${p.total ? `<p>${t(`${p.ok} of ${p.total} answers right (${pc}%)`, `${n(p.total)}টির মধ্যে ${n(p.ok)}টি ঠিক (${n(pc)}%)`)}</p>` : ''}${extra || ''}<a class="btn" href="${p.exit}">${t('Continue', 'এগিয়ে যান')} ${ic('next', 20)}</a></div>`;
  $('#view h1').focus();
}
const typed = s => s.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
export function checkType(input, want) { // 2 = exact, 1 = small slip, 0 = wrong
  const a = typed(input); if (a === want) return 2;
  const f = x => x.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss'); return f(a) === f(typed(want)) ? 1 : 0;
}
export const drillActs = {
  next() { if (!P) return; stop(); if (cur().type === 'intro') learned(cur().w.id); P.i++; show(); },
  quit() { const x = P ? P.exit : '#today'; leave(); location.hash = x; },
  pick(b) { if (!P || P.st.done) return; const i = +b.dataset.i, r = P.st.right, o = document.querySelectorAll('[data-act=pick]'); o[r].classList.add('ok'); if (i !== r) o[i].classList.add('no'); const g = cur().g; if (g) $('.slot').textContent = g.a; const [en, bb, sp] = P.st.after(); answer(i === r, en, bb, sp); },
  key(b) { const i = $('#ans') || document.activeElement; const s = i.selectionStart; i.setRangeText(b.dataset.k, s, i.selectionEnd, 'end'); i.focus(); },
  checktype() { const i = $('#ans'); if (!P || P.st.done || !i.value.trim()) return i && i.focus(); const w = cur().w, r = checkType(i.value, w.full); i.readOnly = true;
    const noArt = !r && w.art && checkType(i.value, w.de);
    answer(r > 0, r === 1 ? 'Watch the capital letters and ä, ö, ü, ß.' : noArt ? 'Right word, but the article is missing.' : `${w.full} = ${w.en}`, r === 1 ? 'বড় হাতের অক্ষর ও ä, ö, ü, ß খেয়াল করুন।' : noArt ? 'শব্দ ঠিক, কিন্তু আর্টিকেল নেই।' : `${w.full} = ${w.bn}`, w.full, r === 1 ? t('Almost perfect!', 'প্রায় নিখুঁত!') : ''); },
  tile(b) { if (P.st.done) return; const i = +b.dataset.i; P.st.picks.push(i); tileView(cur()); say(cur().s.chunks[i].t); },
  untile(b) { if (P.st.done || P.st.picks[+b.dataset.i] === undefined) return; P.st.picks.splice(+b.dataset.i, 1); tileView(cur()); },
  checktile() { const e = cur(), c = e.s.chunks, txt = P.st.picks.map(i => c[i].t).join(' '), full = txt[0].toUpperCase() + txt.slice(1) + e.s.end, ok = full === e.s.text || e.s.alt.includes(full);
    const vi = c.findIndex(x => x.verb), first = c[P.st.picks[vi]];
    const why = ok ? [e.s.en, e.s.bn] : !first.verb || first.t !== c[vi].t ? [vi === 0 ? 'In this sentence the verb comes first.' : 'Put the verb in second place.', vi === 0 ? 'এই বাক্যে ক্রিয়া প্রথমে বসে।' : 'ক্রিয়াটি দ্বিতীয় স্থানে বসান।'] : ['Compare your sentence with this one.', 'আপনার বাক্যটি এটার সঙ্গে মিলিয়ে দেখুন।'];
    answer(ok, why[0], why[1], ok ? full : e.s.text); },
  async mic(b) { const e = cur(); stop(); const heard = await listen(on => { b.classList.toggle('on', on); const p = b.nextElementSibling; if (p && on) p.textContent = t('Listening …', 'শুনছি …'); }); if (!P || cur() !== e || P.st.done) return;
    if (heard === null) return ($('#spk').innerHTML = selfBox(t('Speech checking isn’t available right now. Say the line, listen, and compare.', 'এখন উচ্চারণ যাচাই করা যাচ্ছে না। বাক্যটি বলুন, শুনুন ও মিলিয়ে দেখুন।')));
    if (!heard.length) { b.nextElementSibling.textContent = t('I heard nothing. Try once more.', 'কিছু শোনা যায়নি। আবার চেষ্টা করুন।'); return; }
    const m = match(heard, e.x.de);
    if (m >= .6) answer(true, `I understood ${Math.round(m * 100)}% of the words.`, `${n(Math.round(m * 100))}% শব্দ বোঝা গেছে।`, e.x.de);
    else $('#spk').innerHTML = `<p>${t('I heard:', 'শুনেছি:')} ${de(heard[0])}</p>` + selfBox(t('Listen to the line and try again.', 'বাক্যটি শুনে আবার চেষ্টা করুন।')); },
  selfspeak() { $('#spk').innerHTML = selfBox(t('Say the line out loud, listen, and compare.', 'জোরে বলুন, শুনুন ও মিলিয়ে দেখুন।')); },
  selfno() { $('#spk').innerHTML = speakBox(); say(cur().x.de); }
};
export function drillKey(ev) {
  if (!P) return false; if (ev.target.matches('input,textarea') && ev.key !== 'Enter') return false;
  if (/^[1-3]$/.test(ev.key) && !P.st.done) { const b = document.querySelectorAll('[data-act=pick]')[ev.key - 1]; if (b) { b.click(); return true; } }
  if (ev.key === 'Enter' && !ev.target.closest('button,a')) { const b = $('.fb .btn') || $('.foot .btn'); if (b && !b.disabled) { b.click(); return true; } }
  return false;
}

// ---- story reader (used by lessons and books) ----
export let reading = null;
export function readerHtml(s, kind) {
  reading = s;
  return `<h1 lang="de" tabindex="-1">${esc(s.title)}</h1>${s.en ? `<p class="mut">${help(s)}</p>` : ''}<div class="col g6"><b class="sm">${t('Subtitles', 'সাবটাইটেল')}</b>${subToggles()}</div><div class="col g6"><b class="sm">${t('Listen to the whole story', 'পুরো গল্প শুনুন')}</b><div class="row wrap g6"><button class="btn gh sml" data-act="playall" data-lang="de">${ic('play', 18)}${t('German', 'জার্মান')}</button><button class="btn gh sml" data-act="playall" data-lang="en">${ic('play', 18)}${t('English', 'ইংরেজি')}</button><button class="btn gh sml" data-act="playall" data-lang="bn">${ic('play', 18)}${t('Bangla', 'বাংলা')}</button><button class="btn gh sml" data-act="stopall">${ic('stop', 18)}${t('Stop', 'থামান')}</button></div></div>
  <p class="mut sm">${t('Tap a word to hear it and see its meaning.', 'শুনতে ও অর্থ দেখতে যেকোনো শব্দে চাপ দিন।')}</p><div class="card" style="padding:10px 6px">${s.lines.map((l, i) => `<div class="line" data-line="${i}"><div class="grow"><div class="de" lang="de">${tokens(l.de)}</div>${subs(l)}</div>${snd(l.de)}</div>`).join('')}</div>`;
}
const tokens = s => s.split(/([A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé]+)*)/).map((p, i) => i % 2 ? `<span class="tok" role="button" tabindex="0" data-tok="${esc(p)}">${p}</span>` : esc(p)).join('');
export function playAll(lang) { sequence(reading.lines.map(l => [l[lang], lang]), i => { document.querySelectorAll('.line').forEach(x => x.classList.toggle('on', +x.dataset.line === i)); const l = document.querySelector('.line.on'); if (l) l.scrollIntoView({ block: 'nearest' }); }, lang === 'de' ? 650 : 350); }
// Redraws the current story after a subtitle switch.
export function refresh() { if (P && cur().type === 'read') { const y = scrollY; stop(); show(); window.scrollTo(0, y); } }
