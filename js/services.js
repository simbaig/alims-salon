/* Services: filters, accordion, quiz */
(() => {
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const g = window.gsap;
  const items = $$('.svc');

  function setOpen(li, open) {
    const body = li.querySelector('.svc__body');
    li.classList.toggle('is-open', open);
    li.querySelector('.svc__head').setAttribute('aria-expanded', open);
    if (g) g.to(body, { height: open ? 'auto' : 0, duration: .7, ease: 'expo.inOut', onComplete: () => window.ScrollTrigger && ScrollTrigger.refresh() });
    else body.style.height = open ? 'auto' : '0';
  }
  items.forEach(li => li.querySelector('.svc__head').addEventListener('click', () => {
    const open = !li.classList.contains('is-open');
    items.forEach(o => o !== li && o.classList.contains('is-open') && setOpen(o, false));
    setOpen(li, open);
  }));

  function filter(cat) {
    $$('.filter').forEach(b => b.classList.toggle('is-on', b.dataset.f === cat));
    const show = items.filter(li => cat === 'all' || li.dataset.cat === cat);
    items.forEach(li => li.classList.toggle('is-hidden', !show.includes(li)));
    if (g) g.fromTo(show, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, stagger: .05, ease: 'expo.out' });
    window.ScrollTrigger && ScrollTrigger.refresh();
  }
  $$('.filter').forEach(b => b.addEventListener('click', () => filter(b.dataset.f)));

  const hash = location.hash.slice(1);
  if (hash && $$(`.filter[data-f="${hash}"]`).length) {
    filter(hash);
    const first = items.find(li => li.dataset.cat === hash);
    first && setTimeout(() => setOpen(first, true), 600);
  }

  /* quiz */
  const steps = $$('.quiz__step'), bars = $$('.quiz__count i');
  const ans = [];
  const R = {
    frizz: ['Keratin', 'Smoothening or keratin will take the frizz out for months. We check your hair first and tell you which one it needs.', 'Keratin & smoothening'],
    dull: ['Balayage', 'Some dimension will wake it up &mdash; soft highlights or a hand-painted balayage that grows out without a line.', 'Highlights & balayage'],
    damage: ['Hair botox', 'Repair before anything else: hair botox or Olaplex, then a trim to lose the broken ends.', 'Hair botox & Olaplex'],
    shape: ['A fresh cut', 'A cut matched to your face shape and how much time you want to spend on it every morning.', 'Haircut & styling']
  };
  function go(i) {
    steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    bars.forEach((b, j) => b.classList.toggle('on', j <= i));
    g && g.from(steps[i].children, { y: 24, autoAlpha: 0, duration: .6, stagger: .06, ease: 'expo.out' });
  }
  $$('.quiz__opt').forEach(b => b.addEventListener('click', () => {
    const q = +b.closest('.quiz__step').dataset.q;
    ans[q] = b.dataset.v;
    if (q < 2) return go(q + 1);
    let [title, text, svc] = R[ans[0]];
    if (ans[1] === 'low' && ans[0] === 'dull') text += ' Ask for a low-maintenance, rooted look.';
    if (ans[2] === 'wedding') { title = 'Bridal trial'; text = 'Book a bridal trial first &mdash; we will plan hair and skin prep around your date. ' + text; svc = 'Bridal & party makeup'; }
    if (ans[2] === 'party') text += ' Add a blow-dry on the day of the party.';
    document.getElementById('quiz-title').textContent = title;
    document.getElementById('quiz-text').innerHTML = text;
    document.getElementById('quiz-book').href = 'book.html?s=' + encodeURIComponent(svc);
    document.getElementById('quiz-wa').href = 'https://wa.me/919588329225?text=' + encodeURIComponent(`Hi Alim's, I took the quiz on your site and it suggested ${title}. Can you tell me more?`);
    go(3);
  }));
  document.getElementById('quiz-reset').addEventListener('click', () => { ans.length = 0; go(0); });
})();
