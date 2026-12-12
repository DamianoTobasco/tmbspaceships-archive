// Run with node --test tests/*.test.cjs. Check callout data without a GPU.
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const assets = path.resolve(__dirname, '../assets');
global.window = {};
global.location = {search:''};
global.document = {createElement: () => ({getContext: () => null})};
require('../assets/pais3d.js');
for (const file of fs.readdirSync(assets)) {
  if (/^p3d-.*\.js$/.test(file)) require(path.join(assets,file));
}
require('../assets/component-data.js');
require('../assets/component-guide.js');
require('../assets/engineering-data.js');
const guide = window.ComponentGuide;
const sheets = window.ComponentData;
const scenes = window.Pais3D.scenes;
test('Every model has a named guide and a register', () => {
  assert.deepEqual(Object.keys(sheets).sort(),Object.keys(scenes).sort());
  assert.deepEqual(Object.keys(sheets).sort(),Object.keys(window.EngineeringNotes).sort());
});
for (const [key, sheet] of Object.entries(sheets)) {
  test(key + ' links every detail to its group, assembly and source', () => {
    const scene = scenes[key];
    const primary = scene.parts.map(part => part.n);
    const parts = guide.parts(key,scene.parts);
    const ids = new Set(parts.map(part => part.n));
    assert.deepEqual(Object.keys(sheet.short).sort(),primary.slice().sort());
    assert.equal(ids.size,primary.length+sheet.extras.length);
    const grouped = new Set();
    for (const group of sheet.groups) {
      assert.ok(group.ids.length > 0 && group.ids.length <= 6, group.name);
      assert.equal(new Set(group.ids).size,group.ids.length,group.name);
      if (group.section) assert.ok(scene.cutModes.some(m => m.section === group.section));
      if (group.primary) assert.ok(group.ids.includes(group.primary) && primary.includes(group.primary));
      for (const id of group.ids) {
        assert.ok(ids.has(id),id);
        grouped.add(id);
      }
    }
    for (const part of parts) {
      assert.ok(part.short.trim() && part.name.trim() && part.text.trim(),part.n);
      if (primary.includes(part.n)) continue;
      assert.ok(grouped.has(part.n),part.n);
      assert.ok(window.EngineeringNotes[key].parts[part.parent],part.n);
      assert.equal(part.n.slice(0,-1),part.parent);
      assert.ok(guide.evidence[part.basis] && part.source.trim(),part.n);
      assert.ok([undefined, true, 'full'].includes(part.cut),part.n);
      assert.equal(part.at.length,3);
      assert.ok(part.at.every(Number.isFinite),part.n);
      if (part.motion) {
        const start = part.track([],0,scene.rest);
        const moved = part.track([],.3,scene.rest);
        assert.deepEqual(start,part.at);
        assert.ok(moved.every(Number.isFinite));
        assert.notDeepEqual(start,moved,part.n);
      }
    }
  });
}
test('The pump inlet distinguishes heater, wire, vent and chamber from feed tracers', () => {
  const sheet = sheets['tmb-pump'];
  const group = sheet.groups.find(g => g.section === 'inlet');
  const parts = sheet.extras.filter(p => group.ids.includes(p.n));
  assert.deepEqual(parts.map(p => p.short),['Chamber inlet','Filament heater','Wire feed','Solenoid vent']);
  assert.equal(new Set(parts.map(p => p.at.join(','))).size,4);
  assert.ok(parts.every(p => p.basis === 'drawing'));
  assert.equal(sheet.extras.find(p => p.n === '9f').basis,'effect');
});
