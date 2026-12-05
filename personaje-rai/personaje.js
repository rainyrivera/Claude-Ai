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
