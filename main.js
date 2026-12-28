(() => {
  const R = window.RELEASE, $ = id => document.getElementById(id);
  // installer
  document.querySelectorAll('[data-installer]').forEach(a => { if (R.ready) a.href = R.url; });
  if (!R.ready) { $('soon').textContent = 'The installer is being uploaded. It will be here within a day.'; $('soon').hidden = false; }
  document.querySelectorAll('[data-v]').forEach(e => { e.textContent = R.version; }); document.querySelectorAll('[data-size]').forEach(e => { e.textContent = R.size; }); document.querySelectorAll('[data-sha]').forEach(e => { e.textContent = R.sha256; });
  // nothing moves while it is off the screen
  const io = new IntersectionObserver(l => l.forEach(e => e.target.classList.toggle('still', !e.isIntersecting)));
  document.querySelectorAll('.hero,.bench').forEach(e => io.observe(e));
})();
