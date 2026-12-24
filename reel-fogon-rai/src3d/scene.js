// ================= RAI TÉCNICO · FOGÓN AHORRADOR (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · cocina siempre en un lugar ventilado';
const KEYS = ['fogón', 'leña', 'humo', 'ahorrador', 'tubo', 'ladrillos', 'calor', 'aislante', 'ceniza', 'parrillita', 'aire', 'olla', 'soportes', 'ventilado'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero gasta'), e1: Q('Entonces haces un fogón'), armas: Q('Armas un tubo'), p2: Q('Pero el calor se escapa'), e2: Q('Entonces lo rodeas'), p3: Q('Pero si metes'), e3: Q('Entonces le pones una parrillita'), p4: Q('Pero la olla'), e4: Q('Entonces la apoyas'), asi: Q('Así la leña'), vent: Q('Pero hazlo en'), felic: Q('Felicidades'), coment: Q('Dime en los') };
// ---------- patio ----------
{ const g = box(40, .2, 40, lp(0xc9a979)); g.position.y = -.1; add(g); const w = box(10, 4, .3, lp(0xf1dcc0)); w.position.set(0, 2, -2.4); add(w); const sl = box(3.4, .1, 2.2, lp(0xb9b2a4)); sl.position.set(0, .05, 0); add(sl); }
[[-3, -1.4], [3.2, -1], [-3.4, 1.2]].forEach(([x, z]) => tree(x, z - 2, 1.1));
const STONES = add(new THREE.Group()); [[0, .3], [.3, -.2], [-.3, -.2]].forEach(([x, z]) => { const s = M(new THREE.DodecahedronGeometry(.17), lp(0x8a8d93, { flatShading: true })); s.position.set(x, .13, z); STONES.add(s); });
// ladrillo
const BT = canvasTex(128, 64); { const x = BT.x; x.fillStyle = '#d9d0c4'; x.fillRect(0, 0, 128, 64); x.fillStyle = '#b5532e'; for (let r = 0; r < 4; r++) for (let c = -1; c < 4; c++) x.fillRect(c * 36 + (r % 2) * 18 + 2, r * 16 + 2, 32, 12); BT.tx.needsUpdate = true; BT.tx.wrapS = BT.tx.wrapT = THREE.RepeatWrapping; BT.tx.repeat.set(2, 2); }
const BRM = new THREE.MeshStandardMaterial({ map: BT.tx, roughness: .9 });
const STOVE = add(new THREE.Group()); const BRICKS = [];
function bw(x, y, z, a, b, c) { const m = M(new THREE.BoxGeometry(a, b, c), BRM); m.position.set(x, y, z); STOVE.add(m); BRICKS.push(m); return m; }
// túnel horizontal (x -1.1..0), tubo vertical (x 0..0.36), corte: sin pared delantera
bw(-.55, .06, 0, 1.1, .12, .5); bw(-.55, .36, -.21, 1.1, .5, .08); bw(-.6, .56, 0, 1, .1, .5);
bw(.18, .06, 0, .5, .12, .5); bw(.18, .78, -.21, .5, 1.5, .08); bw(.4, .78, 0, .08, 1.5, .5); bw(-.04, 1.0, 0, .08, 1.06, .5);
STOVE.position.set(.1, .1, 0);
// aislante (barril en corte con ceniza)
const BARREL = add(M(new THREE.CylinderGeometry(.62, .62, 1.5, 32, 1, true, Math.PI * .35, Math.PI * 1.3), lp(0x5a6270, { metalness: .6, roughness: .5, side: THREE.DoubleSide }))); BARREL.position.set(.28, .85, 0);
const ASH = add(M(new THREE.LatheGeometry([[.32, 0], [.6, 0], [.6, 1.45], [.32, 1.45], [.32, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 32, Math.PI * .35, Math.PI * 1.3), lp(0x9a9590, { side: THREE.DoubleSide, roughness: 1 }))); ASH.position.set(.28, .12, 0);
const GRATE = add(new THREE.Group()); for (let i = 0; i < 6; i++) { const b = cyl(.012, .012, .8, lp(0x2b2f36, { metalness: .6 }), 5); b.rotation.z = Math.PI / 2; b.position.set(-.55, .24, -.15 + i * .06); GRATE.add(b); }
const LOGS = add(new THREE.Group()); for (let i = 0; i < 4; i++) { const l = cyl(.045, .045, 1, lp(0x7a4a22), 7); l.rotation.z = Math.PI / 2; l.userData.i = i; LOGS.add(l); }
const SUPP = add(new THREE.Group()); [0, 2.1, 4.2].forEach(a => { const s = box(.08, .08, .08, lp(0x3a3f48, { metalness: .6 })); s.position.set(.28 + Math.cos(a) * .24, 1.66, Math.sin(a) * .24); SUPP.add(s); });
const POT = add(new THREE.Group()); { const p = cyl(.32, .28, .36, lp(0x3a3f48, { metalness: .6, roughness: .35 }), 24); POT.add(p); const h = M(new THREE.TorusGeometry(.12, .02, 6, 12, Math.PI), lp(0x222222)); h.position.y = .2; POT.add(h); }
const FIRE = parts(40, new THREE.MeshBasicMaterial({ color: 0xff8a1f }), .06), FIRE2 = parts(24, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .045);
const SMOKE = parts(26, new THREE.MeshBasicMaterial({ color: 0x6b6b6b, transparent: true, opacity: .55, depthWrite: false }), .2);
const LOSS = parts(18, new THREE.MeshBasicMaterial({ color: 0xff5a1f }), .045), AIR = parts(14, new THREE.MeshBasicMaterial({ color: 0x9fe0ff }), .035);
const PATH = new THREE.CatmullRomCurve3([V(-.95, .32, 0), V(-.4, .32, 0), V(.2, .4, 0), V(.28, .9, 0), V(.28, 1.55, 0), V(.28, 1.75, 0)]);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(.85);
// ---------- tomas ----------
const FR = [[2.5, 2.2, 4.2], [2.1, 2, 3.6], [-.2, .75, 0], [-.2, .75, 0]], CLOSE = [[1.3, 1.5, 2.8], [1.1, 1.4, 2.4], [-.3, .5, 0], [-.3, .5, 0]], TOPV = [[1.8, 3.1, 3.2], [1.5, 2.9, 2.7], [.2, 1.3, 0], [.2, 1.3, 0]], WIDE = [[3.2, 2.6, 5], [2.8, 2.4, 4.4], [0, .9, -.3], [0, .9, -.3]];
SHOTS = [
  [0, K.e1 - .3, ...WIDE],
  [K.e1 - .3, K.p3 - .3, ...FR],
  [K.p3 - .3, K.p4 - .3, ...CLOSE],
  [K.p4 - .3, K.asi - .3, ...TOPV],
  [K.asi - .3, K.felic - .3, ...FR],
  [K.felic - .3, END, [3.4, 2.6, 5.4], [4, 3, 6.4], [0, .9, -.3], [0, .9, -.3]]
];
function animWorld(t) {
  sunAt(0, .5, 0, 7);
  const old = t < K.e1 + .2; STONES.visible = old;
  // construir ladrillos
  BRICKS.forEach((b, i) => { const k = P(t, K.armas + .2 + i * .25, .4); b.visible = k > 0 && !old; b.scale.y = Math.max(.01, eout(k)); });
  const ins = P(t, K.e2 + .3, 1.2); BARREL.visible = ASH.visible = ins > 0; BARREL.scale.y = ASH.scale.y = Math.max(.01, ins);
  const gr = t > K.e3 + .3; GRATE.visible = gr && !old;
  // leña
  const packed = inn(t, K.p3, K.e3 + .3);
  LOGS.children.forEach((l, i) => { if (old) { l.visible = true; l.rotation.set(0, i * .8, Math.PI / 2); l.position.set(Math.cos(i * 1.6) * .15, .1 + (i % 2) * .05, Math.sin(i * 1.6) * .15); l.scale.set(1, .6, 1); }
    else { l.visible = t > K.armas + 1.5; l.rotation.set(0, 0, Math.PI / 2); l.scale.set(1, 1, 1); const yb = gr ? .29 : .17; l.position.set(-1.0 + (packed ? 0 : 0), yb + (packed ? (i % 2) * .08 + Math.floor(i / 2) * .07 : (i % 2) * .09), packed ? -.1 + (i % 2) * .2 * 0 + (i - 1.5) * .04 : -.09 + (i % 2) * .18); if (!packed && i > 1) l.visible = false; } });
  // olla
  const pv = t > K.e1 - .3; const supp = t > K.e4 + .3; SUPP.visible = supp && !old; const choke = inn(t, K.p4 + .3, K.e4 + .3);
  if (old) POT.position.set(0, .42, 0); else POT.position.set(.28, supp ? 1.88 : choke ? 1.8 : 1.88 + 3, 0); POT.visible = old || choke || supp;
  // fuego
  const bad = old || packed || choke; const str = old ? .8 : packed ? .3 : choke ? .35 : .5 + .5 * P(t, K.e2 + .5, 1);
  for (let i = 0; i < 40; i++) { const ph = (t * (old ? 1.2 : 1.6) + i / 40) % 1; let p; if (old) p = V(Math.sin(i * 2) * .18 * (1 - ph), .15 + ph * .45, Math.cos(i * 2) * .18 * (1 - ph)); else { const lim = choke ? .78 : 1; p = PATH.getPoint(ph * lim); p.x += Math.sin(i * 3 + t * 9) * .04; p.z += Math.cos(i * 5) * .08; }
    setP(FIRE, i, p.x, p.y, p.z, (old || t > K.armas + 2) && i < 40 * Math.min(1, str + .1), 1 - ph * .5); if (i < 24) setP(FIRE2, i, p.x, p.y + .02, p.z, (old || t > K.armas + 2) && i < 24 * str && !bad, .8); } FIRE.instanceMatrix.needsUpdate = FIRE2.instanceMatrix.needsUpdate = true;
  const smk = old ? 1 : packed || choke ? .7 : t > K.armas + 2 && t < K.e2 + .3 ? .25 : .05;
  for (let i = 0; i < 26; i++) { const ph = (t * .4 + i / 26) % 1; const sx = old ? 0 : choke ? .28 : packed ? -1.05 : .28, sy = old ? .5 : choke ? 2 : packed ? .4 : 1.9; setP(SMOKE, i, sx + Math.sin(i * 2.3) * ph * .8 + ph * .4, sy + ph * 2.2, Math.cos(i * 1.7) * ph * .6, i < 26 * smk, .6 + ph * 1.6); } SMOKE.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 18; i++) { const ph = (t * 1 + i / 18) % 1; const a = (i / 18) * Math.PI * 1.2 - .2; setP(LOSS, i, .28 + Math.cos(a) * (.25 + ph * .6), .4 + (i % 6) * .2, Math.sin(a) * (.25 + ph * .6), inn(t, K.p2, K.e2 + .5), 1 - ph * .5); } LOSS.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) { const ph = (t * 1.3 + i / 14) % 1; setP(AIR, i, -1.3 + ph * .8, .2, -.15 + (i % 5) * .07, inn(t, K.e3 + .5, K.p4), 1); } AIR.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.8) || inn(t, K.p3, K.p3 + 1.3) || inn(t, K.p4, K.p4 + 1.3) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > K.felic - .3 ? -1.75 : 1.25, 0, .55); RAI.rotation.y = t > K.felic - .3 ? .4 : -.5; RAI.visible = t < K.e1 - .3 || t > K.felic - .3;
  const cough = inn(t, K.p1 + .3, K.e1 - .3); const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : cough ? { brazoD: 2.4 + Math.sin(t * 10) * .2, brazoI: -.3, cabeza: Math.sin(t * 12) * .15 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['FOGÓN DE', 'TRES PIEDRAS'], 540, Y, 104); label(t, K.p1, K.e1 - .3, ['MUCHA LEÑA', '+ HUMO'], 540, Y, 112);
  label(t, K.e1, K.p2 - .3, ['TUBO EN ELE', 'DE LADRILLOS'], 540, Y, 104); label(t, K.p2, K.e2 - .3, ['EL CALOR', 'SE ESCAPA'], 540, Y, 112);
  label(t, K.e2, K.p3 - .3, ['AISLANTE', 'ALREDEDOR'], 540, Y, 112); label(t, K.p3, K.e3 - .3, ['LEÑA APRETADA', '= SE AHOGA'], 540, Y, 96);
  label(t, K.e3, K.p4 - .3, ['PARRILLITA', 'AIRE POR DEBAJO'], 540, Y, 100); label(t, K.p4, K.e4 - .3, ['LA OLLA', 'TAPA LA SALIDA'], 540, Y, 104);
  label(t, K.e4, K.asi - .3, ['TRES', 'SOPORTES'], 540, Y, 116); label(t, K.asi, K.vent - .3, ['MENOS LEÑA', 'CASI SIN HUMO'], 540, Y, 104);
  label(t, K.vent, K.felic - .3, ['SIEMPRE EN UN', 'LUGAR VENTILADO'], 540, Y, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿En tu casa se cocina con leña?', ['Sí', 'No'], 1320);
}
