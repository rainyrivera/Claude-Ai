// ================= RAI TÉCNICO · AIRE ACONDICIONADO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · revisa el manual de tu equipo';
const KEYS = ['tamaño', 'BTU', 'dieciséis', 'veinticuatro', 'veintiséis', 'puerta', 'filtro', 'polvo', 'sombra', 'espacio', 'técnico'];
const KW = { cuarto: T('cuarto'), pero1: T('pero'), chiquito: T('chiquito'), enfriar: T('enfriar'), ent1: T('entonces'), tamano: T('tamaño'), btu: T('btu'), pero2: T('pero', 2), dieciseis: T('dieciséis'), compresor: T('compresor'), factura: T('factura'), ent2: T('entonces', 2), veinticuatro: T('veinticuatro'), pero3: T('pero', 3), abierta: T('abierta'), sala: T('sala'), ent3: T('entonces', 3), cierras: T('cierras'), pero4: T('pero', 4), filtro: T('filtro'), polvo: T('polvo'), ent4: T('entonces', 4), lavas: T('lavas'), semanas: T('semanas'), pero5: T('pero', 5), sol: T('sol'), matas: T('matas'), ent5: T('entonces', 5), sombra: T('sombra'), espacio: T('espacio'), detalle: T('detalle'), gotea: T('gotea'), huele: T('huele'), tecnico: T('técnico'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- cuarto ----------
room(0, 0, 12, 9, 6, '#cfe3f0', '#ffffff', 0xd8b88a);
const SALA = add(box(8, .2, 9, lp(0xc9a77c))); SALA.position.set(10, -.1, 0);
const RW1 = add(box(.3, 6, 3.4, lp(0xbcd3e2))); RW1.position.set(6, 3, -2.8);
const RW2 = add(box(.3, 6, 3.4, lp(0xbcd3e2))); RW2.position.set(6, 3, 2.8);
const RWT = add(box(.3, 1.6, 2.2, lp(0xbcd3e2))); RWT.position.set(6, 5.2, 0);
const DOOR = add(new THREE.Group()); { const d = box(.12, 4.4, 2.2, lp(0x9a6b42)); d.position.set(0, 2.2, 1.1); DOOR.add(d); } DOOR.position.set(6, 0, -1.1);
const SOFA = add(rbox(3, 1, 1.4, .2, lp(0x6b8ad8))); SOFA.position.set(10.5, .5, -2.5);
const BED = add(new THREE.Group()); { const b = rbox(3.2, .7, 4.4, .15, lp(0xf4f4f4)); b.position.y = .55; const hb = box(3.4, 1.6, .25, lp(0x9a6b42)); hb.position.set(0, .8, -2.2); const p = rbox(1.2, .3, .7, .1, lp(0xffffff)); p.position.set(-.8, 1.05, -1.6); const bl = rbox(3.25, .2, 2.6, .1, lp(0xf6b445)); bl.position.set(0, .95, .8); BED.add(b, hb, p, bl); } BED.position.set(-2, 0, -1.6);
// unidad interior + pantalla de temperatura
const AC = add(new THREE.Group()); { const b = rbox(3, .9, .7, .15, lp(0xf8f8f8)); const g = box(2.6, .08, .1, lp(0x9aa0aa)); g.position.set(0, -.32, .34); AC.add(b, g); }
const DISP = texPlane(.9, .4, 120, 54, () => { }); DISP.position.set(1, .1, .37); AC.add(DISP);
let lastT = -1; function setDisp(v) { if (v === lastT) return; lastT = v; const { x, tx } = DISP.userData.tex; x.clearRect(0, 0, 120, 54); x.fillStyle = '#0d1b2a'; rrp(x, 0, 0, 0, 120, 54, 8); x.fill(); x.font = '900 38px I'; x.textAlign = 'center'; x.fillStyle = v < 20 ? '#6cc4ff' : '#35d39a'; x.fillText(v + '°', 60, 42); tx.needsUpdate = true; }
AC.position.set(0, 4.6, -4.1);
const FILT = add(new THREE.Group()); { const f = box(2.4, .05, .6, lp(0xf4f4f4)); FILT.add(f); FILT.userData.dust = box(2.42, .06, .62, lp(0x8a8278)); FILT.add(FILT.userData.dust); }
// unidad exterior (afuera, a la izquierda)
const OUT = add(new THREE.Group()); { const b = rbox(2.4, 1.7, 1, .1, lp(0xe9e9e9)); b.position.y = .95; const g = cyl(.65, .65, .05, lp(0x2a2d36), 24); g.rotation.x = Math.PI / 2; g.position.set(-.3, .95, .52); OUT.add(b, g); const fan = new THREE.Group(); for (let i = 0; i < 3; i++) { const bl = box(1.1, .2, .02, lp(0x9aa0aa)); bl.rotation.z = i * 2.09; fan.add(bl); } fan.position.set(-.3, .95, .56); OUT.add(fan); OUT.userData.fan = fan; }
OUT.position.set(-9, 0, 0); OUT.rotation.y = .5;
const OGND = add(box(10, .2, 12, 0x8fcf6a)); OGND.position.set(-11.5, -.1, 0);
const BUSH = add(new THREE.Group()); [[-1.3, .9, .6], [1.3, .9, .5], [0, 2.1, .4], [-.6, .6, 1.1], [.8, .7, 1.1]].forEach(([x, y, z]) => { const s = sph(.75, lp(0x3f9a45)); s.position.set(x, y, z); BUSH.add(s); }); BUSH.position.copy(OUT.position); BUSH.rotation.y = .5;
const SHADE = add(new THREE.Group()); { const tp = box(3.4, .1, 2.6, lp(0x9a6b42)); tp.position.y = 3.2; SHADE.add(tp);[[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]].forEach(([x, z]) => { const p = cyl(.06, .06, 3.2, lp(0x9a6b42), 6); p.position.set(x, 1.6, z); SHADE.add(p); }); } SHADE.position.copy(OUT.position); SHADE.rotation.y = .5;
const SUN = add(sph(1.2, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(-13, 9, -4);
const PIPE = add(cyl(.07, .07, 9, lp(0xf4f4f4), 8)); PIPE.rotation.z = Math.PI / 2 - .05; PIPE.position.set(-4.6, 4.4, -3.9);
// factura
const BILL = add(texPlane(1.6, 2, 160, 200, (x, w, h) => { x.fillStyle = '#ffffff'; rrp(x, 0, 0, 0, w, h, 10); x.fill(); x.fillStyle = '#333'; x.font = '900 26px I'; x.textAlign = 'center'; x.fillText('FACTURA', 80, 40); x.fillStyle = '#ccc'; for (let i = 0; i < 4; i++) x.fillRect(20, 60 + i * 22, 120, 8); x.fillStyle = '#d8302a'; x.font = '900 44px I'; x.fillText('$$$', 80, 180); }));
// partículas
const COLD = parts(50, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .07), HOT = parts(30, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .08), WAT = parts(30, new THREE.MeshBasicMaterial({ color: 0x6fb8ff }), .06), DUSTP = parts(30, lp(0x8a8278), .06), DRIP = parts(8, new THREE.MeshBasicMaterial({ color: 0x6fb8ff }), .08);
const SMELL = [0, 1].map(() => { const p = puff(.4); p.children.forEach(c => c.material = lp(0xb8c84a, { transparent: true, opacity: .55 })); add(p); return p; });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const ACV = [0, 4.4, -4];
SHOTS = [
  [0, KW.pero1 - .3, [3, 5, 13], [2, 4.6, 12], [0, 2.6, -2], [0, 2.8, -2]],
  [KW.pero1 - .3, KW.pero2 - .3, [6, 7, 15], [5, 6.6, 14], [0, 2.6, -1], [0, 2.8, -1]],
  [KW.pero2 - .3, KW.pero3 - .3, [3, 4.6, 7], [2.6, 4.4, 6.4], [1.4, 3.9, -3], [1.4, 3.9, -3]],
  [KW.pero3 - .3, KW.pero4 - .3, [5, 6, 13], [6, 5.8, 12], [5, 2.4, -1], [5.5, 2.4, -1]],
  [KW.pero4 - .3, KW.pero5 - .3, [-1.5, 3.4, 3.6], [-1.2, 3.2, 3], [-.4, 3.8, -3], [-.4, 3.6, -3]],
  [KW.pero5 - .3, KW.detalle - .3, [-5, 4, 9], [-5.6, 3.6, 8], [-9, 1.2, 0], [-9, 1.2, 0]],
  [KW.detalle - .3, KW.felic - .3, [2, 3.4, 5], [1.6, 3.2, 4.2], [0, 3.6, -3.5], [0, 3.4, -3.5]],
  [KW.felic - .3, END, [3, 5.5, 15], [4, 6.5, 17], [0, 2.6, -1], [0, 2.6, -1]]
];
function animWorld(t) {
  sunAt(-2, 0, 0, 20);
  // tamaño: chiquito → correcto
  const small = inn(t, KW.chiquito - .4, KW.tamano - .3); AC.scale.setScalar(small ? .55 : 1);
  // temperatura
  setDisp(t < KW.dieciseis - .3 ? 22 : t < KW.veinticuatro - .3 ? 16 : t < KW.veinticuatro + 1.3 ? 24 : 25);
  // aire frío
  const open = inn(t, KW.abierta - .4, KW.cierras); DOOR.rotation.y = open ? -1.4 * eio(P(t, KW.abierta - .4, .6)) : 0;
  const weak = small || inn(t, KW.polvo - .4, KW.lavas);
  for (let i = 0; i < 50; i++) { const ph = (t * .45 + i / 50) % 1; let x = (i % 7 - 3) * .4, y = 4.2 - ph * 3.4, z = -3.6 + ph * 5; if (open && i % 2) { x = (i % 7 - 3) * .3 + ph * 10; y = 3.8 - ph * 2.5; z = -3.4 + ph * 3.5; } setP(COLD, i, x, y, z, t > .5 && (!weak || i < 12) && t < KW.detalle - .3, 1); } COLD.instanceMatrix.needsUpdate = true;
  // factura
  const bill = inn(t, KW.compresor - .3, KW.ent2 + 1.6); BILL.visible = bill || inn(t, KW.felic - 2.5, KW.felic + .5); BILL.position.set(2.6, 3.2 + Math.sin(t * 3) * .1, -.5); BILL.scale.setScalar(bill ? 1 + clamp(P(t, KW.factura - .3, 1.5)) * .4 : .8);
  OUT.userData.fan.rotation.z = -t * (inn(t, KW.dieciseis - .3, KW.ent2) ? 30 : 12);
  // filtro
  const fOut = inn(t, KW.filtro - .5, KW.semanas + .8); FILT.visible = fOut; const fp = fOut ? eio(P(t, KW.filtro - .5, .8)) : 0; FILT.position.set(0, 4.2 - fp * 1.2, -3.8 + fp * 1.6); FILT.rotation.x = fp * .4; FILT.userData.dust.visible = t < KW.lavas + .6;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; setP(WAT, i, -1 + (i % 10) * .22, FILT.position.y + 1.2 - ph * 1.2, FILT.position.z + .1, inn(t, KW.lavas - .3, KW.lavas + 1.5), 1); setP(DUSTP, i, -1.1 + (i % 10) * .24, FILT.position.y - ph * 1, FILT.position.z, inn(t, KW.polvo - .3, KW.lavas), 1); } WAT.instanceMatrix.needsUpdate = DUSTP.instanceMatrix.needsUpdate = true;
  // unidad exterior: sol + matas → sombra + espacio
  BUSH.visible = t > KW.matas - .6 && t < KW.espacio - .3; BUSH.scale.setScalar(BUSH.visible ? eback(P(t, KW.matas - .6, .5)) : .01);
  SHADE.visible = t > KW.sombra - .3; SHADE.scale.setScalar(SHADE.visible ? Math.min(1, eback(P(t, KW.sombra - .3, .6))) : .01);
  const hot = inn(t, KW.sol - .3, KW.sombra - .3); for (let i = 0; i < 30; i++) { const ph = (t * .8 + i / 30) % 1; setP(HOT, i, -9 + Math.sin(i * 2.1) * .8, 2 + ph * 1.8, .3 + Math.cos(i) * .4, hot || t > KW.espacio - .3 && t < KW.detalle, 1); } HOT.instanceMatrix.needsUpdate = true;
  OUT.children[0].material.color.set(hot ? 0xffb89a : 0xe9e9e9);
  // gotea / huele
  for (let i = 0; i < 8; i++) { const ph = (t * .9 + i / 8) % 1; setP(DRIP, i, .8 + (i % 3) * .2, 4.1 - ph * 4, -3.6, inn(t, KW.gotea - .3, KW.felic - .3), 1); } DRIP.instanceMatrix.needsUpdate = true;
  SMELL.forEach((s, i) => { s.visible = inn(t, KW.huele - .3, KW.felic - .3); const ph = (t * .4 + i / 2) % 1; s.position.set(-1 + i * 1.6, 4.4 + ph, -3.2 + ph); s.scale.setScalar(.5 + ph * .6); });
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const outside = t > KW.pero5 - .3 && t < KW.detalle - .3; RAI.position.set(outside ? -11.8 : t > KW.felic - .3 ? 2.6 : t < KW.pero1 - .3 ? 3.4 : -3.8, 0, outside ? 1.6 : 2); RAI.rotation.y = outside ? .7 : t < KW.pero1 - .3 || t > KW.felic - .3 ? -.4 : .4;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.chiquito - .4, KW.ent1 - .3, ['MUY CHIQUITO', 'PARA EL CUARTO'], 540, 1100, 84);
  label(t, KW.tamano - .3, KW.pero2 - .3, ['≈ 600 BTU', 'POR M²'], 540, 1100, 100);
  label(t, KW.dieciseis - .3, KW.ent2 - .3, ['16° = FACTURA', 'GIGANTE'], 540, 1100, 92); label(t, KW.veinticuatro - .3, KW.pero3 - .3, ['24–26 °C'], 540, 1100, 116);
  label(t, KW.abierta - .4, KW.ent3 - .3, ['EL FRÍO', 'SE VA'], 540, 1100, 108); label(t, KW.cierras - .3, KW.pero4 - .3, ['CIERRA', 'LA PUERTA'], 540, 1100, 104);
  label(t, KW.polvo - .4, KW.ent4 - .3, ['FILTRO', 'SUCIO'], 540, 1100, 108); label(t, KW.lavas - .3, KW.pero5 - .3, ['LÁVALO CADA', 'DOS SEMANAS'], 540, 1100, 92);
  label(t, KW.sol - .3, KW.ent5 - .3, ['AL SOL Y', 'TAPADA'], 540, 1100, 104); label(t, KW.sombra - .3, KW.detalle - .3, ['SOMBRA +', 'ESPACIO'], 540, 1100, 104);
  label(t, KW.gotea - .4, KW.felic - .3, ['¿GOTEA O HUELE?', 'UN TÉCNICO'], 540, 1100, 84);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿En cuántos grados lo pones?', ['16–20°', '24–26°'], 1320);
}
