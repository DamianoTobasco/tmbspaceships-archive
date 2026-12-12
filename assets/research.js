/* Render directly from local text. External references only load on request. */
(function () {
  'use strict';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const icon = path => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
  const expand = icon('M6 9l6 6 6-6');
  const external = icon('M5 19 19 5M6 5h13v13');

  function finding({ text, source, url }) {
    return '<div class="research-finding"><p>' + escape(text) + '</p>' +
      '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' +
      escape(source) + external + '</a></div>';
  }
  function section(kind, label, content) {
    return '<div class="research-' + kind + '"><h4>' + label + '</h4>' + content + '</div>';
  }
  function render(key) {
    const data = window.ResearchData;
    if (!data || !Object.prototype.hasOwnProperty.call(data, key)) return '';
    const { question, established, experimental, conjecture, evidence } = data[key];
    return '<details class="ref-research"><summary><strong>Research &amp; evidence</strong>' +
      '<span class="research-count">' + (established.length + experimental.length) + ' sources</span>' + expand +
      '<span class="research-question">' + escape(question) + '</span></summary>' +
      '<div class="research-body">' +
      section('established', 'Established physics', established.map(finding).join('')) +
      section('experimental', 'Related experiments', experimental.map(finding).join('')) +
      section('conjecture', 'Conjecture in this design', '<p>' + escape(conjecture) + '</p>') +
      section('gap', 'Evidence needed', '<p>' + escape(evidence) + '</p>') +
      '</div></details>';
  }
  window.Research = { render };
})();
