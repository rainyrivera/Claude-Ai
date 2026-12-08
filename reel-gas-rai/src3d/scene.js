// ================= RAI TÉCNICO · CILINDRO DE GAS (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · si la fuga sigue, llama a un técnico';
const KEYS = ['gas', 'jabón', 'burbujas', 'fuga', 'manguera', 'abrazaderas', 'llama', 'azul', 'amarilla', 'ventilado', 'técnico'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero huele raro'), e1: Q('Entonces haces la prueba'), burb: Q('Si salen burbujas'), fosf: Q('Nunca lo pruebes'), p2: Q('Pero la fuga era'), e2: Q('Entonces la cambias'), p3: Q('Pero ahora la llama'), e3: Q('Entonces limpias'), azul: Q('La llama buena'), p4: Q('Pero pusiste el cilindro'), e4: Q('Entonces lo pones'), emer: Q('Y si un día'), tec: Q('Si la fuga sigue'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 14, 10, 7, '#f1e6cf', '#ffffff', 0xd8c4a0);
// estufa
const STOVE = add(new THREE.Group()); { const b = rbox(3, 2.2, 1.8, .08, lp(0xe9edf3)); b.position.y = 1.1; const top = box(3, .08, 1.8, lp(0x1d1f25)); top.position.y = 2.24; STOVE.add(b, top); STOVE.userData.burn = []; [[-.7, -.4], [.7, -.4], [-.7, .4], [.7, .4]].forEach(([x, z]) => { const r = cyl(.32, .32, .08, lp(0x3a3f4c), 16); r.position.set(x, 2.3, z); STOVE.add(r); STOVE.userData.burn.push(V(x, 2.36, z)); }); const pot = cyl(.55, .5, .6, lp(0x9aa0aa, { metalness: .6 }), 20); pot.position.set(-.7, 2.75, .4); STOVE.add(pot); STOVE.userData.pot = pot; } STOVE.position.set(-1.5, 0, -3.6);
// mueble/fregadero con gabinete
const CAB = add(new THREE.Group()); { const b = rbox(3, 2.2, 1.8, .06, lp(0x9a6b42)); b.position.y = 1.1; const s = box(3, .1, 1.8, lp(0xd9dde4)); s.position.y = 2.25; CAB.add(b, s); CAB.userData.door = box(1.4, 1.7, .08, lp(0x7a5230)); CAB.userData.door.position.set(.7, 1, .94); CAB.add(CAB.userData.door); } CAB.position.set(2.6, 0, -3.6);
// cilindro + regulador + manguera
const CYL = add(new THREE.Group()); { const c = cyl(.55, .55, 1.7, lp(0xd8302a, { metalness: .3 }), 24); c.position.y = .95; const tp = sph(.55, lp(0xd8302a)); tp.position.y = 1.8; tp.scale.y = .4; const v = cyl(.12, .12, .3, lp(0xc9a227, { metalness: .7 }), 10); v.position.y = 2.05; const reg = sph(.22, lp(0x9aa0aa, { metalness: .6 })); reg.position.set(.25, 2.15, 0); CYL.add(c, tp, v, reg); }
const HOSEOLD = lp(0x2a2a2a, { roughness: 1 }), HOSENEW = lp(0xff7a1a);
let HOSE = null; function hoseTo(p0, p1) { if (HOSE) { scene.remove(HOSE); HOSE.geometry.dispose(); } const mid = p0.clone().lerp(p1, .5); mid.y -= .9; HOSE = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, mid, p1]), 30, .07, 8), HOSEOLD, false); scene.add(HOSE); return HOSE; }
const CRACK = add(texPlane(.5, .5, 64, 64, (x) => { x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.moveTo(10, 32); x.lineTo(25, 20); x.lineTo(35, 40); x.lineTo(55, 28); x.stroke(); }));
const CLAMPS = [0, 1].map(() => add(cyl(.11, .11, .12, lp(0xd9dde4, { metalness: .8 }), 12)));
// ventanas y puerta
const WIN = add(new THREE.Group()); { const fr = box(2.4, 2, .1, lp(0xffffff)); const gl = box(2.2, 1.8, .12, lp(0x9fd6ff, { transparent: true, opacity: .6 })); WIN.add(fr, gl); } WIN.position.set(-6.9, 4, 0); WIN.rotation.y = Math.PI / 2;
const SASH = add(box(1.1, 1.8, .14, lp(0x9fd6ff, { transparent: true, opacity: .7 }))); SASH.rotation.y = Math.PI / 2;
// partículas
const BUB = parts(24, lp(0xe8f4ff, { transparent: true, opacity: .8 }), .08), GASP = parts(40, lp(0x9ad66a, { transparent: true, opacity: .35 }), .25), FLAME = parts(40, new THREE.MeshBasicMaterial({ color: 0xffb02a }), .07), SOOT = parts(20, lp(0x222222), .1), AIR = parts(30, new THREE.MeshBasicMaterial({ color: 0xcfe8ff }), .06);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const WV = [[1.5, 5, 13], [.8, 4.6, 11.5], [0, 2.4, -3], [0, 2.6, -3]], HV = [[-.6, 2.6, 3.2], [-.3, 2.4, 2.6], [.9, 1.4, -2.8], [.9, 1.4, -2.8]];
SHOTS = [
  [0, K.p1 - .3, ...WV],
  [K.p1 - .3, K.e1 - .3, [-1, 3, 7], [-.5, 2.8, 6.2], [-.5, 1.4, -2.6], [-.3, 1.4, -2.6]],
  [K.e1 - .3, K.p3 - .3, ...HV],
  [K.p3 - .3, K.p4 - .3, [-1.2, 4.6, 3.2], [-1.4, 4.2, 2.6], [-1.5, 2.6, -3.4], [-1.5, 2.6, -3.4]],
  [K.p4 - .3, K.e4 - .3, [1, 2.4, 4.2], [1.4, 2.2, 3.6], [3, 1, -3], [3, 1, -3]],
  [K.e4 - .3, K.emer - .3, [-1, 3.6, 8], [-.6, 3.4, 7.2], [-3.5, 1.6, -2.6], [-3.5, 1.6, -2.6]],
  [K.emer - .3, K.felic - .3, [1.5, 4.4, 7], [1, 4.2, 6.4], [-5, 3.4, -.5], [-5, 3.4, -.5]],
  [K.felic - .3, END, ...WV]
];
function animWorld(t) {
  sunAt(0, 0, 0, 16);
  // posición del cilindro: en el gabinete → afuera ventilado de pie
  const moved = t > K.e4 - .3, inCab = !moved && t > K.p4 - .5; const cp = moved ? V(-4.6, 0, -2.4) : inCab ? V(3.3, 0, -3.6) : V(1.7, 0, -3); CYL.position.copy(cp);
  CAB.userData.door.visible = inCab && t > K.p4 + 1.2; CAB.userData.door.material.transparent = true; CAB.userData.door.material.opacity = .55;
  const reg = cp.clone().add(V(.25, 2.15, 0)), inlet = V(.05, 1.3, -2.7); const h = hoseTo(reg, inlet); h.material = t > K.e2 - .2 ? HOSENEW : HOSEOLD;
  const mid = reg.clone().lerp(inlet, .5); mid.y -= .65; CRACK.position.copy(mid).add(V(0, 0, .12)); CRACK.visible = inn(t, K.p1, K.e2 - .2) && t > K.burb - .4;
  CLAMPS.forEach((c, i) => { c.visible = t > K.e2 + .5; c.position.copy(i ? inlet : reg); c.rotation.z = Math.PI / 2; });
  // burbujas de jabón en la fuga
  const bub = inn(t, K.burb - .3, K.e2); for (let i = 0; i < 24; i++) { const ph = (t * .7 + i / 24) % 1; setP(BUB, i, mid.x + Math.sin(i * 2.3) * .2, mid.y + .1 + ph * .5, mid.z + .15 + Math.cos(i) * .1, bub, .6 + ph); } BUB.instanceMatrix.needsUpdate = true;
  // nube de gas (huele raro / gabinete / emergencia)
  const gas = inn(t, K.p1, K.e1 + 1) || inn(t, K.p4 + 1.5, K.e4) || inn(t, K.emer, K.tec); for (let i = 0; i < 40; i++) { const ph = (t * .2 + i / 40) % 1; const c = inn(t, K.p4, K.e4) ? V(3.3, .3, -3) : V(.2, .5, -2.2); setP(GASP, i, c.x + Math.sin(i * 1.7) * (1 + ph), c.y + ph * .5, c.z + Math.cos(i * 2.1) * (1 + ph) * .6, gas, 1 + ph); } GASP.instanceMatrix.needsUpdate = true;
  // llamas amarillas → azules
  const blue = t > K.e3 + .5 || t < K.p3 - .3; FLAME.material.color.set(blue ? 0x3aa0ff : 0xffb02a); const B = STOVE.userData.burn; for (let i = 0; i < 40; i++) { const b = B[i % 2], ph = (t * 2 + i / 40) % 1, a = i * 2.4; setP(FLAME, i, STOVE.position.x + b.x + Math.cos(a) * .25, b.y + ph * (blue ? .25 : .5), STOVE.position.z + b.z + Math.sin(a) * .25, !inn(t, K.emer, K.felic - .3), (1 - ph) * (blue ? 1 : 1.5)); } FLAME.instanceMatrix.needsUpdate = true;
  const soot = inn(t, K.p3, K.e3 + .5); STOVE.userData.pot.material.color.set(soot ? 0x2a2a2a : 0x9aa0aa); for (let i = 0; i < 20; i++) { const ph = (t * .5 + i / 20) % 1; setP(SOOT, i, STOVE.position.x - .7 + Math.sin(i) * .3, 3.1 + ph * 1.2, STOVE.position.z + .4, soot, 1); } SOOT.instanceMatrix.needsUpdate = true;
  // ventana abierta en la emergencia
  const open = t > K.emer + 1; SASH.position.set(-6.82, 4, open ? -.6 : .55);
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; setP(AIR, i, -7 + ph * 5, 3.3 + (i % 5) * .3, -.6 + (i % 3) * .4, open && t < K.felic, 1); } AIR.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const exitP = inn(t, K.emer + 3, K.felic - .3); RAI.position.set(exitP ? 5.6 : t > K.felic - .3 ? 1.6 : t < K.p1 ? 2 : 5.4, 0, exitP ? 3.8 : t > K.felic - .3 ? 0 : t < K.p1 ? 0 : 1.2); RAI.rotation.y = exitP ? -1.4 : t < K.p1 || t > K.felic - .3 ? -.2 : -.6;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['¿COCINA', 'LISTA?'], 540, 1060, 104); label(t, K.p1, K.e1 - .3, ['HUELE A GAS'], 540, 1060, 100);
  label(t, K.e1, K.burb - .3, ['AGUA + JABÓN'], 540, 1060, 100); label(t, K.burb, K.fosf - .3, ['BURBUJAS = FUGA'], 540, 1060, 90); label(t, K.fosf, K.p2 - .3, ['¡NUNCA CON', 'FÓSFORO!'], 540, 1060, 96);
  label(t, K.p2, K.e2 - .3, ['MANGUERA', 'RAJADA'], 540, 1060, 100); label(t, K.e2, K.p3 - .3, ['MANGUERA PARA GAS', '+ ABRAZADERAS'], 540, 1060, 74);
  label(t, K.p3, K.e3 - .3, ['LLAMA', 'AMARILLA'], 540, 1060, 100); label(t, K.e3, K.p4 - .3, ['LLAMA AZUL', '= BIEN'], 540, 1060, 100);
  label(t, K.p4, K.e4 - .3, ['GABINETE', 'CERRADO'], 540, 1060, 100); label(t, K.e4, K.emer - .3, ['VENTILADO', 'Y DE PIE'], 540, 1060, 100);
  label(t, K.emer, K.tec - .3, ['CIERRA · ABRE · SAL', 'SIN INTERRUPTORES'], 540, 1060, 72); label(t, K.tec, K.felic - .3, ['LLAMA A UN', 'TÉCNICO'], 540, 1060, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Se te ha salido el gas?', ['Sí', 'Nunca'], 1320);
}
