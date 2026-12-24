// ================= RAI TÉCNICO · TENDEDERO TECHADO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['soga', 'ropa', 'llover', 'moja', 'tendedero', 'postes', 'concreto', 'travesaño', 'cuerdas', 'tensor', 'techo', 'lámina', 'transparente', 'aire'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero empieza a llover'), e1: Q('Entonces haces un tendedero'), p2: Q('Pero con una sola soga'), e2: Q('Entonces les pones un travesaño'), p3: Q('Pero con el peso'), e3: Q('Entonces les pones un tensor'), p4: Q('Pero sigue sin techo'), e4: Q('Entonces le pones una lámina'), p5: Q('Pero si la pegas'), e5: Q('Entonces lo pones donde'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DAYBG = scene.background, RAINBG = new THREE.Color(0x8b98a8);
const PX = 1.8, PHH = 2.0, LZ = [-.6, -.3, 0, .3, .6];
// ---------- patio ----------
{ const g = box(40, .2, 40, lp(0x7cc45a)); g.position.y = -.1; add(g); const h = box(6, 3.4, .3, lp(0xf1dcc0)); h.position.set(-1, 1.7, -4); add(h); }
const T1 = tree(-2.7, .1, 1.25), T2 = tree(2.7, .1, 1.25);
const SOGA = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-2.6, 1.7, .1), V(0, 1.45, .1), V(2.6, 1.7, .1)]), 30, .015, 5), lp(0xd9b77a), false));
const COLS = [0xe23b2e, 0x2b5fd5, 0xffffff, 0x35a06a, 0xf08a24, 0x8a5aa8, 0xffd23a, 0x6c93b8];
function cloth(c, k) { const g = new THREE.Group(); const m = lp(c, { side: THREE.DoubleSide, roughness: 1 }); let p; if (k % 2) { p = M(new THREE.PlaneGeometry(.45, .55), m); p.position.y = -.28; g.add(p); const sl = M(new THREE.PlaneGeometry(.7, .14), m); sl.position.y = -.08; g.add(sl); } else { p = M(new THREE.PlaneGeometry(.35, .7), m); p.position.y = -.35; g.add(p); } g.userData = { m, c: new THREE.Color(c) }; return g; }
const OLD = []; for (let i = 0; i < 3; i++) { const c = add(cloth(COLS[i], i)); c.position.set(-1 + i, 1.55 - (i === 1 ? .1 : 0), .1); OLD.push(c); }
// tendedero nuevo
const MET = lp(0x6b7380, { metalness: .6, roughness: .4 });
const BASES = [-PX, PX].map(x => { const b = add(cyl(.22, .22, .2, lp(0xa9adb3), 16)); b.position.set(x, .1, 0); return b; });
const POSTS = [-PX, PX].map(x => { const p = add(cyl(.045, .045, PHH, MET, 10)); p.position.set(x, PHH / 2, 0); return p; });
const BARS = [-PX, PX].map(x => { const b = add(box(.06, .06, 1.5, MET)); b.position.set(x, PHH, 0); return b; });
const TENS = [-1, 1].map(() => null); const TB = []; LZ.forEach(z => { const t = add(rbox(.12, .04, .04, .015, lp(0xffd23a))); t.position.set(PX - .12, PHH, z); TB.push(t); });
let LINES = []; const LM = lp(0xf4f4f4); function buildLines(sag, n) { LINES.forEach(l => { scene.remove(l); l.geometry.dispose(); }); LINES = []; for (let i = 0; i < n; i++) { const z = n === 1 ? 0 : LZ[i]; const c = new THREE.CatmullRomCurve3([V(-PX, PHH, z), V(-PX / 2, PHH - sag * .75, z), V(0, PHH - sag, z), V(PX / 2, PHH - sag * .75, z), V(PX, PHH, z)]); const m = M(new THREE.TubeGeometry(c, 24, .012, 5), LM, false); scene.add(m); LINES.push(m); } }
let lastKey = '';
const NEWC = []; for (let i = 0; i < 12; i++) { const c = add(cloth(COLS[i % 8], i)); c.userData.line = i % 5; c.userData.x = -1.3 + Math.floor(i / 5) * 1.1 + (i % 5) * .12; NEWC.push(c); }
const SHEET = add(M(new THREE.BoxGeometry(4.2, .03, 2.2), new THREE.MeshStandardMaterial({ color: 0xcfefff, transparent: true, opacity: .45, roughness: .05, depthWrite: false }), false)); const SFR = add(new THREE.Group()); [[-PX, .8], [PX, .8], [-PX, -.8], [PX, -.8]].forEach(([x, z]) => { const s = cyl(.03, .03, .6, MET, 6); s.position.set(x, PHH + .3 + (z > 0 ? -.12 : .12), z); SFR.add(s); });
const WALLB = add(box(5, 3, .25, lp(0xd8c8b0))); WALLB.position.set(0, 1.5, -1.05);
const RAIN = parts(70, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .03, new THREE.BoxGeometry(.02, .3, .02)), DRIP = parts(20, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .03);
const WIND = parts(24, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }), .04, new THREE.BoxGeometry(.6, .03, .03));
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const WIDE = [[4.4, 3.2, 8.4], [3.9, 3, 7.6], [0, 1.3, 0], [0, 1.3, 0]], CLOSE = [[2.4, 2.3, 3.4], [2.1, 2.2, 3], [.4, 1.6, 0], [.4, 1.6, 0]], TOPV = [[3.6, 4.6, 5.2], [3.2, 4.3, 4.6], [0, 1.8, 0], [0, 1.8, 0]];
SHOTS = [
  [0, K.e1 - .3, ...WIDE],
  [K.e1 - .3, K.p3 - .3, ...WIDE],
  [K.p3 - .3, K.p4 - .3, ...CLOSE],
  [K.p4 - .3, K.p5 - .3, ...TOPV],
  [K.p5 - .3, K.felic - .3, ...WIDE],
  [K.felic - .3, END, [4.2, 3, 7.4], [5, 3.4, 8.6], [0, 1.3, 0], [0, 1.3, 0]]
];
function animWorld(t) {
  const roofed = t > K.e4 + .8; const rain = inn(t, K.p1, K.e1 - .2) || inn(t, K.p4, K.p5 - .3); scene.background = rain ? RAINBG : DAYBG; sunL.intensity = rain ? 1.2 : 2.6; sunAt(0, 1, 0, 7);
  const old = t < K.e1 + .3; SOGA.visible = old; T1.visible = T2.visible = old; OLD.forEach(c => { c.visible = old; const wet = t > K.p1 + .6 ? 1 : 0; c.userData.m.color.copy(c.userData.c).multiplyScalar(1 - wet * .45); c.rotation.x = Math.sin(t * 2 + c.position.x) * .05; });
  // construcción
  const b = P(t, K.e1 + .6, .6); BASES.forEach(x => { x.visible = b > 0; x.scale.y = Math.max(.01, b); });
  const p = P(t, K.e1 + 1.2, .8); POSTS.forEach(x => { x.visible = p > 0; x.scale.y = Math.max(.01, p); x.position.y = PHH / 2 * x.scale.y; });
  const bar = P(t, K.e2 + .3, .6); BARS.forEach(x => { x.visible = bar > 0; x.scale.z = Math.max(.01, bar); });
  const nLines = t < K.e1 + 2 ? 0 : t < K.e2 + .9 ? 1 : 5; const sag = inn(t, K.p3 + .3, K.e3 + .8) ? .35 * Math.min(1, P(t, K.p3 + .3, 1)) * (1 - P(t, K.e3 + .4, .5)) : .03;
  const key = nLines + '_' + sag.toFixed(2); if (key !== lastKey) { buildLines(sag, nLines); lastKey = key; }
  TB.forEach((x, i) => x.visible = t > K.e3 + .3 + i * .1);
  const many = t > K.e2 + 1.4;
  NEWC.forEach((c, i) => { const vis = t > K.e1 + 2.3 && (i < 3 || many); c.visible = vis; const li = nLines === 1 ? 0 : c.userData.line; const z = nLines === 1 ? 0 : LZ[li]; const x = nLines === 1 ? -1 + i * .9 : c.userData.x; const s = sag * (1 - (x / PX) ** 2); c.position.set(x, PHH - s, z); const wind = t > K.e5 + .3; c.rotation.x = Math.sin(t * (wind ? 5 : 1.5) + i) * (wind ? .35 : .04); const wet = inn(t, K.p4 + .5, K.e4 + .6) || inn(t, K.p5 + .4, K.e5 + 1.5) ? 1 : 0; c.userData.m.color.copy(c.userData.c).multiplyScalar(1 - wet * .45); });
  const sh = P(t, K.e4 + .3, .8); SHEET.visible = SFR.visible = sh > 0; SHEET.position.set(0, PHH + .58 + (1 - eout(sh)) * 1.5, 0); SHEET.rotation.x = .12;
  WALLB.visible = inn(t, K.p5 - .2, K.e5 + .3); WALLB.position.y = 1.5 - (t > K.e5 ? P(t, K.e5, .4) * 3.2 : 0);
  for (let i = 0; i < 70; i++) { const ph = (t * 1.3 + i * .137) % 1; const x = -3 + (i * .61 % 1) * 6, z = -1.4 + (i * .37 % 1) * 3; const under = roofed && Math.abs(x) < 2.1 && Math.abs(z) < 1.1; setP(RAIN, i, x, 5 - ph * (5 - (under ? PHH + .7 : 0)), z, rain, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const dripOn = inn(t, K.p1 + .6, K.e1) || inn(t, K.p4 + .5, K.e4 + .6) || inn(t, K.p5 + .4, K.e5 + 1); for (let i = 0; i < 20; i++) { const ph = (t * 1.2 + i / 20) % 1; const c = old ? OLD[i % 3] : NEWC[i % 12]; setP(DRIP, i, c.position.x + Math.sin(i) * .1, c.position.y - .6 - ph * 1, c.position.z, dripOn && c.visible, 1); } DRIP.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 24; i++) { const ph = (t * 1.1 + i / 24) % 1; setP(WIND, i, -3 + ph * 6, .8 + (i % 6) * .25, -1 + Math.floor(i / 6) * .6, t > K.e5 + .3 && t < K.felic + 2, 1); } WIND.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.6) || inn(t, K.p3 + .3, K.p3 + 1.6) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(1.9, 0, 1.6); RAI.rotation.y = -.2; RAI.visible = t < K.e1 - .3 || t > K.felic - .3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['UNA SOGA', 'ENTRE DOS ÁRBOLES'], 540, Y, 96); label(t, K.p1, K.e1 - .3, ['LLUEVE', 'Y SE MOJA'], 540, Y, 116);
  label(t, K.e1, K.p2 - .3, ['2 POSTES', 'CON CONCRETO'], 540, Y, 108); label(t, K.p2, K.e2 - .3, ['UNA SOGA', 'NO ALCANZA'], 540, Y, 108);
  label(t, K.e2, K.p3 - .3, ['TRAVESAÑO', '+ VARIAS CUERDAS'], 540, Y, 96); label(t, K.p3, K.e3 - .3, ['CON EL PESO', 'SE CAEN'], 540, Y, 108);
  label(t, K.e3, K.p4 - .3, ['UN TENSOR', 'Y LAS APRIETAS'], 540, Y, 100); label(t, K.p4, K.e4 - .3, ['SIGUE', 'SIN TECHO'], 540, Y, 116);
  label(t, K.e4, K.p5 - .3, ['LÁMINA', 'TRANSPARENTE'], 540, Y, 108); label(t, K.p5, K.e5 - .3, ['SIN VIENTO', 'NO SE SECA'], 540, Y, 108);
  label(t, K.e5, K.felic - .3, ['DONDE', 'CORRA EL AIRE'], 540, Y, 112);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Se te ha mojado la ropa tendida?', ['Muchas veces', 'Nunca'], 1320);
}
