// Sets for "Go Go Santa!" - built with the same helpers as the cast (models.js).
const Sets = (() => {
  const { C, V, mesh, loft, tube, blob, box, slab, group, beam, matte, shiny, jit, rnd, reseed } = Cast.kit;
  const text = (s, w, h, bg, fg, font) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, h / 2 + 4); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t; };
  const lit = (c, e = .9) => new THREE.MeshStandardMaterial({ vertexColors:true, flatShading:true, emissive:c, emissiveIntensity:e, side:THREE.DoubleSide });

  // ---------------------------------------------------------------- trees for the forest
  function pine(fancy) { // our Christmas tree, simplified so there can be hundreds
    const g = new THREE.Group(), n = 12, green = [0x1b7a44, 0x166a3b, 0x135c37];
    g.add(mesh(loft([[0, .26], [1.2, .2]], 6, .02), C.bark));
    [[.75, 1.75, 1.5], [1.75, 1.35, 1.4], [2.7, .98, 1.3], [3.5, .62, 1.2]].forEach(([y, r, h], k) => {
      const ph = k * .5, tip = [], mid = [], ap = V(jit(.04), y + h, jit(.04)), t = [], sn = [];
      for (let i = 0; i < n; i++) { const a = (i + ph) / n * Math.PI * 2, o = i % 2 === 0, R = o ? r * (1 + jit(.06)) : r * .74; tip.push(V(Math.sin(a) * R, y + (o ? -.12 : .12) + jit(.03), Math.cos(a) * R)); mid.push(V(Math.sin(a) * r * .47, y + h * .5, Math.cos(a) * r * .47)); }
      for (let i = 0; i < n; i++) { const e = (i + 1) % n; t.push([tip[i], tip[e], mid[i]], [tip[e], mid[e], mid[i]], [mid[i], mid[e], ap]);
        if (i % 2 === 0) { const p = (i + n - 1) % n, u = V(0, .06, 0), q = tip[i].clone().add(u), m = mid[i].clone().multiplyScalar(1).setY(mid[i].y + .05); sn.push([q, tip[i].clone().lerp(tip[p], .4).lerp(m, .3).add(u), m], [q, tip[i].clone().lerp(tip[e], .4).lerp(m, .3).add(u), m]); } }
      if (k === 3) for (let i = 0; i < n; i += 2) sn.push([mid[i].clone().multiplyScalar(1.02), mid[(i + 1) % n].clone().multiplyScalar(1.02), ap.clone().setY(ap.y + .06)]);
      g.add(mesh(t, green[k % 3], { vary:.12 }), mesh(sn, 0xe9eef6));
      if (fancy) for (let i = 0; i < n; i += 2) g.add(mesh(blob(tip[i].x, tip[i].y - .1, tip[i].z, .15, .15, .15, 0, 0), [C.red, C.gold, C.blue][(i / 2 + k) % 3]));
    });
    if (fancy) { const p = Array.from({ length:10 }, (_, i) => { const a = i / 5 * Math.PI, r = i % 2 ? .22 : .5; return V(Math.sin(a) * r, 5 + Math.cos(a) * r, 0); }), s = []; for (const z of [-.16, .16]) p.forEach((v, i) => s.push([v, p[(i + 1) % 10], V(0, 5, z)])); g.add(mesh(s, C.gold)); }
    return Cast.optimise(g).children[0].geometry;
  }
  function scatter(geo, spots, glow) { // spots: [x, y, z, scale]
    const mat = glow ? lit(0xffc860, .05) : matte.clone(), m = new THREE.InstancedMesh(geo, mat, spots.length), o = new THREE.Object3D();
    spots.forEach(([x, y, z, s], i) => { o.position.set(x, y, z); o.rotation.y = i * 2.4; o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; return m;
  }
  function ground(w, d, cz, cell, h, col = 0xc3d0ea) { // rolling snow
    const nx = Math.round(w / cell), nz = Math.round(d / cell), P = [], t = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = -w / 2 + i * cell + jit(cell * .22), z = cz - d / 2 + j * cell + jit(cell * .22); P.push(V(x, h(x, z), z)); }
    const at = (i, j) => P[j * (nx + 1) + i];
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) t.push([at(i, j), at(i, j + 1), at(i + 1, j)], [at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)]);
    const m = mesh(t, col, { vary:.03 }); m.castShadow = false; return m;
  }

  // ---------------------------------------------------------------- giant JSI made of snow
  function snowJSI() {
    reseed(211); const g = new THREE.Group(), shade = m => m.z > 1.2 ? 0xe2eaf8 : 0xc6d4ee;
    const bar = (x0, y0, x1, y1, z = 1.6) => { // chunky bar with bevelled, lumpy edges
      const along = x1 - x0 > y1 - y0, L = along ? x1 - x0 : y1 - y0, n = Math.max(2, Math.round(L / 1.4)), b = .32, R = [], a0 = along ? y0 : x0, a1 = along ? y1 : x1;
      for (let i = 0; i <= n; i++) { const e = i === 0 || i === n ? .22 : 0, l = (along ? x0 : y0) + L * i / n, S = [[a0 + b + e, z - e], [a1 - b - e, z - e], [a1 - e, z - b - e], [a1 - e, -z + b + e], [a1 - b - e, -z + e], [a0 + b + e, -z + e], [a0 + e, -z + b + e], [a0 + e, z - b - e]];
        R.push(S.map(([p, q]) => along ? V(l + jit(.09), p + jit(.09), q + jit(.09)) : V(p + jit(.09), l + jit(.09), q + jit(.09)))); if (along) R[i].reverse(); }
      g.add(mesh(Cast.kit.skinRings(R), shade, { vary:.07 })); };
    const s = 2.6; // stroke
    // J
    bar(-10.6, 12, -3.9, 14.6); bar(-7.4, 1.6, -4.8, 14); bar(-12.4, 0, -4.9, s); bar(-12.4, .8, -9.9, 5.4);
    // S: Santa sleeps in the lower half
    bar(-2.6, 12, 6.4, 14.6); bar(-2.6, 6.6, 0, 13.6); bar(-2.6, 6, 6.4, 8.6); bar(3.8, .8, 6.4, 8); bar(-2.6, 0, 6.4, s);
    // I
    bar(8.2, 12, 14.4, 14.6); bar(8.2, 0, 14.4, s); bar(10, 1, 12.6, 13.8);
    // drifts at the foot, loose snowballs, icicles
    for (const [x, r] of [[-9, 4.4], [2, 5.4], [11.3, 4]]) g.add(mesh(loft([[-.1, r, 2.9, x, .2], [.35, r * .9, 2.3, x, .2], [.6, r * .7, 1.8, x, .1]], 13, .1), 0xe6edf8, { vary:.05 }));
    for (const [x, z, r] of [[8, 4, .5], [-13.6, 3, .7], [15.6, 2.4, .6], [14.6, 3.3, .35], [-3.8, 3.4, .3]]) g.add(mesh(blob(x, r * .7, z, r, r, r, 1, .05), 0xeef3fb));
    for (const x of [1.2, 2.1, 2.7, 4.9, -9.6, -8.9, 13.2]) { const y = x > 0 && x < 4 ? 12.1 : 12.1, l = .5 + rnd() * .8; g.add(mesh(loft([[y - l, .02, .02, x, 1.1], [y, .16, .16, x, 1.1]], 5, 0), 0xa9d4f0, { mat:shiny })); }
    return Cast.optimise(g);
  }
  function zed() { const g = new THREE.Group(), m = lit(0x9fd0ff, .5); g.add(mesh([...box(0, .5, 0, 1, .22, .25), ...box(0, -.5, 0, 1, .22, .25), ...slab([[-.5, -.5], [-.2, -.5], [.5, .5], [.2, .5]], -.12, .12)], 0xdff0ff, { mat:m })); return g; }

  // ---------------------------------------------------------------- PRESENTS in cloud
  const FONT = { P:'11110 10001 10001 11110 10000 10000 10000', R:'11110 10001 10001 11110 10100 10010 10001', E:'11111 10000 10000 11110 10000 10000 11111', S:'01111 10000 10000 01110 00001 00001 11110', N:'10001 11001 11001 10101 10011 10011 10001', T:'11111 00100 00100 00100 00100 00100 00100' };
  const puffGeo = () => mesh(blob(0, 0, 0, 1, .86, .9, 1, .08), m => m.y < -.35 ? 0xb9c6e4 : 0xf3f6fd, { vary:.04 }).geometry;
  function cloudWord(word, cx, cy, z, k = 1.45) { // mirrored, because the audience is on the +z side looking back
    reseed(307); const P = []; [...word].forEach((ch, l) => FONT[ch].split(' ').forEach((row, r) => [...row].forEach((b, c) => { if (b === '1') P.push([cx + ((l - (word.length - 1) / 2) * 6.1 + c - 2) * k, cy + (3 - r) * k * 1.12, z + jit(.5), k * (.78 + rnd() * .16)]); })));
    const m = new THREE.InstancedMesh(puffGeo(), lit(0x7f9be0, .28), P.length); m.frustumCulled = false; m.userData.P = P; return m;
  }
  function clouds(list) { // list: [x, y, z, size]
    reseed(401); const P = []; list.forEach(([x, y, z, s]) => { const n = 7 + Math.floor(rnd() * 4); for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1; P.push([x + u * s * 1.9 + jit(s * .2), y + (1 - u * u) * s * .55 * rnd() + jit(s * .1), z + jit(s * .7), s * (.45 + (1 - u * u) * .5)]); } });
    return scatter(puffGeo(), P.map(([x, y, z, s]) => [x, y, z, s]));
  }

  // ---------------------------------------------------------------- village
  function house(v = 0) {
    const g = new THREE.Group(), wall = [0xc9b79c, 0xb98f78, 0x9fb0bd, 0xd8c9a8][v % 4], w = 2.6 + v % 3 * .5, d = 2.2, h = 2.9 + v % 2 * 1.0, win = lit(0xffb040, 1.25), top = h + 2.3;
    g.add(mesh(box(0, h / 2, 0, w * 2, h, d * 2), wall), mesh([...slab([[-w, h], [w, h], [0, top]], d - .2, d), ...slab([[-w, h], [w, h], [0, top]], -d, -d + .2)], wall));
    for (const s of [-1, 1]) g.add(mesh(slab([[0, top], [s * (w + .5), h - .45], [s * (w + .55), h + .05], [0, top + .6]], -d - .4, d + .4), 0xe9eff8));
    g.add(mesh(box(w * .5, top - .1, -.6, .8, 2.2, .8), 0x7a5146), mesh(box(w * .5, top + 1.02, -.6, .56, .06, .56), 0x120c0c), mesh([...box(w * .5 - .36, top + 1.08, -.6, .26, .26, 1), ...box(w * .5 + .36, top + 1.08, -.6, .26, .26, 1), ...box(w * .5, top + 1.08, -.96, .5, .26, .26), ...box(w * .5, top + 1.08, -.24, .5, .26, .26)], 0xf1f4fa));
    for (const z of [-d - .03, d + .03]) g.add(mesh([...box(-w * .5, h * .58, z, .9, 1, .1), ...box(w * .5, h * .58, z, .9, 1, .1), ...box(0, h + .8, z, .7, .7, .1)], 0xffdf9a, { mat:win }), mesh(box(0, .85, z, .9, 1.7, .12), 0x7a2230));
    for (const x of [-w - .03, w + .03]) g.add(mesh([...box(x, h * .55, -.9, .1, .9, .8), ...box(x, h * .55, .9, .1, .9, .8)], 0xffdf9a, { mat:win }));
    return Cast.optimise(g);
  }
  function church() { const g = new THREE.Group(), win = lit(0xffb84a, 1.25); g.add(mesh(box(0, 3, 2, 6, 6, 10), 0xa8a9b4)); for (const s of [-1, 1]) g.add(mesh(slab([[0, 10], [s * 3.6, 5.6], [s * 3.6, 6.1], [0, 10.6]], -3.2, 7.2), 0xe9eff8)); g.add(mesh(slab([[-3, 6], [3, 6], [0, 10]], -3.1, 7.05), 0xa8a9b4), mesh(box(0, 5.5, -4.4, 3.6, 11, 3.6), 0xb4b5c0), mesh(loft([[11, 2.7], [11.4, 2.7], [19, .06]], 4, 0), 0xe9eff8)); g.add(mesh([...box(0, 8.4, -6.25, 1.2, 2, .1), ...box(0, 3.2, -6.25, 1.6, 2.4, .1), ...box(3.05, 3.4, 0, .1, 2.4, 1), ...box(3.05, 3.4, 4, .1, 2.4, 1), ...box(-3.05, 3.4, 0, .1, 2.4, 1), ...box(-3.05, 3.4, 4, .1, 2.4, 1)], 0xffe2a0, { mat:win })); return Cast.optimise(g); }

  // ---------------------------------------------------------------- inside the workshop
  function interior() {
    reseed(503); const g = new THREE.Group(), J = {}, X = 15, Z = 11, H = 13, plank = [0x9a5a3a, 0x8b4f33, 0xa5633f], bulbs = [], add = (...m) => g.add(...m);
    for (let i = 0; i < 20; i++) { const x = -X + (i + .5) * 1.5; add(mesh(box(x, -.1, 0, 1.44, .2, 22), [0xb57b4b, 0xa87043, 0xbd8452][i % 3]), mesh(box(x, H / 2, -Z, 1.46, H, .25), plank[i % 3])); if (Math.abs(x) > 2.4) add(mesh(box(x, H / 2, Z, 1.46, H, .25), plank[i % 3])); }
    add(mesh(box(0, 10, Z, 4.6, 6, .25), plank[0]), mesh([...box(0, H / 2, -Z - .2, 31, H, .1), ...box(-X - .2, H / 2, 0, .1, H, 23), ...box(X + .2, H / 2, 0, .1, H, 23), ...box(0, -.22, 0, 31, .1, 23)], 0x4a2a1c));
    for (let i = 0; i < 15; i++) for (const s of [-1, 1]) add(mesh(box(s * X, H / 2, -Z + (i + .5) * 1.47, .25, H, 1.43), plank[i % 3]));
    for (const x of [-10, -3.4, 3.4, 10]) { add(beam([x, 0, -Z + .3], [x, H, -Z + .3], .6), beam([x, H - .4, -Z], [x, H - .4, Z], .7)); }
    add(mesh(box(0, H, 0, 30, .2, 22), 0x5c3a2a));
    // windows on the night
    for (const x of [-12.4, -6.7, 6.7, 12.4]) { add(mesh(box(x, 8.4, -Z + .2, 2.4, 2.8, .1), 0x35529c, { mat:lit(0x2b4796, .7) }), mesh([...box(x, 8.4, -Z + .3, .14, 2.8, .12), ...box(x, 8.4, -Z + .3, 2.4, .14, .12), ...box(x, 9.9, -Z + .35, 2.9, .28, .3), ...box(x, 6.9, -Z + .45, 3, .28, .6), ...box(x - 1.3, 8.4, -Z + .33, .24, 2.8, .24), ...box(x + 1.3, 8.4, -Z + .33, .24, 2.8, .24)], 0x5d4334), mesh(loft([[7.05, 1.25, .2, x, -Z + .5], [7.3, .9, .12, x, -Z + .45]], 9, .03), C.white)); }
    // shelves of finished presents
    const cols = [C.red, C.green, C.blue, 0x7b3fa0, 0x149a9a, C.gold, C.white], pick = i => cols[(i * 5 + 3) % 7], KK = ['cube', 'tall', 'flat', 'hatbox', 'hexagon', 'cube', 'prism', 'ball'];
    const gift = (i, x, y, z, s, bow = true) => { const w = pick(i), p = Cast.present(KK[i % 8], { wrap:w, ribbon:w === C.gold ? C.red : i % 3 ? C.gold : C.white, stripe:i % 3 === 1 ? pick(i + 2) : null, scale:s, bow }); p.position.set(x, y, z); p.rotation.y = jit(.3); g.add(p); return p; };
    for (const x0 of [-12.4, 6.8]) for (const y of [2.2, 4.4]) { add(mesh(box(x0 + 2.8, y, -Z + 1, 6.6, .2, 1.6), 0x6b4530)); for (let i = 0; i < 5; i++) gift(i + y * 3 | 0, x0 + .2 + i * 1.3, y + .1, -Z + 1, .8); }
    // stacks in the corners
    [[-13, 2.5], [-12.6, 5.4], [13, 7.6], [-13.2, 8.4], [12.9, -5.8]].forEach(([x, z], k) => { let y = 0; for (let i = 0; i < 4 - k % 2; i++) { const kind = ['cube', 'flat', 'cube', 'hatbox'][i], w = pick(k * 3 + i), p = Cast.present(kind, { wrap:w, ribbon:w === C.gold ? C.red : C.gold, stripe:i % 2 ? C.white : null, scale:1.75 - i * .32, bow:i === 3 - k % 2 }); p.position.set(x + jit(.1), y, z + jit(.1)); p.rotation.y = jit(.5); g.add(p); y += p.userData.top; } });
    const sk = Cast.present('sack', { wrap:0x8f5a2e, stripe:0xa9713d, scale:1.7 }); sk.position.set(12, 0, 1.4); add(sk);
    // conveyor belt with moving slats
    add(mesh([...box(0, 1.35, -1.2, 26, .5, .2), ...box(0, 1.35, -3.6, 26, .5, .2)], C.red), mesh(box(0, 1.42, -2.4, 26, .22, 2.3), 0x2b2b33));
    for (let i = 0; i < 7; i++) for (const z of [-1.2, -3.6]) add(beam([-12 + i * 4, 0, z], [-12 + i * 4, 1.4, z], .34)); for (let i = 0; i < 27; i++) add(mesh(blob(-13 + i, 1.36, -1.08, .1, .1, .06, 0, 0), C.gold, { mat:shiny }));
    const slats = Array.from({ length:26 }, () => { const m = mesh(box(0, 1.56, -2.4, .1, .06, 2.2), 0x55565f); m.castShadow = false; g.add(m); return m; }); J.slats = slats;
    // the wrapping machine
    const M = group(0, 0, -2.4); add(M); J.machine = M;
    M.add(mesh([...box(-1.9, 2.9, 0, .5, 3.3, 3.2), ...box(1.9, 2.9, 0, .5, 3.3, 3.2), ...box(0, 4.75, 0, 4.4, 1.7, 3.3)], C.green, { vary:.08 }), mesh([...box(0, 3.95, 1.68, 4.5, .2, .12), ...box(0, 5.6, 1.68, 4.5, .2, .12), ...box(-2.2, 4.75, 1.68, .2, 1.8, .12), ...box(2.2, 4.75, 1.68, .2, 1.8, .12)], C.gold, { mat:shiny }), mesh(loft([[5.6, .5, .5, 1.3, 0], [6.6, .42, .42, 1.3, 0], [6.7, .6, .6, 1.3, 0], [6.9, .6, .6, 1.3, 0]], 8, 0), 0xb87333, { mat:shiny }));
    for (const s of [-1, 1]) M.add(mesh(Array.from({ length:7 }, (_, i) => box(s * 1.66, 2.75, -1.35 + i * .45, .05, 2.3, .38)).flat(), i => i.z * 10 % 2 > 0 ? C.red : C.white));
    J.gears = [[-1.2, 4.75, .72, 10], [.15, 4.5, .52, 8], [1.25, 4.8, .6, 9]].map(([x, y, r, n]) => { const o = []; for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * Math.PI * 2, R = i % 4 < 2 ? r : r * .78; o.push([Math.sin(a) * R, Math.cos(a) * R]); } const q = group(x, y, 1.72, mesh(slab(o, 0, .16), x < 0 ? C.gold : 0xc0c6ce, { mat:shiny }), mesh(blob(0, 0, .18, .13, .13, .08, 0, 0), C.red)); M.add(q); return q; });
    J.piston = group(-.9, 5.6, 0, mesh(loft([[0, .16], [1.1, .16], [1.1, .5], [1.45, .5]], 8, 0), 0xc0c6ce, { mat:shiny })); M.add(J.piston);
    J.steam = Array.from({ length:4 }, () => { const p = mesh(blob(0, 0, 0, .5, .45, .5, 1, .09), 0xeeeeee); p.castShadow = false; M.add(p); return p; });
    // things riding on the belt: a plain box goes in, a present comes out
    J.items = Array.from({ length:8 }, (_, i) => { const raw = group(0, 0, 0, mesh(box(0, .5, 0, 1.15, 1, 1.05), 0xb98a57), mesh([...box(0, 1.005, 0, 1.16, .02, .2), ...box(0, .82, .53, .2, .36, .02)], 0xd9c08c)), w = pick(i), done = Cast.optimise(Cast.present(['cube', 'tall', 'hatbox', 'flat', 'hexagon', 'ball', 'cube', 'prism'][i], { wrap:w, ribbon:w === C.gold ? C.red : C.gold, stripe:i % 2 ? C.white : null, scale:.95 })), q = group(0, 1.58, -2.4, raw, done); g.add(q); return { q, raw, done }; });
    // workbench
    add(mesh([...box(-7.4, 2.0, 3.2, 5.4, .25, 2), ...box(-9.8, 1, 3.2, .3, 1.9, 1.7), ...box(-5, 1, 3.2, .3, 1.9, 1.7)], 0x8a5a38)); [['cube', -8.6, 0xb98a57], ['ball', -6.1, C.gold]].forEach(([k, x, c]) => { const p = Cast.present(k, { wrap:c, ribbon:C.red, scale:.6 }); p.position.set(x, 2.12, 3.2); add(p); });
    // the empty chair
    const ch = group(9.6, 0, 2.6); ch.rotation.y = -.75; add(ch); ch.add(mesh([...box(0, 1, 0, 3, 1, 2.6), ...box(-1.5, 1.7, 0, .6, 1.5, 2.6), ...box(1.5, 1.7, 0, .6, 1.5, 2.6)], C.darkRed), mesh(loft([[.6, 1.75, .35, 0, -1.15], [3.4, 1.7, .32, 0, -1.3], [4.7, 1.2, .26, 0, -1.4], [5.0, .5, .2, 0, -1.4]], 10, .03), C.red), mesh([...box(-1.5, 2.5, .1, .66, .12, 2.7), ...box(1.5, 2.5, .1, .66, .12, 2.7)], C.gold, { mat:shiny }));
    const mug = group(1.5, 2.58, .8, mesh(loft([[0, .2], [.45, .22]], 8, 0), C.white), mesh(loft([[.12, .225], [.24, .225]], 8, 0), C.red)); ch.add(mug);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.1, .7), new THREE.MeshStandardMaterial({ map:text("SANTA", 384, 128, '#165c3a', '#fff3d6', '700 92px Georgia,serif') })); sg.position.set(0, 3.75, -.93); sg.rotation.x = -.05; ch.add(mesh(box(0, 3.75, -.99, 2.3, .9, .08), C.gold, { mat:shiny }), sg);
    // clock
    const K = group(0, 9.6, -Z + .35); add(K); const disc = (r, z, d, c, m) => { const q = mesh(loft([[0, r], [d, r]], 20, 0), c, m); q.rotation.x = Math.PI / 2; q.position.z = z; K.add(q); };
    disc(2.35, 0, .4, C.gold, { mat:shiny }); disc(2.0, .1, .36, 0xf6ecd2, { vary:.02 }); for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI, b = i % 3 === 0, m = mesh(box(0, 1.62, .5, b ? .2 : .1, b ? .52 : .3, .06), b ? C.red : C.black); m.rotation.z = -a; K.add(m); }
    J.hour = group(0, 0, .56, mesh(slab([[-.11, -.25], [.11, -.25], [.13, .8], [0, 1.15], [-.13, .8]], 0, .06), C.black)); J.minute = group(0, 0, .64, mesh(slab([[-.08, -.35], [.08, -.35], [.08, 1.35], [0, 1.65], [-.08, 1.35]], 0, .06), C.black)); K.add(J.hour, J.minute, mesh(blob(0, 0, .72, .16, .16, .1, 1, 0), C.gold, { mat:shiny }));
    for (const s of [-1, 1]) K.add(mesh(tube([[s * .2, 2.3, .3], [s * .9, 2.75, .35], [s * 1.7, 2.5, .3], [s * 2.3, 1.9, .3]], [.2, .26, .24, .1], 6, .05), C.green, { vary:.15 }));
    K.add(mesh(blob(0, 2.5, .45, .26, .26, .2, 1, .05), C.red));
    // strings of lights and hanging lamps
    [[[-14.6, 12, -10.4], [-3.4, 12, -10.4]], [[3.4, 12, -10.4], [14.6, 12, -10.4]], [[-14.6, 11.6, -10], [-14.6, 11.6, 9]], [[14.6, 11.6, -10], [14.6, 11.6, 9]]].forEach(([a, b], i) => { const l = Cast.lightString(a, b, 1, 9, i * 2); g.add(l); bulbs.push(...l.userData.bulbs); });
    for (const x of [-7, 0, 7]) add(mesh(tube([[x, 12.6, 1], [x, 10.4, 1]], [.05, .05], 5, 0), C.black), mesh(loft([[9.7, .95, .95, x, 1], [10.3, .4, .4, x, 1], [10.5, .15, .15, x, 1]], 9, 0), C.green), mesh(blob(x, 9.75, 1, .4, .3, .4, 1, 0), 0xffe7a8, { mat:lit(0xffd27a, 1) }));
    g.userData.joints = J; g.userData.bulbs = bulbs; return Cast.optimise(g);
  }
  return { pine, scatter, ground, snowJSI, zed, cloudWord, clouds, house, church, interior, puffGeo, lit };
})();
