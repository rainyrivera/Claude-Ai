// ================= RAI TÉCNICO · INVERSOR CON BATERÍA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · la conexión a la casa la hace un electricista';
const KEYS = ['inversor', 'batería', 'nevera', 'potencia', 'senoidal', 'pura', 'modificada', 'ventilado', 'electricista', 'apagones'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero lo conectas'), pita: Q('y el inversor pita'), arranca: Q('La nevera cuando arranca'), e1: Q('Entonces escoges'), p2: Q('Pero ahora la nevera'), modif: Q('Tu inversor es'), e2: Q('Entonces usas'), p3: Q('Pero a las dos'), e3: Q('Entonces haces la cuenta'), p4: Q('Pero la pusiste'), e4: Q('Entonces la pones'), elec: Q('Y la conexión a'), nunca: Q('nunca con un cable'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 14, 10, 7, '#e9e1d0', '#ffffff', 0xcaa57a);
const night = t => t > .2;
// nevera, TV, abanico, bombillo
const FR = add(new THREE.Group()); { const b = rbox(1.6, 3.4, 1.4, .1, lp(0xf2f4f8)); b.position.y = 1.7; const h = box(.08, 1, .08, lp(0x9aa0aa)); h.position.set(.6, 2.2, .72); FR.add(b, h); } FR.position.set(-4.6, 0, -3.6);
const TVT = canvasTex(256, 144); const TV = add(new THREE.Group()); { const b = rbox(2.6, 1.5, .12, .04, lp(0x16181f)); const s = M(new THREE.PlaneGeometry(2.4, 1.32), new THREE.MeshStandardMaterial({ map: TVT.tx, emissive: 0xffffff, emissiveMap: TVT.tx }), false); s.position.z = .07; TV.add(b, s); } TV.position.set(-.6, 3, -4.85);
const BULBM = new THREE.MeshStandardMaterial({ color: 0xfff1c0, emissive: 0xffc46a, emissiveIntensity: 0 }); const BULB = add(M(new THREE.SphereGeometry(.3, 16, 12), BULBM, false)); BULB.position.set(0, 6.4, -1);
const FAN = add(new THREE.Group()); { const st = cyl(.07, .07, 2, lp(0x9aa0aa), 8); st.position.y = 1; FAN.add(st); const hd = new THREE.Group(); hd.position.y = 2.1; for (let i = 0; i < 3; i++) { const bl = box(.9, .26, .03, lp(0x6cc4ff)); bl.rotation.z = i * 2.09; hd.add(bl); } FAN.add(hd); FAN.userData.hd = hd; } FAN.position.set(-2.4, 0, -2.6);
// inversor + batería
const INVT = canvasTex(160, 120); const INVM = lp(0xe9edf3, { emissive: 0xff2a00, emissiveIntensity: 0 }); const INV = add(new THREE.Group()); { const b = rbox(1.6, 1.9, .45, .08, INVM); const d = M(new THREE.PlaneGeometry(1.2, .9), new THREE.MeshStandardMaterial({ map: INVT.tx, emissive: 0xffffff, emissiveMap: INVT.tx, emissiveIntensity: .9 }), false); d.position.set(0, .2, .24); INV.add(b, d); } INV.position.set(3.4, 3, -4.7);
const BATM = lp(0x2c3245, { emissive: 0xff2a00, emissiveIntensity: 0 }); const BAT = add(new THREE.Group()); { const b = rbox(1.8, 1.1, 1, .08, BATM); b.position.y = .55; BAT.add(b); [-.45, .45].forEach((x, i) => { const tm = cyl(.1, .1, .2, lp(i ? 0xd8302a : 0x1d1f25), 10); tm.position.set(x, 1.2, 0); BAT.add(tm); }); } BAT.position.set(3.4, 0, -4.2);
const LVL = add(M(new THREE.BoxGeometry(1.4, .22, .02), new THREE.MeshBasicMaterial({ color: 0x35d39a }), false)); LVL.position.set(3.4, .7, -3.68);
const CAB = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(3.4, 1.3, -4.2), V(3.4, 2, -4.6)]), 8, .06, 6), lp(0xd8302a), false));
// cuarto cerrado → ventilado
const DOOR = add(box(.15, 5, 3.2, lp(0x9a6b42))); DOOR.position.set(6.95, 2.5, -1.8);
// tablero / cable al revés
const PANEL = add(new THREE.Group()); { const b = rbox(1.2, 1.6, .3, .06, lp(0x9aa0aa)); PANEL.add(b); for (let i = 0; i < 4; i++) { const s = box(.3, .2, .1, lp(0xf4f4f4)); s.position.set(i % 2 ? .25 : -.25, .4 - Math.floor(i / 2) * .5, .18); PANEL.add(s); } } PANEL.position.set(6, 3.2, -4.7);
const PLUG = add(new THREE.Group()); [-.5, .5].forEach(x => { const p = rbox(.4, .5, .3, .06, lp(0xf4f4f4)); p.position.x = x; const pin1 = box(.06, .25, .06, lp(0xc9a227, { metalness: .8 })); pin1.position.set(x + (x < 0 ? -.3 : .3), 0, 0); pin1.rotation.z = Math.PI / 2; PLUG.add(p, pin1); }); { const c = cyl(.05, .05, .9, lp(0x1d1f25), 6); c.rotation.z = Math.PI / 2; PLUG.add(c); } PLUG.position.set(1, 2, 1);
const XMARK = add(texPlane(1.6, 1.6, 160, 160, (x) => { x.strokeStyle = '#ff2d3d'; x.lineWidth = 26; x.lineCap = 'round'; x.beginPath(); x.moveTo(25, 25); x.lineTo(135, 135); x.moveTo(135, 25); x.lineTo(25, 135); x.stroke(); })); XMARK.position.set(1, 2, 1.3);
const ELEC = parts(30, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .08), HEAT = parts(24, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .08), AIR = parts(30, new THREE.MeshBasicMaterial({ color: 0xbfe6ff }), .06);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
const curve = new THREE.CatmullRomCurve3([V(3.4, 2.2, -4.5), V(1.5, 4.6, -4.7), V(-1, 4.6, -4.7), V(-3.8, 3.4, -4.3)]);
function drawInv(mode, t) { const x = INVT.x; x.fillStyle = '#0d1730'; x.fillRect(0, 0, 160, 120); x.textAlign = 'center'; x.textBaseline = 'middle';
  if (mode === 'err') { x.fillStyle = Math.floor(t * 4) % 2 ? '#ff4d61' : '#7a1020'; x.font = '900 34px M'; x.fillText('¡BIP!', 80, 50); x.font = '800 20px M'; x.fillText('SOBRECARGA', 80, 92); }
  else { x.strokeStyle = mode === 'sq' ? '#ffb02a' : '#35d39a'; x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= 140; i++) { const ph = (i / 22 + t * 3); const y = mode === 'sq' ? (Math.sin(ph) > 0 ? 35 : 85) : 60 - Math.sin(ph) * 28; i ? x.lineTo(10 + i, y) : x.moveTo(10, y); } x.stroke(); }
  INVT.tx.needsUpdate = true; }
function drawTV(on) { const x = TVT.x; if (!on) { x.fillStyle = '#050608'; x.fillRect(0, 0, 256, 144); } else { const gr = x.createLinearGradient(0, 0, 256, 144); gr.addColorStop(0, '#3d8bff'); gr.addColorStop(1, '#a98bff'); x.fillStyle = gr; x.fillRect(0, 0, 256, 144); x.fillStyle = '#ffcc33'; x.beginPath(); x.arc(170, 60, 26, 0, 6.29); x.fill(); } TVT.tx.needsUpdate = true; }
// ---------- tomas ----------
const WV = [[1.5, 5, 13], [.8, 4.6, 11.5], [-.3, 2.6, -3], [-.3, 2.8, -3]], INVV = [[1.2, 3.4, 4.4], [1.6, 3.2, 3.6], [3.4, 2.4, -4.4], [3.4, 2.4, -4.4]];
SHOTS = [
  [0, K.p1 - .3, ...WV],
  [K.p1 - .3, K.e1 - .3, [-1.6, 4, 8], [-2, 3.6, 7.2], [-3.4, 2.2, -3.6], [-3.6, 2.2, -3.6]],
  [K.e1 - .3, K.p2 - .3, ...INVV],
  [K.p2 - .3, K.e2 + 1.5, [-2.6, 3.4, 5], [-2.2, 3.2, 4.4], [-4.4, 2, -3.6], [-4.2, 2, -3.6]],
  [K.e2 + 1.5, K.p3 - .3, ...INVV],
  [K.p3 - .3, K.p4 - .3, [1.6, 2.6, 3.4], [2, 2.3, 2.8], [3.4, .9, -4.2], [3.4, .9, -4.2]],
  [K.p4 - .3, K.elec - .3, [8, 5, 8], [7, 4.6, 7.2], [3.6, 1.6, -3.6], [3.8, 1.6, -3.6]],
  [K.elec - .3, K.felic - .3, [3, 3.6, 7.5], [2.6, 3.4, 6.8], [3.6, 2.6, -3], [3.6, 2.6, -3]],
  [K.felic - .3, END, [1.5, 5, 13], [2.5, 6, 15], [0, 2.6, -2], [0, 2.6, -2]]
];
SHAKE = [[K.pita, K.pita + .6, .04]];
function animWorld(t) {
  sunAt(0, 0, 0, 16); hemi.intensity = .7; sunL.intensity = 1.2;
  const sizeOk = t > K.e1 - .2, err = inn(t, K.pita - .2, K.e1 - .2), batEmpty = inn(t, K.p3 + 1, K.e3), on = !err && !batEmpty && t > .6;
  INV.scale.setScalar(sizeOk ? 1.2 : .8); drawInv(err ? 'err' : (t < K.e2 && t > K.p2 - .3) || t < K.e1 ? 'sq' : 'sine', t);
  BULBM.emissiveIntensity = on ? 1.8 : 0; drawTV(on); FAN.userData.hd.rotation.z = on ? -t * 12 : 0;
  // nevera zumba/se calienta con onda modificada
  const hum = inn(t, K.p2 - .2, K.e2); FR.position.x = -4.6 + (hum ? Math.sin(t * 60) * .03 : 0); FR.children[0].material.emissive = new THREE.Color(0xff2a00); FR.children[0].material.emissiveIntensity = hum ? .25 : 0;
  // batería
  const lvl = batEmpty ? .05 : t > K.e3 ? 1 : t > K.p3 - .3 ? Math.max(.05, 1 - P(t, K.p3 - .3, 1.4)) : .9; LVL.scale.x = Math.max(.02, lvl); LVL.position.x = 3.4 - .7 * (1 - lvl); LVL.material.color.set(lvl < .25 ? 0xff4d61 : 0x35d39a);
  BAT.scale.setScalar(t > K.e3 + 1 ? 1.35 : 1);
  // calor en cuarto cerrado → ventilado
  const hot = inn(t, K.p4 + .5, K.e4 + .3); BATM.emissiveIntensity = INVM.emissiveIntensity = hot ? .35 + Math.sin(t * 6) * .1 : 0; DOOR.visible = t < K.e4; DOOR.rotation.y = 0;
  for (let i = 0; i < 24; i++) { const ph = (t * .8 + i / 24) % 1; setP(HEAT, i, 2.8 + (i % 6) * .25, 1.2 + ph * 3, -4, hot, 1); } HEAT.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; setP(AIR, i, 9 - ph * 6, .8 + (i % 6) * .6, -3.6 + (i % 5) * .4, inn(t, K.e4, K.elec + 1), 1); } AIR.instanceMatrix.needsUpdate = true;
  // flujo de electricidad
  for (let i = 0; i < 30; i++) { const u = (t * .5 + i / 30) % 1, p = curve.getPoint(u); setP(ELEC, i, p.x, p.y, p.z + .1, on, 1); } ELEC.instanceMatrix.needsUpdate = true;
  PANEL.visible = t > K.elec - .4; PLUG.visible = XMARK.visible = inn(t, K.nunca - .3, K.felic - .3); PLUG.position.set(3.4, 2.4, -1.4); XMARK.position.set(3.4, 2.4, -1.1);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > K.felic - .3 ? 1.2 : t < K.p1 ? 1.4 : 6, 0, t > K.felic - .3 ? 0 : t < K.p1 ? 0 : -1.4); RAI.rotation.y = t < K.p1 || t > K.felic - .3 ? -.2 : -.7;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['¿LUZ EN EL', 'APAGÓN?'], 540, 1060, 100);
  label(t, K.pita - .2, K.e1 - .3, t < K.arranca ? ['¡SE APAGA!'] : ['EL ARRANQUE PIDE', 'MÁS FUERZA'], 540, 1060, 84);
  label(t, K.e1 - .2, K.p2 - .3, ['MÁS POTENCIA', 'QUE TODO JUNTO'], 540, 1060, 84);
  label(t, K.p2 - .2, K.e2 - .3, ['ONDA', 'MODIFICADA'], 540, 1060, 96); label(t, K.e2 - .2, K.p3 - .3, ['ONDA SENOIDAL', 'PURA'], 540, 1060, 92);
  label(t, K.p3 - .2, K.e3 - .3, ['BATERÍA', 'VACÍA'], 540, 1060, 100); label(t, K.e3 - .2, K.p4 - .3, ['CONSUMO × HORAS', '= TAMAÑO BATERÍA'], 540, 1060, 76);
  label(t, K.p4 - .2, K.e4 - .3, ['¡SE CALIENTA!'], 540, 1060, 96); label(t, K.e4 - .2, K.elec - .3, ['FRESCO Y', 'VENTILADO'], 540, 1060, 96);
  label(t, K.elec - .2, K.felic - .3, t < K.nunca ? ['LO CONECTA UN', 'ELECTRICISTA'] : ['¡NUNCA UN CABLE', 'MACHO-MACHO!'], 540, 1060, 80);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Cuántas horas se te va la luz?', ['Menos de 4', 'Más de 4'], 1320);
}
