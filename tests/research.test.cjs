// Offline tests. The cited papers describe related experiments, separate from the model claims.
const assert = require('node:assert/strict');
const test = require('node:test');
global.window = {};
require('../assets/engineering-data.js');
require('../assets/research-data.js');
require('../assets/research.js');

const render = window.Research.render;
const data = window.ResearchData;

test('Research covers exactly the engineering exhibits', () => {
  assert.deepEqual(Object.keys(data).sort(), Object.keys(window.EngineeringNotes).sort());
  assert.equal(render('missing'), '');
  assert.equal(render('constructor'), '');
});

for (const [key, entry] of Object.entries(data)) {
  test(key + ' separates related work, conjecture and missing evidence', () => {
    const html = render(key);
    assert.match(html, /^<details class="ref-research"><summary>/);
    assert.match(entry.question, /\?$/);
    for (const k of ['question','conjecture','evidence']) assert.ok(entry[k].trim());
    for (const k of ['established','experimental']) {
      assert.ok(entry[k].length);
      for (const f of entry[k]) {
        assert.ok(f.text.trim() && f.source.trim());
        assert.equal(new URL(f.url).protocol, 'https:');
      }
    }
    const links = [...entry.established, ...entry.experimental].map(f => f.url);
    assert.equal(new Set(links).size, links.length);
    assert.ok(html.includes(links.length + ' sources'));
    assert.deepEqual(Array.from(html.matchAll(/href="([^"]+)" target="_blank" rel="noopener noreferrer"/g),
      m => m[1].replace(/&amp;/g, '&')), links);
    assert.deepEqual(Array.from(html.matchAll(/<h4>([^<]+)<\/h4>/g), m => m[1]),
      ['Established physics','Related experiments','Conjecture in this design','Evidence needed']);
  });
}
