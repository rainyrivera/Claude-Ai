// ================= RAI TÉCNICO · EL HUERTO QUE SÍ DA COMIDA =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · cada planta tiene sus necesidades';
const KEYS = ['huerto', 'agua', 'raíces', 'huecos', 'tierra', 'sustrato', 'compost', 'sol', 'horas', 'regar', 'envase', 'plagas', 'cosechar', 'hoja'];
const KW = { cubo: T('cubo'), amarillas: T('amarillas'), uno: T('uno'), salir: T('salir'), ahogan: T('ahogan'), pudrir: T('pudrir'), marchita: T('marchita'), huecos: T('huecos'), dos: T('dos'), ladrillo: T('ladrillo'), sustrato: T('sustrato'), compost: T('compost'), tres: T('tres'), oscura: T('oscura'), flaquitas: T('flaquitas'), seis1: T('seis'), hoja: T('hoja'), susc: T('suscríbete'), cuatro: T('cuatro'), mediodia: T('mediodía'), evapora: T('evapora'), temprano: T('temprano'), dedo: T('dedo'), cinco: T('cinco'), vasito: T('vasito'), hondos: T('hondos'), anchos: T('anchos'), seis: T('seis', 2), agacharte: T('agacharte'), perro: T('perro'), babosas: T('babosas'), elevado: T('elevado'), siete: T('siete'), bichitos: T('bichitos'), jabon: T('jabón'), detalle: T('detalle'), semanas: T('semanas'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- patio ----------
const GND = add(box(40, .2, 30, 0xd9c29a)); GND.position.set(0, -.1, 0);
const WALL = add(box(40, 6, .6, lp(0xe8d9b8))); WALL.position.set(0, 3, -6);
const SHADE = add(box(8, 6, .6, lp(0xb8a888))); SHADE.position.set(-9, 3, -2); SHADE.rotation.y = Math.PI / 2;
const SUN = add(sph(1.2, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(8, 13, -4);
// ---------- el cubo en corte ----------
const PR = 1.6, PHH = 2.6;
const POT = add(new THREE.Group());
const shell = M(new THREE.CylinderGeometry(PR, PR * .85, PHH, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0x3a8bff, { side: THREE.DoubleSide }), true); shell.position.y = PHH / 2; POT.add(shell);
const bottom = cyl(PR * .85, PR * .85, .1, lp(0x2f6bd5), 32); bottom.position.y = .05; POT.add(bottom);
const SOIL = M(new THREE.CylinderGeometry(PR - .08, PR * .85 - .08, PHH - .4, 32, 1, false, Math.PI * .6, Math.PI * 1.3), lp(0x6b4026, { roughness: 1 }), false); SOIL.position.y = (PHH - .4) / 2 + .1; POT.add(SOIL);
const CAPS = [0, 1].map(i => { const c = M(new THREE.PlaneGeometry(1, PHH - .4), lp(0x5a3418, { side: THREE.DoubleSide }), false); return c; }); // tapas del corte
for (const [i, a] of [[0, Math.PI * .6], [1, Math.PI * 1.9]]) { const c = CAPS[i]; c.scale.x = PR - .08; c.position.set(Math.sin(a) * (PR - .08) / 2, (PHH - .4) / 2 + .1, Math.cos(a) * (PR - .08) / 2); c.rotation.y = a + Math.PI / 2; POT.add(c); }
const WATER = M(new THREE.CylinderGeometry(PR - .05, PR * .85 - .05, 1, 32, 1, false, Math.PI * .6, Math.PI * 1.3), lp(0x2f9bff, { transparent: true, opacity: .85 }), false); const WCAP = M(new THREE.PlaneGeometry(1, 1), lp(0x2f9bff, { side: THREE.DoubleSide }), false); POT.add(WATER);
const WCAPS = [Math.PI * .6, Math.PI * 1.9].map(a => { const c = M(new THREE.PlaneGeometry(PR - .07, 1), lp(0x2f9bff, { side: THREE.DoubleSide }), false); c.position.set(Math.sin(a) * (PR - .07) / 2, 0, Math.cos(a) * (PR - .07) / 2); c.rotation.y = a + Math.PI / 2; POT.add(c); return c; });
const HOLES = new THREE.Group(); for (let i = 0; i < 4; i++) { const h = cyl(.09, .09, .12, lp(0x111111), 10); const a = i * 1.57 + .4; h.position.set(Math.sin(a) * .7, .03, Math.cos(a) * .7); HOLES.add(h); } POT.add(HOLES);
const ROOTS = new THREE.Group(); for (let i = 0; i < 9; i++) { const r = cyl(.035, .015, 1.4, lp(0xf2e6c8), 6); const a = i * .7; r.position.set(Math.sin(a) * .35, PHH - .9 - (i % 3) * .2, Math.cos(a) * .35 + .3); r.rotation.set(Math.cos(a) * .5, 0, Math.sin(a) * .5); ROOTS.add(r); } POT.add(ROOTS);
// ---------- plantas ----------
function plant(kind) { const g0 = new THREE.Group(); const leafM = lp(0x3fae4a); g0.userData.leafM = leafM; if (kind === 'lechuga') { for (let i = 0; i < 9; i++) { const l = sph(.35, leafM); l.scale.set(1, .35, .7); const a = i * .7; l.position.set(Math.sin(a) * .3, .2 + (i % 3) * .08, Math.cos(a) * .3); l.rotation.set(Math.cos(a) * .6, a, Math.sin(a) * .6); g0.add(l); } } else { const st = cyl(.06, .08, 1.8, lp(0x3a8a3a), 8); st.position.y = .9; g0.add(st); for (let i = 0; i < 6; i++) { const l = sph(.3, leafM); l.scale.set(1, .25, .55); const a = i * 1.9; l.position.set(Math.sin(a) * .35, .5 + i * .22, Math.cos(a) * .35); l.rotation.set(0, a, .4); g0.add(l); } if (kind === 'tomate') { g0.userData.fruits = []; for (let i = 0; i < 4; i++) { const f = sph(.16, lp(0xe0302a)); f.position.set(Math.sin(i * 1.6) * .3, .9 + i * .2, Math.cos(i * 1.6) * .3); g0.add(f); g0.userData.fruits.push(f); } } } return g0; }
const MAIN = plant('tomate'); POT.add(MAIN); MAIN.position.y = PHH - .3;
const GREEN = new THREE.Color(0x3fae4a), YELLOW = new THREE.Color(0xd8c23a), BROWN = new THREE.Color(0x8a6a2a);
function health(pl, h) { pl.userData.leafM.color.copy(h < .5 ? BROWN.clone().lerp(YELLOW, h * 2) : YELLOW.clone().lerp(GREEN, (h - .5) * 2)); pl.rotation.z = (1 - h) * .5; (pl.userData.fruits || []).forEach(f => f.visible = h > .95); }
// cosas de los pasos
const CAN = add(new THREE.Group()); { const b = cyl(.55, .6, 1.1, lp(0x35b36a), 18); b.position.y = .55; const sp = cyl(.06, .1, 1.3, lp(0x35b36a), 8); sp.rotation.z = -1; sp.position.set(.9, .9, 0); const h = M(new THREE.TorusGeometry(.4, .07, 8, 16, Math.PI), lp(0x35b36a)); h.position.set(-.1, 1.15, 0); CAN.add(b, sp, h); }
const CUP = add(new THREE.Group()); { const c = M(new THREE.CylinderGeometry(.35, .28, .6, 16), lp(0xffffff)); c.position.y = .3; CUP.add(c); const p = plant('tomate'); p.scale.setScalar(.7); p.position.y = .6; CUP.add(p); CUP.userData.p = p; }
const BIGP = add(new THREE.Group()); { const c = M(new THREE.CylinderGeometry(1.1, .9, 1.8, 20), lp(0xc8643a)); c.position.y = .9; BIGP.add(c); const p = plant('tomate'); p.position.y = 1.8; BIGP.add(p); health(p, 1); }
const WIDE = add(new THREE.Group()); { const c = M(new THREE.CylinderGeometry(1.4, 1.2, .6, 24), lp(0xc8643a)); c.position.y = .3; WIDE.add(c); for (let i = 0; i < 3; i++) { const p = plant('lechuga'); p.position.set(-.7 + i * .7, .6, 0); WIDE.add(p); health(p, 1); } }
const TABLE = add(new THREE.Group()); { const tp = box(9, .3, 3.4, lp(0x9a6b42)); tp.position.y = 2.4; TABLE.add(tp); for (const [x, z] of [[-4.2, -1.5], [4.2, -1.5], [-4.2, 1.5], [4.2, 1.5]]) { const l = box(.3, 2.4, .3, lp(0x7a5230)); l.position.set(x, 1.2, z); TABLE.add(l); } }
const DOG = add(new THREE.Group()); { const m = lp(0xb5652a); const b = M(new THREE.CapsuleGeometry(.45, 1, 6, 12), m); b.rotation.z = Math.PI / 2; b.position.y = 1; const h = sph(.42, m); h.position.set(1, 1.5, 0); const ear = sph(.15, lp(0x7a3a1a)); ear.position.set(1, 1.85, .2); DOG.add(b, h, ear); for (const [x, z] of [[-.5, .25], [-.5, -.25], [.5, .25], [.5, -.25]]) { const l = cyl(.1, .1, .8, m, 8); l.position.set(x, .4, z); DOG.add(l); } }
const SNAILS = [0, 1].map(() => { const g0 = add(new THREE.Group()); const sh = M(new THREE.TorusGeometry(.18, .1, 8, 16), lp(0xc89a62)); sh.position.y = .28; const b = M(new THREE.CapsuleGeometry(.08, .4, 6, 8), lp(0x9aa07a)); b.rotation.z = Math.PI / 2; b.position.y = .1; g0.add(sh, b); return g0; });
const SPRAY = add(new THREE.Group()); { const b = rbox(.5, .9, .35, .08, lp(0xffffff)); b.position.y = .45; const n = box(.25, .2, .2, lp(0x3a8bff)); n.position.y = 1; SPRAY.add(b, n); }
const SEEDS = [0, 1, 2].map(i => { const g0 = add(new THREE.Group()); const c = M(new THREE.CylinderGeometry(.8, .65, 1.1, 18), lp(0xc8643a)); c.position.y = .55; g0.add(c); const p = plant(i === 0 ? 'lechuga' : i === 1 ? 'lechuga' : 'tomate'); p.position.y = 1.1; p.scale.setScalar([.35, .7, 1][i]); health(p, 1); g0.add(p); return g0; });
// ---------- Rai ----------
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.7);
// ---------- partículas ----------
const DROPS2 = parts(30, new THREE.MeshBasicMaterial({ color: 0x2f9bff }), .08), DROPS = parts(30, new THREE.MeshBasicMaterial({ color: 0x2f9bff }), .08), STEAM = parts(30, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }), .1), AIRP = parts(50, new THREE.MeshBasicMaterial({ color: 0xffffff }), .06), COMP = parts(50, lp(0x2a1a10), .07), BUGS = parts(14, lp(0x1a1a1a), .07), RAYS = parts(30, new THREE.MeshBasicMaterial({ color: 0xffe07a }), .09), ROT = parts(20, lp(0x2a2a1a), .08);
// ---------- tomas ----------
const PC = [0, 2.2, -1];
SHOTS = [
  [0, KW.uno - .3, [6, 5.5, 13], [5, 5, 11.5], [1.4, 2.6, -1], [1.4, 2.6, -1]],
  [KW.uno - .3, KW.dos - .3, [4, 3.2, 8], [3.4, 2.8, 7], [0, 1.4, -1], [0, 1.2, -1]],
  [KW.dos - .3, KW.tres - .3, [-3.6, 3.4, 7.6], [-3, 3, 6.8], [0, 1.4, -1], [0, 1.6, -1]],
  [KW.tres - .3, KW.oscura - .4, [3, 6, 14], [2, 5.6, 13], [0, 3, -1], [0, 3.2, -1]],
  [KW.oscura - .4, KW.seis1 - .4, [-3, 5, 11], [-4, 4.6, 10], [-7, 2.4, -1], [-7, 2.6, -1]],
  [KW.seis1 - .4, KW.susc - .2, [5, 7, 15], [3, 6.5, 14], [1, 3.4, -1.5], [0, 3, -1]],
  [KW.susc - .2, KW.cuatro - .3, [-4, 6, 15], [4, 6, 15], PC, PC],
  [KW.cuatro - .3, KW.cinco - .3, [5, 5, 10], [4, 4.6, 9], [.8, 2.6, -1], [.4, 2.2, -1]],
  [KW.cinco - .3, KW.seis - .3, [2, 5, 14], [0, 5, 13], [0, 1.4, 1.5], [0, 1.4, 1.5]],
  [KW.seis - .3, KW.siete - .3, [7, 6, 15], [5, 6.5, 14], [0, 2.4, 0], [0, 3, 0]],
  [KW.siete - .3, KW.detalle - .3, [1.4, 6.5, 8], [.6, 6.2, 7], [-2.6, 4.6, -.4], [-2.6, 4.6, -.4]],
  [KW.detalle - .3, KW.felic - .3, [2, 6, 13], [0, 6, 12], [0, 3.2, -.4], [0, 3.2, -.4]],
  [KW.felic - .3, END, [6, 6, 15], [7, 7, 18], [1.6, 3, 0], [1.6, 3, 0]]
];
function animWorld(t) {
  sunAt(0, 0, -1, 16);
  // posición del cubo principal: patio → rincón oscuro → al sol → sobre la mesa
  const dark = inn(t, KW.oscura - .3, KW.seis1 - .3), onTable = t > KW.elevado - .3;
  const pp = dark ? V(-7.4, 0, -1) : V(0, 0, -1); if (onTable) pp.set(-2.6, 2.55, -.4); POT.position.copy(pp);
  SUN.position.set(dark ? 14 : 8, dark ? 9 : 13, -4);
  // salud de la planta según el paso
  let h = t < KW.uno ? .35 : t < KW.huecos ? .35 - .15 * clamp(P(t, KW.ahogan, 4)) : t < KW.sustrato ? .45 : t < KW.oscura ? .45 + .35 * clamp(P(t, KW.sustrato, 4)) : dark ? .4 : 1;
  if (inn(t, KW.mediodia - .3, KW.temprano - .3)) h = .7;
  health(MAIN, h); MAIN.scale.set(1, dark ? 1.3 : (.6 + .4 * clamp(h * 1.2)), 1); MAIN.position.y = PHH - .3;
  // agua estancada sin huecos → sale por los huecos
  HOLES.visible = t > KW.huecos - .3; const pool = t < KW.uno ? .3 : t < KW.huecos ? .3 + .6 * clamp(P(t, KW.salir - .3, 3)) : Math.max(0, .9 - 1.5 * P(t, KW.huecos, 1)); WATER.visible = pool > .02; WATER.scale.y = pool; WATER.position.y = .1 + pool / 2; WCAPS.forEach(c => { c.visible = WATER.visible; c.scale.y = pool; c.position.y = .1 + pool / 2; c.position.multiplyScalar(1); });
  ROOTS.children.forEach((r, i) => { r.material.color.set(t > KW.pudrir - .3 && t < KW.huecos + 1 ? 0x4a3a1a : 0xf2e6c8); r.scale.y = t > KW.sustrato ? 1.4 : .8; });
  for (let i = 0; i < 20; i++) { const a = i * 2.1; const p = POT.localToWorld(V(Math.sin(a) * .5, .25 + (i % 5) * .15, Math.cos(a) * .5 + .4)); setP(ROT, i, p.x, p.y, p.z, inn(t, KW.pudrir - .3, KW.huecos + 1), 1); } ROT.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; const hole = HOLES.children[i % 4].position; const p = POT.localToWorld(V(hole.x, -ph * .8, hole.z)); setP(DROPS, i, p.x, Math.max(p.y, .02), p.z, inn(t, KW.huecos, KW.dos - .3), 1); } DROPS.instanceMatrix.needsUpdate = true;
  // tierra apretada (oscura, lisa) → sustrato suave con aire y compost
  const loose = t > KW.sustrato - .2; SOIL.material.color.set(loose ? 0x7a5230 : t > KW.ladrillo - .3 ? 0x4a2e1a : 0x6b4026); CAPS.forEach(c => c.material.color.set(loose ? 0x6b4428 : 0x3a2414));
  for (let i = 0; i < 50; i++) { const a = Math.PI * .6 + (i * .53) % (Math.PI * 1.3); const r = .3 + (i * .37) % 1.1; const p = POT.localToWorld(V(Math.sin(a) * r, .3 + (i * .41) % 1.9, Math.cos(a) * r)); const nearCut = POT.localToWorld(V(Math.sin(Math.PI * .25) * (i % 7) * .2, .3 + (i * .41) % 1.9, Math.cos(Math.PI * .25) * (i % 7) * .2)); setP(AIRP, i, nearCut.x, nearCut.y, nearCut.z, loose && t < KW.tres, 1); setP(COMP, i, nearCut.x + .05, nearCut.y + .07, nearCut.z, t > KW.compost - .3 && t < KW.tres, 1); }
  AIRP.instanceMatrix.needsUpdate = true; COMP.instanceMatrix.needsUpdate = true;
  // sol: rayos sobre la planta (no en el rincón)
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; const p = V(8 - ph * 7.5 + (i % 3) * .3, 13 - ph * 9, -4 + ph * 3); setP(RAYS, i, p.x, p.y, p.z, inn(t, KW.seis1 - .5, KW.susc) || inn(t, KW.mediodia - .3, KW.temprano - .3), 1); } RAYS.instanceMatrix.needsUpdate = true;
  // regadera: al mediodía el agua se evapora; temprano entra a la tierra
  const watering = inn(t, KW.mediodia - .3, KW.dedo - .3); CAN.visible = watering; CAN.position.set(POT.position.x + 2.4, POT.position.y + 3, POT.position.z); CAN.rotation.z = .5;
  const noon = t < KW.temprano - .3; for (let i = 0; i < 30; i++) { const ph = (t * 1.1 + i / 30) % 1; const sx = CAN.position.x - 1.2, sy = CAN.position.y + .1; setP(DROPS2, i, sx - ph * .9, sy - ph * 1.6, CAN.position.z + Math.sin(i) * .2, watering && (!noon || ph < .55), 1); setP(STEAM, i, sx - .6 + Math.sin(i) * .4, sy - 1 + ph * 2.5, CAN.position.z, watering && noon && t > KW.evapora - .5, 1 - ph); }
  DROPS2.instanceMatrix.needsUpdate = true; STEAM.instanceMatrix.needsUpdate = true;
  // tamaño del envase
  const sizeOn = inn(t, KW.cinco - .3, KW.seis - .3); CUP.visible = BIGP.visible = WIDE.visible = sizeOn; CUP.position.set(-3, 0, 2); BIGP.position.set(0, 0, 1.4); WIDE.position.set(3.4, 0, 2); health(CUP.userData.p, t > KW.vasito + 1 ? .3 : .6); pop(BIGP, t, KW.hondos - .5, .4); pop(WIDE, t, KW.anchos - .5, .4);
  // altura: perro y babosas → mesa elevada
  TABLE.visible = t > KW.elevado - .4; pop(TABLE, t, KW.elevado - .4, .5);
  DOG.visible = inn(t, KW.perro - .5, KW.elevado + 1.5); DOG.position.set(4 - 5 * P(t, KW.perro - .5, 4), 0, 1.2); DOG.rotation.y = Math.PI;
  SNAILS.forEach((s, i) => { s.visible = inn(t, KW.babosas - .3, KW.elevado + 1); s.position.set(-1 + i * 1.8 + P(t, KW.babosas, 6) * .6, 0, .6 + i * .3); });
  // plagas debajo de las hojas
  for (let i = 0; i < 14; i++) { const p = MAIN.localToWorld(V(Math.sin(i * 1.9) * .35, .45 + (i % 6) * .22, Math.cos(i * 1.9) * .35)); setP(BUGS, i, p.x, p.y - .06, p.z, inn(t, KW.bichitos - .5, KW.jabon + 1.2 + i * .1), 1); } BUGS.instanceMatrix.needsUpdate = true;
  SPRAY.visible = inn(t, KW.jabon - .5, KW.detalle - .3); SPRAY.position.set(POT.position.x + 1.6, POT.position.y + PHH + .2, POT.position.z + .6);
  // siembra escalonada
  SEEDS.forEach((s, i) => { s.visible = t > KW.semanas - .5 + i * .3; s.position.set(.6 + i * 1.8, 2.55, -.4); pop(s, t, KW.semanas - .5 + i * .3, .4); });
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.uno ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const pos = t < KW.felic - .3 ? [4.6, 0, 1.8] : [4.2, 0, 2.6]; RAI.position.set(...pos); RAI.rotation.y = -.45;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.uno ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, KW.dos - .3, 1); step(KW.dos, KW.tres - .3, 2); step(KW.tres, KW.susc - .3, 3); step(KW.cuatro, KW.cinco - .3, 4); step(KW.cinco, KW.seis - .3, 5); step(KW.seis, KW.siete - .3, 6); step(KW.siete, KW.detalle - .3, 7);
  label(t, KW.amarillas - .3, KW.uno - .3, ['AMARILLAS', 'Y SE MUEREN'], 540, 1100, 92);
  label(t, KW.ahogan - .3, KW.pudrir - .3, ['LAS RAÍCES', 'SE AHOGAN'], 540, 1100, 88); label(t, KW.pudrir - .3, KW.huecos - .3, ['SE PUDREN'], 540, 1080, 100); label(t, KW.huecos - .3, KW.dos - .3, ['HUECOS', 'AL FONDO'], 540, 1100, 100);
  label(t, KW.ladrillo - .4, KW.sustrato - .3, ['COMO UN', 'LADRILLO'], 540, 1100, 96); label(t, KW.sustrato - .3, KW.tres - .3, ['SUSTRATO', '+ COMPOST'], 540, 1100, 96);
  label(t, KW.flaquitas - .4, KW.seis1 - .3, ['FLAQUITAS', 'Y DÉBILES'], 540, 1100, 92); chip(t, KW.seis1 - .3, KW.hoja - .3, '~6 HORAS', 'de sol directo', 540, 700); chip(t, KW.hoja - .3, KW.susc - .3, 'MENOS SOL', 'lechuga · cilantro · espinaca', 540, 700);
  label(t, KW.susc - .1, KW.cuatro - .3, ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.evapora - .4, KW.temprano - .3, ['SE EVAPORA'], 540, 1080, 100); chip(t, KW.temprano - .3, KW.dedo - .3, 'TEMPRANO', 'o al caer la tarde', 540, 700); label(t, KW.dedo - .3, KW.cinco - .3, ['TOCA', 'LA TIERRA'], 540, 1100, 96);
  label(t, KW.vasito - .3, KW.hondos - .5, ['MUY', 'PEQUEÑO'], 540, 1100, 96); label(t, KW.hondos - .5, KW.anchos - .3, ['GRANDE', 'Y HONDO'], 540, 1100, 96); label(t, KW.anchos - .3, KW.seis - .3, ['BAJITO', 'Y ANCHO'], 540, 1100, 96);
  label(t, KW.elevado - .4, KW.siete - .3, ['CAJÓN', 'ELEVADO'], 540, 1100, 96);
  label(t, KW.bichitos - .3, KW.jabon - .3, ['DEBAJO', 'DE LAS HOJAS'], 540, 1100, 88); label(t, KW.jabon - .3, KW.detalle - .3, ['AGUA CON', 'JABÓN SUAVE'], 540, 1100, 88);
  chip(t, KW.semanas - .5, KW.felic - .3, 'CADA 2–3 SEMANAS', 'siembra un poquito', 540, 700);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Qué te gustaría sembrar primero?', ['Tomate', 'Cilantro', 'Ají'], 1320);
}
