// ================= RAI TÉCNICO · WIFI EN TODA LA CASA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['router', 'wifi', 'centro', 'microondas', 'espejos', 'metal', 'pecera', 'repetidor', 'contraseña', 'señal'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero en el cuarto'), pus: Q('Pusiste el router'), e1: Q('Entonces lo subes'), bomb: Q('La señal sale'), p2: Q('Pero ahora se corta'), e2: Q('Entonces lo alejas'), agua: Q('El agua y el metal'), p3: Q('Pero el patio'), e3: Q('Entonces le pones'), nod: Q('No donde ya'), p4: Q('Pero el internet sigue'), e4: Q('Entonces revisas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
// ---------- casa de dos pisos en corte ----------
const HW = 14, HD = 9, FH = 3.6;
const G1 = add(box(HW, .2, HD, lp(0xd8c4a0))); G1.position.set(0, .1, 0);
const BK = add(box(HW, FH * 2, .3, lp(0xefe3c8))); BK.position.set(0, FH, -HD / 2);
const LWL = add(box(.3, FH * 2, HD, lp(0xe6d6b2))); LWL.position.set(-HW / 2, FH, 0); const RWL = add(box(.3, FH * 2, HD, lp(0xe6d6b2))); RWL.position.set(HW / 2, FH, 0);
const SLAB = add(box(HW, .3, HD, lp(0xcfc6b4))); SLAB.position.set(0, FH, 0);
const PART = add(box(.25, FH, HD, lp(0xe6d6b2))); PART.position.set(3.6, FH / 2, 0);
const STAIR = add(new THREE.Group()); for (let i = 0; i < 8; i++) { const s = box(1.4, .45, .5, lp(0x9a6b42)); s.position.set(-5.6, .22 + i * .45, 3.4 - i * .5); STAIR.add(s); }
const GARD = add(box(10, .1, 12, 0x8fcf6a)); GARD.position.set(HW / 2 + 5, .05, 0); tree(15, -3, 1.2);
// muebles
const TVU = add(rbox(2.6, 1.5, .12, .04, lp(0x16181f))); TVU.position.set(-4.6, 1.8, -4.2);
const TVST = add(rbox(3, .8, .8, .06, lp(0x7a5230))); TVST.position.set(-4.6, .5, -3.9);
const SHELF = add(rbox(1.4, .12, .8, .03, lp(0x9a6b42))); SHELF.position.set(0, 2.6, -4.1);
const MICRO = add(rbox(1.2, .7, .8, .06, lp(0xe9edf3))); MICRO.position.set(1.6, 1.9, -3.9); const MCT = add(rbox(2.4, 1.5, 1, .04, lp(0xd9dde4))); MCT.position.set(1.6, .75, -3.9);
const MIRROR = add(box(1.2, 2, .05, lp(0xdff3ff, { metalness: .9, roughness: .05 }))); MIRROR.position.set(-1.4, 2.4, -4.3);
const FISH = add(new THREE.Group()); { const g = box(1.6, 1, .7, lp(0x6fb8ff, { transparent: true, opacity: .5 })); g.position.y = 1.5; const st = box(1.6, 1, .7, lp(0x2c3245)); st.position.y = .5; FISH.add(g, st); } FISH.position.set(-1.6, 0, -3.8);
const BED = add(rbox(2.4, .7, 3.2, .1, lp(0xf4f4f4))); BED.position.set(5.6, .45, -1.6);
const DESK2 = add(rbox(2, .9, 1, .06, lp(0x9a6b42))); DESK2.position.set(4, FH + .6, -3.4);
// router + repetidor
const ROUT = add(new THREE.Group()); { const b = rbox(.9, .22, .6, .05, lp(0x1d1f25)); ROUT.add(b); [-.3, 0, .3].forEach(x => { const a = cyl(.03, .03, .6, lp(0x1d1f25), 6); a.position.set(x, .4, -.25); ROUT.add(a); }); ROUT.userData.led = sph(.05, new THREE.MeshBasicMaterial({ color: 0x35d39a })); ROUT.userData.led.position.set(.3, .05, .31); ROUT.add(ROUT.userData.led); }
const REP = add(new THREE.Group()); { const b = rbox(.45, .55, .2, .05, lp(0xf4f4f4)); const a = cyl(.03, .03, .4, lp(0xf4f4f4), 6); a.position.set(.15, .45, 0); REP.add(b, a); } REP.position.set(-5.6, FH + 1.4, -.6);
// señal: anillos que se expanden
const RINGM = new THREE.MeshBasicMaterial({ color: 0x35d39a, transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false });
const RINGS = [0, 1, 2, 3].map(() => { const r = add(M(new THREE.RingGeometry(.9, 1, 56), RINGM.clone(), false)); r.rotation.x = -Math.PI / 2; return r; });
const RRINGS = [0, 1, 2].map(() => { const r = add(M(new THREE.RingGeometry(.88, 1, 48), new THREE.MeshBasicMaterial({ color: 0x6cc4ff, transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false }), false)); r.rotation.x = -Math.PI / 2; return r; });
// celulares (barras de señal)
const PHT = [0, 1, 2].map(() => canvasTex(96, 160)); const PHONES = PHT.map((c, i) => { const p = add(new THREE.Group()); const b = rbox(.5, .85, .06, .06, lp(0x14161f)); const s = M(new THREE.PlaneGeometry(.42, .72), new THREE.MeshBasicMaterial({ map: c.tx, toneMapped: false }), false); s.position.z = .035; p.add(b, s); return p; });
PHONES[0].position.set(5.6, 1.6, -.2); PHONES[1].position.set(4, FH + 1.6, -2.8); PHONES[2].position.set(10, 1.6, 1);
function drawPh(i, bars) { const x = PHT[i].x; x.fillStyle = '#0d1730'; x.fillRect(0, 0, 96, 160); for (let b = 0; b < 4; b++) { x.fillStyle = b < bars ? '#35d39a' : '#3a4152'; x.fillRect(14 + b * 18, 110 - b * 22, 12, 30 + b * 22); } x.fillStyle = bars ? '#35d39a' : '#ff4d61'; x.font = '900 18px M'; x.textAlign = 'center'; x.fillText(bars ? 'WIFI' : 'SIN', 48, 24); PHT[i].tx.needsUpdate = true; }
const INTR = [0, 1, 2].map(() => add(texPlane(.6, .6, 64, 64, (x) => { x.fillStyle = '#ff4d61'; x.beginPath(); x.arc(32, 22, 14, 0, 6.29); x.fill(); x.fillRect(12, 38, 40, 24); })));
const LOCK = add(texPlane(.9, .9, 90, 90, (x) => { x.strokeStyle = '#ffd23a'; x.lineWidth = 9; x.beginPath(); x.arc(45, 38, 18, Math.PI, 0); x.stroke(); x.fillStyle = '#ffd23a'; x.fillRect(18, 38, 54, 42); }));
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const WV = [[.6, 2.5, 13], [0, 2.4, 12], [-.5, 1.9, -2], [-.5, 1.9, -2]];
SHOTS = [
  [0, K.p1 - .3, ...WV],
  [K.p1 - .3, K.pus, [7, 3, 6], [6.6, 2.8, 5.4], [5.6, 1.4, -1], [5.6, 1.4, -1]],
  [K.pus, K.e1 - .3, [-2.6, 2, 4], [-3, 1.8, 3.4], [-4.8, .6, -3.6], [-4.8, .6, -3.6]],
  [K.e1 - .3, K.p2 - .3, ...WV],
  [K.p2 - .3, K.p3 - .3, [2.4, 3.4, 5], [2, 3.2, 4.4], [.6, 2.3, -3.8], [.4, 2.3, -3.8]],
  [K.p3 - .3, K.p4 - .3, [6, 9, 16], [5, 8.4, 15], [1, 3.6, -.6], [0, 3.8, -.6]],
  [K.p4 - .3, K.felic - .3, [1.4, 2.6, 5.5], [1.1, 2.5, 4.8], [-.2, 2.8, -1.2], [-.2, 2.8, -1.2]],
  [K.felic - .3, END, [.6, 2.5, 13], [1.4, 2.8, 14.5], [-.5, 1.9, -2], [-.5, 1.9, -2]]
];
function animWorld(t) {
  sunAt(0, 0, 0, 20);
  const up = t > K.e1 - .2, moved = t > K.e2 - .2; const rp = !up ? V(-4.6, .95, -3.6) : moved ? V(-.2, 2.8, -1.2) : V(0, 2.78, -4.1); ROUT.position.copy(rp);
  SHELF.position.copy(moved ? V(-.2, 2.62, -1.2) : V(0, 2.6, -4.1)); MICRO.position.x = 1.6; FISH.visible = true;
  const micro = inn(t, K.p2 + .3, K.e2); MICRO.children ? 0 : 0; MICRO.material.emissive = new THREE.Color(0xffb02a); MICRO.material.emissiveIntensity = micro ? .5 : 0;
  let R = !up ? 4 : micro ? 3 + Math.sin(t * 20) * .5 : 8.5; if (inn(t, K.p3, K.e3)) R = 8.5;
  RINGS.forEach((r, i) => { const ph = (t * .45 + i / 4) % 1; r.position.copy(rp); r.scale.setScalar(.3 + ph * R); r.material.opacity = (1 - ph) * .8; r.material.color.set(micro ? 0xff4d61 : 0x35d39a); });
  const rep = t > K.e3 - .2; REP.visible = rep; RRINGS.forEach((r, i) => { const ph = (t * .45 + i / 3) % 1; r.visible = rep; r.position.copy(REP.position); r.scale.setScalar(.3 + ph * 7); r.material.opacity = (1 - ph) * .8; });
  drawPh(0, !up ? 0 : micro ? 1 : 3); drawPh(1, rep ? 4 : up ? 1 : 0); drawPh(2, rep ? 3 : 0);
  // intrusos / candado
  const intr = inn(t, K.p4, K.e4 + 2); INTR.forEach((m, i) => { m.visible = intr; m.position.set(rp.x - 1.2 + i * 1.2, rp.y + 1.4 + Math.sin(t * 3 + i) * .1, rp.z + .6); }); LOCK.visible = t > K.e4 + 1.5 && t < K.felic; LOCK.position.set(rp.x, rp.y + 1.3, rp.z + .6);
  ROUT.userData.led.material.color.set(Math.floor(t * 4) % 2 ? 0x35d39a : 0x1a6e4f);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const top = inn(t, K.p3, K.p4); RAI.position.set(top ? -3.4 : t > K.felic - .3 || t < K.p1 ? 1.8 : 5.2, top ? FH + .15 : 0, top ? .8 : t > K.felic - .3 || t < K.p1 ? 1 : 2.5); RAI.rotation.y = -.3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['¿WIFI EN TODA', 'LA CASA?'], 540, 1060, 96); label(t, K.p1, K.pus - .2, ['SIN SEÑAL'], 540, 1060, 104); label(t, K.pus, K.e1 - .3, ['EN UNA ESQUINA', 'Y EN EL PISO'], 540, 1060, 84);
  label(t, K.e1, K.p2 - .3, ['ALTO Y EN', 'EL CENTRO'], 540, 1060, 100); label(t, K.p2, K.e2 - .3, ['EL MICROONDAS', 'INTERFIERE'], 540, 1060, 86);
  label(t, K.e2, K.p3 - .3, ['LEJOS DE: MICROONDAS,', 'ESPEJOS, METAL, PECERA'], 540, 1060, 64); label(t, K.p3, K.e3 - .3, ['SEGUNDO PISO', 'Y PATIO SIN SEÑAL'], 540, 1060, 80);
  label(t, K.e3, K.p4 - .3, t < K.nod ? ['REPETIDOR A', 'MITAD DE CAMINO'] : ['NO DONDE YA', 'NO LLEGA'], 540, 1060, 84);
  label(t, K.p4, K.e4 - .3, ['¿QUIÉN ESTÁ', 'CONECTADO?'], 540, 1060, 92); label(t, K.e4, K.felic - .3, ['NUEVA CONTRASEÑA', '+ REINICIAR'], 540, 1060, 82);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Dónde no te llega el wifi?', ['Cuarto', 'Patio'], 1320);
}
