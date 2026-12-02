/* UX/UI interactivo: pentágonos del índice, progreso, búsqueda, subíndice, lightbox, tema oscuro, chips y medidor. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $('#content'), sidebar = $('#sidebar'), toc = $('#toc');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-rv');

  /* ---------- Pentágonos (caparazón) en el índice ---------- */
  const cv = document.createElement('canvas'); cv.className = 'shell-canvas'; cv.setAttribute('aria-hidden', 'true'); sidebar.prepend(cv);
  const ctx = cv.getContext('2d'); let W = 0, H = 0; const mouse = { x: -999, y: -999 }; let shapes = [];
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2); W = sidebar.clientWidth; H = sidebar.clientHeight;
    cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.max(14, Math.round(W * H / 14000));
    while (shapes.length < n) shapes.push(mk()); shapes.length = n;
  }
  function mk() {
    const r = 12 + Math.random() * 30;
    return { x: Math.random() * (W || 266), y: Math.random() * (H || 800), r, a: Math.random() * 6.28, va: (Math.random() - .5) * .006, vx: (Math.random() - .5) * .22, vy: -.06 - Math.random() * .22, o: .16 + Math.random() * .2 };
  }
  function pent(s) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) { const t = s.a + i * 1.2566 - 1.5708; ctx[i ? 'lineTo' : 'moveTo'](s.x + Math.cos(t) * s.r, s.y + Math.sin(t) * s.r); }
    ctx.closePath();
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const s of shapes) {
      const dx = s.x - mouse.x, dy = s.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 110) { const f = (110 - d) / 110; s.vx += dx / (d || 1) * f * .08; s.vy += dy / (d || 1) * f * .08; s.va += f * .002 * (dx > 0 ? 1 : -1); }
      s.vx *= .985; s.vy = s.vy * .985 + (-.12 - s.vy) * .004; s.vx += (Math.random() - .5) * .004;
      s.x += s.vx; s.y += s.vy; s.a += s.va;
      if (s.y < -s.r * 2) { s.y = H + s.r * 2; s.x = Math.random() * W; }
      if (s.x < -s.r * 2) s.x = W + s.r; if (s.x > W + s.r * 2) s.x = -s.r;
      pent(s); ctx.fillStyle = `rgba(6,24,12,${s.o})`; ctx.fill(); ctx.strokeStyle = 'rgba(184,221,143,.07)'; ctx.lineWidth = 1; ctx.stroke();
    }
  }
  function loop() { if (!document.hidden) draw(); requestAnimationFrame(loop); }
  size(); addEventListener('resize', size); new ResizeObserver(size).observe(sidebar);
  sidebar.addEventListener('pointermove', e => { const r = sidebar.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  sidebar.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  reduce ? draw() : loop();

  /* ---------- Logo, buscador en el índice ---------- */
  const kicker = $('.kicker', sidebar);
  const logo = document.createElement('div'); logo.className = 'uni-logo'; logo.innerHTML = '<img src="assets/img/logo_ibero.png" alt="Universidad Iberoamericana">'; kicker.before(logo);
  const sw = document.createElement('div'); sw.className = 'side-search';
  sw.innerHTML = '<input type="search" id="toc-q" placeholder="Buscar sección…" aria-label="Buscar sección"><kbd>/</kbd>'; kicker.after(sw);
  const noRes = document.createElement('p'); noRes.className = 'no-res'; noRes.textContent = 'Sin resultados.'; noRes.hidden = true; toc.after(noRes);
  const q = $('#toc-q');
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase(); let n = 0;
    $$('#toc > li').forEach(li => { const ok = !v || li.firstElementChild.textContent.toLowerCase().includes(v); li.classList.toggle('hide', !ok); n += ok; });
    noRes.hidden = n > 0;
  });
  addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); sidebar.classList.add('open'); q.focus(); }
    else if (e.key === 'Escape' && document.activeElement === q) { q.value = ''; q.dispatchEvent(new Event('input')); q.blur(); }
  });
  const tb = $('.topbar'); if (tb) { const m = document.createElement('img'); m.className = 'mini-logo'; m.src = 'assets/img/logo_ibero.png'; m.alt = 'Universidad Iberoamericana'; tb.appendChild(m); }

  /* ---------- Progreso, volver arriba, tema ---------- */
  const bar = document.createElement('div'); bar.id = 'progress'; document.body.appendChild(bar);
  const fab = document.createElement('div'); fab.className = 'fab';
  fab.innerHTML = '<button id="to-top" aria-label="Volver arriba" title="Volver arriba">↑</button><button id="theme" aria-label="Cambiar tema claro/oscuro" title="Tema claro / oscuro"></button>';
  document.body.appendChild(fab);
  const toTop = $('#to-top');
  function onScroll() {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`; toTop.classList.toggle('show', h.scrollTop > 500);
    spy();
  }
  addEventListener('scroll', onScroll, { passive: true });
  toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const setTheme = t => { document.documentElement.dataset.theme = t; try { localStorage.setItem('tema', t); } catch (e) {} };
  $('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

  /* ---------- Lightbox ---------- */
  let imgs = [], idx = 0, lb;
  function openLB(i) {
    idx = (i + imgs.length) % imgs.length; const im = imgs[idx], cap = im.closest('figure')?.querySelector('figcaption')?.textContent || im.alt;
    if (!lb) {
      lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<button class="x" aria-label="Cerrar">×</button><button class="pv" aria-label="Anterior">‹</button><button class="nx" aria-label="Siguiente">›</button><div style="text-align:center"><img alt=""><p></p></div>';
      lb.onclick = e => { if (e.target === lb) closeLB(); };
      $('.x', lb).onclick = closeLB; $('.pv', lb).onclick = () => openLB(idx - 1); $('.nx', lb).onclick = () => openLB(idx + 1);
      document.body.appendChild(lb); $('.x', lb).focus();
    }
    $('img', lb).src = im.currentSrc || im.src; $('img', lb).alt = im.alt; $('p', lb).textContent = cap;
    $$('.pv,.nx', lb).forEach(b => b.hidden = imgs.length < 2);
  }
  function closeLB() { lb && lb.remove(); lb = null; }
  addEventListener('keydown', e => { if (!lb) return; if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowLeft') openLB(idx - 1); if (e.key === 'ArrowRight') openLB(idx + 1); });

  /* ---------- Subíndice con scrollspy ---------- */
  let heads = [];
  function spy() {
    if (!heads.length) return; let cur = heads[0];
    for (const h of heads) if (h.getBoundingClientRect().top < 140) cur = h;
    $$('.sub a').forEach(a => a.classList.toggle('cur', a.dataset.id === cur.id));
  }
  function buildSub() {
    $$('.sub', toc).forEach(s => s.remove());
    heads = $$('h2', main).filter(h => h.id); const on = $('#toc a.on'); if (!on || heads.length < 2) return;
    const ol = document.createElement('ol'); ol.className = 'sub';
    ol.innerHTML = heads.map(h => `<li><a href="#" data-id="${h.id}">${h.textContent.replace(/\s*#$/, '')}</a></li>`).join('');
    ol.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); sidebar.classList.remove('open'); });
    on.parentElement.appendChild(ol);
  }


  /* ---------- Tortuga que camina al entrar por primera vez (una vez por sesión) ---------- */
  (function () {
    if (reduce) return;
    try { if (sessionStorage.getItem('tortuga')) return; sessionStorage.setItem('tortuga', '1'); } catch (e) {}
    const el = document.createElement('div'); el.className = 'turtle-walk'; el.setAttribute('aria-hidden', 'true');
    const flip = (cls, x, y, rx, ry, rot) => `<ellipse class="fl ${cls}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5c8f45" transform-origin="${x - rx} ${y}" style="transform-origin:20% 50%" transform="rotate(${rot} ${x} ${y})"/>`;
    el.innerHTML = `<svg viewBox="0 0 140 100" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="sh" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#8fb85a"/><stop offset="1" stop-color="#3f6e3a"/></radialGradient></defs>
      <path d="M24 50 L8 46 L8 54 Z" fill="#5c8f45"/>
      <g class="fl a"><ellipse cx="96" cy="12" rx="20" ry="7" fill="#5c8f45" transform="rotate(-30 96 12)"/></g>
      <g class="fl b"><ellipse cx="96" cy="88" rx="20" ry="7" fill="#5c8f45" transform="rotate(30 96 88)"/></g>
      <g class="fl b"><ellipse cx="38" cy="14" rx="14" ry="6" fill="#5c8f45" transform="rotate(-40 38 14)"/></g>
      <g class="fl a"><ellipse cx="38" cy="86" rx="14" ry="6" fill="#5c8f45" transform="rotate(40 38 86)"/></g>
      <g class="head"><ellipse cx="118" cy="50" rx="13" ry="10" fill="#6fa04e"/><circle cx="123" cy="46" r="2.2" fill="#14301f"/><circle cx="123" cy="54" r="2.2" fill="#14301f"/></g>
      <ellipse cx="68" cy="50" rx="42" ry="32" fill="url(#sh)" stroke="#2c5a34" stroke-width="2"/>
      <path d="M68 38 L80 47 L75 61 L61 61 L56 47 Z" fill="#2f5d3a" stroke="#1d3f27" stroke-width="1.5"/>
      <g stroke="#1d3f27" stroke-width="1.4" fill="#4a7d44"><path d="M68 38 L68 22 L86 28 L80 47Z"/><path d="M68 38 L68 22 L50 28 L56 47Z"/><path d="M80 47 L98 46 L100 60 L75 61Z"/><path d="M56 47 L38 46 L36 60 L61 61Z"/><path d="M61 61 L75 61 L72 77 L64 77Z"/></g>
    </svg>`;
    el.style.setProperty('--dur', Math.max(8, Math.min(16, innerWidth / 110)) + 's');
    document.body.appendChild(el); el.addEventListener('animationend', e => { if (e.target === el) el.remove(); });
  })();

  /* ---------- Mejoras por página ---------- */
  function enhance() {
    main.classList.remove('fade'); void main.offsetWidth; main.classList.add('fade');
    // anclas copiables
    $$('h2,h3', main).forEach(h => {
      if (!h.id || h.querySelector('.anchor')) return;
      const a = document.createElement('a'); a.className = 'anchor'; a.href = '#'; a.textContent = '#'; a.title = 'Copiar enlace a esta sección';
      a.onclick = e => { e.preventDefault(); const u = location.href.split('#')[0] + (location.hash.split('#').slice(0, 2).join('#') || '#/inicio') ; history.replaceState(null, '', u); h.scrollIntoView({ behavior: 'smooth' }); navigator.clipboard && navigator.clipboard.writeText(u + '#' + h.id).then(() => { a.textContent = '✓'; setTimeout(() => a.textContent = '#', 1200); }); };
      h.appendChild(a);
    });
    // copiar código
    $$('pre', main).forEach(p => { if (p.querySelector('.copy')) return; const b = document.createElement('button'); b.className = 'copy'; b.textContent = 'Copiar'; b.onclick = () => navigator.clipboard.writeText(p.innerText.replace(/Copiar$/, '').trim()).then(() => { b.textContent = '✓ Copiado'; setTimeout(() => b.textContent = 'Copiar', 1200); }); p.appendChild(b); });
    // lightbox
    imgs = $$('figure img, main > img', main);
    imgs.forEach((im, i) => { im.tabIndex = 0; im.setAttribute('role', 'button'); im.onclick = () => openLB(i); im.onkeydown = e => { if (e.key === 'Enter') openLB(i); }; });
    // chips de estado + medidor
    const th = $$('th', main).map(t => t.textContent.trim()); const ei = th.indexOf('Estado documental'), pi = th.indexOf('Puntos posibles');
    if (ei > -1) {
      const tot = { Documentado: 0, Parcial: 0, Pendiente: 0 }, cls = { Documentado: 'doc', Parcial: 'par', Pendiente: 'pen' };
      $$('tbody tr', main).forEach(r => { const c = r.cells[ei], s = c.textContent.trim(); if (cls[s]) { c.innerHTML = `<span class="chip ${cls[s]}">${s}</span>`; tot[s] += parseInt(r.cells[pi]?.textContent) || 0; } });
      const all = tot.Documentado + tot.Parcial + tot.Pendiente;
      if (all) {
        const m = document.createElement('div'); m.className = 'meter'; m.setAttribute('role', 'img');
        m.setAttribute('aria-label', `Puntos posibles: ${tot.Documentado} documentados, ${tot.Parcial} parciales, ${tot.Pendiente} pendientes`);
        m.innerHTML = `<strong>Avance documental por puntos posibles</strong> (no es calificación)<div class="bar"><i class="a" data-w="${tot.Documentado / all * 100}"></i><i class="b" data-w="${tot.Parcial / all * 100}"></i><i class="c" data-w="${tot.Pendiente / all * 100}"></i></div><div class="leg"><span><i class="dot" style="background:#4f9a64"></i><b>${tot.Documentado}</b> pt documentados</span><span><i class="dot" style="background:#e0b43b"></i><b>${tot.Parcial}</b> pt parciales</span><span><i class="dot" style="background:#d5705c"></i><b>${tot.Pendiente}</b> pt pendientes</span></div>`;
        const rc = $('#rubric-controls', main); (rc || main.firstElementChild).before(m);
        setTimeout(() => $$('.bar i', m).forEach(i => i.style.width = i.dataset.w + '%'), 150);
      }
    }
    // revelado + contadores
    const targets = $$('h2, figure, .table-wrap, .card, .stat, blockquote, .abstract, .stl-viewer, .sim-frame, .meter', main);
    targets.forEach((t, i) => { t.classList.add('rv'); t.style.setProperty('--d', (i % 4) * .06 + 's'); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
      const b = $('b', e.target); if (e.target.classList.contains('stat') && b && /^\d+([.,]\d+)?/.test(b.textContent) && !reduce) count(b);
    }), { threshold: .08 });
    targets.forEach(t => io.observe(t));
    buildSub(); onScroll();
  }
  function count(el) {
    const m = el.textContent.match(/^(\d+(?:[.,]\d+)?)(.*)$/); if (!m) return; const dec = (m[1].split(/[.,]/)[1] || '').length, end = parseFloat(m[1].replace(',', '.')), t0 = performance.now();
    (function s(t) { const p = Math.min(1, (t - t0) / 900), v = end * (1 - Math.pow(1 - p, 3)); el.textContent = v.toFixed(dec) + m[2]; if (p < 1) requestAnimationFrame(s); })(t0);
  }
  let pend = false;
  new MutationObserver(() => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; run(); }); }).observe(main, { childList: true });
  function run() { const h = $('h1,h2', main); if (!h || h.dataset.ux) return; h.dataset.ux = 1; enhance(); }
  run();
})();
