// ================= RAI TÉCNICO · RIEGO POR GOTEO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['huerto', 'manguera', 'agua', 'goteo', 'tanque', 'sucio', 'filtro', 'principal', 'delgadas', 'gotero', 'evapora', 'raíz', 'paja', 'hojas', 'temprano', 'temporizador'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero regar con'), e1: Q('Entonces haces un riego'), p2: Q('Pero el agua del tanque'), e2: Q('Entonces le pones un filtro'), luego: Q('Luego sacas'), p3: Q('Pero si haces'), e3: Q('Entonces le pones un gotero'), p4: Q('Pero al sol'), e4: Q('Entonces tapas la tierra'), p5: Q('Pero si se te olvida'), e5: Q('Entonces lo riegas temprano'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const ROWS = [-.7, 0, .7], PXS = [-1.1, -.4, .3, 1, 1.7], TX = -2.7, TY = 1.3;
// ---------- huerto ----------
{ const g = box(40, .2, 40, lp(0x7cc45a)); g.position.y = -.1; add(g); const w = box(10, 2.4, .2, lp(0xf1dcc0)); w.position.set(0, 1.2, -2.6); add(w); }
const SOILM = lp(0x7a5838, { roughness: 1 }); ROWS.forEach(z => { const b = box(3.4, .14, .42, SOILM); b.position.set(.3, .07, z); add(b); });
const PL = []; ROWS.forEach((z, r) => PXS.forEach((x, c) => { const g = add(new THREE.Group()); const m = lp(0x3f9b4b, { flatShading: true }); for (let k = 0; k < 5; k++) { const lf = M(new THREE.ConeGeometry(.04, .22, 5), m); const a = k / 5 * Math.PI * 2; lf.position.set(Math.cos(a) * .04, .1, Math.sin(a) * .04); lf.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); g.add(lf); } g.position.set(x, .14, z); g.userData = { m, r, c }; PL.push(g); }));
const MULCH = []; PL.forEach(p => { const m = add(cyl(.2, .2, .025, lp(0xd9b05a, { roughness: 1 }), 10)); m.position.set(p.position.x, .15, p.position.z); MULCH.push(m); });
// tanque, filtro, tubos
const STAND = add(new THREE.Group()); [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].forEach(([a, b]) => { const l = box(.07, TY, .07, lp(0x8a6a3c)); l.position.set(a, TY / 2, b); STAND.add(l); }); { const p = box(.8, .06, .8, lp(0x8a6a3c)); p.position.y = TY; STAND.add(p); } STAND.position.set(TX, 0, 0);
const TANK = add(cyl(.38, .38, .9, lp(0x2b5fd5, { roughness: .5 }), 20)); TANK.position.set(TX, TY + .48, 0);
const VALVE = add(cyl(.05, .05, .12, lp(0xe23b2e), 10)); VALVE.rotation.z = Math.PI / 2; VALVE.position.set(TX + .42, TY + .1, 0);
const FILT = add(new THREE.Group()); { const c = cyl(.09, .09, .26, lp(0xdff4ff, { transparent: true, opacity: .5 }), 14); FILT.add(c); const s = cyl(.06, .06, .22, lp(0x9aa3ad, { wireframe: true }), 8); FILT.add(s); } FILT.position.set(TX + .65, TY - .1, 0);
const TIMER = add(rbox(.16, .2, .1, .03, lp(0x35a06a))); TIMER.position.set(TX + .45, TY + .3, .12); const TD = add(box(.1, .07, .01, new THREE.MeshBasicMaterial({ color: 0xb8ffcf }))); TD.position.set(TX + .45, TY + .33, .175);
const MAINC = new THREE.CatmullRomCurve3([V(TX + .75, TY - .2, 0), V(TX + .9, .6, 0), V(-1.6, .2, 0), V(-1.6, .17, -.9), V(-1.6, .17, .9)]);
const MAIN = add(M(new THREE.TubeGeometry(MAINC, 50, .03, 6), lp(0x1d1f25), false));
const LAT = ROWS.map(z => { const l = add(cyl(.014, .014, 3.4, lp(0x2b2f36), 6)); l.rotation.z = Math.PI / 2; l.position.set(.1, .18, z - .14); return l; });
const DRIPPERS = []; ROWS.forEach(z => PXS.forEach(x => { const d = add(cyl(.025, .025, .04, lp(0xe23b2e), 8)); d.position.set(x, .19, z - .14); DRIPPERS.push(d); }));
const RANDH = []; ROWS.forEach(z => [-.8, .65, 1.3].forEach(x => { const d = add(sph(.02, new THREE.MeshBasicMaterial({ color: 0x111111 }))); d.position.set(x, .2, z - .14); RANDH.push(d); }));
const HOSE = add(new THREE.Group()); { const h = cyl(.03, .03, .4, lp(0x35a06a), 8); h.rotation.z = 1.2; HOSE.add(h); }
const SPRAY = parts(50, new THREE.MeshBasicMaterial({ color: 0x5aa8f0 }), .035), DROP = parts(30, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .028), FLOWP = parts(26, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .035);
const STEAM = parts(24, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6 }), .06), RAYS = parts(20, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.05, .5, .05));
const PUDS = []; for (let i = 0; i < 5; i++) { const p = add(cyl(.35, .35, .01, lp(0x3aa0ff, { transparent: true, opacity: .7 }), 18)); p.position.set(-1.2 + i * .75, .155, (i % 3 - 1) * .7); PUDS.push(p); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(.85);
// ---------- tomas ----------
const WIDE = [[2.2, 3.4, 6.6], [1.8, 3.2, 5.9], [-.8, .8, 0], [-.8, .8, 0]], TANKV = [[-.3, 2.5, 3.6], [-.6, 2.4, 3.1], [TX + .5, TY, 0], [TX + .5, TY, 0]], BED = [[1.8, 1.4, 2.6], [1.5, 1.3, 2.2], [.2, .2, 0], [.2, .2, 0]], TOPV = [[1, 3.8, 3], [.8, 3.6, 2.6], [.1, .1, 0], [.1, .1, 0]];
SHOTS = [
  [0, K.e1 - .3, ...WIDE],
  [K.e1 - .3, K.luego - .3, ...TANKV],
  [K.luego - .3, K.p4 - .3, ...TOPV],
  [K.p4 - .3, K.p5 - .3, ...BED],
  [K.p5 - .3, K.felic - .3, ...WIDE],
  [K.felic - .3, END, [2.4, 3.5, 7], [2.9, 3.9, 8], [-.8, .8, 0], [-.8, .8, 0]]
];
function animWorld(t) {
  sunAt(0, .5, 0, 6);
  const hoseOn = t < K.e1 + .2; HOSE.visible = hoseOn; HOSE.position.set(-1.8 + Math.sin(t) * .3, .9, 1.4);
  for (let i = 0; i < 50; i++) { const ph = (t * 1.6 + i / 50) % 1; const spread = (i % 7 - 3) * .1; setP(SPRAY, i, HOSE.position.x + .15 + ph * 2.2, .9 + ph * .5 - ph * ph * 1.3, 1.4 - ph * 1.3 + spread, hoseOn, 1); } SPRAY.instanceMatrix.needsUpdate = true;
  const sys = t > K.e1 + .2; const tk = P(t, K.e1 + .3, .8); STAND.visible = TANK.visible = VALVE.visible = tk > 0; TANK.position.y = TY + .48 + (1 - eout(tk)) * 1.5;
  FILT.visible = t > K.e2 + .3; FILT.scale.setScalar(Math.max(.01, eout(P(t, K.e2 + .3, .5))));
  TIMER.visible = TD.visible = t > K.e5 + 1.2; TD.material.color.set(Math.floor(t * 2) % 2 ? 0xb8ffcf : 0x35d39a);
  MAIN.visible = t > K.e1 + 1.2; LAT.forEach((l, i) => { const k = P(t, K.luego + .8 + i * .3, .5); l.visible = k > 0; l.scale.y = Math.max(.01, k); });
  const randHoles = inn(t, K.p3, K.e3 + .3); RANDH.forEach(h => h.visible = randHoles); DRIPPERS.forEach((d, i) => { const k = P(t, K.e3 + .3 + i * .06, .3); d.visible = k > 0; });
  const dirty = t < K.e2 + .6;
  for (let i = 0; i < 26; i++) { const ph = (t * .5 + i / 26) % 1; const p = MAINC.getPoint(ph); setP(FLOWP, i, p.x, p.y, p.z, MAIN.visible, 1); } FLOWP.instanceMatrix.needsUpdate = true; FLOWP.material.color.set(dirty ? 0x8a6a3a : 0x3aa0ff);
  const off = inn(t, K.e5 - .2, K.e5 + 1.2) && false; const drip = t > K.e3 + .8 && !off;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.5 + i * .137) % 1; let x, z, v; if (randHoles) { const h = RANDH[i % RANDH.length]; x = h.position.x; z = h.position.z; v = true; } else if (drip) { const d = DRIPPERS[i % 15]; x = d.position.x; z = d.position.z; v = true; } else { const d = RANDH[i % RANDH.length]; x = d.position.x; z = d.position.z; v = inn(t, K.p2 + .3, K.e2 + .6) && i % 4 === 0; } setP(DROP, i, x, .18 - ph * .05, z + ph * .1, v, 1); } DROP.instanceMatrix.needsUpdate = true;
  // plantas
  PL.forEach((p, i) => { const dry = (randHoles && p.userData.c % 2 === 0) || inn(t, K.p4 + .5, K.e4 + .6) && !(t > K.e4); p.userData.m.color.set(dry ? 0x9a8a4a : 0x3f9b4b); const gs = 1 + P(t, K.felic - 2, 2) * .4; p.scale.set(gs, gs * (dry ? .75 : 1), gs); });
  PUDS.forEach((p, i) => { const flood = (randHoles && i % 2 === 1) || inn(t, K.p5 + .5, K.e5); p.visible = flood || (t < K.e1 + .3 && t > K.p1); p.scale.setScalar(Math.max(.01, Math.min(1, flood ? P(t, randHoles ? K.p3 + .5 : K.p5 + .5, 1) : P(t, K.p1, 1.5)))); });
  MULCH.forEach((m, i) => { const k = P(t, K.e4 + .3 + i * .06, .3); m.visible = k > 0; m.scale.setScalar(Math.max(.01, k)); });
  for (let i = 0; i < 24; i++) { const ph = (t * .5 + i / 24) % 1; const p = PL[i % 15]; setP(STEAM, i, p.position.x + Math.sin(i) * .15, .16 + ph * .8, p.position.z + Math.cos(i) * .15, inn(t, K.p4 + .3, K.e4 + .5), .5 + ph); } STEAM.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 20; i++) { const ph = (t * .9 + i / 20) % 1; setP(RAYS, i, -1 + (i % 5) * .6 + ph * 1, 4 - ph * 3.6, -.8 + Math.floor(i / 5) * .5, inn(t, K.p4, K.e4 + .5), 1, .3); } RAYS.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.p3 + .3, K.p3 + 1.5) || inn(t, K.p5 + .3, K.p5 + 1.5) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(-1.1, 0, 1.6); RAI.rotation.y = .3; RAI.visible = t < K.e1 - .3 || t > K.p5 - .3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : hoseOn ? { brazoD: 1.6, brazoI: -1.2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['TU PROPIO', 'HUERTO'], 540, Y, 116); label(t, K.p1, K.e1 - .3, ['CON MANGUERA', 'SE PIERDE LA MITAD'], 540, Y, 86);
  label(t, K.e1, K.p2 - .3, ['TANQUE EN ALTO', 'BAJA SOLA'], 540, Y, 100); label(t, K.p2, K.e2 - .3, ['EL SUCIO', 'TAPA LOS HUECOS'], 540, Y, 100);
  label(t, K.e2, K.luego - .3, ['FILTRO', 'A LA SALIDA'], 540, Y, 116); label(t, K.luego, K.p3 - .3, ['MANGUERA PRINCIPAL', '+ UNA POR FILA'], 540, Y, 80);
  label(t, K.p3, K.e3 - .3, ['HUECOS AL AZAR', '= AHOGADAS Y SECAS'], 540, Y, 82); label(t, K.e3, K.p4 - .3, ['UN GOTERO', 'POR PLANTA'], 540, Y, 108);
  label(t, K.p4, K.e4 - .3, ['EL SOL', 'LA EVAPORA'], 540, Y, 112); label(t, K.e4, K.p5 - .3, ['HOJAS SECAS', 'O PAJA ENCIMA'], 540, Y, 100);
  label(t, K.p5, K.e5 - .3, ['¿TE OLVIDAS?', 'SE INUNDA'], 540, Y, 108); label(t, K.e5, K.felic - .3, ['TEMPRANO', 'O TEMPORIZADOR'], 540, Y, 100);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Qué tienes sembrado en tu patio?', ['Verduras', 'Nada aún'], 1320);
}
