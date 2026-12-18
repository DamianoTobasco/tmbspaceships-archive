// Run with node --test tests/*.test.cjs. Play every scene clock without requiring a GPU.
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
const scenes = window.Pais3D.scenes;
const duration = scene => scene.steps.reduce((sum,step) => sum + step.d, 0);
for (const [key,scene] of Object.entries(scenes)) {
  test(key + ' has a valid opening view, animation and part positions', () => {
    assert.ok(scene.cutModes[scene.defaultMode || 0].cut);
    const total = duration(scene);
    assert.ok(total > 1);
    const phase = [0,0,0,0];
    const tracked = scene.parts.filter(part => part.track);
    const paths = tracked.map(() => new Set());
    for (let t=0; t<total+6; t+=.125) {
      // Hold the fully active levels while time and the rotating assemblies keep advancing.
      const lv = t < total ? scene.levels(t,total) : scene.operating || scene.levels(total-1,total);
      assert.equal(lv.A.length,4);
      assert.equal(lv.B.length,3);
      assert.equal(lv.rate.length,4);
      assert.ok([...lv.A,...lv.B,...lv.rate].every(Number.isFinite));
      lv.rate.forEach((rate,i) => { phase[i] += rate * .125; });
      tracked.forEach((part,i) => {
        for (const full of [false,true]) {
          const xyz = part.track(phase,t,lv,full);
          assert.equal(xyz.length,3);
          assert.ok(xyz.every(Number.isFinite),part.name);
          if (!full && t >= total) paths[i].add(xyz.join(','));
        }
      });
    }
    paths.forEach((points,i) => assert.ok(points.size > 1,tracked[i].name + ' should move in Keep on'));
  });
}
test('Pump feed stays active through the discharge and the continuous stage', () => {
  const pump = scenes['tmb-pump'], total = duration(pump);
  assert.deepEqual(pump.levels(3,total).A,[1,0,0,0]);
  assert.deepEqual(pump.levels(6.2,total).A,[1,1,0,0]);
  assert.deepEqual(pump.levels(total-1,total).A,[1,1,1,1]);
  const closeup = pump.cutModes.find(m => m.section === 'inlet');
  assert.ok(closeup.side && closeup.cut && !closeup.qt);
  for (const n of ['2','3','9']) {
    const [x,y] = pump.parts.find(p => p.n === n).at;
    assert.ok(Math.abs(x-closeup.center[0])<closeup.fit.hw && Math.abs(y-closeup.center[1])<closeup.fit.hh);
  }
  for (const mode of pump.cutModes.filter(m => m.section)) {
    assert.ok(fs.existsSync(path.join(assets,'models','tmb-pump-'+mode.section+'-large.webp')));
  }
});
