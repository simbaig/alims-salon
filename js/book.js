/* Booking wizard -> WhatsApp */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const g = window.gsap;
  const SALONS = { kanakia: 'Kanakia', saibaba: 'Sai Baba Nagar', naya: 'Naya Nagar', jesal: 'Jesal Park' };
  const st = { service: [], salon: '', day: null, time: '', name: '', phone: '', note: '' };
  const steps = $$('.bstep'), tabs = $$('.steps-bar button');
  let cur = 0;

  const params = new URLSearchParams(location.search);
  if (params.get('b') && SALONS[params.get('b')]) st.salon = params.get('b');
  if (params.get('s')) {
    const want = params.get('s').toLowerCase().split(/[ &/]+/)[0];
    const match = $$('[data-multi] .opt').find(o => o.dataset.v.toLowerCase().includes(want));
    if (match) st.service.push(match.dataset.v);
  }

  /* options */
  $$('[data-multi] .opt').forEach(o => {
    o.classList.toggle('is-on', st.service.includes(o.dataset.v));
    o.addEventListener('click', () => {
      const v = o.dataset.v, i = st.service.indexOf(v);
      i > -1 ? st.service.splice(i, 1) : st.service.push(v);
      o.classList.toggle('is-on', i === -1); render();
    });
  });
  $$('[data-single] .opt').forEach(o => {
    o.classList.toggle('is-on', st.salon === o.dataset.v);
    o.addEventListener('click', () => {
      st.salon = o.dataset.v;
      $$('[data-single] .opt').forEach(x => x.classList.toggle('is-on', x === o)); render();
    });
  });

  /* days + slots (IST) */
  const ist = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const daysEl = $('#days'), slotsEl = $('#slots');
  const now = ist();
  for (let i = 0; i < 14; i++) {
    const d = new Date(now); d.setDate(now.getDate() + i);
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'day';
    b.innerHTML = `<small>${i === 0 ? 'Today' : i === 1 ? 'Tmrw' : d.toLocaleDateString('en-IN', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-IN', { month: 'short' })}</small>`;
    b.addEventListener('click', () => { st.day = d; st.time = ''; $$('.day').forEach(x => x.classList.toggle('is-on', x === b)); drawSlots(); render(); });
    daysEl.appendChild(b);
  }
  function drawSlots() {
    slotsEl.innerHTML = '';
    const today = st.day && st.day.toDateString() === ist().toDateString();
    const mins = ist().getHours() * 60 + ist().getMinutes();
    for (let m = 600; m <= 1260; m += 30) {
      const h = Math.floor(m / 60), mm = m % 60;
      const label = `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'slot'; b.textContent = label;
      b.disabled = today && m < mins + 30;
      b.classList.toggle('is-on', st.time === label);
      b.addEventListener('click', () => { st.time = label; $$('.slot').forEach(x => x.classList.toggle('is-on', x === b)); render(); });
      slotsEl.appendChild(b);
    }
    g && g.from(slotsEl.children, { y: 12, autoAlpha: 0, duration: .4, stagger: .012, ease: 'expo.out' });
  }

  $$('.fields input, .fields textarea').forEach(i => i.addEventListener('input', () => { st[i.name] = i.value.trim(); render(); }));

  /* ticket */
  function setT(id, v) { const el = $('#' + id); el.textContent = v || '—'; el.classList.toggle('empty', !v); }
  function when() { return st.day ? st.day.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) + (st.time ? ', ' + st.time : '') : ''; }
  function render() {
    setT('t-service', st.service.join(', '));
    setT('t-salon', SALONS[st.salon]);
    setT('t-when', when());
    setT('t-name', st.name);
    $('#berr').textContent = '';
  }

  function valid(i) {
    if (i === 0 && !st.service.length) return 'Pick at least one service.';
    if (i === 1 && !st.salon) return 'Pick a salon.';
    if (i === 2 && !(st.day && st.time)) return 'Pick a day and a time.';
    if (i === 3 && !st.name) return 'Tell us your name.';
    return '';
  }
  function show(i) {
    cur = i;
    steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    tabs.forEach((t, j) => { t.classList.toggle('on', j === i); t.classList.toggle('done', j < i); });
    $('#b-back').style.visibility = i === 0 || i === 4 ? 'hidden' : 'visible';
    $('#b-next').style.display = i === 4 ? 'none' : '';
    $('#b-next').firstChild.nodeValue = i === 3 ? 'Send on WhatsApp ' : 'Next ';
    g && g.from(steps[i].children, { y: 30, autoAlpha: 0, duration: .7, stagger: .06, ease: 'expo.out' });
  }
  function send() {
    const msg = [
      `Hi Alim's ${SALONS[st.salon]}, I'd like to book:`,
      `• Service: ${st.service.join(', ')}`,
      `• When: ${when()}`,
      `• Name: ${st.name}`,
      st.phone ? `• Phone: ${st.phone}` : '',
      st.note ? `• Note: ${st.note}` : '',
      'Please confirm. Thank you!'
    ].filter(Boolean).join('\n');
    const url = ALIMS.waLink(ALIMS.wa[st.salon], msg);
    $('#wa-again').href = url;
    window.open(url, '_blank', 'noopener');
    show(4);
  }
  $('#b-next').addEventListener('click', () => {
    const err = valid(cur);
    if (err) { $('#berr').textContent = err; g && g.fromTo('#berr', { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' }); return; }
    cur === 3 ? send() : show(cur + 1);
  });
  $('#b-back').addEventListener('click', () => cur > 0 && show(cur - 1));
  tabs.forEach((t, j) => t.addEventListener('click', () => {
    if (j < cur || [...Array(j).keys()].every(k => !valid(k))) show(j);
  }));

  render();
  show(st.service.length && st.salon ? 2 : st.service.length ? 1 : 0);
})();
