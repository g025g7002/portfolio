/* ══════════════════════════════════════════════════════════════
   PLAYLOG — 筛选逻辑(games.html 专用)
   芯片:ALL / FAVORITE / プラチナ / クリア / 運営中
   ══════════════════════════════════════════════ */
(function playlogFilter() {
  const chips  = [...document.querySelectorAll('.pl-chip')];
  const rows   = [...document.querySelectorAll('.pl-row')];
  const groups = [...document.querySelectorAll('.pl-group')];
  const count  = document.getElementById('pl-count');
  if (!chips.length || !rows.length) return;

  const total = rows.length;

  function match(row, filter) {
    if (filter === 'all')   return true;
    if (filter === 'fav')   return row.dataset.fav === '1';
    if (filter === 'plat')  return row.dataset.stat === 'plat';
    if (filter === 'clear') return row.dataset.stat === 'clear' || row.dataset.stat === 'plat';
    if (filter === 'live')  return row.dataset.stat === 'live';
    return true;
  }

  function apply(filter) {
    let shown = 0;
    rows.forEach(row => {
      const ok = match(row, filter);
      row.classList.toggle('hide', !ok);
      if (ok) shown++;
    });
    // 隐藏组内没有可见条目的年份分组
    groups.forEach(g => {
      const anyVisible = [...g.querySelectorAll('.pl-row')].some(r => !r.classList.contains('hide'));
      g.classList.toggle('hide', !anyVisible);
    });
    if (count) count.textContent = shown + ' / ' + total + ' ENTRIES';
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      apply(chip.dataset.filter);
    });
  });
})();
