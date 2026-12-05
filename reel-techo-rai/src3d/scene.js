// ================= RAI TÉCNICO · TECHO PARA EL CARRO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · estructuras: consulta a un ingeniero';
const KEYS = ['lona', 'viento', 'láminas', 'concreto', 'cimiento', 'inclinación', 'canaleta', 'bajante', 'galvanizados', 'anticorrosivo', 'aislante', 'ingeniero', 'techo', 'agua'];
const KW = { techo1: T('techo'), pero1: T('pero'), viento: T('viento'), vela: T('vela'), arranca: T('arranca'), laminas: T('láminas'), concreto: T('concreto'), cimiento: T('cimiento'), pero2: T('pero', 2), barriga: T('barriga'), dobla: T('dobla'), inclinacion: T('inclinación'), corra: T('corra'), pero3: T('pero', 3), bajas: T('bajas'), canaleta: T('canaleta'), bajante: T('bajante'), pero4: T('pero', 4), oxidan: T('oxidan'), galvanizados: T('galvanizados'), anticorrosivo: T('anticorrosivo'), pero5: T('pero', 5), oscura: T('oscura'), cocina: T('cocina'), clara: T('clara'), aislante: T('aislante'), detalle: T('detalle'), ingeniero: T('ingeniero'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- patio con corte del suelo ----------
const GND = add(box(40, .2, 30, 0xb8c0c8)); GND.position.set(0, -.1, 0);
const HOUSE = add(box(20, 7, .6, lp(0xf2e2c4))); HOUSE.position.set(0, 3.5, -7);
const CUTG = add(box(14, 1.6, .1, lp(0x8a6a4a))); CUTG.position.set(0, -.8, 3.2); // corte del suelo al frente
// ---------- carro ----------
const CAR = add(new THREE.Group()); { const body = rbox(5, 1.1, 2.3, .3, lp(0xd8302a)); body.position.y = .95; const top = rbox(2.8, .9, 2.1, .3, lp(0xd8302a)); top.position.set(-.2, 1.85, 0); const win = rbox(2.6, .7, 2.15, .2, lp(0x9fd3ff, { metalness: .3, roughness: .1 })); win.position.set(-.2, 1.88, 0); CAR.add(body, top, win); for (const [x, z] of [[-1.6, 1.1], [1.6, 1.1], [-1.6, -1.1], [1.6, -1.1]]) { const w = cyl(.45, .45, .35, lp(0x1d2029), 16); w.rotation.x = Math.PI / 2; w.position.set(x, .45, z); CAR.add(w); } CAR.userData.body = body; } CAR.position.set(0, 0, 0);
// ---------- lona y palos (el error) ----------
const TARP = add(new THREE.Group()); { const g = new THREE.PlaneGeometry(6, 4, 10, 8); const m = M(g, lp(0x3a8bff, { side: THREE.DoubleSide }), false); m.rotation.x = -Math.PI / 2; TARP.add(m); TARP.userData.m = m; TARP.userData.p0 = g.attributes.position.array.slice(); }
TARP.position.set(0, 4, 0);
const STICKS = [-3, 3].map(x => { const s = cyl(.08, .08, 4, lp(0x9a6b42), 6); s.position.set(x, 2, 2); add(s); return s; });
// ---------- techo de verdad ----------
const ROOF = add(new THREE.Group()); const RW = 7, RD = 5;
const SHEET = new THREE.Group(); ROOF.add(SHEET); const SHM = lp(0x4a4f59, { metalness: .5, roughness: .4, emissive: 0xff3a00, emissiveIntensity: 0 }); for (let i = 0; i < 10; i++) { const s = box(RW / 10 - .02, .08, RD, SHM); s.position.set(-RW / 2 + RW / 20 + i * RW / 10, 0, 0); SHEET.add(s); const rib = cyl(.05, .05, RD, SHM, 6); rib.rotation.x = Math.PI / 2; rib.position.set(-RW / 2 + i * RW / 10, .06, 0); SHEET.add(rib); }
const POSTM = lp(0x9aa0aa, { metalness: .6, roughness: .35 }); const POSTS = [[-3.2, -2.2], [3.2, -2.2], [-3.2, 2.2], [3.2, 2.2]].map(([x, z]) => { const p = cyl(.12, .12, 4, POSTM, 10); p.position.set(x, 2, z); ROOF.add(p); return p; });
const RUST = POSTS.map(p => { const r = cyl(.14, .14, 1.4, lp(0xb5541f, { roughness: 1 }), 10); r.position.set(p.position.x, .7, p.position.z); ROOF.add(r); return r; });
const FOOT = POSTS.map(p => { const f = box(.9, 1.3, .9, lp(0xa8a8a8, { roughness: 1 })); f.position.set(p.position.x, -.45, p.position.z); ROOF.add(f); return f; });
const GUTTER = new THREE.Group(); { const g = M(new THREE.CylinderGeometry(.18, .18, RW + .2, 12, 1, true, 0, Math.PI), lp(0xf2f2f2, { side: THREE.DoubleSide })); g.rotation.z = Math.PI / 2; g.rotation.y = 0; GUTTER.add(g); const d = cyl(.1, .1, 3.6, lp(0xf2f2f2), 10); d.position.set(RW / 2 + .1, -1.8, 0); GUTTER.add(d); const el = cyl(.1, .1, 1.2, lp(0xf2f2f2), 10); el.rotation.x = Math.PI / 2; el.position.set(RW / 2 + .1, -3.6, .6); GUTTER.add(el); } ROOF.add(GUTTER);
const INSUL = box(RW, .06, RD, lp(0xffffff)); ROOF.add(INSUL);
// ---------- Rai ----------
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- partículas ----------
const RAIN = parts(90, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .05), POOL = M(new THREE.SphereGeometry(1.6, 20, 10), lp(0x3a8bff, { transparent: true, opacity: .75 }), false); add(POOL); POOL.scale.set(1, .25, .9);
const FALL = parts(40, new THREE.MeshBasicMaterial({ color: 0x5ab8ff }), .08), WIND = parts(40, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }), .06), HEAT = parts(40, new THREE.MeshBasicMaterial({ color: 0xff6a2a }), .1), RAYS = parts(30, new THREE.MeshBasicMaterial({ color: 0xffe07a }), .09);
const SUN = add(sph(1.3, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(9, 14, -4);
// ---------- tomas ----------
SHOTS = [
  [0, KW.pero1 - .3, [7, 6, 15], [6, 5.5, 13.5], [0, 2.6, 0], [0, 2.6, 0]],
  [KW.pero1 - .3, KW.laminas - .3, [-5, 6, 14], [-4, 6.5, 13], [0, 3, 0], [0, 3.5, 0]],
  [KW.laminas - .3, KW.pero2 - .3, [6, 3, 14], [5, 2.5, 13], [0, 1.4, 1], [0, 1, 2]],
  [KW.pero2 - .3, KW.pero3 - .3, [5, 10, 13], [4, 9, 12], [0, 4, 0], [0, 4, 0]],
  [KW.pero3 - .3, KW.pero4 - .3, [8, 5, 12], [7, 4.6, 11], [2.6, 2.6, 0], [3, 2.4, 0]],
  [KW.pero4 - .3, KW.pero5 - .3, [-6, 3, 10], [-5, 2.8, 9], [-3.2, 1.2, 2.2], [-3.2, 1.4, 2.2]],
  [KW.pero5 - .3, KW.detalle - .3, [6, 7, 15], [4, 6.5, 14], [0, 3.4, 0], [0, 3, 0]],
  [KW.detalle - .3, END, [7, 6, 16], [8, 7, 18], [1, 3, 0], [1, 3, 0]]
];
SHAKE = [[KW.arranca - .1, KW.arranca + .5, .05], [KW.dobla - .1, KW.dobla + .4, .03]];
function animWorld(t) {
  sunAt(0, 0, 0, 16);
  // lona que se infla y se va volando
  const tarp = t < KW.laminas - .2; TARP.visible = tarp; STICKS.forEach(s => s.visible = tarp);
  const gust = inn(t, KW.viento - .3, KW.laminas) ? clamp(P(t, KW.viento - .3, 1.2)) : 0; const fly = clamp(P(t, KW.arranca - .2, 1.5));
  { const arr = TARP.userData.m.geometry.attributes.position.array, p0 = TARP.userData.p0; for (let i = 0; i < arr.length; i += 3) { const x = p0[i], y = p0[i + 1]; arr[i + 2] = p0[i + 2] + gust * (1.4 * Math.cos(x / 6 * Math.PI) * Math.cos(y / 4 * Math.PI) + .2 * Math.sin(t * 9 + x)); } TARP.userData.m.geometry.attributes.position.needsUpdate = true; TARP.userData.m.geometry.computeVertexNormals(); }
  TARP.position.set(fly * -6, 4 + fly * 5, fly * -2); TARP.rotation.z = fly * 1.2; STICKS.forEach((s, i) => { s.rotation.z = fly * (i ? 1 : -1) * .9; s.position.y = 2 + fly * 2; });
  for (let i = 0; i < 40; i++) { const ph = (t * 1.5 + i / 40) % 1; setP(WIND, i, 9 - ph * 18, 1 + (i % 8) * .6, -2 + (i % 5), inn(t, KW.viento - .5, KW.laminas), 1); } WIND.instanceMatrix.needsUpdate = true;
  // techo: aparece, se dobla con el agua, luego se inclina
  const built = t > KW.laminas - .2; ROOF.visible = built; pop(ROOF, t, KW.laminas - .2, .5);
  FOOT.forEach(f => f.visible = t > KW.concreto - .4); const xr = inn(t, KW.concreto - .4, KW.pero2) || inn(t, KW.pero4, KW.pero5); GND.material.transparent = true; GND.material.opacity = xr ? .45 : 1; GND.material.depthWrite = !xr; CUTG.visible = inn(t, KW.concreto - .4, KW.pero2 + 2) || inn(t, KW.pero4, KW.pero5);
  const tilt = t > KW.inclinacion - .2 ? .16 * eio(P(t, KW.inclinacion - .2, 1)) : 0; const sag = inn(t, KW.barriga - .4, KW.inclinacion) ? clamp(P(t, KW.barriga - .4, 1.5)) : 0;
  SHEET.position.y = 4.05; SHEET.rotation.x = tilt; SHEET.children.forEach((c, i) => { const xx = c.position.x; c.position.y = -sag * .5 * Math.cos(xx / RW * Math.PI); });
  GUTTER.visible = t > KW.canaleta - .3; GUTTER.position.set(0, 4.05 - Math.sin(tilt) * RD / 2 - .1, RD / 2 * Math.cos(tilt) + .1);
  POOL.visible = sag > .05; POOL.position.set(0, 4.15 - sag * .4, 0); POOL.scale.set(sag * 1.1, sag * .25 + .02, sag * .9);
  // lluvia, agua que cae donde te bajas, luego por el bajante
  const raining = inn(t, KW.pero2 - .3, KW.pero4 - .3); for (let i = 0; i < 90; i++) { const ph = (t * 1.8 + i / 90) % 1; setP(RAIN, i, -6 + (i * 1.37) % 12, 12 - ph * 7.6, -4 + (i * .91) % 9, raining, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const gutterOn = t > KW.canaleta - .3; for (let i = 0; i < 40; i++) { const ph = (t * 1.4 + i / 40) % 1; let p; if (!gutterOn) p = V(-3 + (i % 12) * .5, 3.6 - ph * 3.6, RD / 2 + .3); else p = V(RW / 2 + .1, 3.9 - ph * 3.6, RD / 2 + .2 + (ph > .9 ? (ph - .9) * 8 : 0)); setP(FALL, i, p.x, p.y, p.z, raining && tilt > .05, 1); } FALL.instanceMatrix.needsUpdate = true;
  // óxido
  RUST.forEach(r => { r.visible = inn(t, KW.oxidan - .3, KW.galvanizados - .2); r.scale.y = clamp(P(t, KW.oxidan - .3, 1.5)); r.position.y = .7 * r.scale.y; }); POSTM.color.set(t > KW.anticorrosivo - .3 ? 0x3a6b9a : 0x9aa0aa);
  // calor de la lámina oscura → lámina clara con aislante
  const light = t > KW.clara - .3; SHM.color.set(light ? 0xe8edf2 : 0x4a4f59); SHM.emissiveIntensity = inn(t, KW.oscura - .3, KW.clara - .3) ? .35 + .1 * Math.sin(t * 5) : 0; INSUL.visible = t > KW.aislante - .3; INSUL.position.y = 3.98; INSUL.rotation.x = tilt;
  CAR.userData.body.material.emissive = new THREE.Color(0xff3a00); CAR.userData.body.material.emissiveIntensity = inn(t, KW.cocina - .3, KW.clara) ? .25 : 0;
  for (let i = 0; i < 40; i++) { const ph = (t * .6 + i / 40) % 1; setP(HEAT, i, -3 + (i % 10) * .6, 2.6 + ph * 1.2, -1.6 + (i % 4) * .9, inn(t, KW.oscura - .3, KW.clara - .3), 1 - ph * .5); } HEAT.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; setP(RAYS, i, 9 - ph * 8 + (i % 3) * .4, 13 - ph * 8.5, -4 + ph * 4, t < KW.pero1 - .3 || inn(t, KW.pero5 - .3, KW.detalle), 1); } RAYS.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const mid = inn(t, KW.pero1 - .3, KW.felic - .3); RAI.position.set(mid ? -5.4 : t < KW.felic - .3 ? 5 : 4.4, 0, 3.2); RAI.rotation.y = mid ? .4 : -.5;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.techo1 - .6, KW.pero1 - .3, ['¿YA TIENES', 'TECHO?'], 540, 1100, 100);
  label(t, KW.vela - .3, KW.laminas - .3, ['¡COMO', 'UNA VELA!'], 540, 1100, 100); label(t, KW.cimiento - .3, KW.pero2 - .3, ['CIMIENTO'], 540, 1080, 110);
  label(t, KW.barriga - .3, KW.inclinacion - .3, ['SE DOBLA'], 540, 1080, 110); label(t, KW.inclinacion - .3, KW.pero3 - .3, ['INCLINACIÓN'], 540, 1080, 96);
  label(t, KW.canaleta - .3, KW.pero4 - .3, ['CANALETA', '+ BAJANTE'], 540, 1100, 96);
  label(t, KW.oxidan - .3, KW.galvanizados - .3, ['ÓXIDO'], 540, 1080, 110); label(t, KW.galvanizados - .3, KW.pero5 - .3, ['GALVANIZADO O', 'ANTICORROSIVO'], 540, 1100, 80);
  label(t, KW.cocina - .3, KW.clara - .3, ['EL CARRO', 'SE COCINA'], 540, 1100, 96); label(t, KW.clara - .3, KW.detalle - .3, ['CLARA O', 'CON AISLANTE'], 540, 1100, 96);
  label(t, KW.ingeniero - .5, KW.felic - .3, ['INGENIERO'], 540, 1080, 104);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Tu carro duerme al sol?', ['Sí', 'Tiene techo'], 1320);
}
