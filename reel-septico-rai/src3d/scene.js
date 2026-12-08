// ================= RAI TÉCNICO · POZO SÉPTICO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · el vaciado lo hace una empresa especializada';
const KEYS = ['pozo', 'séptico', 'inodoro', 'toallitas', 'grasa', 'aceite', 'basura', 'químicos', 'bacterias', 'lodo', 'vaciar'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero se tapa'), toal: Q('Por el inodoro se'), e1: Q('Entonces por el inodoro'), basura: Q('Las toallitas la grasa'), p2: Q('Pero echas químicos'), bact: Q('Ahí adentro viven'), e2: Q('Entonces limpias'), p3: Q('Pero el pozo se'), e3: Q('Entonces lo mandas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
// ---------- terreno en corte ----------
ground.position.y = -6.2;
const SOIL = add(box(40, 6, 6, lp(0x8a5a32, { roughness: 1 }))); SOIL.position.set(0, -3, -8.5);
const GRASS = add(box(40, .2, 6, 0x8fcf6a)); GRASS.position.set(0, -.1, -8.5);
const PIT = add(box(40, .2, 14, lp(0x6b4425))); PIT.position.set(0, -6.1, 4);
// casa con baño
const HOUSE = add(new THREE.Group()); { const f = box(5, .2, 4, lp(0xe8d9b8)); f.position.y = .1; const bw = box(5, 3.4, .2, lp(0xd9ecf4)); bw.position.set(0, 1.8, -2); const lw = box(.2, 3.4, 4, lp(0xd9ecf4)); lw.position.set(-2.5, 1.8, 0); HOUSE.add(f, bw, lw); const toil = new THREE.Group(); const bowl = rbox(.8, .8, 1, .2, lp(0xffffff)); bowl.position.y = .55; const tk = rbox(.8, .9, .35, .1, lp(0xffffff)); tk.position.set(0, 1.2, -.5); toil.add(bowl, tk); toil.position.set(-1, 0, -1.2); HOUSE.add(toil); const sink = rbox(1, .25, .6, .05, lp(0xffffff)); sink.position.set(1.2, 1.6, -1.6); HOUSE.add(sink); } HOUSE.position.set(-6, 0, -7.2);
// tubería y tanque
const PIPEM = lp(0xf4f4f4); const PIPE = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-7, .2, -7.4), V(-7, -1.2, -6.2), V(-2.6, -1.8, -4), V(-1.6, -2, -4)]), 30, .22, 10), lp(0xf4f4f4, { transparent: true, opacity: .55 }), false));
const TW = 6, TH = 3.6, TX = 1.6, TY = -2.2 - TH / 2;
const TANK = add(new THREE.Group()); { const m = lp(0x9a9b97, { transparent: true, opacity: .35, depthWrite: false }); const b = box(TW, .25, 3, lp(0x7d7f86)); b.position.y = -TH / 2; const l = box(.25, TH, 3, m); l.position.x = -TW / 2; const r = box(.25, TH, 3, m); r.position.x = TW / 2; const bk = box(TW, TH, .25, lp(0x7d7f86)); bk.position.z = -1.5; const tp = box(TW, .25, 3, lp(0x7d7f86)); tp.position.y = TH / 2; const lid = cyl(.5, .5, .3, lp(0x5a5f6b), 16); lid.position.set(0, TH / 2 + 1.5, 0); const neck = cyl(.4, .4, 1.4, lp(0x7d7f86), 16); neck.position.set(0, TH / 2 + .7, 0); TANK.add(b, l, r, bk, tp, lid, neck); } TANK.position.set(TX, TY, -4);
const LIQ = add(box(TW - .3, 1, 2.7, lp(0x8a7a4a, { transparent: true, opacity: .7 }))); const SLUDGE = add(box(TW - .3, 1, 2.7, lp(0x3a2a18))); const SCUM = add(box(TW - .3, .25, 2.7, lp(0xd8cfa0)));
const OUT = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(TX + TW / 2, -2.6, -4), V(TX + 5, -2.9, -4), V(TX + 10, -3.1, -4)]), 20, .2, 8), lp(0xf4f4f4, { transparent: true, opacity: .55 }), false));
// toallitas, botella de químico, camión
const WIPES = [0, 1, 2, 3].map(() => add(box(.4, .02, .3, lp(0xffffff))));
const BOT = add(new THREE.Group()); { const b = rbox(.45, .9, .3, .06, lp(0xff4d61)); const c = cyl(.08, .08, .2, lp(0x1d1f25), 8); c.position.y = .55; const sk = add(texPlane(.36, .36, 48, 48, (x) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(24, 20, 13, 0, 6.29); x.fill(); x.fillStyle = '#ff4d61'; x.fillRect(16, 16, 5, 5); x.fillRect(27, 16, 5, 5); })); sk.position.z = .16; BOT.add(b, c, sk); }
const BIN = add(new THREE.Group()); { const b = cyl(.45, .38, 1, lp(0x35b36a), 16); b.position.y = .5; BIN.add(b); } BIN.position.set(-3.2, 0, -6.4);
const TRUCK = add(new THREE.Group()); { const tk = cyl(1.1, 1.1, 3.6, lp(0xf4f6fa), 20); tk.rotation.z = Math.PI / 2; tk.position.set(0, 1.9, 0); const cab = rbox(1.6, 1.8, 2, .15, lp(0xff7a1a)); cab.position.set(2.6, 1.4, 0); TRUCK.add(tk, cab); [-1.2, .6, 2.6].forEach(x => { const w = cyl(.5, .5, .4, lp(0x1d1f25), 14); w.rotation.x = Math.PI / 2; w.position.set(x, .5, 1); TRUCK.add(w); }); }
const HOSE = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(TX - 2.2, 1.8, -6.4), V(TX - .6, 1.2, -5), V(TX, .3, -4), V(TX, -2.4, -4)]), 30, .12, 8), lp(0x1d1f25), false));
const BACT = parts(30, new THREE.MeshBasicMaterial({ color: 0x35d39a }), .1), CHEM = parts(24, new THREE.MeshBasicMaterial({ color: 0xff4d61 }), .07), FLOW = parts(20, lp(0x8a7a4a), .12);
const STINK = [0, 1].map(() => { const p = puff(.4); p.children.forEach(c => c.material = lp(0x9ad66a, { transparent: true, opacity: .45 })); add(p); return p; });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const WV = [[0, 2.4, 14], [0, 2, 12.5], [-1, -1, -4], [-.5, -1, -4]], TK = [[2.6, -1.2, 5.2], [2.2, -1.4, 4.4], [TX, -3.6, -4], [TX, -3.6, -4]];
SHOTS = [
  [0, K.p1 - .3, ...WV],
  [K.p1 - .3, K.e1 - .3, [-3, .4, 3.4], [-3.4, 0, 2.8], [-4.4, -1.4, -4.8], [-4.4, -1.4, -4.8]],
  [K.e1 - .3, K.p2 - .3, [-4.4, 2.8, 1.6], [-4.8, 2.6, 1], [-5.6, .9, -8], [-5.6, .9, -8]],
  [K.p2 - .3, K.p3 - .3, ...TK],
  [K.p3 - .3, K.e3 - .3, [3.4, -2.2, 4.4], [3, -2.6, 3.8], [TX, -3.8, -4], [TX, -3.8, -4]],
  [K.e3 - .3, K.felic - .3, [6, 3, 12], [5, 2.6, 11], [TX, -.4, -3], [TX, -.4, -3]],
  [K.felic - .3, END, [0, 2.4, 14], [.8, 3.2, 16], [-.5, -1, -4], [-.5, -1, -4]]
];
function animWorld(t) {
  sunAt(0, 0, 0, 18);
  // niveles del tanque
  const sl = t < K.p3 ? .6 : t < K.e3 + 1.5 ? .6 + Math.min(1, P(t, K.p3, 3)) * 1.6 : Math.max(.15, 2.2 - P(t, K.e3 + 1.5, 4) * 2.1);
  const liqTop = TY + TH / 2 - .5; SLUDGE.scale.y = sl; SLUDGE.position.set(TX, TY - TH / 2 + .12 + sl / 2, -4); const lh = Math.max(.2, liqTop - (TY - TH / 2 + .12 + sl)); LIQ.scale.y = lh; LIQ.position.set(TX, liqTop - lh / 2, -4); SCUM.position.set(TX, liqTop + .12, -4);
  // toallitas atascando la tubería
  const clog = inn(t, K.toal - .3, K.e1 + 1); WIPES.forEach((w, i) => { w.visible = clog || inn(t, K.basura, K.p2); const toBin = t > K.basura; w.position.copy(toBin ? V(-3.2 + Math.sin(i) * .1, 1.05 + i * .03, -6.4) : V(-2.6 + i * .25, -1.8 + Math.sin(i) * .05, -4)); w.rotation.set(i * .7, i, 0); });
  STINK.forEach((s, i) => { s.visible = inn(t, K.p1, K.e1); const ph = (t * .35 + i / 2) % 1; s.position.set(-7 + i * 1.2, 1 + ph * 1.6, -7.6); s.scale.setScalar(.5 + ph * .6); });
  // bacterias vivas / muertas por químicos
  const chem = inn(t, K.p2, K.e2), dead = inn(t, K.bact + 2, K.e2 + 1.5); BACT.material.color.set(dead ? 0x6a6a6a : 0x35d39a);
  for (let i = 0; i < 30; i++) { const lx = TX - 2.4 + (i * .83) % 4.8, ly = LIQ.position.y + Math.sin(t * 2 + i) * .3, lz = -4.6 + (i * .37) % 1.6; setP(BACT, i, lx, ly, lz, t > K.p2 - .3 && !(dead && i % 3), dead ? .6 : 1); } BACT.instanceMatrix.needsUpdate = true;
  BOT.visible = chem; BOT.position.set(-4.8, 1.9, -8); BOT.rotation.z = chem ? 1.9 : 0;
  for (let i = 0; i < 24; i++) { const ph = (t * .6 + i / 24) % 1; const p = PIPE.geometry.parameters.path.getPoint(ph); setP(CHEM, i, p.x, p.y, p.z, chem, 1); } CHEM.instanceMatrix.needsUpdate = true;
  // flujo normal por la tubería
  for (let i = 0; i < 20; i++) { const ph = (t * .4 + i / 20) % 1; const p = PIPE.geometry.parameters.path.getPoint(ph); setP(FLOW, i, p.x, p.y, p.z, !clog && !chem && t > .5, 1); } FLOW.instanceMatrix.needsUpdate = true;
  // camión de vaciado
  const tr = t > K.e3 - .3; TRUCK.visible = tr; TRUCK.position.set(TX - 3.6 + (1 - Math.min(1, P(t, K.e3 - .3, 1.2))) * -12, 0, -7.4); HOSE.visible = t > K.e3 + 1;
  BIN.visible = t > K.basura - .3;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > K.e3 - .3 && t < K.felic - .3 ? 6.4 : t < K.p1 || t > K.felic - .3 ? 3.4 : 5.6, 0, -6.6); RAI.rotation.y = -.5;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['¿BAÑO', 'LISTO?'], 540, 520, 104); label(t, K.p1, K.toal - .2, ['SE TAPA', 'Y HUELE MAL'], 540, 520, 96); label(t, K.toal, K.e1 - .3, ['¡TOALLITAS', 'HÚMEDAS!'], 540, 520, 96);
  label(t, K.e1, K.basura - .3, ['SOLO PAPEL', 'DE BAÑO'], 540, 520, 100); label(t, K.basura, K.p2 - .3, ['TOALLITAS, GRASA', 'Y ACEITE: A LA BASURA'], 540, 520, 70);
  label(t, K.p2, K.bact - .2, ['QUÍMICOS', 'FUERTES'], 540, 520, 100); label(t, K.bact, K.e2 - .3, ['MATAN LAS', 'BACTERIAS'], 540, 520, 100); label(t, K.e2, K.p3 - .3, ['PRODUCTOS SUAVES', 'SIN EXAGERAR'], 540, 520, 80);
  label(t, K.p3, K.e3 - .3, ['SE LLENA', 'DE LODO'], 540, 520, 100); label(t, K.e3, K.felic - .3, ['VACIARLO CADA', '3 A 5 AÑOS'], 540, 520, 92);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 520, 104);
  question(t, K.coment, '¿Tu casa tiene pozo séptico?', ['Sí', 'No'], 1320);
}
