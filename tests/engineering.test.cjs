// Run with node --test tests/engineering.test.cjs. No browser or packages required.
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
global.window = { Pais3D: { scenes: {} }, location: { search: '' } };
global.location = window.location;
require('../assets/engineering-data.js');
require('../assets/material-ideas.js');
require('../assets/patents.js');
require('../data/pais.js');
require('../data/posts.js');
const scenes = window.Pais3D.scenes;
for (const file of fs.readdirSync(path.join(root, 'assets'))) {
  if (/^p3d-.*\.js$/.test(file)) require('../assets/' + file);
}
const notes = window.EngineeringNotes;
test('All exhibits have an engineering reference', () => {
  assert.deepEqual(Object.keys(notes).sort(), Object.keys(scenes).sort());
});
test('Only unspecified parts have suggestions, with two distinct candidates per part', () => {
  const {parts, sources} = window.MaterialIdeas;
  const used = new Set();
  assert.deepEqual(Object.keys(parts).sort(), Object.keys(notes).sort());
  for (const [key, note] of Object.entries(notes)) {
    const missing = Object.keys(note.parts).filter(n => note.parts[n].basis === 'unknown');
    assert.deepEqual(Object.keys(parts[key]).sort(), missing.sort(), key);
    for (const n of missing) {
      const ideas = parts[key][n];
      assert.equal(ideas.length, 2, key + '/' + n);
      assert.notEqual(ideas[0].name, ideas[1].name);
      for (const idea of ideas) {
        for (const field of ['name','reason','limit','source']) assert.ok(idea[field].trim(), key + '/' + n);
        assert.ok(sources[idea.source]?.label.trim(), idea.source);
        assert.equal(new URL(sources[idea.source].url).protocol, 'https:');
        used.add(idea.source);
      }
    }
  }
  assert.deepEqual([...used].sort(), Object.keys(sources).sort());
});
const sheets = { 'tmb-pump':[566,0], 'tmb-craft':[712,2], 'tmb-bubble':[403,0], 'tmb-mod':[1474,0] };
const byName = { 'heem/200':'Pelletron', 'hfgw/700':'composite metal wire', 'rtsc/V':'pulsed current source', 'rtsc/V*':'helical coil' };
for (const [key, scene] of Object.entries(scenes)) {
  test(key + ' has source evidence for every viewer label', () => {
    const note = notes[key];
    assert.ok(note.overview && note.reading && note.gaps.length);
    assert.deepEqual(Object.keys(note.parts).sort(), scene.parts.map(p => p.n).sort());
    const patent = window.PaisViz.list.find(d => d.key === key);
    for (const [n, item] of Object.entries(note.parts)) {
      assert.ok(['named','option','unknown','effect'].includes(item.basis));
      for (const field of ['material','role','limit','source']) assert.ok(item[field].trim());
      if (patent) {
        const p = window.PAIS[patent.gp].description[item.paragraph];
        assert.equal(p.t,'p');
        const para = item.source.match(/¶(\d+)/);
        if (para) assert.equal(+p.n,+para[1]);
        assert.ok(p.html.includes(byName[key + '/' + n] || '<b>' + n + '</b>'), n + ' passage moved');
      } else if (sheets[key]) {
        const [post, image] = sheets[key];
        const src = window.TMB.posts.find(p => p.n === post).md[image];
        assert.ok(fs.existsSync(path.join(root, 'media', src.f)));
        const [x,y,w,h] = item.crop;
        assert.ok(x>=0 && y>=0 && w>0 && h>0 && x+w<=1250 && y+h<=1250*src.h/src.w, 'Crop outside sheet for ' + n);
      } else {
        assert.equal(key, 'tmb-reactor');
        assert.ok(!item.crop && item.paragraph === undefined);
        assert.ok(['unknown','effect'].includes(item.basis));
      }
    }
  });
}
