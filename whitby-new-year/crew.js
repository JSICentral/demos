// Becaroo and Matty: built with the same helpers and joints as Jam and Spen, so Pub.reach() and the pub scene work with them.
const Crew = (() => {
  const { C, V, mesh, loft, tube, blob, box, slab, skinRings, group, shiny, jit, reseed } = Cast.kit;
  const G = { mat:shiny, vary:.06 }, flip = (p, s) => s < 0 ? p.map(([x, y, z]) => [-x, y, z]) : p;
  const SPEC = {
    matty:{ name:'Matty', seed:701, size:1.05, skin:0xeeb294, rosy:0xe69a84, trouser:0x1d1f27, boot:0x15161a, sleeve:0x191b22, cuff:0x262932, brow:0x1c1817, hair:0x211c1b, wide:1.24, sh:.93, arm:1.16, iris:0x6b4a33, ex:.212, ez:.495, ear:.61, nose:.65, mw:.2, md:.12, lip:0x5e1f22,
      face:[[0, .3, .3, 0, .08], [.13, .46, .45, 0, .05], [.42, .59, .55, 0, .01], [.74, .6, .55], [1.05, .57, .55, 0, -.02], [1.27, .46, .46, 0, -.03], [1.39, .22, .24, 0, -.03]] },
    becaroo:{ name:'Becaroo', seed:733, size:.92, skin:0xf3bda2, rosy:0xeda493, trouser:0x2c3a5c, boot:0x6b4630, sleeve:0x4d5a48, cuff:0x39443a, brow:0x6a5040, hair:0x6e5140, wide:.86, sh:.68, arm:.86, iris:0x6f93a8, ex:.18, ez:.425, ear:.485, nose:.525, mw:.17, md:.1, lip:0x9c4a50,
      face:[[0, .16, .18, 0, .15], [.13, .32, .34, 0, .08], [.42, .44, .45, 0, .02], [.76, .47, .48], [1.08, .46, .47, 0, -.01], [1.28, .36, .39, 0, -.02], [1.38, .16, .18, 0, -.02]] } };
  function person(who) {
    const o = SPEC[who], M = who === 'matty', { skin, rosy, sleeve, hair, ex, ez } = o; reseed(o.seed); const g = new THREE.Group(), J = {}, w = o.wide;
    for (const s of [-1, 1]) { const up = group(s * .33 * w, 2.0, 0), low = group(s * .02, -.9, .02);
      up.add(mesh(tube([[0, .14, 0], [0, -.4, .01], [s * .02, -.9, .02]], [.34 * w, .3 * w, .24], 8, .014), o.trouser), low);
      low.add(mesh(tube([[0, .05, 0], [0, -.45, -.01], [0, -.9, 0]], [.24, .22, .22], 8, .01), o.trouser), mesh(loft([[-1.1, .2, .4, 0, .16], [-.98, .21, .41, 0, .16], [-.86, .17, .28, 0, .08], [-.76, .13, .15]], 9, .01), o.boot));
      if (!M) low.add(mesh(loft([[-.86, .24, .26], [-.5, .25, .26], [-.42, .25, .26]], 9, .012), o.boot));
      g.add(up); J[s < 0 ? 'legR' : 'legL'] = up; J[s < 0 ? 'shinR' : 'shinL'] = low; }
    const body = group(0, 1.95, 0); g.add(body); J.body = body;
    if (M) { // big black coat, collar turned up, dark shirt at the neck, long grey scarf
      body.add(mesh(loft([[-.72, .96, .8], [-.35, 1.0, .86], [.2, 1.01, .88], [.75, 1.0, .8], [1.3, .92, .62], [1.6, .66, .48], [1.78, .33, .3]], 13, .016), sleeve, { vary:.16 }));
      for (const s of [-1, 1]) { body.add(mesh(slab([[s * .05, 1.32], [s * .2, 1.98], [s * .5, 1.86], [s * .56, 1.52], [s * .34, 1.24]], .36, .6), 0x2a2d37, { vary:.12 }));
        body.add(mesh(slab([[s * .5, -.05], [s * .78, .02], [s * .78, .1], [s * .5, .03]], .7, .8), 0x2a2d37)); }
      body.add(mesh(box(.03, .2, .875, .035, 1.5, .03), 0x0c0d11));
      const sc = m => Math.abs(m.x) % .16 > .09 ? 0x9b9698 : 0x7d7a80;
      body.add(mesh(tube(Array.from({ length:12 }, (_, i) => { const a = i / 11 * Math.PI * 2; return [Math.sin(a) * .44, 1.74 - Math.cos(a) * .12, .03 + Math.cos(a) * .42]; }), Array(12).fill([.13, .17]), 7, .02, V(0, 1, 0)), sc));
      body.add(mesh(tube([[.2, 1.6, .5], [.32, 1.15, .78], [.36, .5, .94], [.36, -.25, .94]], [[.15, .06], [.17, .05], [.18, .05], [.18, .05]], 6, .012), sc));
    } else { // green parka with a furry hood, chunky blue-grey check scarf
      body.add(mesh(loft([[-.62, .72, .56], [-.2, .68, .53], [.3, .6, .48], [.8, .64, .5], [1.3, .62, .44], [1.58, .44, .34], [1.74, .24, .24]], 12, .014), sleeve, { vary:.14 }));
      body.add(mesh(box(0, .35, .515, .04, 1.7, .03), 0xb9a87a)); for (const s of [-1, 1]) body.add(mesh(slab([[s * .2, -.1], [s * .5, -.06], [s * .5, .08], [s * .2, .04]], .4, .56), 0x3c473a));
      body.add(mesh(loft([[.28, .625, .505], [.36, .625, .505]], 12, 0), 0x39443a));
      const arc = (r, d, y, n = 13) => Array.from({ length:n }, (_, i) => { const a = .72 + (Math.PI * 2 - 1.44) * i / (n - 1); return [Math.sin(a) * r, y + (1 - Math.cos(a)) * .09, Math.cos(a) * d - .07]; });
      body.add(mesh(tube(arc(.52, .46, 1.5), Array(13).fill([.2, .2]), 7, .02, V(0, 1, 0)), sleeve), mesh(tube(arc(.62, .56, 1.58), Array(13).fill([.15, .15]), 9, .055, V(0, 1, 0)), 0xb3a08a, { vary:.3 }));
      const ck = m => { const a = Math.floor(m.x * 6 + 20) & 1, b = Math.floor(m.y * 7) & 1; return a && b ? 0x5c7496 : a || b ? 0xa9b7c8 : 0xe2e4e6; };
      body.add(mesh(tube(Array.from({ length:14 }, (_, i) => { const a = i / 13 * Math.PI * 2; return [Math.sin(a) * .36, 1.68 - Math.cos(a) * .1, .04 + Math.cos(a) * .36]; }), Array(14).fill([.17, .2]), 8, .02, V(0, 1, 0)), ck));
      body.add(mesh(tube([[-.12, 1.55, .5], [-.2, 1.15, .62], [-.2, .62, .6]], [[.16, .06], [.18, .06], [.18, .05]], 6, .012), ck), mesh(tube([[.1, 1.55, .5], [.17, 1.2, .62], [.18, .85, .6]], [[.15, .06], [.17, .06], [.17, .05]], 6, .012), ck));
    }
    body.add(mesh(loft([[1.6, .22 * w, .22], [2.0, .2 * w, .21]], 9, .006), skin));
    const head = group(0, M ? 1.88 : 1.86, .02); body.add(head); J.head = head;
    head.add(mesh(loft(o.face, 12, .01), m => m.z > .25 && m.y < .68 && m.y > .38 && Math.abs(m.x) > .2 ? rosy : skin, { vary:.04 }));
    head.add(mesh(tube([[0, .88, ez], [0, .72, ez + (M ? .09 : .06)], [0, .58, o.nose], [0, .51, ez + (M ? .07 : .045)]], M ? [[.05, .05], [.075, .07], [.12, .09], [.08, .04]] : [[.03, .03], [.045, .045], [.07, .055], [.045, .03]], 7, .004), rosy, { vary:.05 }));
    for (const s of [-1, 1]) { const K = s < 0 ? 'R' : 'L';
      head.add(mesh(blob(s * o.ear, .7, -.03, .07, .15, .11, 1, .05), rosy));
      head.add(mesh(blob(s * ex, .8, ez, .1, .078, .06, 1, 0), 0xf6f3ee, { vary:.02 }), mesh(blob(s * (ex - .008), .8, ez + .044, .052, .054, .026, 1, 0), o.iris, { vary:.05 }), mesh(blob(s * (ex - .008), .8, ez + .066, .026, .027, .014, 0, 0), C.black, G));
      head.add(mesh(tube(flip([[ex - .12, .83, ez + .03], [ex, .888, ez + .055], [ex + .13, .825, ez + .005]], s), M ? [.02, .03, .018] : [.013, .02, .015], 5, 0), M ? skin : 0x4a3830), mesh(tube(flip([[ex - .1, .735, ez + .03], [ex, .713, ez + .05], [ex + .12, .745, ez]], s), [.012, .02, .012], 5, 0), rosy));
      const br = group(s * ex, .985, ez + .035, mesh(tube(flip(M ? [[-.12, .02, .03], [.01, .05, .02], [.15, -.03, -.05]] : [[-.1, .035, .02], [.02, .05, .015], [.13, -.01, -.045]], s), M ? [.034, .042, .018] : [.016, .02, .01], 5, .003), o.brow)); head.add(br); J['brow' + K] = br;
    }
    const mw = o.mw, md = o.md, mouth = group(0, .33, M ? .56 : .475), arc = (k, y) => Array.from({ length:7 }, (_, i) => { const u = i / 6 * 2 - 1; return [u * mw * k, y(u)]; }), curve = p => slab(p, 0, .03);
    mouth.add(mesh(curve([...arc(1, u => .075 * u * u + .01), ...arc(1, u => .075 * u * u - md * (1 - u * u)).reverse()]), o.lip, { vary:.03 }));
    const teeth = mesh(curve([...arc(.88, u => .07 * u * u + .002), ...arc(.88, u => .07 * u * u - .055 * (1 - u * u * .6)).reverse()]), 0xfaf7ee, { vary:.02 }); teeth.position.z = .02; mouth.add(teeth); head.add(mouth); J.mouth = mouth;
    if (M) {
      // goatee: moustache, two sides and a full chin
      const bd = 0x241f1e, B = { vary:.2 };
      head.add(mesh(tube([[-.27, .36, .47], [-.17, .455, .545], [0, .475, .585], [.17, .455, .545], [.27, .36, .47]], [[.05, .04], [.055, .045], [.045, .04], [.055, .045], [.05, .04]], 6, .008), bd, B));
      for (const s of [-1, 1]) head.add(mesh(tube(flip([[.265, .38, .475], [.285, .24, .455], [.2, .08, .44]], s), [[.05, .045], [.065, .055], [.08, .07]], 6, .01), bd, B));
      head.add(mesh(loft([[-.11, .12, .1, 0, .42], [-.03, .24, .17, 0, .39], [.1, .27, .18, 0, .38], [.19, .2, .13, 0, .42]], 9, .014), bd, B));
      // rectangular dark-rimmed glasses
      const z = ez + .115, F = 0x17171b, rim = [[-.15, .075], [.15, .085], [.165, .02], [.13, -.09], [-.11, -.09], [-.15, -.03]];
      const specs = new THREE.Group(); for (const s of [-1, 1]) { const P = rim.map(([x, y]) => [s * (ex + .012 + x), .8 + y, z - Math.max(0, x) * .25]); P.push(P[0], P[1]); specs.add(mesh(tube(P, P.map((_, i) => i < 2 || i > 5 ? .021 : .012), 5, 0), F, G), mesh(tube(flip([[ex + .16, .86, z - .04], [o.ear + .01, .84, .25], [o.ear + .02, .82, -.02]], s), [.018, .018, .014], 5, 0), F, G)); }
      specs.add(mesh(tube([[-.075, .83, z], [0, .85, z + .02], [.075, .83, z]], [.014, .014, .014], 5, 0), F, G)); head.add(specs); J.specs = specs;
      // thick dark hair, swept over to one side
      head.add(mesh(loft([[.62, .56, .34, 0, -.24], [.8, .61, .46, 0, -.14], [1.05, .615, .5, 0, -.1], [1.3, .55, .5, 0, -.05], [1.5, .38, .37, 0, -.04], [1.58, .14, .16, 0, -.04]], 13, .022), hair, { vary:.22 }));
      for (const s of [-1, 1]) head.add(mesh(tube(flip([[.52, 1.16, .26], [.585, .95, .17], [.58, .72, .1]], s), [[.08, .12], [.06, .1], .02], 6, .012), hair, { vary:.2 }));
      [[-.36, .0], [-.22, .07], [-.07, .1], [.09, .1], [.24, .06], [.37, 0]].forEach(([x, h]) => head.add(mesh(tube([[x + .1, 1.4 + h, .26 - Math.abs(x) * .1], [x + .02, 1.33 + h * .8, .47 - Math.abs(x) * .3], [x - .09, 1.13 + h * .5, .53 - Math.abs(x) * .36]], [[.12, .08], [.12, .075], .028], 6, .016), hair, { vary:.25 })));
    } else {
      // brown bob with a side-swept fringe
      const hv = { vary:.2 };
      head.add(mesh(loft([[.1, .42, .22, 0, -.2], [.3, .53, .33, 0, -.16], [.75, .54, .4, 0, -.12], [1.05, .53, .44, 0, -.08], [1.3, .44, .42, 0, -.05], [1.45, .22, .24, 0, -.04]], 12, .016), hair, hv));
      for (const s of [-1, 1]) for (const [a, z0] of [[0, .27], [.03, .1]]) head.add(mesh(tube(flip([[.4 + a, 1.2, z0], [.485 + a, .85, z0 + .02], [.5 + a, .5, z0], [.41 + a, .16, z0 + .04]], s), [[.06, .1], [.06, .11], [.06, .11], .025], 6, .012), hair, hv));
      [[.26, .36], [.12, .42], [-.04, .43], [-.2, .39], [-.33, .3]].forEach(([x, z]) => head.add(mesh(tube([[x + .14, 1.3, z - .06], [x, 1.14, z + .05], [x - .1, .96, z + .05 - Math.max(0, -x) * .15]], [[.09, .05], [.09, .045], .02], 6, .01), hair, hv)));
      head.add(mesh(blob(.068, .585, ez + .075, .013, .013, .013, 0, 0), 0xf2f5fa, G)); // nose stud
      // knitted bobble hat, grey with a pink fleck
      const hat = group(0, 1.03, -.04); hat.rotation.x = -.12; head.add(hat); J.hat = hat; const n = 26, ring = (y, r, k = .03) => Array.from({ length:n }, (_, i) => { const a = i / n * Math.PI * 2, q = r + (i % 2 ? k : 0); return V(Math.sin(a) * q, y, Math.cos(a) * q * .97); });
      const band = (R, c) => hat.add(mesh(skinRings(R), c, { vary:.2 })); let q = 0; const knit = () => [0x7f8793, 0xaab1bb, 0x656d7a, 0x949cab][q++ * 7 % 4];
      band([ring(-.02, .595), ring(.13, .61)], knit); band([ring(.13, .585), ring(.17, .585)], 0xc98aa6); band([ring(.17, .605), ring(.3, .59)], knit); band([ring(.3, .575), ring(.45, .52), ring(.58, .4), ring(.67, .22), ring(.7, .05)], knit);
      const bob = group(0, .8, -.02); for (let i = 0; i < 3; i++) bob.add(mesh(blob(0, 0, 0, .19, .18, .19, 1, .07), [0x5d6573, 0x9aa2af, 0xc7ccd4][i], { vary:.3 })); hat.add(bob); J.bobble = bob;
    }
    for (const s of [-1, 1]) { const k = s < 0 ? 'R' : 'L', a = o.arm, up = group(s * o.sh, 1.4, 0), low = group(0, -.78, 0), hand = group(0, -.76, 0), hs = M ? 1.1 : .88; hand.scale.setScalar(hs);
      up.add(mesh(blob(0, 0, 0, .285 * a, .285 * a, .285 * a, 1, .015), sleeve, { vary:.1 }), mesh(tube([[0, -.02, 0], [0, -.3, 0], [0, -.78, 0]], [.27 * a, .27 * a, .215 * a], 8, .012), sleeve, { vary:.12 }), low);
      low.add(mesh(blob(0, 0, 0, .215 * a, .215 * a, .215 * a, 1, .01), sleeve), mesh(tube([[0, 0, 0], [0, -.66, 0]], [.215 * a, .19 * a], 8, .01), sleeve, { vary:.12 }), mesh(loft([[-.7, .175 * a], [-.6, .2 * a]], 9, .004), o.cuff), hand);
      hand.add(mesh(blob(0, -.09, 0, .14, .16, .13, 1, .04), skin)); for (let i = 0; i < 4; i++) hand.add(mesh(tube([[-s * .1, -.02 - i * .062, .06], [-s * .07, -.02 - i * .062, .15], [s * .05, -.02 - i * .062, .15]], [.035, .036, .03], 5, 0), skin)); hand.add(mesh(tube([[s * .04, .02, .08], [-s * .02, .08, .16], [-s * .1, .06, .17]], [.045, .042, .03], 5, 0), skin));
      body.add(up); J['arm' + k] = up; J['fore' + k] = low; J['hand' + k] = hand; }
    g.scale.setScalar(o.size); g.userData.joints = J; g.userData.rig = { a:.78, b:.9, v0:V(0, -1, 0), v1:V(0, -1, 0) }; g.userData.name = o.name; return g;
  }
  return { person };
})();
