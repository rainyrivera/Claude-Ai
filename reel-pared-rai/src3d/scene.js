// ================= RAI TÉCNICO · PARED QUE NO SE CAE (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · las medidas las calcula un ingeniero';
const KEYS = ['cimiento', 'varillas', 'mojas', 'temblor', 'columnas', 'viga', 'amarre', 'confinada', 'curar', 'ingeniero'];
const KW = { bloques: T('bloques'), pared: T('pared'), pero1: T('pero'), tierra: T('tierra'), asienta: T('asienta'), raja: T('raja'), ent1: T('entonces'), cimiento: T('cimiento'), zanja: T('zanja'), pero2: T('pero', 2), secos: T('secos'), chupa: T('chupa'), desmorona: T('desmorona'), ent2: T('entonces', 2), mojas: T('mojas'), pero3: T('pero', 3), temblor: T('temblor'), domino: T('dominó'), ent3: T('entonces', 3), huecos: T('huecos'), rellenas: T('rellenas'), pero4: T('pero', 4), dobla: T('dobla'), ent4: T('entonces', 4), columnas: T('columnas'), pero5: T('pero', 5), suelta: T('suelta', 2), ent5: T('entonces', 5), viga: T('viga'), cinturon: T('cinturón'), confinada: T('confinada'), pero6: T('pero', 6), vaciarlo: T('vaciarlo'), raja2: T('raja', 2), ent6: T('entonces', 6), humedo: T('húmedo'), curar: T('curar'), detalle: T('detalle'), ingeniero: T('ingeniero'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- terreno en corte ----------
const GND = add(box(40, .2, 14, 0x8fcf6a)); GND.position.set(0, -.1, -9);
ground.position.y = -3.3; const GNDF = add(box(40, .2, 10, 0x8fcf6a)); GNDF.position.set(0, -3.2, 7);
const SOILM = lp(0x8a5a32, { roughness: 1, transparent: true, opacity: 1 }); const SOIL = add(box(40, 3, 4, SOILM)); SOIL.position.set(0, -1.6, 0);
const SOILC = add(box(40, 3, .05, lp(0x6b4425))); SOILC.position.set(0, -1.6, 2.02);
const SUN = add(sph(1.3, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(9, 15, -10);
tree(-11, -6, 1.3); tree(12, -7, 1.1);
// cimiento
const FOOT = add(new THREE.Group()); { const c = box(10, .8, 1.4, lp(0x7d7f86, { roughness: .9, transparent: true, opacity: .8 })); c.position.y = -.4; FOOT.add(c); for (const z of [-.4, .4]) for (const y of [-.6, -.2]) { const r = cyl(.04, .04, 10, lp(0x8a3a1a, { metalness: .5 }), 6); r.rotation.z = Math.PI / 2; r.position.set(0, y, z); FOOT.add(r); } }
const TRENCH = add(box(10.4, .9, 1.8, lp(0x3a2414))); TRENCH.position.set(0, -.44, 0);
// pared de bloques
const NB = 8, NR = 6, BW = 1, BHh = .5, BD = .5;
const WALL = add(new THREE.Group()); const BMAT = lp(0xbfc2c6, { roughness: .95, transparent: true, opacity: 1 });
const BLK = []; for (let r = 0; r < NR; r++) for (let c = 0; c < NB; c++) { const off = r % 2 ? .5 : 0; if (r % 2 && c === NB - 1) continue; const b = rbox(BW - .06, BHh - .06, BD, .03, BMAT); const x = -NB / 2 + .5 + c + off; b.position.set(x, BHh / 2 + r * BHh, 0); b.userData = { r, c, x, y: b.position.y, i: BLK.length }; WALL.add(b); BLK.push(b); }
// varillas dentro de los huecos
const RODS = add(new THREE.Group()); for (let i = 0; i < 4; i++) { const r = cyl(.05, .05, 3.6, lp(0xb2471f, { metalness: .5 }), 6); r.position.set(-3 + i * 2, 1.4, 0); RODS.add(r); const g = box(.3, 3, .3, lp(0x8e8f8b)); g.position.set(-3 + i * 2, 1.5, 0); RODS.add(g); }
// columnas y viga
const COLM = lp(0x9a9b97, { roughness: .9 }); const COLS = [-4.3, 0, 4.3].map(x => { const c = add(box(.6, 3.2, .6, COLM)); c.position.set(x, 1.6, 0); return c; });
const BEAM = add(box(9.2, .45, .62, COLM)); BEAM.position.set(0, 3.22, 0);
const BEAMR = add(new THREE.Group()); for (const z of [-.2, .2]) { const r = cyl(.04, .04, 9.2, lp(0xb2471f, { metalness: .5 }), 6); r.rotation.z = Math.PI / 2; r.position.set(0, 3.22, z); BEAMR.add(r); }
// grietas
function crackTex() { return texPlane(3, 3, 200, 200, (x) => { x.strokeStyle = '#1d1d1d'; x.lineWidth = 7; x.beginPath(); x.moveTo(100, 0); let px = 100; for (let y = 20; y <= 200; y += 20) { px += (Math.random() - .5) * 40; x.lineTo(px, y); } x.stroke(); }); }
const CRACK = add(crackTex()); CRACK.position.set(1.5, 1.6, .28);
const CRACK2 = add(texPlane(2.4, .5, 240, 50, (x) => { x.strokeStyle = '#2a2a2a'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 25); for (let i = 0; i <= 240; i += 20) x.lineTo(i, 25 + (i % 40 ? 10 : -8)); x.stroke(); })); CRACK2.position.set(-1, 3.22, .33);
// plano del ingeniero
const PLAN = add(texPlane(3.2, 2.2, 320, 220, (x, w, h) => { x.fillStyle = '#1f4fa0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.strokeRect(30, 40, 260, 140); for (const cx of [30, 160, 290]) { x.strokeRect(cx - 10, 40, 20, 140); } x.strokeRect(30, 30, 260, 20); x.font = '700 20px I'; x.fillStyle = '#fff'; x.fillText('Ø 3/8"  ·  @ 2.0 m', 70, 210); }));
// partículas
const WATER = parts(40, new THREE.MeshBasicMaterial({ color: 0x6fb8ff }), .06), DUST = parts(30, lp(0x9a8a6a), .07), MIST = parts(40, new THREE.MeshBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: .7 }), .05);
const HOSE = add(new THREE.Group()); { const h = cyl(.08, .08, 1.4, lp(0x35b36a), 8); h.rotation.z = 1.2; HOSE.add(h); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const GEN = [0, 1.6, 0];
SHOTS = [
  [0, KW.pero1 - .3, [4, 4, 15], [3.4, 3.6, 13.5], [1.6, 1.6, 0], [1.6, 1.6, 0]],
  [KW.pero1 - .3, KW.cimiento - .3, [4, 1.2, 11], [3, 1, 10], [0, 0, 0], [0, -.3, 0]],
  [KW.cimiento - .3, KW.pero2 - .3, [3.5, .2, 7.5], [2.8, -.1, 6.6], [0, -.4, 0], [-.5, -.4, 0]],
  [KW.pero2 - .3, KW.pero3 - .3, [2, 2.4, 5], [1.6, 2.2, 4.4], [0, 1.2, 0], [0, 1.2, 0]],
  [KW.pero3 - .3, KW.pero4 - .3, [6, 4.5, 12], [5, 4.2, 11], GEN, GEN],
  [KW.pero4 - .3, KW.pero6 - .3, [0, 7, 13], [-1, 6.4, 12], GEN, [0, 2, 0]],
  [KW.pero6 - .3, KW.detalle - .3, [-3, 4.2, 6], [-2.4, 4, 5.4], [-1, 3, 0], [-1, 3, 0]],
  [KW.detalle - .3, KW.felic - .3, [6, 3, 9], [5.4, 2.8, 8.4], [4, 2.2, 2], [4, 2.2, 2]],
  [KW.felic - .3, END, [4, 5, 17], [5, 6, 19], [1.6, 1.8, 0], [1.6, 1.8, 0]]
];
SHAKE = [[KW.temblor - .2, KW.ent3 - .3, .09]];
function animWorld(t) {
  sunAt(0, 0, 0, 18); const xs = inn(t, KW.cimiento - .3, KW.pero2 - .3); SOILM.opacity = xs ? .35 : 1; SOILM.depthWrite = !xs; SOILC.visible = !xs;
  // aparición de bloques
  BLK.forEach(b => { const st = .3 + b.userData.i * .045; const s = t < KW.pared + .5 ? eback(P(t, st, .3)) : 1; b.scale.setScalar(Math.max(.001, s)); let x = b.userData.x, y = b.userData.y, z = 0, rx = 0;
    // la pared se dobla en el medio
    if (inn(t, KW.dobla - .4, KW.columnas)) z += Math.sin((x + 4) / 8 * Math.PI) * .5 * clamp(P(t, KW.dobla - .4, 1));
    // bloques sueltos arriba
    if (b.userData.r === NR - 1 && inn(t, KW.suelta - .4, KW.viga)) { rx = Math.sin(t * 9 + b.userData.c) * .12; y += Math.abs(Math.sin(t * 7 + b.userData.c)) * .06; }
    b.position.set(x, y, z); b.rotation.x = rx; });
  // asentamiento sin cimiento
  const sink = inn(t, KW.asienta - .3, KW.cimiento) ? eio(P(t, KW.asienta - .3, 1.2)) : 0; WALL.rotation.z = -sink * .06; WALL.position.y = -sink * .15;
  CRACK.visible = inn(t, KW.raja - .2, KW.cimiento);
  const footOn = t > KW.cimiento - .3; FOOT.visible = footOn; FOOT.scale.set(1, footOn ? Math.min(1, eio(P(t, KW.zanja - .3, .8)) + .01) : .01, 1); TRENCH.visible = inn(t, KW.cimiento - .3, KW.zanja + .8);
  // temblor → dominó
  const fall = inn(t, KW.domino - .5, KW.ent3) ? eio(P(t, KW.domino - .5, .8)) : 0; WALL.rotation.x = fall * .9;
  // varillas en huecos: bloques transparentes
  const xr = inn(t, KW.huecos - .4, KW.pero4); BMAT.opacity = xr ? .35 : 1; BMAT.depthWrite = !xr; RODS.visible = t > KW.huecos - .4 && xr; RODS.children.forEach((c, i) => { if (i % 2) c.visible = t > KW.rellenas - .3; });
  // columnas, viga
  COLS.forEach((c, i) => { const on = t > KW.columnas - .3 + i * .3; c.visible = on; c.scale.set(1, on ? Math.min(1, eio(P(t, KW.columnas - .3 + i * .3, .6))) + .01 : .01, 1); c.position.y = 1.6 * c.scale.y; });
  const bOn = t > KW.viga - .3; BEAM.visible = bOn; BEAM.scale.set(bOn ? Math.min(1, eio(P(t, KW.viga - .3, .8))) + .01 : .01, 1, 1); BEAMR.visible = bOn && t < KW.amarreEnd;
  COLM.color.set(inn(t, KW.cinturon - .3, KW.pero6) ? 0xf6b445 : t > KW.humedo - .3 && t < KW.detalle ? 0x6f706c : 0x9a9b97);
  CRACK2.visible = inn(t, KW.raja2 - .3, KW.ent6);
  // agua sobre los bloques / curado
  const wet = inn(t, KW.mojas - .3, KW.pero3 - .3), cure = inn(t, KW.humedo - .4, KW.detalle - .3); HOSE.visible = wet || cure; HOSE.position.set(wet ? 2.2 : -1.5, wet ? 2.4 : 4.4, 1.6);
  for (let i = 0; i < 40; i++) { const ph = (t * 1.3 + i / 40) % 1; setP(WATER, i, HOSE.position.x - .6 - ph * 1.5 + Math.sin(i) * .2, HOSE.position.y - ph * 1.6, 1.4 - ph * 1.1, wet || cure, 1); } WATER.instanceMatrix.needsUpdate = true;
  // bloque seco chupa el agua del mortero → se desmorona
  const crum = inn(t, KW.desmorona - .4, KW.ent2); for (let i = 0; i < 30; i++) { const ph = (t * .9 + i / 30) % 1; setP(DUST, i, -1 + (i % 10) * .3, 1.5 - ph * 1.5, .3, crum, 1); } DUST.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 40; i++) { const ph = (t * .5 + i / 40) % 1; setP(MIST, i, -1 + (i % 10) * .4, 1.75 + ph * .3, .1 + ph * .2, inn(t, KW.chupa - .3, KW.desmorona), 1); } MIST.instanceMatrix.needsUpdate = true;
  PLAN.visible = inn(t, KW.detalle - .3, KW.felic - .3); PLAN.position.set(4, 2.4, 2.2); PLAN.rotation.y = -.4;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const det = t > KW.detalle - .3 && t < KW.felic - .3; RAI.position.set(det ? 6.4 : 3.6, 0, det ? 1.4 : 1.6); RAI.rotation.y = -.5; RAI.visible = det || t < KW.pero1 - .3 || t > KW.felic - .3 || inn(t, KW.pero3 - .3, KW.pero4 - .3);
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
KW.amarreEnd = KW.cinturon + .2;
function overlay2d(t) {
  label(t, KW.bloques - .2, KW.pero1 - .3, ['¿YA TIENES', 'UNA PARED?'], 540, 1100, 96);
  label(t, KW.asienta - .4, KW.ent1 - .3, ['LA TIERRA', 'SE ASIENTA'], 540, 1100, 96); label(t, KW.cimiento - .3, KW.pero2 - .3, ['CIMIENTO'], 540, 1100, 108);
  label(t, KW.chupa - .4, KW.ent2 - .3, ['EL BLOQUE SECO', 'CHUPA EL AGUA'], 540, 1100, 80); label(t, KW.mojas - .3, KW.pero3 - .3, ['HUMEDÉCELOS', 'SIN EMPAPAR'], 540, 1100, 104);
  label(t, KW.temblor - .3, KW.ent3 - .3, ['¡TEMBLOR!'], 540, 1100, 108); label(t, KW.huecos - .4, KW.pero4 - .3, ['VARILLAS +', 'CONCRETO'], 540, 1100, 104);
  label(t, KW.dobla - .4, KW.ent4 - .3, ['SE DOBLA'], 540, 1100, 108); label(t, KW.columnas - .3, KW.pero5 - .3, ['COLUMNAS'], 540, 1100, 108);
  label(t, KW.viga - .3, KW.pero6 - .3, ['VIGA DE', 'AMARRE'], 540, 1100, 104);
  label(t, KW.raja2 - .4, KW.ent6 - .3, ['SE RAJA'], 540, 1100, 108); label(t, KW.humedo - .3, KW.detalle - .3, ['CURAR:', 'MANTENER HÚMEDO'], 540, 1100, 84);
  label(t, KW.ingeniero - .6, KW.felic - .3, ['LO CALCULA UN', 'INGENIERO'], 540, 1100, 92);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Estás construyendo tu casa?', ['Sí', 'Todavía no'], 1320);
}
