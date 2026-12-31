import { units, packs, wordById, A1words, grammar, books } from './content.js';
import levels from '../content/levels.js';
import B from '../content/basics.js';
import { S, save, reset, exportText, importText, log, learned, due, grade, nextGap, today, addDays, daysUntil } from './store.js';
import { esc, t, n, bn, ic, shape, logo, wordHtml, subs, help, snd, voices3, subToggles, de, art, toast, shuffle, spoken } from './ui.js';
import { byPerson, say, stop, loadIndex, packFiles, packUrl, Recognition } from './audio.js';
import * as D from './drills.js';
import { tokenGloss } from './gloss.js';
import { tapWords } from './tap.js';
import * as EX from './examview.js';
import * as PDF from './pdfview.js';
const $ = s => document.querySelector(s), view = $('#view');
const rows = s => s.trim().split('\n').map(l => l.split('|'));

// ---- frame ----
const TABS = [['today', 'Today', 'আজ'], ['learn', 'Learn', 'শেখা'], ['words', 'Words', 'শব্দ'], ['books', 'Stories', 'গল্প', 'stories'], ['exam', 'Exam', 'পরীক্ষা']];
const TAB_OF = { unit: 'learn', level: 'learn', grammar: 'learn', pack: 'words', sounds: 'words', story: 'books', book: 'books', pdf: 'books', mistakes: 'today', progress: '', credits: '' };
function chrome(r) {
  const on = TAB_OF[r] ?? r, a = ([k, en, b, i], m) => `<a href="#${k}" ${k === on ? 'aria-current="page"' : ''}>${m ? `<span>${ic(i || k, 20)}</span>` : ic(i || k, 21)}${t(en, b)}</a>`;
  $('#tabs').innerHTML = TABS.map(x => a(x, 1)).join('');
  $('#side').innerHTML = `<div style="padding:0 10px">${logo}</div><nav aria-label="Main">${TABS.map(x => a(x)).join('')}<a href="#progress" ${r === 'progress' ? 'aria-current="page"' : ''}>${ic('me', 21)}${t('Progress and settings', 'অগ্রগতি ও সেটিংস')}</a></nav>`;
  document.documentElement.lang = S.set.lang || 'en';
}
const back = (h, l) => `<a class="row g6 b sm" href="#${h}" style="text-decoration:none;min-height:44px;align-self:flex-start">${ic('back', 18)}${l}</a>`;
const T1 = (s, p) => `<div class="col g6"><h1 tabindex="-1">${s}</h1>${p ? `<p class="mut">${p}</p>` : ''}</div>`;
const uTitle = u => esc(t(u.title, u.titleBn));
const uDone = u => D.LESSONS.filter(l => S.done[D.doneKey(u.n, l.k)]).length;
const finishLesson = (u, k) => () => { S.done[D.doneKey(u, k)] = today(); if (k === 'st') S.read['u' + u] = today(); return ''; };
const min = m => t(`${m} min`, `${n(m)} মিনিট`);

const startUnit = () => (units.find(u => u.level === S.set.level) || units[0]).n; // lessons before the chosen level are not in the plan
// ---- today ----
function plan() {
  const d0 = today(), out = [], rev = due().length, count = { 15: 1, 25: 2, 40: 3 }[S.set.mins], revDone = S.days[d0]?.rev || 0;
  const mc = Object.keys(S.miss).filter(D.fromId).length;
  if (rev) out.push({ s: 'todo', h: '#review', t: t(rev === 1 ? 'Review 1 word' : `Review ${Math.min(rev, 20)} words`, `${n(Math.min(rev, 20))}টি শব্দ ঝালাই করুন`), d: t('Words you are about to forget', 'যেসব শব্দ ভুলে যাওয়ার সময় হয়েছে'), m: Math.max(2, Math.round(Math.min(rev, 20) / 4)) });
  else if (revDone) out.push({ s: 'done', h: '#words', t: t('Review words', 'শব্দ ঝালাই'), d: t(`${revDone} words done`, `${n(revDone)}টি শব্দ শেষ`), m: 0 });
  const doneToday = [], todo = [];
  for (const u of units) for (const l of D.LESSONS) { const at = S.done[D.doneKey(u.n, l.k)]; if (u.n < startUnit() && at !== d0) continue; if (at === d0) doneToday.push([u, l]); else if (!at) todo.push([u, l]); }
  for (const [u, l] of doneToday.slice(-count)) out.push({ s: 'done', h: `#unit/${u.n}`, t: `${uTitle(u)}: ${D.lessonTitle(l.k)}`, d: D.lessonDesc(l.k), m: 0 });
  for (const [u, l] of todo.slice(0, Math.max(0, count - doneToday.length))) out.push({ s: 'todo', h: `#lesson/${u.n}/${l.k}`, t: `${uTitle(u)}: ${D.lessonTitle(l.k)}`, d: D.lessonDesc(l.k), m: l.min });
  if (mc >= 3) out.push({ s: 'todo', h: '#fix', t: t('Fix your mistakes', 'ভুলগুলো ঠিক করুন'), d: t(`${mc} to practise`, `${n(mc)}টি অনুশীলনের বাকি`), m: 3 });
  if (!todo.length && !doneToday.length) out.push({ s: 'todo', h: '#exam', t: t('Practise for the exam', 'পরীক্ষার অনুশীলন করুন'), d: t('Pick your weakest part', 'সবচেয়ে দুর্বল অংশটি বেছে নিন'), m: 20 });
  const f = out.find(x => x.s === 'todo'); if (f) f.s = 'now';
  return out;
}
const examLine = () => { if (!S.set.exam) return t('Practice exam', 'অনুশীলন পরীক্ষা'); const d = daysUntil(S.set.exam); return d > 1 ? t(`Exam in ${d} days`, `পরীক্ষা ${n(d)} দিন পর`) : d === 1 ? t('Exam tomorrow. Viel Erfolg!', 'আগামীকাল পরীক্ষা। Viel Erfolg!') : d === 0 ? t('Exam today. Viel Erfolg!', 'আজ পরীক্ষা। Viel Erfolg!') : t('Your exam date has passed', 'পরীক্ষার তারিখ পেরিয়ে গেছে'); };
const examLv = () => EX.LEVELS.includes(S.set.level) ? S.set.level : 'A1';
function weakest() { const r = EX.ORDER.map(p => [p, EX.best(p, examLv())]).filter(x => x[1]); if (!r.length) return t('Try a part to see where you stand', 'কোথায় আছেন দেখতে একটি অংশ করে দেখুন'); const w = r.sort((a, b) => a[1].score / a[1].max - b[1].score / b[1].max)[0]; return t('Weakest part now: ' + EX.PARTS[w[0]][0].toLowerCase(), 'এখন সবচেয়ে দুর্বল অংশ: ' + EX.PARTS[w[0]][1]); }
const week = () => { const d = [], lab = bn() ? ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']; for (let i = 6; i >= 0; i--) { const x = addDays(today(), -i), [y, m, a] = x.split('-').map(Number); d.push(`<span><i class="${S.days[x]?.n ? 'y' : ''}"></i>${lab[new Date(y, m - 1, a).getDay()]}<span class="vh">${S.days[x]?.n ? t('practised', 'অনুশীলন হয়েছে') : ''}</span></span>`); } return `<div class="week">${d.join('')}</div>`; };
const R = {
  today() {
    const nx = D.nextLesson(), u = nx ? nx.u : units.at(-1), p = plan(), go = p.find(x => x.s === 'now');
    view.innerHTML = `<section class="hero"><div class="row sp onlym">${logo}<a class="ib" href="#progress" aria-label="${t('Progress and settings', 'অগ্রগতি ও সেটিংস')}">${ic('me', 24)}</a></div><div class="row sp"><div class="grow col g6"><p class="b">${u.level} · ${t('Unit', 'ইউনিট')} ${n(u.no)}</p><h1 tabindex="-1" lang="de">${esc(u.de)}</h1><p class="b">${uTitle(u)}</p></div>${art(u.n)}</div></section>
    <div class="two"><section class="col"><div class="row sp"><h2>${t('Today’s plan', 'আজকের পরিকল্পনা')}</h2><span class="mut sm">${min(p.reduce((s, x) => s + x.m, 0))}</span></div><div class="card" style="padding:8px 18px">${p.map(x => `<a class="step" href="${x.h}"><span class="mark ${x.s}">${x.s === 'done' ? ic('check', 18, 3) : ''}</span><span class="grow"><b style="display:block">${x.t}</b><span class="mut sm">${x.d}</span></span>${x.m ? `<span class="mut sm nw">${min(x.m)}</span>` : ''}</a>`).join('')}</div>
    ${go ? `<a class="btn" href="${go.h}">${Object.keys(S.done).length ? t('Continue', 'এগিয়ে যান') : t('Start', 'শুরু করুন')} ${ic('next', 20)}</a>` : `<p class="card b">${t('Today’s plan is finished. See you tomorrow!', 'আজকের পরিকল্পনা শেষ। কাল আবার দেখা হবে!')} <a href="#learn">${t('Do more', 'আরও করুন')}</a></p>`}</section>
    <section class="col"><a class="card row lift" href="#exam" style="text-decoration:none"><span class="grow"><b style="display:block">${examLine()}</b><span class="mut sm">${weakest()}</span></span>${ic('next', 20)}</a><div class="card col"><h3>${t('Last 7 days', 'গত ৭ দিন')}</h3>${week()}</div>${!S.done['u1-wA'] ? `<a class="card row lift" href="#sounds" style="text-decoration:none"><span class="grow"><b style="display:block">${t('New to German?', 'জার্মানে একদম নতুন?')}</b><span class="mut sm">${t('Start with letters, sounds and numbers', 'অক্ষর, উচ্চারণ ও সংখ্যা দিয়ে শুরু করুন')}</span></span>${ic('next', 20)}</a>` : ''}</section></div>`;
  },
  learn(id) {
    const nx = D.nextLesson(), l = levels.find(x => x.id === id && x.ready) || levels.find(x => x.id === (nx ? nx.u.level : 'A1')), us = units.filter(u => u.level === l.id), gs = grammar.filter(g => (g.level || 'A1') === l.id);
    view.innerHTML = `${T1(t('Your path from A1 to B2', 'A1 থেকে B2 পর্যন্ত আপনার পথ'), t('The levels follow the CEFR, the European standard for language skills.', 'স্তরগুলো ভাষাদক্ষতার ইউরোপীয় মান CEFR অনুযায়ী সাজানো।'))}
    <nav class="seg" aria-label="${t('Levels', 'স্তর')}">${levels.map(x => `<a href="${x.ready ? '#learn/' + x.id : '#level/' + x.id}" ${x === l ? 'aria-current="true"' : ''}>${x.id} ${t(x.en, x.bn)}</a>`).join('')}</nav>
    <p>${t(l.goal, l.goalBn)}</p>${nx && nx.u.level === l.id ? '' : `<button class="btn gh" style="align-self:flex-start" data-act="level" data-l="${l.id}">${t(`Study ${l.id} now`, `এখন ${l.id} পড়ুন`)}</button>`}
    <div class="units">${l.id === 'A1' ? `<a class="unit" href="#sounds"><span class="num" style="font-size:18px" lang="de">ABC</span><span class="grow"><b>${t('Start here: letters, sounds, numbers', 'এখান থেকে শুরু: অক্ষর, উচ্চারণ, সংখ্যা')}</b></span></a>` : ''}
    ${us.map(u => { const d = uDone(u), k = d === 7 ? 'done' : nx && nx.u === u ? 'now' : ''; return `<a class="unit ${k}" href="#unit/${u.n}"><span class="num">${d === 7 ? ic('check', 26, 3) : n(u.no)}</span><span class="grow col g6"><span><b style="display:block">${uTitle(u)}</b><span class="mut sm" lang="de">${esc(u.de)}</span></span><span class="bar" role="img" aria-label="${t(`${d} of 7 lessons done`, `৭টির মধ্যে ${n(d)}টি পাঠ শেষ`)}"><i style="width:${100 * d / 7}%"></i></span></span></a>`; }).join('')}</div>
    ${gs.length ? `<section class="col"><h2>${t(`More grammar for ${l.id}`, `${l.id}-এর আরও ব্যাকরণ`)}</h2><div class="units">${gs.map(g => `<a class="unit" href="#grammar/${g.id}"><span class="grow"><b lang="de" style="display:block">${esc(g.title)}</b><span class="mut sm">${t(`Good after unit ${g.after}`, `ইউনিট ${n(g.after)}-এর পরে ভালো`)}</span></span>${S.done['g-' + g.id] ? ic('check', 20, 3) : ''}</a>`).join('')}</div></section>` : ''}`;
  },
  level(id) {
    const l = levels.find(x => x.id === id && !x.ready); if (!l) return go('learn');
    view.innerHTML = `${back('learn', t('Learn', 'শেখা'))}${T1(`${l.id} ${t(l.en, l.bn)}`, t(l.goal, l.goalBn))}<p class="card" style="background:var(--yelt)">${t(`${l.id} is being written and will open here when it is ready. These are the topics.`, `${l.id} লেখা হচ্ছে, তৈরি হলে এখানেই খুলবে। বিষয়গুলো এই।`)}</p><div class="card list" style="padding:4px 18px">${l.units.map((u, i) => { const [en, b] = u.split('|'); return `<div class="step"><span class="b mut" style="width:28px">${n(i + 1)}</span><span>${esc(t(en, b))}</span></div>`; }).join('')}</div>`;
  },
  async unit(k) {
    const u = units[k - 1]; if (!u) return go('learn'); const nx = D.LESSONS.find(l => !S.done[D.doneKey(u.n, l.k)]);
    view.innerHTML = `${back('learn/' + u.level, t('All units', 'সব ইউনিট'))}<section class="hero" style="margin-top:0;border-radius:10px;margin-left:0;margin-right:0"><div class="row sp"><div class="grow col g6"><p class="b">${u.level} · ${t('Unit', 'ইউনিট')} ${n(u.no)}</p><h1 tabindex="-1">${uTitle(u)}</h1><p lang="de" class="b">${esc(u.de)}</p></div>${art(u.n)}</div></section>
    <div class="two"><section class="col"><h2>${t('Lessons', 'পাঠ')}</h2><div class="card list" style="padding:4px 18px">${D.LESSONS.map(l => { const d = S.done[D.doneKey(u.n, l.k)]; return `<a class="step" href="#lesson/${u.n}/${l.k}"><span class="mark ${d ? 'done' : l === nx ? 'now' : ''}">${d ? ic('check', 18, 3) : ''}</span><span class="grow"><b style="display:block">${D.lessonTitle(l.k)}</b><span class="mut sm">${D.lessonDesc(l.k)}</span></span><span class="mut sm nw">${min(l.min)}</span></a>`; }).join('')}</div>${nx ? `<a class="btn" href="#lesson/${u.n}/${nx.k}">${t('Continue', 'এগিয়ে যান')} ${ic('next', 20)}</a>` : ''}</section>
    <section class="col"><h2>${t('After this unit', 'এই ইউনিটের পরে')}</h2><ul class="card" style="margin:0;padding:16px 18px 16px 36px">${u.can.map(c => `<li style="padding:4px 0">${help(c)}</li>`).join('')}</ul>${u.level === 'A1' ? `<h2>${t('In your books', 'আপনার বইয়ে')}</h2><div id="pages" class="col"></div>` : ''}</section></div>
    <section class="col"><h2>${t('Grammar in this unit', 'এই ইউনিটের ব্যাকরণ')}</h2><div class="two" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))">${u.tips.map(D.tipCard).join('')}</div></section>
    <section class="col"><h2>${t('Words in this unit', 'এই ইউনিটের শব্দ')}</h2>${wordList(u.words)}</section>`;
    if (u.level !== 'A1') return; const h = await PDF.unitPages(u.n); const p = $('#pages'); if (p) p.innerHTML = h;
  },
  lesson(k, l) { const u = units[k - 1]; if (!u || !D.LESSONS.some(x => x.k === l)) return go('learn'); D.play({ steps: D.lessonSteps(u, l), title: `${t(u.title, u.titleBn)}: ${D.lessonTitle(l)}`, exit: `#unit/${u.n}`, finish: finishLesson(u.n, l) }); },
  grammar(id, x) { const g = grammar.find(g => g.id === id); if (!g) return go('learn');
    if (x) return D.play({ steps: D.grammarSteps(g), title: g.title, exit: '#learn', finish: () => { S.done['g-' + g.id] = today(); return ''; } });
    view.innerHTML = `${back('learn', t('Learn', 'শেখা'))}<h1 tabindex="-1" lang="de">${esc(g.title)}</h1><p style="font-size:18px">${esc(t(g.text, g.textBn))}</p><div class="card list" style="padding:4px 18px">${g.ex.map(e => `<div class="tipx"><div class="row sp"><b lang="de" style="font-size:18px">${esc(e.de)}</b>${snd(e.de)}</div>${subs(e)}</div>`).join('')}</div><a class="btn" href="#grammar/${g.id}/go">${t('Practise 5 sentences', '৫টি বাক্য অনুশীলন করুন')} ${ic('next', 20)}</a>`; },
  words() {
    const d = due().length, c = Object.keys(S.cards), strong = c.filter(k => S.cards[k].i >= 7).length;
    view.innerHTML = `${T1(t('Words', 'শব্দ'), t(`${c.length} of ${A1words.length} words started, ${strong} strong`, `${n(A1words.length)}টি শব্দের ${n(c.length)}টি শুরু, ${n(strong)}টি ভালো মনে আছে`))}
    <div class="card row wrap sp" style="background:${d ? 'var(--yel)' : 'var(--card)'}"><div><p class="stat">${n(d)}</p><p>${t(d === 1 ? 'word to review now' : 'words to review now', 'শব্দ এখন ঝালাই করতে হবে')}</p></div>${d ? `<a class="btn" href="#review">${t('Review', 'ঝালাই করুন')} ${ic('next', 20)}</a>` : `<p class="mut sm" style="max-width:300px">${t('New words come back here just before you would forget them.', 'ভুলে যাওয়ার ঠিক আগে নতুন শব্দগুলো এখানে ফিরে আসবে।')}</p>`}</div>
    <div class="units"><a class="unit" href="#sounds"><span class="num" style="font-size:18px" lang="de">ABC</span><span class="grow"><b style="display:block">${t('Letters, sounds, numbers, phrases', 'অক্ষর, উচ্চারণ, সংখ্যা, বাক্যাংশ')}</b><span class="mut sm">${t('Listen and repeat', 'শুনুন ও বলুন')}</span></span></a></div>
    ${[...new Set(packs.map(p => p.level))].map(lv => `<section class="col"><h2>${t(`${lv} words by topic`, `বিষয় অনুযায়ী ${lv} শব্দ`)}</h2><div class="units">${packs.filter(p => p.level === lv).map(p => { const k = p.words.filter(w => S.cards[w.id]).length; return `<a class="unit ${k === p.words.length ? 'done' : ''}" href="#pack/${p.id}"><span class="num" style="font-size:20px">${n(p.words.length)}</span><span class="grow col g6"><b>${esc(t(p.title, p.bn))}</b><span class="bar"><i style="width:${100 * k / p.words.length}%"></i></span></span></a>`; }).join('')}</div></section>`).join('')}
    <section class="col"><h2>${t('Find a word', 'শব্দ খুঁজুন')}</h2><label class="vh" for="q">${t('Search in German, English or Bangla', 'জার্মান, ইংরেজি বা বাংলায় খুঁজুন')}</label><input id="q" class="inp" type="search" autocomplete="off" placeholder="${t('German, English or Bangla', 'জার্মান, ইংরেজি বা বাংলা')}"><div id="found"></div></section>`;
  },
  pack(id, x) { const p = packs.find(p => p.id === id); if (!p) return go('words'); const left = p.words.filter(w => !S.cards[w.id]);
    if (x) return D.play({ steps: D.wordSteps((left.length ? left : shuffle(p.words)).slice(0, 10)), title: t(p.title, p.bn), exit: `#pack/${id}` });
    view.innerHTML = `${back('words', t('Words', 'শব্দ'))}${T1(esc(t(p.title, p.bn)), t(`${p.words.length} words, goes with unit ${p.unit}`, `${n(p.words.length)}টি শব্দ, ইউনিট ${n(p.unit)}-এর সঙ্গে`))}<a class="btn" href="#pack/${id}/go">${left.length ? t(`Learn the next ${Math.min(10, left.length)}`, `পরের ${n(Math.min(10, left.length))}টি শিখুন`) : t('Practise 10 again', 'আবার ১০টি অনুশীলন করুন')} ${ic('next', 20)}</a>${wordList(p.words)}`; },
  sounds() {
    view.innerHTML = `${back('words', t('Words', 'শব্দ'))}${T1(t('Letters, sounds, numbers', 'অক্ষর, উচ্চারণ, সংখ্যা'), t('Tap to listen, then say it out loud.', 'চাপ দিয়ে শুনুন, তারপর জোরে বলুন।'))}
    <section class="col"><h2>${t('First phrases', 'প্রথম বাক্যাংশ')}</h2><div class="card list" style="padding:4px 18px">${rows(B.phrases).map(([d, en, b]) => `<div class="row sp" style="padding:8px 0"><div><b lang="de">${esc(d)}</b>${subs({ en, bn: b })}</div>${snd(d)}</div>`).join('')}</div></section>
    <section class="col"><h2>${t('The alphabet', 'বর্ণমালা')}</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px">${rows(B.letters).map(([a, s]) => `<button class="card c" style="padding:10px 4px" data-say="${a}" data-lang="de" lang="de"><b style="font-size:24px;display:block">${a}</b><span class="mut sm">${s}</span></button>`).join('')}</div></section>
    <section class="col"><h2>${t('How letters sound', 'কীভাবে উচ্চারণ হয়')}</h2><div class="card list" style="padding:4px 18px">${rows(B.sounds).map(([a, en, b, x]) => `<div style="padding:10px 0"><p><b lang="de" data-notap style="font-size:18px">${bn() ? esc(a).replace('at the start', 'শুরুতে').replace('at the end', 'শেষে').replace('after', 'পরে:').replace('before a vowel', 'স্বরবর্ণের আগে') : esc(a)}</b> <span class="mut">${help({ en, bn: b })}</span></p><div class="row wrap g6">${x.split(', ').map(w => `<button class="btn gh sml" data-say="${w}" data-lang="de" lang="de">${ic('sound', 16)}${w}</button>`).join('')}</div></div>`).join('')}</div></section>
    <section class="col"><h2>${t('Numbers', 'সংখ্যা')}</h2><p>${t(...B.numberTip)}</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">${rows(B.numbers).map(([a, w]) => `<button class="card row" style="padding:10px 14px" data-say="${w}" data-lang="de" lang="de"><b style="font-size:20px;min-width:34px">${a}</b><span>${w}</span></button>`).join('')}</div></section>`;
  },
  review() { const q = due().filter(k => wordById[k]).slice(0, 20); if (!q.length) return go('words'); rev = { q, i: 0, show: false, n: q.length }; document.body.classList.add('focus'); card(); },
  mistakes() { const ids = Object.keys(S.miss).filter(D.fromId); const G = [['art', 'Articles', 'আর্টিকেল'], ['mean', 'Meanings', 'অর্থ'], ['hear', 'Listening', 'শোনা'], ['type', 'Spelling', 'বানান'], ['gap', 'Grammar', 'ব্যাকরণ'], ['gr', 'More grammar', 'আরও ব্যাকরণ'], ['tile', 'Word order', 'শব্দের ক্রম']];
    view.innerHTML = `${T1(t('Your mistakes', 'আপনার ভুলগুলো'), t('Get one right twice and it disappears from here.', 'দুবার ঠিক করলে সেটি এখান থেকে চলে যাবে।'))}${ids.length ? `<a class="btn" href="#fix">${t('Fix them now', 'এখনই ঠিক করুন')} ${ic('next', 20)}</a>${G.map(([k, en, b]) => { const x = ids.filter(i => i.startsWith(k + ':')); return x.length ? `<section class="col"><h2>${t(en, b)} <span class="mut">${n(x.length)}</span></h2><div class="card list" style="padding:4px 18px">${x.slice(0, 30).map(i => `<div class="step">${D.missLabel(i)}</div>`).join('')}</div></section>` : ''; }).join('')}` : `<p class="card">${t('No mistakes to fix right now.', 'এখন ঠিক করার মতো কোনো ভুল নেই।')}</p>`}`; },
  fix() { const s = shuffle(Object.keys(S.miss)).map(D.fromId).filter(Boolean).slice(0, 12); if (!s.length) return go('mistakes'); D.play({ steps: s, title: t('Fix your mistakes', 'ভুলগুলো ঠিক করুন'), exit: '#mistakes' }); },
  async books() {
    view.innerHTML = `${T1(t('Stories and books', 'গল্প ও বই'), t('Read and listen in German, English and Bangla.', 'জার্মান, ইংরেজি ও বাংলায় পড়ুন ও শুনুন।'))}
    ${books.map(b => `<section class="col"><h2>${t('Book', 'বই')}: <span lang="de">${esc(b.title)}</span></h2><p class="mut">${help(b)}</p><div class="card list" style="padding:4px 18px">${b.chapters.map((c, i) => `<a class="step" href="#book/${b.id}/${i}"><span class="mark ${S.read[b.id + '-' + i] ? 'done' : ''}">${S.read[b.id + '-' + i] ? ic('check', 18, 3) : ''}</span><span class="grow"><b lang="de" style="display:block">${n(i + 1)}. ${esc(c.title)}</b><span class="mut sm">${help(c)}</span></span><span class="mut sm">${t(`after unit ${c.unit}`, `ইউনিট ${n(c.unit)}-এর পর`)}</span></a>`).join('')}</div></section>`).join('')}
    ${[...new Set(units.map(u => u.level))].map(lv => `<section class="col"><h2>${t(`Short stories, ${lv}`, `ছোট গল্প, ${lv}`)}</h2><div class="units">${units.filter(u => u.level === lv).map(u => `<a class="unit ${S.read['u' + u.n] ? 'done' : ''}" href="#story/${u.n}"><span class="num">${n(u.no)}</span><span class="grow"><b lang="de" style="display:block">${esc(u.story.title)}</b><span class="mut sm">${uTitle(u)}</span></span></a>`).join('')}</div></section>`).join('')}
    <section class="col"><h2>${t('My own books (PDF)', 'আমার নিজের বই (PDF)')}</h2><p class="mut">${t('Open your own course books here. The files stay on this device and are not uploaded.', 'আপনার নিজের বই এখানে খুলুন। ফাইলগুলো এই ডিভাইসেই থাকে, কোথাও আপলোড হয় না।')}</p><div id="mine"></div><label class="btn gh" style="align-self:flex-start;cursor:pointer">${t('Add PDF books', 'PDF বই যোগ করুন')}<input id="pdfin" class="vh" type="file" accept="application/pdf,.pdf" multiple></label></section>`;
    const l = await PDF.list(), m = $('#mine'); if (m && l.length) m.innerHTML = `<div class="card list" style="padding:4px 18px">${l.map(f => `<div class="row"><a class="step grow" href="#pdf/${esc(f.id)}"><span class="grow"><b style="display:block;overflow-wrap:anywhere">${esc(f.name)}</b><span class="mut sm">${n((f.size / 1e6).toFixed(1))} MB · ${t('page', 'পৃষ্ঠা')} ${n(f.page)}</span></span>${ic('next', 20)}</a><button class="ib" data-act="pdfdel" data-id="${esc(f.id)}" aria-label="${t('Remove', 'সরান')} ${esc(f.name)}">${ic('close', 18)}</button></div>`).join('')}</div>`;
  },
  pdf(id, p) { PDF.open(id, +p || 0); },
  story(k) { const u = units[k - 1]; if (!u) return go('books'); view.innerHTML = `${back('books', t('Stories', 'গল্প'))}${D.readerHtml(u.story)}<button class="btn" data-act="readdone" data-k="u${u.n}">${t('I’ve read it', 'পড়া শেষ')}</button>`; },
  book(id, i) { const b = books.find(b => b.id === id), c = b && b.chapters[i]; if (!c) return go('books'); view.innerHTML = `${back('books', `<span lang="de">${esc(b.title)}</span>`)}${D.readerHtml(c)}<button class="btn" data-act="readdone" data-k="${id}-${i}" ${b.chapters[+i + 1] ? `data-next="book/${id}/${+i + 1}"` : ''}>${b.chapters[+i + 1] ? t('Next chapter', 'পরের অধ্যায়') : t('I’ve finished the book', 'বই শেষ করেছি')} ${ic('next', 20)}</button>`; },
  exam(l) { const lv = EX.LEVELS.includes(l) ? l : examLv(), X = EX.exam(lv), tot = EX.total(lv), ok = tot !== null && EX.passed(lv), M = X.minutes, qs = p => X[p].reduce((s, x) => s + x.items.length, 0), W = X.schreiben.letters ? X.schreiben.letters.length : 0, B = lv[0] === 'B', mins = EX.ORDER.reduce((s, p) => s + M[p], 0), res = S.exam.filter(e => (e.lv || 'A1') === lv);
    const desc = p => p === 'schreiben' ? (W ? t(`${W} texts`, `${n(W)}টি লেখা`) : t('A form and a message', 'একটি ফরম ও একটি বার্তা')) : p === 'sprechen' ? t(`${X.sprechen.length} parts`, `${n(X.sprechen.length)}টি অংশ`) : t(`${qs(p)} questions`, `${n(qs(p))}টি প্রশ্ন`);
    view.innerHTML = `${T1(t('Practice exam', 'অনুশীলন পরীক্ষা'), t(`In the format of the ${X.like}. Not an official exam.`, `${X.like}-এর ধাঁচে। এটি সরকারি পরীক্ষা নয়।`))}
    ${EX.LEVELS.length > 1 ? `<div class="seg">${EX.LEVELS.map(x => `<a href="#exam/${x}" ${x === lv ? 'aria-current="page"' : ''}>${x}</a>`).join('')}</div>` : ''}
    <div class="two"><section class="col"><a class="btn" href="#take/${lv}/all">${t(`Take the whole exam (${mins} min)`, `পুরো পরীক্ষা দিন (${n(mins)} মিনিট)`)} ${ic('next', 20)}</a><h2>${t('Or practise one part', 'অথবা একটি অংশ অনুশীলন করুন')}</h2><div class="card list" style="padding:4px 18px">${EX.ORDER.map(p => { const b = EX.best(p, lv); return `<a class="step" href="#take/${lv}/${p}"><span class="grow"><b style="display:block">${t(...EX.PARTS[p])} <span class="mut" lang="de" style="font-weight:400">${EX.PARTS[p][2]}</span></b><span class="mut sm">${desc(p)}, ${min(M[p])}</span></span><span class="b">${b ? `${n(b.score)}/${n(b.max)}` : ''}</span>${ic('next', 20)}</a>`; }).join('')}</div></section>
    <section class="col"><div class="card col"><h3>${t('Where you stand', 'আপনার অবস্থান')}</h3>${tot === null ? `<p>${t('Finish all four parts once to see your likely score.', 'সম্ভাব্য নম্বর দেখতে চারটি অংশই একবার শেষ করুন।')} ${B ? t('You need 60% in every part to pass.', 'পাস করতে প্রতিটি অংশে ৬০% লাগে।') : t('You need 60 of 100 to pass.', 'পাস করতে ১০০-তে ৬০ লাগে।')}</p>` : `<p class="stat">${n(tot)}/${n(100)}</p><p>${ok ? t('That would be a pass.', 'এতে পাস হতো।') : B ? t('You need 60% in every part. Practise the parts that are below that.', 'প্রতিটি অংশে ৬০% লাগে। যেগুলো এর নিচে, সেগুলো অনুশীলন করুন।') : t(`You need 60 to pass, so ${60 - tot} more.`, `পাস করতে ৬০ লাগে, আরও ${n(60 - tot)} দরকার।`)}</p><p class="mut sm">${t('From your latest result in each part. You scored speaking and writing yourself.', 'প্রতিটি অংশের সর্বশেষ ফল থেকে। বলা ও লেখার নম্বর আপনি নিজে দিয়েছেন।')}</p>`}</div>${S.set.exam ? `<div class="card"><b>${examLine()}</b></div>` : ''}</section></div>
    ${res.length ? `<section class="col"><h2>${t('Your results', 'আপনার ফলাফল')}</h2><div class="card tw"><table><tbody>${res.slice(-10).reverse().map(e => `<tr><td>${n(e.date)}</td><td>${t(...EX.PARTS[e.part])}</td><td class="b">${n(e.score)}/${n(e.max)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}`; },
  take(a, b) { const lv = EX.LEVELS.includes(a) ? a : 'A1', p = b || a; if (p === 'all') EX.startExam('hoeren', true, lv); else if (EX.PARTS[p]) EX.startExam(p, false, lv); else go('exam'); },
  async credits() {
    view.innerHTML = `${back('progress', t('Progress and settings', 'অগ্রগতি ও সেটিংস'))}${T1(t('Who recorded the German words', 'জার্মান শব্দগুলো কারা রেকর্ড করেছেন'))}<p>${t('These recordings come from Wikimedia Commons. We trimmed them, evened out the volume, and joined articles and nouns. The changed recordings are shared under the same licences.', 'রেকর্ডিংগুলো Wikimedia Commons থেকে নেওয়া। আমরা শুরু-শেষ ছেঁটেছি, শব্দের মাত্রা সমান করেছি এবং আর্টিকেল ও বিশেষ্য জোড়া দিয়েছি। বদলানো রেকর্ডিংগুলো একই লাইসেন্সে দেওয়া।')}</p><div id="cr" class="col"></div>`;
    let c; try { c = await (await fetch(new URL('../content/recordings.json', import.meta.url))).json(); } catch { c = []; }
    if ($('#cr')) $('#cr').innerHTML = c.map(([who, lic, url, f]) => `<details class="card"><summary><b>${esc(who)}</b> · ${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(lic)}</a>` : esc(lic)} · ${n(f.length)}</summary><p class="sm">${f.map(x => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(x.replace(/ /g, '_'))}" target="_blank" rel="noopener">${esc(x.slice(3, -4))}</a>`).join(', ')}</p></details>`).join('');
  },
  progress() {
    const c = Object.values(S.cards), ms = Object.keys(S.miss).filter(D.fromId).length, ls = units.reduce((s, u) => s + uDone(u), 0), dn = Object.values(S.days).filter(d => d.n).length;
    const st = (v, l) => `<div class="card"><p class="stat">${v}</p><p class="mut sm">${l}</p></div>`;
    view.innerHTML = `${T1(t('Progress and settings', 'অগ্রগতি ও সেটিংস'))}<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px">${st(`${n(ls)}/${n(units.length * 7)}`, t('lessons done', 'পাঠ শেষ'))}${st(n(c.length), t('words started', 'শব্দ শুরু'))}${st(n(c.filter(x => x.i >= 7).length), t('words you know well', 'শব্দ ভালো জানেন'))}${st(n(dn), t('days practised', 'দিন অনুশীলন'))}</div>
    <a class="card row lift" href="#mistakes" style="text-decoration:none"><span class="grow"><b style="display:block">${t('Your mistakes', 'আপনার ভুলগুলো')}</b><span class="mut sm">${t(`${ms} to fix`, `${n(ms)}টি ঠিক করতে হবে`)}</span></span>${ic('next', 20)}</a>
    <section class="col"><h2>${t('Settings', 'সেটিংস')}</h2><div class="card col g20">${setForm()}<div class="col g6"><b>${t('Subtitles and voice', 'সাবটাইটেল ও কণ্ঠ')}</b>${subToggles().replace(/<button/g, '<button style="background-image:none"')}</div><label class="chk" style="padding:0"><input type="checkbox" id="auto" ${S.set.auto ? 'checked' : ''}><span>${t('Play German words by themselves', 'জার্মান শব্দ নিজে নিজে বাজবে')}</span></label></div></section>
    <section class="col"><h2>${t('Use without internet', 'ইন্টারনেট ছাড়া ব্যবহার')}</h2><p class="mut">${t('Download all voices once (about 160 MB). Then the app works offline.', 'সব কণ্ঠ একবার ডাউনলোড করুন (প্রায় ১৬০ MB)। তারপর অ্যাপটি অফলাইনেও চলবে।')}</p><button class="btn gh" style="align-self:flex-start" data-act="offline">${t('Download voices', 'কণ্ঠ ডাউনলোড করুন')}</button></section>
    <section class="col"><h2>${t('Backup', 'ব্যাকআপ')}</h2><p class="mut">${t('Your progress is saved only in this browser. Save a backup file to keep it safe or move it to another device.', 'আপনার অগ্রগতি শুধু এই ব্রাউজারে থাকে। নিরাপদে রাখতে বা অন্য ডিভাইসে নিতে ব্যাকআপ ফাইল সংরক্ষণ করুন।')}</p><div class="row wrap"><button class="btn gh sml" data-act="export">${t('Save backup', 'ব্যাকআপ সংরক্ষণ')}</button><label class="btn gh sml" style="cursor:pointer">${t('Load backup', 'ব্যাকআপ আনুন')}<input id="imp" class="vh" type="file" accept=".json,application/json"></label><button class="btn gh sml" data-act="reset">${t('Delete my progress', 'অগ্রগতি মুছুন')}</button></div><div id="resetbox"></div></section>
    <p>${t('Tip: tap any German word in the app to hear it. Outside of open questions you also see its meaning.', 'টিপ: অ্যাপের যেকোনো জার্মান শব্দে চাপ দিলে সেটি শোনা যাবে। প্রশ্ন চলার সময় ছাড়া অর্থও দেখা যাবে।')}</p><p class="mut sm">${t('Most single German words are spoken by real people; the few others, the alphabet and short phrases use Lea, a voice from ElevenLabs. Other German sentences, English and Bangla are computer voices, and the Bangla text was written by AI. If something sounds or reads wrong, please tell us.', 'বেশির ভাগ আলাদা জার্মান শব্দ আসল মানুষের কণ্ঠে; বাকি অল্প কয়েকটি শব্দ, বর্ণমালা ও ছোট বাক্যাংশ ElevenLabs-এর Lea কণ্ঠে। অন্য জার্মান বাক্য, ইংরেজি ও বাংলা কম্পিউটারের কণ্ঠ, আর বাংলা লেখা AI দিয়ে করা। কিছু ভুল মনে হলে জানান।')}</p><p class="sm"><a href="#credits">${t('Who recorded the German words', 'জার্মান শব্দগুলো কারা রেকর্ড করেছেন')}</a></p>`;
  },
  setup() { document.body.classList.add('focus'); const B2 = (l, h, s) => `<button class="opt" data-act="lang" data-l="${l}" aria-pressed="${S.set.lang === l}" style="${S.set.lang === l ? 'box-shadow:0 0 0 2px var(--ink)' : ''}"><span lang="${l}"><b style="font-size:20px;display:block">${h}</b><span class="mut sm" style="font-weight:400">${s}</span></span></button>`;
    view.innerHTML = `<div class="hero">${logo}<div class="row sp"><h1 tabindex="-1" class="grow">${S.set.lang ? t('Learn German, step by step', 'ধাপে ধাপে জার্মান শিখুন') : 'Los! Learn German <span lang="bn">জার্মান শিখুন</span>'}</h1>${art(1)}</div></div><div class="col"><h2>${S.set.lang ? t('Language for explanations', 'ব্যাখ্যার ভাষা') : 'Explain things in … <span lang="bn">ব্যাখ্যার ভাষা</span>'}</h2><div class="opts">${B2('bn', 'বাংলা', 'ব্যাখ্যা ও মেনু বাংলায়')}${B2('en', 'English', 'Explanations and menus in English')}</div></div>`; }
};
const setForm = () => `<div class="col g6"><b>${t('Language for explanations', 'ব্যাখ্যার ভাষা')}</b><div class="seg"><button data-act="lang" data-l="bn" aria-pressed="${bn()}" lang="bn">বাংলা</button><button data-act="lang" data-l="en" aria-pressed="${!bn()}" lang="en">English</button></div></div><label class="col g6"><b>${t('Exam date (optional)', 'পরীক্ষার তারিখ (না দিলেও চলবে)')}</b><input class="inp sm" type="date" id="exam" value="${S.set.exam}" style="max-width:260px"></label><div class="col g6"><b>${t('Length of the daily plan', 'প্রতিদিনের পরিকল্পনা কতটুকু')}</b><div class="seg">${[15, 25, 40].map(m => `<button data-act="mins" data-m="${m}" aria-pressed="${S.set.mins === m}">${min(m)}</button>`).join('')}</div></div>`;
const wordList = w => `<div class="wl">${w.map(x => `<div>${snd(x.full)}<div class="grow">${wordHtml(x)}${x.plural ? ` <span class="mut sm" lang="de">die ${esc(x.plural)}</span>` : ''}${subs(x)}</div>${S.cards[x.id] ? `<span class="mut" title="${t('Started', 'শুরু হয়েছে')}">${ic('check', 16)}</span>` : ''}</div>`).join('')}</div>`;

// ---- word review ----
let rev = null;
function card() {
  const w = wordById[rev.q[rev.i]]; if (!w) { const c = rev.n; rev = null; view.innerHTML = `<div class="stage" style="justify-content:center;align-items:center;text-align:center"><h1 tabindex="-1">${t('Review done!', 'ঝালাই শেষ!')}</h1><p>${t(`You went through ${c} words.`, `আপনি ${n(c)}টি শব্দ দেখেছেন।`)}</p><a class="btn" href="#today">${t('Continue', 'এগিয়ে যান')} ${ic('next', 20)}</a></div>`; $('#view h1').focus(); return; }
  const c = S.cards[w.id], G = [['Again', 'আবার'], ['Hard', 'কঠিন'], ['Good', 'ভালো'], ['Easy', 'সহজ']], when = g => { const d = nextGap(c, g); return d === 0 ? t('today', 'আজ') : d === 1 ? t('1 day', '১ দিন') : t(`${d} days`, `${n(d)} দিন`); };
  view.innerHTML = `<div class="top"><a class="ib" href="#words" aria-label="${t('Stop', 'থামুন')}">${ic('close', 24)}</a><div class="prog"><i style="width:${100 * rev.i / rev.q.length}%"></i></div><span class="mut sm">${n(rev.i + 1)}/${n(rev.q.length)}</span></div>
  <div class="stage" style="justify-content:center"><div class="card col g20" style="padding:36px 22px;align-items:center;text-align:center;min-height:260px;justify-content:center"><h1 class="big" tabindex="-1">${rev.show ? wordHtml(w, 26) : help(w)}</h1>${rev.show ? `<div>${help(w)}</div>${w.ex ? `<div><p class="b" lang="de">${esc(w.ex)}</p>${subs({ en: w.exEn, bn: w.exBn })}</div>` : ''}${voices3({ de: w.full, en: w.en, bn: w.bn })}` : `<p class="mut">${w.art ? t('Say it in German, with der, die or das.', 'জার্মানে বলুন, der, die বা das-সহ।') : t('Say it in German.', 'জার্মানে বলুন।')}</p>`}</div></div>
  <div class="foot">${rev.show ? `<p class="c mut sm" style="padding-bottom:8px">${t('How well did you know it?', 'কতটা মনে ছিল?')}</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${G.map(([en, b], g) => `<button class="btn ${g === 2 ? '' : 'gh'}" style="flex-direction:column;gap:0;padding:8px 4px;font-size:15px" data-act="grade" data-g="${g}">${t(en, b)}<span class="sm" style="font-weight:400">${when(g)}</span></button>`).join('')}</div>` : `<button class="btn full" data-act="flip">${t('Show answer', 'উত্তর দেখুন')}</button>`}</div>`;
  ($('.foot .btn:not(.gh)') || $('h1')).focus({ preventScroll: true });
}

// ---- router ----
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
function route() {
  stop(); closeSheet(); D.leave(); EX.leaveExam(); rev = null;
  let [r, ...a] = location.hash.slice(1).split('/').map(x => { try { return decodeURIComponent(x); } catch { return ''; } });
  if (!S.set.lang) r = 'setup'; if (!Object.hasOwn(R, r)) r = 'today';
  document.body.classList.remove('focus'); chrome(r); R[r](...a);
  window.scrollTo(0, 0); const h = $('#view h1'); if (h && booted) h.focus({ preventScroll: true }); booted = true;
}
let booted = false;
const repaint = () => { const y = scrollY; route(); window.scrollTo(0, y); };
function closeSheet() { $('#sheet').classList.remove('show'); document.querySelectorAll('.tok.on').forEach(x => x.classList.remove('on')); }
function gloss(b) { closeSheet(); b.classList.add('on'); const g = tokenGloss(b.dataset.tok); say(b.dataset.tok); if (D.open() || !g) return void setTimeout(() => b.classList.remove('on'), 1200);
  $('#sheet').innerHTML = `<div class="row"><div class="grow"><b lang="de" style="font-size:20px">${g.art ? `<span class="shape w">${shape(g.art, 14)}${esc(g.de)}</span>` : esc(g.de)}</b><p>${bn() ? `<span lang="bn">${esc(g.bn)}</span> · <span lang="en">${esc(g.en)}</span>` : `<span lang="en">${esc(g.en)}</span> · <span lang="bn">${esc(g.bn)}</span>`}</p><p class="sm" style="opacity:.8">${byPerson(b.dataset.tok) ? t('Real speaker', 'আসল মানুষের কণ্ঠ') : t('Computer voice', 'কম্পিউটারের কণ্ঠ')}</p></div>${g.id && !S.cards[g.id] ? `<button class="btn gh sml" style="color:#fff;box-shadow:inset 0 0 0 1.5px #fff" data-act="keep" data-id="${g.id}">${t('Save word', 'শব্দ রাখুন')}</button>` : ''}<button class="ib" data-act="sheetx" aria-label="${t('Close', 'বন্ধ করুন')}">${ic('close', 20)}</button></div>`;
  $('#sheet').classList.add('show'); }
const acts = {
  ...D.drillActs, ...EX.examActs, ...PDF.pdfActs,
  sub(b) { S.set[b.dataset.k] = !S.set[b.dataset.k]; save(); if (D.active()) { b.setAttribute('aria-pressed', S.set[b.dataset.k]); D.refresh(); } else repaint(); },
  playall(b) { D.playAll(b.dataset.lang); }, stopall() { stop(); document.querySelectorAll('.line.on').forEach(x => x.classList.remove('on')); },
  sheetx: closeSheet, keep(b) { learned(b.dataset.id); save(); closeSheet(); toast(t('Saved. It will come up in your reviews.', 'রাখা হয়েছে। ঝালাইয়ের সময় আসবে।')); },
  readdone(b) { S.read[b.dataset.k] = today(); log(true); save(); go(b.dataset.next || 'books'); },
  flip() { rev.show = true; card(); say(wordById[rev.q[rev.i]].full); },
  grade(b) { const k = rev.q[rev.i], g = +b.dataset.g; grade(k, g); log(g > 0); const d = S.days[today()]; if (g) d.rev = (d.rev || 0) + 1; else rev.q.push(k); save(); rev.i++; rev.show = false; stop(); card(); },
  lang(b) { S.set.lang = b.dataset.l; save(); if (document.body.classList.contains('focus') && !booted2 && location.hash !== '#progress') { booted2 = true; go('today'); } else repaint(); },
  level(b) { S.set.level = b.dataset.l; save(); go('today'); },
  mins(b) { S.set.mins = +b.dataset.m; save(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  begin() { booted2 = true; save(); go('today'); },
  async export() { const text = exportText(), name = `los-backup-${today()}.json`;
    try { if (window.claude && claude.use) { await (await claude.use('downloads')).save({ filename: name, data: text }); return; } } catch (e) { console.warn(e); return toast(t('Saving a file isn’t possible in this preview.', 'এই প্রিভিউতে ফাইল সংরক্ষণ করা যায় না।')); }
    const u = URL.createObjectURL(new Blob([text], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); toast(t('Backup saved', 'ব্যাকআপ সংরক্ষিত হয়েছে')); },
  reset() { $('#resetbox').innerHTML = `<div class="card col"><p class="b">${t('Delete all progress on this device? This can’t be undone.', 'এই ডিভাইসের সব অগ্রগতি মুছবেন? এটি ফেরানো যাবে না।')}</p><div class="row wrap"><button class="btn sml" data-act="resetyes">${t('Delete', 'মুছুন')}</button><button class="btn gh sml" data-act="resetno">${t('Keep it', 'রেখে দিন')}</button></div></div>`; },
  resetyes() { reset(); toast(t('Progress deleted', 'অগ্রগতি মোছা হয়েছে')); go('today'); }, resetno() { $('#resetbox').innerHTML = ''; },
  async offline(b) { b.disabled = true; const f = await packFiles(); let i = 0, bad = 0; for (const x of f) { b.textContent = `${n(++i)}/${n(f.length)}`; try { const r = await fetch(packUrl(x)); if (!r.ok) bad++; else await r.blob(); } catch { bad++; } }
    const sw = 'serviceWorker' in navigator && navigator.serviceWorker.controller; b.disabled = false; b.textContent = !f.length || bad ? t('Some files failed. Try again', 'কিছু ফাইল আসেনি। আবার চেষ্টা করুন') : sw ? t('Ready for offline use', 'অফলাইনের জন্য তৈরি') : t('This browser can’t keep files offline', 'এই ব্রাউজার অফলাইনে ফাইল রাখতে পারে না'); },
  async pdfdel(b) { if (b.dataset.sure) { await PDF.remove(b.dataset.id); repaint(); } else { b.dataset.sure = 1; b.style.width = 'auto'; b.style.padding = '0 10px'; b.textContent = t('Remove?', 'সরাবেন?'); } }
};
let booted2 = !!S.set.lang;
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) return void say(s.dataset.say, s.dataset.lang);
  const k = e.target.closest('[data-tok]'), kb = k && k.closest('button'); if (k && (!kb || D.answered() || kb.ariaDisabled === 'true')) return gloss(k);
  if (!e.target.closest('#sheet')) closeSheet();
  const b = e.target.closest('[data-act]'); if (b && !b.disabled && acts[b.dataset.act]) return void acts[b.dataset.act](b);
  if (e.target.closest('a[href="' + location.hash + '"]')) route();
});
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.dataset.form === 'type') acts.checktype(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); if (e.target.dataset?.tok && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return gloss(e.target); } if (e.target.closest?.('form') && e.key === 'Enter' && !$('.fb')) return; if (D.drillKey(e)) e.preventDefault(); });
document.addEventListener('input', e => { if (e.target.id !== 'q') return; const q = e.target.value.trim().toLowerCase(), f = q ? A1words.filter(w => (w.full + ' ' + w.plural + ' ' + w.en + ' ' + w.bn).toLowerCase().includes(q)).slice(0, 30) : []; $('#found').innerHTML = q ? (f.length ? wordList(f) : `<p class="mut">${t('No word found.', 'কোনো শব্দ পাওয়া যায়নি।')}</p>`) : ''; });
document.addEventListener('change', async e => {
  const i = e.target;
  if (i.id === 'exam') { S.set.exam = i.value; save(); } if (i.id === 'auto') { S.set.auto = i.checked; save(); }
  if (i.id === 'pdfin') { await PDF.add([...i.files]); repaint(); }
  if (i.id === 'imp' && i.files[0]) { const ok = i.files[0].size < 5e6 && importText(await i.files[0].text()); toast(ok ? t('Backup loaded', 'ব্যাকআপ আনা হয়েছে') : t('This is not a backup from this app.', 'এটি এই অ্যাপের ব্যাকআপ নয়।')); if (ok) repaint(); }
});
window.addEventListener('hashchange', route);
tapWords(view, EX.running); route(); loadIndex();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
