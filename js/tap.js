// Makes every German word on the page tappable. Anything marked lang="de" is split into words as soon as it is drawn.
const WORD = /([A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé]+)*)/, SKIP = 'a,input,textarea,select,[data-tok],[data-say],[data-act=playall],.logo,.slot,.keys,[data-notap]';
function wrap(root, off) {
  if (!root.isConnected || off()) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
  while (tw.nextNode()) { const x = tw.currentNode, p = x.parentElement; if (WORD.test(x.data) && p.closest('[lang]').lang === 'de' && !p.closest(SKIP)) list.push(x); }
  for (const x of list) {
    const f = document.createDocumentFragment();
    let hint = 0; // English hints such as (my) stay plain
    x.data.split(WORD).forEach((s, i) => { if (!s) return; if (!(i % 2)) { hint += (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length; return f.append(s); } if (hint > 0) return f.append(s); const e = document.createElement('span'); e.className = 'tok'; e.dataset.tok = s; e.textContent = s; f.append(e); });
    x.replaceWith(f);
  }
}
export function tapWords(root, off) {
  new MutationObserver(m => { for (const r of new Set(m.filter(x => x.addedNodes.length).map(x => x.target))) wrap(r, off); }).observe(root, { childList: true, subtree: true });
  wrap(root, off);
}
