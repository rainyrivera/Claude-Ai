// ================= RAI TÉCNICO · PLANTA ELÉCTRICA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · la instalación la hace un electricista';
const KEYS = ['planta', 'monóxido', 'afuera', 'retroalimentación', 'transferencia', 'electricista', 'vatios', 'gasolina', 'poste', 'apagón', 'metros', 'ventanas'];
const KW = { marquesina: T('marquesina'), apagon: T('apagón'), pero1: T('pero'), monoxido: T('monóxido'), huele: T('huele'), afuera: T('afuera'), metros: T('metros'), pero2: T('pero', 2), enchufe: T('enchufe'), retro: T('retroalimentación'), poste: T('poste'), electricista: T('electricista'), transferencia: T('transferencia'), separa: T('separa'), pero3: T('pero', 3), nevera: T('nevera'), ahoga: T('ahoga'), vatios: T('vatios'), aguanta: T('aguanta'), pero4: T('pero', 4), gasolina: T('gasolina'), caliente: T('caliente'), enfrie: T('enfríe'), guardas: T('guardas'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- casa con marquesina (de noche: apagón) ----------
const GND = add(box(60, .2, 40, 0x6f9f5a)); GND.position.set(0, -.1, 0);
const HOUSE = add(new THREE.Group()); { const w = M(new THREE.BoxGeometry(10, 6, 8), lp(0xf2e2c4, { transparent: true, opacity: .55, depthWrite: false }), false); w.position.y = 3; const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10, 6, 8)), new THREE.LineBasicMaterial({ color: 0x8a6a4a })); e.position.y = 3; const r = M(new THREE.ConeGeometry(7.6, 2.6, 4), lp(0xc84a2a)); r.position.y = 7.3; r.rotation.y = Math.PI / 4; r.scale.z = .85; HOUSE.add(w, e, r); } HOUSE.position.set(-4, 0, -4);
const WIN = add(box(2, 1.6, .1, lp(0x2a3a5a, { emissive: 0xffd04a, emissiveIntensity: 0 }))); WIN.position.set(-1.5, 3.4, .05);
const BED = add(new THREE.Group()); { const b = rbox(3, .7, 2, .1, lp(0x6cc4ff)); b.position.y = .6; const p1 = sph(.4, lp(0xe9b48f)); p1.position.set(-.8, 1.1, -.4); const p2 = sph(.35, lp(0xe9b48f)); p2.position.set(.6, 1.1, -.4); BED.add(b, p1, p2); } BED.position.set(-4, 0, -4);
const CARPORT = add(new THREE.Group()); { const r = box(6, .2, 5, lp(0x9aa0aa)); r.position.y = 4; CARPORT.add(r); for (const [x, z] of [[2.7, 2.2], [2.7, -2.2]]) { const p = cyl(.1, .1, 4, lp(0x9aa0aa), 8); p.position.set(x, 2, z); CARPORT.add(p); } } CARPORT.position.set(4, 0, -4);
const OUTLET = add(texPlane(.5, .7, 50, 70, (x, w, h) => { x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, w, h, 6); x.fill(); x.fillStyle = '#333'; x.fillRect(15, 20, 5, 12); x.fillRect(30, 20, 5, 12); })); OUTLET.position.set(1.05, 1.2, -2); OUTLET.rotation.y = Math.PI / 2;
const TSW = add(rbox(.9, 1.2, .3, .05, lp(0x3a6b9a))); TSW.position.set(1.15, 2.4, -1); TSW.rotation.y = Math.PI / 2;
// poste de la calle con técnico
const POLE = add(new THREE.Group()); { const p = cyl(.2, .25, 10, lp(0x8a6a4a), 10); p.position.y = 5; const cr = box(3, .2, .2, lp(0x8a6a4a)); cr.position.y = 9.2; const tr = cyl(.5, .5, 1.2, lp(0x5a5f69), 12); tr.position.set(.6, 8, 0); POLE.add(p, cr, tr); const man = new THREE.Group(); const body = M(new THREE.CapsuleGeometry(.3, .7, 6, 10), lp(0x3a6b9a)); body.position.y = .7; const head = sph(.28, lp(0xe9b48f)); head.position.y = 1.45; const hat = M(new THREE.SphereGeometry(.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), lp(0xffd21f)); hat.position.y = 1.55; man.add(body, head, hat); man.position.set(-.5, 6.6, .3); POLE.add(man); POLE.userData.man = man; } POLE.position.set(14, 0, -6);
const WIRE = add(cyl(.03, .03, 16, lp(0x1d2029), 6)); WIRE.rotation.z = Math.PI / 2 - .15; WIRE.position.set(6, 8.4, -5);
// planta eléctrica
const GEN = add(new THREE.Group()); { const f = new THREE.Group(); const fm = lp(0x1d2029); for (const [w, h, d, x, y, z] of [[2.2, .1, .1, 0, 0, .6], [2.2, .1, .1, 0, 0, -.6], [2.2, .1, .1, 0, 1.4, .6], [2.2, .1, .1, 0, 1.4, -.6]]) { const b = box(w, h, d, fm); b.position.set(x, y + .2, z); f.add(b); } const body = rbox(1.9, 1.1, 1.1, .1, lp(0xff7a1a, { emissive: 0xff2200, emissiveIntensity: 0 })); body.position.y = .8; const tank = rbox(1.3, .35, .9, .1, lp(0xd8302a)); tank.position.y = 1.5; const ex = cyl(.08, .08, .5, lp(0x5a5f69), 8); ex.rotation.z = Math.PI / 2; ex.position.set(1.1, .7, .3); const out = box(.3, .3, .05, lp(0xf4f4f4)); out.position.set(-.5, .8, .58); f.add(body, tank, ex, out); for (const z of [-.6, .6]) { const wh = cyl(.25, .25, .15, lp(0x111111), 12); wh.rotation.x = Math.PI / 2; wh.position.set(.8, .25, z); f.add(wh); } GEN.add(f); GEN.userData.body = body; }
const CABLE = add(new THREE.Group());
const CAN = add(new THREE.Group()); { const b = rbox(.7, .9, .4, .08, lp(0xd8302a)); b.position.y = .45; const sp = cyl(.05, .07, .6, lp(0xffd21f), 8); sp.rotation.z = -.9; sp.position.set(.45, .95, 0); CAN.add(b, sp); }
const SHED = add(new THREE.Group()); { const b = box(2.4, 2.4, 2, lp(0x9a6b42)); b.position.y = 1.2; const r = box(2.8, .15, 2.4, lp(0x6b4a2a)); r.position.y = 2.5; SHED.add(b, r); } SHED.position.set(12, 0, 4);
const APPS = [['nevera', 0xeef2f6, [1, 2.2, .9]], ['aire', 0xf4f4f4, [1.4, .7, .6]], ['plancha', 0x3a7bd5, [.8, .4, .5]], ['bomba', 0x2a6bd5, [.8, .7, .7]]].map(([n, c, s], i) => { const g0 = add(new THREE.Group()); const b = rbox(s[0], s[1], s[2], .08, lp(c)); b.position.y = s[1] / 2; g0.add(b); g0.position.set(4.4 + i * 1.5, 0, 3.6); return g0; });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// partículas
const CO = [0, 1, 2, 3, 4].map(() => { const p = puff(.6); p.children.forEach(c => c.material = lp(0x7a7f88, { transparent: true, opacity: .55 })); add(p); return p; }), BACK = parts(40, new THREE.MeshBasicMaterial({ color: 0xff3a3a }), .1), SPK = parts(24, new THREE.MeshBasicMaterial({ color: 0xfff27a }), .07), POUR = parts(20, new THREE.MeshBasicMaterial({ color: 0xffd84a }), .06), FLAME = parts(24, new THREE.MeshBasicMaterial({ color: 0xff6a1a }), .12), SMOKE = [0, 1, 2].map(() => { const p = puff(.5); p.children.forEach(c => c.material = lp(0x3a3d45, { transparent: true, opacity: .6 })); add(p); return p; });
const BACKP = [V(1, 1.2, -2), V(1, 6, -2), V(1, 8.4, -4), V(13.4, 8.4, -6), V(13.5, 7.6, -5.7)];
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
// ---------- tomas ----------
SHOTS = [
  [0, KW.pero1 - .3, [8, 6, 16], [6.5, 5.5, 14], [2, 2.6, -3], [2.4, 2.4, -3]],
  [KW.pero1 - .3, KW.afuera - .3, [6, 6, 11], [4, 5.5, 10], [0, 2.8, -3], [-2, 2.8, -3]],
  [KW.afuera - .3, KW.pero2 - .3, [4, 6, 20], [6, 5, 17], [6, 1.5, 3], [8, 1, 6]],
  [KW.pero2 - .3, KW.retro - .3, [2, 5, 12], [3, 4.4, 10.5], [5, 1.2, 2], [4, 1.1, 1]],
  [KW.retro - .3, KW.electricista - .3, [10, 8, 18], [12, 9, 16], [6, 4, -3], [12, 6, -5]],
  [KW.electricista - .3, KW.pero3 - .3, [6, 4, 6], [5, 3.8, 5], [1.2, 2, -1.5], [1.2, 2.2, -1.2]],
  [KW.pero3 - .3, KW.pero4 - .3, [5, 4.6, 17], [6, 4.4, 16], [7, 1.2, 5.5], [7.6, 1.2, 5.5]],
  [KW.pero4 - .3, KW.felic - .3, [5, 4.5, 14], [5.6, 4, 12.5], [8.2, 1.4, 6], [8.6, 1.2, 6]],
  [KW.felic - .3, END, [11, 5, 19], [12, 6, 22], [9, 2.4, 6], [9, 2.4, 6]]
];
SHAKE = [[KW.ahoga - .1, KW.ahoga + .6, .03]];
function animWorld(t) {
  sunAt(0, 0, -2, 22);
  // dónde está la planta: marquesina (peligro) → afuera lejos
  const out = t > KW.afuera - .2; const k = eio(P(t, KW.afuera - .2, 1.2)); GEN.position.set(3 + k * 5, 0, -3.5 + k * 9.5); GEN.rotation.y = -Math.PI / 2 * k;
  const running = !inn(t, KW.gasolina, KW.enfrie + 1.5); GEN.position.x += running ? Math.sin(t * 50) * .01 : 0;
  WIN.material.emissiveIntensity = t > KW.apagon ? .8 : 0;
  // monóxido entrando a la casa
  CO.forEach((c, i) => { const on = inn(t, KW.pero1 - .5, KW.afuera + .5) || (out && t < KW.pero2 && i < 2); const ph = (t * .2 + i / 5) % 1; const p = out ? GEN.localToWorld(V(1.3 + ph * 2, .8 + ph * 2, .3)) : V(3.6 - ph * 6, 1.2 + ph * 2.4, -3.4 + Math.sin(i) * .6); c.visible = on; c.position.copy(p); c.scale.setScalar(.5 + ph * .8); });
  // cable a la pared (retroalimentación) y corriente que vuelve al poste
  const backfeed = inn(t, KW.enchufe - .4, KW.transferencia + .5); CABLE.visible = backfeed; if (CABLE.children.length === 0) { const pts = [V(8.5, .8, 6.6), V(4, .1, 2), V(1.1, 1.2, -2)]; for (let i = 0; i < 2; i++) { const p = pts[i], q = pts[i + 1], d = q.clone().sub(p), L = d.length(); const c = cyl(.05, .05, L, lp(0x1d2029), 6); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); CABLE.add(c); } }
  for (let i = 0; i < 40; i++) { const ph = (t * .45 + i / 40) % 1; const p = along(BACKP, ph); setP(BACK, i, p.x, p.y, p.z, inn(t, KW.retro - .3, KW.transferencia), 1); } BACK.instanceMatrix.needsUpdate = true;
  const zapOn = inn(t, KW.poste - .4, KW.electricista); for (let i = 0; i < 24; i++) { const ph = (t * 3 + i * .137) % 1, a = i * 2.4; setP(SPK, i, 13.5 + Math.cos(a) * ph, 7.8 + Math.sin(a) * ph, -5.6, zapOn, 1 - ph); } SPK.instanceMatrix.needsUpdate = true; POLE.userData.man.rotation.z = zapOn ? Math.sin(t * 30) * .3 : 0;
  TSW.visible = t > KW.transferencia - .3; TSW.material.emissive = new THREE.Color(0x35d39a); TSW.material.emissiveIntensity = TSW.visible ? .3 : 0;
  // sobrecarga
  APPS.forEach((a, i) => { a.visible = inn(t, KW.nevera - .3 + i * .35, KW.pero4); const unplug = t > KW.aguanta - .3 && i > 1; a.scale.setScalar(unplug ? .001 : 1); });
  const over = inn(t, KW.ahoga - .4, KW.vatios); GEN.userData.body.material.emissiveIntensity = over ? .3 + .2 * Math.sin(t * 9) : inn(t, KW.caliente - .4, KW.enfrie) ? .45 : 0;
  SMOKE.forEach((s, i) => { s.visible = over; const ph = (t * .4 + i / 3) % 1; s.position.copy(GEN.localToWorld(V(0, 1.8 + ph * 2, 0))); s.scale.setScalar(.4 + ph); });
  // gasolina con el motor caliente
  CAN.visible = inn(t, KW.gasolina - .3, KW.guardas + 1.5); const store = t > KW.guardas - .2; CAN.position.copy(store ? V(12.6, 0, 5.4) : GEN.localToWorld(V(-.3, 2.2, 0))); CAN.rotation.z = store ? 0 : 1.2;
  for (let i = 0; i < 20; i++) { const ph = (t * 1.5 + i / 20) % 1; const p = GEN.localToWorld(V(-.3 + ph * .1, 2 - ph * .3, 0)); setP(POUR, i, p.x, p.y, p.z, inn(t, KW.gasolina, KW.caliente + .8), 1); setP(FLAME, i, p.x + Math.sin(i) * .3, 1.7 + ((t * 2 + i / 20) % 1) * 1, p.z + Math.cos(i) * .3, inn(t, KW.caliente - .1, KW.enfrie - .5), 1); } POUR.instanceMatrix.needsUpdate = true; FLAME.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t < KW.afuera ? 6.5 : 10.8, 0, t < KW.afuera ? 1 : 7.6); RAI.rotation.y = t < KW.afuera ? -.4 : -.8;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.apagon - .5, KW.pero1 - .3, ['¿YA TIENES', 'LUZ?'], 540, 1100, 104);
  label(t, KW.monoxido - .3, KW.afuera - .3, ['MONÓXIDO', 'DE CARBONO'], 540, 1100, 92); label(t, KW.huele - .3, KW.afuera - .3, ['NO HUELE', 'NO SE VE'], 540, 1260, 70);
  chip(t, KW.metros - .4, KW.pero2 - .3, '6 METROS O MÁS', 'lejos de puertas y ventanas', 540, 700);
  label(t, KW.retro - .3, KW.poste - .3, ['RETRO-', 'ALIMENTACIÓN'], 540, 1100, 88); label(t, KW.poste - .3, KW.electricista - .3, ['¡PELIGRO PARA', 'EL TÉCNICO!'], 540, 1100, 84);
  label(t, KW.transferencia - .3, KW.pero3 - .3, ['INTERRUPTOR DE', 'TRANSFERENCIA'], 540, 1100, 80);
  label(t, KW.ahoga - .3, KW.vatios - .3, ['SE AHOGA'], 540, 1080, 108); label(t, KW.vatios - .3, KW.pero4 - .3, ['SUMA', 'LOS VATIOS'], 540, 1100, 100);
  label(t, KW.caliente - .3, KW.enfrie - .3, ['¡MOTOR', 'CALIENTE!'], 540, 1100, 100); label(t, KW.enfrie - .3, KW.felic - .3, ['APAGA', 'Y ESPERA'], 540, 1100, 100);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿En tu casa se va mucho la luz?', ['Todos los días', 'A veces'], 1320);
}
