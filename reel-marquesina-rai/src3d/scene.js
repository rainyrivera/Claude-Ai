// ================= RAI TÉCNICO · MARQUESINA PARA EL CARRO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · por el viento de tormentas, que la revise un ingeniero';
const KEYS = ['carro', 'sol', 'lluvia', 'marquesina', 'esquinas', 'hoyos', 'postes', 'viento', 'concreto', 'vigas', 'correas', 'plano', 'inclinas', 'láminas', 'canaleta', 'ingeniero'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero el sol le'), e1: Q('Entonces haces una'), marcas: Q('Marcas cuatro esquinas'), hoyos: Q('y abres hoyos'), p2: Q('Pero si entierras'), e2: Q('Entonces echas concreto'), rectos: Q('y pones los postes'), p3: Q('Pero los postes solos'), e3: Q('Entonces los unes'), correas: Q('y encima pones correas'), p4: Q('Pero si el techo'), e4: Q('Entonces lo inclinas'), lam: Q('y atornillas las'), p5: Q('Pero el agua cae'), e5: Q('Entonces le pones'), lejos: Q('para llevarla lejos'), ing: Q('Y por el'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DAYBG = scene.background, RAINBG = new THREE.Color(0x8b98a8);
// ---------- terreno + casa ----------
{ const g = box(40, .2, 40, lp(0x7cc45a)); g.position.y = -.1; add(g); const pad = box(4.6, .04, 6, lp(0xb9b2a4)); pad.position.set(.2, .02, 0); add(pad);
  const w = box(.4, 4.2, 9, lp(0xf3dfc4)); w.position.set(-3.2, 2.1, 0); add(w); const rf = box(1.6, .2, 9.4, lp(0x9a5a3a)); rf.position.set(-3.4, 4.3, 0); add(rf);
  const d = box(.06, 2.1, 1, lp(0x7a4a2a)); d.position.set(-2.98, 1.05, -2.8); add(d); const wi = box(.06, 1, 1.2, lp(0x9fd4f0)); wi.position.set(-2.98, 2, 1.4); add(wi); }
// carro
const CAR = add(new THREE.Group()); const PAINT = lp(0xd8332f, { roughness: .35 });
{ const b = rbox(1.6, .6, 3.4, .12, PAINT); b.position.y = .55; CAR.add(b); const c = rbox(1.4, .5, 1.8, .12, PAINT); c.position.set(0, 1.08, -.2); CAR.add(c);
  const gl = lp(0x2a3d55, { roughness: .1 }); const wf = box(1.3, .4, .05, gl); wf.position.set(0, 1.08, .72); wf.rotation.x = -.35; CAR.add(wf); [-1, 1].forEach(s => { const sw = box(.05, .36, 1.5, gl); sw.position.set(s * .71, 1.1, -.2); CAR.add(sw); });
  [[-.8, 1.1], [.8, 1.1], [-.8, -1.1], [.8, -1.1]].forEach(([x, z]) => { const w = cyl(.3, .3, .2, lp(0x1d1f25), 16); w.rotation.z = Math.PI / 2; w.position.set(x, .3, z); CAR.add(w); }); }
CAR.position.set(.1, 0, -.2);
const PX = [-1.5, 1.5], PZ = [-2.2, 2.0];
// estacas e hilo
const STAKES = new THREE.Group(); add(STAKES); PX.forEach(x => PZ.forEach(z => { const s = box(.06, .5, .06, lp(0xd9a35a)); s.position.set(x, .25, z); STAKES.add(s); }));
const STRING = new THREE.Group(); add(STRING); { const sm = new THREE.MeshBasicMaterial({ color: 0xffffff }); [[0, .45, PZ[0], 3, .02, .02], [0, .45, PZ[1], 3, .02, .02], [PX[0], .45, -.1, .02, .02, 4.2], [PX[1], .45, -.1, .02, .02, 4.2]].forEach(([x, y, z, a, b, c]) => { const m = M(new THREE.BoxGeometry(a, b, c), sm, false); m.position.set(x, y, z); STRING.add(m); }); }
const HOLES = [], CONC = [], POSTS = [], PILES = [];
PX.forEach(x => PZ.forEach(z => { const h = cyl(.24, .24, .03, lp(0x2a1c10), 16); h.position.set(x, .03, z); add(h); HOLES.push(h); const p = sph(.3, lp(0x8a6038, { flatShading: true })); p.scale.y = .45; p.position.set(x + .45, .05, z + .2); add(p); PILES.push(p);
  const c = cyl(.27, .27, .12, lp(0xa9adb3), 16); c.position.set(x, .06, z); add(c); CONC.push(c);
  const po = box(.14, 1, .14, lp(0x5a6270, { metalness: .5, roughness: .4 })); add(po); po.userData = { x, z }; POSTS.push(po); }));
const BEAMS = PX.map(x => { const b = box(.16, .2, 4.6, lp(0x4a5260, { metalness: .5 })); add(b); b.userData.x = x; return b; });
const PURL = []; for (let i = 0; i < 5; i++) { const p = box(3.5, .08, .1, lp(0x7a828f, { metalness: .4 })); add(p); p.userData.z = -2.3 + i * 1.08; PURL.push(p); }
// láminas
const ST = canvasTex(256, 64); { const x = ST.x; for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#9fb3c4' : '#c9d6e0'; x.fillRect(0, i * 4, 256, 4); } ST.tx.needsUpdate = true; ST.tx.wrapS = ST.tx.wrapT = THREE.RepeatWrapping; ST.tx.repeat.set(1, 3); }
const SHEETS = []; for (let i = 0; i < 4; i++) { const s = M(new THREE.BoxGeometry(3.7, .05, 1.3), new THREE.MeshStandardMaterial({ map: ST.tx, metalness: .5, roughness: .4 })); add(s); s.userData.z = -2.25 + i * 1.18 + .55; SHEETS.push(s); }
const SCREWS = parts(24, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .04);
const PUD = add(cyl(.9, .9, .03, lp(0x3aa0ff, { transparent: true, opacity: .8, roughness: .05 }), 24));
const GUT = add(M(new THREE.CylinderGeometry(.12, .12, 4.8, 12, 1, true, 0, Math.PI), lp(0xe9ecef, { side: THREE.DoubleSide }), false)); GUT.rotation.x = Math.PI / 2;
const DOWN = add(cyl(.07, .07, 2.4, lp(0xe9ecef), 10)); const OUTP = add(cyl(.07, .07, 2, lp(0xe9ecef), 10)); OUTP.rotation.z = Math.PI / 2;
const RAIN = parts(70, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .03, new THREE.BoxGeometry(.025, .3, .025));
const RUN = parts(40, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .05);
const RAYS = parts(24, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.05, .6, .05));
const WIND = parts(26, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }), .04, new THREE.BoxGeometry(.7, .03, .03));
const MIX = parts(20, new THREE.MeshBasicMaterial({ color: 0x9a9ea6 }), .06);
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const WIDE = [[7.6, 5, 10.2], [7, 4.7, 9.3], [-.2, 1.5, 0], [-.2, 1.5, 0]], GROUND = [[5.6, 3.4, 7.6], [5, 3, 6.8], [0, .5, 0], [0, .5, 0]], TOP = [[5, 7, 6.4], [4.6, 6.6, 5.6], [0, 2.4, 0], [0, 2.4, 0]], SIDE = [[6.2, 3.2, 5.4], [5.6, 3, 4.8], [1.3, 1.6, .4], [1.3, 1.6, .4]];
SHOTS = [
  [0, K.e1 - .3, ...WIDE],
  [K.e1 - .3, K.e2 - .3, ...GROUND],
  [K.e2 - .3, K.e3 - .3, ...WIDE],
  [K.e3 - .3, K.p4 - .3, ...TOP],
  [K.p4 - .3, K.p5 - .3, ...TOP],
  [K.p5 - .3, K.ing - .3, ...SIDE],
  [K.ing - .3, K.felic - .3, ...WIDE],
  [K.felic - .3, END, [7.4, 5, 9.6], [8.4, 5.6, 11.4], [0, 1.4, 0], [0, 1.4, 0]]
];
function animWorld(t) {
  const rainy = inn(t, K.p1 + 1.6, K.e1 - .2) || inn(t, K.p4, K.e4) || inn(t, K.p5 - .3, K.ing); scene.background = rainy ? RAINBG : DAYBG; sunL.intensity = rainy ? 1.2 : 2.6; sunAt(0, 1, 0, 12);
  const sunny = inn(t, K.p1, K.p1 + 1.6); for (let i = 0; i < 24; i++) { const ph = (t * 1 + i / 24) % 1; setP(RAYS, i, -1 + (i % 6) * .45 + ph * .8, 5 - ph * 3.6, -1.6 + Math.floor(i / 6) * .9, sunny, 1, .25); } RAYS.instanceMatrix.needsUpdate = true;
  PAINT.color.set(0xd8332f).lerp(new THREE.Color(0xe8b0a8), t > K.p1 + .5 && t < K.e1 ? P(t, K.p1 + .5, 1.2) * .7 : 0);
  // estacas, hoyos
  const mk = P(t, K.marcas, .8); STAKES.visible = STRING.visible = mk > 0 && t < K.e3; STAKES.scale.y = Math.max(.01, mk);
  HOLES.forEach((h, i) => { const k = P(t, K.hoyos + i * .25, .4); h.visible = k > 0 && t < K.e2 + 1; h.scale.set(Math.max(.01, k), 1, Math.max(.01, k)); });
  PILES.forEach((p, i) => { p.visible = t > K.hoyos + i * .25 && t < K.e2 + 1; });
  CONC.forEach((c, i) => { const k = P(t, K.e2 + .3 + i * .2, .5); c.visible = k > 0; c.scale.y = Math.max(.01, k); });
  for (let i = 0; i < 20; i++) { const ph = (t * 1.6 + i / 20) % 1; const j = i % 4; setP(MIX, i, PX[j >> 1] + Math.sin(i) * .05, 1.2 - ph * 1.1, PZ[j & 1], inn(t, K.e2 + .2, K.rectos), 1); } MIX.instanceMatrix.needsUpdate = true;
  // altura del techo
  const inc = eout(P(t, K.e4 + .2, 1.2)); const H = x => 2.6 - inc * x * .1; const ang = Math.atan2(inc * .3, 3);
  POSTS.forEach((p, i) => { const k = P(t, K.p2 - .1 + i * .15, .5); p.visible = k > 0; const h = H(p.userData.x); p.scale.y = h; let fall = 0; if (inn(t, K.p2 + 1.4, K.e2 + .3)) fall = eout(P(t, K.p2 + 1.4 + i * .15, .9)) * 1.25; p.rotation.set(0, 0, 0); p.rotation.z = -fall; const ox = Math.sin(fall) * h / 2, oy = Math.cos(fall) * h / 2; p.position.set(p.userData.x + ox, oy + (1 - eout(k)) * 3, p.userData.z); });
  BEAMS.forEach((b, i) => { const k = P(t, K.e3 + .3 + i * .3, .6); b.visible = k > 0; b.position.set(b.userData.x, H(b.userData.x) + .1 + (1 - eout(k)) * 2, -.1); });
  PURL.forEach((p, i) => { const k = P(t, K.correas + .2 + i * .2, .5); p.visible = k > 0; p.position.set(0, 2.76 + (1 - eout(k)) * 2, p.userData.z); p.rotation.z = -ang; });
  SHEETS.forEach((s, i) => { const k = P(t, K.p4 - .2 + (t > K.lam ? 0 : i * .12), .5); s.visible = k > 0; const lift = t > K.lam - .1 ? i * .035 : 0; s.position.set(0, 2.84 + lift + (1 - eout(k)) * 2, s.userData.z); s.rotation.z = -ang; s.rotation.x = t > K.lam - .1 ? -.03 : 0; });
  const sc = t > K.lam + .3; for (let i = 0; i < 24; i++) { const z = SHEETS[i % 4].userData.z, x = -1.4 + Math.floor(i / 4) * .56; setP(SCREWS, i, x, 2.84 + (i % 4) * .035 + .06 - x * Math.tan(ang), z + (i % 2 ? .45 : -.45), sc && t > K.lam + .3 + i * .03, 1); } SCREWS.instanceMatrix.needsUpdate = true;
  PUD.visible = inn(t, K.p4 + .6, K.e4 + .9); PUD.position.set(.1, 2.9, 0); PUD.scale.setScalar(Math.min(1, P(t, K.p4 + .6, 1.2)) * Math.max(0, 1 - P(t, K.e4 + .2, .7)) + .01);
  const roof = t > K.p4; const gut = P(t, K.e5 + .2, .7); GUT.visible = gut > 0; GUT.position.set(1.95, H(1.5) + .02 + (1 - eout(gut)) * 1, -.1);
  DOWN.visible = OUTP.visible = t > K.lejos - .1; DOWN.position.set(1.95, H(1.5) / 2, 2.3); DOWN.scale.y = H(1.5) / 2.4; OUTP.position.set(2.95, .07, 2.3);
  // lluvia
  for (let i = 0; i < 70; i++) { const ph = (t * 1.3 + i * .137) % 1; const x = -2.6 + (i * .61 % 1) * 5.6, z = -2.8 + (i * .37 % 1) * 5.6; const under = roof && Math.abs(x) < 1.85 && z > -2.4 && z < 2.3; const top = under ? H(x) + .3 : .1; const y = 6 - ph * (6 - top); setP(RAIN, i, x, y, z, rainy, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const sideRun = inn(t, K.p5 - .3, K.e5 + .6), gutRun = t > K.e5 + .6 && inn(t, K.p5, K.ing);
  for (let i = 0; i < 40; i++) { const ph = (t * 1.5 + i / 40) % 1; let x, y, z, v = false; if (sideRun) { x = 1.95; z = -2.2 + (i % 10) * .47; y = H(1.5) - ph * H(1.5); v = true; } else if (gutRun) { if (i < 20) { x = 1.95; z = -2.2 + ph * 4.5; y = H(1.5); } else { x = 1.95 + (ph > .6 ? (ph - .6) * 6 : 0); z = 2.3; y = Math.max(.1, H(1.5) * (1 - ph / .6)); } v = true; } setP(RUN, i, x || 0, y || 0, z || 0, v, 1); } RUN.instanceMatrix.needsUpdate = true;
  const windOn = inn(t, K.p2 + .8, K.e2) || inn(t, K.ing, K.felic - .3); for (let i = 0; i < 26; i++) { const ph = (t * 1.2 + i / 26) % 1; setP(WIND, i, -3 + ph * 7, .8 + (i % 6) * .45, -2.5 + Math.floor(i / 6) * 1.2, windOn, 1); } WIND.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.p2 + 1.4, K.p2 + 2.6) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(2.8, 0, 2.1); RAI.rotation.y = .1; RAI.visible = !inn(t, K.e3 - .3, K.ing - .3);
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['CARRO', 'AL AIRE LIBRE'], 540, Y, 104); label(t, K.p1, K.e1 - .3, ['SOL + LLUVIA', 'TODOS LOS DÍAS'], 540, Y, 92);
  label(t, K.e1, K.hoyos - .2, ['MARCA LAS', '4 ESQUINAS'], 540, Y, 104); label(t, K.hoyos, K.p2 - .3, ['HOYOS PARA', 'LOS POSTES'], 540, Y, 104);
  label(t, K.p2, K.e2 - .3, ['SIN CONCRETO', 'EL VIENTO LOS TUMBA'], 540, Y, 80); label(t, K.e2, K.p3 - .3, ['CONCRETO', '+ POSTES RECTOS'], 540, Y, 92);
  label(t, K.p3, K.e3 - .3, ['POSTES SOLOS', 'NO AGUANTAN'], 540, Y, 96); label(t, K.e3, K.correas - .2, ['VIGAS', 'DE METAL'], 540, Y, 120); label(t, K.correas, K.p4 - .3, ['CORREAS', 'ATRAVESADAS'], 540, Y, 104);
  label(t, K.p4, K.e4 - .3, ['TECHO PLANO', '= AGUA ENCIMA'], 540, Y, 96); label(t, K.e4, K.lam - .2, ['INCLÍNALO', 'UN POCO'], 540, Y, 108); label(t, K.lam, K.p5 - .3, ['LÁMINAS', 'MONTADAS'], 540, Y, 110);
  label(t, K.p5, K.e5 - .3, ['EL AGUA CAE', 'DE UN LADO'], 540, Y, 104); label(t, K.e5, K.ing - .3, ['CANALETA', 'Y BAJANTE'], 540, Y, 108);
  label(t, K.ing, K.felic - .3, ['QUE LA REVISE', 'UN INGENIERO'], 540, Y, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu carro duerme al sol?', ['Sí', 'No'], 1320);
}
