// ================= RAI TÉCNICO · PANELES SOLARES EN CASA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · la conexión la debe hacer un electricista';
const KEYS = ['paneles', 'solares', 'gratis', 'inversor', 'directa', 'alterna', 'noche', 'baterías', 'controlador', 'carga', 'calientan', 'aire', 'sombra', 'electricista'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero los conectas'), e1: Q('Entonces pones un inversor'), p2: Q('Pero llega la noche'), e2: Q('Entonces agregas baterías'), p3: Q('Pero si cargas'), e3: Q('Entonces pones un controlador'), p4: Q('Pero al mediodía'), e4: Q('Entonces los levantas'), p5: Q('Pero una sombra'), e5: Q('Entonces los pones donde'), ele: Q('Y como manejan'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const DAYBG = scene.background, NIGHT = new THREE.Color(0x0e1630);
const RT = 2.8;
// ---------- casa en corte ----------
{ const g = box(40, .2, 40, lp(0x7cc45a)); g.position.y = -.1; add(g);
  const fl = box(5, .12, 4, lp(0xe8dcc6)); fl.position.set(0, .06, 0); add(fl);
  const wm = lp(0xf3dfc4); const bw = box(5, RT, .2, wm); bw.position.set(0, RT / 2, -2); add(bw); const lw = box(.2, RT, 4, lp(0xe9d2b0)); lw.position.set(-2.5, RT / 2, 0); add(lw); const rw = lw.clone(); rw.position.x = 2.5; add(rw);
  const rf = box(5.4, .22, 4.4, lp(0xcfd2d6)); rf.position.set(0, RT + .11, 0); add(rf);
  const sofa = rbox(1.8, .5, .7, .12, lp(0x6c93b8)); sofa.position.set(.6, .4, .9); add(sofa); }
const TVS = canvasTex(256, 144); const TV = add(new THREE.Group()); { const fr = box(1.5, .9, .06, lp(0x111111)); TV.add(fr); const sc = M(new THREE.PlaneGeometry(1.38, .78), new THREE.MeshBasicMaterial({ map: TVS.tx, toneMapped: false }), false); sc.position.z = .035; TV.add(sc); } TV.position.set(.6, 1.55, -1.86);
function drawTV(on, t) { const x = TVS.x; if (!on) { x.fillStyle = '#05070a'; x.fillRect(0, 0, 256, 144); } else { const g = x.createLinearGradient(0, 0, 256, 144); g.addColorStop(0, '#2b7bd5'); g.addColorStop(1, '#35d39a'); x.fillStyle = g; x.fillRect(0, 0, 256, 144); x.fillStyle = '#ffd23a'; x.beginPath(); x.arc(128 + Math.sin(t * 2) * 60, 72, 22, 0, 7); x.fill(); } TVS.tx.needsUpdate = true; }
const BULBM = new THREE.MeshBasicMaterial({ color: 0x555555 }); const BULB = add(sph(.14, BULBM)); BULB.position.set(.6, 2.35, .2); const BW_ = add(cyl(.01, .01, .3, lp(0x222222), 4)); BW_.position.set(.6, 2.6, .2);
const LAMP = new THREE.PointLight(0xffe0a0, 0, 7); LAMP.position.set(.6, 2.2, .3); add(LAMP);
// equipos en la pared izquierda
function devBox(w, h, col, txt) { const g = new THREE.Group(); const b = rbox(.16, h, w, .03, lp(col)); g.add(b); const lab = texPlane(w * .9, h * .4, 256, 96, (x, cw, ch) => { x.fillStyle = '#fff'; x.font = '900 46px M'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, cw / 2, ch / 2); }); lab.rotation.y = Math.PI / 2; lab.position.set(.085, h * .15, 0); g.add(lab); return g; }
const INV = add(devBox(.6, .7, 0x2b5fd5, 'INVERSOR')); INV.position.set(-2.3, 1.7, .9);
const CTRL = add(devBox(.45, .45, 0x35a06a, 'CONTROL')); CTRL.position.set(-2.3, 1.75, -.8);
const BATS = add(new THREE.Group()); for (let i = 0; i < 2; i++) { const b = rbox(.5, .55, .35, .05, lp(0x2b2f36)); b.position.set(-2.05, .42, -.9 + i * .45); BATS.add(b); const lvl = box(.04, .4, .2, new THREE.MeshBasicMaterial({ color: 0x35d39a })); lvl.position.set(-1.79, .42, -.9 + i * .45); lvl.userData.lvl = 1; BATS.add(lvl); }
const BATG = BATS.children.filter(c => c.userData.lvl);
// paneles en el techo
const PT = canvasTex(128, 192); { const x = PT.x; x.fillStyle = '#1b2f6b'; x.fillRect(0, 0, 128, 192); x.strokeStyle = '#8fb0e8'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, 192); x.stroke(); } for (let j = 0; j <= 6; j++) { x.beginPath(); x.moveTo(0, j * 32); x.lineTo(128, j * 32); x.stroke(); } PT.tx.needsUpdate = true; }
const PANM = new THREE.MeshStandardMaterial({ map: PT.tx, roughness: .3, metalness: .3, emissive: 0xff3300, emissiveIntensity: 0 });
const PANS = add(new THREE.Group()); const PAN = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); const p = M(new THREE.BoxGeometry(1, .05, 1.5), [lp(0xc8ccd2), lp(0xc8ccd2), PANM, lp(0xc8ccd2), lp(0xc8ccd2), lp(0xc8ccd2)]); g.add(p); const legs = new THREE.Group(); [[-.4, -.6, .1], [.4, -.6, .1], [-.4, .6, .55], [.4, .6, .55]].forEach(([x, z, h]) => { const l = box(.05, h, .05, lp(0x8a929c, { metalness: .5 })); l.position.set(x, -h / 2, z); legs.add(l); }); g.add(legs); g.userData.legs = legs; g.userData.i = i; PANS.add(g); PAN.push(g); }
const SHADE = add(M(new THREE.PlaneGeometry(1.1, 1.6), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .6, depthWrite: false }), false)); SHADE.rotation.x = -Math.PI / 2;
const TREE = add(new THREE.Group()); { const tk = cyl(.18, .25, 4, lp(0x7a5230), 8); tk.position.y = 2; TREE.add(tk); [[0, 4.4, 0, 1.5], [.9, 4, .3, 1.1], [-.8, 4.1, -.2, 1.2]].forEach(([x, y, z, r]) => { const c = sph(r, lp(0x3f9b4b, { flatShading: true })); c.position.set(x, y, z); TREE.add(c); }); } TREE.position.set(-3.4, 0, -2.8);
// cables
const PATHA = new THREE.CatmullRomCurve3([V(-1.2, RT + .3, -.6), V(-2.6, RT + .2, -.6), V(-2.6, 2.2, -.8), V(-2.3, 1.98, -.8)]);
const PATHB = new THREE.CatmullRomCurve3([V(-2.3, 1.95, .9), V(-1.5, 2.6, .5), V(.6, 2.6, -1), V(.6, 2.05, -1.8)]);
const CA = add(M(new THREE.TubeGeometry(PATHA, 40, .025, 6), lp(0xe23b2e), false)), CB = add(M(new THREE.TubeGeometry(PATHB, 40, .025, 6), lp(0x222222), false));
const CC = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-2.25, 1.55, -.8), V(-2.1, .9, -.7), V(-2.05, .72, -.7)]), 20, .022, 6), lp(0xe23b2e), false));
const CD = add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-2.05, .72, -.45), V(-2.2, 1.2, .3), V(-2.25, 1.38, .9)]), 20, .022, 6), lp(0x222222), false));
const DC = parts(18, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05), AC = parts(18, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .05);
const RAYS = parts(24, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .05, new THREE.BoxGeometry(.05, .6, .05));
const HEAT = parts(20, new THREE.MeshBasicMaterial({ color: 0xff5a1f }), .05), WIND = parts(20, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }), .04, new THREE.BoxGeometry(.5, .025, .025));
const SPARK = parts(14, new THREE.MeshBasicMaterial({ color: 0xffe066 }), .04), SMOKE = parts(14, new THREE.MeshBasicMaterial({ color: 0x777777, transparent: true, opacity: .6 }), .1);
const XM = add(new THREE.Group()); [1, -1].forEach(sg => { const b = box(.9, .1, .1, lp(0xff2a3d, { emissive: 0xff2a3d, emissiveIntensity: .4 })); b.rotation.z = sg * Math.PI / 4; XM.add(b); }); XM.position.set(.6, 1.55, -1.7);
const SUN = add(sph(1, new THREE.MeshBasicMaterial({ color: 0xffd23a }))); SUN.position.set(5, 11, -8); const MOON = add(sph(.7, new THREE.MeshBasicMaterial({ color: 0xf4f1d6 }))); MOON.position.set(5, 10, -8);
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const WIDE = [[6, 5.2, 9.6], [5.4, 4.8, 8.6], [0, 2, 0], [0, 2, 0]], ROOF = [[4.2, 7.6, 6.4], [3.6, 7.2, 5.6], [0, RT, -.2], [0, RT, -.2]], IN = [[1.6, 2.1, 3.9], [1.3, 2, 3.3], [.3, 1.45, -1.3], [.3, 1.45, -1.3]], DEV = [[.6, 1.8, 2.6], [.3, 1.7, 2.2], [-2.2, 1.2, -.1], [-2.2, 1.2, -.1]];
SHOTS = [
  [0, K.p1 - .3, ...ROOF],
  [K.p1 - .3, K.p2 - .3, ...IN],
  [K.p2 - .3, K.e2 + 1.5, ...WIDE],
  [K.e2 + 1.5, K.p4 - .3, ...DEV],
  [K.p4 - .3, K.ele - .3, ...ROOF],
  [K.ele - .3, K.felic - .3, ...IN],
  [K.felic - .3, END, [6.4, 5.4, 10.4], [7.2, 6, 11.8], [0, 2, 0], [0, 2, 0]]
];
const RACKS = [[-1.2, -.8], [-.1, -.8], [1, -.8], [-1.2, .9]], RACKS2 = [[-.1, -.8], [1, -.8], [-.1, .9], [1, .9]];
function animWorld(t) {
  const night = inn(t, K.p2, K.e2 + 2.2); scene.background = night ? NIGHT : DAYBG; hemi.intensity = night ? .45 : 1.1; sunL.intensity = night ? .25 : 2.6; sunAt(0, RT, 0, 9); SUN.visible = !night; MOON.visible = night;
  // paneles
  const pv = P(t, .2, 1.2); const lift = eout(P(t, K.e4 + .2, 1)), move = eout(P(t, K.e5 + .2, 1.2));
  PAN.forEach((g, i) => { const k = eout(P(t, .2 + i * .25, .6)); g.visible = k > 0; const a = RACKS[i], b = RACKS2[i]; g.position.set(lerp(a[0], b[0], move), RT + .25 + lift * .35 + (1 - k) * 2, lerp(a[1], b[1], move)); g.rotation.x = lift * .3; g.userData.legs.visible = lift > .05; g.userData.legs.scale.y = Math.max(.01, lift); });
  const hot = inn(t, K.p4 + .3, K.e4 + .8); PANM.emissiveIntensity = hot ? .25 + .1 * Math.sin(t * 6) : 0;
  const shade = inn(t, K.p5, K.e5 + .4); const tr = P(t, K.p5 - .2, 1); TREE.visible = t > K.p5 - .2 && t < K.e5 + 1.5; TREE.scale.setScalar(Math.max(.01, eout(tr)) * (1 - P(t, K.e5 + .6, .8)) + .01);
  SHADE.visible = shade && tr > .8; SHADE.position.set(-1.25, RT + .69, -.75); SHADE.rotation.set(-Math.PI / 2 + .3, 0, 0);
  // equipos
  INV.visible = t > K.e1 + .2; INV.scale.setScalar(Math.max(.01, eout(P(t, K.e1 + .2, .5))));
  BATS.visible = t > K.e2 + .2; BATS.position.y = (1 - eout(P(t, K.e2 + .2, .6))) * 1;
  CTRL.visible = t > K.e3 + .2; CTRL.scale.setScalar(Math.max(.01, eout(P(t, K.e3 + .2, .5))));
  CC.visible = CD.visible = t > K.e2 + .5;
  const over = inn(t, K.p3 + .3, K.e3 + .5); BATG.forEach(g => { g.material.color.set(over ? 0xff4d61 : 0x35d39a); g.scale.y = night && t > K.e2 + 1 ? .55 : over ? 1.1 : 1; });
  // energía
  const sunOn = !night; const powered = t > K.e1 + .6 && (sunOn || t > K.e2 + 1); const tvOn = powered && !(hot && t < K.e4 + .5 ? false : false);
  drawTV(tvOn, t); BULBM.color.set(powered ? 0xfff0b0 : 0x555555); LAMP.intensity = powered ? (night ? 5 : 2) : 0;
  XM.visible = inn(t, K.p1 + .6, K.e1); XM.scale.setScalar(eout(P(t, K.p1 + .6, .3)) + .01);
  const prod = hot ? .5 : shade ? .25 : 1;
  for (let i = 0; i < 18; i++) { const ph = (t * .35 * prod + i / 18) % 1; const pa = PATHA.getPoint(ph); setP(DC, i, pa.x, pa.y, pa.z, sunOn && t > K.p1 + .2 && i < 18 * prod + 1, 1); const pb = PATHB.getPoint(ph); setP(AC, i, pb.x, pb.y + Math.sin(ph * 40) * .06, pb.z, powered, 1); } DC.instanceMatrix.needsUpdate = true; AC.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 24; i++) { const ph = (t * .9 + i / 24) % 1; setP(RAYS, i, -1.5 + (i % 6) * .55 + ph * 1.2, RT + 5 - ph * 4, -1.6 + Math.floor(i / 6) * .9, sunOn && (t < K.p1 || inn(t, K.p4 - .3, K.e4)), 1, .3); } RAYS.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 20; i++) { const ph = (t * .7 + i / 20) % 1; setP(HEAT, i, -1.4 + (i * .61 % 1) * 3, RT + .4 + ph * 1.2, -1.4 + (i * .37 % 1) * 3, hot, 1); } HEAT.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 20; i++) { const ph = (t * 1.1 + i / 20) % 1; setP(WIND, i, -2.6 + ph * 5.2, RT + .3 + (i % 3) * .08, -1.4 + Math.floor(i / 3) * .4, inn(t, K.e4 + .8, K.p5), 1); } WIND.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) { const ph = (t * 2 + i / 14) % 1; setP(SPARK, i, .6 + Math.cos(i * 2) * ph * .6, 1.55 + Math.sin(i * 2) * ph * .5, -1.75, inn(t, K.p1 + .3, K.p1 + 1.6), 1); const ps = (t * .6 + i / 14) % 1; setP(SMOKE, i, -2 + Math.sin(i) * .2, .75 + ps * 1.2, -.7 + Math.cos(i) * .2, over, .5 + ps); } SPARK.instanceMatrix.needsUpdate = true; SMOKE.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1 + .3, K.p1 + 1.8) || inn(t, K.p3 + .3, K.p3 + 1.6) || inn(t, K.p5, K.p5 + 1.3) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const rw = t > K.felic - .3, onRoof = t < K.p1 - .3; RAI.position.set(rw ? 1.6 : onRoof ? 1.75 : 2.1, onRoof ? RT + .22 : .12, rw ? 1.2 : onRoof ? 1.1 : -1.2); RAI.rotation.y = -.4; RAI.visible = rw || onRoof || inn(t, K.p1 - .3, K.e2 + 1.5) || inn(t, K.ele - .3, K.felic);
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['PANELES', 'EN EL TECHO'], 540, Y, 110);
  label(t, K.p1, K.e1 - .3, ['DIRECTO', '= NO PRENDE'], 540, Y, 112); label(t, K.e1, K.p2 - .3, ['INVERSOR', 'DIRECTA → ALTERNA'], 540, Y, 90);
  label(t, K.p2, K.e2 - .3, ['DE NOCHE', 'A OSCURAS'], 540, Y, 112); label(t, K.e2, K.p3 - .3, ['BATERÍAS', 'GUARDAN LO DEL DÍA'], 540, Y, 88);
  label(t, K.p3, K.e3 - .3, ['¡SE', 'SOBRECARGAN!'], 540, Y, 112); label(t, K.e3, K.p4 - .3, ['CONTROLADOR', 'DE CARGA'], 540, Y, 100);
  label(t, K.p4, K.e4 - .3, ['CALIENTES', 'PRODUCEN MENOS'], 540, Y, 96); label(t, K.e4, K.p5 - .3, ['LEVÁNTALOS', 'QUE CORRA EL AIRE'], 540, Y, 90);
  label(t, K.p5, K.e5 - .3, ['UNA SOMBRA', 'BAJA TODO EL PANEL'], 540, Y, 86); label(t, K.e5, K.ele - .3, ['SIN SOMBRA', 'Y HACIA EL SOL'], 540, Y, 100);
  label(t, K.ele, K.felic - .3, ['CONEXIÓN:', 'UN ELECTRICISTA'], 540, Y, 100);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Cuánto pagas de luz al mes?', ['Mucho', 'Poco'], 1320);
}
