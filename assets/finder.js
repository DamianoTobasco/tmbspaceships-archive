/* Search all collections without loading the other page's shaders or changing its archive query. */
(function () {
  'use strict';
  const catalog = window.FinderData;
  const guide = window.ComponentData;
  const collections = {tmb:'TMB Spaceships', pais:'Pais Patents', advanced:'Advanced Physics'};
  const collectionOf = key => catalog[key].collection || (key.startsWith('tmb-') ? 'tmb' : 'pais');
  const origin = {named:'Named in source', option:'Source option', unknown:'Suggested materials', ...window.ComponentGuide.evidence};
  const scopes = {'':'All entries', primary:'Parts & systems', detail:'Component details',
    material:'Source materials', unknown:'Suggested materials', model:'Model interpretations', effect:'Illustrated effects'};
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const icon = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
  const search = icon('M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 6 6');
  const cube = icon('M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10');
  const arrow = icon('M5 12h14m-6-6 6 6-6 6');
  const options = list => Object.entries(list).map(([value,label]) =>
    '<option value="' + esc(value) + '">' + esc(label) + '</option>').join('');
  const dialog = document.createElement('dialog');
  dialog.id = 'finder';
  dialog.setAttribute('aria-labelledby','finder-heading');
  const $ = s => dialog.querySelector(s);
  // Create before the viewer starts so its modal observer suspends rendering.
  document.body.append(dialog);
  let entries, searchBox, model, scope, list;

  // NFKD also maps subscript/superscript numbers in chemical formulae.
  function normalize(text) {
    return text.normalize('NFKD').toLowerCase().replace(/aluminium/g,'aluminum')
      .replace(/sulph/g,'sulf').replace(/[’']s\b/g,'').replace(/[^a-z0-9*]+/g,' ').trim();
  }
  // Prefixes keep "ion" from matching "section" or "motion".
  const matches = (text, term) => text.startsWith(term) || text.includes(' ' + term);
  function highlight(value, words) {
    if (!words.length) return esc(value);
    return value.split(/([\p{L}\p{N}*]+)/u).map((piece,index) =>
      index % 2 && words.some(w => w.length > 1 && normalize(piece).startsWith(w))
        ? '<mark>' + esc(piece) + '</mark>' : esc(piece)).join('');
  }
  function index() {
    const rows = [];
    for (const [key, item] of Object.entries(catalog)) {
      const collection = collectionOf(key);
      const modelWords = [item.title, item.source, item.source.replace(/[,\s/]/g,''),
        item.source.replace(/\D/g,''),
        item.inventors || '', item.filing || '', collections[collection], key].join(' ');
      function add(n, name, short, basis, material, context, parent) {
        const terms = [name,short,n].join(' ');
        const text = [terms,material,parent,modelWords].join(' ');
        rows.push({key,collection,n,name,basis,material,context,parent,terms:normalize(terms),
          materials:normalize(material),summary:normalize(text),words:normalize([text,...context].join(' '))});
      }
      // Keep lettered labels and their provenance beside the corresponding parent.
      for (const [n,name] of Object.entries(item.parts)) {
        const record = window.EngineeringNotes[key].parts[n];
        const ideas = window.MaterialIdeas.parts[key]?.[n] || [];
        const material = ideas.length ? ideas.map(idea => idea.name).join(' / ') : record.material;
        add(n,name,guide[key].short[n],record.basis,material,
          [record.role,record.limit,record.source,...ideas.flatMap(idea => [idea.reason,idea.limit])]);
        for (const part of guide[key].extras) if (part.parent === n) {
          add(part.n,part.name,part.short,part.basis,'',[part.text,part.source],name);
        }
      }
    }
    return rows;
  }
  function build() {
    entries = index();
    const all = '<button data-model=""><span>All models</span><small></small></button>';
    let sidebar = all, choices = '<option value="">All models</option>';
    for (const [collection,label] of Object.entries(collections)) {
      sidebar += '<button class="find-collection" data-model="' + collection + '"><span>' + label + '</span><small></small></button>';
      choices += '<optgroup label="' + label + '"><option value="' + collection + '">All ' + label + '</option>';
      for (const [key,item] of Object.entries(catalog)) if (collectionOf(key) === collection) {
        sidebar += '<button data-model="' + key + '"><img alt="" width="52" height="36" src="assets/models/' +
          key + '.webp"><span>' + esc(item.title) + '</span><small></small></button>';
        choices += options({[key]:item.title});
      }
      choices += '</optgroup>';
    }
    dialog.innerHTML =
      '<header><div><small>Engineering index</small><h2 id="finder-heading">Find a part</h2></div>' +
        '<label>' + search + '<input type="search" autocomplete="off" spellcheck="false" aria-label="Part, material or label number" ' +
        'placeholder="Part, material or label number"></label>' +
        '<button class="find-close" aria-label="Close part search">' + icon('M6 6l12 12M6 18 18 6') + '</button></header>' +
      '<div class="find-body"><aside aria-label="Filter by collection or model">' + sidebar + '</aside>' +
        '<section aria-label="Matching components"><div class="find-filters">' +
        '<select class="find-model" aria-label="Filter by collection or model">' + choices + '</select>' +
        '<select class="find-scope" aria-label="Filter by entry type">' + options(scopes) + '</select>' +
        '<span role="status"></span><button class="find-reset" hidden>Clear all</button></div>' +
        '<ul aria-label="Search results"></ul></section></div>';
    searchBox = $('input');
    model = $('.find-model');
    scope = $('.find-scope');
    list = $('ul');
    searchBox.addEventListener('input',render);
    model.addEventListener('change',render);
    scope.addEventListener('change',render);
  }
  function row(item, words) {
    const {key,n,name,collection,basis,material,parent} = item;
    const info = catalog[key];
    const url = (collection === 'tmb' ? 'index.html' : collection + '.html') + '?exhibit=' + key.replace(/^tmb-/,'');
    const id = encodeURIComponent(n);
    const label = esc(n + ' · ' + name + ' · ' + info.title);
    const term = words.find(w => !matches(item.summary,w));
    const note = term && item.context.find(text => matches(normalize(text),term));
    return '<li data-key="' + key + '" data-number="' + esc(n) + '">' +
      '<div><small><b>' + esc(n) + '</b>' + esc(info.title) + ' · ' + esc(info.source) + '</small>' +
      '<h3>' + highlight(name,words) + '</h3><div class="find-note"><span data-basis="' + basis + '">' +
      origin[basis] + '</span> · ' + highlight(parent || material,words) + '</div>' +
      (note ? '<p>' + highlight(note,words) + '</p>' : '') + '</div>' +
      '<div class="find-actions"><a href="' + url + '&amp;viz=3d&amp;part=' + id +
      '" aria-label="View in 3D · ' + label + '">' + cube + 'View in 3D</a>' +
      '<a href="' + url + '&amp;details=' + id + '" aria-label="Details · ' + label +
      '">Details' + arrow + '</a></div></li>';
  }
  function render() {
    const query = normalize(searchBox.value);
    const words = query ? query.split(' ').map(w => w.length > 4 ? w.replace(/([^s])s$/,'$1') : w) : [];
    const active = window.Hero3D?.reference()?.key;
    const counts = {'':0,tmb:0,pais:0,advanced:0};
    const kind = scope.value;
    const hits = [];
    for (const item of entries) {
      const {key,collection,parent,basis} = item;
      if (kind === 'primary' && parent || kind === 'detail' && !parent) continue;
      if (kind === 'material' && !['named','option'].includes(basis)) continue;
      if (['unknown','model','effect'].includes(kind) && kind !== basis) continue;
      if (!words.every(w => matches(item.words,w))) continue;
      counts['']++;
      counts[collection]++;
      counts[key] = (counts[key] || 0) + 1;
      if (model.value && key !== model.value && collection !== model.value) continue;
      let score = key === active ? 1 : 0;
      if (query) {
        if (query === item.n.toLowerCase() || query === normalize(item.name)) score += 20;
        if (matches(item.terms,query)) score += 6;
        for (const w of words) score += matches(item.terms,w) ? 4 : matches(item.materials,w) ? 2 : 0;
      }
      hits.push({score,item});
    }
    hits.sort((a,b) => b.score-a.score);
    for (const b of dialog.querySelectorAll('[data-model]')) {
      b.setAttribute('aria-pressed',String(model.value === b.dataset.model));
      b.querySelector('small').textContent = counts[b.dataset.model] || 0;
    }
    const n = hits.length, models = new Set(hits.map(hit => hit.item.key)).size;
    $('[role=status]').textContent = n + (n===1?' entry':' entries') +
      (n ? ' in ' + models + (models===1?' model':' models') : '');
    $('.find-reset').hidden = !searchBox.value && !scope.value && !model.value;
    list.innerHTML = n ? hits.map(hit => row(hit.item,words)).join('') :
      '<li class="find-empty"><h3>No matches</h3><p>Try a shorter name or a different model.</p><button class="find-reset">Clear all filters</button></li>';
    list.scrollTop = 0;
  }
  function open(value) {
    if (!entries) build();
    if (value !== undefined) {
      searchBox.value = value;
      model.value = scope.value = '';
    }
    render();
    const keyboard = matchMedia('(pointer:fine)').matches;
    $('.find-close').autofocus = !keyboard;
    dialog.showModal();
    if (keyboard) { searchBox.focus(); searchBox.select(); }
  }
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const b = dialog.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
      return;
    }
    const button = e.target.closest('button');
    if (!button) return;
    if (button.matches('.find-close')) dialog.close();
    else if (button.matches('.find-reset')) {
      model.value = scope.value = searchBox.value = '';
      render();
      searchBox.focus();
    } else if (button.hasAttribute('data-model')) {
      model.value = button.dataset.model;
      render();
    }
  });
  dialog.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target === searchBox && e.key === 'Escape') {
      e.preventDefault();
      dialog.close();
    } else if (e.target === searchBox && ['ArrowDown','Enter'].includes(e.key)) {
      e.preventDefault();
      list.querySelector('a')?.focus();
    } else if (e.target.matches('a') && ['ArrowDown','ArrowUp'].includes(e.key)) {
      e.preventDefault();
      const current = e.target.closest('li');
      const next = e.key === 'ArrowDown' ? current.nextElementSibling : current.previousElementSibling;
      if (next) next.querySelector(e.target.matches(':first-child') ? 'a:first-child' : 'a:last-child').focus();
      else if (e.key === 'ArrowUp') searchBox.focus();
    }
  });
  for (const button of document.querySelectorAll('[data-finder]')) {
    button.setAttribute('aria-controls','finder');
    if (!button.querySelector('svg')) button.insertAdjacentHTML('afterbegin',search);
    button.addEventListener('click', () => open());
  }
  // An independent route from the post and patent searches. Keep their inputs and filters intact.
  const hints = document.getElementById('hints');
  if (hints) {
    const shortcut = document.createElement('button');
    shortcut.type = 'button';
    shortcut.className = 'hint find-shortcut';
    shortcut.setAttribute('aria-haspopup','dialog');
    shortcut.innerHTML = cube + 'Find parts';
    shortcut.addEventListener('click', () => open(document.getElementById('q').value));
    hints.prepend(shortcut);
  }
})();
