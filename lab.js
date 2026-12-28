(() => {
  const D = window.LAB, $ = id => document.getElementById(id), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const one = matchMedia('(max-width:900px)');
  // storeroom
  const wall = $('wall'), chips = $('chips'), dlg = $('unit'), cats = [...new Set(D.units.map(u => u.c))];
  D.units.forEach(u => { const b = el('button', 'unit'); b.type = 'button'; b.dataset.c = u.c; b.style.setProperty('--w', u.w); const i = el('img'); i.src = `img/u/${u.k}.webp`; i.width = u.iw; i.height = u.ih; i.loading = 'lazy'; i.alt = ''; b.append(i, el('span', '', u.n.replace(/^(\w*\d\w*(-\d+)?) /, '$1 '))); b.onclick = () => open(u); wall.append(b); });
  const pick = c => { [...chips.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c)); [...wall.children].forEach(b => { b.hidden = !!c && b.dataset.c !== c; }); wall.classList.toggle('few', !!c); };
  [...cats.map(c => [c, c]), ['', 'All']].forEach(([c, n]) => { const b = el('button', '', n); b.type = 'button'; b.dataset.c = c; b.onclick = () => pick(c); chips.append(b); }); pick('Machines');
  function open(u) { $('ui').src = `img/u/${u.k}.webp`; $('ui').width = u.iw; $('ui').height = u.ih; $('ut').textContent = u.n; $('us').textContent = u.s; const t = $('up'); t.replaceChildren(...u.r.map(r => { const tr = el('tr'), th = el('th', '', r[0]); th.scope = 'row'; tr.append(th, el('td', '', r[1]), el('td', 's', r[2])); return tr; })); $('un').textContent = /^(MV|PA)/.test(u.k) ? 'Values as they stand in the app.' : 'A generic unit, not a Terco product. Its data is in the app.'; dlg.showModal(); dlg.scrollTop = 0; }
  $('ux').onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  // experiments
  const tabs = $('tabs'), list = $('elist'), prev = $('eprev'), home = prev.parentNode;
  function show(b, id, go) { list.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); const x = D.ex[id], i = $('eimg'); i.classList.add('out'); const n = new Image(); n.onload = () => { if (b.getAttribute('aria-pressed') !== 'true') return; i.src = n.src; i.width = x.w; i.height = x.h; i.alt = `The wired bench of “${x.t}”`; i.classList.remove('out'); }; n.src = `img/x/${id}.webp`; $('et').textContent = x.t; $('ea').textContent = x.a; if (one.matches) b.after(prev); else home.append(prev); }
  function course(c, t) { [...tabs.children].forEach(x => x.setAttribute('aria-pressed', x === t)); home.append(prev); list.replaceChildren(); c.g.forEach(([g, ids]) => { list.append(el('h3', '', g)); ids.forEach(id => { const b = el('button', '', D.ex[id].t); b.type = 'button'; b.onclick = () => show(b, id); b.onpointerenter = e => { if (e.pointerType === 'mouse' && !one.matches && b.getAttribute('aria-pressed') !== 'true') show(b, id); }; b.id = 'x-' + c.id + id; list.append(b); }); }); const f = list.querySelector('button'); if (f) show(f, c.g[0][1][0]); }
  D.co.forEach(c => { const b = el('button'); b.type = 'button'; b.append(c.n); b.onclick = () => course(c, b); tabs.append(b); });
  tabs.children[3].click(); one.addEventListener('change', () => { const b = list.querySelector('[aria-pressed=true]'); if (one.matches) b.after(prev); else home.append(prev); });
})();
