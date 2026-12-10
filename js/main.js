/* Alim's — shared interactions (all pages) */
(() => {
  const root = document.documentElement;
  const hasGsap = typeof window.gsap !== 'undefined';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  window.ALIMS = {
    wa: {
      kanakia: '919588329225',
      saibaba: '918779665724',
      naya: '918779847367',
      jesal: '919588329225'
    },
    waLink(num, text) { return `https://wa.me/${num}?text=${encodeURIComponent(text)}`; },
    toast(msg) {
      let t = $('.toast');
      if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
      t.textContent = msg; t.classList.add('on');
      clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2400);
    }
  };

  /* ---------- live open / closed (10am – 10pm IST, every day) ---------- */
  function istNow() {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const h = +p.find(x => x.type === 'hour').value, m = +p.find(x => x.type === 'minute').value;
    return { h, m, mins: h * 60 + m };
  }
  function updateStatus() {
    const { mins } = istNow();
    const open = mins >= 600 && mins < 1320;
    $$('.status').forEach(el => {
      el.classList.toggle('is-closed', !open);
      if (open) {
        const left = 1320 - mins;
        el.textContent = left <= 60 ? `Open · closes in ${left} min` : 'Open now · till 10 pm';
      } else {
        el.textContent = 'Closed · opens 10 am';
      }
    });
    $$('[data-clock]').forEach(el => {
      el.textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date());
    });
  }
  updateStatus(); setInterval(updateStatus, 30000);

  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  /* ---------- menu ---------- */
  const menu = $('.menu'), menuBtn = $('.hdr__menu');
  let menuOpen = false;
  function toggleMenu(force) {
    menuOpen = typeof force === 'boolean' ? force : !menuOpen;
    root.classList.toggle('menu-open', menuOpen);
    menuBtn && menuBtn.setAttribute('aria-expanded', menuOpen);
    menuBtn && ($('.hdr__menu-txt', menuBtn).textContent = menuOpen ? 'Close' : 'Menu');
    if (!menu) return;
    if (hasGsap && !reduce) {
      gsap.killTweensOf(menu);
      if (menuOpen) {
        gsap.set(menu, { visibility: 'visible' });
        gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .8, ease: 'expo.inOut' });
        gsap.fromTo($$('.menu__links a', menu), { yPercent: 110 }, { yPercent: 0, duration: .9, stagger: .06, ease: 'expo.out', delay: .3 });
      } else {
        gsap.to(menu, { clipPath: 'inset(100% 0 0% 0)', duration: .7, ease: 'expo.inOut', onComplete: () => gsap.set(menu, { visibility: 'hidden' }) });
      }
    } else {
      menu.style.visibility = menuOpen ? 'visible' : 'hidden';
      menu.style.clipPath = menuOpen ? 'inset(0)' : 'inset(0 0 100% 0)';
    }
    lenis && (menuOpen ? lenis.stop() : lenis.start());
  }
  menuBtn && menuBtn.addEventListener('click', () => toggleMenu());
  addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) toggleMenu(false); });
  $$('.menu__links a').forEach(a => {
    a.addEventListener('mouseenter', () => {
      const i = a.dataset.img;
      $$('.menu__preview img').forEach(img => img.classList.toggle('on', img.dataset.key === i));
    });
  });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined' && !reduce) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    if (hasGsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -80 }); }
    }));
  }
  window.ALIMS.lenis = lenis;

  /* ---------- cursor ---------- */
  if (fine && hasGsap) {
    const c = document.createElement('div');
    c.className = 'cursor'; c.innerHTML = '<span class="cursor__txt"></span>';
    document.body.appendChild(c);
    const txt = $('.cursor__txt', c);
    const xTo = gsap.quickTo(c, 'x', { duration: .45, ease: 'power3' });
    const yTo = gsap.quickTo(c, 'y', { duration: .45, ease: 'power3' });
    addEventListener('mousemove', e => { xTo(e.clientX); yTo(e.clientY); });
    document.addEventListener('mouseover', e => {
      const big = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button, input, select, textarea, label');
      c.classList.toggle('is-big', !!big);
      c.classList.toggle('is-link', !big && !!link);
      if (big) txt.textContent = big.dataset.cursor;
    });
    document.addEventListener('mouseleave', () => c.classList.add('is-hidden'));
    document.addEventListener('mouseenter', () => c.classList.remove('is-hidden'));
  }

  /* ---------- magnetic buttons ---------- */
  if (fine && hasGsap && !reduce) {
    $$('[data-magnetic]').forEach(el => {
      const xTo = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
      const yTo = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * .35);
        yTo((e.clientY - r.top - r.height / 2) * .35);
      });
      el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
    });
  }

  /* ---------- real videos: load + play only when on screen ---------- */
  const vids = $$('video[data-src]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      const v = en.target;
      if (en.isIntersecting) {
        if (!v.src) { v.src = v.dataset.src; }
        if (!reduce) v.play().catch(() => {});
      } else if (v.src) v.pause();
    }), { rootMargin: '200px 0px' });
    vids.forEach(v => io.observe(v));
  } else vids.forEach(v => { v.src = v.dataset.src; });

  $$('.reel__sound').forEach(btn => btn.addEventListener('click', () => {
    const v = $('video', btn.closest('.reel'));
    const willUnmute = v.muted;
    $$('.reels video').forEach(o => { o.muted = true; });
    $$('.reel__sound').forEach(b => { b.classList.remove('on'); b.textContent = 'Sound off'; });
    if (willUnmute) { v.muted = false; v.play().catch(() => {}); btn.classList.add('on'); btn.textContent = 'Sound on'; }
  }));

  /* ---------- home hero slideshow ---------- */
  const slides = $$('.hero__slide'), dots = $$('.hero__dots button');
  if (slides.length > 1) {
    let cur = 0, timer;
    const show = i => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === cur));
      dots.forEach((d, k) => { d.classList.remove('on'); if (k === cur) { void d.offsetWidth; d.classList.add('on'); } });
      clearTimeout(timer); if (!reduce) timer = setTimeout(() => show(cur + 1), 6000);
    };
    dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
    show(0);
  }

  /* ---------- copy address ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); ALIMS.toast('Address copied'); }
    catch { ALIMS.toast(b.dataset.copy); }
  }));

  /* ---------- WhatsApp quick forms (bridal date etc.) ---------- */
  $$('form[data-wa]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(f);
    let msg = f.dataset.wa;
    fd.forEach((v, k) => { msg = msg.replace(`{${k}}`, v || '-'); });
    window.open(ALIMS.waLink(ALIMS.wa.kanakia, msg), '_blank', 'noopener');
  }));

  /* ---------- page transitions ---------- */
  const pt = $('.pt');
  $$('a[href$=".html"], a[href="./"], a[href="index.html"]').forEach(a => {
    if (a.target === '_blank') return;
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !pt || !hasGsap || reduce) return;
      const href = a.getAttribute('href');
      e.preventDefault();
      gsap.set(pt, { transformOrigin: 'bottom' });
      gsap.to(pt, { scaleY: 1, duration: .6, ease: 'expo.inOut', onComplete: () => { location.href = href; } });
    });
  });
  addEventListener('pageshow', e => { if (e.persisted && pt && hasGsap) gsap.set(pt, { scaleY: 0 }); });

  /* ---------- no GSAP: just show the page ---------- */
  if (!hasGsap) {
    root.classList.remove('is-loading');
    $('.preloader') && $('.preloader').remove();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  /* ---------- intro: preloader (first visit) or wipe-in ---------- */
  const pre = $('.preloader');
  const firstVisit = !sessionStorage.getItem('alims-seen');
  const intro = gsap.timeline({ paused: true });

  function startPage() {
    root.classList.remove('is-loading');
    ScrollTrigger.refresh();
    intro.play();
  }

  if (pre && firstVisit && !reduce) {
    sessionStorage.setItem('alims-seen', '1');
    const count = $('.preloader__count', pre), bar = $('.preloader__bar', pre);
    const n = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => { pre.remove(); } });
    tl.from($$('.preloader__word span', pre), { yPercent: 105, stagger: .06, duration: 1, ease: 'expo.out' })
      .to(n, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(n.v)).padStart(3, '0'); } }, 0)
      .to(bar, { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, 0)
      .to($$('.preloader__word span', pre), { yPercent: -105, stagger: .04, duration: .7, ease: 'expo.in' }, '+=.1')
      .add(startPage, '-=.1')
      .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut' }, '-=.2');
  } else {
    pre && pre.remove();
    if (pt && !reduce) {
      gsap.set(pt, { scaleY: 1, transformOrigin: 'top' });
      gsap.to(pt, { scaleY: 0, duration: .8, ease: 'expo.inOut', delay: .05 });
    }
    startPage();
  }

  if (reduce) return;

  intro.from('[data-intro]', { y: 24, autoAlpha: 0, duration: .9, stagger: .07, ease: 'expo.out' }, .15);

  /* split-line reveals */
  if (window.SplitText) {
    $$('[data-split]').forEach(el => {
      const s = SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: self => gsap.from(self.lines, {
        yPercent: 105, duration: 1.1, stagger: .08, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      }) });
    });
  }

  /* fade-ups */
  $$('[data-up]').forEach(el => gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));

  /* image reveals */
  $$('[data-reveal]').forEach(el => {
    const inner = el.querySelector('img, video');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } });
    tl.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'expo.inOut' });
    inner && tl.from(inner, { scale: 1.3, duration: 1.6, ease: 'expo.out' }, 0);
  });

  /* parallax */
  $$('[data-speed]').forEach(el => {
    const sp = parseFloat(el.dataset.speed);
    gsap.fromTo(el, { yPercent: -sp * 50 }, { yPercent: sp * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* counters */
  $$('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => { el.firstChild.nodeValue = o.v.toFixed(dec); } });
  });

  /* marquees — direction follows scroll, speeds up with velocity */
  $$('.marquee__track').forEach(track => {
    track.innerHTML += track.innerHTML;
    const tw = gsap.to(track, { xPercent: -50, duration: parseFloat(track.dataset.dur || 26), ease: 'none', repeat: -1 });
    let dir = track.dataset.dir === 'right' ? -1 : 1;
    if (dir < 0) tw.progress(1).timeScale(-1);
    ScrollTrigger.create({ onUpdate: self => {
      const v = self.getVelocity();
      const boost = 1 + Math.min(Math.abs(v) / 400, 4);
      const d = (self.direction === 1 ? 1 : -1) * dir;
      gsap.to(tw, { timeScale: d * boost, duration: .2, overwrite: true });
      gsap.to(tw, { timeScale: d, duration: 1.2, delay: .25 });
    } });
  });

  /* stacked cards */
  if (innerWidth > 1000) $$('.stack__card').forEach((card, i, all) => {
    if (i === all.length - 1) return;
    gsap.fromTo(card, { scale: 1, filter: 'brightness(1)' }, { scale: .92, filter: 'brightness(.6)', ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top bottom', end: 'top 90px', scrub: true } });
  });

  /* timeline rail */
  $$('.tl').forEach(tl => {
    const rail = $('.tl__rail i', tl);
    gsap.to(rail, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: true } });
    $$('li', tl).forEach(li => ScrollTrigger.create({ trigger: li, start: 'top 60%', onToggle: s => li.classList.toggle('is-on', s.isActive || s.progress === 1), onLeave: () => li.classList.add('is-on'), onLeaveBack: () => li.classList.remove('is-on') }));
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
