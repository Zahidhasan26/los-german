// "My books": the learner's own PDF files. They stay on this device (IndexedDB) and are never uploaded.
import { books, pages } from '../content/mybooks.js';
import { esc, t, n, ic, toast } from './ui.js';
const $ = s => document.querySelector(s);
const db = () => new Promise((ok, no) => { const r = indexedDB.open('los-books', 1); r.onupgradeneeded = () => r.result.createObjectStore('f', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (mode, f) => { const d = await db(); return new Promise((ok, no) => { const x = d.transaction('f', mode), r = f(x.objectStore('f')); x.oncomplete = () => { ok(r && r.result); d.close(); }; x.onerror = x.onabort = () => { no(x.error); d.close(); }; }); };
const known = name => { const s = name.toLowerCase().replace(/[_-]+/g, ' '); return books.find(b => b.match.every(m => s.includes(m)) && !(b.not || []).some(x => s.includes(x))); };
export const list = async () => { try { return (await tx('readonly', s => s.getAll())).map(f => ({ id: f.id, name: f.name, size: f.file.size, page: f.page || 1, book: known(f.name) })); } catch { return []; } };
export async function add(files) {
  let ok = 0; for (const f of files) { if (f.size > 0 && /\.pdf$/i.test(f.name)) try { const id = f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60); await tx('readwrite', s => s.put({ id, name: f.name.replace(/\.pdf$/i, ''), file: f, page: 1 })); ok++; } catch (e) { console.warn(e); } }
  toast(ok === files.length ? t(`${ok} book(s) added. They stay on this device.`, `${n(ok)}টি বই যোগ হয়েছে। এগুলো এই ডিভাইসেই থাকবে।`) : t('Some files could not be added. Choose PDF files and check free space.', 'কিছু ফাইল যোগ করা যায়নি। PDF ফাইল বাছুন ও খালি জায়গা দেখুন।'));
}
export const remove = id => tx('readwrite', s => s.delete(id));
// "In your books" box on a unit page
export async function unitPages(u) {
  const mine = await list();
  return `<div class="card list" style="padding:6px 18px">${(pages[u] || []).map(([b, p, what]) => { const k = books.find(x => x.id === b), f = mine.find(x => x.book && x.book.id === b); const txt = `<span class="grow"><b lang="de">${esc(k.name)}</b><span class="sm mut" style="display:block"><span lang="de">${esc(what)}</span> · ${t('page', 'পৃষ্ঠা')} ${n(p)}</span></span>`; return f ? `<a class="step" href="#pdf/${f.id}/${p + k.offset}">${txt}${ic('next', 20)}</a>` : `<div class="step">${txt}</div>`; }).join('')}</div>${mine.length ? '' : `<p class="sm mut">${t('Add your PDF books under Stories to open these pages here.', 'এই পৃষ্ঠাগুলো এখানে খুলতে “গল্প” অংশে আপনার PDF বই যোগ করুন।')} <a href="#books">${t('Add books', 'বই যোগ করুন')}</a></p>`}`;
}
let doc = null, docId = '', page = 1, zoom = 1, seq = 0;
export async function open(id, p) {
  const box = $('#view'); box.innerHTML = `<p>${t('Opening the book …', 'বই খোলা হচ্ছে …')}</p>`;
  try {
    const rec = await tx('readonly', s => s.get(id)); if (!rec) throw new Error('missing');
    if (docId !== id) { const lib = await import('../vendor/pdf.min.js'); lib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.js', import.meta.url).href; if (doc) doc.destroy(); doc = await lib.getDocument({ data: await rec.file.arrayBuffer(), isEvalSupported: false }).promise; docId = id; }
    page = Math.min(doc.numPages, Math.max(1, p || rec.page || 1)); zoom = 1;
    box.innerHTML = `<div class="top"><a class="ib" href="#books" aria-label="${t('Back', 'ফিরে যান')}">${ic('back', 24)}</a><h1 class="grow" style="font-size:20px" tabindex="-1">${esc(rec.name)}</h1></div><div class="row wrap g6"><button class="btn gh sml" data-act="pdfgo" data-d="-1" aria-label="${t('Previous page', 'আগের পৃষ্ঠা')}">${ic('back', 18)}</button><label class="row g6"><span class="vh">${t('Page', 'পৃষ্ঠা')}</span><input id="pg" class="inp sm" style="width:84px;min-height:44px;padding:6px 10px" type="number" min="1" max="${doc.numPages}"><span class="mut">/ ${n(doc.numPages)}</span></label><button class="btn gh sml" data-act="pdfgo" data-d="1" aria-label="${t('Next page', 'পরের পৃষ্ঠা')}">${ic('next', 18)}</button><button class="btn gh sml" data-act="pdfzoom" data-d="-0.5" aria-label="${t('Zoom out', 'ছোট করুন')}">−</button><button class="btn gh sml" data-act="pdfzoom" data-d="0.5" aria-label="${t('Zoom in', 'বড় করুন')}">+</button></div><div id="pdf" style="overflow:auto"><canvas></canvas></div>`;
    await render();
  } catch (e) { console.warn(e); box.innerHTML = `<h1 tabindex="-1">${t('This book could not be opened', 'বইটি খোলা যায়নি')}</h1><p>${t('Add the PDF again under Stories.', '“গল্প” অংশে PDF-টি আবার যোগ করুন।')}</p><p><a class="btn" href="#books">${t('My books', 'আমার বই')}</a></p>`; }
}
async function render() {
  const my = ++seq, pg = await doc.getPage(page), box = $('#pdf'); if (my !== seq || !box) return;
  const w = box.clientWidth * zoom, v0 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: Math.min(3, w / v0.width * Math.min(2, devicePixelRatio || 1)) });
  const c = document.createElement('canvas'); c.width = v.width; c.height = v.height; c.style.width = w + 'px'; c.style.maxWidth = 'none';
  c.setAttribute('role', 'img'); c.setAttribute('aria-label', t('Page', 'পৃষ্ঠা') + ' ' + n(page));
  await pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; if (my !== seq || !$('#pdf')) return;
  box.replaceChildren(c); $('#pg').value = page;
  const id = docId, p = page; tx('readwrite', s => { const r = s.get(id); r.onsuccess = () => { if (r.result) { r.result.page = p; s.put(r.result); } }; return r; }).catch(() => {});
}
const go = p => { page = Math.min(doc.numPages, Math.max(1, p)); render(); };
export const pdfActs = { pdfgo(b) { go(page + +b.dataset.d); }, pdfzoom(b) { zoom = Math.min(3, Math.max(1, zoom + +b.dataset.d)); render(); } };
document.addEventListener('change', e => { if (e.target.id === 'pg' && doc) go(+e.target.value || 1); });
