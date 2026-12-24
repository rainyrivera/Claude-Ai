// ================= RAI TÉCNICO · BOMBILLO DE BOTELLA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · solo alumbra de día';
const KEYS = ['oscuro', 'bombillo', 'factura', 'botella', 'agua', 'techo', 'luz', 'verde', 'cloro', 'llueve', 'lámina', 'silicona', 'tapa', 'vaso', 'noche', 'día'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero prender el'), e1: Q('Entonces llenas una'), metes: Q('y la metes'), dobla: Q('El agua dobla'), p2: Q('Pero a las semanas'), e2: Q('Entonces le echas'), p3: Q('Pero cuando llueve'), e3: Q('Entonces le pones un collar'), sella: Q('y lo sellas'), p4: Q('Pero con el sol'), e4: Q('Entonces le pones una tapita'), ojo: Q('Y ojo'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DAYBG = scene.background, NIGHT = new THREE.Color(0x0e1630);
const RT = 2.6;
// ---------- cuarto sin ventanas en corte ----------
{ const g = box(40, .2, 40, lp(0x7cc45a)); g.position.y = -.1; add(g);
  const fl = box(4.4, .1, 4, lp(0xb08a5e)); fl.position.set(0, .05, 0); add(fl);
  const wm = lp(0x9fb6c4); const bw = box(4.4, RT, .2, wm); bw.position.set(0, RT / 2, -2); add(bw); const lw = box(.2, RT, 4, lp(0x8ea6b5)); lw.position.set(-2.2, RT / 2, 0); add(lw); const rw = lw.clone(); rw.position.x = 2.2; add(rw);
  const bed = box(1.4, .45, 1.9, lp(0xf2f2f2)); bed.position.set(-1.3, .3, -.9); add(bed); const bl = box(1.4, .08, 1.3, lp(0xe25a5a)); bl.position.set(-1.3, .56, -.6); add(bl);
  const tb = box(.8, .7, .5, lp(0x9a6a3c)); tb.position.set(1.4, .4, -1.6); add(tb); const pic = box(.6, .45, .03, lp(0xf0c060)); pic.position.set(.4, 1.6, -1.88); add(pic); }
const ZT = canvasTex(256, 64); { const x = ZT.x; for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? '#aeb6bf' : '#d4dae0'; x.fillRect(i * 8, 0, 8, 64); } ZT.tx.needsUpdate = true; ZT.tx.wrapS = ZT.tx.wrapT = THREE.RepeatWrapping; ZT.tx.repeat.set(3, 1); }
const ROOF = add(M(new THREE.BoxGeometry(4.8, .06, 4.4), new THREE.MeshStandardMaterial({ map: ZT.tx, metalness: .5, roughness: .45 }))); ROOF.position.set(0, RT + .03, 0);
const HOLE = add(cyl(.15, .15, .07, new THREE.MeshBasicMaterial({ color: 0x0a0a0a }), 20)); HOLE.position.set(0, RT + .035, -.2);
// botella
const BG = add(new THREE.Group()); const prof = [[.001, 0], [.12, 0], [.13, .03], [.13, .5], [.09, .6], [.045, .66], [.045, .72]].map(([r, y]) => new THREE.Vector2(r, y));
BG.add(M(new THREE.LatheGeometry(prof, 28), new THREE.MeshStandardMaterial({ color: 0xdff4ff, transparent: true, opacity: .35, roughness: .05, side: THREE.DoubleSide, depthWrite: false }), false));
const WM = lp(0x8fd0ff, { transparent: true, opacity: .75, roughness: .05 }); const WAT = cyl(.118, .118, .6, WM, 24); WAT.position.y = .31; BG.add(WAT);
const CAP = cyl(.05, .05, .05, lp(0x2b7bd5), 12); CAP.position.y = .745; BG.add(CAP); const CAPM = CAP.material;
const CUP = cyl(.09, .07, .18, lp(0xdff4ff, { transparent: true, opacity: .55 }), 16); CUP.position.y = .78; BG.add(CUP);
const COLLAR = add(box(.7, .015, .7, lp(0xc8ccd2, { metalness: .7, roughness: .3 }))); const SIL = add(M(new THREE.TorusGeometry(.135, .025, 8, 24), lp(0xffffff), false)); SIL.rotation.x = Math.PI / 2;
const CONE = add(M(new THREE.ConeGeometry(1.9, RT - .3, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), false)); CONE.position.set(0, (RT - .3) / 2, -.2);
const SPOT = add(cyl(1.7, 1.7, .01, new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: .25, depthWrite: false }), 32)); SPOT.position.set(0, .11, -.2);
const ROOML = new THREE.PointLight(0xfff2d0, 0, 8); ROOML.position.set(0, 2, -.2); add(ROOML);
const BULBM = new THREE.MeshBasicMaterial({ color: 0x555555 }); const BULB = add(sph(.11, BULBM)); BULB.position.set(1.1, 2.2, .3);
const BILL = add(new THREE.Group()); { const c = canvasTex(160, 200); const x = c.x; x.fillStyle = '#fff'; x.fillRect(0, 0, 160, 200); x.fillStyle = '#111'; x.font = '800 22px M'; x.textAlign = 'center'; x.fillText('FACTURA', 80, 40); x.fillText('DE LUZ', 80, 66); x.fillStyle = '#ff4d61'; x.font = '900 56px M'; x.fillText('$$$', 80, 150); c.tx.needsUpdate = true; BILL.add(M(new THREE.PlaneGeometry(.6, .75), new THREE.MeshBasicMaterial({ map: c.tx, toneMapped: false }), false)); } BILL.position.set(.4, 1.7, -.5);
const CLB = add(new THREE.Group()); { const b = cyl(.08, .1, .3, lp(0xffffff), 12); CLB.add(b); const lab = box(.16, .1, .01, lp(0x2b7bd5)); lab.position.set(0, 0, .095); CLB.add(lab); }
const RAYS = parts(22, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.04, .5, .04));
const RAIN = parts(60, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .03, new THREE.BoxGeometry(.02, .28, .02)), LEAK = parts(10, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .04);
const CL = parts(8, new THREE.MeshBasicMaterial({ color: 0xffffff }), .03), CRACK = parts(10, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .02);
const PUD = add(cyl(.35, .35, .01, lp(0x3aa0ff, { transparent: true, opacity: .7 }), 20)); PUD.position.set(.05, .11, -.15);
const SUN = add(sph(1, new THREE.MeshBasicMaterial({ color: 0xffd23a }))); SUN.position.set(3, 10, -9); const MOON = add(sph(.6, new THREE.MeshBasicMaterial({ color: 0xf4f1d6 }))); MOON.position.set(3, 9, -9);
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const IN = [[1.8, 1.9, 4.6], [1.5, 1.8, 4], [-.1, 1.4, -.6], [-.1, 1.4, -.6]], TOPV = [[1.6, 4.4, 2.6], [1.3, 4.1, 2.2], [0, RT + .2, -.2], [0, RT + .2, -.2]], BOT = [[.7, 3.3, 1.2], [.55, 3.2, 1], [0, RT + .3, -.2], [0, RT + .3, -.2]], WIDE = [[5, 4.6, 7.6], [4.4, 4.2, 6.8], [0, 1.5, 0], [0, 1.5, 0]];
SHOTS = [
  [0, K.e1 - .3, ...IN],
  [K.e1 - .3, K.dobla - .2, ...TOPV],
  [K.dobla - .2, K.p2 - .3, ...IN],
  [K.p2 - .3, K.p3 - .3, ...BOT],
  [K.p3 - .3, K.e3 - .3, ...IN],
  [K.e3 - .3, K.ojo - .3, ...BOT],
  [K.ojo - .3, K.felic - .3, ...WIDE],
  [K.felic - .3, END, [1.8, 2, 5], [2.4, 2.4, 6], [-.1, 1.3, -.5], [-.1, 1.3, -.5]]
];
const CLEAR = new THREE.Color(0x8fd0ff), GREEN = new THREE.Color(0x2a7a1a);
function animWorld(t) {
  const night = inn(t, K.ojo + .3, K.felic - .3), rain = inn(t, K.p3, K.e3 + .6) || inn(t, K.sella, K.sella + 1.2); scene.background = night ? NIGHT : rain ? new THREE.Color(0x8b98a8) : DAYBG; hemi.intensity = night ? .35 : .9; sunL.intensity = night ? .2 : rain ? 1.2 : 2.6; sunAt(0, RT, 0, 8); SUN.visible = !night; MOON.visible = night;
  // botella
  const bk = P(t, K.e1 + .2, .6), ins = eout(P(t, K.metes + .3, 1)); BG.visible = bk > 0; BG.position.set(lerp(.9, 0, ins), lerp(RT + .4, RT - .36, ins) + (1 - eout(bk)) * 1.2, lerp(.6, -.2, ins));
  WAT.scale.y = Math.max(.01, P(t, K.e1 + .7, 1.2)); WAT.position.y = .31 * WAT.scale.y;
  const green = t < K.p2 + .3 ? 0 : t < K.e2 + .6 ? P(t, K.p2 + .3, 1) : 1 - P(t, K.e2 + .6, 1.2); WM.color.copy(CLEAR).lerp(GREEN, green);
  CAP.visible = true; CAPM.color.set(inn(t, K.p4 + .3, K.e4 + 1) ? 0x8a9aa8 : 0x2b7bd5); CUP.visible = t > K.e4 + .3; CUP.position.y = .78 + (1 - eout(P(t, K.e4 + .3, .6))) * .6;
  HOLE.visible = t > K.metes - .2 && ins < .9;
  const col = P(t, K.e3 + .2, .6); COLLAR.visible = col > 0; COLLAR.position.set(0, RT + .07 + (1 - eout(col)) * .6, -.2); SIL.visible = t > K.sella + .2; SIL.position.set(0, RT + .09, -.2); SIL.scale.setScalar(Math.max(.01, P(t, K.sella + .2, .6)));
  // luz
  const lit = t > K.dobla - .3 && !night; const q = lit ? Math.max(.25, 1 - green * .75) * eout(P(t, K.dobla - .3, .8)) : 0;
  CONE.visible = SPOT.visible = q > .01; CONE.material.opacity = .22 * q; SPOT.material.opacity = .28 * q; ROOML.intensity = q * 7;
  const bulb = inn(t, K.p1, K.e1) || night && t < K.felic - .3 && false; BULBM.color.set(bulb ? 0xfff0b0 : 0x555555);
  BILL.visible = inn(t, K.p1 + 1, K.e1 - .2); BILL.rotation.z = Math.sin(t * 2) * .1;
  CLB.visible = inn(t, K.e2, K.p3 - .3); CLB.position.set(.45, RT + 1.1, -.2); CLB.rotation.z = 1.9;
  for (let i = 0; i < 8; i++) { const ph = (t * 1.6 + i / 8) % 1; setP(CL, i, .25 - ph * .2, RT + .95 - ph * .2, -.2, CLB.visible && t > K.e2 + .4, 1); } CL.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 22; i++) { const ph = (t * 1 + i / 22) % 1; setP(RAYS, i, .8 + (i % 4) * .2 - ph * 1, RT + 2.6 - ph * 2.2, -.5 + Math.floor(i / 4) * .12, lit && inn(t, K.dobla - .5, K.p2), 1, .4); } RAYS.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 60; i++) { const ph = (t * 1.3 + i * .137) % 1; setP(RAIN, i, -2.4 + (i * .61 % 1) * 4.8, 6 - ph * (6 - RT - .1), -2.2 + (i * .37 % 1) * 4.4, rain, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const leak = inn(t, K.p3 + .3, K.e3 + .4); for (let i = 0; i < 10; i++) { const ph = (t * 1.4 + i / 10) % 1; setP(LEAK, i, .12 + Math.sin(i) * .03, RT - .02 - ph * (RT - .15), -.15, leak, 1); } LEAK.instanceMatrix.needsUpdate = true; PUD.visible = leak; PUD.scale.setScalar(Math.max(.01, P(t, K.p3 + .6, 1.2)));
  for (let i = 0; i < 10; i++) { const ph = (t * 2 + i / 10) % 1; setP(CRACK, i, Math.cos(i * 2) * ph * .15, RT + .75 + Math.sin(i * 2) * ph * .1, -.2 + Math.sin(i) * .05, inn(t, K.p4 + .4, K.e4), 1); } CRACK.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, .2, 1.6) || inn(t, K.p2, K.p2 + 1.3) || inn(t, K.p3 + .3, K.p3 + 1.6) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(1.45, .1, -1.0); RAI.rotation.y = -.45;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['CUARTO SIN VENTANAS', '= OSCURO'], 540, Y, 84); label(t, K.p1, K.e1 - .3, ['BOMBILLO TODO EL DÍA', '= FACTURA'], 540, Y, 80);
  label(t, K.e1, K.dobla - .3, ['BOTELLA CON AGUA', 'EN EL TECHO'], 540, Y, 90); label(t, K.dobla, K.p2 - .3, ['EL AGUA RIEGA', 'LA LUZ DEL SOL'], 540, Y, 96);
  label(t, K.p2, K.e2 - .3, ['EL AGUA', 'SE PONE VERDE'], 540, Y, 104); label(t, K.e2, K.p3 - .3, ['UN CHORRITO', 'DE CLORO'], 540, Y, 104);
  label(t, K.p3, K.e3 - .3, ['¡SE METE', 'EL AGUA!'], 540, Y, 112); label(t, K.e3, K.p4 - .3, ['COLLAR DE LÁMINA', '+ SILICONA'], 540, Y, 90);
  label(t, K.p4, K.e4 - .3, ['EL SOL', 'DAÑA LA TAPA'], 540, Y, 108); label(t, K.e4, K.ojo - .3, ['UN VASO', 'ENCIMA'], 540, Y, 116);
  label(t, K.ojo, K.felic - .3, ['DE NOCHE', 'NO ALUMBRA'], 540, Y, 108);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tienes un cuarto oscuro en tu casa?', ['Sí', 'No'], 1320);
}
