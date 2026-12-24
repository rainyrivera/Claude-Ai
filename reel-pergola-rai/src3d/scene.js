// ================= RAI TÉCNICO · PÉRGOLA PARA EL PATIO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['patio', 'sol', 'pérgola', 'esquinas', 'hoyos', 'postes', 'pudren', 'concreto', 'metal', 'tambalean', 'vigas', 'diagonal', 'listones', 'sellador', 'enredadera'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero a las dos'), e1: Q('Entonces haces una pérgola'), marcas: Q('Primero marcas'), p2: Q('Pero si pones los postes'), e2: Q('Entonces los paras'), p3: Q('Pero los postes solos'), e3: Q('Entonces los unes'), diag: Q('y en las esquinas'), p4: Q('Pero así todavía'), e4: Q('Entonces encima pones'), p5: Q('Pero la madera al sol'), e5: Q('Entonces le das sellador'), enr: Q('y le siembras'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const PHT = 2.4, PX = [-1.4, 1.4], PZ = [-1.4, 1.4];
// ---------- patio ----------
{ const g = box(40, .2, 40, lp(0x7cc45a)); g.position.y = -.1; add(g); const tx = tileTex('#d8cdb8', '#c4b8a0', 6); tx.repeat.set(3, 3); const pad = M(new THREE.BoxGeometry(4.6, .06, 4.6), new THREE.MeshStandardMaterial({ map: tx, roughness: .9 })); pad.position.y = .03; add(pad);
  const w = box(10, 3.4, .3, lp(0xf1dcc0)); w.position.set(0, 1.7, -3); add(w); const d = box(1, 2.1, .06, lp(0x7a4a2a)); d.position.set(-2.6, 1.05, -2.83); add(d); }
const CH = []; [[-.5, .3, .4], [.6, .2, -.4]].forEach(([x, z, r]) => { const c = new THREE.Group(); const s = box(.5, .06, .5, lp(0xffffff)); s.position.y = .45; c.add(s); const b = box(.5, .5, .06, lp(0xffffff)); b.position.set(0, .72, -.22); c.add(b); [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]].forEach(([a, bb]) => { const l = box(.04, .45, .04, lp(0xffffff)); l.position.set(a, .22, bb); c.add(l); }); c.position.set(x, 0, z); c.rotation.y = r; add(c); CH.push(c); });
const TBL = add(cyl(.35, .35, .04, lp(0xffffff), 20)); TBL.position.set(.05, .7, 0); const TL = add(cyl(.03, .03, .7, lp(0xffffff), 6)); TL.position.set(.05, .35, 0);
// madera
const WOOD = lp(0xd9b07a, { roughness: .85 });
const STAKES = add(new THREE.Group()), HOLES = [], CONC = [], BRK = [], POSTS = [], ROT = [];
PX.forEach(x => PZ.forEach(z => { const s = box(.05, .4, .05, lp(0xffd23a)); s.position.set(x, .2, z); STAKES.add(s); const h = add(cyl(.22, .22, .02, lp(0x2a1c10), 16)); h.position.set(x, .065, z); HOLES.push(h);
  const c = add(cyl(.2, .2, .2, lp(0xa9adb3), 16)); c.position.set(x, .1, z); CONC.push(c); const b = add(new THREE.Group()); [-1, 1].forEach(sd => { const p = box(.02, .18, .16, lp(0x6b7380, { metalness: .6 })); p.position.set(sd * .09, .29, 0); b.add(p); }); const bb = box(.2, .02, .16, lp(0x6b7380, { metalness: .6 })); bb.position.y = .2; b.add(bb); b.position.set(x, 0, z); BRK.push(b);
  const po = add(box(.15, PHT, .15, WOOD)); po.userData = { x, z }; POSTS.push(po); const r = add(box(.155, .5, .155, lp(0x4a3420))); r.position.set(x, .25, z); ROT.push(r); }));
const BEAMS = PZ.map(z => { const b = add(box(3.4, .22, .1, WOOD)); b.userData.z = z; return b; });
const BRACES = []; PX.forEach(x => PZ.forEach(z => { const b = add(box(.07, .6, .07, WOOD)); b.userData = { x, z }; BRACES.push(b); }));
const SLATS = []; for (let i = 0; i < 16; i++) { const s = add(box(.08, .08, 3.4, WOOD)); s.userData.x = -1.6 + i * .213; SLATS.push(s); }
const VINE = parts(60, new THREE.MeshStandardMaterial({ color: 0x3f9b4b, roughness: .8, flatShading: true }), .12, new THREE.IcosahedronGeometry(.13, 0));
const POT = add(cyl(.22, .16, .3, lp(0xc0653a), 14)); POT.position.set(1.55, .15, 1.6);
const RAYS = parts(26, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.05, .6, .05));
const BRUSH = add(new THREE.Group()); { const h = cyl(.015, .015, .3, lp(0x7a5230), 6); h.position.y = .17; BRUSH.add(h); const b = box(.12, .06, .03, lp(0x2b2f36)); BRUSH.add(b); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const WIDE = [[5.4, 4.2, 8.2], [4.8, 3.9, 7.3], [0, 1.4, 0], [0, 1.4, 0]], BASEV = [[2.6, 1.3, 3.4], [2.3, 1.2, 3], [1.4, .35, 1.4], [1.4, .35, 1.4]], TOPV = [[3.4, 5.6, 4.8], [3, 5.2, 4.2], [0, 2.2, 0], [0, 2.2, 0]], UNDER = [[2.2, 1.4, 3.6], [1.8, 1.3, 3.1], [0, 1.1, 0], [0, 1.1, 0]];
SHOTS = [
  [0, K.e1 - .3, [3.6, 2.3, 5.8], [3.1, 2.1, 5], [-.3, 1, 0], [-.3, 1, 0]],
  [K.e1 - .3, K.p2 - .3, ...WIDE],
  [K.p2 - .3, K.p3 - .3, ...BASEV],
  [K.p3 - .3, K.p4 - .3, ...WIDE],
  [K.p4 - .3, K.e4 + 2.5, ...TOPV],
  [K.e4 + 2.5, K.felic - .3, ...UNDER],
  [K.felic - .3, END, [4.8, 3.8, 7.4], [5.6, 4.2, 8.6], [0, 1.3, 0], [0, 1.3, 0]]
];
const RAW = new THREE.Color(0xd9b07a), GRAY = new THREE.Color(0xa89a86), SEAL = new THREE.Color(0xa8673a);
function animWorld(t) {
  sunAt(0, 1, 0, 6);
  const mk = P(t, K.marcas, .6); STAKES.visible = mk > 0 && t < K.e2; STAKES.scale.y = Math.max(.01, mk);
  HOLES.forEach((h, i) => { const k = P(t, K.marcas + 1 + i * .2, .4); h.visible = k > 0 && t < K.e2 + .5; h.scale.set(Math.max(.01, k), 1, Math.max(.01, k)); });
  const bad = inn(t, K.p2, K.e2); const good = t > K.e2 - .1;
  CONC.forEach((c, i) => { const k = P(t, K.e2 + .2 + i * .15, .4); c.visible = k > 0; c.scale.y = Math.max(.01, k); });
  BRK.forEach((b, i) => { b.visible = t > K.e2 + .9 + i * .15; });
  const wob = inn(t, K.p3 + .2, K.e3 + .6) ? Math.sin(t * 7) * .06 * (1 - P(t, K.e3 + .2, .5)) : 0;
  POSTS.forEach((p, i) => { const k = bad ? P(t, K.p2 + .2 + i * .15, .5) : P(t, K.e2 + 1.4 + i * .15, .5); const vis = bad || t > K.e2 + 1.4; p.visible = vis && k > 0; const base = bad ? -.25 : .38; p.position.set(p.userData.x, base + PHT / 2 + (1 - eout(k)) * 2.5, p.userData.z); p.rotation.set(wob, 0, wob * .7); });
  ROT.forEach((r, i) => { r.visible = bad && t > K.p2 + 1.2; r.material.color.set(0x4a3420); r.scale.set(1, Math.max(.01, P(t, K.p2 + 1.2, 1)), 1); });
  const top = .38 + PHT;
  BEAMS.forEach((b, i) => { const k = P(t, K.e3 + .3 + i * .3, .5); b.visible = k > 0; b.position.set(0, top + .11 + (1 - eout(k)) * 1.5 + wob * .5, b.userData.z); });
  BRACES.forEach((b, i) => { const k = P(t, K.diag + .2 + i * .15, .4); b.visible = k > 0; const sx = -Math.sign(b.userData.x); b.position.set(b.userData.x + sx * .2, top - .22, b.userData.z); b.rotation.set(0, 0, sx * -.78); b.scale.y = Math.max(.01, k); });
  SLATS.forEach((s, i) => { const k = P(t, K.e4 + .3 + i * .12, .35); s.visible = k > 0; s.position.set(s.userData.x, top + .26 + (1 - eout(k)) * 1.2, 0); });
  WOOD.color.copy(RAW); if (t > K.p5 + .3) WOOD.color.lerp(GRAY, Math.min(1, P(t, K.p5 + .3, 1)) * (1 - P(t, K.e5 + .3, 1.4))); if (t > K.e5 + .3) WOOD.color.lerp(SEAL, P(t, K.e5 + .3, 1.4));
  const br = inn(t, K.e5, K.enr - .2); BRUSH.visible = br; BRUSH.position.set(1.4 + .1, .8 + Math.sin(t * 4) * .6, 1.4 + .1);
  POT.visible = t > K.enr - .2; const vg = P(t, K.enr + .3, 3);
  for (let i = 0; i < 60; i++) { const f = i / 60; let x, y, z; if (f < .25) { x = 1.4 + Math.sin(i) * .06; y = .3 + f * 4 * PHT; z = 1.4 + Math.cos(i) * .06; } else { x = 1.4 - (i * .61 % 1) * 3; y = top + .34; z = 1.4 - (i * .37 % 1) * 3; } setP(VINE, i, x, y, z, f < vg, 1, i); } VINE.instanceMatrix.needsUpdate = true;
  const hot = t < K.e1 || inn(t, K.p4, K.e4 + .3); for (let i = 0; i < 26; i++) { const ph = (t * .9 + i / 26) % 1; setP(RAYS, i, -1.6 + (i % 6) * .6 + ph * 1.2, 5 - ph * 4.2, -1.6 + Math.floor(i / 6) * .8, hot, 1, .3); } RAYS.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.6) || inn(t, K.p2 + 1.2, K.p2 + 2.4) || inn(t, K.p3 + .2, K.p3 + 1.4) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > K.felic - .3 ? -.6 : -1.0, 0, t > K.felic - .3 ? 1.1 : -.7); RAI.rotation.y = .4; RAI.visible = t < K.e1 - .3 || t > K.felic - .3;
  const cel = t > K.felic - .3; const fan = inn(t, K.p1, K.e1 - .3); RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : fan ? { brazoD: 2.2 + Math.sin(t * 14) * .4, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['SILLAS', 'EN EL PATIO'], 540, Y, 112); label(t, K.p1, K.e1 - .3, ['A LAS 2 PM', 'NO SE AGUANTA'], 540, Y, 100);
  label(t, K.e1, K.p2 - .3, ['MARCA 4 ESQUINAS', 'Y ABRE HOYOS'], 540, Y, 86); label(t, K.p2, K.e2 - .3, ['EN LA TIERRA', 'SE PUDREN'], 540, Y, 104);
  label(t, K.e2, K.p3 - .3, ['BASE DE CONCRETO', '+ PIEZA DE METAL'], 540, Y, 84); label(t, K.p3, K.e3 - .3, ['SE', 'TAMBALEAN'], 540, Y, 120);
  label(t, K.e3, K.p4 - .3, ['VIGAS ARRIBA', '+ DIAGONALES'], 540, Y, 100); label(t, K.p4, K.e4 - .3, ['TODAVÍA', 'ENTRA EL SOL'], 540, Y, 108);
  label(t, K.e4, K.p5 - .3, ['LISTONES', 'SEPARADITOS'], 540, Y, 112); label(t, K.p5, K.e5 - .3, ['SOL Y AGUA', 'DAÑAN LA MADERA'], 540, Y, 96);
  label(t, K.e5, K.enr - .3, ['SELLADOR', 'PARA EXTERIOR'], 540, Y, 104); label(t, K.enr, K.felic - .3, ['+ UNA', 'ENREDADERA'], 540, Y, 112);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu patio tiene sombra?', ['Sí', 'No'], 1320);
}
