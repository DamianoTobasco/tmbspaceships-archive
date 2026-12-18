// Structural checks for the assembly shader, cross-collection index and downloads.
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
global.window = {Pais3D:{scenes:{}}};
require('../assets/component-data.js');
require('../assets/finder-data.js');
for (const file of fs.readdirSync(path.join(root,'assets'))) {
  if (/^p3d-.*\.js$/.test(file)) require('../assets/'+file);
}
const scenes = window.Pais3D.scenes;
const index = window.FinderData;
test('One search index covers all three collections and both craft entries', () => {
  assert.deepEqual(Object.keys(index).sort(), Object.keys(scenes).sort());
  assert.notEqual(index.craft.title, index['tmb-craft'].title);
  assert.equal(Object.values(index).filter(x=>x.collection==='advanced').length,11);
});
for (const [key,scene] of Object.entries(scenes)) {
  test(key+' ties assembly labels to the geometry and register', () => {
    const table = Object.fromEntries(scene.parts.map(p=>[p.n,p.name]));
    assert.deepEqual(index[key].parts,table);
    const catalog = scene.parts.concat(window.ComponentData[key].extras);
    const records = new Map(catalog.map(p=>[p.n,p]));
    const {groups,mode,hw,hh} = scene.assembly;
    assert.ok(scene.cutModes[mode].cut && hw>0 && hh>0);
    assert.ok(groups.length>=2 && groups.length<=6);
    const linked=new Set();
    for (const [i,group] of groups.entries()) {
      assert.ok(group.name.trim() && group.members.includes(group.ref));
      for (const id of group.members) {
        assert.ok(records.has(id),id);
        assert.ok(!linked.has(id),'Duplicate assembly member '+id);
        assert.notEqual(records.get(id).basis,'effect','Effect in physical assembly '+id);
        linked.add(id);
      }
      const at=group.at || records.get(group.ref).at;
      for (const point of [at,group.move]) {
        assert.equal(point.length,3);
        assert.ok(point.every(Number.isFinite));
      }
      assert.ok(scene.glsl.includes('placed(world,'+(i+1)+'.)'));
      assert.match(scene.glsl,new RegExp('marked\\((?:h|res),'+(i+1)+'\\.\\)'));
    }
    const image = fs.readFileSync(path.join(root,'assets/models',key+'-exploded-large.webp'));
    assert.equal(image.toString('ascii',8,12),'WEBP');
    const pdf = fs.readFileSync(path.join(root,'engineering',key+'.pdf'));
    assert.equal(pdf.toString('ascii',0,5),'%PDF-');
    assert.ok(pdf.includes(Buffer.from('viz=compare')));
    assert.ok(pdf.includes(Buffer.from('viz=exploded')));
  });
}
