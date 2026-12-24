// ================= RAI TÉCNICO · PUERTA CORREDIZA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['puerta', 'baño', 'inodoro', 'corrediza', 'riel', 'torcido', 'nivel', 'ruedas', 'guía', 'piso', 'topes', 'manigueta', 'manija'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero al abrirla choca'), e1: Q('Entonces haces una puerta'), p2: Q('Pero si el riel'), e2: Q('Entonces lo pones con'), desp: Q('Después le pones'), p3: Q('Pero abajo'), e3: Q('Entonces pones una guía'), p4: Q('Pero al abrirla rápido'), e4: Q('Entonces le pones topes'), p5: Q('Pero sin manigueta'), e5: Q('Entonces le pones una manija'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DW = .8, DH = 2.0, WH = 2.6, X0 = 0, RY = 2.12;
// ---------- pasillo + baño ----------
{ const fl = box(6, .1, 5, lp(0xd9cfc0)); fl.position.set(.4, -.05, 0); add(fl); const wm = lp(0xe9dcc6);
  const l = box(2, WH, .15, wm); l.position.set(-1, WH / 2, 0); add(l); const r = box(1.8, WH, .15, wm); r.position.set(DW + .9, WH / 2, 0); add(r); const tp = box(DW, WH - DH, .15, wm); tp.position.set(DW / 2, DH + (WH - DH) / 2, 0); add(tp);
  const tx = tileTex('#cfe8f0', '#ffffff'); tx.repeat.set(3, 2); const bb = M(new THREE.BoxGeometry(3, WH, .1), new THREE.MeshStandardMaterial({ map: tx, roughness: .6 })); bb.position.set(.4, WH / 2, -1.4); add(bb);
  const sl = box(.15, WH, 1.4, lp(0xcfe8f0)); sl.position.set(-.6, WH / 2, -.7); add(sl); const sr = sl.clone(); sr.position.x = 1.4; add(sr);
  const toi = new THREE.Group(); const bowl = cyl(.2, .15, .38, lp(0xffffff), 16); bowl.position.y = .19; toi.add(bowl); const tank = rbox(.4, .4, .16, .04, lp(0xffffff)); tank.position.set(0, .6, -.22); toi.add(tank); const seat = cyl(.21, .21, .03, lp(0xf2f2f2), 16); seat.position.y = .39; toi.add(seat); toi.position.set(.45, 0, -.75); add(toi);
  const sink = rbox(.4, .12, .3, .05, lp(0xffffff)); sink.position.set(1.15, .85, -1.2); add(sink); }
// puerta normal (abre hacia adentro y choca)
const OLDP = add(new THREE.Group()); { const d = box(DW - .02, DH - .02, .04, lp(0x7a4a2a)); d.position.set(DW / 2, DH / 2, 0); OLDP.add(d); const k = sph(.035, lp(0xffd23a, { metalness: .6 })); k.position.set(DW - .1, 1, .04); OLDP.add(k); } OLDP.position.set(X0, 0, -.06);
// riel, nivel, puerta corrediza
const RAIL = add(box(1.9, .05, .04, lp(0x5a6270, { metalness: .6, roughness: .3 }))); const LEVEL = add(new THREE.Group()); { const b = box(.6, .06, .05, lp(0xffd23a)); LEVEL.add(b); const bub = sph(.018, new THREE.MeshBasicMaterial({ color: 0x35d39a })); bub.position.set(0, .01, .03); LEVEL.add(bub); LEVEL.userData.bub = bub; }
const BALL = add(sph(.04, lp(0xe23b2e)));
const DOOR = add(new THREE.Group()); { const d = box(DW + .1, DH - .05, .04, lp(0xd9b07a)); d.position.y = -(DH - .05) / 2 - .06; DOOR.add(d); [-.3, .3].forEach(x => { const w = cyl(.04, .04, .03, lp(0x2b2f36), 12); w.rotation.x = Math.PI / 2; w.position.set(x, .02, 0); DOOR.add(w); const p = box(.04, .1, .01, lp(0xc8ccd2)); p.position.set(x, -.05, .02); DOOR.add(p); }); const h = M(new THREE.CircleGeometry(.05, 16), new THREE.MeshBasicMaterial({ color: 0x2b2f36 }), false); h.position.set(.36, -1.05, .021); DOOR.add(h); DOOR.userData.h = h; }
const GUIDE = add(box(.06, .05, .08, lp(0x2b2f36))); GUIDE.position.set(DW + .15, .025, .12);
const CAPS = [-.12, 1.75].map(x => { const c = add(box(.04, .09, .06, lp(0xe23b2e))); c.position.set(x, RY + .02, .1); return c; });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(.85);
// ---------- tomas ----------
const HALL = [[2.4, 2, 5.6], [2, 1.9, 4.9], [.4, 1.1, -.2], [.4, 1.1, -.2]], TOPV = [[1.5, 2.5, 1.9], [1.3, 2.45, 1.6], [.8, 2.05, 0], [.8, 2.05, 0]], FLOOR = [[1.6, .7, 1.8], [1.4, .65, 1.5], [.7, .25, 0], [.7, .25, 0]], INSIDE = [[.9, 4.4, 1.6], [.8, 4.2, 1.3], [.4, .3, -.6], [.4, .3, -.6]];
SHOTS = [
  [0, K.p1 - .3, ...HALL],
  [K.p1 - .3, K.e1 - .3, ...INSIDE],
  [K.e1 - .3, K.p3 - .3, ...TOPV],
  [K.p3 - .3, K.p4 - .3, ...FLOOR],
  [K.p4 - .3, K.felic - .3, ...HALL],
  [K.felic - .3, END, [2.6, 2.1, 6], [3, 2.3, 6.8], [.4, 1.1, -.2], [.4, 1.1, -.2]]
];
function animWorld(t) {
  sunAt(.4, 1, 0, 5); hemi.intensity = 1.1;
  // puerta vieja
  OLDP.visible = t < K.e1 + .3; const op = inn(t, K.p1, K.e1) ? eout(P(t, K.p1 + .2, .7)) : 0; OLDP.rotation.y = op * 1.0 + (op > .98 ? Math.sin(t * 30) * .01 : 0);
  // riel
  const rl = P(t, K.e1 + .4, .6); RAIL.visible = rl > 0; const tilt = inn(t, K.p2, K.e2 + 1) ? .07 * (1 - P(t, K.e2 + .4, .6)) : 0; RAIL.position.set(.8, RY, .1); RAIL.rotation.z = tilt; RAIL.scale.x = Math.max(.01, rl);
  BALL.visible = inn(t, K.p2 + .3, K.e2 + .5); const bx = .1 + ((t - K.p2) * .8 % 1.6); BALL.position.set(1.7 - bx, RY + .07 + (bx - .8) * Math.tan(tilt) * -1 + .0, .1);
  LEVEL.visible = inn(t, K.e2, K.desp); LEVEL.position.set(.8, RY + .06, .12); LEVEL.rotation.z = tilt; LEVEL.userData.bub.position.x = tilt * 3;
  // puerta corrediza
  const hang = P(t, K.desp + .4, .9); DOOR.visible = hang > 0; let dx = DW / 2;
  if (inn(t, K.p4, K.e4 + .2)) { const f = P(t, K.p4 + .4, .9); dx = DW / 2 + eout(f) * 1.6; }
  else if (inn(t, K.e4 + .2, K.p5)) { const f = P(t, K.e4 + .6, .8); dx = DW / 2 + Math.sin(f * Math.PI) * .95; }
  else if (t > K.felic - .3) dx = DW / 2 + Math.sin(P(t, K.felic, 1.4) * Math.PI / 2) * .95;
  DOOR.position.set(dx, RY - .02 + (1 - eout(hang)) * .6, .12);
  const fallOff = inn(t, K.p4 + 1.3, K.e4 + .2); DOOR.rotation.set(inn(t, K.p3 + .2, K.e3 + .6) ? Math.sin(t * 5) * .12 * (1 - P(t, K.e3 + .3, .4)) : 0, 0, fallOff ? -eout(P(t, K.p4 + 1.3, .5)) * .25 : 0);
  GUIDE.visible = t > K.e3 + .3; CAPS.forEach(c => c.visible = t > K.e4 + .3); DOOR.userData.h.visible = t > K.e5 + .4;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1 + .4, K.p1 + 1.6) || inn(t, K.p4 + .4, K.p4 + 1.6) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.scale.setScalar(.75); RAI.position.set(1.75, 0, 1.1); RAI.rotation.y = -.4; RAI.visible = t < K.p1 - .3 || inn(t, K.p4 - .3, K.e4) || t > K.p5 - .3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['PUERTA NORMAL', 'BAÑO PEQUEÑO'], 540, Y, 96); label(t, K.p1, K.e1 - .3, ['¡CHOCA CON', 'EL INODORO!'], 540, Y, 104);
  label(t, K.e1, K.p2 - .3, ['RIEL ARRIBA', 'DEL MARCO'], 540, Y, 108); label(t, K.p2, K.e2 - .3, ['RIEL TORCIDO', '= SE VA SOLA'], 540, Y, 100);
  label(t, K.e2, K.desp - .3, ['CON NIVEL', 'DERECHITO'], 540, Y, 112); label(t, K.desp, K.p3 - .3, ['2 RUEDAS', 'Y SE CUELGA'], 540, Y, 112);
  label(t, K.p3, K.e3 - .3, ['ABAJO', 'SE MUEVE'], 540, Y, 120); label(t, K.e3, K.p4 - .3, ['GUÍA', 'EN EL PISO'], 540, Y, 120);
  label(t, K.p4, K.e4 - .3, ['RÁPIDO', '= SE SALE'], 540, Y, 120); label(t, K.e4, K.p5 - .3, ['TOPES EN', 'LOS DOS LADOS'], 540, Y, 104);
  label(t, K.p5, K.e5 - .3, ['¿DE DÓNDE', 'LA AGARRO?'], 540, Y, 110); label(t, K.e5, K.felic - .3, ['MANIJA', 'HUNDIDA'], 540, Y, 120);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Qué puerta de tu casa estorba?', ['Baño', 'Cuarto'], 1320);
}
