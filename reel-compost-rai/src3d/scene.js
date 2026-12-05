// ================= RAI TÉCNICO · ABONO EN CASA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · proporciones orientativas';
const KEYS = ['abono', 'aire', 'moscas', 'huecos', 'secas', 'verde', 'marrón', 'carne', 'ratas', 'pedacitos', 'pala', 'esponja', 'sombra', 'monte'];
const KW = { abono: T('abono'), pero1: T('pero'), podrido: T('podrido'), moscas: T('moscas'), fermenta: T('fermenta'), huecos: T('huecos'), pero2: T('pero', 2), apestoso: T('apestoso'), punito: T('puñito'), carton: T('cartón'), marron: T('marrón'), pero3: T('pero', 3), carne: T('carne'), ratas: T('ratas'), frutas: T('frutas'), grasa: T('grasa'), pero4: T('pero', 4), enteras: T('enteras'), pedacitos: T('pedacitos'), bichitos: T('bichitos'), pero5: T('pero', 5), aprieta: T('aprieta'), volteas: T('volteas'), pala: T('pala'), pero6: T('pero', 6), seco: T('secó'), esponja: T('esponja'), pero7: T('pero', 7), cocina: T('cocina', 2), sombra: T('sombra'), tapas: T('tapas'), detalle: T('detalle'), oscuro: T('oscuro'), monte: T('monte'), meses: T('meses'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- patio ----------
const GND = add(box(40, .2, 30, 0x8fcf6a)); GND.position.set(0, -.1, 0);
const WALL = add(box(40, 5, .6, lp(0xe8d9b8))); WALL.position.set(0, 2.5, -6);
const ROOFS = add(box(6, .2, 4, lp(0x9a6b42))); ROOFS.position.set(-6, 4.2, -3.5); const RP = [[-8.8, -5.3], [-3.2, -5.3], [-8.8, -1.7], [-3.2, -1.7]].map(([x, z]) => { const p = cyl(.1, .1, 4.2, lp(0x9a6b42), 6); p.position.set(x, 2.1, z); add(p); return p; });
const SUN = add(sph(1.3, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(9, 14, -4);
// ---------- el cubo en corte ----------
const BR = 1.5, BH = 2.6; const BIN = add(new THREE.Group());
const shell = M(new THREE.CylinderGeometry(BR, BR * .9, BH, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0x35b36a, { side: THREE.DoubleSide }), true); shell.position.y = BH / 2; BIN.add(shell);
const bot = cyl(BR * .9, BR * .9, .1, lp(0x2a8a4a), 32); bot.position.y = .05; BIN.add(bot);
const LIDG = new THREE.Group(); const lid = cyl(BR + .08, BR + .08, .15, lp(0x2a8a4a), 32); LIDG.add(lid); const hnd = box(.6, .12, .2, lp(0x1d6a3a)); hnd.position.y = .12; LIDG.add(hnd); LIDG.position.y = BH + .08; BIN.add(LIDG);
const HOLES = new THREE.Group(); for (let i = 0; i < 14; i++) { const a = Math.PI * .7 + (i % 7) * .55; const h = cyl(.07, .07, .1, lp(0x111111), 8); h.rotation.x = Math.PI / 2; h.rotation.y = a; h.position.set(Math.sin(a) * (BR - .02), .5 + Math.floor(i / 7) * 1.2 + (i % 2) * .3, Math.cos(a) * (BR - .02)); HOLES.add(h); } BIN.add(HOLES);
const FILL = M(new THREE.CylinderGeometry(BR - .08, BR * .9 - .08, 1, 32, 1, false, Math.PI * .6, Math.PI * 1.3), lp(0x6b4a2a, { roughness: 1 }), false); BIN.add(FILL);
const CAPM = lp(0x5a3a20, { side: THREE.DoubleSide }); const CAPS = [Math.PI * .6, Math.PI * 1.9].map(a => { const c = M(new THREE.PlaneGeometry(BR - .08, 1), CAPM, false); c.position.set(Math.sin(a) * (BR - .08) / 2, 0, Math.cos(a) * (BR - .08) / 2); c.rotation.y = a + Math.PI / 2; BIN.add(c); return c; });
// ---------- cosas ----------
const NP = 60, PEEL = [0xff9a1a, 0xffd21f, 0x6fd36a, 0xd8302a].map(c => parts(NP / 4, lp(c), .14, new THREE.BoxGeometry(.28, .06, .18)));
const BROWN = parts(50, lp(0x8a5a2a), .16, new THREE.BoxGeometry(.32, .04, .22));
const MEAT = add(new THREE.Group()); { const m = rbox(.7, .3, .5, .1, lp(0xd85a6a)); const b = cyl(.06, .06, .8, lp(0xf4f4f4), 6); b.rotation.z = Math.PI / 2; b.position.y = .1; const q = M(new THREE.ConeGeometry(.35, .35, 3), lp(0xffd84a)); q.position.set(.6, 0, 0); q.rotation.z = Math.PI / 2; MEAT.add(m, b, q); }
function rat() { const g0 = new THREE.Group(); const b = M(new THREE.CapsuleGeometry(.25, .5, 6, 10), lp(0x6b6f78)); b.rotation.z = Math.PI / 2; b.position.y = .28; const tl = cyl(.03, .02, .8, lp(0xd99a9a), 6); tl.rotation.z = Math.PI / 2; tl.position.set(-.8, .2, 0); const ear = sph(.1, lp(0xd99a9a)); ear.position.set(.45, .5, .12); g0.add(b, tl, ear); return g0; }
const RATS = [rat(), rat()].map(r => add(r));
const SHOVEL = add(new THREE.Group()); { const h = cyl(.06, .06, 3, lp(0x9a6b42), 8); h.position.y = 1.5; const bl = box(.6, .7, .06, lp(0x9aa0aa, { metalness: .6 })); bl.position.y = -.1; SHOVEL.add(h, bl); }
const CAN = add(new THREE.Group()); { const b = cyl(.5, .55, 1, lp(0x3a8bff), 16); b.position.y = .5; const sp = cyl(.05, .08, 1.2, lp(0x3a8bff), 8); sp.rotation.z = -1; sp.position.set(.85, .85, 0); CAN.add(b, sp); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- partículas ----------
const FLIES = parts(20, lp(0x111111), .07), STINK = [0, 1, 2].map(() => { const p = puff(.5); p.children.forEach(c => c.material = lp(0xb8c84a, { transparent: true, opacity: .6 })); add(p); return p; }), AIRP = parts(30, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .06), DROPS = parts(30, new THREE.MeshBasicMaterial({ color: 0x3a8bff }), .07), BUGS = parts(30, lp(0xd8a0a0), .05), STEAM = parts(24, new THREE.MeshBasicMaterial({ color: 0xff7a2a }), .09), RAYS = parts(30, new THREE.MeshBasicMaterial({ color: 0xffe07a }), .09);
// ---------- tomas ----------
const B0 = [0, 1.6, -1];
SHOTS = [
  [0, KW.pero1 - .3, [5, 5, 11], [4, 4.6, 10], [.8, 1.8, -1], [.8, 1.8, -1]],
  [KW.pero1 - .3, KW.pero2 - .3, [3.5, 3.6, 6.8], [3, 3.2, 6], B0, B0],
  [KW.pero2 - .3, KW.pero3 - .3, [1.2, 3.8, 7.2], [.8, 3.4, 6.4], B0, B0],
  [KW.pero3 - .3, KW.pero4 - .3, [5, 4, 9], [4, 3.6, 8], [1, 1.2, 0], [1, 1.2, 0]],
  [KW.pero4 - .3, KW.pero5 - .3, [2.6, 4.4, 6], [2, 4, 5.4], B0, B0],
  [KW.pero5 - .3, KW.pero6 - .3, [4, 4.6, 7.5], [3.4, 4.2, 6.8], B0, B0],
  [KW.pero6 - .3, KW.pero7 - .3, [4.5, 4, 6], [4, 3.8, 5.4], B0, B0],
  [KW.pero7 - .3, KW.detalle - .3, [4, 7, 14], [0, 6.5, 13], [0, 2, -1], [-4, 2, -2]],
  [KW.detalle - .3, KW.felic - .3, [-2.4, 4, 4.4], [-3, 3.8, 3.6], [-6, 1.5, -3.5], [-6, 1.4, -3.5]],
  [KW.felic - .3, END, [-1, 5, 10], [0, 6, 13], [-5, 2.4, -2.4], [-5, 2.4, -2.4]]
];
function animWorld(t) {
  sunAt(0, 0, -1, 16);
  // el cubo: al sol en el patio → a la sombra
  const shade = t > KW.sombra - .2; BIN.position.set(shade ? -6 : 0, 0, shade ? -3.5 : -1);
  LIDG.visible = t < KW.pero1 - .2 || t > KW.tapas - .3; LIDG.position.y = BH + .08; HOLES.visible = t > KW.huecos - .3;
  // nivel y color del relleno
  const lvl = .9 + .5 * clamp(P(t, KW.punito, 3)); FILL.scale.y = lvl; FILL.position.y = .1 + lvl / 2; CAPS.forEach(c => { c.scale.y = lvl; c.position.y = .1 + lvl / 2; });
  const done = t > KW.oscuro - .5; const wet = inn(t, KW.pero2 - .3, KW.punito + 1); FILL.material.color.set(done ? 0x4a2e1a : wet ? 0x4a5a2a : 0x6b4a2a); CAPM.color.set(done ? 0x3e2616 : wet ? 0x3a4a20 : 0x5a3a20);
  // cáscaras (enteras → en pedacitos) y material marrón
  const chopped = t > KW.pedacitos - .3; PEEL.forEach((pm, k) => { for (let i = 0; i < NP / 4; i++) { const j = k * 15 + i; const a = Math.PI * .65 + (j * .47) % (Math.PI * 1.2), r = .25 + (j * .29) % 1; const turn = inn(t, KW.volteas - .2, KW.pero6) ? t * 2 : 0; const p = BIN.localToWorld(V(Math.sin(a + turn) * r, .1 + lvl - .1 - (j % 5) * .12, Math.cos(a + turn) * r)); setP(pm, i, p.x, p.y, p.z, !done, chopped ? .5 : 1.2, j * 1.3); } pm.instanceMatrix.needsUpdate = true; });
  for (let i = 0; i < 50; i++) { const a = Math.PI * .65 + (i * .53) % (Math.PI * 1.2), r = .2 + (i * .31) % 1.05; const p = BIN.localToWorld(V(Math.sin(a) * r, .2 + (i % 8) * (lvl / 9), Math.cos(a) * r)); setP(BROWN, i, p.x, p.y + .02, p.z, t > KW.punito + (i % 10) * .08 && !done, 1, i); } BROWN.instanceMatrix.needsUpdate = true;
  // moscas y mal olor
  const smelly = inn(t, KW.podrido - .5, KW.marron) || inn(t, KW.aprieta - .3, KW.volteas); for (let i = 0; i < 20; i++) { const a = t * 3 + i * 1.7; const p = BIN.localToWorld(V(Math.cos(a) * (1 + (i % 4) * .3), BH + .5 + Math.sin(a * 1.3) * .4 + (i % 3) * .3, Math.sin(a) * (1 + (i % 4) * .3))); setP(FLIES, i, p.x, p.y, p.z, inn(t, KW.moscas - .5, KW.huecos + 2) || inn(t, KW.carne, KW.frutas), 1); } FLIES.instanceMatrix.needsUpdate = true;
  STINK.forEach((s, i) => { s.visible = smelly; const ph = (t * .3 + i / 3) % 1; s.position.copy(BIN.localToWorld(V(-.6 + i * .6, BH + .2 + ph * 1.8, 0))); s.scale.setScalar(.5 + ph * .6); });
  // aire que entra por los huecos
  const airOn = inn(t, KW.huecos - .2, KW.pero2) || inn(t, KW.volteas - .2, KW.pero6); for (let i = 0; i < 30; i++) { const ph = (t * .7 + i / 30) % 1; const h = HOLES.children[i % 14].position; const p = BIN.localToWorld(h.clone().multiplyScalar(1 + (1 - ph) * .8)); setP(AIRP, i, p.x, p.y, p.z, airOn, 1); } AIRP.instanceMatrix.needsUpdate = true;
  // carne/queso y ratas
  MEAT.visible = inn(t, KW.carne - .4, KW.frutas - .1); MEAT.position.copy(BIN.localToWorld(V(.3, BH + .2, .4)));
  RATS.forEach((r, i) => { r.visible = inn(t, KW.ratas - .4, KW.frutas + .5); const k = clamp(P(t, KW.ratas - .4, 1.4)); r.position.set(BIN.position.x + 4 - k * 2.3 + i * .6, 0, BIN.position.z + 1.6 - i * 2.6); r.rotation.y = Math.PI; });
  // bichitos que trabajan
  for (let i = 0; i < 30; i++) { const a = Math.PI * .7 + (i * .61) % (Math.PI * 1.1), r = .3 + (i * .27) % .9; const p = BIN.localToWorld(V(Math.sin(a + t * .5) * r, .3 + (i % 6) * (lvl / 7), Math.cos(a + t * .5) * r)); setP(BUGS, i, p.x, p.y, p.z, inn(t, KW.bichitos - .3, KW.pero5), 1); } BUGS.instanceMatrix.needsUpdate = true;
  // pala que voltea
  SHOVEL.visible = inn(t, KW.volteas - .4, KW.pero6 - .2); SHOVEL.position.copy(BIN.localToWorld(V(.2, BH - .3, .1))); SHOVEL.rotation.z = Math.sin(t * 4) * .5; SHOVEL.rotation.y = t * 2;
  // seco → agua
  CAN.visible = inn(t, KW.esponja - .8, KW.pero7 - .2); CAN.position.copy(BIN.localToWorld(V(2, BH + .6, 0))); CAN.rotation.z = .55;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.3 + i / 30) % 1; setP(DROPS, i, CAN.position.x - .9 - ph * .5, CAN.position.y + .3 - ph * 1.6, CAN.position.z + Math.sin(i) * .2, CAN.visible, 1); } DROPS.instanceMatrix.needsUpdate = true;
  // sol que lo cocina
  const sunny = inn(t, KW.cocina - .6, KW.sombra - .2); for (let i = 0; i < 24; i++) { const ph = (t * .6 + i / 24) % 1; const p = BIN.localToWorld(V(-.8 + (i % 6) * .3, BH + ph * 1.5, 0)); setP(STEAM, i, p.x, p.y, p.z, sunny, 1 - ph * .5); } STEAM.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; setP(RAYS, i, 9 - ph * 8.5 + (i % 3) * .4, 13 - ph * 10, -4 + ph * 3, sunny || t < KW.pero1 - .3, 1); } RAYS.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const endP = t > KW.detalle - .3; RAI.position.set(endP ? -2.6 : 3.4, 0, endP ? -1.6 : .6); RAI.rotation.y = endP ? -.3 : -.5;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.abono - .6, KW.pero1 - .3, ['¿YA TIENES', 'ABONO?'], 540, 1100, 100);
  label(t, KW.moscas - .4, KW.fermenta - .3, ['PODRIDO', 'Y CON MOSCAS'], 540, 1100, 92); label(t, KW.fermenta - .3, KW.huecos - .3, ['SIN AIRE'], 540, 1080, 110); label(t, KW.huecos - .3, KW.pero2 - .3, ['HUECOS'], 540, 1080, 110);
  chip(t, KW.punito - .3, KW.pero3 - .3, '1 VERDE : 2 MARRÓN', 'cáscaras : hojas, cartón, aserrín', 540, 700); label(t, KW.marron - .5, KW.pero3 - .3, ['VERDE', 'Y MARRÓN'], 540, 1100, 100);
  label(t, KW.ratas - .3, KW.frutas - .3, ['¡RATAS!'], 540, 1080, 110); label(t, KW.grasa - .6, KW.pero4 - .3, ['NADA DE CARNE,', 'LÁCTEOS NI GRASA'], 540, 1100, 76);
  label(t, KW.pedacitos - .3, KW.pero5 - .3, ['EN', 'PEDACITOS'], 540, 1100, 100);
  label(t, KW.aprieta - .3, KW.volteas - .3, ['SE APRIETA'], 540, 1080, 100); chip(t, KW.volteas - .3, KW.pero6 - .3, 'VOLTÉALO', 'cada 1 o 2 semanas', 540, 700);
  label(t, KW.esponja - .5, KW.pero7 - .3, ['COMO UNA', 'ESPONJA EXPRIMIDA'], 540, 1100, 80);
  label(t, KW.cocina - .3, KW.sombra - .3, ['SE COCINA'], 540, 1080, 104); label(t, KW.sombra - .3, KW.detalle - .3, ['SOMBRA', 'Y TAPA'], 540, 1100, 100);
  label(t, KW.monte - .5, KW.meses - .3, ['OSCURO, SUELTO', 'Y CON OLOR A TIERRA'], 540, 1100, 72); chip(t, KW.meses - .3, KW.felic - .3, 'UNOS MESES', 'y está listo', 540, 700);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Botas las cáscaras o las aprovechas?', ['Las boto', 'Las aprovecho'], 1320);
}
