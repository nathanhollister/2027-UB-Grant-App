'use strict';
(() => {
  const picker = document.getElementById('county-options');
  const status = document.getElementById('filter-status');
  const buttons = Array.from(picker.querySelectorAll('button[data-pick]'));
  const rows = Array.from(document.querySelectorAll('tr[data-county]'));
  const filterBar = document.getElementById('filters');
  const selected = () => (new URL(location.href).searchParams.get('county') || 'all').toLowerCase();
  function render() {
    const current = selected();
    const active = buttons.find(b => b.dataset.pick === current) || buttons[0];
    const value = active.dataset.pick;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === active));
    for (const row of rows) row.hidden = value !== 'all' && !['wv', value].includes(row.dataset.county);
    const count = document.querySelectorAll('#attendance .school:not([hidden])').length;
    status.textContent = count + ' schools · ' + (value === 'all' ? '4 districts' : active.textContent + ' County');
    document.title = (value === 'all' ? 'School comparison' : active.textContent + ' County schools') + ' | WVU Tech Upward Bound';
  }
  function size() {
    document.documentElement.style.setProperty('--controls', filterBar.getBoundingClientRect().height + 14 + 'px');
  }
  picker.hidden = false;
  render();
  size();
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(filterBar);
  for (const b of buttons) b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    const url = new URL(location.href);
    if (b.dataset.pick === 'all') url.searchParams.delete('county');
    else url.searchParams.set('county', b.dataset.pick);
    const blocks = Array.from(document.querySelectorAll('main section'));
    const start = filterBar.getBoundingClientRect().bottom + 10;
    // Use the main visible table. On short county lists the last section
    // cannot reach the top of the window, even after following its link.
    const visible = section => {
      const rect = section.getBoundingClientRect();
      return Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, start));
    };
    const target = blocks.reduce((best, s) => visible(s) > visible(best) ? s : best);
    const align = getComputedStyle(filterBar).position === "sticky" && target && blocks[0].getBoundingClientRect().top < start - 15;
    if (align) url.hash = target.id;
    else url.hash = '';
    history.pushState(null, '', url);
    render();
    size();
    if (align) target.scrollIntoView({block:'start'});
  });
  window.addEventListener('popstate', render);
})();
