// The small bench in the first screen. All readings were taken from the app's own solver
// (MV1300 230 V, PA120, MV1009 in delta) for every way of connecting the three cables.
(() => {
  const RUN = { 0: ['2.789', '71.3', 1498], 25: ['3.001', '471.9', 1482], 50: ['3.557', '882.1', 1465], 75: ['4.350', '1.30k', 1447], 100: ['5.296', '1.74k', 1427] };
  const COL = ['#e0342b', '#f2c21b', '#2f7be8'], NAME = ['red', 'yellow', 'blue'], T = ['U1', 'V1', 'W1'];
  const wide = { W: 1400, H: 750, pack: [0, 60], meter: [640, 70], motor: [975, 350], rest: [[940, 478], [940, 544], [940, 610]], up: [70, 92, 114] };
  const tall = { W: 640, H: 945, pack: [38, 0], crop: 440, meter: [5, 465], motor: [225, 565], rest: [[330, 500], [410, 522], [490, 500]], up: [60, 60, 60] };
  const $ = id => document.getElementById(id), svg = $('world'), say = $('say'), sw = $('sw'), ld = $('ld'), mq = matchMedia('(max-width:1000px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const S = { at: [null, null, null], on: false, load: 0, pick: -1, trip: 0, ran: false, rev: false }; let L, pos, drag = null, timer = 0;
  const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const PK = { aL1: [178, 92], aL2: [218, 92], aL3: [258, 92] }, MT = { Ii: [40, 26], Io: [80, 26], V1: [130, 26], V2: [165, 26], V3: [200, 26] }, MO = { W2: [155, 40], U2: [255, 40], V2: [305, 40], U1: [155, 80], V1: [255, 80], W1: [305, 80] };
  const from = i => i ? add(L.pack, PK['aL' + (i + 1)]) : add(L.meter, MT.Io), sock = t => add(L.motor, MO[t]);
  const path = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], g = Math.min(150, Math.hypot(dx, dy) * .28) + 18; return `M${a} C${a[0] + dx * .25},${a[1] + dy * .25 + g} ${a[0] + dx * .75},${a[1] + dy * .75 + g} ${b}`; };
  // into the meter from above, and out of it over the top and down its right side, so that no cable covers its screen
  const over = (a, b, up) => `M${a} C${a[0] + (b[0] - a[0]) * .2},${Math.min(a[1], b[1]) - up} ${b[0]},${b[1] - up} ${b}`;
  const out = (a, b) => { const x = L.meter[0] + 262, y = a[1] + 40; if (b[1] < y + 30 && b[0] > x) return `M${a} C${a[0]},${a[1] - 90} ${b[0] - 20},${b[1] - 90} ${b}`; return `M${a} C${a[0]},${a[1] - 78} ${x},${a[1] - 78} ${x},${y} C${x},${y + Math.max(60, (b[1] - y) * .8)} ${b[0] - 70},${b[1] + 46} ${b}`; };
  const wire = (d, c, cls = '') => `<g class="w ${cls}"><path class="halo" d="${d}" stroke="${c}"/><path class="edge" d="${d}"/><path class="core" d="${d}" stroke="${c}"/><path class="cur" d="${d}"/></g>`;
  const img = (n, p, w, h) => `<image href="img/${n}.webp" x="${p[0] - 20}" y="${p[1] - 20}" width="${w + 40}" height="${h + 40}"/>`;
  function build() {
    L = mq.matches ? tall : wide; svg.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`);
    const [px, py] = L.pack, pk = n => L.crop ? `<svg x="${px - 20}" y="${py}" width="600" height="${L.crop}" viewBox="0 20 600 ${L.crop}"><image href="img/${n}.webp" width="600" height="720"/></svg>` : img(n, L.pack, 560, 680);
    const [mx, my] = L.meter, [ox, oy] = L.motor, m = k => add(L.meter, MT[k]), p = k => add(L.pack, PK[k]);
    pos = S.at.map((t, i) => t ? sock(t) : [...L.rest[i]]);
    svg.innerHTML = `<g>${pk('pack0')}</g><g class="on1">${pk('pack1')}</g>${img('motor', L.motor, 420, 370)}<g>${[1, 2].map(i => wire('M0 0', COL[i], 'l' + i)).join('')}</g>${img('meter', L.meter, 240, 470)}
      <g class="shaft" style="transform-origin:${ox + 392}px ${oy + 217}px"><circle cx="${ox + 392}" cy="${oy + 217}" r="19" fill="#c9ced1"/><rect x="${ox + 389}" y="${oy + 199}" width="6" height="18" rx="2" fill="#d9241c"/></g>
      ${wire(over(p('aL1'), m('Ii'), L.up[0]), COL[0], 'fixed f0')}${wire(path(m('Ii'), m('V1')), COL[0], 'fixed')}${wire(over(p('aL2'), m('V2'), L.up[1]), COL[1], 'fixed')}${wire(over(p('aL3'), m('V3'), L.up[2]), COL[2], 'fixed')}
      ${wire(path(sock('U1'), sock('W2')), COL[2], 'fixed dl')}${wire(path(sock('V1'), sock('U2')), COL[0], 'fixed dl')}${wire(path(sock('W1'), sock('V2')), COL[1], 'fixed dl')}
      <g id="loose">${wire('M0 0', COL[0], 'l0')}</g>
      <g class="lcd"><rect x="${mx + 34}" y="${my + 96}" width="172" height="112" rx="4" fill="#a2b29c"/>${['V', 'A', 'W'].map((u, i) => `<text id="m${i}" x="${mx + 46}" y="${my + 128 + i * 31}">0.0</text><text class="u" x="${mx + 186}" y="${my + 128 + i * 31}">${u}</text>`).join('')}</g>
      <g class="rpm"><rect x="${ox + 2}" y="${oy + 28}" width="100" height="32" rx="4"/><text id="rpm" x="${ox + 52}" y="${oy + 51}">0 rpm</text></g>
      ${T.map(t => { const q = sock(t); return `<g class="tg" data-t="${t}"><circle class="ring" cx="${q[0]}" cy="${q[1]}" r="17"/><circle cx="${q[0]}" cy="${q[1]}" r="24" fill="transparent"/></g>`; }).join('')}
      ${COL.map((c, i) => `<g class="plug" id="pl${i}" data-i="${i}" tabindex="0" role="button"><circle r="38" fill="transparent"/><circle class="pick" r="24"/><circle r="15" fill="${c}" stroke="#15181b" stroke-width="3"/><circle r="5" fill="#15181b"/></g>`).join('')}`;
    draw(); show();
  }
  function draw() {
    pos.forEach((q, i) => { const g = svg.querySelector('.l' + i), d = i ? path(from(i), q) : out(from(0), q); g.querySelectorAll('path').forEach(e => e.setAttribute('d', d)); const p = $('pl' + i); p.setAttribute('transform', `translate(${q})${S.at[i] && !(drag && drag.i === i) ? ' scale(.62)' : ''}`); p.setAttribute('aria-label', `${NAME[i]} cable, ${S.at[i] ? 'in ' + S.at[i] : 'loose'}. Press Enter to move it to the next socket.`); });
  }
  function solve() {
    const n = S.at.filter(Boolean).length;
    if (!S.on) return { k: 'off', n, v: ['0.0', '0.000', '0.0'], r: 0 };
    if (n === 3) { const a = S.at.map(t => T.indexOf(t)), cw = (a[1] - a[0] + 3) % 3 === 1, r = RUN[S.load]; return { k: 'run', n, cw, v: ['230.0', r[0], r[1]], r: r[2] }; }
    if (n === 2) return { k: 'hum', n, v: ['230.0', S.at[0] ? 'OL' : '0.000', S.at[0] ? (S.at[1] ? '10.5k' : '1.83k') : '0.0'], r: 0 };
    return { k: 'idle', n, v: ['230.0', '0.000', '0.0'], r: 0 };
  }
  let shown = 0, raf = 0;
  function spin(to) { cancelAnimationFrame(raf); const a = shown, t0 = performance.now(), f = t => { const x = Math.min(1, (t - t0) / (to ? 550 : 900)), v = a + (to - a) * (1 - (1 - x) ** 3); shown = v; $('rpm').textContent = Math.round(v) + ' rpm'; if (x < 1) raf = requestAnimationFrame(f); }; if (calm.matches) { shown = to; $('rpm').textContent = to + ' rpm'; } else raf = requestAnimationFrame(f); }
  function show() {
    const q = solve(), left = 3 - q.n; clearTimeout(timer);
    svg.classList.toggle('powered', S.on); svg.classList.toggle('run', q.k === 'run'); svg.classList.toggle('ccw', q.k === 'run' && !q.cw); svg.classList.toggle('hum', q.k === 'hum');
    S.at.forEach((t, i) => svg.querySelector('.l' + i).classList.toggle('flowing', !!t && (q.k === 'run' || q.k === 'hum')));
    svg.querySelector('.f0').classList.toggle('flowing', q.k === 'run' || q.k === 'hum' && !!S.at[0]); svg.querySelectorAll('.dl').forEach(e => e.classList.toggle('flowing', q.k === 'run' || q.k === 'hum'));
    document.documentElement.classList.toggle('live', q.k === 'run'); q.v.forEach((t, i) => { $('m' + i).textContent = t; }); spin(q.r);
    sw.textContent = S.on ? 'Switch off' : 'Switch on'; sw.setAttribute('aria-pressed', S.on); $('ldl').hidden = q.k !== 'run'; $('ldo').textContent = S.load + ' %'; $('auto').hidden = q.n === 3; $('redo').hidden = q.n !== 3;
    let m;
    if (S.trip) m = '<b>The breaker tripped.</b> Connect the third cable and try again.';
    else if (q.k === 'hum') { m = '<b>The motor hums and does not turn.</b> One phase is missing.'; timer = setTimeout(() => { S.on = false; S.trip = 1; show(); }, 5800); }
    else if (q.k === 'run' && !q.cw) { m = `<b>${q.r} rpm, anticlockwise.</b> Swapping two cables turned it around.`; S.rev = true; }
    else if (q.k === 'run' && S.load) m = `<b>${q.r} rpm at ${S.load} % load.</b> The current is now ${q.v[1]} A.`;
    else if (q.k === 'run') m = `<b>${q.r} rpm, clockwise.</b> ${S.rev ? 'Now give it some load.' : 'It runs. Now swap two cables.'}`;
    else if (q.k === 'off' && q.n === 3) m = 'All three are in. Switch it on.';
    else if (S.pick >= 0) m = `Now choose <b>U1</b>, <b>V1</b> or <b>W1</b> for the ${NAME[S.pick]} cable.`;
    else if (q.n) m = `${left === 1 ? 'One cable' : 'Two cables'} left. `;
    else m = S.on ? 'The supply is on. Now connect the motor.' : 'Drag the three cables to <b>U1</b>, <b>V1</b> and <b>W1</b>.';
    say.innerHTML = m; svg.classList.toggle('choose', S.pick >= 0 || !!drag); [0, 1, 2].forEach(i => $('pl' + i).classList.toggle('sel', S.pick === i));
  }
  function glide(i, to, done) { const a = [...pos[i]], t0 = performance.now(), ms = calm.matches ? 1 : 380, f = t => { const x = Math.min(1, (t - t0) / ms), e = 1 - (1 - x) ** 3; pos[i] = [a[0] + (to[0] - a[0]) * e, a[1] + (to[1] - a[1]) * e]; draw(); if (x < 1) requestAnimationFrame(f); else done && done(); }; requestAnimationFrame(f); }
  function put(i, t) { const old = S.at[i], j = t ? S.at.indexOf(t) : -1; S.trip = 0; S.at[i] = t; if (j >= 0 && j !== i) { S.at[j] = old; glide(j, old ? sock(old) : L.rest[j]); } S.pick = -1; glide(i, t ? sock(t) : L.rest[i]); show(); }
  const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * L.W, (e.clientY - r.top) / r.height * L.H]; };
  const near = q => T.map(t => [t, Math.hypot(sock(t)[0] - q[0], sock(t)[1] - q[1])]).sort((a, b) => a[1] - b[1])[0];
  svg.addEventListener('pointerdown', e => {
    const p = e.target.closest('.plug'), t = e.target.closest('.tg');
    if (S.pick >= 0) { const n = near(at(e)); if (n[1] < 45) { put(S.pick, n[0]); e.preventDefault(); return; } }
    if (p) { const i = +p.dataset.i; drag = { i, id: e.pointerId, s: at(e), moved: false }; svg.setPointerCapture(e.pointerId); e.preventDefault(); } else if (!t && S.pick >= 0) { S.pick = -1; show(); }
  });
  svg.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const q = at(e); if (!drag.moved && Math.hypot(q[0] - drag.s[0], q[1] - drag.s[1]) < 8) return; if (!drag.moved) { drag.moved = true; svg.classList.add('choose'); } const n = near(q); drag.t = n[1] < 45 ? n[0] : null; pos[drag.i] = drag.t ? sock(drag.t) : q; svg.querySelectorAll('.tg').forEach(g => g.classList.toggle('hit', g.dataset.t === drag.t)); draw(); });
  const up = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; svg.querySelectorAll('.tg').forEach(g => g.classList.remove('hit')); if (e.type === 'pointercancel') put(d.i, S.at[d.i]); else if (d.moved) put(d.i, d.t || null); else { S.pick = S.pick === d.i ? -1 : d.i; show(); } };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  svg.addEventListener('keydown', e => { const p = e.target.closest('.plug'); if (!p || e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); const i = +p.dataset.i; put(i, T[(T.indexOf(S.at[i]) + 1) % 4] || null); });
  sw.onclick = () => { S.on = !S.on; S.trip = 0; show(); };
  ld.oninput = () => { S.load = +ld.value; show(); };
  $('auto').onclick = () => T.forEach((t, i) => setTimeout(() => { if (S.at[i] !== t) put(i, t); }, calm.matches ? 0 : i * 260));
  $('redo').onclick = () => { S.on = false; S.trip = 0; S.load = 0; ld.value = 0; [0, 1, 2].forEach(i => { S.at[i] = null; }); [0, 1, 2].forEach(i => glide(i, L.rest[i])); show(); };
  mq.addEventListener('change', build); build();
})();
