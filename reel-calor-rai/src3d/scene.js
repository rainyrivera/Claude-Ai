// ================= RAI TÉCNICO · CASA CALIENTE SIN AIRE (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · temperaturas de ejemplo';
const KEYS = ['horno', 'sol', 'techo', 'blanco', 'reflectiva', 'ventanas', 'cortinas', 'persianas', 'ventilación', 'cruzada', 'mañana', 'noche', 'abanico', 'fresco'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero a las'), sol: Q('El sol calienta'), noche: Q('y de noche'), e1: Q('Entonces pintas'), reb: Q('El blanco rebota'), p2: Q('Pero el sol de'), e2: Q('Entonces cierras'), p3: Q('Pero ahora el'), e3: Q('Entonces haces'), p4: Q('Pero lo haces'), e4: Q('Entonces abres'), aban: Q('Y el abanico'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const TOP = 4.4, DAYBG = scene.background, NIGHT = new THREE.Color(0x14203f);
// ---------- casa en corte ----------
{ const fl = box(10, .2, 8, lp(0xd9b48a)); fl.position.y = .1; add(fl);
  const tx = tileTex('#f3dfc4', '#ffffff'); tx.repeat.set(2.5, 1); const bw = M(new THREE.BoxGeometry(10, 4, .3), new THREE.MeshStandardMaterial({ map: tx, roughness: .8 })); bw.position.set(0, 2, -4); add(bw);
  // paredes laterales con hueco de ventana
  [-5, 5].forEach(x => { const a = box(.3, 4, 2.6, lp(0xf3dfc4)); a.position.set(x, 2, -2.7); const b = box(.3, 4, 2.6, lp(0xf3dfc4)); b.position.set(x, 2, 2.7); const c = box(.3, 1.2, 2.8, lp(0xf3dfc4)); c.position.set(x, .6, 0); const d = box(.3, .8, 2.8, lp(0xf3dfc4)); d.position.set(x, 3.6, 0); add(a); add(b); add(c); add(d); });
  const bed = new THREE.Group(); const bb = rbox(3.2, .7, 2.2, .12, lp(0xffffff)); bb.position.y = .5; const bl = rbox(3.2, .2, 2.2, .1, lp(0x6cc4ff)); bl.position.y = .95; const hb = rbox(.3, 1.4, 2.2, .1, lp(0x8a5a2c)); hb.position.set(-1.7, .9, 0); bed.add(bb, bl, hb); bed.position.set(-1.6, 0, -2.4); add(bed); }
const SLAB = add(box(10.6, .4, 8.6, lp(0xb9bcc2, { emissive: 0xff3a00, emissiveIntensity: 0 }))); SLAB.position.y = TOP - .2;
const COAT = add(box(10.6, .05, 8.6, lp(0xffffff, { roughness: .4 }))); COAT.position.y = TOP + .03;
const ROLL = add(new THREE.Group()); { const r = cyl(.22, .22, 1.3, lp(0xffffff, { roughness: 1 }), 14); r.rotation.x = Math.PI / 2; const hd = cyl(.06, .06, 2.2, lp(0xff7a1a), 8); hd.rotation.z = -1; hd.position.set(.9, .7, 0); ROLL.add(r, hd); }
// ventanas (hojas que abren)
const WINS = [-5, 5].map(x => { const gr = add(new THREE.Group()); gr.position.set(x, 2.2, 0); const f = new THREE.Group(); [[0, 1.1, .2, 2.8], [0, -1.1, .2, 2.8]].forEach(([y, , h, w]) => { const b = box(.34, h, w, lp(0xffffff)); b.position.y = y; f.add(b); }); gr.add(f);
  const hinges = [-1, 1].map(sg => { const h = new THREE.Group(); h.position.set(0, 0, sg * 1.35); const p = box(.06, 2, 1.32, lp(0xbfe6ff, { transparent: true, opacity: .5 })); p.position.z = -sg * .66; h.add(p); gr.add(h); h.userData.sg = sg; return h; });
  return { gr, hinges }; });
// cortinas (lado derecho = donde pega el sol de la tarde)
const CURT = [-1, 1].map(sg => { const c = add(box(.12, 2.6, 1.5, lp(0xe0533d))); c.position.set(4.7, 2.2, sg * 2.2); c.userData.sg = sg; return c; });
// abanico de techo
const FAN = add(new THREE.Group()); { const rod = cyl(.05, .05, .5, lp(0x2a2d35), 8); rod.position.y = .25; const hub = cyl(.25, .25, .2, lp(0xffffff), 14); FAN.add(rod, hub); FAN.userData.bl = new THREE.Group(); for (let i = 0; i < 4; i++) { const b = box(1.4, .04, .3, lp(0x8a5a2c)); b.position.x = .8; const p = new THREE.Group(); p.rotation.y = i * Math.PI / 2; p.add(b); FAN.userData.bl.add(p); } FAN.add(FAN.userData.bl); }
FAN.position.set(.8, TOP - .9, -.4);
// termómetro en la pared
const TH = canvasTex(256, 128); const THM = M(new THREE.PlaneGeometry(1.8, .9), new THREE.MeshBasicMaterial({ map: TH.tx, toneMapped: false }), false); THM.position.set(2.4, 2.8, -3.83); add(THM);
function drawTh(v) { const x = TH.x; x.fillStyle = '#0d1730'; x.fillRect(0, 0, 256, 128); x.font = '900 72px M'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = v >= 32 ? '#ff4d61' : v >= 29 ? '#ffb020' : '#35d39a'; x.fillText(v + '°', 128, 66); TH.tx.needsUpdate = true; }
// sol y luna
const SUN = add(sph(1.6, new THREE.MeshBasicMaterial({ color: 0xffd23a }))); const MOON = add(sph(1, new THREE.MeshBasicMaterial({ color: 0xf4f1d6 })));
// partículas
const HEAT = parts(40, new THREE.MeshBasicMaterial({ color: 0xff5a1f }), .09);
const RAY = parts(24, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.06, .7, .06));
const BEAM = parts(30, new THREE.MeshBasicMaterial({ color: 0xffc23a }), .08);
const AIR = parts(40, new THREE.MeshBasicMaterial({ color: 0x3a8fe0 }), .17);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const EXT = [[13, 10, 18], [11.5, 9, 16], [0, 2.6, 0], [0, 2.6, 0]], IN = [[2.4, 2.6, 8.6], [1.6, 2.4, 7], [1, 2.2, -1.6], [1.2, 2.2, -1.6]], ROOF = [[7, 12, 9.6], [6, 11.4, 8], [0, TOP, -.4], [0, TOP, -.4]];
SHOTS = [
  [0, K.p1 - .3, ...EXT],
  [K.p1 - .3, K.sol - .3, ...IN],
  [K.sol - .3, K.e1 - .3, [9, 6.4, 10], [8, 5.6, 8.6], [0, 3, -.4], [0, 3, -.4]],
  [K.e1 - .3, K.p2 - .3, ...ROOF],
  [K.p2 - .3, K.p3 - .3, [-1.6, 2.8, 6], [-1, 2.6, 4.6], [4.6, 2.2, 0], [4.6, 2.2, 0]],
  [K.p3 - .3, K.p4 - .3, [0, 5, 26], [0, 4.6, 23], [0, .2, -.6], [0, .2, -.6]],
  [K.p4 - .3, K.aban - .3, ...IN],
  [K.aban - .3, K.felic - .3, [2.4, 1.8, 5], [2, 1.6, 4], [.8, 3.4, -.6], [.8, 3, -.6]],
  [K.felic - .3, END, [11.5, 9, 16], [13, 10.4, 19], [0, 2.6, 0], [0, 2.6, 0]]
];
function animWorld(t) {
  // día / noche
  const night = inn(t, K.noche, K.e1 - .3) || inn(t, K.e4 + 1.2, K.aban - .3);
  scene.background = night ? NIGHT : DAYBG; hemi.intensity = night ? .45 : 1.15; sunL.intensity = night ? .4 : 2.7; sunAt(0, 0, 0, 16);
  SUN.visible = !night; SUN.position.set(t > K.p2 - .3 && t < K.e3 ? 16 : 6, t > K.p2 - .3 && t < K.e3 ? 7 : 20, -4); MOON.visible = night; MOON.position.set(-8, 16, -10);
  // losa caliente
  const hot = (inn(t, K.p1, K.e1 + 1) ? Math.min(1, P(t, K.p1, 1.5)) : 0) * (night ? .55 : 1); SLAB.material.emissiveIntensity = hot * .45;
  for (let i = 0; i < 40; i++) { const ph = (t * .45 + i / 40) % 1; setP(HEAT, i, -4 + (i % 10) * .9, TOP - .3 - ph * 3.4, -3 + Math.floor(i / 10) * 1.8, hot > .1, 1); } HEAT.instanceMatrix.needsUpdate = true;
  // pintar de blanco
  const ct = P(t, K.e1 + .2, 2.6); COAT.visible = ct > 0; COAT.scale.x = Math.max(.01, ct); COAT.position.x = -5.3 + 5.3 * ct;
  ROLL.visible = inn(t, K.e1, K.e1 + 3); ROLL.position.set(-5.3 + 10.6 * ct, TOP + .3, Math.sin(t * 4) * 3);
  // rayos que rebotan
  for (let i = 0; i < 24; i++) { const ph = (t * .8 + i / 24) % 1; const x = -4 + (i % 8) * 1.1, z = -2.5 + Math.floor(i / 8) * 2.5; const down = ph < .5; const y = down ? TOP + 6 - ph * 12 : TOP + (ph - .5) * 12; setP(RAY, i, x + (down ? 0 : (ph - .5) * 4), Math.max(TOP + .1, y), z, inn(t, K.reb - .3, K.p2 - .3), 1); } RAY.instanceMatrix.needsUpdate = true;
  // sol de la tarde por la ventana derecha
  const shut = P(t, K.e2 + .2, 1); CURT.forEach(c => { c.position.z = c.userData.sg * lerp(2.2, .7, shut); });
  for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; const blocked = shut > .6; const x = 7 - ph * (blocked ? 2.2 : 9); setP(BEAM, i, x, 2.9 - ph * 2 + (i % 3) * .2, -1 + (i % 5) * .5, inn(t, K.p2 - .3, K.p3 - .3) && x > (blocked ? 4.9 : -3), 1); } BEAM.instanceMatrix.needsUpdate = true;
  // ventanas: cerradas hasta la ventilación cruzada
  const op = t > K.e3 ? eout(P(t, K.e3, .8)) : 0; WINS.forEach(w => w.hinges.forEach(h => h.rotation.y = h.userData.sg * op * 1.3 * (w.gr.position.x > 0 ? -1 : 1)));
  // aire: azul de un lado al otro; al mediodía naranja
  const midday = inn(t, K.p4 - .3, K.e4 + 1.2);
  for (let i = 0; i < 40; i++) { const ph = (t * .5 + i / 40) % 1; let x = -7 + ph * 14, y = 1.4 + (i % 4) * .4, z = -1 + (i % 5) * .5; const fan = t > K.aban - .3; if (fan) { x = .8 + Math.cos(i) * (1 + ph * 1.5); z = -.4 + Math.sin(i) * (1 + ph * 1.5); y = TOP - 1 - ph * 3.2; }
    setP(AIR, i, x, y, z, t > K.e3 && !midday, 1); if (midday) setP(HEAT, i, -7 + ph * 9, 1.4 + (i % 4) * .4, -1 + (i % 5) * .5, true, 1); } AIR.instanceMatrix.needsUpdate = true; HEAT.instanceMatrix.needsUpdate = true;
  // abanico
  FAN.userData.bl.rotation.y = t > K.aban - .5 ? t * 9 : t * 1.2;
  // termómetro
  drawTh(t < K.p1 ? 30 : t < K.e1 ? 35 : t < K.p2 ? 32 : t < K.e2 ? 34 : t < K.e3 ? 31 : t < K.p4 ? 29 : t < K.e4 ? 33 : 27);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.p4, K.p4 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const roof = inn(t, K.e1 - .3, K.p2 - .3) || t < K.p1 - .3 || t > K.felic - .3;
  if (roof) { RAI.position.set(-3.6, TOP, 2.6); RAI.rotation.y = .6; } else if (inn(t, K.p2 - .3, K.p3 - .3)) { RAI.position.set(-3.4, .2, -1.4); RAI.rotation.y = .9; } else { RAI.position.set(-3, .2, 1.4); RAI.rotation.y = .6; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['TECHO DE', 'CONCRETO'], 540, 1060, 104);
  label(t, K.p1, K.sol - .2, ['3 DE LA TARDE:', '¡UN HORNO!'], 540, 1060, 92); label(t, K.sol, K.noche - .2, ['EL SOL CALIENTA', 'EL TECHO'], 540, 1060, 88); label(t, K.noche, K.e1 - .3, ['DE NOCHE SIGUE', 'BOTANDO CALOR'], 540, 1060, 84);
  label(t, K.e1, K.reb - .2, ['PINTURA BLANCA', 'O REFLECTIVA'], 540, 1060, 86); label(t, K.reb, K.p2 - .3, ['REBOTA', 'EL SOL'], 540, 1060, 104);
  label(t, K.p2, K.e2 - .3, ['SOL DIRECTO POR', 'LA VENTANA'], 540, 1060, 86); label(t, K.e2, K.p3 - .3, ['CORTINAS EN LAS', 'HORAS DE SOL'], 540, 1060, 86);
  label(t, K.p3, K.e3 - .3, ['AIRE CALIENTE', 'ENCERRADO'], 540, 1060, 92); label(t, K.e3, K.p4 - .3, ['VENTILACIÓN', 'CRUZADA'], 540, 1060, 100);
  label(t, K.p4, K.e4 - .3, ['¿AL MEDIODÍA?', 'ENTRA CALOR'], 540, 1060, 96); label(t, K.e4, K.aban - .3, ['ABRE TEMPRANO', 'Y DE NOCHE'], 540, 1060, 92);
  label(t, K.aban, K.felic - .3, ['ABANICO', 'HACIA ABAJO'], 540, 1060, 100);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu casa es muy caliente?', ['Sí', 'No'], 1320);
}
