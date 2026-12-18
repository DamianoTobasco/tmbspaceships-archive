/* Engineering reference. The numbered entries follow the viewer's own part order.
 * A source can name a material or give an example without specifying a finished part. */
(function () {
  'use strict';
  const dialog = document.getElementById('engineering');
  const viewer = window.Hero3D;
  const notes = window.EngineeringNotes;
  const materials = window.MaterialIdeas;
  const basis = { named:'Named in source', option:'Proposed option', unknown:'Unspecified', effect:'Feature or effect' };
  const normalize = s => s.toLowerCase().replace(/metamaterials/g,'metamaterial').replace(/[-‐‑–—]/g,' ').replace(/\s+/g,' ').trim();
  const icon = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
  const close = icon('M6 6l12 12M6 18 18 6');
  const expand = icon('M6 9l6 6 6-6');
  const open = icon('M5 19 19 5M6 5h13v13');
  const target = icon('M3 12h4m10 0h4M12 3v4m0 10v4M5 12a7 7 0 1 1 14 0 7 7 0 1 1-14 0');
  const download = icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5');
  const search = icon('M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 6 6');
  const $ = s => dialog.querySelector(s);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const sourceImage = info => 'media/' + info.post.md[info.image].f;
  let info, rows;
  // Query parameters leave the post archive and patent reader free to use the hash.
  function updateLink(number) {
    const url = new URL(location.href);
    const exhibit = dialog.open ? info.name : viewer.reference().name;
    url.searchParams.set('exhibit', exhibit);
    if (dialog.open) url.searchParams.set('details', number || 'all');
    else url.searchParams.delete('details');
    try { history.replaceState(history.state, '', url); } catch (_) { /* file URLs */ }
  }
  function sourceLinks() {
    const {filing,post,image} = info;
    if (filing?.study) {
      const d=window.PAIS[filing.gp];
      return '<button data-act="read" data-doc="'+filing.gp+'" data-tab="drawings">Diagrams '+open+'</button>'+
        '<button data-act="read" data-doc="'+filing.gp+'" data-tab="description">Notes '+open+'</button>'+
        '<a target="_blank" rel="noopener" href="'+esc(d.figs[0])+'">Source '+open+'</a>';
    }
    if (filing) {
      return '<button data-act="read" data-doc="' + filing.gp + '" data-tab="drawings">Drawings ' + open + '</button>' +
        '<button data-act="read" data-doc="' + filing.gp + '" data-tab="claims">Claims ' + open + '</button>' +
        '<a target="_blank" rel="noopener" href="' + info.library + '/pdf/' + filing.gp + '.pdf">PDF ' + open + '</a>';
    }
    if (post) {
      return '<button data-act="drawing" data-id="' + post.id + '" data-index="' + image + '">Full drawing ' + open + '</button>' +
        '<button data-act="open" data-id="' + post.id + '">Archive post ' + open + '</button>' +
        (info.key === 'tmb-pump' ? '<a href="?exhibit=pump&amp;viz=3d&amp;section=inlet&amp;keep=on">Inlet detail ' + open + '</a>' : '');
    }
    return '<button data-illustration>View illustration ' + open + '</button>';
  }
  function overview(note) {
    return '<section class="ref-overview" aria-label="Design overview">' +
      '<div class="ref-art"><span>Concept model</span><img src="assets/models/' + info.key + '-large.webp" alt="Illustration of ' + esc(info.title) + '"></div>' +
      '<div class="ref-copy"><div class="ref-sources">' + sourceLinks() + '</div>' +
      '<h3>Proposed operation</h3><p>' + esc(note.overview) + '</p>' +
      '<h3>Reading the drawing</h3><p>' + esc(note.reading) + '</p>' +
      (window.Research?.render(info.key) || '') +
      '<details class="ref-gaps"' + (matchMedia('(min-width: 821px)').matches ? ' open' : '') + '>' +
      '<summary>What’s missing for fabrication' + expand + '</summary><ul>' +
      note.gaps.map(gap => '<li>' + esc(gap) + '</li>').join('') + '</ul></details>' +
      '<p class="ref-limit">The model has no fabrication scale. These sources do not establish performance or safe operating limits.</p></div></section>';
  }
  function citation(r) {
    if (info.filing) {
      return '<button class="ref-cite" data-paragraph="' + r.paragraph + '" title="Open the corresponding passage in the description">' +
        '<span>' + (info.filing.study ? 'Source notes' : 'Read passage') + ' · ' + esc(r.source) + '</span>' + open + '</button>';
    }
    if (!info.post) return '<button class="ref-cite" data-illustration>' + esc(r.source) + open + '</button>';
    // Display the relevant area of the intact original. No additional images to download.
    const [x,y,w,h] = r.crop;
    return '<button class="ref-cite" data-act="drawing" data-id="' + info.post.id + '" data-index="' + info.image + '" title="Open full drawing">' +
      '<span class="ref-crop" style="aspect-ratio:' + w + '/' + h + '"><img alt="" src="' + esc(sourceImage(info)) +
      '" style="width:' + (125000/w) + '%;left:' + (-100*x/w) + '%;top:' + (-100*y/h) + '%"></span>' +
      '<span>' + esc(r.source) + '</span>' + open + '</button>';
  }
  function comparisons(ideas) {
    if (!ideas.length) return '';
    return '<div class="ref-comparison"><h4>Suggested materials</h4>' +
      '<p>These ideas are unverified for this design. The links cover material properties and research.</p>' +
      '<div class="ref-choices">' + ideas.map(idea => {
        const source = materials.sources[idea.source];
        return '<div class="ref-idea"><strong>' + esc(idea.name) + '</strong>' +
          '<p>' + esc(idea.reason) + '</p><p>' + esc(idea.limit) + '</p>' +
          '<a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' +
          esc(source.label) + open + '</a></div>';
      }).join('') + '</div></div>';
  }
  // Lettered IDs belong to the model. Keep their status separate from the
  // material evidence and the original filing's numbers.
  function features(parts) {
    if (!parts.length) return '';
    return '<section class="ref-features"><h4>Component details</h4>' +
      '<p>Lettered labels identify details in this model.</p>' +
      parts.map(part => {
        const id = esc(part.n);
        const origin = window.ComponentGuide.evidence[part.basis];
        return '<div data-feature="' + id + '"><div><span>' + id + '</span><strong>' + esc(part.name) + '</strong>' +
          (info.canLocate ? '<button data-locate="' + id + '" aria-label="Show ' + esc(part.name) + ' in 3D">' +
          target + 'Show in 3D</button>' : '') +
          '</div><p>' + esc(part.text) + '</p><small data-basis="' + part.basis + '">' + origin +
          '</small> <small>· ' + esc(part.source) + '</small></div>';
      }).join('') + '</section>';
  }
  function partRow(p, i, selected) {
    const r = p.record;
    const id = esc(p.n);
    const qualifier = r.basis === 'unknown' ? '' : '<em>' + basis[r.basis] + '</em>';
    const more = p.extras.length ? '<span class="ref-subnames">' +
      p.extras.map(part => esc(part.short)).join(' · ') + '</span>' : '';
    const preview = p.ideas.length ? '<span class="ref-preview"><em>Suggested</em> ' +
      p.ideas.map(idea => esc(idea.name)).join(' / ') + '</span>' : '';
    return '<details class="ref-row" data-kind="' + r.basis + '" data-number="' + id + '"' + (i === selected ? ' open data-initial' : '') + '>' +
      '<summary><span class="ref-id">' + id + '</span><span class="ref-item"><strong>' + esc(p.name) + '</strong>' +
      preview + '<span class="ref-material">' + qualifier + esc(r.material === 'Not specified' ? 'Material unspecified in source' : r.material) + '</span>' + more + '</span>' + expand + '</summary>' +
      '<div class="ref-description"><p>' + esc(r.role) + '</p><p><b>Limits</b> ' + esc(r.limit) + '</p>' +
      comparisons(p.ideas) +
      '<div class="ref-actions">' + citation(r) + (info.canLocate ? '<button class="ref-locate" data-locate="' + id + '">' + target + 'Show in 3D</button>' : '') +
      '</div>' + features(p.extras) + '</div></details>';
  }
  function register(selected) {
    const options = Object.entries(basis).map(([k,v]) => {
      const entries = rows.filter(p => p.record.basis === k);
      const label = k === 'unknown' && entries.every(p => p.ideas.length) ? 'Suggestions' : v;
      return entries.length ? '<option value="' + k + '">' + label + ' (' + entries.length + ')</option>' : '';
    }).join('');
    return '<section class="ref-register" aria-label="Parts and materials"><div class="ref-filters">' +
      '<h3>Parts &amp; materials <span class="ref-count" role="status"></span></h3>' +
      '<div><label>' + search + '<input type="search" placeholder="Find a part or material" aria-label="Find a part or material"></label>' +
      '<select aria-label="Filter by material evidence or suggestions"><option value="">All entries</option>' + options + '</select></div></div>' +
      '<div class="ref-list">' + rows.map((p,i) => partRow(p,i,selected)).join('') +
      '<p class="ref-empty" hidden>No matching entries. <button data-clear>Clear filters</button></p></div></section>';
  }
  function filter() {
    const term = normalize($('input').value);
    const kind = $('select').value;
    let count = 0;
    rows.forEach(p => {
      p.el.hidden = (kind && kind !== p.record.basis) || !p.search.includes(term);
      if (!p.el.hidden) count++;
    });
    $('.ref-count').textContent = count === rows.length ? String(count) : count + ' of ' + rows.length;
    $('.ref-empty').hidden = count !== 0;
    $('.ref-list').scrollTop = 0;
  }
  function downloadURL() {
    const choices = ['A','B'];
    const cols = ['Concept','Source','Ref','Entry','Material or medium','Evidence','Proposed role','Unresolved details','Source location','Source link','Reference link','Scope',
      ...choices.flatMap(k => ['Suggestion ' + k, 'Rationale ' + k, 'Limitation ' + k, 'Property source ' + k]), 'Component details'];
    const doc = info.filing?.study ? window.PAIS[info.filing.gp].src : info.filing ? info.library + '/pdf/' + info.filing.gp + '.pdf' : info.post ? sourceImage(info) : '?exhibit=reactor&viz=bp';
    const href = new URL(doc, location.href).href;
    const data = rows.map(p => {
      const r = p.record;
      const link = new URL('?exhibit=' + info.name + '&details=' + encodeURIComponent(p.n), location.href);
      return [info.title,info.id,p.n,p.name,r.material,basis[r.basis],r.role,r.limit,r.source,info.filing?.study ? window.PAIS[info.filing.gp].figs[r.sheet] : href,link.href,
        'Concept reference only. No fabrication scale or verified performance. Material suggestions are unverified for this design.',
        ...choices.flatMap((_,i) => {
          const idea = p.ideas[i];
          return idea ? [idea.name,idea.reason,idea.limit,materials.sources[idea.source].url] : ['','','',''];
        }),
        p.extras.map(part => [part.n,part.name,window.ComponentGuide.evidence[part.basis],part.source,part.text].join(' · ')).join(' | ')];
    });
    const csv = [cols,...data].map(row => row.map(c => '"' + c.replace(/"/g,'""') + '"').join(',')).join('\r\n');
    return 'data:text/csv;charset=utf-8,%EF%BB%BF' + encodeURIComponent(csv);
  }
  function show(model, number) {
    if (!model || !notes[model.key] || dialog.open) return;
    info = model;
    const note = notes[info.key];
    rows = window.Pais3D.scenes[info.key].parts.map(p => {
      const record = note.parts[p.n];
      const ideas = materials?.parts[info.key]?.[p.n] || [];
      const extras = window.ComponentData?.[info.key]?.extras.filter(part => part.parent === p.n) || [];
      return {n:p.n, name:p.name, record, ideas, extras,
        search:normalize([p.n,p.name,record.material,record.role,record.limit,record.source,window.ComponentData?.[info.key]?.short[p.n],
          ...extras.flatMap(part => [part.n,part.name,part.short,part.source,part.text]),
          ...ideas.flatMap(idea => [idea.name,idea.reason,idea.limit])].join(' '))};
    });
    const explicit = rows.findIndex(p => p.n === number || p.extras.some(part => part.n === number));
    const first = rows.findIndex(p => p.record.basis !== 'effect');
    const selected = explicit < 0 ? Math.max(0, first) : explicit;
    const type = info.filing?.study ? 'Study · ' : info.filing ? (info.filing.gp.endsWith('A1') ? 'Application · ' : 'Patent · ') : '';
    dialog.innerHTML = '<header class="ref-top"><div><div class="ref-kicker">Engineering reference <span>' + type + esc(info.id) + '</span></div>' +
      '<h2 id="ref-title">' + esc(info.title) + '</h2></div>' +
      '<a class="guide-pdf" href="engineering/' + info.key + '.pdf" download aria-label="Download illustrated engineering guide PDF" title="Download illustrated engineering guide">' +
      download + '<span>Guide </span>PDF</a>' +
      '<a class="ref-export" download="' + info.key + '-reference.csv" aria-label="Download all entries as CSV" title="Download all entries as CSV">' +
      download + '<span>Export </span>CSV</a><button class="ref-close" autofocus aria-label="Close engineering reference">' + close + '</button></header>' +
      '<div class="ref-body">' + overview(note) + register(selected) + '</div>';
    $('.ref-export').href = downloadURL();
    const elements = dialog.querySelectorAll('.ref-row');
    rows.forEach((p,i) => { p.el = elements[i]; });
    filter();
    dialog.showModal();
    const research = $('.ref-research');
    if (number === 'research' && research) {
      research.open = true;
      research.scrollIntoView({block:'start'});
    }
    updateLink(explicit < 0 && number !== 'research' ? null : number);
    if (explicit >= 0) {
      const row = rows[explicit].el;
      const feature = Array.from(row.querySelectorAll('[data-feature]')).find(el => el.dataset.feature === number);
      if (feature) feature.classList.add('ref-feature-active');
      (feature || row).scrollIntoView({block:feature ? 'center' : 'start'});
    }
  }
  dialog.addEventListener('input', filter);
  dialog.addEventListener('keydown', e => e.stopPropagation());
  dialog.addEventListener('close', () => {
    // The selected exhibit can change when following a link out to the 3D model.
    if (!dialog.open) updateLink(null);
  });
  dialog.addEventListener('toggle', e => {
    if (!dialog.open || !e.target.matches('.ref-row')) return;
    const row = e.target;
    // Creating an already-open disclosure also fires toggle. Preserve the overview on first open.
    if (row.hasAttribute('data-initial')) {
      row.removeAttribute('data-initial');
      if (row.open) return;
    }
    if (row.open) {
      updateLink(row.dataset.number);
      if (row.getBoundingClientRect().bottom > dialog.getBoundingClientRect().bottom) row.scrollIntoView({block:'start'});
    } else updateLink($('.ref-row[open]')?.dataset.number);
  }, true);
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
      return;
    }
    const button = e.target.closest('button');
    if (!button) return;
    if (button.matches('.ref-close')) dialog.close();
    if (button.hasAttribute('data-clear')) {
      $('input').value = $('select').value = '';
      filter();
      $('input').focus();
    }
    if (button.hasAttribute('data-paragraph')) window.PaisPage.open(info.filing.gp,'description','p'+button.dataset.paragraph);
    if (button.hasAttribute('data-locate')) {
      dialog.close();
      viewer.locate(info.key, button.dataset.locate);
    }
    if (button.hasAttribute('data-illustration')) {
      dialog.close();
      viewer.set('bp', true);
      document.querySelector('#hero [data-viz="bp"]').focus();
    }
  });
  document.addEventListener('click', e => {
    const control = e.target.closest('[data-engineering]');
    if (control) show(viewer.reference(control.dataset.engineering || undefined), control.dataset.refnum);
  });
  window.EngineeringReference = {show};
  // A shared part remains readable even on hardware without WebGL.
  const params = new URLSearchParams(location.search);
  const request = params.get('details') || (!viewer.reference().canLocate && params.get('part'));
  if (request && !document.querySelector('dialog[open]')) show(viewer.reference(), request);
})();
