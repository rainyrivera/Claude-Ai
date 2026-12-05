// ================= RAI TÉCNICO · EL GALLINERO BIEN HECHO =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · medidas orientativas';
const KEYS = ['gallinero', 'gallinas', 'zinc', 'calor', 'espacio', 'piso', 'amoníaco', 'aire', 'perchas', 'nidales', 'malla', 'huevos', 'sombra', 'madera'];
const KW = { zinc: T('zinc'), huevos1: T('huevos'), uno: T('uno'), sarten: T('sartén'), horno: T('horno'), sudan: T('sudan'), jadean: T('jadean'), madera: T('madera'), sombra: T('sombra'), dos: T('dos'), cajita: T('cajita'), pelean: T('pelean'), tercio: T('tercio'), metros: T('metros'), malla1: T('malla'), tres: T('tres', 2), hueco: T('hueco'), llueve: T('llueve'), amoniaco: T('amoníaco'), levantas: T('levantas'), viruta: T('viruta'), susc: T('suscríbete'), cuatro: T('cuatro', 2), aire: T('aire'), aberturas: T('aberturas'), sale: T('sale'), cinco: T('cinco'), duermen: T('duermen'), perchas: T('perchas'), centimetros: T('centímetros'), seis: T('seis'), nidales: T('nidales'), esquina: T('esquina'), siete: T('siete'), enemigos: T('enemigos'), floja: T('floja'), entierras: T('entierras'), noches: T('noches'), detalle: T('detalle'), puertita: T('puertita'), agua2: T('agua', 2), felic: T('felicidades'), coment: T('comentarios') };
// ---------- patio ----------
const GND = add(box(40, .2, 30, 0x8fcf6a)); GND.position.set(0, -.1, 0);
const WALLB = add(box(40, 4, .6, lp(0xd8c9a8))); WALLB.position.set(0, 2, -9);
tree(-7, -6, 1.6); tree(-9.5, -2, 1.2);
// ---------- caja de zinc (el error) ----------
const ZINC = add(new THREE.Group()); { const m = lp(0x7d848f, { metalness: .7, roughness: .35, emissive: 0xff2200, emissiveIntensity: 0, transparent: true, opacity: .55, depthWrite: false }); const b = box(3, 2, 2.2, m); b.position.y = 1; ZINC.add(b); for (let i = 0; i < 7; i++) { const r = box(.06, 2.02, 2.24, lp(0x5a6069, { metalness: .7 })); r.position.set(-1.3 + i * .43, 1, 0); ZINC.add(r); } ZINC.userData.m = m; } ZINC.position.set(3, 0, 0);
// ---------- el gallinero (se construye por pasos) ----------
const CW = 6, CD = 4, CH = 3.4;
const COOP = add(new THREE.Group()); const COOPI = new THREE.Group(); COOP.add(COOPI);
const WOOD = lp(0xc89a62), WOODD = lp(0x9a6b42);
const FLOOR = rbox(CW, .2, CD, .04, WOODD); FLOOR.position.y = .1; COOPI.add(FLOOR);
const WALLS = M(new THREE.BoxGeometry(CW, CH, CD), lp(0xc89a62, { transparent: true, opacity: .28, depthWrite: false }), false); WALLS.position.y = CH / 2 + .2; COOPI.add(WALLS);
const EDGES = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(CW, CH, CD)), new THREE.LineBasicMaterial({ color: 0x6b4026 })); EDGES.position.y = CH / 2 + .2; COOPI.add(EDGES);
const BACKW = box(CW, CH, .12, WOOD); BACKW.position.set(0, CH / 2 + .2, -CD / 2); COOPI.add(BACKW);
const ROOF = new THREE.Group(); for (const s of [-1, 1]) { const r = box(CW + .6, .15, CD / 2 + .9, lp(0xd2452f)); r.position.set(0, CH + .2 + .7, s * (CD / 4 + .2)); r.rotation.x = s * .55; ROOF.add(r); } COOPI.add(ROOF);
const VENTS = new THREE.Group(); for (const x of [-1.8, 0, 1.8]) { const v = box(1.2, .35, .14, lp(0x1d2029)); v.position.set(x, CH - .1, -CD / 2 + .02); VENTS.add(v); const mesh = box(1.2, .35, .02, lp(0xc9ced6, { metalness: .6, transparent: true, opacity: .6 })); mesh.position.set(x, CH - .1, -CD / 2 + .1); VENTS.add(mesh); } COOPI.add(VENTS);
const LEGS = new THREE.Group(); for (const [x, z] of [[-2.8, -1.8], [2.8, -1.8], [-2.8, 1.8], [2.8, 1.8]]) { const l = box(.3, 1.4, .3, WOODD); l.position.set(x, -.6, z); LEGS.add(l); } COOPI.add(LEGS);
const BED = box(CW - .2, .12, CD - .2, lp(0xe8c35a, { roughness: 1 })); BED.position.y = .26; COOPI.add(BED);
const PERCH = new THREE.Group(); for (let i = 0; i < 2; i++) { const p = cyl(.08, .08, CW - .6, WOODD, 10); p.rotation.z = Math.PI / 2; p.position.set(0, 1.5 + i * .5, -1.2 + i * .6); PERCH.add(p); } COOPI.add(PERCH);
const NESTS = new THREE.Group(); for (let i = 0; i < 3; i++) { const n = new THREE.Group(); const b = box(.9, .6, .9, WOODD); b.position.y = .3; const hay = box(.75, .1, .75, lp(0xe8c35a)); hay.position.y = .62; const egg = sph(.14, lp(0xfff3e0)); egg.scale.y = 1.3; egg.position.y = .75; n.add(b, hay, egg); n.position.set(-2.4 + i * 1, .2, 1.3); NESTS.add(n); NESTS.userData['e' + i] = egg; } COOPI.add(NESTS);
const BDOOR = box(1.2, .5, .08, lp(0x9a6b42)); BDOOR.position.set(-1.4, .9, CD / 2 + .05); COOPI.add(BDOOR);
const DOOR = box(1, 1.6, .1, WOOD); DOOR.position.set(2.2, 1, CD / 2 + .05); COOPI.add(DOOR);
COOP.position.set(0, 0, -2.4);
// corral con malla
const RUN = add(new THREE.Group()); { const mat = lp(0xc9ced6, { transparent: true, opacity: .35, metalness: .5, side: THREE.DoubleSide, depthWrite: false }); for (const [w, x, z, ry] of [[10, 0, 4.5, 0], [6.8, -5, 1.1, Math.PI / 2], [6.8, 5, 1.1, Math.PI / 2]]) { const p = M(new THREE.PlaneGeometry(w, 2.4), mat, false); p.position.set(x, 1.2, z); p.rotation.y = ry; RUN.add(p); const sk = M(new THREE.PlaneGeometry(w, .8), lp(0x8a8f99, { transparent: true, opacity: .55, side: THREE.DoubleSide }), false); sk.position.set(x, -.35, z); sk.rotation.y = ry; RUN.add(sk); RUN.userData.sk = (RUN.userData.sk || []).concat(sk); } for (const [x, z] of [[-5, 4.5], [5, 4.5], [0, 4.5], [-5, -2], [5, -2]]) { const post = box(.15, 2.6, .15, WOODD); post.position.set(x, 1.3, z); RUN.add(post); } }
const PUDDLE = add(M(new THREE.CircleGeometry(4, 32), lp(0x5a8fb8, { transparent: true, opacity: .7 }), false)); PUDDLE.rotation.x = -Math.PI / 2; PUDDLE.position.set(0, .03, -2.4);
const DISH = add(cyl(.5, .4, .25, lp(0x3a8bff), 18)); DISH.position.set(3.4, .13, 2.6);
// ---------- gallinas ----------
function hen(col) { const g0 = new THREE.Group(); const b = sph(.45, lp(col)); b.scale.set(1, .85, 1.25); b.position.y = .6; const tail = M(new THREE.ConeGeometry(.25, .5, 6), lp(col)); tail.position.set(0, .85, -.55); tail.rotation.x = -.8; const h = sph(.25, lp(col)); h.position.set(0, 1.05, .45); const comb = M(new THREE.ConeGeometry(.08, .2, 5), lp(0xe0302a)); comb.position.set(0, 1.3, .45); const wat = sph(.06, lp(0xe0302a)); wat.position.set(0, .85, .62); const beakT = M(new THREE.ConeGeometry(.07, .2, 6), lp(0xffb21f)); beakT.rotation.x = Math.PI / 2; beakT.position.set(0, 1.07, .72); const beakB = beakT.clone(); beakB.position.y = 1.02; const e1 = sph(.04, lp(0x111111)); e1.position.set(.12, 1.12, .62); const e2 = e1.clone(); e2.position.x = -.12; const wings = [-1, 1].map(s => { const w = sph(.28, lp(col)); w.scale.set(.35, .7, 1); w.position.set(s * .42, .65, 0); g0.add(w); return w; }); for (const s of [-1, 1]) { const l = cyl(.03, .03, .35, lp(0xffb21f), 6); l.position.set(s * .15, .17, 0); g0.add(l); } g0.add(b, tail, h, comb, wat, beakT, beakB, e1, e2); g0.userData = { beakB, wings }; return g0; }
const HENS = []; for (let i = 0; i < 10; i++) { const h = add(hen(i % 3 ? 0xffffff : 0xb5652a)); h.scale.setScalar(.8); HENS.push(h); }
const RAT = add(new THREE.Group()); { const b = M(new THREE.CapsuleGeometry(.25, .5, 6, 10), lp(0x6b6f78)); b.rotation.z = Math.PI / 2; b.position.y = .28; const tl = cyl(.03, .02, .8, lp(0xd99a9a), 6); tl.rotation.z = Math.PI / 2; tl.position.set(-.8, .2, 0); const ear = sph(.1, lp(0xd99a9a)); ear.position.set(.45, .5, .12); RAT.add(b, tl, ear); }
const DOG = add(new THREE.Group()); { const b = M(new THREE.CapsuleGeometry(.45, 1, 6, 12), lp(0x3a3d45)); b.rotation.z = Math.PI / 2; b.position.y = 1; const h = sph(.4, lp(0x3a3d45)); h.position.set(1, 1.5, 0); DOG.add(b, h); for (const [x, z] of [[-.5, .25], [-.5, -.25], [.5, .25], [.5, -.25]]) { const l = cyl(.1, .1, .8, lp(0x3a3d45), 8); l.position.set(x, .4, z); DOG.add(l); } const e1 = sph(.06, new THREE.MeshBasicMaterial({ color: 0xffd04a })); e1.position.set(1.3, 1.6, .18); const e2 = e1.clone(); e2.position.z = -.18; DOG.add(e1, e2); }
// ---------- Rai ----------
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- partículas ----------
const HEATP = parts(40, new THREE.MeshBasicMaterial({ color: 0xff5a1a, transparent: true, opacity: .85 }), .12), AMMO = [0, 1, 2, 3].map(() => { const p = puff(.7); p.children.forEach(c => c.material = lp(0xc8d84a, { transparent: true, opacity: .6 })); add(p); return p; }), RAIN = parts(80, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .05), AIRIN = parts(30, new THREE.MeshBasicMaterial({ color: 0x2f9bff }), .1), AIROUT = parts(30, new THREE.MeshBasicMaterial({ color: 0xff7a2a }), .1), DIRT = parts(16, lp(0x7a5a3a), .1);
// ---------- tomas ----------
const C0 = [0, 1.8, -2];
SHOTS = [
  [0, KW.uno - .3, [8, 6, 15], [6.5, 5.5, 13], [2.4, 1.6, 0], [2.6, 1.6, 0]],
  [KW.uno - .3, KW.madera - .3, [5, 4.2, 10], [4.2, 3.8, 9], [2.6, 1.2, 0], [2.8, 1.2, 0]],
  [KW.madera - .3, KW.dos - .3, [6, 7, 16], [3, 6.5, 15], C0, C0],
  [KW.dos - .3, KW.tres - .3, [2, 9, 15], [0, 10, 14], C0, [0, 1, -.5]],
  [KW.tres - .3, KW.susc - .2, [9, 4.5, 12], [8, 4, 11], [0, 1.2, -2.4], [0, 2, -2.4]],
  [KW.susc - .2, KW.cuatro - .3, [-4, 7, 17], [4, 7, 17], C0, C0],
  [KW.cuatro - .3, KW.cinco - .3, [7, 6, -9], [9, 6, -6], [0, 3.6, -3], [0, 3.6, -3]],
  [KW.cinco - .3, KW.siete - .3, [6, 6, 11], [5, 5.4, 10], [-.4, 2.6, -2], [-.8, 2.2, -1.6]],
  [KW.siete - .3, KW.detalle - .3, [9, 5, 13], [7, 4, 11], [3, .6, 3.5], [3, .6, 3.5]],
  [KW.detalle - .3, KW.felic - .3, [-4, 5, 10], [-3, 4.6, 9], [-1.4, 2, -.6], [-1.4, 1.8, -.4]],
  [KW.felic - .3, END, [6, 5, 14], [7, 6.5, 17], [1.6, 2.2, 0], [1.6, 2.2, 0]]
];
SHAKE = [[KW.floja - .1, KW.floja + .4, .04]];
function animWorld(t) {
  sunAt(0, 0, 0, 16);
  const night = inn(t, KW.duermen - .3, KW.seis - .3) || inn(t, KW.siete - .3, KW.detalle - .3);
  scene.background && scene.background.isColor && scene.background.set(night ? 0x1f2e55 : 0x9fd8ff);
  // caja de zinc → gallinero de madera
  const zincOn = t < KW.madera - .1; ZINC.visible = zincOn; ZINC.userData.m.emissiveIntensity = clamp(P(t, KW.sarten - .5, 2)) * .5;
  const built = t > KW.madera - .2; COOP.visible = built; pop(COOP, t, KW.madera - .2, .5);
  const sc = t < KW.tercio - .2 ? .55 : .55 + .45 * eio(P(t, KW.tercio - .2, 1)); COOPI.scale.setScalar(sc);
  const elev = t > KW.levantas - .2 ? 1.3 * eio(P(t, KW.levantas - .2, .8)) : inn(t, KW.hueco - .3, KW.levantas) ? -.5 : 0; COOPI.position.y = elev;
  LEGS.visible = t > KW.levantas - .2; BED.visible = t > KW.viruta - .3; VENTS.visible = t > KW.aberturas - .3; PERCH.visible = t > KW.perchas - .3; NESTS.visible = t > KW.nidales - .3; BDOOR.visible = t > KW.puertita - .3;
  BDOOR.rotation.x = inn(t, KW.puertita, KW.agua2) ? -1.2 * eio(P(t, KW.puertita, .5)) : 0;
  [0, 1, 2].forEach(i => NESTS.userData['e' + i].visible = t > KW.nidales + .5 + i * .3 && !(i === 0 && t > KW.puertita + .6));
  RUN.visible = t > KW.malla1 - .3; RUN.userData.sk.forEach(s => s.visible = t > KW.entierras - .3);
  PUDDLE.visible = inn(t, KW.llueve - .3, KW.levantas + .8); PUDDLE.scale.setScalar(.4 + .6 * clamp(P(t, KW.llueve - .3, 1.5)));
  DISH.visible = t > KW.agua2 - .3;
  // gallinas: dentro de la caja / del gallinero, en perchas de noche, jadeando con calor
  const hot = inn(t, KW.sarten - .5, KW.madera + 1), crowd = inn(t, KW.cajita - .5, KW.tercio + .5), onPerch = night && t > KW.perchas;
  HENS.forEach((h, i) => { let p; if (zincOn) p = V(3 - 1 + (i % 4) * .6, .05, -.7 + Math.floor(i / 4) * .6); else if (onPerch) { const row = i % 2; p = COOPI.localToWorld(V(-2.4 + Math.floor(i / 2) * 1.2, 1.55 + row * .5, -1.2 + row * .6)); p.y -= .05; } else if (crowd) p = COOPI.localToWorld(V(-1.6 + (i % 4) * 1, .2, -1 + Math.floor(i / 4) * .9)); else { const a = i * 1.7 + t * .3 * (i % 2 ? 1 : -1); p = i < 4 && built ? COOPI.localToWorld(V(Math.sin(a) * 1.6, .25, Math.cos(a) * .8)) : V(-3 + (i % 3) * 2.5 + Math.sin(t + i) * .5, 0, 1.5 + (i % 2) * 1.5 + Math.cos(t * .7 + i) * .4); }
    h.position.copy(p); h.rotation.y = onPerch ? 0 : Math.sin(t * .8 + i * 2) * 1.2; h.visible = t < KW.felic + 30; const pant = hot ? Math.abs(Math.sin(t * 12 + i)) * .08 : 0; h.userData.beakB.position.y = 1.02 - pant; h.userData.wings.forEach((w, k) => w.rotation.z = hot ? (k ? -.6 : .6) : crowd ? Math.sin(t * 15 + i) * .4 : 0); h.position.y += crowd ? Math.abs(Math.sin(t * 9 + i)) * .2 : 0; });
  // partículas de calor del zinc
  for (let i = 0; i < 40; i++) { const ph = (t * .5 + i / 40) % 1; setP(HEATP, i, 1.6 + (i % 8) * .4, 2.1 + ph * 2.5, -.8 + (i % 5) * .4, hot && zincOn, 1 - ph * .5); } HEATP.instanceMatrix.needsUpdate = true;
  // lluvia y amoníaco
  const rain = inn(t, KW.llueve - .3, KW.levantas); for (let i = 0; i < 80; i++) { const ph = (t * 1.5 + i / 80) % 1; setP(RAIN, i, -6 + (i * 1.37) % 12, 9 - ph * 9, -6 + (i * .91) % 11, rain, 1); } RAIN.instanceMatrix.needsUpdate = true;
  AMMO.forEach((a, i) => { a.visible = inn(t, KW.amoniaco - .5, KW.levantas + .3) || inn(t, KW.cuatro - .3, KW.aberturas); const ph = (t * .3 + i / 4) % 1; const p = COOPI.localToWorld(V(-2 + i * 1.3, .5 + ph * (VENTS.visible ? 4 : 2.2), -.5)); a.position.copy(p); a.scale.setScalar(.5 + ph * .5); });
  // ventilación: aire fresco abajo, caliente sale arriba
  const ventOn = inn(t, KW.aberturas - .2, KW.cinco - .3); for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; const a = COOPI.localToWorld(V(-2.6 + (i % 6) * 1, .6 + ph * 2.6, 2.4 - ph * 3.4)); setP(AIRIN, i, a.x, a.y, a.z, ventOn && ph < .7, 1); const b = COOPI.localToWorld(V(-1.8 + (i % 3) * 1.8, CH - .1 + ph * .5, -CD / 2 - ph * 2.5)); setP(AIROUT, i, b.x, b.y, b.z, ventOn, 1 - ph * .5); } AIRIN.instanceMatrix.needsUpdate = true; AIROUT.instanceMatrix.needsUpdate = true;
  // enemigos: la rata escarba y el perro empuja la malla
  const pred = inn(t, KW.enemigos - .3, KW.detalle - .3); RAT.visible = DOG.visible = pred; const dig = eio(P(t, KW.enemigos, 2)); RAT.position.set(3 + (1 - dig) * 3, 0, 5.4); RAT.rotation.y = Math.PI / 2 + Math.PI / 2; DOG.position.set(-2.4, 0, 6.2 - dig * .8); DOG.rotation.y = -Math.PI / 2; DOG.rotation.z = Math.sin(t * 8) * .03;
  for (let i = 0; i < 16; i++) { const ph = (t * 1.2 + i / 16) % 1; setP(DIRT, i, 3.2 + Math.sin(i) * .4, .1 + Math.sin(ph * 3.14) * .6, 5 + Math.cos(i) * .3, pred && t > KW.enemigos + 1, 1); } DIRT.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.uno ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const pos = t < KW.madera - .3 ? [5.6, 0, 1.6] : t < KW.felic - .3 ? [6, 0, 2.4] : [3.6, 0, 2.6]; RAI.position.set(...pos); RAI.rotation.y = t < KW.felic - .3 ? -.55 : -.2;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.uno ? { brazoD: 2.4, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, KW.dos - .3, 1); step(KW.dos, KW.tres - .3, 2); step(KW.tres, KW.susc - .3, 3); step(KW.cuatro, KW.cinco - .3, 4); step(KW.cinco, KW.seis - .3, 5); step(KW.seis, KW.siete - .3, 6); step(KW.siete, KW.detalle - .3, 7);
  label(t, KW.huevos1 - .6, KW.uno - .3, ['¿GALLINERO?'], 540, 1080, 100);
  label(t, KW.horno - .3, KW.sudan - .3, ['¡UN HORNO!'], 540, 1080, 104); label(t, KW.jadean - .3, KW.madera - .3, ['JADEAN', 'Y ABREN LAS ALAS'], 540, 1100, 84);
  label(t, KW.madera - .3, KW.dos - .3, ['MADERA', 'Y SOMBRA'], 540, 1100, 96);
  label(t, KW.pelean - .3, KW.tercio - .3, ['SE PELEAN', 'Y SE PICAN'], 540, 1100, 88);
  chip(t, KW.tercio - .3, KW.tres - .3, '10 GALLINAS', '≈ 3 a 4 m² adentro', 540, 700);
  label(t, KW.amoniaco - .3, KW.levantas - .3, ['AMONÍACO'], 540, 1080, 100); label(t, KW.levantas - .3, KW.susc - .3, ['PISO ALTO', 'Y SECO'], 540, 1100, 96);
  label(t, KW.susc - .1, KW.cuatro - .3, ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.aberturas - .3, KW.cinco - .3, ['VENTILACIÓN', 'ARRIBA'], 540, 1100, 92);
  label(t, KW.perchas - .3, KW.centimetros - .3, ['PERCHAS'], 540, 1080, 104); chip(t, KW.centimetros - .3, KW.seis - .3, '60–70 cm', 'del suelo', 540, 700);
  label(t, KW.nidales - .3, KW.siete - .3, ['NIDALES'], 540, 1080, 104);
  label(t, KW.floja - .3, KW.entierras - .3, ['MALLA FLOJA', 'NO SIRVE'], 540, 1100, 88); label(t, KW.entierras - .3, KW.detalle - .3, ['MALLA', 'ENTERRADA'], 540, 1100, 96);
  label(t, KW.puertita - .3, KW.agua2 - .3, ['PUERTITA', 'PARA LOS HUEVOS'], 540, 1100, 84);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Tienes gallinas en tu casa?', ['Sí', 'Me gustaría'], 1320);
}
