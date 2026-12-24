// The model stage on the credits screen: every low-poly character on a snowy turntable, one after another,
// changing in time with the music. A scan line sweeps each one from solid to wireframe and back.
const Show = (R, marks, loop) => {
  const { C, mesh, loft, group, jit, reseed } = Cast.kit, S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 2, .1, 100), PART = .615; // the stage fills this much of the picture's height
  S.add(new THREE.HemisphereLight(0xdfe9ff, 0x8a6a70, .55)); const lamp = (c, i, x, y, z) => { const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); S.add(l); return l; };
  const key = lamp(0xfff1dc, .9, 4.5, 8, 7); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0006; key.shadow.normalBias = .04; Object.assign(key.shadow.camera, { left:-4.6, right:4.6, top:6.5, bottom:-3, near:1, far:25 }); lamp(0x8fb4ff, .85, -6, 4, -5); lamp(0xff9aa8, .25, -5, 1, 4);
  // turntable: packed snow with a candy-striped rim
  reseed(907); const table = new THREE.Group(), rim = [[], []], n = 32; table.add(mesh(loft([[-.12, 3.5], [0, 3.42]], n, .015), 0xaab9d6, { vary:.05 }));
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, p = (q, r, y) => Cast.kit.V(Math.sin(q) * r, y, Math.cos(q) * r); rim[(i >> 1) & 1].push([p(a, 3.62, -.1), p(b, 3.62, -.1), p(a, 3.7, -.55)], [p(b, 3.62, -.1), p(b, 3.7, -.55), p(a, 3.7, -.55)], [p(a, 3.62, -.1), p(b, 3.62, -.1), p(a, 3.4, -.05)], [p(b, 3.62, -.1), p(b, 3.4, -.05), p(a, 3.4, -.05)]); }
  table.add(mesh(rim[0], C.red), mesh(rim[1], C.white)); S.add(table);
  const mate = who => { const b = Pub.bloke(who), J = b.userData.joints; Pub.reach(b, 'R', -.45, 1.15, .85); Pub.reach(b, 'L', .78, .1, .3); Cast.optimise(b); b.updateMatrixWorld(true); const p = Pub.pint(who === 'jam' ? 'bitter' : 'stout'), v = Cast.kit.V(0, 0, 0); J.handR.getWorldPosition(v); p.position.set(v.x + .16, v.y - .5, v.z + .1); b.add(p); return b; };
  const LIST = [['SANTA', () => Cast.optimise(Cast.santa()), 0], ['REINDEER', () => Cast.optimise(Cast.reindeer()), .7], ['ELF', () => Cast.optimise(Cast.elf()), 0, 1.42], ['SNOWMAN', () => Cast.optimise(Cast.snowman()), 0], ['SLEIGH', () => Cast.optimise(Cast.sleigh()), .75], ['WORKSHOP', () => Cast.optimise(Cast.workshop()), -.35],
    ['TREE', () => Cast.optimise(Cast.tree()), 0], ['PRESENTS', () => Cast.optimise(Cast.presents()), .15], ['CANDY CANES', () => Cast.optimise(Cast.candyCanes()), 0], ['FAIRY LIGHTS', () => Cast.optimise(Cast.fairyLights()), 0], ['JAM', () => mate('jam'), 0], ['SPEN', () => mate('spen'), 0]];
  const models = LIST.map(([name, make, start, view]) => { const m = make(), k = view || m.userData.view || 1; m.userData.update && m.userData.update(0); m.scale.setScalar(k); const b = new THREE.Box3().setFromObject(m), c = b.getCenter(Cast.kit.V(0, 0, 0)); m.position.z -= c.z; const pivot = new THREE.Group(); pivot.add(m); pivot.visible = false; S.add(pivot);
    let tris = 0; m.traverse(o => { if (o.isMesh) { const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3; } }); return { name, m, pivot, start, tris:Math.round(tris) }; });
  // ---- which model, and how far through its turn: one turn lasts eight bars
  const segAt = g => { const L = Math.floor(g / loop), r = g - L * loop; let i = marks.length - 1; while (marks[i] > r) i--; return { n:L * marks.length + i, from:L * loop + marks[i], to:L * loop + (i + 1 < marks.length ? marks[i + 1] : loop) }; };
  let pick = null, spin = 0, wire = null, shown = -1; const N = models.length, mod = v => ((v % N) + N) % N, ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  function now(g) { const s = segAt(g); if (pick && g < pick.g) pick = null; // jumped back
    if (!pick) return { i:mod(s.n), a:g - s.from, len:s.to - s.from }; const extra = s.n - pick.n - 1; if (extra <= 0) return { i:pick.i, a:g - pick.g, len:(pick.end - pick.g) }; return { i:mod(pick.i + extra), a:g - s.from, len:s.to - s.from }; }
  function choose(i, g) { const s = segAt(g), e = segAt(s.to + .01); pick = { i, g, n:s.n, end:e.to }; spin = 0; }
  // unlit lines with lightened colours for the wireframe: flat shading needs whole triangles, and some phones drew the lines black
  const plainWire = new THREE.MeshBasicMaterial({ vertexColors:true, wireframe:true }), prep = root => { const L = []; root.traverse(o => { if (!o.isMesh) return; const c = o.geometry.attributes.color;
      if (!c) { L.push([o, o.material, o.material, o.geometry, o.geometry, o.visible]); return; } const g = new THREE.BufferGeometry(), a = new Float32Array(c.count * 3), own = o.material.color, e = o.material.emissive, bulb = e && own && !o.material.isMeshBasicMaterial && own.getHex() !== 0xffffff;
      for (let i = 0; i < a.length; i++) { const v = bulb ? [e.r, e.g, e.b][i % 3] : c.array[i]; a[i] = Math.min(1, v * 1.05 + [.07, .075, .1][i % 3]); } g.setAttribute('position', o.geometry.attributes.position); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (o.geometry.index) g.setIndex(o.geometry.index); L.push([o, o.material, plainWire, o.geometry, g, true]); }); return L; };
  models.forEach(m => { m.swap = prep(m.pivot); }); const tableSwap = prep(table);
  const setWire = (m, on) => { for (const L of [m.swap, tableSwap]) for (const [o, solid, line, g, wg] of L) { o.material = on ? line : solid; o.geometry = on ? wg : g; if (solid === line) o.visible = !on; } };
  function draw(g, W, H) {
    const c = now(g), m = models[c.i]; if (c.i !== shown) { if (wire && !wire.on) wire = null; spin = 0; shown = c.i; } models.forEach(q => { q.pivot.visible = q === m; });
    const inn = Math.min(1, c.a / .5), out = Math.max(0, 1 - (c.len - c.a) / .3), pop = 1 + 2.2 * (inn - 1) ** 3 + 1.2 * (inn - 1) ** 2; m.pivot.scale.setScalar(Math.max(.001, pop * (1 - ease(out)))); m.pivot.rotation.y = m.start + spin + (c.a / (pick && c.i === pick.i && c.len > 10 ? 8 : c.len)) * Math.PI * 2; table.rotation.y = m.pivot.rotation.y; m.m.userData.update && m.m.userData.update(g);
    // the sweep: 0 all solid, 1 all wireframe
    let k; if (wire) { const u = ease((g - wire.g) / .7); k = wire.on ? u : 1 - u; if (g < wire.g) k = wire.on ? 1 : 0; } if (!wire) { const u = c.a / Math.min(c.len, 9); k = ease((u - .4) / .13) - ease((u - .78) / .13); if (c.a > 9) k = 0; }
    const h = Math.round(H * PART); cam.aspect = W / h; const d = 7.95 / 2 / Math.tan(cam.fov * Math.PI / 360); cam.position.set(0, 2.55 + d * .17, d); cam.lookAt(0, 2.2, 0); cam.updateProjectionMatrix();
    R.setClearColor(0, 0); R.setScissorTest(false); R.setViewport(0, 0, W, H); R.clear(); R.setViewport(0, 0, W, h); R.setScissorTest(true); const top = h * .97, cut = Math.round(top - (top - h * .08) * k), auto = R.autoClear; R.autoClear = false;
    if (k < 1) { setWire(m, false); R.setScissor(0, 0, W, k > 0 ? cut : h); R.render(S, cam); } if (k > 0) { setWire(m, true); R.setScissor(0, cut, W, h - cut); R.render(S, cam); setWire(m, false); } R.autoClear = auto; R.setScissorTest(false);
    return { i:c.i, k, tris:m.tris, scan:k > 0 && k < 1 ? 1 - cut / H : null, wire:k > .5 };
  }
  return { draw, choose, models, turn:v => { spin += v; }, wireframe:g => { const on = wire ? !wire.on : true; wire = { on, g }; return on; }, reset:() => { pick = null; wire = null; }, segAt };
};
