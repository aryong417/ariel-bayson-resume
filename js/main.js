/* Ariel Bayson — résumé interactions */
(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const STAR = 'M20 2c1 8.6 3.4 13 16 18-12.6 5-15 9.4-16 18-1-8.6-3.4-13-16-18 12.6-5 15-9.4 16-18z';

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Split text ---------- */
  document.querySelectorAll('[data-split]').forEach(el => {
    const mode = el.dataset.split;
    const text = el.textContent.trim();
    el.textContent = '';
    if (mode === 'chars') {
      [...text].forEach((c, i) => {
        const s = document.createElement('span');
        s.className = 'ch' + (c === ' ' ? ' sp' : '');
        s.style.setProperty('--i', i);
        s.textContent = c === ' ' ? ' ' : c;
        el.appendChild(s);
      });
    } else {
      text.split(/\s+/).forEach((w, i, arr) => {
        const s = document.createElement('span');
        s.className = 'w';
        s.style.setProperty('--i', i);
        s.textContent = w;
        el.appendChild(s);
        if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
      });
    }
  });

  /* ---------- Stagger indices ---------- */
  document.querySelectorAll('.pill').forEach((p, i) => p.style.setProperty('--i', i));
  document.querySelectorAll('.contact-list [data-reveal]').forEach((p, i) => p.style.setProperty('--i', i));
  document.querySelectorAll('.bullets').forEach(ul => ul.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', i)));

  /* ---------- Timeline bars from data ---------- */
  const T0 = 2012, T1 = 2026;
  document.querySelectorAll('.job').forEach(job => {
    const s = +job.dataset.start, e = +job.dataset.end;
    const bar = job.querySelector('.job-bar i');
    bar.style.setProperty('--l', ((s - T0) / (T1 - T0)) * 100 + '%');
    bar.style.setProperty('--w', ((e - s) / (T1 - T0)) * 100 + '%');
  });

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  const num = document.getElementById('loaderNum');
  body.classList.add('is-loading');
  let pct = 0, ready = false;
  const minTime = reduce ? 0 : 1100;
  const t0 = performance.now();
  const markReady = () => { ready = true; };
  if (document.readyState === 'complete') markReady(); else window.addEventListener('load', markReady);
  setTimeout(markReady, 4000); // safety

  const tick = now => {
    const elapsed = now - t0;
    const target = ready ? 100 : Math.min(90, (elapsed / minTime) * 90);
    pct += (target - pct) * (ready ? 0.18 : 0.08);
    num.textContent = Math.round(pct);
    if (ready && pct > 99.4 && elapsed > minTime) return finish();
    requestAnimationFrame(tick);
  };
  const finish = () => {
    num.textContent = 100;
    loader.classList.add('is-done');
    body.classList.remove('is-loading');
    setTimeout(() => body.classList.add('is-loaded'), reduce ? 0 : 250);
    setTimeout(() => loader.remove(), 1400);
  };
  requestAnimationFrame(tick);

  /* ---------- Count up ---------- */
  const countUp = el => {
    const end = +el.dataset.count, dur = reduce ? 0 : 1400, start = performance.now();
    const step = now => {
      const k = Math.min(1, (now - start) / (dur || 1));
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      el.querySelectorAll?.('[data-count]').forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  const observeAll = () => document.querySelectorAll('[data-reveal], .pill, .tag-1').forEach(el => io.observe(el));
  // wait until the hero choreography has started so nothing pops in behind the loader
  const startObserving = () => setTimeout(observeAll, reduce ? 0 : 700);
  const mo = new MutationObserver(() => { if (body.classList.contains('is-loaded')) { mo.disconnect(); startObserving(); } });
  mo.observe(body, { attributes: true, attributeFilter: ['class'] });

  /* ---------- Scroll-driven: progress, topbar, tagline fill, portrait parallax ---------- */
  const progress = document.getElementById('progress');
  const topbar = document.getElementById('topbar');
  const tagFill = document.querySelector('.tag-fill');
  const portraitImg = document.querySelector('.portrait-desktop img');
  let mx = 0, rot = 0;

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.setProperty('--p', max > 0 ? y / max : 0);
    topbar.classList.toggle('is-visible', y > 260);

    if (tagFill) {
      const r = tagFill.getBoundingClientRect();
      const startY = innerHeight * 0.95, endY = innerHeight * 0.45;
      const p = Math.min(1, Math.max(0, (startY - r.top) / (startY - endY)));
      tagFill.style.setProperty('--p', reduce ? 1 : p.toFixed(3));
    }
    if (portraitImg && !reduce) {
      portraitImg.style.setProperty('--py', (Math.sin(y / 380) * 6).toFixed(2) + 'px');
    }
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Pointer: portrait sway + cursor + magnetic pills ---------- */
  if (fine && !reduce) {
    const cursor = document.getElementById('cursor');
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    window.addEventListener('mousemove', e => {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.remove('is-hidden');
      const nx = e.clientX / innerWidth - 0.5;
      mx = nx * 14; rot = nx * 1.2;
      if (portraitImg) { portraitImg.style.setProperty('--mx', mx.toFixed(1) + 'px'); portraitImg.style.setProperty('--rot', rot.toFixed(2) + 'deg'); }
    });
    document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
    const loop = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll('a, .pill, button, .name-block').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
    });

    document.querySelectorAll('.pill, .nav-cta, .btn-gold, .btn-ghost').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.25;
        const dy = (e.clientY - r.top - r.height / 2) * 0.35;
        el.style.translate = `${dx}px ${dy}px`;
      });
      el.addEventListener('mouseleave', () => { el.style.translate = ''; });
    });
  }

  /* ---------- Click / tap sparkles ---------- */
  if (!reduce) {
    const burst = (x, y) => {
      for (let i = 0; i < 7; i++) {
        const a = (Math.PI * 2 * i) / 7 + Math.random() * 0.5;
        const d = 28 + Math.random() * 30;
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 40 40');
        svg.classList.add('spark');
        svg.innerHTML = `<path d="${STAR}"/>`;
        svg.style.left = x + 'px'; svg.style.top = y + 'px';
        svg.style.setProperty('--dx', Math.cos(a) * d + 'px');
        svg.style.setProperty('--dy', Math.sin(a) * d + 'px');
        if (i % 2) svg.style.fill = '#354B3A';
        body.appendChild(svg);
        setTimeout(() => svg.remove(), 950);
      }
    };
    window.addEventListener('pointerdown', e => {
      if (e.target.closest('a, button')) return;
      burst(e.clientX, e.clientY);
    });
  }
})();
