// ================= RAI TÉCNICO · BATERÍA DEL CARRO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · si no sabes hacerlo, que lo haga un mecánico';
const KEYS = ['batería', 'descargada', 'luces', 'baúl', 'bornes', 'sulfato', 'corriente', 'alternador', 'mecánico', 'años', 'cambiarla', 'apagado'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero una mañana'), clic: Q('y solo suena'), desc: Q('La batería está'), e1: Q('Entonces revisas'), luces: Q('las luces'), dentro: Q('la luz de'), baul: Q('o el baúl'), unas: Q('Unas luces'), p2: Q('Pero la cargas'), bornes: Q('Miras los bornes'), sulf: Q('Eso es sulfato'), e2: Q('Entonces con el carro'), mec: Q('Si no sabes'), p3: Q('Pero sigue fallando'), e3: Q('Entonces que te'), p4: Q('Pero todo está'), e4: Q('Entonces ya está'), camb: Q('Toca cambiarla'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DAYBG = scene.background, NIGHT = new THREE.Color(0x101a33);
// ---------- carro ----------
const CAR = add(new THREE.Group());
const RED = lp(0xd5402b, { roughness: .35, metalness: .2 });
{ const b = rbox(5.2, 1.1, 2.4, .2, RED); b.position.y = 1; CAR.add(b);
  const cab = rbox(2.8, 1, 2.2, .25, lp(0xbfe6ff, { transparent: true, opacity: .55, roughness: .1 })); cab.position.set(-.5, 2, 0); CAR.add(cab);
  const roof = rbox(2.6, .12, 2.2, .05, RED); roof.position.set(-.5, 2.52, 0); CAR.add(roof);
  [[1.7, 1.25], [1.7, -1.25], [-1.7, 1.25], [-1.7, -1.25]].forEach(([x, z]) => { const w = cyl(.55, .55, .4, lp(0x1d1f25), 20); w.rotation.x = Math.PI / 2; w.position.set(x, .55, z); const r = cyl(.28, .28, .42, lp(0x9aa3b0, { metalness: .6 }), 14); r.rotation.x = Math.PI / 2; r.position.set(x, .55, z); CAR.add(w, r); });
  // hueco del motor (corte)
  const bay = box(1.6, .1, 2.1, lp(0x2a2d35)); bay.position.set(1.75, 1.05, 0); CAR.add(bay); }
const HOOD = new THREE.Group(); { const h = box(1.7, .08, 2.3, RED); h.position.x = .85; HOOD.add(h); } HOOD.position.set(.9, 1.58, 0); HOOD.rotation.z = 1.15; CAR.add(HOOD);
const TRUNK = new THREE.Group(); { const tr = box(1.2, .08, 2.3, RED); tr.position.x = -.6; TRUNK.add(tr); } TRUNK.position.set(-1.9, 1.58, 0); CAR.add(TRUNK);
const HL = [-.7, .7].map(z => { const h = sph(.18, lp(0xfff4c2, { emissive: 0xfff4c2, emissiveIntensity: 0 }), 12); h.position.set(2.62, 1.15, z); CAR.add(h); return h; });
const BEAMS = [-.7, .7].map(z => { const c = M(new THREE.ConeGeometry(.9, 4.5, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff4c2, transparent: true, opacity: .22, side: THREE.DoubleSide, depthWrite: false }), false); c.rotation.z = Math.PI / 2; c.position.set(4.9, 1.1, z); CAR.add(c); return c; });
const DOME = sph(.12, lp(0xfff4c2, { emissive: 0xfff4c2, emissiveIntensity: 0 }), 10); DOME.position.set(-.5, 2.38, 0); CAR.add(DOME);
const DOMEG = sph(.6, new THREE.MeshBasicMaterial({ color: 0xfff4c2, transparent: true, opacity: .25, depthWrite: false }), 14); DOMEG.position.copy(DOME.position); CAR.add(DOMEG);
// batería
const BAT = new THREE.Group(); { const b = rbox(.8, .6, .55, .04, lp(0x1d1f25)); b.position.y = .3; BAT.add(b); const lab = box(.5, .2, .01, lp(0xffd23a)); lab.position.set(0, .35, .29); BAT.add(lab);
  [[-.25, 0xd5402b], [.25, 0x2a2d35]].forEach(([x, c]) => { const t = cyl(.07, .07, .14, lp(c), 10); t.position.set(x, .68, 0); BAT.add(t); const cl = cyl(.1, .1, .08, lp(0xc8ccd2, { metalness: .7 }), 10); cl.position.set(x, .7, 0); BAT.add(cl); }); }
BAT.position.set(1.6, 1.1, .5); CAR.add(BAT);
const NEWBAT = BAT.clone(); NEWBAT.children[1] = NEWBAT.children[1]; CAR.add(NEWBAT);
const CRUST = []; for (let i = 0; i < 14; i++) { const c = sph(.05 + (i % 3) * .02, lp(i % 2 ? 0xf4f1e6 : 0x7ad6a8, { roughness: 1 }), 6); c.position.set((i < 7 ? -.25 : .25) + Math.sin(i * 3) * .1, .74 + (i % 3) * .03, Math.cos(i * 2) * .1); BAT.add(c); CRUST.push(c); }
// alternador con correa
const ALT = new THREE.Group(); { const a = cyl(.3, .3, .45, lp(0x9aa3b0, { metalness: .6 }), 18); a.rotation.x = Math.PI / 2; ALT.add(a); const p = cyl(.16, .16, .1, lp(0x2a2d35), 14); p.rotation.x = Math.PI / 2; p.position.z = .28; ALT.add(p); ALT.userData.p = p; } ALT.position.set(1.9, 1.85, -.55); CAR.add(ALT);
const BELT = M(new THREE.TorusGeometry(.42, .03, 6, 30), lp(0x1d1f25)); BELT.position.set(1.75, 1.7, -.27); CAR.add(BELT);
const AMP = parts(14, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05);
// medidor de carga
const G = canvasTex(256, 96); const GM = M(new THREE.PlaneGeometry(.8, .3), new THREE.MeshBasicMaterial({ map: G.tx, toneMapped: false, transparent: true }), false); add(GM);
function drawG(v) { const x = G.x; x.clearRect(0, 0, 256, 96); x.fillStyle = 'rgba(13,23,48,.9)'; x.beginPath(); x.roundRect(0, 0, 256, 96, 18); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.strokeRect(20, 22, 190, 52); x.fillRect(212, 38, 12, 20); x.fillStyle = v > .5 ? '#35d39a' : v > .2 ? '#ffb020' : '#ff4d61'; x.fillRect(26, 28, 178 * Math.max(.02, v), 40); G.tx.needsUpdate = true; }
const CAL = canvasTex(160, 160); const CALM = M(new THREE.PlaneGeometry(.6, .6), new THREE.MeshBasicMaterial({ map: CAL.tx, toneMapped: false }), false); add(CALM);
{ const x = CAL.x; x.fillStyle = '#fff'; x.fillRect(0, 0, 160, 160); x.fillStyle = '#ff4d61'; x.fillRect(0, 0, 160, 42); x.fillStyle = '#fff'; x.font = '900 26px M'; x.textAlign = 'center'; x.fillText('AÑOS', 80, 31); x.fillStyle = '#111'; x.font = '900 76px M'; x.fillText('4+', 80, 128); CAL.tx.needsUpdate = true; }
// herramientas
const BRUSH = add(new THREE.Group()); { const h = box(.08, .06, .7, lp(0x8a5a2c)); const b = box(.12, .12, .25, lp(0xc8ccd2)); b.position.set(0, -.08, .3); BRUSH.add(h, b); }
const WR = add(new THREE.Group()); { const h = box(.7, .08, .1, lp(0xc8ccd2, { metalness: .7 })); h.position.x = .35; const r = M(new THREE.TorusGeometry(.1, .04, 6, 12), lp(0xc8ccd2, { metalness: .7 })); r.rotation.x = Math.PI / 2; WR.add(h, r); }
const RINGS = [0, 1, 2].map(() => { const r = add(M(new THREE.TorusGeometry(.6, .06, 8, 28), new THREE.MeshBasicMaterial({ color: 0xff4d61 }), false)); return r; });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const WIDE = [[8.4, 4.8, 9.6], [7.4, 4.4, 8.6], [0, 1.3, 0], [0, 1.3, 0]], ENG = [[4, 3.6, 2.8], [3.6, 3.4, 2.4], [1.6, 1.4, .1], [1.6, 1.4, .1]], TERM = [[2.6, 3, 2.2], [2.4, 2.8, 1.9], [1.6, 1.7, .5], [1.6, 1.7, .5]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.e1 - .3, ...ENG],
  [K.e1 - .3, K.unas - .3, [9.6, 5.4, 9.4], [8.4, 5, 10.4], [0, 1.2, 0], [0, 1.2, 0]],
  [K.unas - .3, K.p2 - .3, [8.6, 2.4, 1.4], [8, 2.2, 2.2], [1.8, 1.2, 0], [1.8, 1.2, 0]],
  [K.p2 - .3, K.bornes - .3, ...ENG],
  [K.bornes - .3, K.p3 - .3, ...TERM],
  [K.p3 - .3, K.e3 - .3, [8.6, 2.4, 1.4], [8, 2.2, 2.2], [1.8, 1.2, 0], [1.8, 1.2, 0]],
  [K.e3 - .3, K.p4 - .3, [3.8, 3.7, 1.4], [3.4, 3.5, 1], [1.9, 1.5, -.4], [1.9, 1.5, -.4]],
  [K.p4 - .3, K.felic - .3, ...ENG],
  [K.felic - .3, END, [7.4, 4.4, 8.6], [8.4, 5, 10.4], [0, 1.3, 0], [0, 1.3, 0]]
];
function animWorld(t) {
  const night = inn(t, K.unas - .3, K.p2 - .3); scene.background = night ? NIGHT : DAYBG; hemi.intensity = night ? .4 : 1.1; sunL.intensity = night ? .3 : 2.6; sunAt(0, 0, 0, 12);
  // luces
  const lightsOn = inn(t, K.luces, K.p2 - .3) || inn(t, 0, K.p1 - .3) || (t > K.felic - .3); const dim = inn(t, K.p3, K.e3 + 1) ? .25 + Math.abs(Math.sin(t * 5)) * .3 : 1;
  const nightFade = night ? 1 - P(t, K.unas + .6, 2.2) * .95 : 1;
  HL.forEach(h => h.material.emissiveIntensity = (lightsOn || inn(t, K.p3 - .3, K.e3 + 1)) ? 1.5 * dim * nightFade : 0); BEAMS.forEach(b => { b.visible = lightsOn || inn(t, K.p3 - .3, K.e3 + 1); b.material.opacity = .22 * dim * nightFade; });
  const domeOn = inn(t, K.dentro, K.p2 - .3); DOME.material.emissiveIntensity = domeOn ? 2 : 0; DOMEG.visible = domeOn;
  TRUNK.rotation.z = inn(t, K.baul, K.p2 - .3) ? -.9 * eout(P(t, K.baul, .6)) : 0;
  RINGS.forEach((r, i) => { const on = [inn(t, K.luces, K.unas), inn(t, K.dentro, K.unas), inn(t, K.baul, K.unas)][i]; r.visible = on; r.position.copy([V(2.7, 1.15, 0), V(-.5, 2.4, 0), V(-2.6, 1.8, 0)][i]); r.rotation.y = i === 0 ? Math.PI / 2 : 0; r.rotation.x = i === 0 ? 0 : Math.PI / 2; r.scale.setScalar(i === 0 ? 1.8 : 1.2); });
  // medidor
  let v = 1; if (t > K.p1 - .3) v = .08; if (inn(t, K.unas, K.p2)) v = 1 - P(t, K.unas + .4, 2.6) * .95; if (inn(t, K.p2, K.p2 + 2)) v = Math.min(1, P(t, K.p2, 1)); if (inn(t, K.p2 + 2, K.e2 + 2)) v = lerp(1, .15, P(t, K.p2 + 2, 1.4)); if (t > K.e2 + 2) v = .7; if (inn(t, K.p3, K.e3 + 1)) v = .35; if (t > K.e3 + 1) v = .85; if (inn(t, K.p4, K.e4 + 1.6)) v = .4; if (t > K.camb) v = 1;
  drawG(v); GM.visible = t > K.p1 - .3 && t < K.felic - .3 && !inn(t, K.e1 - .3, K.unas - .3); GM.position.set(1.3, 2.25, -.1); GM.lookAt(cam.position);
  // sulfato y limpieza
  const clean = P(t, K.e2 + .5, 1.8); CRUST.forEach((c, i) => { c.visible = t > K.p2 + 1.5 && (i / 14 >= clean); });
  BRUSH.visible = inn(t, K.e2 + .3, K.e2 + 2.5); BRUSH.position.set(1.6 + (Math.floor(t * 2) % 2 ? .25 : -.25) + Math.sin(t * 14) * .08, 2, .5 + .2); BRUSH.rotation.set(-.6, 0, 0);
  WR.visible = inn(t, K.e2 + 2.5, K.p3 - .3); WR.position.set(1.85, 1.85, .5); WR.rotation.y = Math.sin(t * 6) * .6;
  // alternador
  ALT.userData.p.rotation.y = t * 12; BELT.rotation.z = t * 6; ALT.children[0].material.emissive.set(inn(t, K.e3, K.p4) ? 0x553300 : 0x000000);
  for (let i = 0; i < 14; i++) { const ph = (t * 1.2 + i / 14) % 1; const a = V(1.9, 1.85, -.55), b = V(1.6, 1.8, .5); const p = a.clone().lerp(b, ph); p.y += Math.sin(ph * Math.PI) * .4; setP(AMP, i, p.x, p.y, p.z, inn(t, K.e3 + .6, K.p4), 1); } AMP.instanceMatrix.needsUpdate = true;
  // batería vieja -> nueva
  const out = P(t, K.camb - .2, 1), inn2 = P(t, K.camb + .8, 1); BAT.position.set(1.6, 1.1 + out * 3, .5 + out * 1.5); BAT.visible = out < 1; NEWBAT.visible = t > K.camb + .8; NEWBAT.position.set(1.6, 1.1 + (1 - inn2) * 3, .5);
  CALM.visible = inn(t, K.p4 + 1, K.camb); CALM.position.set(1.2, 2.3, -.2); CALM.lookAt(cam.position);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.clic, K.clic + 1.5) || inn(t, K.bornes, K.bornes + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3; RAI.position.set(wide ? 4 : 3.4, 0, wide ? 1.2 : -2.8); RAI.rotation.y = wide ? .5 : -.2;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 1290;
  label(t, .3, K.p1 - .3, ['GIRAS LA LLAVE', '= ARRANCA'], 540, 1060, 92);
  label(t, K.clic, K.desc - .2, ['CLIC,', 'CLIC...'], 540, Y, 110); label(t, K.desc, K.e1 - .3, ['BATERÍA', 'DESCARGADA'], 540, Y, 100);
  label(t, K.e1, K.unas - .3, ['¿QUÉ SE QUEDÓ', 'PRENDIDO?'], 540, 420, 92); label(t, K.unas, K.p2 - .3, ['LUCES PRENDIDAS', '= SIN BATERÍA'], 540, 420, 86);
  label(t, K.bornes, K.sulf - .2, ['POLVO BLANCO', 'O VERDE'], 540, Y, 96); label(t, K.sulf, K.e2 - .3, ['ES SULFATO', ''], 540, Y, 104);
  label(t, K.e2, K.mec - .2, ['CARRO APAGADO:', 'LIMPIA Y APRIETA'], 540, Y, 86); label(t, K.mec, K.p3 - .3, ['SI NO SABES:', 'MECÁNICO'], 540, Y, 100);
  label(t, K.p3, K.e3 - .3, ['LUCES BAJAN', 'CON EL CARRO PRENDIDO'], 540, 420, 76); label(t, K.e3, K.p4 - .3, ['REVISA EL', 'ALTERNADOR'], 540, 420, 100);
  label(t, K.p4, K.e4 - .3, ['¿MÁS DE', '4 AÑOS?'], 540, Y, 104); label(t, K.e4, K.felic - .3, ['TOCA', 'CAMBIARLA'], 540, Y, 104);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Alguna vez te dejó tirado la batería?', ['Sí', 'No'], 1320);
}
