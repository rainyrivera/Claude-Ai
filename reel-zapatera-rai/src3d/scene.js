// ================= RAI TÉCNICO · ZAPATERA CON UN PALET (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · usa palets con sello HT (tratado con calor)';
const KEYS = ['zapatos', 'desordenada', 'zapatera', 'palet', 'sello', 'calor', 'químicos', 'astillas', 'lijas', 'suave', 'mitad', 'estante', 'huecos', 'tablitas', 'humedad', 'barniz', 'caer', 'pared', 'tornillos'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero se amontonan'), e1: Q('Entonces haces una'), rev: Q('Primero lo revisas'), p2: Q('Pero la madera del'), e2: Q('Entonces la lijas'), p3: Q('Pero el palet es'), e3: Q('Entonces lo cortas'), est: Q('y cada mitad'), p4: Q('Pero los zapatos'), e4: Q('Entonces le clavas'), p5: Q('Pero la madera se'), e5: Q('Entonces le das'), p6: Q('Pero si la pones'), e6: Q('Entonces la fijas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
// ---------- entrada ----------
{ const fl = box(8, .1, 6, lp(0xd9c4a0)); fl.position.set(0, -.05, 1); add(fl); const tx = tileTex('#e9e2d4', '#f4efe6'); tx.repeat.set(4, 3); fl.material = new THREE.MeshStandardMaterial({ map: tx, roughness: .8 });
  const w = box(8, 3.2, .3, lp(0xcfe0e8)); w.position.set(0, 1.6, -1); add(w); const door = box(.95, 2.1, .06, lp(0x7a4a2a)); door.position.set(-2.1, 1.05, -.83); add(door); const kn = sph(.04, lp(0xffd23a)); kn.position.set(-1.75, 1.05, -.78); add(kn);
  const mat = box(.9, .02, .55, lp(0x8a5a3a)); mat.position.set(-2.1, .01, -.4); add(mat); const pic = box(.7, .5, .03, lp(0xf0c060)); pic.position.set(1.6, 1.8, -.84); add(pic); }
const COLS = [0xe23b2e, 0x2b5fd5, 0x222222, 0xf4f4f4, 0x35a06a, 0xf08a24, 0x8a5aa8, 0xc8a060];
function shoe(c) { const g = new THREE.Group(); const s = rbox(.11, .03, .28, .015, lp(0xf2f2f2)); s.position.y = .015; g.add(s); const u = rbox(.1, .08, .2, .035, lp(c)); u.position.set(0, .07, -.03); g.add(u); const t = rbox(.1, .05, .1, .03, lp(c)); t.position.set(0, .05, .09); g.add(t); return g; }
const FLOOR = []; for (let i = 0; i < 14; i++) { const s = add(shoe(COLS[i % 8])); const ok = i < 4; s.position.set(ok ? -1.5 + i * .16 : -1.3 + Math.sin(i * 2.3) * 1.1, 0, ok ? -.55 : -.2 + Math.cos(i * 1.7) * .55); s.rotation.y = ok ? 0 : i * 1.3; if (!ok && i % 3 === 0) { s.rotation.z = Math.PI / 2; s.position.y = .05; } s.userData.ok = ok; FLOOR.push(s); }
// ---------- palet (dos mitades) ----------
const WOODM = lp(0xc9a46a, { roughness: .95 }); const STRM = lp(0xb08a52, { roughness: .95 });
function half() { const g = new THREE.Group(); [-.2, 0, .2].forEach(z => { const b = box(1.2, .03, .08, WOODM); b.position.set(0, 0, z); g.add(b); }); [-.55, 0, .55].forEach(x => { const s = box(.08, .1, .5, STRM); s.position.set(x, -.065, 0); g.add(s); });
  const sp = new THREE.InstancedMesh(new THREE.ConeGeometry(.008, .06, 4), lp(0x8a6a3a), 18); const d = new THREE.Object3D(); for (let i = 0; i < 18; i++) { d.position.set(-.55 + (i * .618 % 1) * 1.1, .03, [-.2, 0, .2][i % 3] + Math.sin(i) * .02); d.rotation.set(Math.sin(i) * .6, 0, Math.cos(i * 2) * .6); d.updateMatrix(); sp.setMatrixAt(i, d.matrix); } g.add(sp); g.userData.sp = sp;
  const st = new THREE.Group(); for (let i = 0; i < 5; i++) { const c = M(new THREE.CircleGeometry(.04 + (i % 2) * .025, 14), new THREE.MeshBasicMaterial({ color: 0x4a3a22, transparent: true, opacity: .7 }), false); c.rotation.x = -Math.PI / 2; c.position.set(-.45 + i * .23, .017, [-.2, 0, .2][i % 3]); st.add(c); } g.add(st); g.userData.st = st; return g; }
const HA = add(half()), HB = add(half());
const STAMP = canvasTex(256, 128); { const x = STAMP.x; x.fillStyle = '#b08a52'; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#1a1a1a'; x.lineWidth = 8; x.strokeRect(14, 14, 228, 100); x.fillStyle = '#1a1a1a'; x.font = '900 70px M'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('HT', 128, 66); STAMP.tx.needsUpdate = true; }
const STP = M(new THREE.PlaneGeometry(.075, .0375 * 1.6), new THREE.MeshBasicMaterial({ map: STAMP.tx }), false); STP.position.set(0, -.065, .2505); HB.add(STP);
const SAW = add(new THREE.Group()); { const bl = box(.5, .12, .005, lp(0xc8ccd2, { metalness: .7 })); SAW.add(bl); const hd = rbox(.12, .1, .04, .02, lp(0xe23b2e)); hd.position.x = .3; SAW.add(hd); }
const SANDER = add(rbox(.22, .08, .14, .03, lp(0xf2c230))); const DUST = parts(26, new THREE.MeshBasicMaterial({ color: 0xe9d7a8 }), .015);
const BRUSH = add(new THREE.Group()); { const h = cyl(.012, .012, .2, lp(0x7a5230), 6); h.position.y = .12; BRUSH.add(h); const b = box(.08, .05, .02, lp(0x6b4a22)); BRUSH.add(b); }
const TAB = []; const RX = [-.66, .66], PZ = -.735, PY = .26;
RX.forEach(x => [.1, .3].forEach(y => { const t = add(box(1.12, .015, .1, WOODM)); t.position.set(x, y + .008, PZ - .05); TAB.push(t); }));
const RSH = []; RX.forEach((x, ri) => [.1, .3].forEach((y, yi) => [-.22, .22].forEach((dx, k) => { const s = add(shoe(COLS[(ri * 4 + yi * 2 + k) % 8])); s.userData.home = V(x + dx, y + .016, PZ - .03); RSH.push(s); })));
const SCREWS = []; RX.forEach(x => [-.45, .45].forEach(dx => { const s = add(cyl(.018, .018, .03, lp(0xc8ccd2, { metalness: .7 }), 8)); s.rotation.x = Math.PI / 2; s.position.set(x + dx, .47, PZ + .02); SCREWS.push(s); }));
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(.48);
// ---------- tomas ----------
const WIDE = [[.6, 1.7, 3.4], [.3, 1.5, 2.8], [-.7, .5, -.4], [-.7, .5, -.4]], PAL = [[.9, 1.4, 1.9], [.7, 1.3, 1.6], [0, .1, .4], [0, .1, .4]], STV = [[.5, .45, 1.6], [.4, .4, 1.4], [0, .06, .65], [0, .06, .65]], RACK = [[.5, .9, 1.6], [.3, .85, 1.3], [0, .28, -.75], [0, .28, -.75]];
SHOTS = [
  [0, K.e1 - .3, ...WIDE],
  [K.e1 - .3, K.rev + .4, ...PAL],
  [K.rev + .4, K.p2 - .3, ...STV],
  [K.p2 - .3, K.est - .3, ...PAL],
  [K.est - .3, K.p6 - .3, ...RACK],
  [K.p6 - .3, K.felic - .3, [1.6, 1.4, 2.4], [1.3, 1.3, 2], [0, .35, -.75], [0, .35, -.75]],
  [K.felic - .3, END, [1.2, 1.7, 3.6], [1.5, 2, 4.4], [.3, .6, -.5], [.3, .6, -.5]]
];
const RAW = new THREE.Color(0x9a7a4a), SANDED = new THREE.Color(0xe2c48e), VARN = new THREE.Color(0xb8743a);
function animWorld(t) {
  sunAt(0, 1, 0, 8);
  FLOOR.forEach((s, i) => { s.visible = s.userData.ok ? t < K.est + 1 : inn(t, K.p1 + (i - 4) * .12, K.e1 + .6); });
  // palet
  const pv = P(t, K.e1 + .3, .8); HA.visible = HB.visible = pv > 0;
  const rough = t < K.e2 + .3 ? 1 : 1 - P(t, K.e2 + .3, 2.2); [HA, HB].forEach(h => { h.userData.sp.visible = inn(t, K.p2, K.e2 + 2.5); h.userData.sp.scale.setScalar(Math.max(.01, rough)); });
  const varn = P(t, K.e5 + .3, 1.8); WOODM.color.copy(RAW).lerp(SANDED, 1 - rough).lerp(VARN, varn); WOODM.roughness = .95 - varn * .6; STRM.color.copy(WOODM.color).multiplyScalar(.9);
  [HA, HB].forEach(h => { h.userData.st.visible = inn(t, K.p5 + .3, K.e5 + 1.5); h.userData.st.children.forEach(c => c.material.opacity = .7 * (1 - P(t, K.e5 + .3, 1.2)) * P(t, K.p5 + .3, .8)); });
  const sep = eout(P(t, K.e3 + 1.2, .6)), up = eout(P(t, K.est, 1.4)); const fall = inn(t, K.p6 + .3, K.e6 + .6) ? Math.sin(P(t, K.p6 + .3, 1.6) * Math.PI * 3) * .12 * (1 - P(t, K.e6, .6)) : 0;
  [[HA, -1, 0], [HB, 1, 1]].forEach(([h, sd, ri]) => { const ly = V(0, .115 + (1 - eout(pv)) * 1.2, .4 + sd * (.26 + sep * .15)); const sy = V(RX[ri], PY, PZ); h.position.lerpVectors(ly, sy, up); h.position.y += Math.sin(up * Math.PI) * .4; h.rotation.x = up * Math.PI / 2 + (ri === 0 ? fall : 0); h.rotation.y = (1 - up) * 0; });
  const sw = inn(t, K.e3, K.e3 + 1.3); SAW.visible = sw; SAW.position.set(lerp(-.7, .7, P(t, K.e3, 1.2)), .2 + Math.sin(t * 30) * .02, .4);
  const sd_ = inn(t, K.e2, K.p3 - .2); SANDER.visible = sd_; SANDER.position.set(Math.sin(t * 3) * .5, .19, .4 + Math.sin(t * 1.3) * .3);
  for (let i = 0; i < 26; i++) { const ph = (t * 1.3 + i / 26) % 1; setP(DUST, i, SANDER.position.x + Math.sin(i * 2) * ph * .3, .17 + ph * .25, SANDER.position.z + Math.cos(i * 2) * ph * .3, sd_ || sw, 1); } DUST.instanceMatrix.needsUpdate = true;
  const br = inn(t, K.e5, K.p6 - .2); BRUSH.visible = br; BRUSH.position.set(RX[0] + Math.sin(t * 3) * .45, .26 + Math.sin(t * 1.5) * .18, PZ + .05);
  TAB.forEach((tb, i) => { const k = P(t, K.e4 + .3 + i * .3, .4); tb.visible = k > 0; tb.position.z = PZ - .05 + (1 - eout(k)) * .5; });
  // zapatos del estante
  RSH.forEach((s, i) => { const h = s.userData.home; const vis = t > K.p4 - .2; s.visible = vis; if (!vis) return; s.rotation.set(-.35, 0, 0);
    if (inn(t, K.p4 - .2, K.e4 + .3)) { const f = P(t, K.p4 + .4 + (i % 4) * .15, .5); s.position.set(h.x, lerp(h.y + .22, 0, eout(f)), h.z + .12 + f * .25); if (f >= 1) { s.rotation.set(0, i, Math.PI / 2 * (i % 2)); s.position.y = .05; } }
    else { const k = eout(P(t, K.e4 + 1.4 + i * .08, .4)); s.position.set(h.x, h.y + (1 - k) * .3, h.z + .02); if (fall && i < 4) s.position.z += fall * .6; } });
  SCREWS.forEach((s, i) => s.visible = t > K.e6 + .5 + i * .2);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.5) || inn(t, K.p2, K.p2 + 1.3) || inn(t, K.p6, K.p6 + 1.3) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > K.felic - .3 ? 1.1 : .2, 0, -.4); RAI.rotation.y = -.4; RAI.visible = t < K.e1 - .3 || t > K.felic - .3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['ZAPATOS', 'EN LA ENTRADA'], 540, Y, 104); label(t, K.p1, K.e1 - .3, ['TODO', 'AMONTONADO'], 540, Y, 120);
  label(t, K.e1, K.rev + .4, ['ZAPATERA', 'CON UN PALET'], 540, Y, 104); label(t, K.rev + .4, K.p2 - .3, ['SELLO HT', '= TRATADO CON CALOR'], 540, Y, 84);
  label(t, K.p2, K.e2 - .3, ['¡ASTILLAS!'], 540, Y, 130); label(t, K.e2, K.p3 - .3, ['LÍJALO', 'HASTA QUE QUEDE SUAVE'], 540, Y, 80);
  label(t, K.p3, K.e3 - .3, ['MUY GRANDE', 'PARA LA ENTRADA'], 540, Y, 96); label(t, K.e3, K.est - .3, ['CÓRTALO', 'POR LA MITAD'], 540, Y, 108); label(t, K.est, K.p4 - .3, ['CADA MITAD', '= UN ESTANTE'], 540, Y, 104);
  label(t, K.p4, K.e4 - .3, ['SE CAEN', 'POR LOS HUECOS'], 540, Y, 104); label(t, K.e4, K.p5 - .3, ['TABLITAS', 'DE PISO'], 540, Y, 116);
  label(t, K.p5, K.e5 - .3, ['LA HUMEDAD', 'LA MANCHA'], 540, Y, 104); label(t, K.e5, K.p6 - .3, ['UNA MANO', 'DE BARNIZ'], 540, Y, 108);
  label(t, K.p6, K.e6 - .3, ['PARADA', 'SE PUEDE CAER'], 540, Y, 104); label(t, K.e6, K.felic - .3, ['2 TORNILLOS', 'A LA PARED'], 540, Y, 104);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿En tu casa hay zapatos por todos lados?', ['Sí', 'No'], 1320);
}
