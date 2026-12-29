// The ending: Jam, Spen, their local, and a village big enough for close-ups. Same helpers as the cast.
const Pub = (() => {
  const { C, V, mesh, loft, tube, blob, box, slab, skinRings, group, beam, matte, shiny, jit, rnd, reseed } = Cast.kit, lit = Sets.lit;
  const G = { mat:shiny, vary:.06 }, flip = (p, s) => s < 0 ? p.map(([x, y, z]) => [-x, y, z]) : p;
  const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t; };
  const board = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map:tex, roughness:.85 }));

  // ---------------------------------------------------------------- two regulars
  function bloke(who) {
    const jam = who === 'jam'; reseed(jam ? 601 : 641);
    const g = new THREE.Group(), J = {}, skin = jam ? 0xf0b596 : 0xe9ad8c, rosy = jam ? 0xeba08b : 0xe3a087, stub = jam ? 0xe4ae95 : 0xd8a288, wide = jam ? 1.13 : .95;
    const trouser = jam ? 0x23252e : 0x2f3f63, sleeve = jam ? 0x1d1e24 : 0x2a3a66, hair = jam ? 0xa99c90 : 0x6d5a4c, brow = jam ? 0x94775f : 0x54443a;
    for (const s of [-1, 1]) { // legs bend at the knee for sitting down
      const up = group(s * .33 * wide, 2.0, 0), low = group(s * .02, -.9, .02); up.add(mesh(tube([[0, .14, 0], [0, -.4, .01], [s * .02, -.9, .02]], [.34 * wide, .3, .24], 8, .014), trouser), low);
      low.add(mesh(tube([[0, .05, 0], [0, -.45, -.01], [0, -.9, 0]], [.24, .22, .22], 8, .01), trouser), mesh(loft([[-1.1, .2, .4, 0, .16], [-.98, .21, .41, 0, .16], [-.86, .17, .28, 0, .08], [-.76, .13, .15]], 9, .01), jam ? C.black : 0x5a3a26)); g.add(up); J[s < 0 ? 'legR' : 'legL'] = up; J[s < 0 ? 'shinR' : 'shinL'] = low; }
    const body = group(0, 1.95, 0); g.add(body); J.body = body;
    if (jam) { // black wool overcoat
      body.add(mesh(loft([[-.95, .86, .66], [-.4, .82, .64], [.2, .83, .66], [.8, .87, .66], [1.35, .84, .56], [1.62, .6, .44], [1.78, .3, .28]], 12, .016), sleeve, { vary:.16 }));
      for (const s of [-1, 1]) body.add(mesh(slab([[s * .03, .55], [s * .34, 1.5], [s * .5, 1.42], [s * .46, 1.15], [s * .36, 1.1]], .6, .67), 0x2b2d36, { vary:.12 }));
      body.add(mesh(box(.03, -.2, .645, .035, 1.6, .03), 0x0f1014)); for (const y of [.35, -.05, -.45]) body.add(mesh(blob(.14, y, .665, .055, .055, .03, 0, 0), 0x3b3d48, G));
      // grey herringbone scarf
      const sc = m => (Math.floor(m.y * 9 + m.x * 5) & 1) ? 0x6f7178 : 0x9a9ca3;
      body.add(mesh(tube(Array.from({ length:12 }, (_, i) => { const a = i / 11 * Math.PI * 2; return [Math.sin(a) * .42, 1.7 - Math.cos(a) * .1, .03 + Math.cos(a) * .4]; }), Array(12).fill([.15, .19]), 7, .02, V(0, 1, 0)), sc));
      body.add(mesh(tube([[-.16, 1.62, .45], [-.24, 1.2, .66], [-.23, .75, .72]], [[.15, .06], [.17, .06], [.17, .05]], 6, .012), sc), mesh(tube([[.13, 1.62, .45], [.2, 1.25, .67], [.2, .95, .72]], [[.14, .06], [.16, .06], [.16, .05]], 6, .012), sc));
    } else { // striped shirt under a blue zip hoodie
      body.add(mesh(loft([[-.12, .62, .46], [.3, .62, .48], [.9, .68, .5], [1.35, .68, .44], [1.6, .46, .34], [1.76, .24, .24]], 12, .008), 0x20222e, { vary:.05 }));
      for (let i = -3; i <= 3; i++) body.add(mesh(tube([[i * .075, 0, .462 - Math.abs(i) * .004], [i * .075, .8, .492 - Math.abs(i) * .004], [i * .07, 1.36, .44 - Math.abs(i) * .012]], [.011, .011, .009], 4, 0), i % 2 ? 0x6f86b8 : 0x9aa3b8));
      const open = (y0, r, d, k) => { const R = []; for (let i = 0; i <= 12; i++) { const a = k + (Math.PI * 2 - 2 * k) * i / 12; R.push(V(Math.sin(a) * r + jit(.012), y0 + jit(.012), Math.cos(a) * d + jit(.012))); } return R; }; // hoodie: a shell with a gap at the front
      const rows = [open(-.3, .71, .55, .3), open(-.12, .74, .57, .3), open(.35, .73, .57, .33), open(.9, .79, .59, .38), open(1.35, .77, .52, .5), open(1.62, .52, .42, .62)], t = []; for (let r = 0; r < rows.length - 1; r++) for (let i = 0; i < 12; i++) { const a = rows[r][i], b = rows[r][i + 1], c = rows[r + 1][i], d = rows[r + 1][i + 1]; (r + i) % 2 ? t.push([a, b, d], [a, d, c]) : t.push([a, b, c], [b, d, c]); }
      body.add(mesh(t, sleeve, { vary:.1 }));
      for (const s of [-1, 1]) { body.add(mesh(tube(rows.map((R, k) => { const p = R[s > 0 ? 0 : 12]; return [p.x, p.y, p.z + .01]; }), Array(6).fill([.035, .03]), 5, 0), 0xb9bdc8), mesh(tube([[s * .22, 1.6, .44], [s * .25, 1.2, .58], [s * .25, .72, .6]], [.022, .022, .022], 5, 0), 0x1d2948), mesh(box(s * .25, .66, .6, .055, .16, .055), 0xf0593a));
        body.add(mesh(slab([[s * .02, 1.42], [s * .06, 1.72], [s * .24, 1.68], [s * .22, 1.4]], .33, .47), 0x272a38)); }
      body.add(mesh(tube(Array.from({ length:9 }, (_, i) => { const a = .75 + (Math.PI * 2 - 1.5) * i / 8; return [Math.sin(a) * .45, 1.66 + (1 - Math.cos(a)) * .07, Math.cos(a) * .4 - .06]; }), [.08, .14, .19, .22, .23, .22, .19, .14, .08], 7, .02, V(0, 1, 0)), 0x24335a, { vary:.12 }));
    }
    body.add(mesh(loft([[1.6, .23, .23], [2.0, .22, .22]], 9, .006), skin));
    // ---- head
    const head = group(0, 1.86, .02); body.add(head); J.head = head;
    const face = jam ? [[0, .27, .27, 0, .08], [.13, .43, .42, 0, .05], [.42, .56, .53, 0, .01], [.74, .57, .54], [1.05, .55, .54, 0, -.02], [1.26, .43, .44, 0, -.03], [1.38, .2, .22, 0, -.03]] : [[0, .22, .24, 0, .1], [.13, .34, .37, 0, .07], [.42, .45, .47, 0, .02], [.76, .49, .5], [1.08, .48, .49, 0, -.01], [1.28, .37, .4, 0, -.02], [1.38, .16, .18, 0, -.02]];
    head.add(mesh(loft(face, 12, .01), m => m.y < .4 && m.z > -.05 ? stub : m.z > .25 && m.y < .66 && Math.abs(m.x) > .22 ? rosy : skin, { vary:.045 }));
    head.add(mesh(tube([[0, .88, .47], [0, .72, .56], [0, .57, jam ? .62 : .64], [0, .5, .55]], jam ? [[.05, .05], [.075, .07], [.12, .09], [.08, .04]] : [[.045, .05], [.065, .07], [.095, .085], [.065, .04]], 7, .004), jam ? 0xe89d85 : 0xe2997c, { vary:.05 }));
    const ez = jam ? .47 : .435, ex = jam ? .205 : .185;
    for (const s of [-1, 1]) {
      const K = s < 0 ? 'R' : 'L';
      head.add(mesh(blob(s * (jam ? .585 : .505), .7, -.03, .075, .16, .11, 1, .05), rosy));
      head.add(mesh(blob(s * ex, .8, ez, .105, jam ? .066 : .08, .06, 1, 0), 0xf4f1ea, { vary:.02 }), mesh(blob(s * ex - s * .008, .8, ez + .044, .05, .05, .026, 1, 0), 0x7d9cb5, { vary:.05 }), mesh(blob(s * ex - s * .008, .8, ez + .064, .025, .025, .014, 0, 0), C.black, G));
      head.add(mesh(tube(flip([[ex - .12, .83, ez + .03], [ex, .885, ez + .055], [ex + .125, .82, ez + .005]], s), [.02, .03, .018], 5, 0), skin), mesh(tube(flip([[ex - .1, .735, ez + .03], [ex, .715, ez + .05], [ex + .12, .745, ez]], s), [.014, .024, .014], 5, 0), rosy)); // lids and smile lines
      const br = group(s * ex, jam ? .955 : .99, ez + .03, mesh(tube(flip([[-.12, jam ? .02 : .045, .03], [.01, jam ? .045 : .065, .02], [.14, -.03, -.05]], s), [.026, jam ? .03 : .034, .014], 5, .003), brow)); head.add(br); J['brow' + K] = br;
      head.add(mesh(tube(flip([[.13, .56, ez + .1], [.235, .42, ez + .05], [.25, .3, ez - .01]], s), [.012, .018, .01], 5, 0), rosy)); // smile creases
    }
    // mouth: a proper grin, and it moves when he talks
    const mw = jam ? .215 : .2, md = jam ? .085 : .135, mouth = group(0, .33, jam ? .515 : .475), arc = (k, y) => Array.from({ length:7 }, (_, i) => { const u = i / 6 * 2 - 1; return [u * mw * k, y(u)]; });
    const curve = p => slab(p, 0, .03); mouth.add(mesh(curve([...arc(1, u => .075 * u * u + .01), ...arc(1, u => .075 * u * u - md * (1 - u * u)).reverse()]), 0x5e1f22, { vary:.03 })); const lift = m => { m.position.z = .02; return m; };
    mouth.add(lift(mesh(curve([...arc(.88, u => .07 * u * u + .005), ...arc(.88, u => .07 * u * u - .05 * (1 - u * u * .6)).reverse()]), 0xfaf7ee, { vary:.02 }))); head.add(mouth); J.mouth = mouth;
    // ---- hair and hat
    if (jam) {
      head.add(mesh(loft([[.35, .42, .3, 0, -.24], [.62, .58, .4, 0, -.17], [.95, .575, .4, 0, -.17], [1.08, .53, .37, 0, -.18]], 12, .012), hair, { vary:.08 }));
      const hat = group(0, .93, -.02); hat.rotation.x = -.07; head.add(hat); J.hat = hat; // black beanie with two grey stripes
      const rib = (y0, y1, r, c) => { const n = 28, R = [y0, y1].map(y => Array.from({ length:n }, (_, i) => { const a = i / n * Math.PI * 2, q = r + (i % 2 ? .018 : 0); return V(Math.sin(a) * q, y, Math.cos(a) * q * .97); })); hat.add(mesh(skinRings(R), c, { vary:.08 })); };
      rib(-.02, .1, .625, 0x191a1f); rib(.1, .16, .628, 0x85878e); rib(.16, .21, .626, 0x191a1f); rib(.21, .27, .628, 0x85878e); rib(.27, .36, .622, 0x191a1f);
      const n = 24, dome = [[.34, .59], [.5, .56], [.66, .44], [.77, .25], [.8, .06]].map(([y, r]) => Array.from({ length:n }, (_, i) => { const a = i / n * Math.PI * 2, q = r * (i % 2 ? 1.035 : 1); return V(Math.sin(a) * q, y, Math.cos(a) * q - .03); })); hat.add(mesh(skinRings(dome), 0x1b1c22, { vary:.12 }));
    } else {
      const sw = m => m.y < .95 && Math.abs(m.x) > .3 ? 0x8d857e : hair; // going grey at the sides
      head.add(mesh(loft([[.42, .36, .26, 0, -.22], [.7, .515, .38, 0, -.14], [1.0, .53, .42, 0, -.11], [1.26, .48, .42, 0, -.07], [1.42, .34, .32, 0, -.05]], 12, .018), sw, { vary:.12 }));
      for (const s of [-1, 1]) head.add(mesh(tube(flip([[.44, 1.12, .24], [.5, .92, .17], [.5, .7, .12]], s), [[.07, .1], [.06, .09], .015], 6, .01), 0x857b73));
      [[-.3, .12], [-.15, .2], [.0, .23], [.15, .2], [.3, .11]].forEach(([x, h], i) => head.add(mesh(tube([[x * 1.05, 1.17, .34 - Math.abs(x) * .25], [x + .03, 1.36 + h * .35, .43 - Math.abs(x) * .4], [x + .08, 1.42 + h * .65, .24]], [[.1, .07], [.11, .08], .025], 6, .014), i % 2 ? hair : 0x7b685a)));
    }
    // ---- arms hang from the shoulder; Pub.reach() points them
    for (const s of [-1, 1]) { const k = s < 0 ? 'R' : 'L', up = group(s * (jam ? .84 : .74), 1.42, 0), low = group(0, -.78, 0), hand = group(0, -.76, 0), a = jam ? 1.08 : .95;
      up.add(mesh(blob(0, 0, 0, .285 * a, .285 * a, .285 * a, 1, .015), sleeve, { vary:.1 }), mesh(tube([[0, -.02, 0], [0, -.3, 0], [0, -.78, 0]], [.27 * a, .27 * a, .215 * a], 8, .012), sleeve, { vary:.12 }), low); low.add(mesh(blob(0, 0, 0, .215 * a, .215 * a, .215 * a, 1, .01), sleeve), mesh(tube([[0, 0, 0], [0, -.66, 0]], [.215 * a, .19 * a], 8, .01), sleeve, { vary:.12 }), mesh(loft([[-.7, .175 * a], [-.6, .2 * a]], 9, .004), jam ? 0x2b2d36 : 0x1f2c50), hand);
      hand.add(mesh(blob(0, -.09, 0, .14, .16, .13, 1, .04), skin)); for (let i = 0; i < 4; i++) hand.add(mesh(tube([[-s * .1, -.02 - i * .062, .06], [-s * .07, -.02 - i * .062, .15], [s * .05, -.02 - i * .062, .15]], [.035, .036, .03], 5, 0), skin)); hand.add(mesh(tube([[s * .04, .02, .08], [-s * .02, .08, .16], [-s * .1, .06, .17]], [.045, .042, .03], 5, 0), skin));
      if (!jam && s > 0) hand.add(mesh(blob(-.03, -.142, .182, .04, .038, .014, 0, 0), 0xd9dde2, G)); body.add(up); J['arm' + k] = up; J['fore' + k] = low; J['hand' + k] = hand; }
    g.userData.joints = J; g.userData.rig = { a:.78, b:.9, v0:V(0, -1, 0), v1:V(0, -1, 0) }; g.userData.name = jam ? 'Jam' : 'Spen'; return g;
  }
  // two-bone reach: put a hand at a point given in the body's own space
  const _e = V(0, 0, 0), _d = V(0, 0, 0), _p = V(0, 0, 0), _q = new THREE.Quaternion();
  function reach(who, side, x, y, z, pole = [side === 'R' ? -.7 : .7, -1, -.35]) {
    const J = who.userData.joints, U = J['arm' + side], L = J['fore' + side], santa = !who.userData.rig, sx = side === 'R' ? -1 : 1, r = who.userData.rig || { a:.71, b:.98, v0:V(sx * .5, -.5, .06).normalize(), v1:V(0, 1, 0) };
    _d.set(x, y, z).sub(U.position); const D = Math.min(_d.length(), (r.a + r.b) * .995), c = (r.a * r.a + D * D - r.b * r.b) / (2 * r.a * D); _d.normalize(); _p.set(...pole).addScaledVector(_d, -_p.dot(_d)).normalize();
    _e.copy(_d).multiplyScalar(r.a * c).addScaledVector(_p, r.a * Math.sqrt(Math.max(0, 1 - c * c))); const T = _d.clone().multiplyScalar(D).sub(_e).normalize();
    U.quaternion.setFromUnitVectors(r.v0, _e.clone().normalize()); L.quaternion.setFromUnitVectors(r.v1, T.applyQuaternion(_q.copy(U.quaternion).invert())); }
  function pint(kind = 'bitter') {
    const c = { bitter:0xb4551a, stout:0x1c0f0c, gold:0xeaa21c }[kind], g = new THREE.Group(), gl = new THREE.MeshStandardMaterial({ color:0xdcecf5, transparent:true, opacity:.13, roughness:.1, side:THREE.DoubleSide, flatShading:true });
    g.add(mesh(loft([[.04, .165], [.45, .205], [.55, .235], [.66, .222]], 10, 0), c, { mat:shiny, vary:.1 }), mesh(loft([[.66, .222], [.78, .228], [.81, .19]], 10, .006), kind === 'stout' ? 0xf0dfbe : 0xfff6e0, { vary:.03 }));
    const o = new THREE.Mesh(mesh(loft([[0, .185], [.42, .225], [.55, .26], [.66, .245], [.9, .25]], 10, 0).slice(0, 80), 0xffffff).geometry, gl); o.castShadow = false; g.add(o); g.userData.joints = {}; return g; }

  // ---------------------------------------------------------------- speech, in the same 3D letters as the Zs
  const font = new THREE.Font(SPEECH_FONT);
  function say(lines, size = .75) {
    const g = new THREE.Group(), L = [], pale = Sets.lit(0x9fd0ff, .55), dark = new THREE.MeshBasicMaterial({ color:0x0c1a44 });
    lines.forEach((ln, r) => { const w = [...ln].map(ch => (font.data.glyphs[ch] || { ha:400 }).ha / font.data.resolution * size * 1.06), tot = w.reduce((a, b) => a + b, 0); let x = -tot / 2;
      [...ln].forEach((ch, i) => { if (ch !== ' ') { const geo = new THREE.TextGeometry(ch, { font, size, height:size * .3, curveSegments:2, bevelEnabled:true, bevelThickness:size * .035, bevelSize:size * .025, bevelSegments:1 }), n = geo.attributes.position.count; geo.translate(-w[i] / 2, 0, 0); geo.setAttribute('color', new THREE.Float32BufferAttribute(Array(n * 3).fill(0).map((_, k) => [.78, .9, 1][k % 3]), 3));
          const q = group(x + w[i] / 2, ((lines.length - 1) / 2 - r) * size * 1.5 - size * .4, 0), f = new THREE.Mesh(geo, pale), b = new THREE.Mesh(geo, dark); b.scale.set(1.1, 1.06, .7); b.position.set(size * .05, -size * .07, -size * .16); q.add(b, f); g.add(q); L.push(q); } x += w[i]; }); });
    g.userData.play = (t, hold) => { g.visible = t > 0 && t < hold; if (!g.visible) return; L.forEach((q, i) => { const u = Math.max(0, Math.min(1, (t - i * .045) / .22)), out = Math.max(0, Math.min(1, (hold - t) / .18)), s = (u < 1 ? u * (1.7 - .7 * u) : 1) * out; q.scale.setScalar(Math.max(.001, s)); q.rotation.z = Math.sin(t * 3 + i * .9) * .05; q.position.z = Math.sin(t * 4 + i * .7) * .05; }); };
    g.userData.w = Math.max(...lines.map(ln => [...ln].reduce((a, ch) => a + (font.data.glyphs[ch] || { ha:400 }).ha / font.data.resolution * size * 1.06, 0))); g.userData.h = lines.length * size * 1.5 - size * .4; g.visible = false; return g; }

  // ---------------------------------------------------------------- the local
  function inn() {
    reseed(701); const g = new THREE.Group(), J = {}, bulbs = [], X = 16, ZB = -10, ZF = 13, H = 10.4, wood = 0x4a2d1f, dark = 0x3a2219, paint = 0x1f3a44, cream = 0xd9c39a, wall = 0xcdb488; let solid = false; const add = (...m) => { if (!solid) m.forEach(q => q.traverse(o => { o.castShadow = false; })); g.add(...m); }; // only furniture near people throws shadows
    // room: boards, plaster over panelling, low beams
    for (let i = 0; i < 22; i++) add(mesh(box(-X + (i + .5) * 1.455, -.1, 1.5, 1.42, .2, 23), [0x7a4c30, 0x6d432a, 0x865537][i % 3]));
    const side = (x, z0, z1) => { add(mesh(box(x, 6.9, (z0 + z1) / 2, .3, 7.2, z1 - z0), wall, { vary:.04 }), mesh(box(x, 1.7, (z0 + z1) / 2, .4, 3.4, z1 - z0), paint), mesh(box(x - Math.sign(x) * .06, 3.45, (z0 + z1) / 2, .5, .2, z1 - z0), wood)); for (let z = z0 + .8; z < z1; z += 1.25) add(mesh(box(x - Math.sign(x) * .22, 1.7, z, .06, 3, .1), 0x17303a)); };
    side(-X, ZB, ZF); side(X, ZB, -.1); side(X, 4.1, ZF); add(mesh(box(X, 8.8, 2, .3, 3.4, 4.4), wall));
    add(mesh(box(0, H / 2, ZB, 32, H, .3), wall, { vary:.04 }), mesh(box(0, H, 1.5, 32, .25, 23), 0xc9b48c)); for (let i = 0; i < 6; i++) add(beam([-X, H - .45, -8 + i * 4], [X, H - .45, -8 + i * 4], .85, dark));
    add(mesh(loft([[.01, 5.6, 3.9, -8, 5.2], [.05, 5.6, 3.9, -8, 5.2]], 16, 0), 0x8c1f2a), mesh(loft([[.04, 4.9, 3.2, -8, 5.2], [.07, 4.9, 3.2, -8, 5.2]], 16, 0), 0x274a3a));
    // bar counter, x -8.6 .. 9.4, front at z -3.4
    add(mesh(box(.4, 1.6, -4.3, 18, 3.2, 1.5), paint), mesh(box(.4, 3.32, -4.2, 18.5, .26, 2.2), 0x6b3f26, { vary:.05 }), mesh(box(.4, 3.12, -3.42, 18.3, .16, .16), wood)); for (let i = 0; i < 19; i++) add(mesh(box(-8.4 + i * .98, 1.65, -3.53, .06, 2.7, .05), 0x142a33)); add(mesh(tube([[-8.4, .55, -3.0], [.4, .55, -3.0], [9.2, .55, -3.0]], [.07, .07, .07], 6, 0), C.gold, G));
    for (let i = 0; i < 6; i++) add(mesh([...box(-7.4 + i * 3.1, 2.5, -3.5, .1, .3, .08), ...box(-7.4 + i * 3.1, 2.4, -3.42, .1, .08, .2)], C.gold, G));
    // hand pumps, lit fonts, bar towel, a jar of something
    [-3.9, 0.1, 3.9].forEach((x, i) => { add(mesh(loft([[3.45, .2, .2, x, -4.4], [3.6, .14, .14, x, -4.4], [4.0, .1, .1, x, -4.4]], 8, 0), C.gold, G), mesh(loft([[4.0, .09, .09, x, -4.4], [4.5, .13, .13, x, -4.4], [5.1, .15, .15, x, -4.4], [5.25, .06, .06, x, -4.4]], 8, 0), 0x17130f, G), mesh(slab([[x - .3, 4.0], [x + .3, 4.0], [x + .34, 4.4], [x, 4.68], [x - .34, 4.4]], -4.24, -4.17), [C.red, C.green, 0x2b4f9c][i]), mesh(slab([[x - .2, 4.1], [x + .2, 4.1], [x + .22, 4.36], [x, 4.52], [x - .22, 4.36]], -4.18, -4.14), C.gold, G)); });
    for (let i = 0; i < 4; i++) { const x = 5.4 + i * .75; add(mesh(loft([[3.45, .1, .1, x, -4.4], [4.5, .09, .09, x, -4.4]], 7, 0), C.gold, G), mesh(blob(x, 4.65, -4.32, .24, .24, .13, 1, 0), [0x2456c8, 0xc82424, 0x249a50, 0xd08a1a][i], { mat:lit([0x3a7bff, 0xff3a3a, 0x3ad07a, 0xffb52e][i], .9) }), mesh(tube([[x, 4.35, -4.3], [x, 4.3, -4.05], [x, 4.1, -4.0]], [.04, .04, .035], 5, 0), C.gold, G)); }
    add(mesh(loft([[3.45, .3, .3, -6.6, -4.3], [4.15, .3, .3, -6.6, -4.3], [4.25, .22, .22, -6.6, -4.3]], 9, 0), 0xe6dcc0, G), mesh(loft([[4.25, .26, .26, -6.6, -4.3], [4.38, .1, .1, -6.6, -4.3]], 9, 0), C.red));
    // back bar: dark wood cabinets, lit shelves, a clock in the middle
    add(mesh([...box(.4, 1.6, -9.3, 18, 3.2, 1.2), ...box(.4, 9.1, -9.5, 18.4, .5, .9)], dark), mesh(box(.4, 3.3, -9.2, 18.4, .2, 1.5), 0x6b3f26)); for (const x of [-8.6, -4.6, -1.7, 2.5, 5.4, 9.4]) add(mesh(box(x, 6.2, -9.45, .36, 6, .9), dark), mesh(box(x, 9.4, -9.4, .55, .25, 1), wood));
    for (const [x0, x1] of [[-8.4, -4.8], [-4.4, -1.9], [2.7, 5.2], [5.6, 9.2]]) { add(mesh(box((x0 + x1) / 2, 6.2, -9.78, x1 - x0, 5.6, .1), 0xffcf8a, { mat:lit(0xff9430, .22) })); for (const y of [3.4, 5.2, 7.0]) { if (y > 4) add(mesh(box((x0 + x1) / 2, y, -9.45, x1 - x0, .12, .8), wood)); for (let x = x0 + .3; x < x1 - .15; x += .37) { const h = .8 + rnd() * .5, c = [0x2f6b3a, 0x7a3a16, 0xc98a2a, 0xd9e6ea, 0x3a1a22, 0x2a4a8a][Math.floor(rnd() * 6)]; add(mesh(loft([[y + .06, .12, .12, x, -9.3], [y + h * .62, .12, .12, x, -9.3], [y + h * .76, .05, .05, x, -9.3], [y + h, .05, .05, x, -9.3]], 6, 0), c, G)); if (rnd() > .4) add(mesh(box(x, y + h * .36, -9.17, .17, .22, .02), 0xf0e6cc)); } } }
    add(mesh(box(.4, 5.4, -9.75, 3.8, 3.6, .1), 0x9fb6c4, { mat:shiny, vary:.12 }), mesh([...box(.4, 7.25, -9.5, 4, .25, .5), ...box(-1.5, 5.4, -9.6, .2, 3.6, .3), ...box(2.3, 5.4, -9.6, .2, 3.6, .3)], wood)); for (let i = 0; i < 8; i++) add(mesh(loft([[3.42, .13, .13, -1.0 + i * .4, -9.1], [4.0, .17, .17, -1.0 + i * .4, -9.1]], 7, 0), 0xdcecf5, G));
    // chalked beam over the bar
    add(mesh(box(.4, 8.9, -4.1, 18.6, 1.15, .5), 0x15130f)); const chalk = board(18.2, 1.0, canvasTex(1820, 100, (c, w, h) => { c.fillStyle = '#17150f'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2ecd8'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.font = '700 74px "Bradley Hand","Segoe Print","Chalkboard SE","Comic Sans MS",cursive'; c.fillText('The JSI Arms', w / 2, 54); c.font = '600 40px "Bradley Hand","Segoe Print","Chalkboard SE","Comic Sans MS",cursive'; c.fillText('* Mulled Wine *  Real Ales', 330, 54); c.fillText('Crisps  .  Nuts  .  Pork Scratchings', w - 370, 54); })); chalk.position.set(.4, 8.9, -3.83); add(chalk);
    // garlands, fairy lights and paper chains
    const gar = (a, b, sag, n, r = .2) => { const p = i => { const u = i / n; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u]; }; add(mesh(tube(Array.from({ length:n + 1 }, (_, i) => p(i)), Array(n + 1).fill(r), 6, r * .4), C.green, { vary:.2 })); for (let i = 1; i < n; i += 2) { const q = p(i); add(mesh(blob(q[0], q[1] - .05, q[2] + r, .1, .1, .1, 0, 0), i % 4 === 1 ? C.red : C.gold, G)); } };
    for (let i = 0; i < 4; i++) { gar([-8.8 + i * 4.6, 8.25, -3.7], [-4.2 + i * 4.6, 8.25, -3.7], .35, 9); const l = Cast.lightString([-8.8 + i * 4.6, 8.3, -3.5], [-4.2 + i * 4.6, 8.3, -3.5], .5, 5, i * 2); l.userData.bulbs.forEach(b => b.bulb.scale.setScalar(.75)); add(l); bulbs.push(...l.userData.bulbs); }
    const chain = (a, b, sag) => { for (let i = 0; i <= 30; i++) { const u = i / 30, m = mesh(tube(Array.from({ length:7 }, (_, k) => [Math.sin(k / 6 * 6.283) * .2, Math.cos(k / 6 * 6.283) * .2, 0]), Array(7).fill([.02, .07]), 4, 0), [C.red, C.green, C.gold, C.white][i % 4]); m.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u); m.rotation.set(i % 2 ? 1.2 : .2, Math.atan2(b[0] - a[0], b[2] - a[2]) + (i % 2 ? 1.57 : 0), 0); add(m); } }; chain([-15.6, 9.6, 1.5], [0, 9.6, 1.5], 1.0); chain([0, 9.6, 1.5], [15.6, 9.6, 1.5], 1.0); chain([-15.6, 9.6, 9], [15.6, 9.6, 9], 1.2);
    // stools
    solid = true;
    for (const x of [-6.7, -4.7, 4.7, 6.7]) add(mesh(loft([[2.05, .62, .62, x, -1.9], [2.2, .68, .68, x, -1.9], [2.34, .58, .58, x, -1.9]], 11, .008), 0x4a1c1c, G), mesh([[-1, -1], [1, -1], [-1, 1], [1, 1]].flatMap(([a, b]) => tube([[x + a * .3, 2.08, -1.9 + b * .3], [x + a * .48, 0, -1.9 + b * .48]], [.075, .06], 5, 0)), wood), mesh(tube(Array.from({ length:9 }, (_, i) => [x + Math.sin(i / 4 * 3.1416) * .42, .7, -1.9 + Math.cos(i / 4 * 3.1416) * .42]), Array(9).fill(.045), 5, 0, V(0, 1, 0)), wood));
    solid = false;
    // fireplace on the left wall, with stockings
    const f = group(-X + .2, 0, 4.4); f.rotation.y = Math.PI / 2; add(f); for (let r = 0; r < 9; r++) for (let i = 0; i < 6; i++) { const x = -2.75 + i * 1.1 + (r % 2) * .25; if (r < 6 && Math.abs(x) < 1.75) continue; f.add(mesh(box(x, .35 + r * .66, .55, 1.02, .6, 1.2), [0x8a4638, 0x7c3d31, 0x96503f][(r + i) % 3], { vary:.12 })); }
    f.add(mesh(box(0, 6.2, .75, 7, .4, 1.9), wood), mesh(box(0, 2, .15, 3.6, 4, .2), 0x140c0a), mesh(box(0, 8.4, .4, 4.6, 4.2, .9), 0x84412f, { vary:.03 }), mesh([...tube([[-1, .35, .9], [1, .4, .8]], [.2, .2], 7, .02), ...tube([[-.8, .4, .5], [.9, .7, .9]], [.18, .18], 7, .02)], C.bark)); J.flames = [[-.5, .9, 1], [.1, 1.2, 1.35], [.6, .85, .9], [-.1, .7, .8]].map(([x, h, s], i) => { const q = group(x, .5, .75 + (i % 2) * .15, mesh(loft([[0, .3 * s, .2], [.4 * s, .36 * s, .22], [1.0 * s, .18 * s, .12], [1.6 * s, .01, .01]], 6, .03), i === 3 ? 0xfff0a0 : [0xff6a1a, 0xffa02a, 0xff7a1f][i], { mat:lit(i === 3 ? 0xffe070 : 0xff7a1a, 1) })); f.add(q); return q; });
    [[-2.2, C.red], [0, C.green], [2.2, C.red]].forEach(([x, c]) => f.add(mesh(tube([[x, 5.9, 1.75], [x, 5.1, 1.78], [x + .06, 4.75, 1.85], [x + .4, 4.55, 1.85]], [.25, .24, .25, .18], 7, .012), c), mesh(loft([[5.75, .3, .3, x, 1.75], [6.02, .31, .31, x, 1.75]], 9, .015), C.white)));
    f.add(mesh(tube(Array.from({ length:10 }, (_, i) => [-3.3 + i * .73, 6.52 + (i % 2) * .1, 1.2]), Array(10).fill(.22), 6, .09), C.green, { vary:.2 })); for (const x of [-2.6, 2.6]) f.add(mesh(loft([[6.4, .13, .13, x, 1.1], [7.2, .13, .13, x, 1.1]], 7, 0), C.white), mesh(loft([[7.2, .07, .07, x, 1.1], [7.32, .1, .1, x, 1.1], [7.6, .01, .01, x, 1.1]], 5, 0), 0xffd76a, { mat:lit(0xffb52e, 1) }));
    // pictures, dartboard, windows
    const pic = (x, y, z, ry, w, h, c) => { const q = group(x, y, z, mesh(box(0, 0, 0, w, h, .16), wood), mesh(box(0, 0, .06, w - .3, h - .3, .1), 0xe9dfc6), mesh(box(0, 0, .1, w - .8, h - .75, .06), c), mesh(slab([[-w * .3, -h * .22], [w * .3, -h * .22], [w * .12, h * .06], [-w * .08, -h * .05]], .1, .15), 0x4d6b52)); q.rotation.y = ry; add(q); };
    pic(-X + .3, 6.5, -2.4, Math.PI / 2, 2.6, 2, 0x8fb0c8); pic(-X + .3, 6.7, 10, Math.PI / 2, 2.2, 2.6, 0xc8a06a); pic(X - .3, 6.3, 7.4, -Math.PI / 2, 2.8, 2.1, 0x9ab8a8); pic(X - .3, 6.5, 11, -Math.PI / 2, 2, 2.4, 0xb98a6a);
    const db = group(X - .3, 5.9, -3.6); db.rotation.y = -Math.PI / 2; add(db); [[1.35, 0, 0x17120e], [1.02, .06, 0xe9dfc0], [.7, .1, 0x1c5a34], [.62, .12, 0xe9dfc0], [.16, .16, 0x1c5a34], [.08, .2, C.red]].forEach(([r, z, c]) => { const m = mesh(loft([[0, r], [.08, r]], 20, 0), c); m.rotation.x = Math.PI / 2; m.position.z = z; db.add(m); }); for (const [a, b] of [[.1, .15], [-.3, .4], [.22, -.1]]) db.add(mesh(tube([[a, b, .15], [a + .02, b + .06, .7]], [.02, .04], 5, 0), C.gold, G));
    // tree in the corner
    const tr = Cast.optimise(Cast.tree()); tr.scale.setScalar(1.45); tr.position.set(-12.9, 0, -5.6); tr.rotation.y = .4; add(tr); const l2 = []; for (let i = 0; i < 3; i++) { const l = Cast.lightString([-15 + i * .2, 3.2 + i * 1.7, -3.8 - i * .5], [-10.8 - i * .5, 2.6 + i * 1.7, -3.6 - i * .5], .4, 5, i); l.userData.bulbs.forEach(b => b.bulb.scale.setScalar(.6)); add(l); bulbs.push(...l.userData.bulbs); }
    // the door, right-hand wall; hinged at z 3.9
    add(mesh([...box(X - .1, 3.45, -.15, .7, 7.1, .5), ...box(X - .1, 3.45, 4.15, .7, 7.1, .5), ...box(X - .1, 7.15, 2, .7, .5, 4.8)], wood)); const dr = group(X - .15, 0, 3.9); add(dr); J.door = dr;
    dr.add(mesh([...box(0, 1.6, -1.9, .22, 3.1, 3.75), ...box(0, 6.6, -1.9, .22, .5, 3.75), ...box(0, 4.8, -.25, .22, 3.6, .45), ...box(0, 4.8, -3.55, .22, 3.6, .45), ...box(0, 4.8, -1.9, .2, 3.4, .14), ...box(0, 4.8, -1.9, .2, .14, 3.2)], 0x7a1f28), mesh(box(0, 4.8, -1.9, .06, 3.2, 3), 0x3d5fae, { mat:lit(0x2b4796, .5) }), mesh([...box(-.14, 1.6, -1.05, .08, 2, 1.2), ...box(-.14, 1.6, -2.75, .08, 2, 1.2)], 0x8c2832), mesh(blob(-.24, 3.35, -3.45, .13, .13, .13, 1, 0), C.gold, G), mesh(tube(Array.from({ length:13 }, (_, i) => [-.3, 5.3 + Math.cos(i / 6 * 3.1416) * .6, -1.9 + Math.sin(i / 6 * 3.1416) * .6]), Array(13).fill(.18), 6, .05), C.green, { vary:.18 })); const bw = Cast.kit.ribbonBow(C.red, 1.3); bw.position.set(-.45, 4.65, -1.9); bw.rotation.y = -Math.PI / 2; dr.add(bw);
    const bell = group(X - .9, 7.35, 2.9, mesh(loft([[-.42, .24], [-.34, .22], [-.12, .14], [0, .06]], 8, 0), C.gold, G)); add(bell); J.bell = bell; add(mesh(tube([[X - .3, 7.6, 2.9], [X - .7, 7.7, 2.9], [X - .9, 7.4, 2.9]], [.04, .04, .04], 5, 0), C.black)); add(mesh(box(X - 1.6, .04, 2, 2.2, .08, 3.2), 0x5b4a34));
    // snowy street outside the door
    const out = group(0, 0, 0); add(out); J.out = out; out.add(mesh(box(X + 45, -.2, 2, 90, .3, 160), 0xb4c4e6, { vary:.04 })); for (let i = 0; i < 4; i++) { const h = Sets.house(i % 2 ? 1 : 3); h.scale.setScalar(2.6); h.position.set(X + 56 + (i % 2) * 6, -.1, -21 + i * 15); h.rotation.y = -Math.PI / 2 + (i % 2 ? .1 : -.1); out.add(h); } const lp = group(X + 9, 0, 7, mesh(loft([[0, .3], [.4, .16], [6.6, .12], [6.7, .3]], 7, 0), 0x1c2024), mesh(loft([[6.7, .3], [7.6, .42]], 6, 0), 0xffe7a8, { mat:lit(0xffc85a, 1) }), mesh(loft([[7.6, .5], [8.1, .06]], 6, 0), C.white)); out.add(lp);
    // the round's table: bench behind, cards mid-game
    solid = true; const T = group(-8, 0, 5.2); g.add(T); J.table = T; T.add(mesh(box(0, 2.62, 0, 9.4, .26, 3.0), 0x7d4a2b, { vary:.05 }), mesh([...box(-3.9, 1.3, 0, .5, 2.5, 1.8), ...box(3.9, 1.3, 0, .5, 2.5, 1.8), ...box(0, .7, 0, 7.6, .3, .4)], wood));
    T.add(mesh([...box(0, 1.55, -2.55, 10.6, .5, 1.5), ...box(-5, .7, -2.55, .4, 1.4, 1.4), ...box(5, .7, -2.55, .4, 1.4, 1.4)], wood), mesh(box(0, 1.86, -2.5, 10.3, .18, 1.4), 0x7c1f28), mesh(box(0, 3.1, -3.35, 10.6, 3.2, .3), dark), mesh(box(0, 4.7, -3.35, 10.9, .22, .5), wood)); for (let i = 0; i < 8; i++) T.add(mesh(box(-4.55 + i * 1.3, 3.2, -3.17, 1.05, 2.4, .06), 0x5a3726));
    const suits = (() => { const o = {}; return s => o[s] || (o[s] = canvasTex(80, 112, (c, w, h) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b9b3a0'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); const red = '\u2665\u2666'.includes(s[s.length - 1]); c.fillStyle = red ? '#d0202c' : '#17171c'; c.font = '700 34px Georgia,serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.slice(0, -1), 20, 24); c.font = '54px Georgia,serif'; c.fillText(s[s.length - 1], w / 2, 68); })); })();
    const card = (s, x, z, r, y = 2.765, tilt = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.52, .73), new THREE.MeshStandardMaterial({ map:suits(s), side:THREE.DoubleSide, roughness:.6 })); m.rotation.set(-Math.PI / 2 + tilt, 0, r); m.position.set(x, y, z); m.receiveShadow = true; T.add(m); };
    ['A\u2660', 'K\u2665', '7\u2666'].forEach((s, i) => card(s, -.35 + i * .36, .55 + i * .05, -.15 + i * .14, 2.765 + i * .004)); [['9\u2663', '10\u2665', 'J\u2660', 'Q\u2666'], ['2\u2663', '5\u2665', '8\u2660', '3\u2666']].forEach((h, k) => h.forEach((s, i) => card(s, (k ? 2.35 : -3.75) + i * .3, .72 + Math.abs(i - 1.5) * .05, .28 - i * .19, 2.765 + i * .004)));
    T.add(mesh(box(1.25, 2.86, .35, .52, .2, .73), 0x2b4f9c), mesh(box(1.25, 2.965, .35, .4, .01, .6), C.gold)); for (let i = 0; i < 5; i++) T.add(mesh(loft([[0, .12], [.045, .12]], 9, 0).map(t => t.map(v => v.clone().add(V(-1.35 + (i % 3) * .2, 2.755 + Math.floor(i / 3) * .05, .35 + (i % 2) * .16)))), C.gold, G)); T.add(mesh(loft([[2.76, .5, .42, 0, -.45], [2.82, .5, .42, 0, -.45]], 12, 0), 0xe8ddc4), ...Array.from({ length:9 }, (_, i) => mesh(blob(jit(.3), 2.88 + rnd() * .06, -.45 + jit(.24), .13, .035, .1, 0, .1), 0xe0a83a)));
    const hatSpot = group(-4.3, 2.76, -.55); T.add(hatSpot); J.hatSpot = hatSpot;
    g.userData.joints = J; g.userData.bulbs = bulbs; return Cast.optimise(g);
  }

  // ---------------------------------------------------------------- village at full size, chimneys open for business
  function town() {
    reseed(809); const g = new THREE.Group(), K = 3, spots = [], S = 33; g.add(Sets.ground(560, 560, 0, 16, (x, z) => { const d = Math.hypot(x, z); return Math.max(0, d - 120) * .06 + Math.sin(x * .05) * .4; }, 0xb9c8e8));
    for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const c = r % 2 ? 4 - q : q, x = (c - 2) * S + jit(3), z = (r - 1.5) * S + jit(3), v = [1, 3, 1, 3][(r + q) % 4], h = Sets.house(v), w = 2.6 + v % 3 * .5; h.scale.setScalar(K); h.position.set(x, 0, z); h.rotation.y = jit(.2); h.updateMatrixWorld(true); g.add(h); const m = V(w * .5, 6.2 + 1.3, -.6).applyMatrix4(h.matrixWorld); spots.push([m.x, m.y, m.z]); }
    const ch = Sets.church(); ch.scale.setScalar(2.6); ch.position.set(104, 0, 10); g.add(ch); const P = [], F = []; for (let i = 0; i < 230; i++) { const a = rnd() * 6.283, d = 100 + rnd() * 160, x = Math.cos(a) * d * 1.05, z = Math.sin(a) * d; if (Math.hypot(x - 104, z - 10) < 26) continue; (i % 8 ? P : F).push([x, Math.max(0, Math.hypot(x, z) - 120) * .06 - .3, z, 1.9 + rnd() * 1.6]); } for (let i = 0; i < 16; i++) (i % 3 ? P : F).push([((i % 4) - 1.5) * S + jit(4), 0, (Math.floor(i / 4) - 1.5) * S + S / 2 - 16.5 + jit(5), 1.5 + rnd() * .5]);
    g.add(Sets.scatter(Sets.pine(false), P), Sets.scatter(Sets.pine(true), F, true)); const lamp = lit(0xffc85a, 1); for (let i = 0; i < 12; i++) { const x = ((i % 4) - 1.5) * S + 6, z = (Math.floor(i / 4) - 1) * S; g.add(mesh(loft([[0, .4, .4, x, z], [7, .16, .16, x, z]], 6, 0), 0x1c2024), mesh(loft([[7, .4, .4, x, z], [8.2, .55, .55, x, z]], 6, 0), 0xffe7a8, { mat:lamp }), mesh(loft([[8.2, .7, .7, x, z], [8.9, .1, .1, x, z]], 6, 0), C.white)); }
    g.userData.spots = spots; return g; }
  return { bloke, reach, pint, say, inn, town };
})();
