// ================= RAI TÉCNICO · FILTRO DE AGUA CASERO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · un filtro casero NO hace el agua potable: hiérvela antes de tomarla';
const KEYS = ['tanque', 'turbia', 'filtro', 'botella', 'algodón', 'carbón', 'arena', 'fina', 'gruesa', 'grava', 'capas', 'bacterias', 'hierves', 'potable'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero el agua sale turbia'), e1: Q('Entonces haces un'), cortas: Q('Cortas el fondo'), boca: Q('la pones boca'), alg: Q('en el cuello'), p2: Q('Pero el algodón'), e2: Q('Entonces encima pones carbón'), p3: Q('Pero el agua arrastra'), e3: Q('Entonces encima pones arena'), gruesa: Q('después arena gruesa'), grava: Q('y arriba grava'), capas: Q('Las capas van'), p4: Q('Pero el agua sale clara'), bact: Q('puede tener bacterias'), e4: Q('después de filtrarla'), hier: Q('la hierves'), pot: Q('El filtro casero'), felic: Q('Felicidades'), coment: Q('Dime en los') };
// ---------- patio + mesa ----------
{ const g = box(30, .2, 30, lp(0xd9d3c7)); g.position.y = -.1; add(g); const w = box(30, 8, .3, lp(0xf1e3cc)); w.position.set(0, 4, -3); add(w); }
const TABLE = add(new THREE.Group()); { const top = box(3.2, .12, 1.6, lp(0x9a6a3c)); top.position.y = 1; TABLE.add(top); [[-1.4, -.6], [1.4, -.6], [-1.4, .6], [1.4, .6]].forEach(([a, b]) => { const l = box(.1, 1, .1, lp(0x7a5230)); l.position.set(a, .5, b); TABLE.add(l); }); }
// tanque con llave
const TANK = add(cyl(.9, .9, 2.4, lp(0x2b2f36, { roughness: .6 }), 24)); TANK.position.set(-5, 1.6, -1.6); const TSTAND = add(box(2, .4, 2, lp(0xb9bcc2))); TSTAND.position.set(-5, .2, -1.6);
const TAP = add(cyl(.06, .06, .5, lp(0xc8ccd2, { metalness: .7 }), 8)); TAP.rotation.x = Math.PI / 2; TAP.position.set(-5, .8, -.6);
const BUCKET = add(cyl(.42, .34, .6, lp(0x3a7bd5), 20)); BUCKET.position.set(-5, .3, -.2); const BW = add(cyl(.39, .39, .02, lp(0x8a6a3a), 20)); BW.position.set(-5, .55, -.2);
const DIRT = parts(30, new THREE.MeshBasicMaterial({ color: 0x6b4a22 }), .045);
// ---------- botella en corte ----------
const B0 = 1.95; // cuello abajo
const BOT = add(new THREE.Group()); BOT.position.y = B0;
{ const pts = [V(.13, 0), V(.13, .32), V(.3, .55), V(.45, .78), V(.45, 2.5)].map(p => new THREE.Vector2(p.x, p.y)); const gl = new THREE.MeshStandardMaterial({ color: 0xcfefff, transparent: true, opacity: .35, roughness: .05, side: THREE.DoubleSide, depthWrite: false }); BOT.add(M(new THREE.LatheGeometry(pts, 40, Math.PI * .35, Math.PI * 1.3), gl, false));
  const rim = M(new THREE.TorusGeometry(.45, .02, 6, 40, Math.PI * 1.3), lp(0xffffff), false); rim.rotation.x = Math.PI / 2; rim.rotation.z = Math.PI * .35 - Math.PI / 2; rim.position.y = 2.5; BOT.add(rim); }
const STANDB = add(new THREE.Group()); { const ring = M(new THREE.TorusGeometry(.5, .05, 8, 30), lp(0x6b7380, { metalness: .6 })); ring.rotation.x = Math.PI / 2; ring.position.y = B0 + 1.1; STANDB.add(ring); [[-1, 1], [1, 1], [0, -1.2]].forEach(([a, b]) => { const l = cyl(.035, .035, 2.2, lp(0x6b7380, { metalness: .6 }), 6); l.position.set(a * .5, 1.06 + 1.05, b * .45); STANDB.add(l); }); }
// capas (de abajo hacia arriba, en coordenadas locales de la botella)
function layer(y0, y1, r0, r1, col, rough = .9) { const m = cyl(r1, r0, y1 - y0, lp(col, { roughness: rough }), 30); m.position.y = (y0 + y1) / 2; m.userData.y = m.position.y; BOT.add(m); return m; }
const L_ALG = layer(.02, .55, .12, .29, 0xffffff), L_ALG2 = layer(.55, .75, .29, .43, 0xf4f4f4);
const L_CAR = layer(.75, 1.05, .43, .43, 0x1b1c20, .5), L_FIN = layer(1.05, 1.32, .43, .43, 0xe9d7a8), L_GRU = layer(1.32, 1.56, .43, .43, 0xc29a5c);
const L_GRA = new THREE.Group(); BOT.add(L_GRA); { const gm = lp(0x8a8d93, { flatShading: true }); for (let i = 0; i < 26; i++) { const s = M(new THREE.DodecahedronGeometry(.07 + (i % 3) * .02), gm); const a = i * 2.4, r = (i % 5) / 5 * .34; s.position.set(Math.cos(a) * r, 1.62 + Math.floor(i / 9) * .1, Math.sin(a) * r); L_GRA.add(s); } }
const TOPW = layer(1.9, 2.3, .44, .44, 0x8a6a3a, .2); TOPW.material.transparent = true; TOPW.material.opacity = .75;
const TABS = [L_ALG, L_ALG2, L_CAR, L_FIN, L_GRU];
// vaso
const GLASS = add(M(new THREE.CylinderGeometry(.34, .28, .8, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xdff4ff, transparent: true, opacity: .3, roughness: .05, side: THREE.DoubleSide, depthWrite: false }), false)); GLASS.position.set(0, 1.46, 0);
const GWM = lp(0x8a6a3a, { transparent: true, opacity: .85, roughness: .1 }); const GW = add(cyl(.3, .27, .5, GWM, 26)); GW.position.set(0, 1.32, 0);
const DROPB = parts(16, new THREE.MeshBasicMaterial({ color: 0x8a5a2a }), .05), DROPO = parts(16, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .05), SPECK = parts(16, new THREE.MeshBasicMaterial({ color: 0x111111 }), .045);
const BACT = parts(14, new THREE.MeshBasicMaterial({ color: 0x35d39a }), .07, new THREE.IcosahedronGeometry(.06, 0));
const DUST = parts(24, new THREE.MeshBasicMaterial({ color: 0x9a7a4a }), .04);
// ---------- estufa y olla ----------
const STOVE = add(box(1.6, 1, 1.2, lp(0xe9ecef))); STOVE.position.set(5, .5, -1); const BURN = add(cyl(.38, .38, .04, lp(0x22252b), 20)); BURN.position.set(5, 1.02, -1);
const POT = add(cyl(.5, .45, .55, lp(0xaab3bd, { roughness: .45 }), 24)); POT.position.set(5, 1.33, -1); const POTW = add(cyl(.46, .46, .02, lp(0x6cc4ff), 24)); POTW.position.set(5, 1.615, -1);
const FLAME = parts(12, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .07, new THREE.ConeGeometry(.07, .18, 6));
const BUB = parts(20, new THREE.MeshBasicMaterial({ color: 0xffffff }), .05); const STEAM = parts(14, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6 }), .14);
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const TK = [[-2.6, 2.4, 4.6], [-3.2, 2.2, 3.8], [-5, 1, -1], [-5, 1, -1]], FULL = [[1.6, 3.6, 7.4], [1.2, 3.4, 6.6], [0, 2.9, 0], [0, 2.9, 0]], LOW = [[1, 2.2, 3.8], [.8, 2.1, 3.2], [0, 2.2, 0], [0, 2.2, 0]], HIGH = [[1, 4.3, 4], [.8, 4.1, 3.4], [0, 3.6, 0], [0, 3.6, 0]], GL = [[.8, 1.9, 2.6], [.6, 1.8, 2.2], [0, 1.4, 0], [0, 1.4, 0]], POTV = [[6.1, 3.9, 2.6], [5.8, 3.7, 2.1], [4.9, 1.3, -1], [4.9, 1.3, -1]];
SHOTS = [
  [0, K.e1 - .3, ...TK],
  [K.e1 - .3, K.alg - .3, ...FULL],
  [K.alg - .3, K.e2 - .3, ...LOW],
  [K.e2 - .3, K.e3 - .3, ...LOW],
  [K.e3 - .3, K.p4 - .3, ...HIGH],
  [K.p4 - .3, K.e4 - .3, ...GL],
  [K.e4 - .3, K.felic - .3, ...POTV],
  [K.felic - .3, END, [3.6, 4.2, 9.6], [4.4, 4.6, 11], [.4, 2.4, -.4], [.4, 2.4, -.4]]
];
function animWorld(t) {
  sunAt(0, 2, 0, 12);
  // tanque
  const tapOn = t < K.e1 + .5; for (let i = 0; i < 30; i++) { const ph = (t * 1.3 + i / 30) % 1; setP(DIRT, i, -5 + Math.sin(i) * .03, .78 - ph * .25, -.6 + ph * .4, tapOn, 1); } DIRT.instanceMatrix.needsUpdate = true;
  // botella: aparece cortada y se da vuelta
  const bot = P(t, K.cortas, 1); BOT.visible = STANDB.visible = bot > 0; BOT.position.y = B0 + (1 - eout(bot)) * 2; BOT.rotation.y = (1 - eout(bot)) * 3;
  const drop = (m, tt) => { const k = P(t, tt, .7); m.visible = k > 0; m.position.y = m.userData.y + (1 - eout(k)) * 2.6; };
  drop(L_ALG, K.alg); drop(L_ALG2, K.alg + .3); drop(L_CAR, K.e2 + .4); drop(L_FIN, K.e3 + .4); drop(L_GRU, K.gruesa + .2);
  const gk = P(t, K.grava + .1, .7); L_GRA.visible = gk > 0; L_GRA.position.y = (1 - eout(gk)) * 2.6;
  const fl = t > K.alg + 1.2; TOPW.visible = fl && t < K.felic + 3; TOPW.scale.y = .5 + .5 * Math.sin(t * 2) ** 2;
  // calidad de salida
  const q = t < K.p2 + .5 ? .45 : t < K.e3 ? .65 : 1; const brown = new THREE.Color(0x8a5a2a), clear = new THREE.Color(0x6cc4ff);
  DROPO.material.color.copy(brown).lerp(clear, q); GWM.color.copy(brown).lerp(clear, t > K.alg + 1.5 ? (t > K.capas ? 1 : q * .8) : 0); GWM.opacity = t > K.capas ? .55 : .85;
  for (let i = 0; i < 16; i++) { const ph = (t * .8 + i / 16) % 1; setP(DROPB, i, Math.sin(i * 3) * .3, B0 + 3.1 - ph * 1.1, Math.cos(i * 3) * .15, fl, 1); setP(DROPO, i, Math.sin(i) * .02, B0 - .02 - ph * .38, 0, fl, 1); setP(SPECK, i, Math.sin(i) * .1, B0 + .8 - ph * 1.2, .3, inn(t, K.p3, K.e3 + .3), 1); }
  DROPB.instanceMatrix.needsUpdate = DROPO.instanceMatrix.needsUpdate = SPECK.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 24; i++) { const ph = (t * .5 + i / 24) % 1; setP(DUST, i, Math.sin(i * 2.1) * .3, B0 + 2.1 - ph * (t > K.capas ? .4 : .9), Math.cos(i * 2.1) * .25 + .15, inn(t, K.capas - .5, K.p4 - .3), 1); } DUST.instanceMatrix.needsUpdate = true;
  // bacterias en el vaso y luego en la olla
  const potPhase = t > K.e4 - .3; const killed = t > K.pot - .3;
  for (let i = 0; i < 14; i++) { const a = i * 2.2 + t * 1.5; const bx = potPhase ? 5 : 0, by = potPhase ? 1.62 : 1.3, bz = potPhase ? -1 : 0, rr = potPhase ? .3 : .2; setP(BACT, i, bx + Math.cos(a) * rr * ((i % 3) + 1) / 3, by + Math.sin(a * 1.3) * .05, bz + Math.sin(a) * rr * ((i % 3) + 1) / 3, t > K.bact - .2 && !killed, (1 + .2 * Math.sin(t * 6 + i))); } BACT.instanceMatrix.needsUpdate = true;
  const heat = t > K.hier - .2; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; setP(FLAME, i, 5 + Math.cos(a) * .3, 1.08, -1 + Math.sin(a) * .3, heat, 1 + .3 * Math.sin(t * 15 + i)); } FLAME.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 20; i++) { const ph = (t * 1.4 + i / 20) % 1; setP(BUB, i, 5 + Math.sin(i * 2) * .35, 1.62 + ph * .12, -1 + Math.cos(i * 2) * .35, heat && t > K.hier + .8, 1); } BUB.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) { const ph = (t * .5 + i / 14) % 1; setP(STEAM, i, 5 + Math.sin(i * 3 + t) * .3, 1.7 + ph * 1.6, -1 + Math.cos(i * 3) * .3, heat && t > K.hier + 1.5, .6 + ph); } STEAM.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.bact - .2, K.bact + 1.4) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  if (t < K.e1 - .3) { RAI.position.set(-3.6, 0, -.4); RAI.rotation.y = -.5; } else if (inn(t, K.e4 - .3, K.felic - .3)) { RAI.position.set(3.3, 0, -2.6); RAI.rotation.y = .6; } else { RAI.position.set(-2.1, 0, .5); RAI.rotation.y = .35; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['TANQUE', 'DE AGUA'], 540, Y, 110); label(t, K.p1, K.e1 - .3, ['AGUA', 'TURBIA'], 540, Y, 120);
  label(t, K.e1, K.alg - .3, ['BOTELLA', 'BOCA ABAJO'], 540, Y, 104); label(t, K.alg, K.p2 - .3, ['ALGODÓN', 'EN EL CUELLO'], 540, Y, 100);
  label(t, K.p2, K.e2 - .3, ['NO ATRAPA', 'LO FINO'], 540, Y, 110); label(t, K.e2, K.p3 - .3, ['CARBÓN', 'ACTIVADO'], 540, Y, 110);
  label(t, K.p3, K.e3 - .3, ['SE SALE', 'EL CARBÓN'], 540, Y, 110); label(t, K.e3, K.capas - .3, ['ARENA FINA → GRUESA', '→ GRAVA'], 540, Y, 76);
  label(t, K.capas, K.p4 - .3, ['DE LO GRANDE', 'A LO PEQUEÑO'], 540, Y, 96);
  label(t, K.p4, K.e4 - .3, ['CLARA ≠', 'SIN BACTERIAS'], 540, Y, 100); label(t, K.e4, K.pot - .3, ['HIÉRVELA', 'ANTES DE TOMAR'], 540, Y, 96);
  label(t, K.pot, K.felic - .3, ['EL FILTRO NO LA', 'HACE POTABLE'], 540, Y, 88);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿El agua de tu casa sale turbia?', ['Sí', 'No'], 1320);
}
