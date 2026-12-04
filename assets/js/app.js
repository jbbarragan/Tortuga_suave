/* Reporte "Tortuga suave": carga content/*.md y los muestra con un router por hash.
   Para editar el texto basta con modificar los archivos .md; para agregar secciones, añade una entrada a content/index.json. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const main = $('#content'), toc = $('#toc'), sidebar = $('#sidebar'), menuBtn = $('#menu-btn');
  let pages = [], stlSets = {};
  let routeVersion = 0;
  const cache = {};

  const slugify = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  async function getJSON(u) { const r = await fetch(u); if (!r.ok) throw new Error(u + ' → ' + r.status); return r.json(); }
  async function getText(u) { if (cache[u]) return cache[u]; const r = await fetch(u); if (!r.ok) throw new Error(u + ' → ' + r.status); return (cache[u] = await r.text()); }

  function buildToc() {
    toc.innerHTML = pages.map(p => `<li><a href="#/${p.slug}" data-slug="${p.slug}">${p.title}</a></li>`).join('');
  }

  function decorate(root) {
    root.querySelectorAll('[data-pending-video]').forEach(async box => {
      const url = box.dataset.pendingVideo;
      try {
        const response = await fetch(url, {method:'HEAD'});
        if (!response.ok || !box.isConnected) return;
        const video = document.createElement('video');
        video.controls = true; video.preload = 'metadata'; video.playsInline = true;
        video.src = url; video.style.width = '100%';
        video.setAttribute('aria-label', url.includes('error_cople') ? 'Ensayo del cople de manguera' : 'Funcionamiento final de una aleta');
        box.replaceChildren(video);
      } catch (_) { /* Keep the explicit missing-file notice. */ }
    });
    const controls = root.querySelector('#rubric-controls');
    if (controls) {
      controls.innerHTML = `<label>Filtrar criterios <select id="rubric-filter"><option value="Todos">Todos</option><option>Documentado</option><option>Parcial</option><option>Pendiente</option></select></label> <button type="button" id="rubric-print">Imprimir matriz</button><p id="rubric-count" role="status"></p>`;
      const rows = [...root.querySelectorAll('tbody tr')];
      const filter = controls.querySelector('select');
      const apply = () => {
        let visible = 0;
        rows.forEach(row => {
          const show = filter.value === 'Todos' || row.cells[3].textContent.trim() === filter.value;
          row.hidden = !show; if (show) visible++;
        });
        controls.querySelector('#rubric-count').textContent = `${visible} de ${rows.length} criterios visibles. Puntos posibles, no calificación asignada.`;
      };
      filter.addEventListener('change', apply); apply();
      controls.querySelector('button').addEventListener('click', () => {
        const previous = filter.value;
        filter.value = 'Todos'; apply(); window.print();
        filter.value = previous; apply();
      });
    }
    // Tablas con scroll horizontal
    root.querySelectorAll('table').forEach(t => { const w = document.createElement('div'); w.className = 'table-wrap'; t.replaceWith(w); w.appendChild(t); });
    // Normalización editorial de elementos visuales y pies de figura.
    let figureNumber = 0;
    root.querySelectorAll('figure').forEach(fig => {
      fig.removeAttribute('style');
      const cap = fig.querySelector('figcaption');
      if (cap) {
        figureNumber += 1;
        const caption = cap.textContent.trim().replace(/^Fig(?:ura)?\.?\s*\d+[.:–-]?\s*/i, '');
        cap.textContent = `Fig. ${figureNumber}. ${caption}`;
      }
      const im = fig.querySelector('img');
      if (im) im.loading = 'lazy';
    });
    let tableNumber = 0;
    root.querySelectorAll('.table-wrap').forEach(w => {
      tableNumber += 1;
      w.setAttribute('aria-label', `Tabla ${tableNumber}`);
    });
    // Ids en encabezados
    root.querySelectorAll('h2,h3').forEach(h => { h.id = h.id || slugify(h.textContent); });
    // Enlaces externos
    root.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    // Visores STL
    root.querySelectorAll('[data-stl-viewer]').forEach(el => {
      const files = stlSets[el.dataset.stlViewer];
      if (!files) { el.textContent = 'Conjunto STL no definido en content/stl.json: ' + el.dataset.stlViewer; return; }
      window.STLViewer.mount(el, files);
    });
  }

  function pager(i) {
    const prev = pages[i - 1], next = pages[i + 1];
    return `<nav class="pager" aria-label="Navegación entre secciones">
      ${prev ? `<a class="prev" href="#/${prev.slug}"><small>← Anterior</small>${prev.title}</a>` : '<span></span>'}
      ${next ? `<a class="next" href="#/${next.slug}"><small>Siguiente →</small>${next.title}</a>` : '<span></span>'}</nav>`;
  }

  async function route() {
    const thisRoute = ++routeVersion;
    const hash = location.hash.replace(/^#\/?/, '');
    const [slug, anchor] = hash.split('#');
    let i = pages.findIndex(p => p.slug === (slug || 'inicio')); if (i < 0) i = 0;
    const page = pages[i];
    toc.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.slug === page.slug));
    try {
      const md = await getText('content/' + page.file);
      if (thisRoute !== routeVersion) return;
      window.STLViewer && window.STLViewer.disposeAll();
      main.innerHTML = marked.parse(md, { gfm: true }) + pager(i);
      decorate(main);
      document.title = page.title + ' · Tortuga suave';
      if (anchor) { const t = document.getElementById(anchor); t ? t.scrollIntoView() : window.scrollTo(0, 0); } else window.scrollTo(0, 0);
    } catch (e) {
      main.innerHTML = `<h1>No se pudo cargar la página</h1><p>${e.message}</p><p>Si abriste <code>index.html</code> con doble clic, el navegador bloquea la carga de archivos. Sirve la carpeta con <code>python3 serve.py</code> (o usa el Codespace / GitHub Pages).</p>`;
    }
    sidebar.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', () => { const o = sidebar.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  addEventListener('hashchange', route);

  (async () => {
    try {
      [pages, stlSets] = await Promise.all([getJSON('content/index.json'), getJSON('content/stl.json')]);
      buildToc(); route();
    } catch (e) {
      main.innerHTML = `<h1>Error al iniciar</h1><p>${e.message}</p><p>Sirve la carpeta por HTTP: <code>python3 serve.py</code>.</p>`;
    }
  })();
})();
