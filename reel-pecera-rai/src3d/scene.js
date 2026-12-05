// ================= RAI TÉCNICO · LA PECERA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · cada especie tiene sus necesidades';
const KEYS = ['oxígeno', 'bomba', 'filtro', 'bacterias', 'amoníaco', 'cloro', 'algas', 'sombra', 'tapa', 'oxigenación', 'ciclar', 'veneno', 'acondicionador', 'pecera'];
const KW = { casa: T('casa'), pero1: T('pero'), boquear: T('boquear'), bomba: T('bomba'), burbujas: T('burbujas'), oxigenacion: T('oxigenación'), pero2: T('pero', 2), pupu: T('pupú'), pudre: T('pudre'), amoniaco: T('amoníaco'), veneno: T('veneno'), filtro: T('filtro'), bacterias: T('bacterias'), danino: T('dañino'), pero3: T('pero', 3), semanas: T('semanas'), esperas: T('esperas'), ciclar: T('ciclar'), pero4: T('pero', 4), cloro: T('cloro'), acond: T('acondicionador'), pero5: T('pero', 5), ventana: T('ventana'), algas: T('algas'), sombra: T('sombra'), horario: T('horario'), detalle: T('detalle'), tapa: T('tapa'), saltan: T('saltan'), cambias: T('cambias'), felic: T('felicidades'), coment: T('comentarios') };
room(0, 0, 18, 12, 11, '#d9ecf5', '#ffffff', 0xc9a77c);
// ventana con sol (pared del fondo, a la izquierda)
const WIN = add(new THREE.Group()); { const sky = M(new THREE.PlaneGeometry(3.4, 3), new THREE.MeshBasicMaterial({ color: 0xfff0a0 }), false); sky.position.z = .02; WIN.add(sky); for (const [w, h, x, y] of [[3.8, .2, 0, 1.6], [3.8, .2, 0, -1.6], [.2, 3.4, -1.8, 0], [.2, 3.4, 1.8, 0]]) { const f = box(w, h, .2, 0xffffff); f.position.set(x, y, .08); WIN.add(f); } } WIN.position.set(-4.5, 5, -5.9);
// mesas: junto a la ventana y en la sombra
const T1 = add(new THREE.Group()), T2 = add(new THREE.Group()); for (const [g0, x] of [[T1, -4.5], [T2, 3]]) { const tp = box(5, .25, 2.6, lp(0x9a6b42)); tp.position.y = 2.6; g0.add(tp); for (const [lx, lz] of [[-2.2, -1.1], [2.2, -1.1], [-2.2, 1.1], [2.2, 1.1]]) { const l = box(.2, 2.6, .2, 0x6b4a2a); l.position.set(lx, 1.3, lz); g0.add(l); } g0.position.set(x, 0, -4); }
// ---------- la pecera ----------
const AQ = add(new THREE.Group()); const AW = 4, AH = 2.6, AD = 2;
const GLASS = M(new THREE.BoxGeometry(AW, AH, AD), lp(0xcfeeff, { transparent: true, opacity: .18, depthWrite: false, roughness: .05 }), false); GLASS.position.y = AH / 2; AQ.add(GLASS);
const GE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(AW, AH, AD)), new THREE.LineBasicMaterial({ color: 0x2a2d36 })); GE.position.y = AH / 2; AQ.add(GE);
const WATER = M(new THREE.BoxGeometry(AW - .08, AH - .4, AD - .08), lp(0x5ab8ff, { transparent: true, opacity: .35, depthWrite: false }), false); WATER.position.y = (AH - .4) / 2 + .04; AQ.add(WATER);
const GRAVEL = box(AW - .1, .25, AD - .1, lp(0xd9c29a, { roughness: 1 })); GRAVEL.position.y = .13; AQ.add(GRAVEL);
const PLANTS = new THREE.Group(); for (let i = 0; i < 5; i++) { const p = M(new THREE.ConeGeometry(.12, .9 + (i % 3) * .3, 5), lp(0x35b36a)); p.position.set(-1.6 + i * .3, .6, -.6 + (i % 2) * .2); PLANTS.add(p); } AQ.add(PLANTS);
const ALGAE = M(new THREE.BoxGeometry(AW - .02, AH - .02, AD - .02), lp(0x4f9a2a, { transparent: true, opacity: 0, depthWrite: false }), false); ALGAE.position.y = AH / 2; AQ.add(ALGAE);
const LID = rbox(AW + .1, .12, AD + .1, .03, lp(0x2a2d36)); LID.position.y = AH + .06; AQ.add(LID);
const LAMP = box(AW - .6, .15, .4, lp(0xffffff, { emissive: 0xfff3b0, emissiveIntensity: 0 })); LAMP.position.y = AH + .2; AQ.add(LAMP);
const PUMP = add(new THREE.Group()); { const b = rbox(.8, .45, .5, .08, lp(0x2a2d36)); b.position.y = .25; PUMP.add(b); } const HOSE = cyl(.03, .03, 3.2, lp(0x9fd3ff), 6); add(HOSE);
const FILTER = new THREE.Group(); { const b = rbox(.8, 1.6, .6, .08, lp(0x3a3d45, { transparent: true, opacity: .7 })); b.position.y = AH - .6; FILTER.add(b); const sp = box(.6, 1, .4, lp(0x2a6b3a)); sp.position.y = AH - .7; FILTER.add(sp); } FILTER.position.set(AW / 2 - .5, 0, -AD / 2 + .1); AQ.add(FILTER);
// pez
function fish(col) { const g0 = new THREE.Group(); const b = sph(.32, lp(col)); b.scale.set(1.4, 1, .55); const tail = M(new THREE.ConeGeometry(.24, .4, 4), lp(col)); tail.rotation.z = Math.PI / 2; tail.position.x = -.55; const fin = M(new THREE.ConeGeometry(.1, .25, 4), lp(col)); fin.position.set(0, .3, 0); const e = sph(.07, lp(0xffffff)); e.position.set(.3, .08, .15); const p = sph(.04, lp(0x111111)); p.position.set(.34, .08, .19); const m = sph(.05, lp(0x5a1a1a)); m.position.set(.45, -.05, 0); g0.add(b, tail, fin, e, p, m); g0.userData = { tail, m }; return g0; }
const FISH = [0xff7a1a, 0xffd21f, 0x3a8bff].map(c => { const f = fish(c); f.scale.setScalar(.75); AQ.add(f); return f; });
const BAG = add(new THREE.Group()); { const b = sph(.6, lp(0xcfeeff, { transparent: true, opacity: .4 })); b.scale.y = 1.3; BAG.add(b); const k = M(new THREE.ConeGeometry(.15, .4, 8), lp(0xcfeeff, { transparent: true, opacity: .5 })); k.position.y = .85; BAG.add(k); }
const FAUCET = add(new THREE.Group()); { const p = cyl(.12, .12, 1.4, lp(0xc9ced6, { metalness: .7 }), 10); p.rotation.z = Math.PI / 2; p.position.set(.5, 0, 0); const d = cyl(.1, .1, .5, lp(0xc9ced6, { metalness: .7 }), 10); d.position.set(1.1, -.3, 0); FAUCET.add(p, d); }
const BOTTLE = add(new THREE.Group()); { const b = rbox(.45, .9, .3, .08, lp(0x35d39a)); b.position.y = .45; const c = cyl(.1, .1, .2, lp(0xffffff), 10); c.position.y = 1; BOTTLE.add(b, c); }
const BUCKET = add(new THREE.Group()); { const b = M(new THREE.CylinderGeometry(.6, .5, 1, 16, 1, true), lp(0xff7a1a, { side: THREE.DoubleSide })); b.position.y = .5; const w = cyl(.55, .55, .05, lp(0x5ab8ff), 16); w.position.y = .8; BUCKET.add(b, w); }
const CAL = add(texPlane(1.4, 1.4, 140, 140, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 140, 140); x.fillStyle = '#e0302a'; x.fillRect(0, 0, 140, 34); x.fillStyle = '#333'; for (let i = 0; i < 20; i++) { x.fillRect(12 + (i % 5) * 25, 46 + Math.floor(i / 5) * 22, 14, 12); } }));
// ---------- Rai ----------
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.7);
// ---------- partículas ----------
const BUB = parts(40, lp(0xffffff, { transparent: true, opacity: .8 }), .07), POOP = parts(24, lp(0x6b4a2a), .06), AMMO = parts(40, new THREE.MeshBasicMaterial({ color: 0x9ad83a, transparent: true, opacity: .75 }), .08), CLEAN = parts(30, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .05), BACT = parts(30, new THREE.MeshBasicMaterial({ color: 0x35ff7a }), .04), CL = parts(30, new THREE.MeshBasicMaterial({ color: 0xff3a3a }), .07), RAYS = parts(30, new THREE.MeshBasicMaterial({ color: 0xffe07a }), .09), DROPS = parts(30, new THREE.MeshBasicMaterial({ color: 0x5ab8ff }), .07);
// ---------- tomas ----------
SHOTS = [
  [0, KW.pero1 - .3, [1, 6, 12.5], [0, 5.6, 11], [-3.4, 3.8, -4], [-3.2, 3.8, -4]],
  [KW.pero1 - .3, KW.pero2 - .3, [6, 5.2, 7.5], [5.4, 5, 6.8], [3, 4, -4], [3, 4, -4]],
  [KW.pero2 - .3, KW.pero3 - .3, [6.5, 4.8, 6.5], [6, 4.6, 6], [3.6, 3.8, -4], [3.8, 3.8, -4]],
  [KW.pero3 - .3, KW.pero4 - .3, [6.5, 6, 11], [6, 5.6, 10], [3, 3.8, -3.5], [3, 3.8, -3.5]],
  [KW.pero4 - .3, KW.pero5 - .3, [6.5, 6.5, 10], [6, 6.2, 9], [3, 5, -4], [3, 4.6, -4]],
  [KW.pero5 - .3, KW.sombra - .3, [-.5, 6, 10.5], [-1, 5.6, 9.5], [-4.5, 4, -4], [-4.5, 4, -4]],
  [KW.sombra - .3, KW.detalle - .3, [2, 6.5, 13], [4, 6, 12], [-.5, 4, -4], [3, 4, -4]],
  [KW.detalle - .3, KW.felic - .3, [6, 5.5, 8.5], [5.5, 5.2, 7.6], [3, 4.2, -4], [3, 4.2, -4]],
  [KW.felic - .3, END, [7.5, 6, 14], [8, 6.5, 16], [3.8, 3.6, -2], [3.8, 3.6, -2]]
];
function animWorld(t) {
  sunAt(0, 0, -2, 16);
  // ubicación: junto a la ventana al inicio y cuando "la pusiste en la ventana"; si no, en la sombra (derecha)
  const atWin = t < KW.pero1 - .5 || inn(t, KW.pero5 - .3, KW.sombra - .2);
  AQ.position.set(atWin ? -4.5 : 3, 2.73, -4);
  const water = !(inn(t, KW.esperas - .5, KW.ciclar + 1) && false); WATER.visible = true;
  // filtro, bomba, tapa, lámpara según el arreglo
  FILTER.visible = t > KW.filtro - .3; const pumpOn = t > KW.bomba - .3; PUMP.visible = HOSE.visible = pumpOn; PUMP.position.set(AQ.position.x - 2.7, 2.73, -3.4); HOSE.position.set(AQ.position.x - 2, 3.8, -3.8); HOSE.rotation.z = .6;
  LID.visible = t > KW.tapa - .3; LAMP.visible = t > KW.horario - .3; LAMP.material.emissiveIntensity = LAMP.visible ? (Math.floor(t / 2) % 4 === 3 ? 0 : 1) : 0;
  // algas con el sol
  const alg = atWin && t > KW.algas - .8 ? clamp(P(t, KW.algas - .8, 2)) : 0; ALGAE.material.opacity = alg * .35; WATER.material.color.set(alg > .3 ? 0x7ac25a : 0x5ab8ff);
  for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; setP(RAYS, i, -6 + ph * 2 + (i % 3) * .4, 6.2 - ph * 2.6, -5.6 + ph * 1.6, (atWin && t > KW.ventana - .5) || t < KW.pero1 - .5, 1); } RAYS.instanceMatrix.needsUpdate = true;
  // peces: boquean arriba si falta oxígeno; esperan en la bolsa mientras se cicla
  const gasp = inn(t, KW.pero1 - .2, KW.bomba + .5) || (alg > .5), sick = inn(t, KW.amoniaco - .3, KW.danino + .5) || inn(t, KW.cloro - .3, KW.acond + .5), inBag = inn(t, KW.esperas - .6, KW.ciclar + .6);
  BAG.visible = inBag; BAG.position.set(AQ.position.x + 3.3, 3.6, -3.2);
  FISH.forEach((f, i) => { const a = t * (.6 + i * .15) + i * 2.1; let p = gasp ? V(Math.sin(a) * 1.3, AH - .55 + Math.sin(t * 6 + i) * .05, Math.cos(a) * .5) : V(Math.sin(a) * 1.4, .9 + i * .35 + Math.sin(t * 1.5 + i) * .15, Math.cos(a) * .55); f.visible = !inBag || i > 2; if (inBag) { f.visible = false; } f.position.copy(p); f.rotation.y = -a + Math.PI / 2 * 0 + (Math.cos(a) > 0 ? Math.PI : 0); f.rotation.z = gasp ? .5 : sick ? Math.sin(t * 3 + i) * .4 : 0; f.userData.tail.rotation.y = Math.sin(t * 10 + i) * .4; f.userData.m.scale.setScalar(gasp ? 1 + Math.abs(Math.sin(t * 8)) : 1); });
  // burbujas de la bomba
  for (let i = 0; i < 40; i++) { const ph = (t * .8 + i / 40) % 1; const p = AQ.localToWorld(V(-AW / 2 + .4 + Math.sin(i) * .1, .3 + ph * (AH - .6), -.4 + Math.cos(i) * .1)); setP(BUB, i, p.x, p.y, p.z, pumpOn, 1); } BUB.instanceMatrix.needsUpdate = true;
  // pupú → amoníaco → filtro (bacterias) → agua limpia
  const waste = inn(t, KW.pupu - .3, KW.pero3) || t > KW.ciclar; for (let i = 0; i < 24; i++) { const p = AQ.localToWorld(V(-1.6 + (i * .37) % 3.2, .32, -.7 + (i * .29) % 1.4)); setP(POOP, i, p.x, p.y, p.z, waste && t < KW.pero4, 1); } POOP.instanceMatrix.needsUpdate = true;
  const filtOn = t > KW.filtro - .3;
  for (let i = 0; i < 40; i++) { const ph = (t * .35 + i / 40) % 1; let p; if (!filtOn) p = V(-1.6 + (i * .37) % 3.2, .4 + ph * 1.8, -.6 + (i * .29) % 1.2); else p = V(-1.6 + (i * .37) % 3.2, .4, -.6 + (i * .29) % 1.2).lerp(V(AW / 2 - .5, AH - .7, -AD / 2 + .2), ph); const w = AQ.localToWorld(p); setP(AMMO, i, w.x, w.y, w.z, inn(t, KW.amoniaco - .5, KW.pero3) && !(filtOn && ph > .85), 1); }
  AMMO.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 30; i++) { const ph = (t * .4 + i / 30) % 1; const w = AQ.localToWorld(V(AW / 2 - .5 - ph * 2.5, AH - .8 - ph * .6 + Math.sin(i) * .2, -AD / 2 + .3 + ph * .8)); setP(CLEAN, i, w.x, w.y, w.z, inn(t, KW.bacterias, KW.pero3), 1); const b = AQ.localToWorld(V(AW / 2 - .5 + Math.sin(i * 2.1) * .25, AH - .7 + Math.cos(i * 1.3) * .45, -AD / 2 + .2)); setP(BACT, i, b.x, b.y, b.z, filtOn && t < KW.ciclar + 1 && t > KW.bacterias - .3, inn(t, KW.semanas - .3, KW.ciclar) ? clamp(P(t, KW.semanas - .3, 3)) * 1.5 : 1); }
  CLEAN.instanceMatrix.needsUpdate = true; BACT.instanceMatrix.needsUpdate = true;
  CAL.visible = inn(t, KW.semanas - .3, KW.pero4 - .3); CAL.position.set(AQ.position.x - 3.2, 6, -5.85);
  // cloro de la llave y acondicionador
  FAUCET.visible = inn(t, KW.pero4 - .3, KW.pero5 - .3); FAUCET.position.set(AQ.position.x - 1.6, AH + 4, -4); BOTTLE.visible = inn(t, KW.acond - .5, KW.pero5 - .3); BOTTLE.position.set(AQ.position.x + .8, AH + 3.4, -3.6); BOTTLE.rotation.z = 1.8;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; const fx = FAUCET.position.x + 1.1, w = V(fx + Math.sin(i) * .05, AQ.position.y + AH + 3.6 - ph * 3, -4); setP(DROPS, i, w.x, w.y, w.z, FAUCET.visible, 1); const c = AQ.localToWorld(V(-1.2 + (i * .41) % 2.4, .5 + (i * .23) % 1.6, -.5 + (i * .19) % 1)); setP(CL, i, c.x, c.y, c.z, inn(t, KW.cloro - .3, KW.acond + .8 + i * .03), 1); }
  DROPS.instanceMatrix.needsUpdate = true; CL.instanceMatrix.needsUpdate = true;
  BUCKET.visible = t > KW.cambias - .3 && t < KW.felic; BUCKET.position.set(AQ.position.x - 3.4, 0, -2.6);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const st = t < KW.pero1 - .3; RAI.position.set(st ? -1.4 : t < KW.felic - .3 ? 7.4 : 5.6, 0, st ? -1.4 : -1.8); RAI.rotation.y = st ? -.3 : -.5;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.casa - .6, KW.pero1 - .3, ['¿YA TIENE', 'CASA?'], 540, 1100, 100);
  label(t, KW.boquear - .5, KW.bomba - .3, ['FALTA', 'OXÍGENO'], 540, 1100, 100); label(t, KW.oxigenacion - .3, KW.pero2 - .3, ['OXIGENACIÓN'], 540, 1080, 92);
  label(t, KW.veneno - .5, KW.filtro - .3, ['AMONÍACO', '= VENENO'], 540, 1100, 96); label(t, KW.filtro - .3, KW.pero3 - .3, ['FILTRO', 'CON BACTERIAS'], 540, 1100, 92);
  chip(t, KW.semanas - .3, KW.pero4 - .3, 'SEMANAS', 'antes de meter peces', 540, 700); label(t, KW.ciclar - .3, KW.pero4 - .3, ['CICLAR'], 540, 1080, 110);
  label(t, KW.cloro - .3, KW.acond - .3, ['CLORO'], 540, 1080, 110); label(t, KW.acond - .3, KW.pero5 - .3, ['ACONDICIONADOR'], 540, 1080, 84);
  label(t, KW.algas - .3, KW.sombra - .3, ['ALGAS'], 540, 1080, 110); label(t, KW.sombra - .3, KW.detalle - .3, ['SOMBRA +', 'LUZ CON HORARIO'], 540, 1100, 88);
  label(t, KW.tapa - .3, KW.cambias - .3, ['TAPA'], 540, 1080, 110); chip(t, KW.cambias - .3, KW.felic - .3, 'CADA 2 SEMANAS', 'cambia una parte del agua', 540, 700);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Qué pez te gustaría tener?', ['Guppy', 'Betta', 'Goldfish'], 1320);
}
