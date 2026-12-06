// ================= RAI TÉCNICO · AGUA DE LLUVIA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · agua de lluvia: no es potable sin tratarla';
const KEYS = ['desagüe', 'separador', 'sucia', 'limpia', 'larvas', 'tapa', 'malla', 'filtro', 'canaleta', 'algas', 'sombra', 'oscuro', 'tomar', 'salida'];
const KW = { desague: T('desagüe'), gratis: T('gratis'), pero1: T('pero'), polvo: T('polvo'), bichos: T('bichos'), ent1: T('entonces'), separador: T('separador'), sucia: T('sucia'), limpia: T('limpia'), pero2: T('pero', 2), destapado: T('destapado'), larvas: T('larvas'), ent2: T('entonces', 2), tapa: T('tapa'), malla: T('malla'), pero3: T('pero', 3), tapan: T('tapan'), desborda: T('desborda'), ent3: T('entonces', 3), filtro: T('filtro'), llueva: T('llueva'), pero4: T('pero', 4), sol: T('sol'), algas: T('algas'), ent4: T('entonces', 4), sombra: T('sombra'), oscuro: T('oscuro'), pero5: T('pero', 5), tomar: T('tomar'), inodoro: T('inodoro'), filtrarla: T('filtrarla'), detalle: T('detalle'), salida: T('salida'), sobrante: T('sobrante'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- patio y casa ----------
const GND = add(box(60, .2, 40, 0x8fcf6a)); GND.position.set(0, -.1, 0);
const PAT = add(box(12, .05, 8, lp(0xcfc6b4))); PAT.position.set(1, .03, 1);
const WALL = add(box(14, 5, .5, lp(0xf1e4c6))); WALL.position.set(-1, 2.5, -2.5);
const ROOF = add(box(14.6, .3, 4, lp(0xb85a3a))); ROOF.position.set(-1, 5.3, -.6); ROOF.rotation.x = .25;
const SUN = add(sph(1.3, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(8, 15, -6);
tree(-10, -6, 1.3); tree(11, -7, 1.1);
// canaleta + bajante
const GUT = add(new THREE.Group()); { const g = M(new THREE.CylinderGeometry(.28, .28, 13, 16, 1, true, Math.PI / 2, Math.PI), lp(0xf4f4f4, { side: THREE.DoubleSide })); g.rotation.z = Math.PI / 2; GUT.add(g); } GUT.position.set(-1, 4.75, 1.4);
const LEAFF = add(M(new THREE.BoxGeometry(13, .05, .6), lp(0x9aa0aa, { transparent: true, opacity: .7, wireframe: true }), false)); LEAFF.position.set(-1, 5.02, 1.4);
const DOWN = add(cyl(.2, .2, 3.4, lp(0xf4f4f4), 12)); DOWN.position.set(5.4, 3.1, 1.4);
const ELB = add(cyl(.2, .2, 1.4, lp(0xf4f4f4), 12)); ELB.rotation.z = Math.PI / 2; ELB.position.set(6.1, 1.4 + 1.0, 1.4);
// separador de primeras lluvias (tubo vertical transparente)
const FF = add(new THREE.Group()); { const tb = M(new THREE.CylinderGeometry(.3, .3, 2.6, 16, 1, true), lp(0xcfe8ff, { transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }), false); tb.position.y = 1.3; FF.add(tb); FF.userData.lev = cyl(.27, .27, 1, lp(0x8a6a3a, { transparent: true, opacity: .85 }), 16); FF.add(FF.userData.lev); const ball = sph(.22, lp(0xff7a1a)); FF.add(ball); FF.userData.ball = ball; } FF.position.set(5.4, -.0, 1.4);
// tanque en corte
const TR = 1.6, TH = 2.6, TX = 7.6, TZ = 1.4; const TANK = add(new THREE.Group());
const TMAT = lp(0x3a8bff, { side: THREE.DoubleSide }); const TSH = M(new THREE.CylinderGeometry(TR, TR, TH, 32, 1, true, Math.PI * .6, Math.PI * 1.3), TMAT, true); TSH.position.y = TH / 2; TANK.add(TSH);
const WMAT = lp(0x6fb8ff, { transparent: true, opacity: .8 }); const WAT = M(new THREE.CylinderGeometry(TR - .06, TR - .06, 1, 32, 1, false, Math.PI * .6, Math.PI * 1.3), WMAT, false); TANK.add(WAT);
const LID = cyl(TR + .08, TR + .08, .14, lp(0x1d4fa0), 32); LID.position.y = TH + .07; TANK.add(LID);
const MESH = M(new THREE.CylinderGeometry(.45, .45, .05, 16), lp(0xdddddd, { wireframe: true }), false); MESH.position.set(-1.1, TH + .17, 0); TANK.add(MESH);
const OVF = cyl(.13, .13, 2.2, lp(0xf4f4f4), 10); OVF.rotation.z = Math.PI / 2; OVF.position.set(TR + 1, TH - .3, 0); TANK.add(OVF);
TANK.position.set(TX, 0, TZ);
const SHADE = add(new THREE.Group()); { const tp = box(4.2, .12, 4.2, lp(0x2f6d3a)); tp.position.y = 4.4; SHADE.add(tp);[[-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]].forEach(([x, z]) => { const p = cyl(.08, .08, 4.4, lp(0x9a6b42), 6); p.position.set(x, 2.2, z); SHADE.add(p); }); } SHADE.position.set(TX, 0, TZ);
// usos: inodoro, cubeta, matas
const TOIL = add(new THREE.Group()); { const b = rbox(.8, .8, 1, .2, lp(0xf4f4f4)); b.position.y = .4; const tk = rbox(.8, .8, .3, .1, lp(0xf4f4f4)); tk.position.set(0, 1.1, -.45); TOIL.add(b, tk); } TOIL.position.set(-3, 0, 2.5);
const BUCK = add(cyl(.45, .35, .7, lp(0xffc21a), 16)); BUCK.position.set(-1.2, .35, 2.8);
const PLANTS = add(new THREE.Group()); for (let i = 0; i < 3; i++) { const p = cyl(.3, .22, .5, lp(0xc0602a), 10); p.position.set(i * .8, .25, 0); const l = sph(.4, lp(0x35b36a)); l.position.set(i * .8, .8, 0); PLANTS.add(p, l); } PLANTS.position.set(.6, 0, 2.8);
const GLASS = add(new THREE.Group()); { const g = M(new THREE.CylinderGeometry(.25, .2, .6, 16), lp(0xcfe8ff, { transparent: true, opacity: .5 })); g.position.y = .3; GLASS.add(g); } GLASS.position.set(1.6, 0, 3.6); GLASS.scale.setScalar(2.2);
// partículas
const RAIN = parts(60, new THREE.MeshBasicMaterial({ color: 0x9ad3ff }), .05), DIRT = parts(30, lp(0x6b4a2a), .1), LEAVES = parts(24, lp(0x5aa83a), .16, new THREE.BoxGeometry(.3, .04, .18)), LARV = parts(24, lp(0x2a2a2a), .06, new THREE.CapsuleGeometry(.04, .14, 4, 6)), MOSQ = parts(14, lp(0x111111), .06), ALG = parts(30, lp(0x2f9a3a), .12), POUR = parts(40, new THREE.MeshBasicMaterial({ color: 0x6fb8ff }), .07), SPILL = parts(30, new THREE.MeshBasicMaterial({ color: 0x9ad3ff }), .07);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const TK = [TX, 1.4, TZ];
SHOTS = [
  [0, KW.pero1 - .3, [6, 6.5, 21], [6.5, 6, 19], [5.6, 2.8, .5], [5.8, 2.6, .5]],
  [KW.pero1 - .3, KW.ent1 - .3, [0, 4.2, 8.5], [1, 4.1, 7.8], [1.5, 4.7, 1.4], [2.5, 4.6, 1.4]],
  [KW.ent1 - .3, KW.pero2 - .3, [9, 4, 8.5], [8.4, 3.6, 7.8], [5.6, 2, 1.4], [5.8, 1.8, 1.4]],
  [KW.pero2 - .3, KW.pero3 - .3, [10.5, 6, 8], [10, 5.6, 7.4], TK, TK],
  [KW.pero3 - .3, KW.pero4 - .3, [1.5, 4.3, 8], [2.5, 4.2, 7.4], [3, 4.7, 1.4], [3.4, 4.6, 1.4]],
  [KW.pero4 - .3, KW.pero5 - .3, [12, 6.5, 12], [11, 6, 11.4], [TX, 2.2, TZ], [TX, 2.2, TZ]],
  [KW.pero5 - .3, KW.detalle - .3, [0, 3.4, 10], [1, 3.2, 9.4], [1.2, 1, 2.6], [1.4, 1, 2.6]],
  [KW.detalle - .3, KW.felic - .3, [13, 4.5, 9], [12.6, 4.2, 8.4], [TX + 1.6, 2, TZ], [TX + 1.8, 1.8, TZ]],
  [KW.felic - .3, END, [3, 7, 20], [4, 8, 22], [3, 2.5, 0], [3, 2.5, 0]]
];
function animWorld(t) {
  sunAt(2, 0, 0, 22);
  const rain = !inn(t, KW.pero4 - .3, KW.pero5 - .3) && t < KW.pero5 - .3 && t > .3; SUN.visible = !rain;
  for (let i = 0; i < 60; i++) { const ph = (t * .9 + i * .0137 * 7) % 1; setP(RAIN, i, -7 + (i * 3.7) % 18, 12 - ph * 10, -1 + (i * 1.3) % 6, rain, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const sep = t > KW.separador - .3; FF.visible = sep; FF.scale.setScalar(sep ? eback(P(t, KW.separador - .3, .6)) : .01);
  const fl = clamp(P(t, KW.sucia - .3, 2.5)); FF.userData.lev.scale.y = Math.max(.01, fl * 2.4); FF.userData.lev.position.y = fl * 1.2; FF.userData.ball.position.y = .2 + fl * 2.3;
  // suciedad: antes del separador va al tanque
  const dirty = inn(t, KW.polvo - .3, KW.ent1 + 1); for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; const p = ph < .5 ? V(-4 + i * .3 + ph * 18, 4.8, 1.4) : V(5.4, 4.8 - (ph - .5) * 7, 1.4); if (ph > .9) p.set(TX - .4, 2.6 - (ph - .9) * 10, TZ); setP(DIRT, i, p.x, p.y, p.z, dirty || inn(t, KW.sucia - .3, KW.limpia), 1); } DIRT.instanceMatrix.needsUpdate = true;
  // agua limpia al tanque
  const pour = rain && t > KW.limpia - .3; for (let i = 0; i < 40; i++) { const ph = (t * 1.2 + i / 40) % 1; setP(POUR, i, 6.1 + ph * .9, 2.4 - ph * .2 + Math.sin(i) * .05, 1.4 + Math.cos(i) * .08, pour, 1); } POUR.instanceMatrix.needsUpdate = true;
  WAT.scale.y = 1 + clamp(P(t, 2, 40)) * 1.1; WAT.position.y = WAT.scale.y / 2 + .05;
  WMAT.color.set(t > KW.ent1 && t < KW.limpia ? 0x8a7a4a : t > KW.algas - .4 && t < KW.sombra ? 0x3a9a4a : 0x6fb8ff);
  LID.visible = t < KW.pero2 - .3 || t > KW.tapa - .3; MESH.visible = t > KW.malla - .3;
  for (let i = 0; i < 24; i++) { const a = i * 2.6, r = (i % 5) * .25; setP(LARV, i, TX + Math.cos(a) * r, WAT.scale.y + Math.sin(t * 4 + i) * .1 - .2, TZ + Math.sin(a) * r + .3, inn(t, KW.larvas - .3, KW.tapa), 1, Math.sin(t * 8 + i)); } LARV.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) setP(MOSQ, i, TX + Math.sin(t * 3 + i) * 1.5, TH + .8 + Math.cos(t * 2.3 + i * 2) * .6, TZ + Math.cos(t * 2 + i) * 1.2, inn(t, KW.larvas, KW.tapa), 1); MOSQ.instanceMatrix.needsUpdate = true;
  // hojas tapan la canaleta → se desborda → filtro
  const clog = inn(t, KW.tapan - .4, KW.filtro); for (let i = 0; i < 24; i++) setP(LEAVES, i, 3 + (i % 8) * .3, 4.85 + Math.floor(i / 8) * .06, 1.3 + (i % 3) * .1, clog || inn(t, KW.bichos - 3, KW.ent1), 1, i); LEAVES.instanceMatrix.needsUpdate = true;
  LEAFF.visible = t > KW.filtro - .3;
  const spill = inn(t, KW.desborda - .4, KW.filtro), ovf = t > KW.salida - .3 && t < KW.felic; for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; if (ovf) setP(SPILL, i, TX + TR + 2.1 + ph * 1.2, TH - .3 - ph * ph * 2.3, TZ + Math.sin(i) * .1, true, 1); else setP(SPILL, i, 3 + (i % 6) * .5, 4.8 - ph * 4.6, 1.8, spill, 1); } SPILL.instanceMatrix.needsUpdate = true;
  // sol → algas → sombra / tanque oscuro
  for (let i = 0; i < 30; i++) { const a = i * 2.3; setP(ALG, i, TX + Math.cos(a) * 1.4, .4 + (i % 6) * .35, TZ + Math.sin(a) * 1.4, inn(t, KW.algas - .3, KW.sombra), 1); } ALG.instanceMatrix.needsUpdate = true;
  SHADE.visible = t > KW.sombra - .3; SHADE.scale.setScalar(SHADE.visible ? eback(P(t, KW.sombra - .3, .6)) : .01);
  TMAT.color.set(t > KW.oscuro - .3 ? 0x1d2029 : 0x3a8bff); LID.material.color.set(t > KW.oscuro - .3 ? 0x111114 : 0x1d4fa0);
  OVF.visible = t > KW.salida - .4;
  // usos
  const uses = t > KW.pero5 - .3; [TOIL, BUCK, PLANTS].forEach((o, i) => { o.visible = uses && t > KW.inodoro - .3 + i * .6; }); GLASS.visible = uses; GLASS.rotation.z = t > KW.tomar - .3 && t < KW.inodoro ? .2 : 0;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > KW.felic - .3 ? 1.5 : t > KW.pero5 - .3 && t < KW.detalle - .3 ? -5.4 : t > KW.detalle - .3 ? 4.2 : t < KW.pero1 - .3 ? 9.6 : 11.2, 0, t > KW.felic - .3 ? 3 : t > KW.detalle - .3 ? 2 : 3.6); RAI.rotation.y = RAI.position.x > 5 ? -.6 : .4;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.desague - .2, KW.pero1 - .3, ['AGUA', 'GRATIS'], 540, 1100, 108);
  label(t, KW.polvo - .3, KW.ent1 - .3, ['POLVO, HOJAS', 'Y BICHOS'], 540, 1100, 92);
  label(t, KW.separador - .3, KW.pero2 - .3, ['SEPARADOR DE', 'PRIMERAS LLUVIAS'], 540, 1100, 78);
  label(t, KW.larvas - .4, KW.ent2 - .3, ['LARVAS DE', 'MOSQUITO'], 540, 1100, 96); label(t, KW.tapa - .3, KW.pero3 - .3, ['TAPA +', 'MALLA FINA'], 540, 1100, 104);
  label(t, KW.desborda - .4, KW.ent3 - .3, ['SE', 'DESBORDA'], 540, 1100, 104); label(t, KW.filtro - .3, KW.pero4 - .3, ['FILTRO', 'DE HOJAS'], 540, 1100, 104);
  label(t, KW.algas - .4, KW.ent4 - .3, ['ALGAS', 'VERDES'], 540, 1100, 104); label(t, KW.sombra - .3, KW.pero5 - .3, ['SOMBRA O', 'TANQUE OSCURO'], 540, 1100, 88);
  label(t, KW.tomar - .4, KW.inodoro - .3, ['NO ES', 'PARA TOMAR'], 540, 1100, 100); label(t, KW.inodoro - .3, KW.filtrarla - .3, ['INODORO, LAVAR,', 'PATIO, MATAS'], 540, 1100, 84);
  label(t, KW.filtrarla - .3, KW.detalle - .3, ['FILTRAR +', 'DESINFECTAR'], 540, 1100, 96);
  label(t, KW.salida - .3, KW.felic - .3, ['SALIDA DEL', 'SOBRANTE'], 540, 1100, 100);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿En tu casa falta el agua?', ['Sí, mucho', 'Casi nunca'], 1320);
}
