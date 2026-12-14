// ================= RAI TÉCNICO · CELULAR MOJADO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · consejos generales; revisa la guía de tu marca';
const KEYS = ['agua', 'cortocircuito', 'apagas', 'forro', 'cargar', 'puerto', 'seco', 'arroz', 'polvito', 'paño', 'golpecitos', 'aire', 'secador', 'calor', 'técnico'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero se te cae'), pren: Q('Y lo primero'), corto: Q('Con agua adentro'), e1: Q('Entonces lo apagas'), forro: Q('y le quitas'), p2: Q('Pero lo pones'), ox: Q('Con el puerto'), e2: Q('Entonces no lo cargas'), p3: Q('Pero lo metes'), arroz: Q('El arroz casi'), polv: Q('y su polvito'), e3: Q('Entonces lo secas'), golp: Q('le das golpecitos'), lugar: Q('y lo dejas'), p4: Q('Pero y si le'), e4: Q('Entonces no nada'), tec: Q('Si no prende'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 14, 10, 8, '#e9eef6', '#ffffff', 0xc9a27a);
const TT = 2; // tope de la mesa
const TABLE = add(rbox(9, .3, 3.6, .05, lp(0x8a5a2c))); TABLE.position.set(0, TT - .15, -1.6);
// recipiente con agua
const BOWL = add(cyl(1.25, 1.05, 1.3, lp(0xdff4ff, { transparent: true, opacity: .25, roughness: .1, depthWrite: false }), 28)); BOWL.position.set(-2.6, TT + .65, -1.4);
const WATER = add(cyl(1.18, 1.02, 1, lp(0x3a8fe0, { transparent: true, opacity: .45, roughness: .1, depthWrite: false }), 28)); WATER.position.set(-2.6, TT + .5, -1.4);
// arroz
const RBOWL = add(new THREE.Group()); { const b = cyl(1.1, .8, .8, lp(0x8a5a2c), 24); b.position.y = .4; const r = cyl(1.04, 1.04, .1, lp(0xf3efe2, { roughness: 1 }), 24); r.position.y = .78; RBOWL.add(b, r); for (let i = 0; i < 60; i++) { const g = box(.08, .03, .03, lp(0xfbf8ef)); const a = i * 2.39, rr = Math.sqrt(i / 60) * .95; g.position.set(Math.cos(a) * rr, .85, Math.sin(a) * rr); g.rotation.y = a; RBOWL.add(g); } } RBOWL.position.set(2.8, TT, -1.6);
// paño y lugar de secado
const CLOTH = add(box(1.4, .04, 1, lp(0x6cc4ff, { roughness: 1 }))); CLOTH.position.set(.4, TT + .02, -.6);
const WIND = parts(30, new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: .7 }), .04, new THREE.BoxGeometry(.5, .03, .03));
// teléfono
const TEL = add(new THREE.Group()); const BODY = rbox(1.5, 3, .14, .1, lp(0x1d1f25, { roughness: .35 })); TEL.add(BODY);
const SC = canvasTex(160, 320); const SCR = M(new THREE.PlaneGeometry(1.36, 2.8), new THREE.MeshBasicMaterial({ map: SC.tx, toneMapped: false }), false); SCR.position.z = .2; TEL.add(SCR);
const PORT = box(.36, .1, .1, lp(0x0a0a0a)); PORT.position.set(0, -1.63, 0); TEL.add(PORT);
const PINS = []; for (let i = 0; i < 5; i++) { const p = box(.04, .06, .02, lp(0xd8b03a, { metalness: .8, roughness: .3 })); p.position.set(-.12 + i * .06, -1.69, 0); TEL.add(p); PINS.push(p); }
const CASE = add(new THREE.Group()); { const c = rbox(1.66, 3.16, .2, .12, lp(0x3a7bd5, { roughness: .6 })); c.position.z = -.06; CASE.add(c); }
const DROPS = parts(16, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .06);
const SPARK = parts(18, new THREE.MeshBasicMaterial({ color: 0xffe24a }), .05);
const SPLASH = parts(24, new THREE.MeshBasicMaterial({ color: 0x7cc6ff }), .07);
const DUST = parts(20, new THREE.MeshBasicMaterial({ color: 0xfbf8ef }), .035);
const HOT = parts(26, new THREE.MeshBasicMaterial({ color: 0xff7a1a }), .07);
// cargador
const PLUG = add(new THREE.Group()); { const p = rbox(.3, .5, .2, .05, lp(0xffffff)); const t = box(.16, .2, .06, lp(0xc8ccd2, { metalness: .7 })); t.position.y = .32; const c = cyl(.05, .05, 2.5, lp(0xffffff), 8); c.position.y = -1.5; PLUG.add(p, t, c); }
// secador
const DRYER = add(new THREE.Group()); { const b = cyl(.32, .38, 1.3, lp(0xe0533d), 16); b.rotation.z = Math.PI / 2; const h = cyl(.14, .14, .9, lp(0xd5402b), 10); h.position.set(.25, -.55, 0); const n = cyl(.24, .3, .3, lp(0x2a2d35), 14); n.rotation.z = Math.PI / 2; n.position.x = -.78; DRYER.add(b, h, n); }
const XM = add(new THREE.Group()); [-1, 1].forEach(s => { const b = box(1.2, .2, .1, lp(0xff4d61)); b.rotation.z = s * .78; XM.add(b); });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
function drawScreen(on, txt, col) { const x = SC.x; if (!on) { x.fillStyle = '#0a0a0a'; x.fillRect(0, 0, 160, 320); } else { const g = x.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, '#6cc4ff'); g.addColorStop(1, '#a98bff'); x.fillStyle = g; x.fillRect(0, 0, 160, 320); x.fillStyle = '#fff'; x.font = '800 38px M'; x.textAlign = 'center'; x.fillText('9:41', 80, 80); if (txt) { x.fillStyle = col || '#fff'; x.font = '900 20px M'; x.fillText(txt, 80, 170); } } SC.tx.needsUpdate = true; }
// ---------- tomas ----------
const HOME = V(.4, TT + 1.9, -.6);
const WIDE = [[0, 4.4, 9.4], [0, 4.2, 8.2], [0, 2.8, -1], [0, 2.8, -1]], CLOSE = [[.8, 3.9, 6.4], [.7, 3.8, 5.8], [.4, 3.4, -.6], [.4, 3.4, -.6]], PORTV = [[1.2, 2.6, 2.4], [.9, 2.5, 1.9], [.4, 2.3, -.6], [.4, 2.3, -.6]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.pren - .3, [-1.2, 4.6, 4], [-1.6, 4.3, 3.4], [-2.6, 2.6, -1.4], [-2.6, 2.6, -1.4]],
  [K.pren - .3, K.e1 - .3, ...CLOSE],
  [K.e1 - .3, K.p2 - .3, ...CLOSE],
  [K.p2 - .3, K.p3 - .3, ...PORTV],
  [K.p3 - .3, K.e3 - .3, [2.4, 4.4, 3.4], [2.6, 4.2, 2.8], [2.6, 3, -1.4], [2.6, 3, -1.4]],
  [K.e3 - .3, K.p4 - .3, ...CLOSE],
  [K.p4 - .3, K.tec - .3, [2.2, 4.6, 5.4], [1.9, 4.4, 4.8], [1.2, 2.2, -.6], [1.2, 2.2, -.6]],
  [K.tec - .3, K.felic - .3, ...WIDE],
  [K.felic - .3, END, [0, 4.2, 8.2], [0, 4.6, 10], [0, 2.8, -1], [0, 2.8, -1]]
];
function animWorld(t) {
  sunAt(0, 0, -1, 12);
  // posición del teléfono
  let p = HOME.clone(), rz = 0, rx = 0;
  if (inn(t, K.p1, K.pren)) { const k = eio(P(t, K.p1 + .2, .7)), up = eio(P(t, K.pren - .7, .5)); p = HOME.clone().lerp(V(-2.6, TT + .5, -1.4), k).lerp(HOME, up); rz = k * (1 - up) * 1.2; }
  if (inn(t, K.p3, K.e3 + .4)) { const k = eio(P(t, K.p3 + .2, .8)), up = eio(P(t, K.e3, .5)); p = HOME.clone().lerp(V(2.8, TT + 1.9, -1.6), k).lerp(HOME, up); rx = -k * (1 - up) * .3; }
  if (inn(t, K.golp, K.lugar)) { p = HOME.clone().add(V(0, .3 + Math.abs(Math.sin(t * 9)) * .12, 0)); rz = Math.PI; }
  if (t > K.lugar) { const k = P(t, K.lugar, .8); p = HOME.clone().lerp(V(.4, TT + .1, -.6), k); rx = -Math.PI / 2 * k; }
  if (t > K.tec - .3) { p = HOME.clone(); rx = 0; }
  TEL.position.copy(p); TEL.rotation.set(rx, 0, rz);
  // forro
  const off = P(t, K.forro, .8); CASE.visible = off < 1; CASE.position.copy(p).add(V(off * 2.6, off * .6, -off * .4)); CASE.rotation.copy(TEL.rotation);
  // pantalla
  const lit = t < K.p1 + .4 || inn(t, K.pren + .6, K.e1 + .2) || t > K.tec + 1.2; drawScreen(lit, inn(t, K.pren, K.e1) ? '¡PELIGRO!' : t > K.tec ? 'PRENDIÓ' : '', inn(t, K.pren, K.e1) ? '#ff4d61' : '#fff');
  // agua escurriendo
  const wet = inn(t, K.p1 + .7, K.golp + 1.6);
  for (let i = 0; i < 16; i++) { const ph = (t * .7 + i / 16) % 1; const bx = p.x + Math.sin(i * 3) * .6, by = p.y + 1.2 - ((i * .37) % 2.4); setP(DROPS, i, bx, inn(t, K.golp, K.lugar) ? p.y - 1.4 - ph * 1.2 : by - ph * .4, p.z + .22, wet, 1); } DROPS.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 18; i++) { const a = i * 2.1 + t * 13; setP(SPARK, i, p.x + Math.cos(a) * .5, p.y + Math.sin(a * 1.3) * 1.1, p.z + .3, inn(t, K.corto, K.e1) && Math.sin(t * 40 + i) > 0, 1); } SPARK.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 24; i++) { const k = P(t, K.p1 + .7, .9); const a = i * .26; setP(SPLASH, i, -2.6 + Math.cos(a) * k * 1.4, TT + 1 + Math.sin(k * Math.PI) * (1 + (i % 4) * .2), -1.4 + Math.sin(a) * k * 1.4, k > 0 && k < 1, 1); } SPLASH.instanceMatrix.needsUpdate = true;
  // cargador al puerto + óxido
  const pk = P(t, K.p2 + .3, 1) * (1 - P(t, K.e2 + .3, .8)); PLUG.visible = inn(t, K.p2, K.e2 + 1.2); PLUG.position.set(p.x, p.y - 1.6 - .5 - (1 - pk) * 1.4, p.z); PLUG.rotation.z = Math.PI;
  PINS.forEach(q => q.material.color.set(inn(t, K.ox + .6, K.e3) ? 0x3f9a6a : 0xd8b03a));
  // arroz: polvito
  for (let i = 0; i < 20; i++) { const ph = (t * .6 + i / 20) % 1; setP(DUST, i, p.x + Math.sin(i * 2) * .25, p.y - 1.5 + ph * .5, p.z + .1 + Math.cos(i) * .1, inn(t, K.polv - .2, K.e3), 1); } DUST.instanceMatrix.needsUpdate = true;
  // secado al aire
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; setP(WIND, i, -1.6 + ph * 4, TT + .25 + (i % 5) * .18, -1.2 + Math.floor(i / 5) * .25, inn(t, K.lugar + .6, K.p4 - .3), 1); } WIND.instanceMatrix.needsUpdate = true;
  // secador
  DRYER.visible = inn(t, K.p4, K.e4 + 1.4); const dk = P(t, K.e4 + .2, 1); DRYER.position.set(p.x + 2 + dk * 3, p.y + .3 + dk * 1, p.z + .2);
  for (let i = 0; i < 26; i++) { const ph = (t * 1.5 + i / 26) % 1; setP(HOT, i, p.x + 1.2 - ph * 1.4, p.y + .3 + Math.sin(i * 2) * ph * .5, p.z + .2 + Math.cos(i) * ph * .3, inn(t, K.p4 + .6, K.e4 + .2), .6 + ph); } HOT.instanceMatrix.needsUpdate = true;
  XM.visible = inn(t, K.e2 + .2, K.p3 - .3) || inn(t, K.arroz + .4, K.e3 - .3) || inn(t, K.e4, K.tec - .3); XM.position.copy(t < K.p3 ? p.clone().add(V(.9, -1.6, .5)) : t < K.e3 ? V(2.8, TT + 2.6, -.6) : p.clone().add(V(1.4, .4, .6)));
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.p4, K.p4 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.tec - .3; RAI.position.set(wide ? 2.6 : -4.6, 0, wide ? .8 : .6); RAI.rotation.y = wide ? -.4 : .6;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 1290;
  label(t, .3, K.p1 - .3, ['SIEMPRE', 'A MANO'], 540, 1060, 110);
  label(t, K.p1, K.pren - .2, ['¡AL AGUA!'], 540, Y, 110); label(t, K.pren, K.e1 - .3, ['NO LO PRENDAS:', 'CORTOCIRCUITO'], 540, Y, 88);
  label(t, K.e1, K.p2 - .3, ['APÁGALO Y', 'QUÍTALE EL FORRO'], 540, Y, 88);
  label(t, K.p2, K.e2 - .3, ['PUERTO MOJADO', '= SE OXIDA'], 540, Y, 92); label(t, K.e2, K.p3 - .3, ['NO LO CARGUES', 'HASTA QUE SEQUE'], 540, Y, 86);
  label(t, K.p3, K.e3 - .3, ['EL ARROZ', 'NO SIRVE'], 540, Y, 104);
  label(t, K.e3, K.lugar - .2, ['PAÑO Y GOLPECITOS', 'PUERTO ABAJO'], 540, Y, 80); label(t, K.lugar, K.p4 - .3, ['LUGAR SECO', 'CON AIRE'], 540, Y, 100);
  label(t, K.p4, K.e4 - .3, ['¿SECADOR', 'DE PELO?'], 540, Y, 104); label(t, K.e4, K.tec - .3, ['NADA DE CALOR', 'NI AIRE A PRESIÓN'], 540, Y, 86);
  label(t, K.tec, K.felic - .3, ['¿NO PRENDE?', 'AL TÉCNICO'], 540, 1060, 100);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Alguna vez se te cayó el celular al agua?', ['Sí', 'No'], 1320);
}
