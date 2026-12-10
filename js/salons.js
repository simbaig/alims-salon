/* Salons: map switcher, branch links, gallery filter + lightbox */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const scrollTo = (el, offset = -90) => {
    if (window.ALIMS && ALIMS.lenis) ALIMS.lenis.scrollTo(el, { offset });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: 'smooth' });
  };

  /* map tabs */
  const map = $('#salon-map'), tabs = $$('.mapsec .filter');
  function showMap(key) {
    const t = tabs.find(b => b.dataset.key === key) || tabs[0];
    tabs.forEach(b => b.classList.toggle('is-on', b === t));
    map.src = `https://maps.google.com/maps?q=${t.dataset.lat},${t.dataset.lng}&z=16&output=embed`;
  }
  tabs.forEach(b => b.addEventListener('click', () => showMap(b.dataset.key)));
  $$('[data-map]').forEach(b => b.addEventListener('click', () => { showMap(b.dataset.map); scrollTo($('#map')); }));

  /* #kanakia etc. from other pages: scroll to that card and highlight it */
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target && target.classList.contains('branch')) {
    showMap(target.id);
    setTimeout(() => {
      scrollTo(target);
      target.classList.add('is-flash');
      setTimeout(() => target.classList.remove('is-flash'), 2200);
    }, 450);
  }

  /* gallery filter */
  const items = $$('.gal__item');
  $$('.gal__tabs .filter').forEach(b => b.addEventListener('click', () => {
    $$('.gal__tabs .filter').forEach(o => o.classList.toggle('is-on', o === b));
    items.forEach(it => it.classList.toggle('is-hidden', b.dataset.g !== 'all' && it.dataset.b !== b.dataset.g));
    window.ScrollTrigger && ScrollTrigger.refresh();
  }));

  /* lightbox */
  const lb = $('.lightbox');
  if (!lb) return;
  const img = $('img', lb), cap = $('.lightbox__cap', lb);
  let cur = 0;
  const visible = () => items.filter(it => !it.classList.contains('is-hidden'));
  function open(i) {
    const list = visible(); cur = (i + list.length) % list.length;
    const it = list[cur], src = $('img', it);
    img.src = src.src; img.alt = src.alt; cap.textContent = $('figcaption', it).textContent;
    lb.hidden = false; window.ALIMS && ALIMS.lenis && ALIMS.lenis.stop();
  }
  function close() { lb.hidden = true; window.ALIMS && ALIMS.lenis && ALIMS.lenis.start(); }
  items.forEach(it => $('.gal__btn', it).addEventListener('click', () => open(visible().indexOf(it))));
  $('.lightbox__x', lb).addEventListener('click', close);
  $('.prev', lb).addEventListener('click', () => open(cur - 1));
  $('.next', lb).addEventListener('click', () => open(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') open(cur - 1);
    if (e.key === 'ArrowRight') open(cur + 1);
  });
  let sx = 0;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) open(cur + (d < 0 ? 1 : -1)); });
})();
