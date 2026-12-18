/* The collections share a viewer. The original drawings are independent
 * canvases, so a loss of WebGL never prevents reading a drawing. */
(function () {
  'use strict';
  const P3 = window.Pais3D;
  const modelVersion = new URL(document.currentScript.src).search;
  const imageFor = key => 'assets/models/' + key + '.webp' + modelVersion;
  const hero = document.getElementById('hero');
  const stage = document.getElementById('stage');
  const sw = document.getElementById('viewmode');
  const strip = hero.querySelector('.model-strip');
  const source = document.getElementById('source');
  const pais = document.body.classList.contains('pais');
  const drawings = {
    pump: ['Ion Pumpy Thing', 'Closed-cycle plasma amplifier', '0566', '1863076717251719301', 0],
    craft: ['Brown-Cahill Method', 'Field propulsion spacecraft', '0712', '1865838548815053118', 2],
    bubble: ['Vacuum Bubble', 'Buoyancy system teaching model', '0403', '1819639375367377026', 0],
    mod: ['Plasma Modulator', 'Low-frequency modulator for open-air combustion', '1474', '1963368183693201644', 0],
    reactor: ['Fusion Drive', 'Proton–boron fusion concept', '', '', 0]
  };
  const patents = window.AdvancedPhysics?.labels || {
    craft: ['Inertial Mass Reduction', 'Craft with a resonant cavity shroud', 'Inertial Mass Craft'],
    heem: ['EM Field Generator', 'High-energy electromagnetic field generator', 'Field Generator'],
    rtsc: ['Superconductor', 'Piezoelectric wire and helical coil', 'Superconductor'],
    fusion: ['Plasma Compression', 'Fusion device with counter-rotating fusors', 'Fusion Device'],
    hfgw: ['Gravitational Waves', 'High-frequency gravitational wave generator', 'Wave Generator']
  };
  const keys = Object.keys(pais ? patents : drawings);
  const buttons = Array.from(strip.querySelectorAll('button'));
  const keyOf = name => pais ? name : 'tmb-' + name;
  const canMove = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const short = index => String(index + 1).padStart(2, '0');
  buttons.forEach((b,i) => {
    const name = keys[i];
    const thumb = document.createElement('img');
    thumb.src = imageFor(keyOf(name));
    thumb.alt = '';
    b.prepend(thumb);
    b.querySelector('b').textContent = pais ? patents[name][2] : drawings[name][0];
  });
  for (const arrow of hero.querySelectorAll('[data-direction]')) {
    arrow.addEventListener('click', () => {
      const i = keys.indexOf(hero.dataset.exhibit);
      buttons[(i + Number(arrow.dataset.direction) + keys.length) % keys.length].click();
    });
  }
  function describeView() {
    const name = hero.dataset.exhibit;
    const summary = document.getElementById('modelSummary');
    const inlet = section === 'inlet' && mode === '3d';
    hero.dataset.layout = mode;
    if (mode === 'exploded') {
      hero.classList.remove('inlet-detail');
      summary.textContent = webgl && !lite ? 'Illustrative spacing · Select a group to see its parts' :
        'Illustrative spacing · Static exploded view';
      return;
    }
    hero.classList.toggle('inlet-detail',inlet);
    if (inlet) {
      summary.innerHTML = '<span>Seed gas</span><span>Ion feed</span><span>Discharge</span>';
    } else summary.textContent = (pais ? patents : drawings)[name][1];
  }
  function describe() {
    const name = hero.dataset.exhibit;
    const i = keys.indexOf(name);
    const data = (pais ? patents : drawings)[name];
    const filing = pais && window.PaisViz.list[i];
    const id = filing ? filing.no : data[2] ? 'TMB-' + data[2] : 'p–¹¹B';
    document.getElementById('drawingId').innerHTML = '<b>FIG. ' + short(i) + '</b><i></i>' + id;
    document.getElementById('modelName').textContent = data[0];
    source.hidden = !pais && !data[3];
    source.dataset.act = pais ? 'read' : 'drawing';
    if (pais) {
      source.dataset.doc = filing.gp;
      source.dataset.tab = 'drawings';
    } else {
      source.dataset.id = data[3];
      source.dataset.index = data[4];
    }
    source.innerHTML = (filing?.study ? 'Study diagrams' : pais ? 'Patent drawings' : name === 'craft' ? 'Original poster' : 'Original sketch') +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>';
    buttons.forEach((b,j) => b.tabIndex = j === i ? 0 : -1);
    const b = buttons[i];
    strip.scrollTo({left: b.offsetLeft - (strip.clientWidth - b.offsetWidth)/2, behavior: canMove ? 'smooth' : 'instant'});
  }

  let selectedPart, spread = new URLSearchParams(location.search).get('spread');
  let lite = new URLSearchParams(location.search).get('lite') === 'on';
  const initialLabels = new URLSearchParams(location.search).get('labels');
  let labels = initialLabels === 'on' ? true : initialLabels === 'off' ? false : undefined;
  let keep = new URLSearchParams(location.search).get('keep') === 'on';
  const initialSection = new URLSearchParams(location.search).get('section');
  let section = !pais && hero.dataset.exhibit === 'pump' && ['side','inlet'].includes(initialSection) ? initialSection : null;
  let instance, shown, mode, inView = true, webgl = P3 && P3.ok;
  function run() {
    if (!instance) return;
    if (inView && !document.hidden && !document.querySelector('dialog[open]')) instance.start();
    else instance.stop();
  }
  function mount() {
    describeView();
    const key = mode !== 'bp' ? keyOf(hero.dataset.exhibit) : null;
    const identity = [key,mode,lite].join('/');
    if (identity !== shown) {
      if (instance) instance.destroy();
      selectedPart = null;
      instance = null;
      stage.querySelector('.sheet-view')?.dispose?.();
      stage.replaceChildren();
      shown = identity;
      stage.classList.toggle('comparison',mode === 'compare');
      if (mode === 'compare') stage.appendChild(window.Inspection.drawing(reference()));
      if (key) {
        const host = document.createElement('div');
        host.className = 'p3d hero3d';
        stage.appendChild(host);
        if (webgl && !lite) instance = P3.create(host,key,{
          compact:true, section, keep, labels, exploded:mode === 'exploded',spread,
          onSpread(value) { spread = value; updateLink(); },
          onLite() {
            const current = selectedPart;
            lite = true;
            mount();
            updateLink();
            if (current) window.EngineeringReference.show(reference(),current);
          },
          onPart(number) {
            selectedPart = number;
            stage.querySelector('.sheet-view')?.locate(number);
            updateLink();
          },
          onLabels(active) { if (mode !== 'exploded') labels = active; updateLink(); },
          onKeep(active) { keep = active; updateLink(); },
          onSection(view) { section = view; if (view === 'inlet') labels = true; describeView(); updateLink(); }
        });
        if (!instance) {
          const variant = mode === 'exploded' ? 'exploded' : section;
          window.Inspection.still(host,reference(),imageFor(key + (variant ? '-' + variant : '') + '-large'),lite && webgl ? () => {
            lite = false;
            mount();
            updateLink();
          } : null);
        }
      }
    }
    stage.setAttribute('aria-hidden', String(!key));
    const surface = key ? '3d' : 'bp';
    if (hero.dataset.viz !== surface) {
      hero.dataset.viz = surface;
      hero.dispatchEvent(new CustomEvent('heroviz', {detail:surface}));
    }
    run();
  }
  function updateLink() {
    try {
      const url = new URL(location.href);
      url.searchParams.set('exhibit', hero.dataset.exhibit);
      url.searchParams.set('viz',mode);
      if (mode === 'exploded' && spread != null) url.searchParams.set('spread',spread);
      else url.searchParams.delete('spread');
      if (lite) url.searchParams.set('lite','on');
      else url.searchParams.delete('lite');
      if (labels != null) url.searchParams.set('labels',labels ? 'on' : 'off');
      if (selectedPart) url.searchParams.set('part',selectedPart);
      else url.searchParams.delete('part');
      if (keep) url.searchParams.set('keep','on');
      else url.searchParams.delete('keep');
      if (section && mode !== 'exploded') url.searchParams.set('section',section);
      else url.searchParams.delete('section');
      history.replaceState(history.state,'',url);
    } catch (_) { /* file URLs in private windows */ }
  }
  function set(m,save) {
    mode = ['bp','exploded','compare'].includes(m) ? m : '3d';
    for (const b of sw.querySelectorAll('button')) {
      b.setAttribute('aria-selected', String(b.dataset.viz === mode));
      b.tabIndex = b.dataset.viz === mode ? 0 : -1;
    }
    mount();
    if (save) {
      updateLink();
      try { localStorage.setItem('hero-viz',mode); } catch (_) {}
    }
  }
  sw.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) set(b.dataset.viz,true);
  });
  for (const tabs of [sw,strip]) {
    tabs.addEventListener('keydown', e => {
      const all = Array.from(tabs.querySelectorAll('button'));
      let i = all.indexOf(e.target);
      if (i < 0) return;
      if (e.key === 'ArrowRight') i++;
      else if (e.key === 'ArrowLeft') i--;
      else if (e.key === 'Home') i = 0;
      else if (e.key === 'End') i = all.length-1;
      else return;
      e.preventDefault();
      const next = all[(i + all.length)%all.length];
      next.click();
      next.focus({preventScroll:true});
    });
  }
  hero.addEventListener('exhibit', () => { section = null; describe(); mount(); updateLink(); });
  hero.addEventListener('p3d-fail', () => {
    const current = selectedPart || new URLSearchParams(location.search).get('part');
    webgl = false;
    shown = null;
    mount();
    if (current && window.EngineeringReference) window.EngineeringReference.show(reference(),current);
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    run();
  }).observe(stage);
  document.addEventListener('visibilitychange',run);
  const modalWatcher = new MutationObserver(run);
  document.querySelectorAll('dialog').forEach(el => modalWatcher.observe(el,{attributeFilter:['open']}));
  window.addEventListener('resize', () => {
    if (instance) instance.resize();
    stage.querySelector('.sheet-view')?.resize();
  });
  document.querySelector('.jump-search').addEventListener('click', () => {
    const q = document.getElementById('q');
    q.focus({preventScroll:true});
    q.select();
    document.getElementById('archive').scrollIntoView({behavior:canMove?'smooth':'instant'});
  });
  // The parts register and the viewer use the same source and exhibit IDs.
  function reference(key = keyOf(hero.dataset.exhibit)) {
    const i = keys.findIndex(name => keyOf(name) === key);
    if (i < 0) return null;
    const name = keys[i];
    const data = (pais ? patents : drawings)[name];
    const filing = pais && window.PaisViz.list[i];
    const post = !pais && data[3] && window.TMB.posts.find(p => p.id === data[3]);
    return { key, name, title:data[0], index:i, library:window.AdvancedPhysics ? 'advanced' : 'pais', filing, post, image:post && data[4],
      id:filing ? filing.no : post ? 'TMB-' + data[2] : 'Archive illustration',
      canLocate:!!webgl && !lite };
  }
  function locate(key, number) {
    const info = reference(key);
    if (!info || !webgl) return;
    if (info.name !== hero.dataset.exhibit) buttons[info.index].click();
    if (mode !== '3d' && mode !== 'compare') set('3d', true);
    if (!instance) return;
    instance.inspectPart(number);
    const detail = stage.querySelector('.p3d-detail');
    detail.querySelector('button').focus({preventScroll:true});
    if (!stage.querySelector('.expanded')) stage.scrollIntoView({block:'center'});
  }
  window.Hero3D = {set, mode:() => mode, reference, locate};
  let pref;
  try { pref = localStorage.getItem('hero-viz'); } catch (_) {}
  describe();
  const params = new URLSearchParams(location.search);
  const requested = params.get('part');
  set(params.get('viz') || (requested ? '3d' : pref) || '3d');
  if (instance && requested && mode !== 'exploded') instance.inspectPart(requested);
})();
