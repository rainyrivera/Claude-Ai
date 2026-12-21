// ================= RAI TÉCNICO · CALENTADOR SOLAR CASERO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · con sol fuerte el agua puede salir muy caliente: pruébala antes';
const KEYS = ['solar', 'manguera', 'negra', 'negro', 'viento', 'caja', 'aislante', 'transparente', 'tanque', 'liviana', 'noche', 'caliente', 'fría', 'factura'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero el agua sale'), e1: Q('Entonces haces'), negro: Q('Lo negro absorbe'), p2: Q('Pero el viento'), e2: Q('Entonces la metes'), tapas: Q('y la tapas'), p3: Q('Pero el agua caliente'), e3: Q('Entonces pones un'), liv: Q('El agua caliente es'), p4: Q('Pero de noche'), e4: Q('Entonces forras'), cuid: Q('Y cuidado'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DAYBG = scene.background, NIGHT = new THREE.Color(0x101a33);
const RT = 3.2; // techo
// ---------- casa en corte (baño) ----------
{ const tx = tileTex('#cfe8f0', '#ffffff'); tx.repeat.set(3, 1); const bw = M(new THREE.BoxGeometry(8, RT, .3), new THREE.MeshStandardMaterial({ map: tx, roughness: .7 })); bw.position.set(0, RT / 2, -4); add(bw);
  const lw = box(.3, RT, 6, lp(0xcfe8f0)); lw.position.set(-4, RT / 2, -1); add(lw); const rw = box(.3, RT, 6, lp(0xf3dfc4)); rw.position.set(4, RT / 2, -1); add(rw);
  const fl = box(8, .2, 6, lp(0xe8e1d4)); fl.position.set(0, .1, -1); add(fl);
  const sl = box(8.4, .3, 6.4, lp(0xb9bcc2)); sl.position.set(0, RT + .15, -1); add(sl);
  const arm = cyl(.05, .05, .6, lp(0xc8ccd2, { metalness: .7 }), 8); arm.rotation.x = Math.PI / 2; arm.position.set(-2.4, 2.65, -3.6); add(arm);
  const hd = cyl(.28, .2, .15, lp(0xc8ccd2, { metalness: .7 }), 16); hd.position.set(-2.4, 2.58, -3.3); add(hd);
  const tray = box(1.6, .12, 1.6, lp(0xffffff)); tray.position.set(-2.4, .26, -3); add(tray); }
const SHOWER = parts(40, new THREE.MeshBasicMaterial({ color: 0x5aa8f0 }), .035, new THREE.BoxGeometry(.03, .2, .03));
const TH = canvasTex(256, 128); const THM = M(new THREE.PlaneGeometry(1.3, .65), new THREE.MeshBasicMaterial({ map: TH.tx, toneMapped: false }), false); THM.position.set(-1.75, 1.05, -3.83); add(THM);
function drawTh(v) { const x = TH.x; x.fillStyle = '#0d1730'; x.fillRect(0, 0, 256, 128); x.font = '900 70px M'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = v < 25 ? '#6cc4ff' : v < 50 ? '#ffb020' : '#ff4d61'; x.fillText(v + '°', 128, 66); TH.tx.needsUpdate = true; }
const BILL = add(new THREE.Group()); { const C = canvasTex(160, 200); const x = C.x; x.fillStyle = '#fff'; x.fillRect(0, 0, 160, 200); x.fillStyle = '#111'; x.font = '800 22px M'; x.textAlign = 'center'; x.fillText('FACTURA', 80, 40); x.fillText('DE LUZ', 80, 66); x.fillStyle = '#ff4d61'; x.font = '900 56px M'; x.fillText('$$$', 80, 150); C.tx.needsUpdate = true; const p = M(new THREE.PlaneGeometry(.8, 1), new THREE.MeshBasicMaterial({ map: C.tx, toneMapped: false }), false); BILL.add(p); } BILL.position.set(-1.6, 2.2, -2.6);
// ---------- colector en el techo ----------
const COL = add(new THREE.Group()); COL.position.set(-.4, RT + .9, -1.2); COL.rotation.x = .5;
const BOARD = box(2.6, .08, 1.8, lp(0x8a5a2c)); COL.add(BOARD);
class Spiral extends THREE.Curve { getPoint(u) { const a = u * Math.PI * 2 * 5.5, r = .12 + u * .66; return new THREE.Vector3(Math.cos(a) * r * 1.35, .1, Math.sin(a) * r); } }
const HOSEM = lp(0x1d1f25, { roughness: .5, emissive: 0xff5500, emissiveIntensity: 0 }); const HOSE = M(new THREE.TubeGeometry(new Spiral(), 300, .05, 8), HOSEM); COL.add(HOSE);
const BOXW = new THREE.Group(); { const w = lp(0xffffff); [[0, .15, -.95, 2.8, .3, .1], [0, .15, .95, 2.8, .3, .1], [-1.35, .15, 0, .1, .3, 2], [1.35, .15, 0, .1, .3, 2]].forEach(([x, y, z, a, b, c]) => { const m = box(a, b, c, w); m.position.set(x, y, z); BOXW.add(m); }); const ins = box(2.6, .08, 1.8, lp(0xffd23a)); ins.position.y = -.08; BOXW.add(ins); } COL.add(BOXW);
const COVER = box(2.8, .02, 2, lp(0xdff4ff, { transparent: true, opacity: .3, roughness: .05, depthWrite: false })); COVER.position.y = .32; COL.add(COVER);
// tanque elevado
const STAND = add(new THREE.Group()); { [[-.4, -.4], [.4, -.4], [-.4, .4], [.4, .4]].forEach(([a, b]) => { const l = cyl(.05, .05, 1.8, lp(0x6b7380, { metalness: .6 }), 6); l.position.set(a, .9, b); STAND.add(l); }); const p = box(1.1, .08, 1.1, lp(0x6b7380)); p.position.y = 1.8; STAND.add(p); } STAND.position.set(2.4, RT + .3, -2.2);
const TANKM = lp(0x3a7bd5, { roughness: .4 }); const TANK = add(cyl(.55, .55, 1.2, TANKM, 22)); TANK.position.set(2.4, RT + .3 + 1.84 + .6, -2.2);
const WRAP = add(cyl(.63, .63, 1.3, lp(0xc8ccd2, { metalness: .6, roughness: .35 }), 22)); WRAP.position.copy(TANK.position);
const PIPEC = new THREE.CatmullRomCurve3([V(2.2, RT + 2.3, -2.2), V(1.5, RT + 1.3, -2.1), V(.7, RT + .5, -.7)]), PIPEH = new THREE.CatmullRomCurve3([V(.4, RT + 1.5, -1.9), V(1.5, RT + 2.6, -2.2), V(2.2, RT + 2.9, -2.2)]);
const PCOL = add(M(new THREE.TubeGeometry(PIPEC, 30, .06, 8), lp(0x6cc4ff), false)), PHOT = add(M(new THREE.TubeGeometry(PIPEH, 30, .06, 8), lp(0xff7a5a), false));
const DOWNP = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(2.4, RT + 1.8, -2.2), V(2.4, RT + .4, -2.2), V(-2.4, RT - .1, -3.6), V(-2.4, 2.9, -3.6)]), 40, .05, 8), lp(0xc8ccd2), false));
// partículas
const RAYS = parts(26, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.06, .6, .06));
const WIND = parts(30, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }), .04, new THREE.BoxGeometry(.6, .03, .03));
const HEAT = parts(22, new THREE.MeshBasicMaterial({ color: 0xff5a1f }), .06);
const HOT = parts(20, new THREE.MeshBasicMaterial({ color: 0xff4d2a }), .07), COLD = parts(20, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .07);
const SUN = add(sph(1.2, new THREE.MeshBasicMaterial({ color: 0xffd23a }))); SUN.position.set(-4, 13, -14); const MOON = add(sph(.8, new THREE.MeshBasicMaterial({ color: 0xf4f1d6 }))); MOON.position.set(-4, 12, -14);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); 
// ---------- tomas ----------
const WIDE = [[7.4, 8.6, 12.4], [6.8, 8.2, 11.4], [.4, RT + .6, -1.6], [.4, RT + .6, -1.6]], ROOF = [[2.6, 7.4, 4.6], [2.2, 7, 4], [-.4, RT + .7, -1.2], [-.4, RT + .7, -1.2]], BATH = [[-1.2, 2.1, 3.6], [-1.4, 2, 2.8], [-1.45, 1.5, -2.8], [-1.45, 1.5, -2.8]], TANKV = [[6.4, 7.6, 5.4], [5.8, 7.2, 4.6], [1, RT + 1.5, -1.8], [1, RT + 1.5, -1.8]];
SHOTS = [
  [0, K.p1 - .3, ...BATH],
  [K.p1 - .3, K.e1 - .3, ...BATH],
  [K.e1 - .3, K.p2 - .3, ...ROOF],
  [K.p2 - .3, K.p3 - .3, ...ROOF],
  [K.p3 - .3, K.p4 - .3, ...TANKV],
  [K.p4 - .3, K.cuid - .3, ...WIDE],
  [K.cuid - .3, K.felic - .3, ...BATH],
  [K.felic - .3, END, [6.8, 8.2, 11.4], [7.6, 8.8, 13], [.2, RT + .4, -1.4], [.2, RT + .4, -1.4]]
];
function animWorld(t) {
  const night = inn(t, K.p4 - .3, K.cuid - .3); scene.background = night ? NIGHT : DAYBG; hemi.intensity = night ? .4 : 1.1; sunL.intensity = night ? .25 : 2.6; sunAt(0, RT, -1, 12); SUN.visible = !night; MOON.visible = night;
  // tablero + manguera
  const b = P(t, K.e1 + .2, .8); COL.visible = b > 0; COL.scale.setScalar(Math.max(.01, b));
  const hose = P(t, K.e1 + .9, 1.4); HOSE.visible = hose > 0; HOSE.scale.setScalar(Math.max(.01, hose));
  const warm = inn(t, K.negro, K.p2 + .6) ? 1 : inn(t, K.p2 + .6, K.e2 + 1) ? .35 : t > K.tapas + .5 && !night ? 1 : 0; HOSEM.emissiveIntensity = warm * .16;
  for (let i = 0; i < 26; i++) { const ph = (t * .9 + i / 26) % 1; setP(RAYS, i, -1.6 + (i % 9) * .4, RT + 4.6 - ph * 3.4, -2.2 + Math.floor(i / 9) * .7, inn(t, K.negro - .3, K.p2) || inn(t, K.tapas + .3, K.p3), 1); } RAYS.instanceMatrix.needsUpdate = true;
  const windOn = inn(t, K.p2, K.e2 + .3); for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; setP(WIND, i, -4 + ph * 8, RT + .8 + (i % 5) * .25, -2.4 + Math.floor(i / 5) * .4, windOn, 1); } WIND.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 22; i++) { const ph = (t * .8 + i / 22) % 1; setP(HEAT, i, -.4 + Math.sin(i * 2) * 1 + ph * (windOn ? 3 : 0), RT + 1.1 + ph * 1.2, -1.2 + Math.cos(i) * .6, inn(t, K.negro + .5, K.e2 + .3), 1); } HEAT.instanceMatrix.needsUpdate = true;
  // caja + tapa
  const bx = P(t, K.e2 + .2, .8); BOXW.visible = bx > 0; BOXW.position.y = (1 - eout(bx)) * 1.2; const cv = P(t, K.tapas + .1, .7); COVER.visible = cv > 0; COVER.position.y = .32 + (1 - eout(cv)) * 1;
  // tanque + termosifón
  const tk = P(t, K.e3 + .2, 1); STAND.visible = TANK.visible = tk > 0; STAND.scale.y = Math.max(.01, tk); TANK.position.y = RT + .3 + 1.84 + .6 + (1 - eout(tk)) * 2;
  PCOL.visible = PHOT.visible = t > K.e3 + 1; DOWNP.visible = t > K.e3 + 1;
  const flow = t > K.liv - .2 && !night; for (let i = 0; i < 20; i++) { const ph = (t * .45 + i / 20) % 1; const h = PIPEH.getPoint(ph), c = PIPEC.getPoint(ph); setP(HOT, i, h.x, h.y, h.z, flow, 1); setP(COLD, i, c.x, c.y, c.z, flow, 1); } HOT.instanceMatrix.needsUpdate = true; COLD.instanceMatrix.needsUpdate = true;
  const tempT = night ? (t > K.e4 + .5 ? .8 : 1 - P(t, K.p4 + .5, 2) * .8) : t > K.liv ? Math.min(1, P(t, K.liv, 3)) : 0; TANKM.color.setRGB(lerp(.23, .95, tempT), lerp(.48, .35, tempT), lerp(.84, .25, tempT));
  const wr = P(t, K.e4 + .2, 1); WRAP.visible = wr > 0; WRAP.scale.set(1, Math.max(.01, wr), 1); WRAP.position.copy(TANK.position); WRAP.position.y -= (1 - wr) * .6;
  // ducha y temperatura
  const showerOn = t < K.e1 || t > K.cuid - .4; const temp = t < K.e1 ? 18 : t < K.cuid ? 40 : t < K.felic ? 62 : 38;
  SHOWER.material.color.set(temp < 25 ? 0x5aa8f0 : temp < 50 ? 0xffb020 : 0xff4d61);
  for (let i = 0; i < 40; i++) { const ph = (t * 1.6 + i * .137) % 1; const a = i * 2.4, r = (i % 7) / 7 * .2 + ph * .25; setP(SHOWER, i, -2.4 + Math.cos(a) * r, 2.45 - ph * 2.1, -3.3 + Math.sin(a) * r, showerOn, 1); } SHOWER.instanceMatrix.needsUpdate = true;
  drawTh(temp);
  BILL.visible = inn(t, K.p1 + 1.2, K.e1 - .2); BILL.position.y = 1.6 + Math.sin(t * 3) * .05; BILL.rotation.z = Math.sin(t * 2) * .1;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.cuid, K.cuid + 1.4) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const bath = t < K.e1 - .3 || inn(t, K.cuid - .3, K.felic - .3);
  if (bath) { RAI.position.set(-.35, .2, -3.2); RAI.rotation.y = -.2; } else if (t > K.felic - .3) { RAI.position.set(-1.4, RT + .3, 1.3); RAI.rotation.y = .2; } else { RAI.position.set(-2.9, RT + .3, .3); RAI.rotation.y = .5; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['DUCHA', 'EN CASA'], 540, Y, 110);
  label(t, K.p1, K.e1 - .3, ['AGUA FRÍA', '+ FACTURA ALTA'], 540, Y, 92);
  label(t, K.e1, K.negro - .2, ['MANGUERA NEGRA', 'EN ESPIRAL'], 540, Y, 92); label(t, K.negro, K.p2 - .3, ['LO NEGRO ABSORBE', 'EL CALOR'], 540, Y, 84);
  label(t, K.p2, K.e2 - .3, ['EL VIENTO', 'ROBA EL CALOR'], 540, Y, 96); label(t, K.e2, K.p3 - .3, ['CAJA + AISLANTE', '+ TAPA TRANSPARENTE'], 540, Y, 76);
  label(t, K.p3, K.e3 - .3, ['¿Y EL AGUA', 'CALIENTE?'], 540, Y, 104); label(t, K.e3, K.liv - .2, ['TANQUE MÁS', 'ARRIBA'], 540, Y, 104); label(t, K.liv, K.p4 - .3, ['LA CALIENTE SUBE,', 'LA FRÍA BAJA'], 540, Y, 84);
  label(t, K.p4, K.e4 - .3, ['DE NOCHE', 'SE ENFRÍA'], 540, Y, 104); label(t, K.e4, K.cuid - .3, ['FORRA', 'EL TANQUE'], 540, Y, 104);
  label(t, K.cuid, K.felic - .3, ['¡CUIDADO!', 'PRUÉBALA ANTES'], 540, Y, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿En tu casa el agua sale fría?', ['Sí', 'No'], 1320);
}
