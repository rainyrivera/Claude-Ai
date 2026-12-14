// Personaje "Rai" — presentador 3D de "Así funciona con Rai"
// makeRai(THREE, { traje: 'ingeniero' | 'cientifico' }) -> THREE.Group (≈ 3,2 unidades de alto, pies en y=0)
// Controles en g.userData: setPose({ brazoD, brazoI, cabeza }), setCara('feliz'|'sorpresa'|'explica'), parpadeo(t)
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export function makeRai(THREE, { traje = 'ingeniero' } = {}) {
  const lp = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, ...o });
  const M = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
  const sph = (r, m, s = 32) => M(new THREE.SphereGeometry(r, s, s), m);
  const cap = (r, l, m) => M(new THREE.CapsuleGeometry(r, l, 8, 20), m);
  const rb = (x, y, z, r, m) => M(new RoundedBoxGeometry(x, y, z, 4, r), m);
  const SKIN = lp(0xe9b48f, { roughness: .6 }), SHIRT = lp(0x2f7be0), PANTS = lp(0x1f2f5c), BOOT = lp(0x6b4026), HAIR = lp(0x3a2416, { roughness: .8 });
  const g = new THREE.Group();
  // ---- piernas y botas
  for (const s of [-1, 1]) { const leg = cap(.17, .42, PANTS); leg.position.set(s * .2, .5, 0); g.add(leg); const b = rb(.32, .2, .46, .08, BOOT); b.position.set(s * .2, .1, .06); g.add(b); }
  // ---- torso
  const torso = cap(.4, .42, SHIRT); torso.position.y = 1.08; torso.scale.set(1, 1, .82); g.add(torso);
  const belt = M(new THREE.CylinderGeometry(.405, .405, .1, 28), lp(0x2a2018)); belt.position.y = .82; belt.scale.z = .82; g.add(belt);
  // ---- brazos (pivote en el hombro)
  const arms = [-1, 1].map(s => { const pv = new THREE.Group(); pv.position.set(s * .44, 1.38, 0); const a = cap(.12, .42, SHIRT); a.position.y = -.3; pv.add(a); const h = sph(.13, SKIN); h.position.y = -.6; pv.add(h); pv.rotation.z = s * .22; g.add(pv); return pv; });
  // ---- cabeza grande (estilo chibi)
  const head = new THREE.Group(); head.position.y = 2.05; g.add(head);
  const skull = sph(.6, SKIN, 48); skull.scale.set(1, .96, .92); head.add(skull);
  for (const s of [-1, 1]) { const e = sph(.11, SKIN); e.position.set(s * .58, -.02, 0); e.scale.set(.6, 1, 1); head.add(e); }
  const eyes = [-1, 1].map(s => { const ew = sph(.15, lp(0xffffff, { roughness: .25 })); ew.position.set(s * .2, .04, .5); ew.scale.set(.9, 1.1, .5); head.add(ew); const pu = sph(.1, lp(0x1a1410, { roughness: .2 })); pu.position.set(s * .2, .02, .57); pu.scale.set(.9, 1.1, .5); head.add(pu); const hl = sph(.035, new THREE.MeshBasicMaterial({ color: 0xffffff })); hl.position.set(s * .2 + .04, .07, .62); head.add(hl); const lid = sph(.16, SKIN); lid.position.copy(ew.position); lid.scale.set(.95, .02, .55); lid.position.y += .16; head.add(lid); return { ew, pu, hl, lid }; });
  for (const s of [-1, 1]) { const br = cap(.025, .12, HAIR); br.rotation.z = Math.PI / 2 + s * .12; br.position.set(s * .2, .24, .53); head.add(br); const bl = sph(.07, lp(0xff8a8a, { transparent: true, opacity: .55 })); bl.position.set(s * .33, -.14, .5); bl.scale.set(1, .6, .3); head.add(bl); }
  const nose = sph(.06, lp(0xdc9f7c)); nose.position.set(0, -.07, .57); head.add(nose);
  const mouth = new THREE.Group(); mouth.position.set(0, -.23, .51); head.add(mouth);
  const smile = M(new THREE.TorusGeometry(.1, .025, 8, 20, Math.PI), lp(0x6b2a22)); smile.rotation.z = Math.PI; mouth.add(smile);
  const open = sph(.08, lp(0x6b2a22)); open.scale.set(1, .8, .4); open.visible = false; mouth.add(open);
  // pelo (asoma por los lados / atrás)
  for (const s of [-1, 1]) { const h = sph(.2, HAIR); h.position.set(s * .44, .22, -.12); h.scale.set(.6, 1, 1); head.add(h); }
  const back = sph(.56, HAIR); back.position.set(0, .12, -.14); back.scale.set(1, .85, .85); head.add(back);
  // ---- traje
  if (traje === 'ingeniero') {
    const HV = lp(0xffd21f, { roughness: .45 }), RF = lp(0xdfe6ee, { metalness: .6, roughness: .25, emissive: 0x666666, emissiveIntensity: .15 });
    for (const s of [-1, 1]) { const v = M(new THREE.CylinderGeometry(.41, .41, .66, 28, 1, true, s > 0 ? .25 : Math.PI + .25, Math.PI - .5), HV); v.material.side = THREE.DoubleSide; v.position.y = 1.12; v.scale.z = .84; g.add(v); }
    const vb = M(new THREE.CylinderGeometry(.412, .412, .66, 28, 1, true, Math.PI * .75, Math.PI * .5), HV); vb.material.side = THREE.DoubleSide; vb.position.y = 1.12; vb.scale.z = .84; g.add(vb);
    for (const y of [.95, 1.18]) { const st = M(new THREE.CylinderGeometry(.418, .418, .06, 28, 1, true), RF); st.position.y = y; st.scale.z = .84; g.add(st); }
    const pk = rb(.16, .12, .04, .02, lp(0xffd21f)); pk.position.set(.2, 1.3, .34); g.add(pk); const pen = M(new THREE.CylinderGeometry(.015, .015, .14, 8), lp(0x2a2d36)); pen.position.set(.24, 1.38, .35); g.add(pen);
    const hat = new THREE.Group(); hat.position.set(0, .3, -.02); head.add(hat);
    const dome = M(new THREE.SphereGeometry(.62, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), lp(0xffc21a, { roughness: .3 })); dome.scale.set(1, .85, 1.02); hat.add(dome);
    const brim = M(new THREE.CylinderGeometry(.72, .72, .05, 40), lp(0xffc21a, { roughness: .3 })); brim.scale.z = 1.08; brim.position.z = .06; hat.add(brim);
    const ridge = rb(.12, .1, .9, .04, lp(0xffc21a, { roughness: .3 })); ridge.position.set(0, .5, 0); ridge.rotation.x = .05; hat.add(ridge);
    const badge = M(new THREE.CircleGeometry(.11, 24), lp(0x2f7be0)); badge.position.set(0, .3, .58); badge.rotation.x = -.35; hat.add(badge);
    // plano enrollado en la mano izquierda
    const roll = M(new THREE.CylinderGeometry(.08, .08, .7, 18), lp(0x9fd3ff)); roll.rotation.x = Math.PI / 2; roll.position.set(0, -.64, .2); arms[0].add(roll);
  } else if (traje === 'mecanico') {
    // mono naranja de técnico, gorra gris al revés, cinturón de herramientas y llave gigante
    const OR = lp(0xff7a1a, { roughness: .5 }), GRAY = lp(0x4a4f59, { roughness: .6 });
    torso.material = OR; arms.forEach(a => a.children[0].material = OR);
    g.children.filter(o => o.material === PANTS).forEach(o => o.material = OR);
    const zip = rb(.05, .62, .03, .01, lp(0x9aa0aa, { metalness: .7 })); zip.position.set(0, 1.12, .34); g.add(zip);
    for (const y of [.97, 1.2]) { const st = M(new THREE.CylinderGeometry(.418, .418, .05, 28, 1, true), lp(0xdfe6ee, { metalness: .6, roughness: .25 })); st.position.y = y; st.scale.z = .84; g.add(st); }
    belt.material = lp(0x6b4026); belt.scale.set(1.06, 1.6, .9);
    for (const [x, c] of [[-.3, 0xffd21f], [.3, 0x2a2d36]]) { const p = rb(.16, .2, .12, .03, lp(0x6b4026)); p.position.set(x, .74, .26); g.add(p); const tl = M(new THREE.CylinderGeometry(.025, .025, .18, 8), lp(c)); tl.position.set(x, .88, .28); g.add(tl); }
    const capG = new THREE.Group(); capG.position.set(0, .3, 0); capG.rotation.y = Math.PI; head.add(capG);
    const crown = M(new THREE.SphereGeometry(.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), GRAY); crown.scale.set(1.02, .7, 1.02); capG.add(crown);
    const visor = M(new THREE.CylinderGeometry(.4, .4, .05, 32, 1, false, -Math.PI / 2, Math.PI), GRAY); visor.position.set(0, .02, .5); visor.scale.set(1, 1, .8); capG.add(visor);
    const tab = rb(.24, .1, .04, .02, lp(0xff7a1a)); tab.position.set(0, .2, -.56); capG.add(tab);
    const wr = new THREE.Group(); wr.position.set(0, -.62, .12); wr.rotation.z = .5; arms[0].add(wr);
    const STEEL = lp(0xaab2bd, { metalness: .8, roughness: .25 });
    const shaft = rb(.12, 1.0, .06, .03, STEEL); shaft.position.y = .25; wr.add(shaft);
    const jaw = M(new THREE.TorusGeometry(.17, .07, 10, 24, Math.PI * 1.45), STEEL); jaw.position.y = .86; jaw.rotation.z = -Math.PI * .22; wr.add(jaw);
    const ring = M(new THREE.TorusGeometry(.11, .05, 10, 24), STEEL); ring.position.y = -.33; wr.add(ring);
  } else if (traje === 'inventor') {
    // pelo blanco alborotado, gafas-lupa enormes, delantal de cuero y guantes amarillos
    const W = lp(0xf2f2f2, { roughness: .9 });
    back.material = W; head.children.filter(o => o.material === HAIR && o !== back).forEach(o => o.material = W);
    for (let i = 0; i < 9; i++) { const a = -1.3 + i * .32; const sp = M(new THREE.ConeGeometry(.12, .42, 10), W); sp.position.set(Math.sin(a) * .5, .38 + Math.cos(a) * .18, -.15 + Math.cos(a * 2) * .1); sp.rotation.z = -a * .9; sp.rotation.x = -.3; head.add(sp); }
    const gog = new THREE.Group(); gog.position.set(0, .05, .52); head.add(gog);
    const BRASS = lp(0xc8902e, { metalness: .8, roughness: .3 });
    for (const sx of [-1, 1]) { const rim = M(new THREE.CylinderGeometry(.2, .2, .14, 28, 1, true), BRASS); rim.material.side = THREE.DoubleSide; rim.rotation.x = Math.PI / 2; rim.position.x = sx * .22; gog.add(rim); const lens = M(new THREE.CircleGeometry(.19, 28), lp(0xbfe8ff, { transparent: true, opacity: .35, roughness: .02, metalness: .2 })); lens.position.set(sx * .22, 0, .07); gog.add(lens); const ex = M(new THREE.TorusGeometry(.2, .03, 8, 28), BRASS); ex.position.set(sx * .22, 0, .07); gog.add(ex); }
    eyes.forEach(e => { e.ew.scale.multiplyScalar(1.25); e.pu.scale.multiplyScalar(1.25); });
    const band = M(new THREE.TorusGeometry(.6, .035, 8, 48), lp(0x3a2416)); band.rotation.x = Math.PI / 2; band.position.set(0, .05, -.02); band.scale.set(1, 1, .92); head.add(band);
    const SHIRTW = lp(0xffffff); torso.material = SHIRTW; arms.forEach(a => a.children[0].material = SHIRTW);
    const bow = new THREE.Group(); bow.position.set(0, 1.47, .33); g.add(bow); for (const sx of [-1, 1]) { const w = M(new THREE.ConeGeometry(.08, .16, 4), lp(0xe0302a)); w.rotation.z = sx * Math.PI / 2; w.position.x = sx * .08; bow.add(w); }
    const LEATHER = lp(0x8a5a32, { roughness: .7 });
    const apron = M(new THREE.CylinderGeometry(.43, .48, .95, 28, 1, true, -.9, 1.8), LEATHER); apron.material.side = THREE.DoubleSide; apron.position.y = .95; apron.scale.z = .88; g.add(apron);
    const pocket = rb(.3, .16, .03, .02, lp(0x6b4026)); pocket.position.set(0, .95, .43); g.add(pocket);
    for (const [x, c] of [[-.08, 0xff2d3d], [.04, 0x2f7be0], [.12, 0x35d39a]]) { const t = M(new THREE.CylinderGeometry(.018, .018, .2, 8), lp(c)); t.position.set(x, 1.05, .44); g.add(t); }
    const GLOVE = lp(0xffd21f, { roughness: .5 }); arms.forEach(a => { const h = a.children[1]; h.material = GLOVE; h.scale.setScalar(1.25); const cf = M(new THREE.CylinderGeometry(.15, .13, .14, 16), GLOVE); cf.position.y = -.48; a.add(cf); });
    const bulb = new THREE.Group(); bulb.position.set(0, -.86, .05); arms[0].add(bulb);
    const glass = sph(.17, lp(0xfff3a0, { emissive: 0xffd21f, emissiveIntensity: 1.1, transparent: true, opacity: .9 })); glass.position.y = -.1; bulb.add(glass); const base = M(new THREE.CylinderGeometry(.08, .07, .12, 14), lp(0x9aa0aa, { metalness: .7 })); base.position.y = .1; bulb.add(base);
  } else if (traje === 'detective') {
    // gabardina beige, sombrero, lupa gigante
    const TAN = lp(0xc9a46a, { roughness: .65 }), BROWN = lp(0x5a3a22, { roughness: .6 });
    arms.forEach(a => a.children[0].material = TAN);
    const coat = M(new THREE.CylinderGeometry(.44, .56, 1.15, 32, 1, true, .28, Math.PI * 2 - .56), TAN); coat.material.side = THREE.DoubleSide; coat.position.y = .92; coat.scale.z = .86; g.add(coat);
    const cbelt = M(new THREE.CylinderGeometry(.46, .47, .09, 32, 1, true, .28, Math.PI * 2 - .56), BROWN); cbelt.material.side = THREE.DoubleSide; cbelt.position.y = .95; cbelt.scale.z = .86; g.add(cbelt);
    for (const sx of [-1, 1]) { const lap = rb(.2, .4, .05, .02, TAN); lap.position.set(sx * .17, 1.32, .36); lap.rotation.z = sx * -.38; lap.rotation.x = -.15; g.add(lap); for (let k = 0; k < 2; k++) { const b = sph(.035, BROWN); b.position.set(sx * .2, 1.12 - k * .2, .42); g.add(b); } }
    const collar = M(new THREE.TorusGeometry(.3, .07, 10, 28, Math.PI * 1.3), TAN); collar.rotation.set(Math.PI / 2, 0, Math.PI * .85); collar.position.set(0, 1.5, 0); g.add(collar);
    const tie = M(new THREE.ConeGeometry(.07, .3, 4), lp(0xe0302a)); tie.rotation.z = Math.PI; tie.position.set(0, 1.3, .36); g.add(tie);
    const hat = new THREE.Group(); hat.position.set(0, .34, 0); head.add(hat);
    const crown = M(new THREE.CylinderGeometry(.42, .48, .42, 32), BROWN); crown.position.y = .2; hat.add(crown);
    const dent = M(new THREE.CylinderGeometry(.3, .38, .08, 32), lp(0x4a2e1a)); dent.position.y = .41; hat.add(dent);
    const brim2 = M(new THREE.CylinderGeometry(.8, .8, .05, 40), BROWN); brim2.scale.z = 1.05; hat.add(brim2);
    const ribbon = M(new THREE.CylinderGeometry(.45, .49, .1, 32), lp(0x1a1c22)); ribbon.position.y = .06; hat.add(ribbon);
    const lup = new THREE.Group(); lup.position.set(0, -.68, .2); lup.rotation.set(.3, 0, .35); arms[0].add(lup);
    const handle = M(new THREE.CylinderGeometry(.05, .06, .5, 12), BROWN); handle.position.y = -.1; lup.add(handle);
    const rimL = M(new THREE.TorusGeometry(.32, .05, 12, 36), lp(0xc8902e, { metalness: .8, roughness: .3 })); rimL.position.y = .42; lup.add(rimL);
    const lensL = M(new THREE.CircleGeometry(.3, 36), lp(0xcfeeff, { transparent: true, opacity: .35, roughness: .02, side: THREE.DoubleSide })); lensL.position.y = .42; lup.add(lensL);
  } else {
    const COAT = lp(0xf6f7fa, { roughness: .6 });
    const coat = M(new THREE.CylinderGeometry(.44, .52, 1.0, 32, 1, true, .32, Math.PI * 2 - .64), COAT); coat.material.side = THREE.DoubleSide; coat.position.y = .98; coat.scale.z = .86; g.add(coat);
    for (const s of [-1, 1]) { const lap = rb(.16, .42, .04, .02, COAT); lap.position.set(s * .17, 1.3, .36); lap.rotation.z = s * -.35; lap.rotation.x = -.15; g.add(lap); const pk = rb(.18, .14, .03, .02, COAT); pk.position.set(s * .26, .8, .45); g.add(pk); }
    const pen = M(new THREE.CylinderGeometry(.015, .015, .14, 8), lp(0x2f7be0)); pen.position.set(.27, .9, .47); g.add(pen);
    arms.forEach(a => { a.children[0].material = COAT; const cuff = M(new THREE.CylinderGeometry(.135, .135, .06, 16), lp(0x2f7be0)); cuff.position.y = -.5; a.add(cuff); });
    // lentes de seguridad sobre la frente
    const band = M(new THREE.TorusGeometry(.52, .035, 10, 48), lp(0x2a2d36)); band.rotation.x = Math.PI / 2 - .25; band.position.set(0, .34, -.02); band.scale.set(1, .95, 1); head.add(band);
    const gog = new THREE.Group(); gog.position.set(0, .4, .43); gog.rotation.x = -.55; head.add(gog);
    const bridge = M(new THREE.BoxGeometry(.38, .05, .05), lp(0x2a2d36)); gog.add(bridge);
    for (const s of [-1, 1]) { const ring = M(new THREE.CylinderGeometry(.13, .13, .08, 24, 1, true), lp(0x2a2d36, { side: THREE.DoubleSide })); ring.rotation.x = Math.PI / 2; ring.position.x = s * .17; gog.add(ring); const lens = M(new THREE.CircleGeometry(.125, 24), lp(0x9fe0ff, { transparent: true, opacity: .6, metalness: .3, roughness: .05 })); lens.position.set(s * .17, 0, .041); gog.add(lens); }
    const tuft = sph(.25, HAIR); tuft.position.set(.05, .52, -.05); tuft.scale.set(1.6, .5, 1.2); head.add(tuft);
    // matraz en la mano izquierda
    const fl = new THREE.Group(); fl.position.set(0, -.78, .1); arms[0].add(fl);
    const glass = M(new THREE.ConeGeometry(.2, .3, 20, 1, true), lp(0xe8f6ff, { transparent: true, opacity: .55, side: THREE.DoubleSide, roughness: .05 })); fl.add(glass); const liq = M(new THREE.CylinderGeometry(.1, .18, .14, 20), lp(0x35d39a, { emissive: 0x1a8a5a, emissiveIntensity: .4, transparent: true, opacity: .9 })); liq.position.y = -.07; fl.add(liq); const neck = M(new THREE.CylinderGeometry(.05, .05, .14, 12, 1, true), glass.material); neck.position.y = .22; fl.add(neck); fl.rotation.z = -.2;
  }
  // ---- controles
  g.userData.arms = arms; g.userData.head = head;
  g.userData.setPose = ({ brazoD = .22, brazoI = -.22, cabeza = 0 } = {}) => { arms[1].rotation.z = brazoD; arms[0].rotation.z = brazoI; head.rotation.z = cabeza; };
  g.userData.setCara = (c) => { open.visible = c === 'sorpresa' || c === 'explica'; smile.visible = !open.visible; open.scale.set(c === 'sorpresa' ? .8 : 1.1, c === 'sorpresa' ? 1.1 : .6, .4); eyes.forEach(e => { const k = c === 'sorpresa' ? 1.2 : 1; e.ew.scale.set(.9 * k, 1.1 * k, .5); }); };
  g.userData.parpadeo = (t) => { const b = (t % 3.7) < .12 ? 1 : 0; eyes.forEach(e => { e.lid.scale.y = b ? .9 : .02; e.lid.position.y = e.ew.position.y + (b ? 0 : .16); e.pu.visible = e.hl.visible = !b; }); };
  return g;
}
