// ================= RAI TÉCNICO · ESCRITORIO PLEGABLE (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['escritorio', 'cuarto', 'plegable', 'pared', 'postes', 'firme', 'hueco', 'listón', 'tarugos', 'bisagras', 'cadenas', 'patas', 'pestillo', 'peso'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero el escritorio ocupa'), e1: Q('Entonces haces un escritorio'), busca: Q('Primero buscas'), p2: Q('Pero si atornillas'), e2: Q('Entonces pones un listón'), desp: Q('Después pegas'), p3: Q('Pero cuando la bajas'), e3: Q('Entonces le pones dos cadenas'), p4: Q('Pero cuando la subes'), e4: Q('Entonces le pones un pestillo'), p5: Q('Pero si le pones mucho'), nada: Q('Entonces nada de'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const WZ = -1.4, DY = .75;
// ---------- cuarto pequeño ----------
{ const fl = box(3.4, .1, 3.4, lp(0xb08a5e)); fl.position.set(0, -.05, .2); add(fl); const bw = box(3.4, 2.6, .2, lp(0xcfe0e8)); bw.position.set(0, 1.3, WZ - .1); add(bw); const lw = box(.2, 2.6, 3.4, lp(0xbdd0da)); lw.position.set(-1.7, 1.3, .2); add(lw);
  const bed = box(1, .45, 2, lp(0xf2f2f2)); bed.position.set(-1.15, .25, .3); add(bed); const bl = box(1, .08, 1.4, lp(0x6c93b8)); bl.position.set(-1.15, .5, .6); add(bl); const pic = box(.5, .4, .03, lp(0xf0c060)); pic.position.set(.9, 1.9, WZ + .01); add(pic); }
const OLDD = add(new THREE.Group()); { const tp = box(1.6, .05, .8, lp(0x9a6a3c)); tp.position.y = DY; OLDD.add(tp); [[-.75, -.35], [.75, -.35], [-.75, .35], [.75, .35]].forEach(([x, z]) => { const l = box(.05, DY, .05, lp(0x7a5230)); l.position.set(x, DY / 2, z); OLDD.add(l); }); } OLDD.position.set(.5, 0, .1);
const CHAIR = add(new THREE.Group()); { const s = box(.45, .05, .45, lp(0x2b2f36)); s.position.y = .45; CHAIR.add(s); const b = box(.45, .5, .05, lp(0x2b2f36)); b.position.set(0, .72, .2); CHAIR.add(b); [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]].forEach(([x, z]) => { const l = cyl(.02, .02, .45, lp(0x555a60), 5); l.position.set(x, .22, z); CHAIR.add(l); }); }
// detector y postes
const FINDER = add(rbox(.12, .2, .05, .02, lp(0xffd23a))); const STUDV = [-.45, .45].map(x => { const s = add(box(.12, 2.4, .01, new THREE.MeshBasicMaterial({ color: 0x35d39a, transparent: true, opacity: .45 }))); s.position.set(x, 1.25, WZ + .015); return s; });
const BADSCR = add(new THREE.Group()); { const s = cyl(.012, .012, .12, lp(0xc8ccd2, { metalness: .7 }), 6); s.rotation.x = Math.PI / 2; BADSCR.add(s); const pl = box(.4, .05, .05, lp(0xc8893c)); pl.position.z = .06; BADSCR.add(pl); }
const BATTEN = add(box(1.3, .08, .04, lp(0xc8893c))); BATTEN.position.set(0, DY - .05, WZ + .02);
const SCR = parts(4, new THREE.MeshBasicMaterial({ color: 0x555a60 }), .02);
// tabla con bisagra
const PIV = add(new THREE.Group()); PIV.position.set(0, DY, WZ + .05); const BOARD = box(1.2, .03, .6, lp(0xd9b07a)); BOARD.position.z = .3; PIV.add(BOARD);
const LAP = new THREE.Group(); { const b = box(.34, .02, .24, lp(0x9aa3ad)); LAP.add(b); const sc = box(.34, .22, .01, lp(0x2b5fd5)); sc.position.set(0, .11, -.12); sc.rotation.x = -.2; LAP.add(sc); } LAP.position.set(.1, .03, .32); PIV.add(LAP);
const WEIGHT = new THREE.Group(); for (let i = 0; i < 3; i++) { const w = box(.3, .2, .25, lp(0x5a6270)); w.position.set(-.3 + i * .3, .12, .35); WEIGHT.add(w); } PIV.add(WEIGHT);
const HING = [-.45, .45].map(x => { const h = add(box(.12, .06, .02, lp(0xc8ccd2, { metalness: .7 }))); h.position.set(x, DY, WZ + .05); return h; });
const CHAINS = [-.55, .55].map(() => add(cyl(.008, .008, 1, lp(0x8a929c, { metalness: .7 }), 4)));
const LATCH = add(box(.1, .05, .06, lp(0x2b2f36))); LATCH.position.set(0, DY + .62, WZ + .05);
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const ROOM = [[2.3, 2.5, 4.9], [2, 2.3, 4.3], [0, .95, -.4], [0, .95, -.4]], WALLV = [[.5, 1.4, 1.7], [.4, 1.35, 1.5], [0, 1.05, WZ], [0, 1.05, WZ]], SIDE = [[1.8, 1.4, .6], [1.6, 1.35, .5], [0, .9, WZ + .3], [0, .9, WZ + .3]];
SHOTS = [
  [0, K.e1 - .3, ...ROOM],
  [K.e1 - .3, K.desp - .3, ...WALLV],
  [K.desp - .3, K.p5 - .3, ...SIDE],
  [K.p5 - .3, K.felic - .3, ...ROOM],
  [K.felic - .3, END, [2.4, 2.5, 5], [2.8, 2.8, 5.8], [0, .95, -.4], [0, .95, -.4]]
];
function animWorld(t) {
  sunAt(0, 1, 0, 5); hemi.intensity = 1.1;
  OLDD.visible = t < K.e1 + .3; CHAIR.position.set(t < K.e1 ? .55 : .2, 0, t < K.e1 ? .75 : -.3 + (t > K.felic - .3 ? 0 : 1.3)); CHAIR.rotation.y = Math.PI;
  const fd = inn(t, K.busca, K.p2); FINDER.visible = fd; FINDER.position.set(-.9 + ((t - K.busca) * .6 % 1.8), 1.2, WZ + .04);
  STUDV.forEach((s, i) => s.visible = t > K.busca + 1 + i * .8 && t < K.desp);
  const bad = inn(t, K.p2, K.e2); BADSCR.visible = bad; const out = eout(P(t, K.p2 + .7, .8)); BADSCR.position.set(-.05, DY - .05 - out * .6, WZ + .06 + out * .3); BADSCR.rotation.x = out * 1.2;
  const bt = P(t, K.e2 + .3, .5); BATTEN.visible = bt > 0; BATTEN.scale.x = Math.max(.01, bt);
  for (let i = 0; i < 4; i++) setP(SCR, i, -.45 + (i % 2) * .9, DY - .05, WZ + .045, t > K.e2 + 1 + i * .2, 1); SCR.instanceMatrix.needsUpdate = true;
  // tabla
  const bv = t > K.desp + .3; PIV.visible = bv; HING.forEach(h => h.visible = t > K.desp + .1);
  let rx = 0; // 0 horizontal, + abajo, - arriba
  if (t < K.p3) rx = (1 - eout(P(t, K.desp + .3, .6))) * -1.57;
  else if (t < K.e3 + .2) rx = eout(P(t, K.p3 + .6, .5)) * 1.57;
  else if (t < K.p4) rx = 1.57 * (1 - eout(P(t, K.e3 + .4, .7)));
  else if (t < K.e4) { const u = P(t, K.p4 + .2, .8), d = P(t, K.p4 + 1.3, .4); rx = -1.57 * eout(u) * (1 - d * d); }
  else if (t < K.p5 - .2) rx = -1.57 * eout(P(t, K.e4 + .2, .6));
  else if (t < K.felic - .3) rx = -1.57 * (1 - eout(P(t, K.p5 - .2, .6))) + (inn(t, K.p5 + .8, K.felic - .4) ? Math.min(.25, P(t, K.p5 + .8, 1) * .25) : 0);
  else rx = 0;
  PIV.rotation.x = rx; const ch = t > K.e3 + .2; CHAINS.forEach((c, i) => { c.visible = ch && rx < .3 && rx > -.3; const x = i ? .55 : -.55; const a = V(x, DY + .5, WZ + .03), b = V(x, DY - Math.sin(rx) * .6 * 0 + Math.sin(-rx) * .6, WZ + .05 + Math.cos(rx) * .58); c.position.copy(a).add(b).multiplyScalar(.5); c.scale.y = a.distanceTo(b); c.lookAt(b); c.rotateX(Math.PI / 2); });
  LATCH.visible = t > K.e4 + .3; WEIGHT.visible = inn(t, K.p5 + .5, K.felic - .3); LAP.visible = t > K.felic - .3 || inn(t, K.e3 + 1.2, K.p4);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.p3 + .6, K.p3 + 1.8) || inn(t, K.p5 + .6, K.p5 + 1.8) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.scale.setScalar(.72); RAI.position.set(1.3, 0, .2); RAI.rotation.y = -.5; RAI.visible = t < K.e1 - .3 || t > K.p5 - .3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['CUARTO', 'PEQUEÑO'], 540, Y, 120); label(t, K.p1, K.e1 - .3, ['EL ESCRITORIO', 'OCUPA MEDIO CUARTO'], 540, Y, 84);
  label(t, K.e1, K.p2 - .3, ['BUSCA LO FIRME', 'DE LA PARED'], 540, Y, 96); label(t, K.p2, K.e2 - .3, ['EN UN HUECO', 'SE ARRANCA'], 540, Y, 104);
  label(t, K.e2, K.desp - .3, ['LISTÓN CON', 'TORNILLOS Y TARUGOS'], 540, Y, 86); label(t, K.desp, K.p3 - .3, ['TABLA CON', '2 BISAGRAS'], 540, Y, 108);
  label(t, K.p3, K.e3 - .3, ['SE CAE', 'PARA ABAJO'], 540, Y, 116); label(t, K.e3, K.p4 - .3, ['2 CADENAS', 'O PATAS'], 540, Y, 116);
  label(t, K.p4, K.e4 - .3, ['SE VUELVE', 'A CAER'], 540, Y, 116); label(t, K.e4, K.p5 - .3, ['UN PESTILLO', 'ARRIBA'], 540, Y, 112);
  label(t, K.p5, K.felic - .3, ['MUCHO PESO', '= SE DOBLA'], 540, Y, 108);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu cuarto es pequeño?', ['Sí', 'No'], 1320);
}
