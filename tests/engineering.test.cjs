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
const paisDocs=window.PAIS, paisList=window.PaisViz.list;
require('../data/advanced.js');
const advancedDocs=window.PAIS;
require('../assets/advanced.js');
const filings=[...paisList,...window.PaisViz.list];
const docs={...paisDocs,...advancedDocs};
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
    const patent = filings.find(d => d.key === key);
    for (const [n, item] of Object.entries(note.parts)) {
      assert.ok(['named','option','unknown','effect'].includes(item.basis));
      for (const field of ['material','role','limit','source']) assert.ok(item[field].trim());
      if (patent) {
        const d=docs[patent.gp];
        const p=d.description[item.paragraph];
        if(advancedDocs[patent.gp]){
          assert.ok(d.figs[item.sheet], key+' / '+n+' drawing sheet');
          if (d.study) {
            assert.equal(d.claims.length,0);
            assert.equal(p.t,'p');
            assert.ok(p.html.trim().length>20,key+' / '+n+' source note');
            assert.ok(d.description[item.paragraph-1].html.startsWith(n+' · '),key+' / '+n+' source heading');
            assert.match(d.figs[item.sheet],/^https:\/\/.+#page=\d+$/);
            continue;
          }
          for(const suffix of ['text/'+patent.gp+'.txt','pdf/'+patent.gp+'.pdf','fig/'+patent.gp+'-'+item.sheet+'.png'])
            assert.ok(fs.existsSync(path.join(root,'advanced',suffix)));
        }
        assert.equal(p.t,'p');
        const para = item.source.match(/¶(\d+)/);
        if (para) assert.equal(+p.n,+para[1]);
        if (key==='tajmar') {
          const token=({A:'axis of rotation A', R:'axis of rotation R',g:'gravitational field'})[n]||' '+n;
          assert.ok(p.html.includes(token),key+'/'+n);
          continue;
        }
        if(key==='white' && ['G','IN','REF','V'].includes(n)) {
          assert.match(p.html,/oscilloscope/);
          assert.match(p.html,/grounded/);
          continue;
        }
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

test('Advanced Physics manifest covers every local source and diagram', () => {
  const {createHash} = require('node:crypto');
  const archive = path.join(root,'advanced');
  const files = new Set();
  for (const line of fs.readFileSync(path.join(archive,'MANIFEST.txt'),'utf8').trim().split('\n').slice(4)) {
    const [hash,bytes,file] = line.trim().split(/\s+/);
    const contents = fs.readFileSync(path.join(archive,file));
    assert.equal(contents.length,Number(bytes),file);
    assert.equal(createHash('sha256').update(contents).digest('hex'),hash,file);
    assert.ok(!files.has(file),file);
    files.add(file);
  }
  require('../assets/component-data.js');
  for (const {gp,key,sheet,turn=[]} of window.PaisViz.list) {
    const doc = advancedDocs[gp];
    if (doc.study) {
      assert.equal(doc.figs.length,doc.plates.length);
      assert.ok(doc.inventor && doc.assignee && doc.title);
      assert.equal(new URL(doc.src).protocol,'https:');
      assert.equal(doc.description.length,2*scenes[key].parts.length);
    } else {
      assert.ok(files.delete('pdf/'+gp+'.pdf'));
      assert.ok(files.delete('text/'+gp+'.txt'));
    }
    doc.figs.forEach((_,i) => assert.ok(files.delete('fig/'+gp+'-'+i+'.png')));
    for (const i of [sheet,...turn]) assert.ok(doc.figs[i],gp+' / '+i);
    for (const item of window.ComponentData[key].extras) {
      const page = item.sheet ?? notes[key].parts[item.parent].sheet;
      assert.ok(doc.figs[page],key+' / '+item.n);
    }
  }
  assert.equal(files.size,0);
});
