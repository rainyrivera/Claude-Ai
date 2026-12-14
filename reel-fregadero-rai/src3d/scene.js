// ================= RAI TÉCNICO · FREGADERO TAPADO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · pon una cubeta antes de abrir el sifón';
const KEYS = ['fregadero', 'grasa', 'aceite', 'basura', 'rejilla', 'sifón', 'mugre', 'cubeta', 'caliente', 'jabón', 'semana', 'tubo'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero el agua empieza'), tap: Q('Ahí adentro se'), ace: Q('El aceite de'), enf: Q('Pero dentro del'), e1: Q('Entonces el aceite usado'), bot: Q('y lo botas'), p2: Q('Pero el agua sigue'), e2: Q('Entonces le pones'), rest: Q('y los restos van'), p3: Q('Pero el olor'), sif: Q('Debajo hay'), e3: Q('Entonces pones una cubeta'), desen: Q('lo desenroscas'), vuel: Q('y lo vuelves'), p4: Q('Pero cómo evitas'), e4: Q('Entonces una vez'), golpe: Q('y la dejas bajar'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 12, 9, 7, '#e9f0f4', '#ffffff', 0xc99a6e);
const SX = -.6, SZ = -3.5, BOT = 2.1, TOP = 3;
const STEEL = lp(0xc8ccd2, { metalness: .7, roughness: .3 });
// ---------- mueble + tope + fregadero ----------
{ const wood = lp(0x8a5a2c), top = lp(0x2a2d35, { roughness: .4 });
  [[-3, 1.5, -3.5, .1, 2.9, 2], [3, 1.5, -3.5, .1, 2.9, 2], [0, .1, -3.5, 6, .2, 2], [0, 1.5, -4.48, 6, 2.9, .05]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, wood); b.position.set(x, y, z); add(b); });
  // tope con hueco del fregadero
  [[-2.3, TOP, -3.5, 1.4, .12, 2], [1.4, TOP, -3.5, 3.2, .12, 2], [SX, TOP, -2.7, 2.2, .12, .4], [SX, TOP, -4.3, 2.2, .12, .4]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, top); b.position.set(x, y, z); add(b); });
  // fregadero
  [[SX, BOT, SZ, 2.2, .06, 1.2], [SX - 1.08, (BOT + TOP) / 2, SZ, .06, TOP - BOT, 1.2], [SX + 1.08, (BOT + TOP) / 2, SZ, .06, TOP - BOT, 1.2], [SX, (BOT + TOP) / 2, SZ - .58, 2.2, TOP - BOT, .06], [SX, (BOT + TOP) / 2, SZ + .58, 2.2, TOP - BOT, .06]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, STEEL); b.position.set(x, y, z); add(b); });
  const ring = M(new THREE.TorusGeometry(.17, .04, 8, 18), lp(0x6b7380, { metalness: .6 })); ring.rotation.x = Math.PI / 2; ring.position.set(SX, BOT + .04, SZ); add(ring);
  // llave
  const p1 = cyl(.07, .07, 1, STEEL, 10); p1.position.set(SX, TOP + .5, SZ - .75); add(p1); const p2 = cyl(.06, .06, .7, STEEL, 10); p2.rotation.x = Math.PI / 2; p2.position.set(SX, TOP + 1, SZ - .45); add(p2); }
// ---------- tubería transparente ----------
const GLASSM = lp(0xdff4ff, { transparent: true, opacity: .32, roughness: .1, depthWrite: false });
const PA = new THREE.CatmullRomCurve3([V(SX, BOT, SZ), V(SX, 1.6, SZ), V(SX, 1.25, SZ)]);
const PU = new THREE.CatmullRomCurve3([V(SX, 1.25, SZ), V(SX, .95, SZ), V(SX + .3, .72, SZ), V(SX + .6, .95, SZ), V(SX + .6, 1.25, SZ)]);
const PC = new THREE.CatmullRomCurve3([V(SX + .6, 1.25, SZ), V(SX + .6, 1.38, SZ - .2), V(SX + .6, 1.4, SZ - .5), V(SX + .6, 1.4, -4.48)]);
const TA = add(M(new THREE.TubeGeometry(PA, 8, .15, 12), GLASSM, false)), TC = add(M(new THREE.TubeGeometry(PC, 16, .15, 12), GLASSM, false));
const UG = add(new THREE.Group()); UG.add(M(new THREE.TubeGeometry(PU, 24, .15, 12), GLASSM, false));
[[SX, 1.25, SZ], [SX + .6, 1.25, SZ]].forEach(p => { const n = cyl(.19, .19, .12, lp(0xffffff), 14); n.position.set(...p); add(n); });
// grasa dentro del tubo + mugre en el sifón
const GREASE = []; for (let i = 0; i < 12; i++) { const g = add(sph(.11, lp(0xe8c24a, { roughness: .6 }), 10)); g.userData.u = i / 12; GREASE.push(g); }
const MUD = sph(.13, lp(0x4a3a20), 10); MUD.position.set(SX + .3, .76, SZ); UG.add(MUD);
const MUD2 = sph(.1, lp(0x4a3a20), 10); MUD2.position.set(SX + .12, .82, SZ); UG.add(MUD2);
// agua en el fregadero
const POOL = add(box(2.1, 1, 1.1, lp(0x5aa8f0, { transparent: true, opacity: .55, roughness: .1, depthWrite: false })));
const FOAM = parts(30, new THREE.MeshBasicMaterial({ color: 0xffffff }), .09);
const FLOW = parts(24, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .07);
const TAPW = parts(14, new THREE.MeshBasicMaterial({ color: 0x7cc6ff }), .05);
const OIL = parts(18, new THREE.MeshBasicMaterial({ color: 0xf2c23a }), .06);
const SMELL = parts(16, new THREE.MeshBasicMaterial({ color: 0x7ab648, transparent: true, opacity: .7 }), .09);
const STEAM = parts(14, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 }), .14);
// sartén, pote, zafacón, rejilla, restos, cubeta
const PAN = add(new THREE.Group()); { const d = cyl(.5, .42, .14, lp(0x2a2d35), 20); const h = box(.9, .06, .1, lp(0x1d1f25)); h.position.x = .8; PAN.add(d, h); }
const JAR = add(new THREE.Group()); { const j = cyl(.22, .22, .5, lp(0xbfe6ff, { transparent: true, opacity: .5 }), 14); const o = cyl(.2, .2, .1, lp(0xf2c23a), 14); o.position.y = -.12; JAR.add(j, o); JAR.userData.o = o; }
const BIN = add(new THREE.Group()); { const b = cyl(.55, .45, 1.3, lp(0x35a06a), 18); b.position.y = .65; const l = cyl(.58, .58, .08, lp(0x2a7a50), 18); l.position.y = 1.34; BIN.add(b, l); BIN.userData.l = l; } BIN.position.set(4.3, 0, -2.6);
const GRID = add(texPlane(.46, .46, 92, 92, (x, w, h) => { x.fillStyle = '#9aa3b0'; x.beginPath(); x.arc(46, 46, 45, 0, 7); x.fill(); x.fillStyle = '#2a2d35'; for (let i = 14; i < 84; i += 12) for (let j = 14; j < 84; j += 12) if ((i - 46) ** 2 + (j - 46) ** 2 < 1300) { x.beginPath(); x.arc(i, j, 3, 0, 7); x.fill(); } }));
GRID.rotation.x = -Math.PI / 2; GRID.position.set(SX, BOT + .07, SZ);
const SCRAPS = []; for (let i = 0; i < 8; i++) { const s = add(box(.12, .07, .1, lp([0xe0533d, 0x4caf50, 0xf5f0e0, 0xe9a23b][i % 4]))); s.userData.a = i * .8; SCRAPS.push(s); }
const BUCKET = add(cyl(.55, .45, .6, lp(0x3a7bd5), 18)); BUCKET.position.set(SX + .3, .3, SZ);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const WIDE = [[4.4, 5.2, 8.4], [3.8, 4.8, 7.2], [.4, 2.2, -3.2], [.4, 2.2, -3.2]], BASIN = [[.4, 5, -.8], [.2, 4.8, -1.4], [SX, 2.2, SZ], [SX, 2.2, SZ]], PIPE = [[1.9, 2.4, .9], [1.5, 2.2, .2], [SX + .2, 1.75, SZ], [SX + .2, 1.7, SZ]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.tap - .3, ...BASIN],
  [K.tap - .3, K.e1 - .3, ...PIPE],
  [K.e1 - .3, K.p2 - .3, [4.4, 4.8, 3.6], [4, 4.4, 2.8], [2, 2.2, -3], [2.6, 1.6, -2.8]],
  [K.p2 - .3, K.p3 - .3, ...BASIN],
  [K.p3 - .3, K.p4 - .3, ...PIPE],
  [K.p4 - .3, K.golpe - .3, ...BASIN],
  [K.golpe - .3, K.felic - .3, ...PIPE],
  [K.felic - .3, END, [3.8, 4.8, 7.2], [4.6, 5.4, 8.8], [.4, 2.2, -3.2], [.4, 2.2, -3.2]]
];
function animWorld(t) {
  sunAt(0, 0, -3, 12);
  // tapón: crece con el aceite, se lava con el agua caliente
  const clean = P(t, K.golpe + .2, 2.2); const clog = Math.min(1, P(t, K.p1 - 1, 3) * .6 + P(t, K.ace, 6) * .4) * (1 - clean);
  GREASE.forEach((g, i) => { const u = .25 + g.userData.u * .7; const p = PA.getPoint(Math.min(.99, u)); g.position.set(p.x + Math.sin(i * 2) * .06, p.y, p.z + Math.cos(i * 2) * .06); g.scale.setScalar(Math.max(.01, clog * (.7 + (i % 3) * .2))); g.visible = clog > .02; });
  // sifón: se baja, se limpia, se sube
  const down = P(t, K.desen - .3, .8) * (1 - P(t, K.vuel, .8)); UG.position.y = -.55 * down; const washed = t > K.desen + 1.2; MUD.visible = MUD2.visible = !washed && t > K.sif - 2; BUCKET.visible = inn(t, K.e3, K.p4);
  // agua estancada en el fregadero
  const slow = inn(t, K.p1, K.e2 + 1) || inn(t, K.p2, K.e2); const fill = inn(t, K.e4, K.golpe + 1.5) ? Math.min(1, P(t, K.e4 + .5, 2.5)) * (1 - P(t, K.golpe, 1.2)) : slow ? .35 * Math.min(1, P(t, K.p1, 2)) : 0;
  POOL.visible = fill > .02; POOL.scale.y = Math.max(.01, fill * .7); POOL.position.set(SX, BOT + .03 + fill * .35, SZ);
  for (let i = 0; i < 30; i++) { setP(FOAM, i, SX - .9 + (i % 10) * .2, BOT + .06 + fill * .7, SZ - .4 + Math.floor(i / 10) * .4, inn(t, K.e4 + 1.4, K.golpe + .8), .8 + Math.sin(i + t * 3) * .3); } FOAM.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) { const ph = (t * .6 + i / 14) % 1; setP(STEAM, i, SX + Math.sin(i * 3) * .6, BOT + .7 + ph * 1.6, SZ + Math.cos(i * 2) * .3, inn(t, K.e4 + 1, K.golpe + 1), .6 + ph); } STEAM.instanceMatrix.needsUpdate = true;
  // agua por el tubo
  const fast = t > K.golpe - .2 && t < K.felic + 9; const sp = fast ? 1.5 : .45 * (1 - clog * .8);
  for (let i = 0; i < 24; i++) { const u = (t * sp + i / 24) % 1; let p; if (u < .3) p = PA.getPoint(u / .3); else if (u < .65) { p = PU.getPoint((u - .3) / .35); p.y += UG.position.y; } else p = PC.getPoint((u - .65) / .35); setP(FLOW, i, p.x, p.y, p.z, down < .05 && (inn(t, 0, K.e3) || fast), 1); } FLOW.instanceMatrix.needsUpdate = true;
  // chorro de la llave
  const tapOn = t < K.p1 + 3 || inn(t, K.e4 + .3, K.e4 + 3.5);
  for (let i = 0; i < 14; i++) { const ph = (t * 2 + i / 14) % 1; setP(TAPW, i, SX, TOP + .95 - ph * (TOP + .95 - BOT - fill * .7), SZ - .12, tapOn, 1); } TAPW.instanceMatrix.needsUpdate = true;
  // olor
  for (let i = 0; i < 16; i++) { const ph = (t * .5 + i / 16) % 1; setP(SMELL, i, SX + Math.sin(ph * 9 + i) * .25, BOT + .2 + ph * 1.6, SZ + Math.cos(i) * .2, inn(t, K.p1 + 1.5, K.tap) || inn(t, K.p3 - .2, K.sif + 2), .7 + ph); } SMELL.instanceMatrix.needsUpdate = true;
  // sartén: echa aceite al fregadero; luego al pote
  const panA = inn(t, K.ace - .6, K.enf), panB = inn(t, K.e1, K.bot - .2); PAN.visible = panA || panB;
  if (panA) { PAN.position.set(SX + .6, TOP + .9, SZ); PAN.rotation.z = .7; } if (panB) { PAN.position.set(2.2, TOP + 1.1, -3.4); PAN.rotation.z = .7; }
  for (let i = 0; i < 18; i++) { const ph = (t * 1.6 + i / 18) % 1; const tx = panA ? SX + .25 : 1.85; setP(OIL, i, tx, TOP + .9 - ph * (panA ? 1.1 : .9), panA ? SZ : -3.4, panA || panB, 1); } OIL.instanceMatrix.needsUpdate = true;
  const jt = P(t, K.bot, 1.2); JAR.visible = inn(t, K.e1 - .2, K.p2); JAR.position.set(lerp(1.85, 4.3, jt), TOP + .25 + Math.sin(jt * Math.PI) * 1 - jt * 1.4, lerp(-3.4, -2.6, jt)); JAR.userData.o.scale.y = Math.min(1, P(t, K.e1 + .3, 1.5)) * 3 + .01;
  BIN.userData.l.rotation.x = inn(t, K.bot - .2, K.bot + 1.6) || inn(t, K.rest - .2, K.rest + 1.4) ? -1.2 : 0; BIN.userData.l.position.z = BIN.userData.l.rotation.x ? -.45 : 0;
  // rejilla y restos
  GRID.visible = t > K.e2 + .3;
  SCRAPS.forEach((s, i) => { const a = s.userData.a; let x = SX + Math.cos(a) * .5, y = BOT + .08, z = SZ + Math.sin(a) * .3, v = t > K.p2 - .3 && t < K.rest + 1.4;
    if (inn(t, K.p2 - .3, K.e2)) { const k = P(t, K.p2 + i * .25, .8); x = lerp(x, SX, k); z = lerp(z, SZ, k); y -= k * .5; v = k < .99; }
    else if (t > K.e2) { x = SX + Math.cos(a) * .12; z = SZ + Math.sin(a) * .12; y = BOT + .12; const k = P(t, K.rest, 1.2); x = lerp(x, 4.3, k); y = y + Math.sin(k * Math.PI) * 1.4 - k * .9; z = lerp(z, -2.6, k); }
    s.position.set(x, y, z); s.visible = v; });
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.p3, K.p3 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3; RAI.position.set(wide ? 2.4 : -3.6, 0, wide ? -1.9 : -1.8); RAI.rotation.y = wide ? -.3 : .5;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const LY = (inn(t, K.tap - .3, K.e1 - .3) || inn(t, K.p3 - .3, K.p4 - .3) || inn(t, K.golpe - .3, K.felic - .3)) ? 420 : 1060;
  label(t, .3, K.p1 - .3, ['FREGADERO', 'LISTO'], 540, 1060, 104);
  label(t, K.p1, K.tap - .2, ['BAJA LENTO', 'Y HUELE MAL'], 540, 1060, 100); label(t, K.tap, K.enf - .2, ['TAPÓN', 'DE GRASA'], 540, LY, 110); label(t, K.enf, K.e1 - .3, ['EN EL TUBO SE', 'PONE DURO'], 540, LY, 92);
  label(t, K.e1, K.p2 - .3, ['ACEITE USADO', 'A LA BASURA'], 540, 1060, 96);
  label(t, K.p2, K.e2 - .3, ['RESTOS DE', 'COMIDA'], 540, 1060, 104); label(t, K.e2, K.p3 - .3, ['PONLE UNA', 'REJILLA'], 540, 1060, 104);
  label(t, K.p3, K.sif - .2, ['SIGUE EL', 'OLOR'], 540, LY, 104); label(t, K.sif, K.e3 - .3, ['EL SIFÓN', '(TUBO EN U)'], 540, LY, 100);
  label(t, K.e3, K.p4 - .3, ['CUBETA, DESENROSCA', 'Y LIMPIA'], 540, LY, 80);
  label(t, K.p4, K.e4 - .3, ['¿Y PARA QUE', 'NO VUELVA?'], 540, 1060, 96); label(t, K.e4, K.felic - .3, ['1 VEZ A LA SEMANA:', 'AGUA CALIENTE + JABÓN'], 540, LY, 78);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Se te tapa el fregadero?', ['Sí', 'No'], 1320);
}
