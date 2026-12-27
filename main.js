(() => {
  const D = window.LAB, R = window.RELEASE, $ = id => document.getElementById(id), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, one = matchMedia('(max-width:900px)');
  // installer
  document.querySelectorAll('[data-installer]').forEach(a => { if (R.ready) a.href = R.url; });
  if (!R.ready) { $('soon').textContent = 'The installer is being uploaded. It will be here within a day.'; $('soon').hidden = false; }
  document.querySelectorAll('[data-v]').forEach(e => { e.textContent = R.version; }); document.querySelectorAll('[data-size]').forEach(e => { e.textContent = R.size; }); document.querySelectorAll('[data-sha]').forEach(e => { e.textContent = R.sha256; });
  // films play only while they are on the screen
  const io = new IntersectionObserver(l => l.forEach(({ target: v, isIntersecting: i }) => { if (i) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '100px' });
  document.querySelectorAll('video[data-play]').forEach(v => { if (calm) v.controls = true; else io.observe(v); });
  // mistakes
  const F = { phase: 'The bench with one phase missing: two cables glow, the third is dead', check: 'The wiring check names the motor socket W1', swap: 'The motor running anticlockwise after two phases were swapped', short: 'The breaker of the power pack shows Tripped', burn: 'The motor with a scorched winding and a Repair button' }, fi = $('fimg');
  const fs = document.querySelector('.fshot'), fhome = fs.parentNode, fplace = () => one.matches ? document.querySelector('.flist [aria-pressed=true]').after(fs) : fhome.append(fs);
  const fshow = b => { if (b.getAttribute('aria-pressed') === 'true') return; document.querySelectorAll('.flist button').forEach(x => x.setAttribute('aria-pressed', x === b)); const k = b.dataset.f; fi.classList.add('out'); const n = new Image(); n.onload = () => { fi.src = n.src; fi.alt = F[k]; fi.classList.remove('out'); }; n.src = `img/f/${k}.webp`; fplace(); };
  fplace(); one.addEventListener('change', fplace);
  document.querySelectorAll('.flist button').forEach(b => { b.onclick = () => fshow(b); b.onpointerenter = e => { if (e.pointerType === 'mouse') fshow(b); }; });
  // storeroom
  const wall = $('wall'), chips = $('chips'), dlg = $('unit'), cats = [...new Set(D.units.map(u => u.c))];
  D.units.forEach(u => { const b = el('button', 'unit'); b.type = 'button'; b.dataset.c = u.c; b.style.setProperty('--w', u.w); const i = el('img'); i.src = `img/u/${u.k}.webp`; i.width = u.iw; i.height = u.ih; i.loading = 'lazy'; i.alt = ''; b.append(i, el('span', '', u.n.replace(/^(\w*\d\w*(-\d+)?) /, '$1 '))); b.onclick = () => open(u); wall.append(b); });
  const pick = c => { [...chips.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c)); [...wall.children].forEach(b => { b.hidden = !!c && b.dataset.c !== c; }); wall.classList.toggle('few', !!c); };
  [['', 'Everything'], ...cats.map(c => [c, c])].forEach(([c, n]) => { const b = el('button', '', n); b.type = 'button'; b.dataset.c = c; b.append(el('i', '', c ? D.units.filter(u => u.c === c).length : D.units.length)); b.onclick = () => pick(c); chips.append(b); }); pick('');
  function open(u) { $('ui').src = `img/u/${u.k}.webp`; $('ui').width = u.iw; $('ui').height = u.ih; $('ut').textContent = u.n; $('us').textContent = u.s; const t = $('up'); t.replaceChildren(...u.r.map(r => { const tr = el('tr'), th = el('th', '', r[0]); th.scope = 'row'; tr.append(th, el('td', '', r[1]), el('td', 's', r[2])); return tr; })); $('un').textContent = /^(MV|PA)/.test(u.k) ? 'Values as they stand in the app.' : 'A generic unit, not a Terco product. Its data is in the app.'; dlg.showModal(); dlg.scrollTop = 0; }
  $('ux').onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  // experiments
  const tabs = $('tabs'), list = $('elist'), prev = $('eprev'), home = prev.parentNode;
  function show(b, id, go) { list.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); const x = D.ex[id], i = $('eimg'); i.classList.add('out'); const n = new Image(); n.onload = () => { if (b.getAttribute('aria-pressed') !== 'true') return; i.src = n.src; i.width = x.w; i.height = x.h; i.alt = `The wired bench of “${x.t}”`; i.classList.remove('out'); }; n.src = `img/x/${id}.webp`; $('et').textContent = x.t; $('ea').textContent = x.a; $('em').textContent = `${x.u} units, ${x.c} cables, ${x.n} steps`; if (one.matches) b.after(prev); else home.append(prev); }
  function course(c, t) { [...tabs.children].forEach(x => x.setAttribute('aria-pressed', x === t)); home.append(prev); list.replaceChildren(); c.g.forEach(([g, ids]) => { list.append(el('h3', '', g)); ids.forEach(id => { const b = el('button', '', D.ex[id].t); b.type = 'button'; b.onclick = () => show(b, id); b.onpointerenter = e => { if (e.pointerType === 'mouse' && !one.matches && b.getAttribute('aria-pressed') !== 'true') show(b, id); }; b.id = 'x-' + c.id + id; list.append(b); }); }); const f = list.querySelector('button'); if (f) show(f, c.g[0][1][0]); }
  D.co.forEach(c => { const b = el('button'); b.type = 'button'; const i = el('img'); i.src = `img/course-${c.id}.svg`; i.alt = ''; i.width = i.height = 64; const n = new Set(c.g.flatMap(g => g[1])).size; b.append(i, el('b', '', c.n), el('span', '', n + ' experiments')); b.onclick = () => course(c, b); tabs.append(b); });
  tabs.children[3].click(); one.addEventListener('change', () => { const b = list.querySelector('[aria-pressed=true]'); if (one.matches) b.after(prev); else home.append(prev); });
  // report pages
  const names = ['Cover', 'Contents', 'Abstract, aim and theory', 'Connection diagram and procedure', 'Readings and calculations', 'Graph, discussion and conclusion', 'Second experiment', 'Connection diagram', 'Readings and graph'];
  names.forEach((n, i) => { const f = el('figure'), m = el('img'); m.src = `img/r/${i + 1}.webp`; m.width = 820; m.height = 1164; m.loading = 'lazy'; m.alt = `Page ${i + 1} of the sample report: ${n}`; f.append(m, el('figcaption', '', n)); $('pages').append(f); });
  // cables between the lecturer and the students, and the ends of the cables beside the page
  const C = ['#e0342b', '#f2c21b', '#2f7be8'], room = $('room'), dl = $('download');
  const cable = (d, c) => `<path class="edge" pathLength="1" d="${d}"/><path class="core" pathLength="1" d="${d}" stroke="${c}"/><path class="cur" d="${d}"/>`, plug = (x, y, c) => `<circle class="pg" cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x}" cy="${y}" r="4.5" fill="#15181b"/>`;
  function wires() {
    const r = room.getBoundingClientRect(), a = room.querySelector('.doc img').getBoundingClientRect(), s = [...room.querySelectorAll('.stu img')].map(e => e.getBoundingClientRect()), w = $('wires'), side = s[0].left > a.right;
    w.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    w.innerHTML = side ? s.map((b, i) => { const x1 = a.right - r.left - 14, y1 = a.top - r.top + a.height * (.3 + i * .2), x2 = b.left - r.left + 14, y2 = b.top - r.top + b.height / 2, k = (x2 - x1) * .55; return cable(`M${x1},${y1} C${x1 + k},${y1 + 40} ${x2 - k},${y2 + 40} ${x2},${y2}`, C[i]) + plug(x1, y1, C[i]) + plug(x2, y2, C[i]); }).join('') : '';
    const e = $('ends'), q = dl.getBoundingClientRect(), duct = document.querySelector('.duct').getBoundingClientRect(), u = duct.width / 60, H = parseFloat(getComputedStyle(dl).getPropertyValue('--drop')) || 120;
    e.setAttribute('viewBox', `0 0 ${q.width} ${H + 30}`); e.style.width = q.width + 'px'; e.style.height = H + 30 + 'px'; e.style.left = 0;
    document.body.style.setProperty('--duct-h', dl.offsetTop + 'px'); const sx = parseFloat(getComputedStyle(dl).paddingLeft) + 20;
    e.style.setProperty('--sw', 10 * u); e.innerHTML = C.map((c, i) => { const x = (12 + i * 18) * u, X = sx + (2 - i) * 62, Y = H * .55; return `<circle cx="${X}" cy="${Y}" r="22" fill="#15181b"/>` + cable(`M${x},-10 C${x},${H * .75 + (2 - i) * 18} ${X - 60 - i * 10},${H + 10 - i * 8} ${X},${Y}`, c) + plug(X, Y, c); }).join('');
  }
  wires(); new ResizeObserver(wires).observe(document.body); room.querySelectorAll('img').forEach(i => i.addEventListener('load', wires));
  // entrances
  if (!calm && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main section:not(.hero)').forEach(s => { s.querySelectorAll('h2,h2~p,h2~a,.film video,.count li,.fshot,.flist button,.chips,.tabs button,.hand video,.gr figure,.gr-n,.room figure,.code>*,.tools>figure,.tools dl>div,.pages figure,.dl-b>*,.qs details,.gear-h p').forEach((e, i) => { e.classList.add('rv'); e.style.setProperty('--i', i % 6); seen.observe(e); }); }); seen.observe(room); seen.observe($('ends')); wall.querySelectorAll('.unit').forEach((e, i) => { e.classList.add('rv'); e.style.setProperty('--i', i % 10); seen.observe(e); });
  } else { room.classList.add('in'); $('ends').classList.add('in'); }
})();
