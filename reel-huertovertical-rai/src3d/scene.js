// ================= RAI TÉCNICO · HUERTO VERTICAL CON BOTELLAS (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['plantas', 'hierbas', 'apartamento', 'patio', 'huerto', 'botellas', 'ventana', 'raíces', 'huequitos', 'drene', 'soga', 'cuelgas', 'sol', 'riegas', 'compost', 'suelta', 'cilantro', 'orégano', 'lechuga', 'cebollín'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero vives en'), e1: Q('Entonces haces un'), ven: Q('A cada botella'), p2: Q('Pero el agua se queda'), e2: Q('Entonces le haces'), p3: Q('Pero dónde las'), e3: Q('Entonces pasas una'), cuel: Q('y las cuelgas'), p4: Q('Pero cuando riegas'), e4: Q('Entonces el agua que'), p5: Q('Pero la tierra del'), e5: Q('Entonces la mezclas'), siem: Q('Y siembras cosas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
// ---------- balcón ----------
{ const fl = box(6, .1, 4, lp(0xd9cfc0)); fl.position.set(0, -.05, .8); add(fl); const w = box(6, 4, .3, lp(0xf1dcc0)); w.position.set(-.0, 2, -.65); add(w);
  const rail = box(6, .06, .06, lp(0x3a3f48)); rail.position.set(0, 1.05, 2.6); add(rail); for (let i = 0; i < 25; i++) { const b = box(.03, 1, .03, lp(0x3a3f48)); b.position.set(-3 + i * .25, .5, 2.6); add(b); }
  for (let i = 0; i < 6; i++) { const b = box(1.4, 3 + (i % 3) * 2, 1.4, lp([0xb8c4d0, 0xd8c8b0, 0xa8b8c8][i % 3])); b.position.set(-6 + i * 2.6, 1.5 + (i % 3), -6 - (i % 2) * 2); add(b); }
  const tb = box(1.4, .06, .7, lp(0x9a6a3c)); tb.position.set(1.2, .9, .6); add(tb); [[-.6, -.3], [.6, -.3], [-.6, .3], [.6, .3]].forEach(([a, b]) => { const l = box(.06, .9, .06, lp(0x7a5230)); l.position.set(1.2 + a, .45, .6 + b); add(l); }); }
const POTS = add(new THREE.Group()); [[-1.6, .3], [-1.1, .5]].forEach(([x, z]) => { const p = cyl(.16, .12, .26, lp(0xc0653a), 14); p.position.set(x, .13, z); POTS.add(p); const pl = sph(.17, lp(0x3f9b4b, { flatShading: true })); pl.position.set(x, .38, z); POTS.add(pl); });
// ---------- botellas ----------
const BL = .62, BR = .14;
const prof = [[.001, -.31], [.12, -.31], [.14, -.28], [.14, .12], [.1, .22], [.05, .27], [.05, .31]].map(([r, y]) => new THREE.Vector2(r, y));
const GLM = new THREE.MeshStandardMaterial({ color: 0xbfe6d8, transparent: true, opacity: .4, roughness: .05, side: THREE.DoubleSide, depthWrite: false });
const SOILM = [];
function bottle() { const g = new THREE.Group(); const full = M(new THREE.LatheGeometry(prof, 32), GLM, false); full.rotation.z = -Math.PI / 2; g.add(full); const cut = M(new THREE.LatheGeometry(prof, 32, Math.PI * 1.5 + .55, Math.PI * 2 - 1.1), GLM, false); cut.rotation.z = -Math.PI / 2; g.add(cut);
  const cap = cyl(.055, .055, .04, lp(0x2b7bd5), 12); cap.rotation.z = Math.PI / 2; cap.position.x = .33; g.add(cap);
  const sm = lp(0x8a7058, { roughness: 1 }); SOILM.push(sm); const soil = box(.44, .1, .2, sm); soil.position.set(-.05, -.08, 0); g.add(soil);
  const water = box(.44, .04, .2, lp(0x3aa0ff, { transparent: true, opacity: .8 })); water.position.set(-.05, -.115, 0); g.add(water);
  const roots = new THREE.Group(); for (let i = 0; i < 6; i++) { const r = cyl(.006, .004, .08, lp(0xe8d2a0), 4); r.position.set(-.2 + i * .07, -.08, Math.sin(i) * .05); r.rotation.z = Math.sin(i * 2) * .5; roots.add(r); } g.add(roots);
  const holes = new THREE.Group(); [-.15, -.05, .05].forEach(x => { const h = sph(.015, new THREE.MeshBasicMaterial({ color: 0x111111 })); h.position.set(x, -.135, 0); holes.add(h); }); g.add(holes);
  const plants = new THREE.Group(); for (let i = 0; i < 4; i++) { const p = new THREE.Group(); for (let k = 0; k < 5; k++) { const lf = M(new THREE.ConeGeometry(.018, .1, 5), lp(k % 2 ? 0x4fbf4a : 0x3f9b4b, { flatShading: true })); const an = k / 5 * Math.PI * 2; lf.position.set(Math.cos(an) * .02, .05, Math.sin(an) * .02); lf.rotation.set(Math.sin(an) * .5, 0, -Math.cos(an) * .5); p.add(lf); } p.position.set(-.2 + i * .09, -.03, 0); plants.add(p); } g.add(plants);
  g.userData = { full, cut, soil, water, roots, holes, plants }; return g; }
const BOT = []; for (let i = 0; i < 4; i++) { const b = add(bottle()); BOT.push(b); }
const HY = [2.2, 1.72, 1.24, .76];
const ROPE = add(new THREE.Group()); [-.36, .36].forEach(x => { const r = cyl(.012, .012, 2.2, lp(0xd9b77a), 6); r.position.set(x, 1.55, -.3); ROPE.add(r); }); { const hk = cyl(.03, .03, .08, lp(0x3a3f48), 8); hk.rotation.x = Math.PI / 2; hk.position.set(0, 2.62, -.48); ROPE.add(hk); const tp = cyl(.01, .01, .74, lp(0xd9b77a), 6); tp.rotation.z = Math.PI / 2; tp.position.set(0, 2.62, -.3); ROPE.add(tp); }
const KNIFE = add(new THREE.Group()); { const bl = box(.14, .01, .03, lp(0xc8ccd2, { metalness: .7 })); KNIFE.add(bl); const h = box(.1, .03, .035, lp(0xffb020)); h.position.x = .12; KNIFE.add(h); }
const CAN = add(new THREE.Group()); { const c = cyl(.12, .14, .22, lp(0x35a06a), 14); CAN.add(c); const sp = cyl(.015, .025, .3, lp(0x35a06a), 6); sp.rotation.z = 1; sp.position.set(.17, .08, 0); CAN.add(sp); }
const DRIP = parts(40, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .022);
const PUDL = add(cyl(.4, .4, .01, lp(0x3aa0ff, { transparent: true, opacity: .7 }), 20)); PUDL.position.set(0, .01, -.25);
const COMP = parts(30, new THREE.MeshBasicMaterial({ color: 0x3a2a1a }), .03);
const SUNR = parts(16, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.04, .5, .04));
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(.7);
// ---------- tomas ----------
const WIDE = [[-.2, 1.9, 4.2], [-.4, 1.7, 3.6], [-.6, .8, .3], [-.6, .8, .3]], TABLE = [[1.65, 1.75, 2.35], [1.5, 1.65, 2.05], [1.2, 1.02, .55], [1.2, 1.02, .55]], WALL = [[.9, 1.7, 2.6], [.7, 1.6, 2.2], [0, 1.45, -.3], [0, 1.45, -.3]], WALLC = [[.7, 1.8, 2.3], [.55, 1.7, 2], [0, 1.5, -.3], [0, 1.5, -.3]];
SHOTS = [
  [0, K.e1 - .3, ...WIDE],
  [K.e1 - .3, K.e3 + .4, ...TABLE],
  [K.e3 + .4, K.p4 - .3, ...WALL],
  [K.p4 - .3, K.siem - .3, ...WALLC],
  [K.siem - .3, K.felic - .3, ...WALL],
  [K.felic - .3, END, [1, 2, 4.2], [1.4, 2.3, 5], [0, 1.3, -.2], [0, 1.3, -.2]]
];
const HARD = new THREE.Color(0xb8a58a), LOOSE = new THREE.Color(0x4a3422), NORM = new THREE.Color(0x7a5a3a);
function animWorld(t) {
  sunAt(1, 1.5, 0, 9);
  POTS.visible = t < K.e1;
  // botellas
  const hang = eout(P(t, K.cuel - .4, 1.4));
  BOT.forEach((b, i) => { const u = b.userData; const show = i === 0 ? P(t, K.e1 + .2, .7) : P(t, K.e3 + i * .2, .6); b.visible = show > 0;
    const tablePos = V(1.2 + (i - 0) * 0, 1.07 + (i ? 1 : 0) * 5, .55); const wallPos = V(0, HY[i], -.3);
    if (i === 0) b.position.lerpVectors(V(1.2, 1.07 + (1 - eout(show)) * .8, .55), wallPos, hang); else b.position.set(0, HY[i] + (1 - hang) * 0 + (1 - eout(show)) * 1.5, -.3);
    if (i > 0) b.visible = show > 0 && hang > .02;
    const opened = t > K.ven + 1.4 || i > 0; u.full.visible = !opened; u.cut.visible = opened;
    u.soil.visible = t > K.ven + 1.8; u.water.visible = inn(t, K.p2 + .3, K.e2 + 1.2) && i === 0; u.water.scale.y = 1;
    u.roots.visible = inn(t, K.p2, K.e2 + 1.2) && i === 0; u.roots.children.forEach(r => r.material.color.set(t > K.p2 + 1.4 ? 0x3a2a1a : 0xe8d2a0));
    u.holes.visible = t > K.e2 + .3; const pl = t > K.siem ? eout(P(t, K.siem + i * .4, 1)) : (i === 0 && inn(t, K.ven + 2, K.p3) ? .7 : 0); u.plants.visible = pl > 0; u.plants.scale.setScalar(Math.max(.01, pl)); });
  SOILM.forEach(m => m.color.copy(t > K.e5 + .4 ? NORM.clone().lerp(LOOSE, P(t, K.e5 + .4, 1.2)) : t > K.p5 + .3 ? NORM.clone().lerp(HARD, P(t, K.p5 + .3, .8)) : NORM));
  ROPE.visible = t > K.e3 + .3; ROPE.scale.y = Math.max(.01, P(t, K.e3 + .3, 1)); ROPE.position.y = (1 - ROPE.scale.y) * 1.5;
  const kn = inn(t, K.ven, K.ven + 1.4); KNIFE.visible = kn; KNIFE.position.set(1.2 + lerp(-.15, .15, P(t, K.ven, 1.3)), 1.22, .55 + Math.sin(t * 20) * .01);
  if (inn(t, K.e2, K.e2 + 1.4)) { KNIFE.visible = true; KNIFE.position.set(1.2 + lerp(-.15, .05, P(t, K.e2, 1.2)), .9, .55); KNIFE.rotation.z = Math.PI / 2; } else KNIFE.rotation.z = 0;
  // riego
  const water = inn(t, K.p4, K.p5); CAN.visible = water; CAN.position.set(-.45, 2.55, -.25); CAN.rotation.z = -.9;
  const casc = t > K.e4 + .2;
  for (let i = 0; i < 40; i++) { const ph = (t * 1.2 + i / 40) % 1; let x, y, z = -.3, v = false;
    if (inn(t, K.p2 + .3, K.e2 + 1.4) && i < 8) { x = 1.2 + Math.sin(i) * .1; y = 1.2 - ph * .1; z = .55; v = false; }
    else if (inn(t, K.e2 + 1.4, K.p3)) { x = 1.1 + (i % 3) * .1 - .15; y = .93 - ph * .5; z = .55; v = i < 12; }
    else if (water) { const lev = i % 4; if (i < 8) { x = -.2 + Math.sin(i) * .05; y = 2.5 - ph * .2; v = true; } else if (!casc || lev === 3) { x = -.1 + Math.sin(i) * .08; y = HY[lev] - .14 - ph * (HY[lev] - .14); v = !casc || lev === 3; } else { x = -.1 + Math.sin(i) * .05; y = HY[lev] - .14 - ph * (HY[lev] - HY[lev + 1] - .2); v = true; } }
    setP(DRIP, i, x || 0, y || 0, z, v, 1); } DRIP.instanceMatrix.needsUpdate = true;
  PUDL.visible = inn(t, K.p4 + .8, K.e4 + .6); PUDL.scale.setScalar(Math.max(.01, P(t, K.p4 + .8, 1.5)));
  for (let i = 0; i < 30; i++) { const ph = (t * 1.1 + i / 30) % 1; const lev = i % 4; setP(COMP, i, -.2 + (i * .37 % 1) * .4, HY[lev] + .35 - ph * .38, -.3 + Math.sin(i) * .05, inn(t, K.e5 + .2, K.siem - .2), 1); } COMP.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 16; i++) { const ph = (t * .9 + i / 16) % 1; setP(SUNR, i, 1.4 - ph * 1.2 + (i % 4) * .2, 3.2 - ph * 1.6, -.1 + Math.floor(i / 4) * .1, inn(t, K.cuel + 1, K.p4), 1, .6); } SUNR.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.p2 + .3, K.p2 + 1.6) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.visible = t < K.e1 - .3 || t > K.felic - .3; RAI.position.set(t > K.felic - .3 ? -.8 : .25, 0, .1); RAI.rotation.y = -.2;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['TUS PROPIAS', 'HIERBAS'], 540, Y, 110); label(t, K.p1, K.e1 - .3, ['APARTAMENTO', 'SIN PATIO'], 540, Y, 104);
  label(t, K.e1, K.p2 - .3, ['BOTELLA CON', 'VENTANA DE LADO'], 540, Y, 92); label(t, K.p2, K.e2 - .3, ['AGUA EN EL FONDO', '= RAÍCES PODRIDAS'], 540, Y, 80);
  label(t, K.e2, K.p3 - .3, ['HUEQUITOS', 'ABAJO'], 540, Y, 116); label(t, K.p3, K.e3 - .3, ['¿DÓNDE', 'LAS PONGO?'], 540, Y, 116);
  label(t, K.e3, K.p4 - .3, ['SOGA Y A LA PARED', 'CON SOL'], 540, Y, 84); label(t, K.p4, K.e4 - .3, ['AGUA', 'DESPERDICIADA'], 540, Y, 108);
  label(t, K.e4, K.p5 - .3, ['UNA RIEGA', 'A LA DE ABAJO'], 540, Y, 104); label(t, K.p5, K.e5 - .3, ['TIERRA', 'DURA'], 540, Y, 120); label(t, K.e5, K.siem - .3, ['+ COMPOST', '= SUELTA'], 540, Y, 110);
  label(t, K.siem, K.felic - .3, ['CILANTRO · ORÉGANO', 'LECHUGA · CEBOLLÍN'], 540, Y, 78);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Qué sembrarías primero?', ['Cilantro', 'Lechuga'], 1320);
}
