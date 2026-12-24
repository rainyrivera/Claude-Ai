// ================= RAI TÉCNICO · DIVIDIR UN CUARTO CON TABLAROCA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['privacidad', 'bloques', 'tablaroca', 'riel', 'postes', 'cuarenta', 'escucha', 'lana', 'aislante', 'placas', 'cinta', 'pasta', 'pintas', 'tele', 'refuerzo', 'madera'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero hacer una pared'), e1: Q('Entonces haces una pared'), p2: Q('Pero el riel solo'), e2: Q('Entonces metes postes'), p3: Q('Pero si dejas'), e3: Q('Entonces lo rellenas'), placas: Q('Ahora atornillas'), p4: Q('Pero se ven'), e4: Q('Entonces les pones cinta'), p5: Q('Pero si quieres colgar'), e5: Q('Entonces antes de cerrar'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const RH = 2.6, Z0 = -2.3, Z1 = 2.1, NS = 11;
// ---------- cuarto ----------
{ const fl = box(6.4, .1, 5.2, lp(0xb08a5e)); fl.position.set(0, -.05, -.1); add(fl); const bw = box(6.4, RH, .2, lp(0xe9dcc6)); bw.position.set(0, RH / 2, -2.5); add(bw); const lw = box(.2, RH, 5.2, lp(0xdccdb4)); lw.position.set(-3.2, RH / 2, -.1); add(lw);
  const cl = box(6.4, .1, 5.2, lp(0xf4f1ea)); cl.position.set(0, RH + .05, -.1); cl.visible = false; add(cl);
  [[-1.7, 0xe25a5a], [1.7, 0x6c93b8]].forEach(([x, c]) => { const b = box(1.1, .45, 1.9, lp(0xf2f2f2)); b.position.set(x, .25, -1.3); add(b); const bl = box(1.1, .08, 1.3, lp(c)); bl.position.set(x, .5, -1); add(bl); const pl = rbox(.7, .14, .35, .06, lp(0xffffff)); pl.position.set(x, .55, -2.05); add(pl); }); }
const MET = lp(0xc8ccd2, { metalness: .6, roughness: .35 });
const TRF = add(box(.1, .04, Z1 - Z0, MET)); TRF.position.set(0, .02, (Z0 + Z1) / 2); const TRC = add(box(.1, .04, Z1 - Z0, MET)); TRC.position.set(0, RH - .02, (Z0 + Z1) / 2);
const STUDS = []; for (let i = 0; i < NS; i++) { const s = add(box(.09, RH - .08, .05, MET)); s.position.set(0, RH / 2, Z0 + .05 + i * .4); STUDS.push(s); }
const WOOLM = lp(0xf2d36a, { roughness: 1 }); const WOOL = []; for (let i = 0; i < NS - 1; i++) { const w = add(box(.08, RH - .12, .34, WOOLM)); w.position.set(0, RH / 2, Z0 + .25 + i * .4); WOOL.push(w); }
const BACK = add(box(.08, .35, .74, lp(0xc8893c))); BACK.position.set(0, 1.35, -.45);
const BM = lp(0xf4f4f0, { roughness: .9, transparent: true }); const BOARDS = [];
[1, -1].forEach(sd => { for (let i = 0; i < 4; i++) { const b = add(box(.025, RH - .04, 1.1, BM)); b.position.set(sd * .07, RH / 2, Z0 + .55 + i * 1.1); b.userData.sd = sd; b.userData.i = i; BOARDS.push(b); } });
const SEAMS = []; for (let i = 1; i < 4; i++) { const s = add(box(.006, RH - .1, .1, lp(0xffffff))); s.position.set(.085, RH / 2, Z0 + i * 1.1); SEAMS.push(s); }
const SCR = parts(36, new THREE.MeshBasicMaterial({ color: 0x555a60 }), .015);
const GHOST = add(new THREE.Group()); { const gm = new THREE.MeshStandardMaterial({ color: 0xff4d61, transparent: true, opacity: .55, depthWrite: false }); for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) { const b = box(.18, .19, .4, gm); b.position.set(0, .1 + r * .2, Z0 + .2 + c * .42 + (r % 2) * .2); GHOST.add(b); } }
const FALL = add(box(.025, RH - .04, 1.1, lp(0xf4f4f0))); FALL.position.set(.07, RH / 2, 0);
const WAVES = []; for (let i = 0; i < 4; i++) { const w = add(M(new THREE.TorusGeometry(.3, .02, 6, 30), new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true }), false)); w.rotation.y = Math.PI / 2; WAVES.push(w); }
const TV = add(new THREE.Group()); { const f = box(.05, .6, 1, lp(0x111111)); TV.add(f); const sc = box(.01, .52, .92, new THREE.MeshBasicMaterial({ color: 0x2b7bd5 })); sc.position.x = .03; TV.add(sc); } TV.position.set(.12, 1.4, -.45);
const DUST = parts(20, new THREE.MeshBasicMaterial({ color: 0xffffff }), .02), CRK = parts(10, new THREE.MeshBasicMaterial({ color: 0x222222 }), .02, new THREE.BoxGeometry(.005, .05, .005));
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(.85);
// ---------- tomas ----------
const WIDE = [[4.8, 2.8, 5], [4.3, 2.6, 4.4], [0, 1.2, -.3], [0, 1.2, -.3]], CLOSE = [[2.2, 1.7, 2.4], [1.9, 1.6, 2], [0, 1.3, -.4], [0, 1.3, -.4]], FRONT = [[.4, 1.8, 5.4], [.3, 1.7, 4.8], [0, 1.2, -.5], [0, 1.2, -.5]];
SHOTS = [
  [0, K.e1 - .3, ...FRONT],
  [K.e1 - .3, K.p3 - .3, ...WIDE],
  [K.p3 - .3, K.placas - .3, ...CLOSE],
  [K.placas - .3, K.p5 - .3, ...WIDE],
  [K.p5 - .3, K.felic - .3, ...CLOSE],
  [K.felic - .3, END, [4.6, 2.8, 5.4], [5.2, 3.2, 6.4], [0, 1.2, -.3], [0, 1.2, -.3]]
];
function animWorld(t) {
  sunAt(0, 1, 0, 6); hemi.intensity = 1.1;
  GHOST.visible = inn(t, K.p1, K.e1 - .2); GHOST.scale.y = Math.max(.01, P(t, K.p1 + .2, 1.2));
  const tr = P(t, K.e1 + .8, .6); TRF.visible = TRC.visible = tr > 0; TRF.scale.z = TRC.scale.z = Math.max(.01, tr);
  const fl = inn(t, K.p2, K.e2 + .2); FALL.visible = fl; const fk = eout(P(t, K.p2 + .5, .9)); FALL.rotation.z = -fk * 1.45; FALL.position.set(.07 + Math.sin(fk * 1.45) * (RH / 2), Math.cos(fk * 1.45) * (RH / 2), 0);
  STUDS.forEach((s, i) => { const k = P(t, K.e2 + .2 + i * .12, .35); s.visible = k > 0; s.scale.y = Math.max(.01, k); s.position.y = RH / 2 * s.scale.y + .04; });
  WOOL.forEach((w, i) => { const k = P(t, K.e3 + .2 + i * .1, .4); w.visible = k > 0; w.scale.set(1, 1, Math.max(.01, k)); });
  // placas
  const reveal = inn(t, K.e5, K.felic - .4);
  BOARDS.forEach(b => { const k = P(t, K.placas + .2 + b.userData.i * .25 + (b.userData.sd < 0 ? 1.2 : 0), .45); b.visible = k > 0; b.position.x = b.userData.sd * (.07 + (1 - eout(k)) * .8); });
  BM.opacity = reveal && P(t, K.e5, .4) < 1 ? .25 : reveal ? (t > K.e5 + 2.6 ? 1 : .25) : 1;
  const painted = P(t, K.e4 + 2.4, 1); BM.color.set(0xf4f4f0).lerp(new THREE.Color(0xa8d4e6), painted);
  SEAMS.forEach(s => { s.visible = t > K.e4 + .3 && painted < 1; });
  for (let i = 0; i < 36; i++) { const c = i % 4, r = Math.floor(i / 4); setP(SCR, i, .087, .25 + r * .27, Z0 + .1 + c * 1.1 + (c ? 0 : 0) + (i % 2) * .0 + .02, inn(t, K.placas + 1, K.e4 + 1.6), 1); } SCR.instanceMatrix.needsUpdate = true;
  BACK.visible = t > K.e5 + .4; BACK.scale.y = Math.max(.01, P(t, K.e5 + .4, .5));
  const tvOn = inn(t, K.p5, K.e5 - .1) || t > K.e5 + 2.6; TV.visible = tvOn; const sag = inn(t, K.p5 + .5, K.e5) ? Math.min(1, P(t, K.p5 + .5, 1)) : 0; TV.position.y = 1.4 - sag * .2; TV.rotation.z = -sag * .25;
  for (let i = 0; i < 10; i++) setP(CRK, i, .09, 1.6 - i * .03, -.95 + i * .1, sag > .3, 1, i * .4); CRK.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 20; i++) { const ph = (t * 1 + i / 20) % 1; setP(DUST, i, .2 + ph * .4, 1 + Math.sin(i * 2) * .6, -1 + (i * .37 % 1) * 2, inn(t, K.e4 + 1.4, K.e4 + 2.4), 1); } DUST.instanceMatrix.needsUpdate = true;
  // sonido
  const snd = inn(t, K.p3, K.e3 + 1.2); WAVES.forEach((w, i) => { const ph = (t * .7 + i / 4) % 1; const blocked = t > K.e3 + .6; w.visible = snd; w.position.set(-1.4 + ph * (blocked ? 1.4 : 2.8), 1.3, -.6); w.scale.setScalar(.6 + ph * 1.2); w.material.opacity = (1 - ph) * (blocked && ph > .48 ? 0 : 1); });
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.p2 + .4, K.p2 + 1.6) || inn(t, K.p5 + .4, K.p5 + 1.6) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > K.felic - .3 ? 1.6 : .95, 0, t > K.felic - .3 ? 1.3 : 1.2); RAI.rotation.y = t > K.felic - .3 ? .5 : -.2; RAI.visible = t < K.e1 - .3 || t > K.felic - .3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['UN CUARTO', 'SIN PRIVACIDAD'], 540, Y, 104); label(t, K.p1, K.e1 - .3, ['BLOQUES: CARO', 'SUCIO Y PESADO'], 540, Y, 92);
  label(t, K.e1, K.p2 - .3, ['RIEL EN EL PISO', 'Y EN EL TECHO'], 540, Y, 92); label(t, K.p2, K.e2 - .3, ['SOLO EL RIEL', 'NO AGUANTA'], 540, Y, 104);
  label(t, K.e2, K.p3 - .3, ['POSTES', 'CADA 40 CM'], 540, Y, 116); label(t, K.p3, K.e3 - .3, ['HUECO VACÍO', '= SE ESCUCHA TODO'], 540, Y, 88);
  label(t, K.e3, K.placas - .3, ['LANA', 'AISLANTE'], 540, Y, 120); label(t, K.placas, K.p4 - .3, ['PLACAS', 'DE LOS DOS LADOS'], 540, Y, 100);
  label(t, K.p4, K.e4 - .3, ['SE VEN UNIONES', 'Y TORNILLOS'], 540, Y, 96); label(t, K.e4, K.p5 - .3, ['CINTA + PASTA', 'LIJA Y PINTURA'], 540, Y, 92);
  label(t, K.p5, K.e5 - .3, ['LA PLACA SOLA', 'NO AGUANTA LA TELE'], 540, Y, 86); label(t, K.e5, K.felic - .3, ['REFUERZO', 'DE MADERA ADENTRO'], 540, Y, 94);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Con quién compartes cuarto?', ['Hermanos', 'Pareja'], 1320);
}
