// ================= RAI TÉCNICO · CUCARACHAS EN LA COCINA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · usa el gel lejos de niños y mascotas';
const KEYS = ['cucarachas', 'noche', 'grietas', 'estufa', 'fregadero', 'basura', 'agua', 'gotera', 'spray', 'gel', 'cebo', 'semanas', 'silicona', 'masilla'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero de noche'), dia: Q('De día se'), e1: Q('Entonces antes de'), basu: Q('y sacas la'), p2: Q('Pero siguen saliendo'), got: Q('Una gotera'), e2: Q('Entonces arreglas'), p3: Q('Pero con el spray'), dem: Q('Las demás'), e3: Q('Entonces usas gel'), come: Q('Se lo comen'), p4: Q('Pero le echas'), olor: Q('El olor las'), e4: Q('Entonces el spray'), p5: Q('Pero cómo evitas'), e5: Q('Entonces sellas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 12, 9, 7, '#f3ead8', '#ffffff', 0xc99a6e);
const DAYBG = scene.background, NIGHT = new THREE.Color(0x101a33);
// ---------- cocina ----------
{ const wood = lp(0x8a5a2c), top = lp(0x2a2d35, { roughness: .4 });
  [[-3.4, 1.5, -3.5, .1, 2.9, 2], [1.2, 1.5, -3.5, .1, 2.9, 2], [-1.1, .1, -3.5, 4.6, .2, 2], [-1.1, 1.5, -4.48, 4.6, 2.9, .05]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, wood); b.position.set(x, y, z); add(b); });
  const tp = box(4.7, .12, 2, top); tp.position.set(-1.1, 3, -3.5); add(tp);
  const sink = box(1.6, .1, 1, lp(0xc8ccd2, { metalness: .6 })); sink.position.set(-1.4, 3.02, -3.5); add(sink);
  const pipe = cyl(.1, .1, 2, lp(0xffffff), 10); pipe.position.set(-1.4, 1.9, -3.6); add(pipe);
  const pipe2 = cyl(.1, .1, .9, lp(0xffffff), 10); pipe2.rotation.x = Math.PI / 2; pipe2.position.set(-1.4, .95, -4); add(pipe2);
  // estufa separada de la pared (hueco detrás)
  const st = rbox(1.8, 2.9, 1.8, .06, lp(0xeeeeee)); st.position.set(2.6, 1.45, -2.9); add(st);
  const stt = box(1.8, .06, 1.8, lp(0x1d1f25)); stt.position.set(2.6, 2.93, -2.9); add(stt);
  [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]].forEach(([a, b]) => { const r = M(new THREE.TorusGeometry(.25, .04, 6, 16), lp(0x6b7380)); r.rotation.x = Math.PI / 2; r.position.set(2.6 + a, 2.99, -2.9 + b); add(r); });
  const oven = box(1.3, .9, .04, lp(0x1d1f25)); oven.position.set(2.6, 1.4, -1.99); add(oven); }
// grietas en la pared (detrás de la estufa y bajo el fregadero)
function crackTex() { return texPlane(1.4, .5, 140, 50, (x, w, h) => { x.strokeStyle = '#2a2018'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(6, 25); x.lineTo(30, 18); x.lineTo(55, 32); x.lineTo(85, 20); x.lineTo(110, 30); x.lineTo(134, 22); x.stroke(); }); }
const CRACKS = [[2.6, .35, -4.44], [-1.9, .45, -4.44]].map(p => { const c = add(crackTex()); c.position.set(...p); return c; });
const SEALS = CRACKS.map(c => { const s = add(box(1.3, .09, .06, lp(0xffffff, { roughness: .3 }))); s.position.copy(c.position); s.position.z += .03; return s; });
const HIDE = [V(2.6, .08, -4.2), V(-1.9, .26, -4.2)];
// platos y comida
const DISHES = add(new THREE.Group()); { for (let i = 0; i < 4; i++) { const p = cyl(.45, .4, .05, lp(0xffffff), 20); p.position.y = i * .07; DISHES.add(p); } const crumbs = sph(.06, lp(0xe9a23b)); crumbs.position.set(.7, 0, .2); DISHES.add(crumbs); const bowl = cyl(.35, .22, .3, lp(0xe0533d), 16); bowl.position.set(-.9, .1, .1); DISHES.add(bowl); } DISHES.position.set(-.2, 3.1, -3.4);
const BIN = add(new THREE.Group()); { const b = cyl(.45, .38, 1.1, lp(0x6b7380), 16); b.position.y = .55; const bag = sph(.38, lp(0x1d1f25)); bag.position.y = 1.15; bag.scale.y = .7; BIN.add(b, bag); BIN.userData.bag = bag; } BIN.position.set(-4.4, 0, -2.8);
// gotera y charco bajo el fregadero
const DRIP = parts(8, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .05);
const PUD = add(cyl(.5, .5, .02, lp(0x5aa8f0, { roughness: .1 }), 20)); PUD.position.set(-1.4, .22, -3.7);
// spray
const CAN = add(new THREE.Group()); { const c = cyl(.15, .15, .6, lp(0xe0533d), 14); const n = box(.12, .1, .12, lp(0xffffff)); n.position.y = .36; CAN.add(c, n); }
const MIST = parts(26, new THREE.MeshBasicMaterial({ color: 0xd8f0d0, transparent: true, opacity: .5 }), .12);
// gel en cebo
const GELP = [V(2.2, .08, -4.2), V(2.9, .08, -4.15), V(3.3, .08, -4.1), V(-2.3, .26, -4.2), V(-1.5, .26, -4.2), V(-.8, .26, -4.2)];
const GELS = GELP.map(p => { const g = add(sph(.07, lp(0xd89a28, { roughness: .2 }), 10)); g.position.copy(p); g.scale.y = .6; return g; });
const GUN = add(new THREE.Group()); { const c = cyl(.06, .06, .7, lp(0xffd23a), 10); c.rotation.z = Math.PI / 2.4; GUN.add(c); }
// cucarachas
const ROACH = []; for (let i = 0; i < 12; i++) { const g = add(new THREE.Group()); const b = sph(1, lp(0x5a2e14, { roughness: .35 }), 12); b.scale.set(.2, .07, .11); const h = sph(.06, lp(0x3a1d0c), 8); h.position.x = .2; g.add(b, h); [-1, 1].forEach(s => { const a = cyl(.008, .008, .32, lp(0x3a1d0c), 4); a.rotation.z = Math.PI / 2 - .3; a.rotation.y = s * .4; a.position.set(.34, .05, s * .06); g.add(a); }); for (let k = 0; k < 6; k++) { const l = cyl(.01, .01, .16, lp(0x3a1d0c), 4); l.rotation.x = (k % 2 ? 1 : -1) * 1.1; l.position.set(-.1 + Math.floor(k / 2) * .1, -.02, (k % 2 ? 1 : -1) * .1); g.add(l); } g.userData.F = V(-2.4 + (i % 4) * 1.5 + Math.sin(i) * .3, .08, -1.6 + Math.floor(i / 4) * .6); g.userData.H = HIDE[i % 2].clone().add(V(Math.sin(i * 3) * .45, 0, Math.cos(i * 2) * .1)); g.userData.G = GELP[i % GELP.length]; ROACH.push(g); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const WIDE = [[4, 4.6, 7], [3.4, 4.2, 5.8], [-.4, 1.6, -2.6], [-.4, 1.6, -2.6]], FLOOR = [[1.4, 2.4, 3], [1, 2, 2.2], [.2, .2, -2.6], [.2, .2, -2.8]], GAP = [[5.4, 2.7, -3.5], [5.1, 2.4, -3.7], [2.4, .2, -4.35], [2.4, .2, -4.35]], SINK = [[.6, 1.8, 1.2], [.2, 1.6, .4], [-1.4, .5, -3.8], [-1.4, .5, -3.8]], DISH = [[2, 4.8, .2], [1.6, 4.6, -.4], [-1, 3, -3.6], [-1, 3, -3.6]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.dia - .3, ...FLOOR],
  [K.dia - .3, K.e1 - .3, ...GAP],
  [K.e1 - .3, K.p2 - .3, ...DISH],
  [K.p2 - .3, K.p3 - .3, ...SINK],
  [K.p3 - .3, K.e3 - .3, ...FLOOR],
  [K.e3 - .3, K.p4 - .3, ...GAP],
  [K.p4 - .3, K.p5 - .3, ...SINK],
  [K.p5 - .3, K.felic - .3, ...GAP],
  [K.felic - .3, END, [3.4, 4.2, 5.8], [4.2, 4.8, 7.6], [-.4, 1.6, -2.6], [-.4, 1.6, -2.6]]
];
function animWorld(t) {
  // noche: oscuro y se prende la luz
  const dark = inn(t, K.p1 - .3, K.p1 + .7); scene.background = inn(t, K.p1 - .3, K.e2) ? NIGHT : DAYBG; hemi.intensity = dark ? .15 : 1.1; sunL.intensity = dark ? .2 : 2.4; sunAt(0, 0, -2, 12);
  // platos / basura
  const tidy = P(t, K.e1 + .4, 1.2); DISHES.visible = tidy < 1; DISHES.scale.setScalar(Math.max(.01, 1 - tidy));
  const bt = P(t, K.basu, 1.2); BIN.userData.bag.visible = bt < 1; BIN.userData.bag.position.y = 1.15 + bt * 2;
  // gotera
  const leak = t < K.e2 + .6; for (let i = 0; i < 8; i++) { const ph = (t * 1.1 + i / 8) % 1; setP(DRIP, i, -1.4, .9 - ph * .7, -3.7, leak && t > K.p1, 1); } DRIP.instanceMatrix.needsUpdate = true;
  const pd = t < K.e2 + .6 ? 1 : 1 - P(t, K.e2 + .6, 1.4); PUD.visible = pd > .02; PUD.scale.set(Math.max(.05, pd), 1, Math.max(.05, pd));
  // spray
  const sprayA = inn(t, K.p3, K.dem), sprayB = inn(t, K.p4, K.e4 + .4); CAN.visible = sprayA || sprayB || inn(t, K.e4, K.e4 + 2.2);
  if (sprayA) { CAN.position.set(1.4, .9, -1.2); CAN.rotation.z = .9; } if (sprayB) { CAN.position.set(-.4, .9, -2.9); CAN.rotation.z = .9; } if (inn(t, K.e4 + .4, K.e4 + 2.2)) { const k = P(t, K.e4 + .4, 1.4); CAN.position.set(lerp(-.4, 4.5, k), .9 + Math.sin(k * 3) * .4, lerp(-2.9, 1, k)); CAN.rotation.z = 0; }
  for (let i = 0; i < 26; i++) { const ph = (t * 1.4 + i / 26) % 1; const o = CAN.position; setP(MIST, i, o.x - .2 - ph * 1.4, o.y + .2 - ph * .6 + Math.sin(i) * ph * .3, o.z - ph * .5 + Math.cos(i * 2) * ph * .3, sprayA || sprayB, .5 + ph * 1.5); } MIST.instanceMatrix.needsUpdate = true;
  // gel
  GELS.forEach((g, i) => { g.visible = t > K.e3 + .4 + i * .3 && t < K.p5; }); GUN.visible = inn(t, K.e3 + .2, K.e3 + 2.4); { const k = Math.min(5, Math.floor(P(t, K.e3 + .4, 1.8) * 6)); const p = GELP[k]; GUN.position.set(p.x + .3, .4, p.z + .1); }
  // sellar grietas
  SEALS.forEach((s, i) => { const k = P(t, K.e5 + .3 + i * .8, .8); s.visible = k > 0; s.scale.x = Math.max(.01, k); });
  // cucarachas
  ROACH.forEach((r, i) => { const F = r.userData.F, H = r.userData.H, G = r.userData.G; let p = null, ang = 0, s = 1, flip = false;
    if (inn(t, K.p1 + .5, K.dia - .3)) { const k = eio(P(t, K.p1 + .5 + i * .06, 1.6)); p = F.clone().lerp(H, k); ang = Math.atan2(-(H.z - F.z), H.x - F.x); }
    else if (inn(t, K.dia - .3, K.e1 - .3)) { p = H.clone(); ang = Math.sin(t * 3 + i); }
    else if (inn(t, K.p2 - .3, K.e2 + .4) && i < 7) { const a = i / 7 * 6.28; p = V(-1.4 + Math.cos(a) * .7, .26, -3.6 + Math.sin(a) * .35); ang = a + Math.PI; }
    else if (inn(t, K.p3 - .3, K.e3 - .3)) { if (i < 3) { p = V(.4 + i * .5, .1, -1.6); flip = t > K.p3 + .8; ang = 1; } else { p = H.clone(); ang = Math.sin(t * 3 + i); } }
    else if (inn(t, K.e3 - .3, K.p4 - .3)) { const k = eio(P(t, K.e3 + 2.4 + (i % 5) * .2, 1.6)); p = H.clone().lerp(G.clone().add(V(.15 * Math.sin(i), 0, .12)), k); ang = Math.atan2(-(G.z - H.z), G.x - H.x); s = 1 - P(t, K.come + 1.2 + (i % 6) * .25, 1.2); }
    else if (inn(t, K.p4 - .3, K.e4 + 2.4) && i % 3 === 0) { const away = P(t, K.olor - .4, 1); p = V(-1.4 + (i - 4) * .25 - away * 1.2 * Math.sign(i - 4 || 1), .26, -3.9 + away * .5); ang = 1.6; }
    r.visible = !!p && s > .02; if (p) { r.position.copy(p); r.position.y += Math.abs(Math.sin(t * 20 + i)) * .01; r.rotation.set(flip ? Math.PI : 0, ang, 0); r.scale.setScalar(Math.max(.01, s)); } });
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1 + .7, K.p1 + 2) || inn(t, K.p4, K.p4 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3; const gapShot = inn(t, K.dia - .3, K.e1 - .3) || inn(t, K.e3 - .3, K.p4 - .3) || inn(t, K.p5 - .3, K.felic - .3);
  if (wide) { RAI.position.set(2.2, 0, .2); RAI.rotation.y = -.4; } else if (gapShot) { RAI.position.set(-3.6, 0, -.6); RAI.rotation.y = .6; } else { RAI.position.set(-3.6, 0, -.6); RAI.rotation.y = .6; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['COCINA', 'LIMPIA'], 540, 1060, 110);
  label(t, K.p1 + .4, K.dia - .2, ['¡DE NOCHE', 'SALEN!'], 540, 420, 104); label(t, K.dia, K.e1 - .3, ['SE ESCONDEN', 'EN GRIETAS'], 540, 420, 96);
  label(t, K.e1, K.p2 - .3, ['SIN COMIDA', 'DE NOCHE'], 540, 1060, 104);
  label(t, K.p2, K.e2 - .3, ['BUSCAN', 'AGUA'], 540, 420, 110); label(t, K.e2, K.p3 - .3, ['ARREGLA', 'LAS FUGAS'], 540, 420, 104);
  label(t, K.p3, K.e3 - .3, ['EL SPRAY SOLO MATA', 'LAS QUE VES'], 540, 420, 80);
  label(t, K.e3, K.come - .2, ['GEL EN CEBO', 'EN LAS GRIETAS'], 540, 420, 96); label(t, K.come, K.p4 - .3, ['1 A 2', 'SEMANAS'], 540, 420, 110);
  label(t, K.p4, K.e4 - .3, ['SPRAY JUNTO AL GEL', '= NO COMEN'], 540, 420, 80); label(t, K.e4, K.p5 - .3, ['SPRAY LEJOS', 'DEL GEL'], 540, 420, 100);
  label(t, K.p5, K.e5 - .2, ['¿Y PARA QUE', 'NO VUELVAN?'], 540, 420, 96); label(t, K.e5, K.felic - .3, ['SELLA', 'LAS GRIETAS'], 540, 420, 104);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿En tu casa hay cucarachas?', ['Sí', 'No'], 1320);
}
