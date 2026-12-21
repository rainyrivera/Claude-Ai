// ================= RAI TÉCNICO · NEVERA DE BARRO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · sirve para frutas y verduras, no para carne ni lácteos';
const KEYS = ['nevera', 'luz', 'barro', 'ollas', 'arena', 'mojas', 'evapora', 'calor', 'paño', 'sombra', 'aire', 'seca', 'agua', 'días', 'frutas', 'verduras', 'carne'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero se va'), e1: Q('Entonces haces una'), dos: Q('Buscas dos ollas'), p2: Q('Pero si metes'), e2: Q('Entonces echas arena'), centro: Q('en el centro'), p3: Q('Pero así'), e3: Q('Entonces llenas el'), moja: Q('y la mojas'), evap: Q('El agua se evapora'), p4: Q('Pero el sol'), e4: Q('Entonces la tapas'), sombra: Q('y la pones a'), p5: Q('Pero al otro'), e5: Q('Entonces le echas'), sirve: Q('Sirve para frutas'), carne: Q('no para carne'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DAYBG = scene.background;
const CUT0 = Math.PI * .35, CUTL = Math.PI * 1.3;
function lathe(pts, col, closed) { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 40, CUT0, CUTL); return M(g, lp(col, { side: THREE.DoubleSide, roughness: .95 })); }
// ---------- patio ----------
{ const g = box(30, .2, 30, lp(0xd8cdb8)); g.position.y = -.1; add(g); const w = box(30, 7, .3, lp(0xf3e6cf)); w.position.set(0, 3.5, -3.2); add(w); }
// nevera
const FR = add(new THREE.Group()); FR.position.set(-4.2, 0, -1.6); { const b = box(1.4, 2.6, 1.2, lp(0xf2f4f7)); b.position.y = 1.3; FR.add(b); const inn_ = box(1.2, 2.3, .2, lp(0x2b2f36)); inn_.position.set(0, 1.35, .52); FR.add(inn_); [.7, 1.4].forEach(y => { const sh = box(1.15, .04, .5, lp(0xcfe8f0)); sh.position.set(0, y, .55); FR.add(sh); }); }
const FLIGHT = new THREE.PointLight(0xdff4ff, 4, 3); FLIGHT.position.set(-4.2, 2.1, -.6); add(FLIGHT);
const VEGF = new THREE.Group(); FR.add(VEGF); const VEGM = [];
function veg(g, x, y, z, kind) { let m; if (kind === 0) m = sph(.13, lp(0xe23b2e)); else if (kind === 1) { m = M(new THREE.ConeGeometry(.06, .34, 8), lp(0xf08a24)); m.rotation.z = Math.PI / 2; } else m = sph(.15, lp(0x4fae4a)); m.position.set(x, y, z); m.userData.c = m.material.color.clone(); g.add(m); VEGM.push(m); return m; }
[[-.35, .85, .55, 0], [0, .85, .6, 1], [.35, .87, .55, 2], [-.2, 1.55, .55, 2], [.25, 1.53, .55, 0]].forEach(a => veg(VEGF, ...a));
const HEATF = parts(16, new THREE.MeshBasicMaterial({ color: 0xff5a1f }), .05);
// ---------- ollas ----------
const OUT = add(lathe([[0, 0], [.7, 0], [.85, .3], [.9, .8], [.86, 1.15], [.93, 1.25]], 0xc0653a)); OUT.position.set(0, .3, 0);
const BASE = add(box(2.2, .3, 2.2, lp(0x9a8f80))); BASE.position.set(0, .15, 0);
const INN = add(new THREE.Group()); INN.add(lathe([[0, 0], [.42, 0], [.52, .3], [.56, .7], [.53, .95], [.59, 1.02]], 0xd07a4a));
const SANDB = add(lathe([[0, .02], [.72, .02], [.82, .26], [0, .26]], 0xd9b77a)); SANDB.position.set(0, .3, 0);
const SANDM = SANDB.material; const SANDR = add(lathe([[.5, .27], [.83, .27], [.89, .8], [.85, 1.18], [.57, 1.18], [.56, .7], [.5, .27]], 0xd9b77a)); SANDR.material = SANDM; SANDR.position.set(0, .3, 0);
const VEGP = new THREE.Group(); INN.add(VEGP); [[-.2, .2, .05, 0], [.15, .2, -.1, 2], [0, .38, .1, 1], [.2, .4, .15, 0], [-.18, .45, -.12, 2]].forEach(a => veg(VEGP, ...a));
const LID = new THREE.Group(); INN.add(LID); { const d = cyl(.62, .62, .05, lp(0xc0653a), 30); LID.add(d); const k = sph(.07, lp(0xa0522d)); k.position.y = .06; LID.add(k); } LID.position.y = 1.05;
const LIDM = LID.children[0].material;
const CLOTH = add(M(new THREE.CylinderGeometry(.99, 1.04, .16, 30, 1, true), lp(0x6c93b8, { side: THREE.DoubleSide, roughness: 1 }), false)); const CLOTHT = add(cyl(1.0, 1.0, .04, lp(0x6c93b8, { roughness: 1 }), 30));
const STEAK = add(new THREE.Group()); { const s = M(new THREE.CylinderGeometry(.35, .35, .1, 14), lp(0xb8323a)); s.scale.z = .7; STEAK.add(s); } STEAK.position.set(1.05, .36, 1.0);
const XM = add(new THREE.Group()); { [1, -1].forEach(sg => { const b = box(1, .12, .12, lp(0xff2a3d, { emissive: 0xff2a3d, emissiveIntensity: .4 })); b.rotation.z = sg * Math.PI / 4; XM.add(b); }); }
// árbol de sombra
const TREE = add(new THREE.Group()); { const tr = cyl(.18, .24, 3, lp(0x7a5230), 8); tr.position.y = 1.5; TREE.add(tr); [[0, 3.4, 0, 1.4], [.8, 3, .3, 1], [-.8, 3.1, -.2, 1.1]].forEach(([x, y, z, r]) => { const c = sph(r, lp(0x3f9b4b, { flatShading: true })); c.position.set(x, y, z); TREE.add(c); }); } TREE.position.set(-1.4, 0, -2.2);
const SUN = add(sph(1, new THREE.MeshBasicMaterial({ color: 0xffd23a }))); SUN.position.set(4, 9, -10);
const RAYS = parts(20, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.05, .5, .05));
const DROPS = parts(30, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .045);
const STEAM = parts(30, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }), .07);
const HEATO = parts(18, new THREE.MeshBasicMaterial({ color: 0xff5a1f }), .055);
const WIND = parts(20, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }), .04, new THREE.BoxGeometry(.5, .025, .025));
const JUG = add(new THREE.Group()); { const j = cyl(.22, .26, .5, lp(0x3a7bd5), 16); JUG.add(j); const sp = cyl(.04, .06, .3, lp(0x3a7bd5), 8); sp.rotation.z = -1; sp.position.set(.25, .15, 0); JUG.add(sp); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const FRV = [[-2.2, 2.2, 3.4], [-2.8, 2, 2.8], [-4.2, 1.3, -1.2], [-4.2, 1.3, -1.2]], CUT = [[1, 3.4, 5.8], [.8, 3.2, 5.1], [0, .9, 0], [0, .9, 0]], CUT2 = [[2.8, 3.8, 5.6], [2.4, 3.6, 4.9], [.3, .9, 0], [.3, .9, 0]], WIDE = [[2.4, 4, 7.4], [2, 3.8, 6.6], [-.6, 1.3, -.6], [-.6, 1.3, -.6]];
SHOTS = [
  [0, K.e1 - .3, ...FRV],
  [K.e1 - .3, K.e2 - .3, ...CUT2],
  [K.e2 - .3, K.e3 - .3, ...CUT],
  [K.e3 - .3, K.p4 - .3, ...CUT],
  [K.p4 - .3, K.sombra - .3, ...CUT2],
  [K.sombra - .3, K.p5 - .3, ...WIDE],
  [K.p5 - .3, K.felic - .3, ...CUT2],
  [K.felic - .3, END, [3, 4.4, 8.4], [3.8, 4.8, 10], [-.6, 1.2, -.6], [-.6, 1.2, -.6]]
];
const DRY = new THREE.Color(0xe4c78c), WET = new THREE.Color(0x8a6a42);
function animWorld(t) {
  const shade = t > K.sombra + .3; sunAt(shade ? -1.4 : 0, 1, shade ? -2 : 0, 12); sunL.intensity = shade ? 1.4 : 2.6;
  // nevera y apagón
  const off = t > K.p1 + .3; FLIGHT.intensity = off ? 0 : 4; const rot = off ? P(t, K.p1 + .8, 2) : 0;
  VEGF.children.forEach(m => m.material.color.copy(m.userData.c).lerp(new THREE.Color(0x5a4630), rot * .75)); VEGF.scale.y = 1 - rot * .25;
  for (let i = 0; i < 16; i++) { const ph = (t * .7 + i / 16) % 1; setP(HEATF, i, -4.2 + Math.sin(i * 2) * .5, .7 + ph * 1.4, -.9, inn(t, K.p1 + .5, K.e1), 1); } HEATF.instanceMatrix.needsUpdate = true;
  // ollas
  const show = P(t, K.dos, .8); OUT.visible = BASE.visible = INN.visible = show > 0; OUT.scale.setScalar(Math.max(.01, eout(show)));
  const stuck = inn(t, K.p2, K.e2); const sandB = P(t, K.e2 + .3, 1); SANDB.visible = sandB > 0; SANDB.scale.y = Math.max(.01, sandB);
  if (t < K.p2) { INN.position.set(1.7, .3, .4); } else if (stuck) { const d = eout(P(t, K.p2, .7)); INN.position.set(lerp(1.7, .12, d), lerp(.3, .32, d) + (1 - d) * Math.sin(d * Math.PI) * 1.5, lerp(.4, .05, d)); INN.rotation.z = d > .9 ? .08 : 0; }
  else { const c = eout(P(t, K.centro - .2, .8)); INN.position.set(lerp(1.6, 0, c), lerp(.3, .56, c) + Math.sin(c * Math.PI) * 1.2, lerp(.4, 0, c)); INN.rotation.z = 0; }
  const fill = P(t, K.e3 + .3, 1.6); SANDR.visible = fill > 0; SANDR.scale.y = Math.max(.01, fill);
  // humedad
  const wet = t < K.moja + .3 ? 0 : inn(t, K.p5 + .4, K.e5 + .6) ? Math.max(0, 1 - P(t, K.p5 + .4, 1.5)) : 1; SANDM.color.copy(DRY).lerp(WET, wet);
  const pour = inn(t, K.moja, K.evap) || inn(t, K.e5 + .2, K.sirve); JUG.visible = pour; JUG.position.set(1.4, 2.3, .4); JUG.rotation.z = 1.1;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.5 + i / 30) % 1; const a = i * .9; setP(DROPS, i, 1.1 - ph * .45 + Math.cos(a) * .05, 2.2 - ph * 1.0, .4 + Math.sin(a) * .1, pour, 1); } DROPS.instanceMatrix.needsUpdate = true;
  const evap = t > K.evap - .2 && wet > .5 && !inn(t, K.p4, K.e4 + .5);
  for (let i = 0; i < 30; i++) { const ph = (t * .45 + i / 30) % 1; const a = CUT0 + (i * .73 % 1) * CUTL; setP(STEAM, i, Math.sin(a) * (.95 + ph * .5), .5 + (i % 6) * .17 + ph * .7, Math.cos(a) * (.95 + ph * .5), evap, .6 + ph); } STEAM.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 18; i++) { const ph = (t * .6 + i / 18) % 1; const a = (i / 18) * Math.PI * 2; setP(HEATO, i, Math.sin(a) * (.25 + ph * .8), .75 + (i % 4) * .15, Math.cos(a) * (.25 + ph * .8), inn(t, K.evap + .5, K.p4) || inn(t, K.e4 + 1, K.p5), 1 - ph * .6); } HEATO.instanceMatrix.needsUpdate = true;
  VEGP.visible = t > K.evap - .5;
  // tapa, sol y paño
  LID.visible = t > K.p4 - .3; const hot = inn(t, K.p4 + .3, K.e4 + .4); LIDM.color.set(hot ? 0xff6a3a : 0xc0653a); LIDM.emissive = LIDM.emissive || new THREE.Color(); LIDM.emissive.set(hot ? 0x661800 : 0x000000);
  for (let i = 0; i < 20; i++) { const ph = (t * 1 + i / 20) % 1; setP(RAYS, i, 1.6 - ph * 1.4 + (i % 5) * .25, 4 - ph * 2.2, -.6 + Math.floor(i / 5) * .3, inn(t, K.p4, K.e4 + .4), 1, .5); } RAYS.instanceMatrix.needsUpdate = true;
  const cl = P(t, K.e4 + .3, .8); CLOTH.visible = CLOTHT.visible = cl > 0; CLOTHT.position.set(0, 1.68 + (1 - eout(cl)) * 1.5, 0); CLOTH.position.set(0, 1.6 + (1 - eout(cl)) * 1.5, 0);
  const tr = P(t, K.sombra, 1); TREE.visible = tr > 0; TREE.scale.setScalar(Math.max(.01, eout(tr)));
  for (let i = 0; i < 20; i++) { const ph = (t * .9 + i / 20) % 1; setP(WIND, i, -3 + ph * 6, .6 + (i % 5) * .35, .8 + Math.floor(i / 5) * .3, inn(t, K.sombra + .8, K.p5), 1); } WIND.instanceMatrix.needsUpdate = true;
  // carne no
  const ck = inn(t, K.carne - .2, K.felic - .3); STEAK.visible = XM.visible = ck; XM.position.set(1.05, .5, 1.05); XM.scale.setScalar(.7 * eout(P(t, K.carne + .2, .3)));
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.p2 + .6, K.p2 + 1.8) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  if (t < K.e1 - .3) { RAI.position.set(-2.4, 0, -.6); RAI.rotation.y = -.4; } else { RAI.position.set(-1.9, 0, .4); RAI.rotation.y = .4; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['COMIDA', 'EN LA NEVERA'], 540, Y, 104); label(t, K.p1, K.e1 - .3, ['SE VA LA LUZ', '= SE DAÑA'], 540, Y, 104);
  label(t, K.e1, K.p2 - .3, ['2 OLLAS DE BARRO', 'SIN PINTAR'], 540, Y, 84); label(t, K.p2, K.e2 - .3, ['¡QUEDAN', 'PEGADAS!'], 540, Y, 110);
  label(t, K.e2, K.p3 - .3, ['ARENA', 'EN EL FONDO'], 540, Y, 108); label(t, K.p3, K.e3 - .3, ['ASÍ NO', 'ENFRÍA'], 540, Y, 120);
  label(t, K.e3, K.evap - .3, ['ARENA EN MEDIO', '+ MÓJALA'], 540, Y, 92); label(t, K.evap, K.p4 - .3, ['EL AGUA SE EVAPORA', 'Y SACA EL CALOR'], 540, Y, 78);
  label(t, K.p4, K.e4 - .3, ['EL SOL', 'CALIENTA LA TAPA'], 540, Y, 96); label(t, K.e4, K.sombra - .3, ['PAÑO', 'MOJADO'], 540, Y, 120); label(t, K.sombra, K.p5 - .3, ['SOMBRA', '+ AIRE'], 540, Y, 120);
  label(t, K.p5, K.e5 - .3, ['AL OTRO DÍA', 'ARENA SECA'], 540, Y, 104); label(t, K.e5, K.sirve - .3, ['AGUA', 'TODOS LOS DÍAS'], 540, Y, 100);
  label(t, K.sirve, K.carne - .3, ['FRUTAS', 'Y VERDURAS'], 540, Y, 110); label(t, K.carne, K.felic - .3, ['CARNE', 'NO'], 540, Y, 120);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿En tu zona se va mucho la luz?', ['Sí', 'No'], 1320);
}
