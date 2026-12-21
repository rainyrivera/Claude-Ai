// ================= RAI TÉCNICO · PISO DE CONCRETO EN EL PATIO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · para pisos de carros o mucho peso, consulta a un ingeniero';
const KEYS = ['lodazal', 'concreto', 'grava', 'compactas', 'formaletas', 'malla', 'acero', 'caída', 'centímetro', 'diez', 'cuartea', 'mojas', 'siete', 'raja'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero cada vez'), e1: Q('Entonces haces'), prim: Q('Primero sacas'), p2: Q('Pero si echas'), raja: Q('la tierra se'), e2: Q('Entonces echas una'), comp: Q('y la compactas'), p3: Q('Pero el concreto solo'), e3: Q('Entonces pones formaletas'), malla: Q('y una malla'), p4: Q('Pero si lo dejas'), e4: Q('Entonces le das'), echas: Q('y echas unos'), p5: Q('Pero con el sol'), e5: Q('Entonces lo mojas'), siete: Q('durante siete'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const TOP = .4, PW = 6, PD = 4;
// ---------- terreno alrededor (con hueco para el patio) ----------
{ const g = lp(0x7cc46a); [[0, -PD / 2 - 3, 20, 6], [0, PD / 2 + 3, 20, 6], [-PW / 2 - 4, 0, 8, PD], [PW / 2 + 4, 0, 8, PD]].forEach(([x, z, w, d]) => { const b = box(w, TOP, d, g); b.position.set(x, TOP / 2, z); add(b); }); }
// casa al fondo
{ const tx = tileTex('#f3dfc4', '#ffffff'); tx.repeat.set(3, 1); const w = M(new THREE.BoxGeometry(14, 5, .4), new THREE.MeshStandardMaterial({ map: tx, roughness: .8 })); w.position.set(0, TOP + 2.5, -PD / 2 - 1.4); add(w); const d = box(1.4, 2.6, .1, lp(0x8a5a2c)); d.position.set(-1.6, TOP + 1.3, -PD / 2 - 1.18); add(d); const win = box(1.8, 1.2, .1, lp(0x9fd3f5)); win.position.set(2.4, TOP + 2.2, -PD / 2 - 1.18); add(win); const st = box(1.8, .3, .8, lp(0xb9bcc2)); st.position.set(-1.6, TOP + .15, -PD / 2 - .8); add(st); }
tree(-8, -4, 1.2); tree(8.5, -3.5, 1); tree(9, 4, .9);
// tierra del patio
const DIRT = add(box(PW, 1, PD, lp(0x8a5a32, { roughness: 1 })));
const LUMPS = []; for (let i = 0; i < 18; i++) { const l = add(sph(.12 + (i % 3) * .05, lp(0x7a4a28, { roughness: 1 }), 8)); l.scale.y = .4; l.userData.p = V(-2.6 + (i * 1.37) % 5.2, 0, -1.7 + (i * .77) % 3.4); LUMPS.push(l); }
const MUD = [[-1.2, .4, 1.1], [1.4, -.6, .8], [.2, 1, .7]].map(([x, z, r]) => { const m = add(cyl(r, r, .02, lp(0x4a3018, { roughness: .2, metalness: .1 }), 22)); m.position.set(x, 0, z); m.scale.z = .6; return m; });
const ROOTS = parts(30, new THREE.MeshBasicMaterial({ color: 0x5a3a1c }), .07);
const PILE = add(cyl(.2, 1.1, .8, lp(0x8a5a32, { roughness: 1 }), 14)); PILE.position.set(PW / 2 + 2.2, TOP, 1.4);
// grava
const GRAV = add(box(PW, 1, PD, lp(0x9aa3b0, { roughness: 1 })));
const STONES = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.06, 0), lp(0x7d8591), 160); add(STONES); { const d = new THREE.Object3D(); for (let i = 0; i < 160; i++) { d.position.set(-PW / 2 + .2 + ((i * 1.618) % 1) * (PW - .4), 0, -PD / 2 + .2 + ((i * .7548) % 1) * (PD - .4)); d.rotation.set(i, i * 2, 0); d.scale.setScalar(.7 + (i % 5) * .15); d.updateMatrix(); STONES.setMatrixAt(i, d.matrix); } }
const TAMP = add(new THREE.Group()); { const b = box(.7, .12, .8, lp(0x2a2d35)); b.position.y = .06; const e = rbox(.5, .45, .5, .05, lp(0xffb020)); e.position.y = .4; const h1 = cyl(.04, .04, 1.4, lp(0x1d1f25), 6); h1.rotation.z = .9; h1.position.set(-.55, .85, 0); const h2 = cyl(.04, .04, .6, lp(0x1d1f25), 6); h2.rotation.x = Math.PI / 2; h2.position.set(-1.1, 1.25, 0); TAMP.add(b, e, h1, h2); }
// losa "mala" que se raja
const BADSLAB = add(box(PW, .18, PD, lp(0xb9bcc2)));
function crackTex(sd, col = '#2a2d35', lw = 6) { return texPlane(PW, PD, 300, 200, (x, w, h) => { let s = sd; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; for (let k = 0; k < 5; k++) { x.beginPath(); let px = r() * w, py = r() * h; x.moveTo(px, py); for (let i = 0; i < 6; i++) { px += (r() - .5) * 90; py += (r() - .5) * 90; x.lineTo(px, py); } x.stroke(); } }); }
const CR1 = add(crackTex(7, '#1d1f25', 7)); CR1.rotation.x = -Math.PI / 2;
// formaletas
const FORMS = [[0, -PD / 2 - .05, PW + .2, .1], [0, PD / 2 + .05, PW + .2, .1], [-PW / 2 - .05, 0, .1, PD], [PW / 2 + .05, 0, .1, PD]].map(([x, z, w, d], i) => { const b = add(box(w, .45, d, lp(0xc49a6c))); b.userData.p = V(x, 0, z); return b; });
const STAKES = []; for (let i = 0; i < 8; i++) { const s = add(box(.08, .6, .08, lp(0x8a5a2c))); STAKES.push(s); }
// malla de acero sobre dados
const MESH = add(new THREE.Group()); { const st = lp(0x6b7380, { metalness: .7, roughness: .4 }); for (let i = 0; i <= 12; i++) { const r = cyl(.015, .015, PD - .3, st, 5); r.rotation.x = Math.PI / 2; r.position.x = -PW / 2 + .25 + i * (PW - .5) / 12; MESH.add(r); } for (let j = 0; j <= 8; j++) { const r = cyl(.015, .015, PW - .5, st, 5); r.rotation.z = Math.PI / 2; r.position.z = -PD / 2 + .2 + j * (PD - .4) / 8; MESH.add(r); } for (let i = 0; i < 6; i++) { const d = box(.12, .08, .12, lp(0x9aa3b0)); d.position.set(-2 + (i % 3) * 2, -.05, -1 + Math.floor(i / 3) * 2); MESH.add(d); } }
// losa buena
const SLAB = add(box(PW, 1, PD, lp(0xc4c7cc, { roughness: .6 })));
const CR2 = add(crackTex(19, '#8a8f98', 3)); CR2.rotation.x = -Math.PI / 2;
const WET = add(box(PW, .01, PD, lp(0x8a8f98, { roughness: .15, metalness: .2, transparent: true, opacity: .6 })));
const ARROW = add(new THREE.Group()); { const s = cyl(.06, .06, 2.4, lp(0x35d39a), 8); s.rotation.x = Math.PI / 2; const h = M(new THREE.ConeGeometry(.18, .4, 10), lp(0x35d39a)); h.rotation.x = Math.PI / 2; h.position.z = 1.3; ARROW.add(s, h); }
// mezcladora + chorro
const MIX = add(new THREE.Group()); { const d = cyl(.6, .45, 1.3, lp(0xff7a1a), 16); d.rotation.z = 1.1; const st = box(.2, 1.2, .2, lp(0x2a2d35)); st.position.set(.4, -.7, 0); MIX.add(d, st); MIX.userData.d = d; } MIX.position.set(-PW / 2 - 1.6, TOP + 1.4, 1.4);
const POUR = parts(30, new THREE.MeshBasicMaterial({ color: 0x9aa0a8 }), .09);
const RAIN = parts(90, new THREE.MeshBasicMaterial({ color: 0x6f9fe0 }), .03, new THREE.BoxGeometry(.03, .5, .03));
const HOSE = parts(30, new THREE.MeshBasicMaterial({ color: 0x5aa8f0 }), .05);
const SUNB = add(sph(1.1, new THREE.MeshBasicMaterial({ color: 0xffd23a }))); SUNB.position.set(9, 12, -12);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const WIDE = [[6, 5.6, 9.4], [5.2, 5, 8.2], [0, .6, -.4], [0, .6, -.4]], LOW = [[3.6, 2.2, 4.4], [3, 2, 3.8], [0, .3, 0], [0, .3, 0]], TOPV = [[1, 7.4, 5.2], [.6, 7, 4.6], [0, .3, 0], [0, .3, 0]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.e1 - .3, ...LOW],
  [K.e1 - .3, K.p2 - .3, ...WIDE],
  [K.p2 - .3, K.e2 - .3, ...LOW],
  [K.e2 - .3, K.p3 - .3, [-3.6, 2.4, 4.2], [-3, 2.2, 3.6], [0, .3, 0], [0, .3, 0]],
  [K.p3 - .3, K.p4 - .3, ...TOPV],
  [K.p4 - .3, K.p5 - .3, [7, 2.2, 1.4], [6.2, 2.4, 2.6], [0, .4, 0], [0, .4, 0]],
  [K.p5 - .3, K.felic - .3, ...LOW],
  [K.felic - .3, END, [5.2, 5, 8.2], [6.4, 5.8, 10], [0, .6, -.4], [0, .6, -.4]]
];
function setLayer(m, y0, y1) { const h = Math.max(.002, y1 - y0); m.scale.y = h; m.position.y = y0 + h / 2; }
function animWorld(t) {
  sunAt(0, 0, 0, 12);
  // excavación
  const dig = P(t, K.prim, 2.4); const dTop = lerp(TOP, .12, dig); setLayer(DIRT, 0, dTop);
  LUMPS.forEach((l, i) => { l.visible = dig < .3; l.position.set(l.userData.p.x, dTop, l.userData.p.z); });
  const rainOn = inn(t, K.p1 - .3, K.e1 - .3); MUD.forEach(m => { m.visible = inn(t, K.p1 + .6, K.e1 + 1) && dig < .1; m.position.y = dTop + .01; m.scale.x = Math.min(1, P(t, K.p1 + .6, 1.5)) + .01; });
  for (let i = 0; i < 90; i++) { const ph = (t * .9 + i * .618) % 1; setP(RAIN, i, ((i * 37) % 160) / 10 - 8, 12 - ph * 12, ((i * 53) % 120) / 10 - 6, rainOn, 1); } RAIN.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.3 + i / 30) % 1; const sx = -2 + (i % 6) * .8, sz = -1.2 + Math.floor(i / 6) * .6; setP(ROOTS, i, lerp(sx, PW / 2 + 2.2, ph), dTop + Math.sin(ph * Math.PI) * 1.6, lerp(sz, 1.4, ph), inn(t, K.prim + .2, K.prim + 2.4), 1, ph * 6); } ROOTS.instanceMatrix.needsUpdate = true;
  PILE.scale.set(1, Math.max(.01, dig), 1); PILE.visible = dig > 0; PILE.position.y = TOP;
  // losa mala que se raja (demostración)
  const bad = inn(t, K.p2 + .2, K.e2 - .2); BADSLAB.visible = bad; setLayer(BADSLAB, dTop, dTop + .18); const sink = P(t, K.raja, .6); BADSLAB.rotation.z = bad ? sink * .03 : 0; CR1.visible = bad && t > K.raja + .3; CR1.position.y = dTop + .19;
  // grava + compactar
  const gv = P(t, K.e2 + .3, 1.2); const gTop = dTop + .1 * gv + .002; setLayer(GRAV, dTop, gTop); GRAV.visible = gv > 0;
  const comp = P(t, K.comp, 2.6); STONES.visible = gv > 0; STONES.position.y = gTop + .02 - comp * .03; STONES.scale.y = 1 - comp * .5;
  TAMP.visible = inn(t, K.comp - .2, K.p3 - .1); TAMP.position.set(-2.4 + ((t * .9) % 4.8), gTop + Math.abs(Math.sin(t * 30)) * .03, Math.sin(t * .6) * 1.2);
  // formaletas + malla
  FORMS.forEach((f, i) => { const k = P(t, K.e3 + .2 + i * .3, .6); f.visible = k > 0; f.position.set(f.userData.p.x, gTop + .2 + (1 - eout(k)) * 2, f.userData.p.z); });
  STAKES.forEach((s, i) => { const f = FORMS[i % 4]; const off = i < 4 ? -1 : 1; s.visible = f.visible; s.position.set(f.userData.p.x + (i % 4 < 2 ? off * 2 : (f.userData.p.x > 0 ? .12 : -.12)), gTop + .15, f.userData.p.z + (i % 4 < 2 ? (f.userData.p.z > 0 ? .12 : -.12) : off * 1.4)); });
  const mk = P(t, K.malla + .2, .8); MESH.visible = mk > 0; MESH.position.y = gTop + .1 + (1 - eout(mk)) * 1.5;
  // pendiente + vaciado
  const pour = P(t, K.echas + .2, 2.4); const sTop = gTop + .25 * pour + .002; setLayer(SLAB, gTop, sTop); SLAB.visible = pour > 0; SLAB.rotation.x = pour > 0 ? .012 : 0;
  ARROW.visible = inn(t, K.e4, K.p5 - .3); ARROW.position.set(0, TOP + .7, 0); ARROW.rotation.y = 0;
  MIX.visible = inn(t, K.echas - .6, K.p5); MIX.userData.d.rotation.x = t * 3;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.5 + i / 30) % 1; setP(POUR, i, lerp(-PW / 2 - 1.2, -PW / 2 + .6 + pour * 4.6, ph), TOP + 1.2 - ph * 1.1 + Math.sin(ph * Math.PI) * .3, 1.4 - ph * (1.4 - Math.sin(i) * 1.2), inn(t, K.echas + .1, K.echas + 2.6), 1); } POUR.instanceMatrix.needsUpdate = true;
  // sol y cuarteo; mojar 7 días
  const crack = inn(t, K.p5 + .8, K.e5 + 1.6); CR2.visible = crack; CR2.position.y = sTop + .03; CR2.material.opacity = Math.min(1, P(t, K.p5 + .8, 1)) * (1 - P(t, K.e5 + .4, 1.2));
  SUNB.visible = true; SUNB.scale.setScalar(inn(t, K.p5, K.e5) ? 1.6 + Math.sin(t * 6) * .1 : 1);
  const day = inn(t, K.e5, K.felic - .3) ? Math.floor(P(t, K.e5 + .2, K.felic - K.e5 - .8) * 7) : -1;
  const hoseOn = inn(t, K.e5 + .2, K.felic - .4) && ((t * 1.5) % 1) < .7; WET.visible = t > K.e5 + .4 && t < K.felic + 9; WET.position.y = sTop + .015;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.6 + i / 30) % 1; const sweep = Math.sin(t * 1.3) * 2.4; setP(HOSE, i, 3.6 - ph * (3.6 - sweep), TOP + 1.4 + Math.sin(ph * Math.PI) * .8 - ph * 1.2, 1.8 - ph * 1.6 + Math.cos(i) * .2, hoseOn, 1); } HOSE.instanceMatrix.needsUpdate = true;
  window.__DAY = day;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.raja, K.raja + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3; const hose = inn(t, K.e5, K.felic - .3);
  if (wide) { RAI.position.set(1.7, t > K.felic - .3 ? .47 : TOP, -.9); RAI.rotation.y = -.3; } else if (hose) { RAI.position.set(4.2, TOP, 2.2); RAI.rotation.y = -1.2; } else { RAI.position.set(-PW / 2 - 1.4, TOP, -1.2); RAI.rotation.y = .9; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['PATIO DE', 'TIERRA'], 540, Y, 110);
  label(t, K.p1, K.e1 - .3, ['LLUEVE =', 'LODAZAL'], 540, Y, 110);
  label(t, K.e1, K.p2 - .3, ['SACA TIERRA SUELTA', 'Y RAÍCES'], 540, Y, 84);
  label(t, K.p2, K.e2 - .3, ['CONCRETO DIRECTO', '= SE RAJA'], 540, Y, 88);
  label(t, K.e2, K.p3 - .3, ['GRAVA', 'COMPACTADA'], 540, Y, 104);
  label(t, K.p3, K.malla - .2, ['FORMALETAS', 'DE MADERA'], 540, Y, 100); label(t, K.malla, K.p4 - .3, ['MALLA DE ACERO', 'LEVANTADA'], 540, Y, 92);
  label(t, K.p4, K.echas - .2, ['CAÍDA:', '1 CM POR METRO'], 540, Y, 96); label(t, K.echas, K.p5 - .3, ['10 CM DE', 'CONCRETO'], 540, Y, 104);
  label(t, K.p5, K.e5 - .3, ['EL SOL', 'LO CUARTEA'], 540, Y, 104);
  const d = window.__DAY; label(t, K.e5, K.felic - .3, ['MÓJALO 7 DÍAS', d >= 0 ? 'DÍA ' + (d + 1) : ''], 540, Y, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu patio se llena de lodo?', ['Sí', 'No'], 1320);
}
