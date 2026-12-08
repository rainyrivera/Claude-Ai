// ================= RAI TÉCNICO · NEVERA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · revisa el manual de tu nevera';
const KEYS = ['nevera', 'pared', 'condensador', 'calor', 'grados', 'congelador', 'hielo', 'papel', 'goma', 'aire', 'espacio'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero la pegaste'), cond: Q('Detrás está el condensador'), e1: Q('Entonces la separas'), p2: Q('Pero la leche'), e2: Q('Entonces le pones'), p3: Q('Pero ahora el congelador'), e3: Q('Entonces haces la prueba'), hoja: Q('Si la hoja sale'), p4: Q('Pero la llenaste'), e4: Q('Entonces dejas espacio'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 14, 10, 7, '#f1e6cf', '#ffffff', 0xd8c4a0);
// ---------- nevera en corte ----------
const FW = 2.4, FHh = 4.6, FD = 2;
const FRIG = add(new THREE.Group()); const BODY = lp(0xf2f4f8), INNER = lp(0xe6ecf4);
{ const back = box(FW, FHh, .1, lp(0xf2f4f8, { transparent: true, opacity: .3, depthWrite: false })); back.position.set(0, FHh / 2, -FD / 2); const l = box(.1, FHh, FD, BODY); l.position.set(-FW / 2, FHh / 2, 0); const r = box(.1, FHh, FD, lp(0xf2f4f8, { transparent: true, opacity: .3, depthWrite: false })); r.position.set(FW / 2, FHh / 2, 0); const tp = box(FW, .1, FD, BODY); tp.position.set(0, FHh, 0); const bt = box(FW, .3, FD, BODY); bt.position.set(0, .15, 0); const sep = box(FW, .14, FD, BODY); sep.position.set(0, 3.3, 0); FRIG.add(back, l, r, tp, bt, sep);
  [1.2, 2.2].forEach(y => { const s = box(FW - .2, .04, FD - .2, lp(0xbfe6ff, { transparent: true, opacity: .6 })); s.position.set(0, y, 0); FRIG.add(s); });
  for (let i = 0; i < 7; i++) { const c = box(FW - .2, .05, .05, lp(0x1d1f25)); c.position.set(0, .5 + i * .55, -FD / 2 - .15); FRIG.add(c); } const cv = box(.05, 3.6, .05, lp(0x1d1f25)); cv.position.set(0, 2.2, -FD / 2 - .15); FRIG.add(cv); }
const DOOR = new THREE.Group(); { const d = box(FW, 3.1, .12, BODY); d.position.set(FW / 2, 1.65, 0); const g = box(FW - .1, 3, .04, lp(0x9aa0aa)); g.position.set(FW / 2, 1.65, -.07); DOOR.add(d, g); DOOR.userData.gasket = g; } DOOR.position.set(-FW / 2, 0, FD / 2); FRIG.add(DOOR);
const DISPT = canvasTex(160, 80); const DISP = M(new THREE.PlaneGeometry(.8, .4), new THREE.MeshBasicMaterial({ map: DISPT.tx, toneMapped: false }), false); DISP.position.set(.4, 4, FD / 2 + .01); FRIG.add(DISP);
// comida
const LECHE = add(new THREE.Group()); { const b = rbox(.4, .7, .4, .04, lp(0xffffff)); const c = box(.42, .2, .42, lp(0x3a7bd5)); c.position.y = .2; LECHE.add(b, c); }
const BOXES = []; for (let i = 0; i < 9; i++) { const b = add(rbox(.6, .5, .6, .05, lp([0xff7a1a, 0x35d39a, 0xffd23a, 0xa98bff, 0xff4d61][i % 5]))); BOXES.push(b); }
const FROST = add(rbox(FW - .3, .9, FD - .4, .1, lp(0xffffff, { roughness: .4 })));
const PAPER = add(box(.6, .8, .02, lp(0xffffff)));
// partículas
const HEAT = parts(30, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .08), COLD = parts(30, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .07), WARM = parts(20, new THREE.MeshBasicMaterial({ color: 0xffb02a }), .06);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
function drawDisp(f, z) { const x = DISPT.x; x.fillStyle = '#0d1730'; x.fillRect(0, 0, 160, 80); x.font = '900 28px M'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = f > 5 ? '#ff4d61' : '#35d39a'; x.fillText(f + '°', 50, 40); x.fillStyle = '#6cc4ff'; x.fillText(z + '°', 115, 40); DISPT.tx.needsUpdate = true; }
// ---------- tomas ----------
const WV = [[2.6, 4.6, 13], [1.8, 4.2, 11.5], [0, 2.4, -2.6], [0, 2.4, -2.6]], SIDE = [[5, 3.8, 4.5], [4.6, 3.6, 4], [-.4, 2.2, -4.5], [-.4, 2.2, -4.5]], IN = [[1.6, 3.4, 4.6], [1.3, 3.2, 4], [0, 2.4, -3], [0, 2.4, -3]];
SHOTS = [
  [0, K.p1 - .3, ...WV],
  [K.p1 - .3, K.e1 + 2, ...SIDE],
  [K.e1 + 2, K.e2 - .3, ...IN],
  [K.e2 - .3, K.p3 - .3, [.4, 4.4, 3.6], [.4, 4.2, 3], [.4, 3.9, -2], [.4, 3.9, -2]],
  [K.p3 - .3, K.e3 - .3, [1.2, 4.4, 4], [1, 4.2, 3.4], [0, 3.8, -3], [0, 3.8, -3]],
  [K.e3 - .3, K.p4 - .3, [2.6, 2.8, 3.4], [2.3, 2.6, 2.8], [1.1, 2.2, -1.6], [1.1, 2.2, -1.6]],
  [K.p4 - .3, K.felic - .3, ...IN],
  [K.felic - .3, END, [2.6, 4.6, 13], [3.4, 5.4, 15], [0, 2.4, -2.6], [0, 2.4, -2.6]]
];
function animWorld(t) {
  sunAt(0, 0, 0, 16);
  const sep = t > K.e1 - .2; FRIG.position.set(0, 0, sep ? -2.6 - P(t, K.e1 - .2, .8) * 0 : -3.65); if (sep) FRIG.position.z = -3.65 + Math.min(1, P(t, K.e1 - .2, .8)) * .9;
  // puerta: abierta salvo en la prueba del papel
  const closed = inn(t, K.e3 + .3, K.p4 - .3); DOOR.rotation.y = closed ? 0 : -1.9;
  const leak = inn(t, K.hoja, K.p4); DOOR.userData.gasket.material.color.set(leak ? 0xff4d61 : 0x9aa0aa);
  PAPER.visible = inn(t, K.e3, K.p4 - .2); const pp = P(t, K.hoja + .3, 1); PAPER.position.set(FW / 2 + .02 + pp * .6, 2.2, FRIG.position.z + FD / 2 + .05); PAPER.rotation.y = Math.PI / 2;
  // temperatura
  const fT = t < K.e2 ? (t > K.p2 - .3 ? 9 : 7) : 4, zT = t < K.e2 ? -8 : -18; drawDisp(fT, zT);
  // leche que se daña
  LECHE.position.set(-.6, 1.24, FRIG.position.z); LECHE.children[0].material.color.set(inn(t, K.p2, K.e2) ? 0xd8e0a0 : 0xffffff);
  // hielo en el congelador
  const fr = inn(t, K.p3, K.e3 + 2) ? Math.min(1, P(t, K.p3, 1.5)) : 0; FROST.visible = fr > 0; FROST.scale.set(1, Math.max(.05, fr), 1); FROST.position.set(0, 3.42 + .45 * fr, FRIG.position.z);
  // llena de cosas → espacio
  const full = inn(t, K.p4, K.e4 + .3); BOXES.forEach((b, i) => { const sp = full ? .62 : .9; b.visible = full || i % 3 === 0; b.position.set(-.8 + (i % 3) * sp, i < 3 ? .58 : i < 6 ? 1.48 : 2.48, FRIG.position.z + .2); });
  // calor del condensador
  const hot = inn(t, K.p1, K.e1 + 1); for (let i = 0; i < 30; i++) { const ph = (t * .8 + i / 30) % 1; setP(HEAT, i, -1 + (i % 6) * .4, .5 + ph * 4, FRIG.position.z - FD / 2 - .2, hot || (t > K.e1 + 1 && t < K.e1 + 4 && i % 2 === 0), 1); } HEAT.instanceMatrix.needsUpdate = true;
  // aire frío circulando
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1, a = ph * 6.28; const blocked = full && i % 2; setP(COLD, i, Math.cos(a) * .9, 1.8 + Math.sin(a) * (blocked ? .3 : 1.2), FRIG.position.z + .3, t > K.e2 && !inn(t, K.e3, K.p4 - .3), 1); } COLD.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 20; i++) { const ph = (t * .7 + i / 20) % 1; setP(WARM, i, FW / 2 + .4 - ph * .6, 1.6 + (i % 5) * .2, FRIG.position.z + FD / 2 + .1, leak, 1); } WARM.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const sd = inn(t, K.p1 - .3, K.e1 + 2); RAI.position.set(sd ? -3 : t > K.felic - .3 || t < K.p1 ? 2.8 : 3.6, 0, sd ? -1.2 : t > K.felic - .3 || t < K.p1 ? -.6 : -1.4); RAI.rotation.y = sd ? .9 : -.5;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['¿COMIDA', 'FRÍA?'], 540, 1060, 104); label(t, K.p1, K.cond - .2, ['PEGADA A', 'LA PARED'], 540, 1060, 100); label(t, K.cond, K.e1 - .3, ['EL CONDENSADOR', 'BOTA EL CALOR'], 540, 1060, 82);
  label(t, K.e1, K.p2 - .3, ['DÉJALE ESPACIO', 'ATRÁS Y A LOS LADOS'], 540, 1060, 76);
  label(t, K.p2, K.e2 - .3, ['LA LECHE', 'SE DAÑA'], 540, 1060, 100); label(t, K.e2, K.p3 - .3, ['NEVERA ≈ 4 °C', 'CONGELADOR −18 °C'], 540, 1060, 80);
  label(t, K.p3, K.e3 - .3, ['¿HIELO EN EL', 'CONGELADOR?'], 540, 1060, 92); label(t, K.e3, K.p4 - .3, t < K.hoja ? ['PRUEBA DEL', 'PAPEL'] : ['SI SALE FÁCIL,', 'LA GOMA NO SELLA'], 540, 1060, 86);
  label(t, K.p4, K.e4 - .3, ['EL FRÍO NO', 'CIRCULA'], 540, 1060, 100); label(t, K.e4, K.felic - .3, ['DEJA ESPACIO', 'ENTRE LAS COSAS'], 540, 1060, 86);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu nevera está pegada a la pared?', ['Sí', 'No'], 1320);
}
