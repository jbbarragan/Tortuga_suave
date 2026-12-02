(() => {
  const intro = document.getElementById('intro');
  const dismiss = () => intro.remove();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    intro.classList.add('show'); setTimeout(dismiss, 2550);
    document.getElementById('skip-intro').onclick = dismiss;
    addEventListener('keydown', e => { if(e.key === 'Escape') dismiss(); });
  } else dismiss();
  const search = document.createElement('input');
  search.type='search';search.placeholder='Buscar sección';search.className='side-search';
  search.setAttribute('aria-label','Buscar sección del reporte');
  document.getElementById('toc').before(search);
  search.oninput=()=>document.querySelectorAll('#toc li').forEach(li=>{
    li.hidden=!li.textContent.toLocaleLowerCase().includes(search.value.toLocaleLowerCase());
  });
  const main=document.getElementById('content');
  new MutationObserver(()=>{
    if(main.querySelector('h1')&&!main.querySelector('.reading-tools')){
      const nav=document.createElement('div');nav.className='reading-tools';
      nav.innerHTML='<button type="button">Imprimir sección</button><a href="#/simulacion">Ver movimiento ↗</a>';
      nav.querySelector('button').onclick=()=>print();main.prepend(nav);
    }
  }).observe(main,{childList:true});
})();
