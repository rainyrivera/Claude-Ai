// ================= RAI TÉCNICO · CALENTADOR SOLAR (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · el peso en el techo: que lo revise un ingeniero';
const KEYS = ['manguera', 'tanque', 'aislante', 'arriba', 'termosifón', 'lámina', 'caja', 'transparente', 'mezclas', 'kilos', 'techo'];
const KW = { manguera: T('manguera'), gratis: T('gratis'), pero1: T('pero'), hirviendo: T('hirviendo'), siete: T('siete'), fria: T('fría'), ent1: T('entonces'), guardar: T('guardar'), pero2: T('pero', 2), ratito: T('ratito'), forras: T('forras'), aislado: T('aislado'), pero3: T('pero', 3), arriba: T('arriba'), pesa: T('pesa'), baja: T('baja'), termosifon: T('termosifón'), pero4: T('pero', 4), viento: T('viento'), enrollas: T('enrollas'), caja: T('caja'), transparente: T('transparente'), atrapado: T('atrapado'), pero5: T('pero', 5), quema: T('quema'), mezclas: T('mezclas'), detalle: T('detalle'), kilos: T('kilos'), revise: T('revise'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- casa en corte ----------
const GND = add(box(60, .2, 40, 0x8fcf6a)); GND.position.set(0, -.1, 0);
const HW = 10, HH = 4, HD = 7;
const FLOOR = add(box(HW, .2, HD, lp(0xd8c4a0))); FLOOR.position.set(0, .1, 0);
const BACK = add(box(HW, HH, .3, lp(0xf1e4c6))); BACK.position.set(0, HH / 2, -HD / 2);
const SIDE = [-1, 1].map(s => { const w = add(box(.3, HH, HD, lp(0xe8d9b8))); w.position.set(s * HW / 2, HH / 2, 0); return w; });
const ROOF = add(box(HW + .6, .35, HD + .6, lp(0xb8b8b0))); ROOF.position.set(0, HH + .17, 0);
const RTOP = HH + .35;
tree(-9, -5, 1.2); tree(9.5, -6, 1);
const SUN = add(sph(1.3, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(-6, 16, -10);
// ducha dentro
const SHOW = add(new THREE.Group()); { const p = cyl(.06, .06, 2.2, lp(0xc0c4cc, { metalness: .7 }), 8); p.position.y = 2.6; const h = cyl(.25, .15, .15, lp(0xc0c4cc, { metalness: .7 }), 16); h.position.set(0, 3.6, .25); h.rotation.x = .5; SHOW.add(p, h); const kH = sph(.17, lp(0xd8302a)), kC = sph(.17, lp(0x2b5fd0)); kH.position.set(-.35, 1.6, .1); kC.position.set(.35, 1.6, .1); SHOW.add(kH, kC); } SHOW.position.set(2.5, 0, -HD / 2 + .3);
const TUB = add(rbox(2, .5, 1.4, .1, lp(0xf4f4f4))); TUB.position.set(2.5, .35, -2.4);
// ---------- manguera negra ----------
const HOSEM = lp(0x18181c, { roughness: .6, emissive: 0xff3300, emissiveIntensity: 0 });
const HOSE = add(new THREE.Group()); for (let r = 0; r < 4; r++) { const tor = M(new THREE.TorusGeometry(.6 + r * .32, .1, 8, 40), HOSEM); tor.rotation.x = -Math.PI / 2; HOSE.add(tor); }
const H0 = V(-2.5, RTOP + .12, .5);
// caja colectora
const BOXC = add(new THREE.Group()); { const b = rbox(3.6, .35, 3.6, .05, lp(0x9a6b42)); b.position.y = -.12; const sh = box(3.3, .04, 3.3, lp(0x111114)); sh.position.y = .08; BOXC.add(b, sh); const ins = box(3.3, .08, 3.3, lp(0xf2e36a)); ins.position.y = .02; BOXC.add(ins); BOXC.userData.glass = M(new THREE.BoxGeometry(3.6, .05, 3.6), lp(0xbfe6ff, { transparent: true, opacity: .35, depthWrite: false }), false); BOXC.userData.glass.position.y = .45; BOXC.add(BOXC.userData.glass); } BOXC.position.set(-2.5, RTOP + .2, .5);
// tanque (corte)
const TR = 1, TH = 2; const TANK = add(new THREE.Group());
const TSH = M(new THREE.CylinderGeometry(TR, TR, TH, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0x2a2d36, { side: THREE.DoubleSide }), true); TSH.position.y = TH / 2; TANK.add(TSH);
const TCAP = cyl(TR, TR, .1, lp(0x2a2d36), 32); TCAP.position.y = TH; TANK.add(TCAP);
const JACK = M(new THREE.CylinderGeometry(TR + .25, TR + .25, TH + .2, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0xd9dde4, { metalness: .6, roughness: .35, side: THREE.DoubleSide }), true); JACK.position.y = TH / 2; TANK.add(JACK);
const WATER = M(new THREE.CylinderGeometry(TR - .05, TR - .05, 1, 32, 1, false, Math.PI * .6, Math.PI * 1.3), lp(0x3a8bff, { transparent: true, opacity: .75, emissive: 0xff3300, emissiveIntensity: 0 }), false); TANK.add(WATER);
const STAND = add(new THREE.Group()); [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]].forEach(([x, z]) => { const l = box(.15, 2.2, .15, lp(0x7a7f88, { metalness: .5 })); l.position.set(x, 1.1, z); STAND.add(l); }); { const pl = box(2, .15, 2, lp(0x7a7f88, { metalness: .5 })); pl.position.y = 2.2; STAND.add(pl); }
const T0 = V(2.4, RTOP, .5);
// tubos tanque ↔ manguera
const PIPEM = lp(0xf4f4f4); function pipe(a, b, r = .08) { const d = b.clone().sub(a), L = d.length(); const c = cyl(r, r, L, PIPEM, 8); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return c; }
const PIPES = add(new THREE.Group()), PIPESUP = add(new THREE.Group());
// partículas
const HOTP = parts(30, new THREE.MeshBasicMaterial({ color: 0xff4a1f }), .1), COLDP = parts(30, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .1), WIND = parts(30, new THREE.MeshBasicMaterial({ color: 0xe8f4ff }), .05), HEAT = parts(30, new THREE.MeshBasicMaterial({ color: 0xffb02a }), .07), SHOWP = parts(30, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .06);
const STEAM = [0, 1, 2].map(() => { const p = puff(.4); p.children.forEach(c => c.material = lp(0xffffff, { transparent: true, opacity: .55 })); add(p); return p; });
const WEIGHT = add(new THREE.Group()); [-1, 0, 1].forEach(i => { const a = M(new THREE.ConeGeometry(.3, .6, 12), lp(0xd8302a)); a.rotation.x = Math.PI; a.position.set(i * .9, 0, 0); WEIGHT.add(a); });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const ROOFV = [0, RTOP + 1, .5];
SHOTS = [
  [0, KW.pero1 - .3, [-6, 9, 11], [-5, 8, 9.5], [-2.5, RTOP, .5], [-2.5, RTOP, .5]],
  [KW.pero1 - .3, KW.ent1 - .3, [3.4, 3.4, 5.2], [3, 3.1, 4.4], [2.5, 2.4, -3], [2.5, 2.2, -3]],
  [KW.ent1 - .3, KW.pero2 - .3, [2, 10, 12], [1, 9.5, 11], ROOFV, ROOFV],
  [KW.pero2 - .3, KW.pero3 - .3, [6, 8.5, 8], [5.4, 8, 7.4], [2.4, RTOP + 1, .5], [2.4, RTOP + 1, .5]],
  [KW.pero3 - .3, KW.pero4 - .3, [1, 9.5, 13], [0, 10, 12.5], [0, RTOP + 1.8, .5], [0, RTOP + 1.8, .5]],
  [KW.pero4 - .3, KW.pero5 - .3, [-6, 9, 9], [-5.6, 8.5, 8.4], [-2.5, RTOP, .5], [-2.5, RTOP, .5]],
  [KW.pero5 - .3, KW.detalle - .3, [3, 4.3, 7], [2.8, 4, 6.2], [2.5, 2.2, -2.8], [2.5, 2.2, -2.8]],
  [KW.detalle - .3, KW.felic - .3, [9, 7, 15], [8, 6.5, 14], [1, 4, 0], [1, 4.5, 0]],
  [KW.felic - .3, END, [0, 9, 20], [1, 10, 22], [0, 4.5, 0], [0, 4.5, 0]]
];
SHAKE = [[KW.kilos - .1, KW.kilos + .6, .05]];
function animWorld(t) {
  sunAt(0, 0, 0, 22);
  const night = inn(t, KW.siete - .3, KW.ent1 - .3); SUN.visible = !night;
  const inBox = t > KW.enrollas - .3, tankOn = t > KW.guardar - .5, insul = t > KW.forras - .2, up = eio(P(t, KW.arriba - .4, 1.2));
  // manguera: suelta → dentro de la caja
  HOSE.position.copy(H0); HOSE.position.y += inBox ? .2 : 0; BOXC.visible = inBox; BOXC.scale.setScalar(inBox ? eback(P(t, KW.enrollas - .3, .6)) : .01);
  BOXC.userData.glass.visible = t > KW.transparente - .3;
  const hot = t < KW.siete - .3 ? clamp(P(t, 1, 3)) : t < KW.ent1 ? .1 : .7; HOSEM.emissiveIntensity = hot * .22;
  // tanque
  TANK.visible = tankOn; TANK.scale.setScalar(tankOn ? eback(P(t, KW.guardar - .5, .6)) : .01);
  TANK.position.copy(T0); TANK.position.y += up * 2.3; STAND.position.copy(T0); STAND.visible = up > 0; STAND.scale.set(1, Math.max(.01, up), 1);
  JACK.visible = insul; JACK.scale.setScalar(insul ? Math.min(1, eback(P(t, KW.forras - .2, .6))) : .01);
  const lose = t > KW.ratito - .6 && t < KW.forras ? clamp(P(t, KW.ratito - .6, 1.5)) : 0; WATER.material.emissiveIntensity = tankOn ? (.5 - lose * .5) : 0; WATER.scale.y = 1.6; WATER.position.y = .85;
  // tubos
  PIPES.clear(); PIPESUP.clear(); if (tankOn) { const tp = TANK.position, hp = HOSE.position; PIPES.add(pipe(V(hp.x + 1.6, hp.y, hp.z), V(tp.x - .9, tp.y + 1.5, tp.z))); PIPES.add(pipe(V(hp.x + 1.6, hp.y, hp.z + .4), V(tp.x - .9, tp.y + .3, tp.z + .4))); PIPESUP.add(pipe(V(tp.x, tp.y, tp.z + .6), V(2.5, 3.6, -HD / 2 + .6), .07)); }
  // termosifón: caliente sube, fría baja
  const flow = t > KW.pesa - .4; const tp = TANK.position, hp = HOSE.position;
  const a1 = V(hp.x + 1.6, hp.y, hp.z), b1 = V(tp.x - .9, tp.y + 1.5, tp.z), a2 = V(tp.x - .9, tp.y + .3, tp.z + .4), b2 = V(hp.x + 1.6, hp.y, hp.z + .4);
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; const p = a1.clone().lerp(b1, ph), q = a2.clone().lerp(b2, ph); setP(HOTP, i, p.x, p.y + .15, p.z, flow && tankOn, 1); setP(COLDP, i, q.x, q.y + .15, q.z, flow && tankOn && t > KW.baja - .4, 1); } HOTP.instanceMatrix.needsUpdate = COLDP.instanceMatrix.needsUpdate = true;
  // viento y calor atrapado
  const wind = inn(t, KW.viento - .4, KW.enrollas); for (let i = 0; i < 30; i++) { const ph = (t * .8 + i / 30) % 1; setP(WIND, i, -9 + ph * 13, RTOP + .4 + (i % 5) * .25, -1 + (i % 7) * .4, wind, 1); setP(HEAT, i, -2.5 + Math.sin(i * 2.1) * 1.4, RTOP + .3 + ((t * .6 + i / 30) % 1) * .3, .5 + Math.cos(i * 1.7) * 1.4, t > KW.atrapado - .4 && t < KW.pero5, 1); } WIND.instanceMatrix.needsUpdate = HEAT.instanceMatrix.needsUpdate = true;
  // ducha: sale muy caliente → se mezcla
  const shOn = inn(t, KW.pero5 - .3, KW.detalle - .3) || night; for (let i = 0; i < 30; i++) { const ph = (t * 1.4 + i / 30) % 1; setP(SHOWP, i, 2.5 + Math.sin(i) * .25, 3.5 - ph * 2.8, -HD / 2 + .55 + ph * .5, shOn, 1); } SHOWP.instanceMatrix.needsUpdate = true;
  STEAM.forEach((s, i) => { const on = inn(t, KW.quema - .5, KW.mezclas) || inn(t, KW.hirviendo - .3, KW.siete - .3); s.visible = on; const ph = (t * .35 + i / 3) % 1; s.position.set(2.2 + i * .3, 2 + ph * 2, -2.6); s.scale.setScalar(.5 + ph); });
  // peso
  WEIGHT.visible = inn(t, KW.kilos - .5, KW.felic - .3); WEIGHT.position.set(tp.x, tp.y + 3.2 + Math.abs(Math.sin(t * 5)) * .3, tp.z);
  ROOF.material.color.set(WEIGHT.visible ? 0xd9a090 : 0xb8b8b0);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const onRoof = t < KW.pero1 - .3 || (t > KW.ent1 - .3 && t < KW.pero5 - .3);
  const mid = t > KW.pero2 - .3 && t < KW.pero4 - .3; RAI.position.set(t > KW.felic - .3 ? 2.6 : onRoof ? (mid ? -.6 : -5.6) : 7, onRoof ? RTOP : 0, onRoof ? (mid ? -2.4 : 2.2) : t > KW.felic - .3 ? 5.5 : 3); RAI.rotation.y = onRoof && mid ? .5 : .4;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.manguera - .2, KW.pero1 - .3, ['AGUA CALIENTE', 'GRATIS'], 540, 1100, 88);
  label(t, KW.pero1 - .2, KW.siete - .3, ['2:00 PM', '¡MUY CALIENTE!'], 540, 1100, 96); label(t, KW.siete - .3, KW.ent1 - .3, ['7:00 PM', 'FRÍA'], 540, 1100, 104);
  label(t, KW.guardar - .3, KW.pero2 - .3, ['UN TANQUE'], 540, 1100, 104);
  label(t, KW.ratito - .5, KW.forras - .3, ['PIERDE', 'EL CALOR'], 540, 1100, 104); label(t, KW.forras - .2, KW.pero3 - .3, ['TANQUE', 'AISLADO'], 540, 1100, 104);
  label(t, KW.arriba - .3, KW.pesa - .3, ['TANQUE', 'MÁS ARRIBA'], 540, 1100, 104); label(t, KW.pesa - .3, KW.pero4 - .3, ['TERMOSIFÓN'], 540, 1100, 100);
  label(t, KW.viento - .4, KW.enrollas - .3, ['EL VIENTO', 'LA ENFRÍA'], 540, 1100, 96); label(t, KW.enrollas - .3, KW.pero5 - .3, ['CAJA + LÁMINA', 'NEGRA + PLÁSTICO'], 540, 1100, 84);
  label(t, KW.quema - .4, KW.mezclas - .3, ['¡QUEMA!'], 540, 1100, 108); label(t, KW.mezclas - .3, KW.detalle - .3, ['MEZCLA', 'CON FRÍA'], 540, 1100, 104);
  label(t, KW.kilos - .6, KW.felic - .3, ['100 L ≈ 100 KG', 'REVISA EL TECHO'], 540, 1100, 84);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Agua fría o caliente?', ['Fría', 'Caliente'], 1320);
}
