// ================= RAI TÉCNICO · GOTERAS EN EL TECHO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · grietas grandes: que las revise un ingeniero';
const KEYS = ['gotera', 'techo', 'empozada', 'pendiente', 'desagües', 'hojas', 'grietas', 'impermeabilizante', 'ingeniero', 'lluvias', 'seco'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero después'), e1: Q('Entonces subes'), caida: Q('El techo no'), e2: Q('Entonces le das'), p2: Q('Pero el agua sigue'), tap: Q('Los desagües están'), e3: Q('Entonces los limpias'), p3: Q('Pero la gotera sigue'), gr: Q('Hay grietas'), e4: Q('Entonces limpias y'), imp: Q('y después le pones'), ing: Q('Si la grieta'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const TOP = 4.4;
// ---------- casa en corte ----------
const HOUSE = add(new THREE.Group());
{ const fl = box(10, .2, 8, lp(0xd9b48a)); fl.position.y = .1; const tx = tileTex('#f0e2c8', '#ffffff'); tx.repeat.set(2.5, 1); const bw = M(new THREE.BoxGeometry(10, 4, .3), new THREE.MeshStandardMaterial({ map: tx, roughness: .8 })); bw.position.set(0, 2, -4); const lw = box(.3, 4, 8, lp(0xf0e2c8)); lw.position.set(-5, 2, 0); const rw = box(.3, 4, 8, lp(0xf0e2c8)); rw.position.set(5, 2, 0);
  HOUSE.add(fl, bw, lw, rw);
  const sofa = new THREE.Group(); const sb = rbox(3.4, .8, 1.3, .15, lp(0x3a7bd5)); sb.position.y = .6; const sk = rbox(3.4, 1, .4, .15, lp(0x3266b8)); sk.position.set(0, 1.2, -.5); sofa.add(sb, sk); sofa.position.set(-1.6, 0, -3); HOUSE.add(sofa);
  const rug = cyl(1.8, 1.8, .03, lp(0xe9a23b), 28); rug.position.set(.6, .22, -.4); HOUSE.add(rug);
  const tv = box(2, 1.2, .1, lp(0x1d1f25)); tv.position.set(3.2, 2.2, -3.8); HOUSE.add(tv); }
const SLAB = add(box(10.6, .4, 8.6, lp(0xb9bcc2))); SLAB.position.y = TOP - .2;
const BUCKET = add(cyl(.38, .3, .55, lp(0xff4d61), 16)); BUCKET.position.set(.6, .5, -.4);
// pendiente (planilla en cuña) — crece con "le das pendiente"
const WEDGE = add(new THREE.Group()); { const g = new THREE.BufferGeometry(); const v = [-5.3, 0, 4.3, 5.3, 0, 4.3, 5.3, 0, -4.3, -5.3, 0, -4.3, -5.3, .5, 4.3, 5.3, .5, 4.3, 5.3, .12, -4.3, -5.3, .12, -4.3]; g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex([4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 3, 0, 4, 3, 4, 7, 2, 3, 7, 2, 7, 6]); g.computeVertexNormals(); WEDGE.add(M(g, lp(0xc9ccd2, { flatShading: true }))); }
WEDGE.position.y = TOP;
// desagües
const DRAINS = [[4.7, -3.9], [-4.7, -3.9]].map(([x, z]) => { const gr = add(new THREE.Group()); const pipe = cyl(.16, .16, TOP + .3, lp(0x9aa3b0), 12); pipe.position.set(Math.sign(x) * .5, -(TOP) / 2 + .1, -.55); const arm = cyl(.14, .14, .8, lp(0x9aa3b0), 10); arm.rotation.x = Math.PI / 2; arm.position.set(Math.sign(x) * .5, .05, -.35); gr.add(arm); const mouth = cyl(.28, .28, .1, lp(0x2a2d35), 14); mouth.position.y = .1; gr.add(pipe, mouth); gr.position.set(x, TOP, z); return gr; });
const LEAVES = []; for (let i = 0; i < 16; i++) { const l = add(box(.28, .04, .18, lp([0x5a8a2c, 0x8a5a2c, 0xa8742f][i % 3]))); l.rotation.y = i; LEAVES.push(l); }
// charco
const POOL = add(cyl(2.4, 2.4, .05, lp(0x3a8fe0, { transparent: true, opacity: .75, roughness: .1 }), 32)); POOL.position.set(.6, TOP + .04, -.4);
// grietas
function crackTex(sd) { return texPlane(2.4, 1.2, 240, 120, (x, w, h) => { let s = sd; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; x.strokeStyle = '#2a2018'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); let px = 10, py = h / 2; x.moveTo(px, py); for (let i = 0; i < 8; i++) { px += 28; py = h / 2 + (r() - .5) * 60; x.lineTo(px, py); } x.stroke(); }); }
const CRACKS = [[-4.2, -3.6, .6], [3.8, 3.5, -.4], [0, -3.85, 0]].map(([x, z, ry], i) => { const c = add(crackTex(11 + i * 7)); c.rotation.set(-Math.PI / 2, 0, ry); c.position.set(x, TOP + .52, z); return c; });
const SEALS = CRACKS.map(c => { const s = add(box(2.2, .03, .2, lp(0x8a93a3))); s.position.copy(c.position); s.position.y += .02; s.rotation.y = c.rotation.z; return s; });
const COAT = add(box(10.6, .05, 8.6, lp(0xf2f2f2, { roughness: .5 }))); COAT.position.y = TOP + .56;
const ROLL = add(new THREE.Group()); { const r = cyl(.22, .22, 1.3, lp(0xffffff, { roughness: 1 }), 14); r.rotation.x = Math.PI / 2; const hd = cyl(.06, .06, 2.2, lp(0xff7a1a), 8); hd.rotation.z = -1; hd.position.set(.9, .7, 0); ROLL.add(r, hd); }
// partículas
const RAINP = parts(120, new THREE.MeshBasicMaterial({ color: 0x6f9fe0 }), .03, new THREE.BoxGeometry(.03, .5, .03));
const DROP = parts(10, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .09);
const FLOW = parts(30, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .1);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.5);
// ---------- tomas ----------
const EXT = [[15, 12, 23], [13, 11, 20], [0, 2.6, 0], [0, 2.6, 0]], ROOF = [[6.4, 12.5, 9], [5.4, 11.5, 7.4], [0, TOP, -.4], [0, TOP, -.4]], IN = [[2.6, 2.3, 7], [1.8, 2.1, 5.2], [.2, 2.2, -1.4], [.4, 2, -1.4]];
SHOTS = [
  [0, K.p1 - .3, ...EXT],
  [K.p1 - .3, K.e1 - .3, ...IN],
  [K.e1 - .3, K.p2 - .3, ...ROOF],
  [K.p2 - .3, K.e3 - .3, [8.4, 8.2, 1], [7.2, 7.2, -.6], [4.4, TOP, -3.6], [4.6, TOP, -3.8]],
  [K.e3 - .3, K.p3 - .3, [9.4, 6, 2.4], [9, 4.4, 1.6], [5.2, 3.4, -4.4], [5.2, 1.6, -4.4]],
  [K.p3 - .3, K.gr - .2, ...IN],
  [K.gr - .2, K.e4 - .3, [-1.6, 10.4, 4.8], [.6, 10.8, 5.6], [-2.4, TOP, -2.6], [1.6, TOP, -1.4]],
  [K.e4 - .3, K.felic - .3, ...ROOF],
  [K.felic - .3, END, [11, 10, 17], [13, 11.4, 20], [0, 3.4, 0], [0, 3.4, 0]]
];
function animWorld(t) {
  sunAt(0, 0, 0, 16); hemi.intensity = 1.05;
  // lluvia
  const rainOn = t < K.e4 - .3 || t > K.felic - .5;
  for (let i = 0; i < 120; i++) { const ph = (t * .9 + i * .618) % 1; const x = ((i * 37) % 160) / 10 - 8, z = ((i * 53) % 140) / 10 - 7; setP(RAINP, i, x, 16 - ph * 15, z, rainOn, 1); } RAINP.instanceMatrix.needsUpdate = true;
  // pendiente
  const sl = P(t, K.e2 + .2, 1.4); WEDGE.visible = sl > 0; WEDGE.scale.y = Math.max(.01, sl);
  const roofY = TOP + (sl > 0 ? .32 * sl : 0);
  // charco: crece; con pendiente se va al desagüe; si está tapado se acumula ahí
  const pool = inn(t, K.p1, K.e2 + .2) ? Math.min(1, P(t, K.e1 - .5, 2)) : inn(t, K.e2 + .2, K.e2 + 2.6) ? 1 - P(t, K.e2 + .2, 2.4) : 0; POOL.visible = pool > .02; POOL.scale.set(Math.max(.05, pool), 1, Math.max(.05, pool)); POOL.position.y = roofY + .04;
  const clog = inn(t, K.p2 - .3, K.e3 + .4);
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; let x, y, z, on = false;
    if (inn(t, K.e2 + .2, K.p2 - .3) || clog) { const k = clog ? Math.min(ph, .8) : ph; x = lerp(.6 + Math.sin(i) * 1.5, 4.6, k); z = lerp(-.4 + Math.cos(i) * 1.2, -3.8, k); y = roofY + .12; on = true; }
    else if (t > K.e3 + .4 && t < K.p3 + 3) { x = 5.2; z = -4.45; y = TOP - ph * TOP; on = true; }
    setP(FLOW, i, x || 0, y || 0, z || 0, on && rainOn, 1); } FLOW.instanceMatrix.needsUpdate = true;
  // hojas en los desagües
  LEAVES.forEach((l, i) => { const d = DRAINS[i % 2].position; const fly = P(t, K.e3 + .3, 1); l.visible = t > K.tap - .8 && fly < 1; l.position.set(d.x + Math.sin(i * 2) * .35 + fly * (i % 2 ? -3 : 3), roofY + .1 + (i % 4) * .05 + fly * 3, d.z + Math.cos(i * 3) * .3 + fly * 2); });
  DRAINS.forEach(d => d.position.y = roofY);
  // grietas, sellado, impermeabilizante
  const cr = t > K.gr - .4 && t < K.felic + 20; CRACKS.forEach((c, i) => { c.visible = cr; c.position.y = roofY + .02; c.material.opacity = Math.min(1, P(t, K.gr + i * .5, .5)); });
  SEALS.forEach((s, i) => { s.visible = t > K.e4 + .3 + i * .4; s.position.y = roofY + .04; s.scale.x = Math.max(.01, P(t, K.e4 + .3 + i * .4, .5)); });
  const ct = P(t, K.imp, 2.6); COAT.visible = ct > 0; COAT.scale.x = Math.max(.01, ct); COAT.position.set(-5.3 + 5.3 * ct, roofY + .06, 0);
  ROLL.visible = inn(t, K.imp - .2, K.imp + 2.8); ROLL.position.set(-5.3 + 10.6 * ct, roofY + .3, Math.sin(t * 4) * 3);
  // goteras adentro
  const leak = inn(t, K.p1, K.e4 + 1) ;
  for (let i = 0; i < 10; i++) { const ph = (t * .8 + i / 10) % 1; setP(DROP, i, .6, 3.95 - ph * 3.4, -.4, leak && rainOn, 1); } DROP.instanceMatrix.needsUpdate = true;
  BUCKET.visible = t > K.p1 + .6;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.p3, K.p3 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const inside = t < K.e1 - .3 || inn(t, K.p3 - .3, K.gr - .2);
  if (inside) { RAI.position.set(-2.6, .2, 0); RAI.rotation.y = .5; } else if (t > K.felic - .3) { RAI.position.set(1.6, roofY + .1, 2.4); RAI.rotation.y = .3; } else { RAI.position.set(-3.4, roofY + .1, -2.2); RAI.rotation.y = .7; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['TECHO DE', 'CONCRETO'], 540, 1060, 104);
  label(t, K.p1, K.e1 - .3, ['¡GOTERA', 'EN LA SALA!'], 540, 1060, 104);
  label(t, K.e1, K.caida - .2, ['AGUA', 'EMPOZADA'], 540, 1060, 104); label(t, K.caida, K.e2 - .3, ['SIN CAÍDA AL', 'DESAGÜE'], 540, 1060, 96);
  label(t, K.e2, K.p2 - .3, ['DALE PENDIENTE', 'AL TECHO'], 540, 1060, 92);
  label(t, K.p2, K.e3 - .3, ['DESAGÜES', 'TAPADOS'], 540, 1060, 104);
  label(t, K.e3, K.p3 - .3, ['LÍMPIALOS ANTES', 'DE LAS LLUVIAS'], 540, 1060, 84);
  label(t, K.p3, K.gr - .2, ['SIGUE', 'GOTEANDO'], 540, 1060, 104); label(t, K.gr, K.e4 - .3, ['GRIETAS EN', 'ESQUINAS Y BORDES'], 540, 1060, 84);
  label(t, K.e4, K.imp - .2, ['LIMPIA Y', 'SELLA'], 540, 1060, 104); label(t, K.imp, K.ing - .2, ['IMPERMEABILIZA', 'CON EL TECHO SECO'], 540, 1060, 82);
  label(t, K.ing, K.felic - .3, ['GRIETA GRANDE:', 'INGENIERO'], 540, 1060, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Se te mete el agua cuando llueve?', ['Sí', 'No'], 1320);
}
