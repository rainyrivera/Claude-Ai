// ================= RAI TÉCNICO · DRENAJE FRANCÉS (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · antes de cavar, confirma que no pasen tuberías ni cables';
const KEYS = ['drenaje', 'francés', 'zanja', 'caída', 'geotextil', 'grava', 'tubo', 'huequitos', 'grama', 'mosquitos', 'empozada', 'tela'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero cada vez'), e1: Q('Entonces haces'), abres: Q('Abres una'), p2: Q('Pero si la zanja'), e2: Q('Entonces le das'), p3: Q('Pero con el tiempo'), e3: Q('Entonces forras'), p4: Q('Pero el agua sigue'), e4: Q('Entonces echas grava'), tubo: Q('y encima un'), entra: Q('El agua entra'), p5: Q('Pero ahora tienes'), e5: Q('Entonces cubres'), dobl: Q('doblas la'), grama: Q('y pones la grama'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const TOP = .9, TL = 8, TW = 1, X0 = -3.5, X1 = 4.5, DEP = .75;
const GRASS = lp(0x6fbf5c), DIRTM = lp(0x8a5a32, { roughness: 1 });
// ---------- terreno (con franja para la zanja) ----------
function block(x0, x1, z0, z1, h, top = GRASS) { const g = add(new THREE.Group()); const d = box(x1 - x0, h - .08, z1 - z0, DIRTM); d.position.y = (h - .08) / 2; const s = box(x1 - x0, .08, z1 - z0, top); s.position.y = h - .04; g.add(d, s); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); return g; }
block(-10, 10, -8, -TW / 2, TOP); block(-10, 10, TW / 2, 8, TOP); block(-10, X0, -TW / 2, TW / 2, TOP); block(X1, 10, -TW / 2, TW / 2, TOP - .85, lp(0x9aa3b0));
// cuneta (salida, más baja)
const DITCH = add(box(2.4, .05, 8, lp(0x9aa3b0))); DITCH.position.set(X1 + 1.6, TOP - .85, 0);
// casa
{ const tx = tileTex('#f3dfc4', '#ffffff'); tx.repeat.set(3, 1); const w = M(new THREE.BoxGeometry(8, 4.5, 3), new THREE.MeshStandardMaterial({ map: tx, roughness: .8 })); w.position.set(-6, TOP + 2.25, -5); add(w); const r = box(8.6, .3, 3.6, lp(0xd5402b)); r.position.set(-6, TOP + 4.6, -5); add(r); const d = box(1.2, 2.2, .1, lp(0x8a5a2c)); d.position.set(-4.4, TOP + 1.1, -3.45); add(d); }
tree(6, -5, 1.1); tree(-9, 3, 1);
// charco + mosquitos
const POOL = add(cyl(1.8, 1.8, .03, lp(0x3a8fe0, { transparent: true, opacity: .8, roughness: .1 }), 32)); POOL.position.set(X0 - 1.2, TOP + .02, -1.6); POOL.scale.z = .7;
const MOS = parts(14, new THREE.MeshBasicMaterial({ color: 0x14161c }), .04, new THREE.BoxGeometry(.14, .05, .05));
const RAIN = parts(100, new THREE.MeshBasicMaterial({ color: 0x6f9fe0 }), .03, new THREE.BoxGeometry(.03, .5, .03));
// ---------- zanja (grupo inclinado: más honda al final) ----------
const TR = add(new THREE.Group()); TR.position.set((X0 + X1) / 2, 0, 0);
const FILL = box(TL, 1, TW, DIRTM); TR.add(FILL);                         // tierra que se saca
const FILLG = box(TL, .08, TW, GRASS); TR.add(FILLG);
const FAB = new THREE.Group(); { const fm = lp(0xeeeeee, { roughness: 1, side: THREE.DoubleSide }); const b = box(TL, .02, TW - .02, fm); b.position.y = TOP - DEP + .01; const s1 = box(TL, DEP, .02, fm); s1.position.set(0, TOP - DEP / 2, -TW / 2 + .02); const s2 = s1.clone(); s2.position.z = TW / 2 - .02; FAB.add(b, s1, s2); } TR.add(FAB);
const G1 = box(TL - .1, 1, TW - .06, lp(0x9aa3b0, { roughness: 1 })); TR.add(G1);
const PIPE = new THREE.Group(); { const p = cyl(.16, .16, TL - .2, lp(0x2a2d35, { roughness: .6 }), 16); p.rotation.z = Math.PI / 2; PIPE.add(p); for (let i = 0; i < 24; i++) { const h = sph(.035, lp(0xffffff), 6); h.position.set(-TL / 2 + .4 + i * .32, (i % 2 ? .1 : -.1), .15); PIPE.add(h); } } TR.add(PIPE);
const G2 = box(TL - .1, 1, TW - .06, lp(0x8f97a3, { roughness: 1 })); TR.add(G2);
const LID = box(TL, .02, TW - .02, lp(0xeeeeee, { roughness: 1 })); TR.add(LID);
const SOD = box(TL, .1, TW, GRASS); TR.add(SOD);
const STONES = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.07, 0), lp(0x7d8591), 120); TR.add(STONES); { const d = new THREE.Object3D(); for (let i = 0; i < 120; i++) { d.position.set(-TL / 2 + .2 + ((i * 1.618) % 1) * (TL - .4), 0, -TW / 2 + .12 + ((i * .7548) % 1) * (TW - .24)); d.rotation.set(i, i * 2, 0); d.scale.setScalar(.7 + (i % 5) * .15); d.updateMatrix(); STONES.setMatrixAt(i, d.matrix); } }
const ARROW = new THREE.Group(); { const s = cyl(.06, .06, TL - 1.5, lp(0x35d39a), 8); s.rotation.z = Math.PI / 2; const h = M(new THREE.ConeGeometry(.2, .45, 10), lp(0x35d39a)); h.rotation.z = -Math.PI / 2; h.position.x = (TL - 1.5) / 2 + .2; ARROW.add(s, h); } TR.add(ARROW);
const DIG = parts(26, new THREE.MeshBasicMaterial({ color: 0x7a4a28 }), .08);
const FLOW = parts(30, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .07);
const SHOVEL = add(new THREE.Group()); { const h = cyl(.04, .04, 1.4, lp(0x8a5a2c), 6); h.position.y = .7; const b = box(.3, .35, .04, lp(0x9aa3b0, { metalness: .6 })); SHOVEL.add(h, b); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
function lay(m, y0, y1) { const h = Math.max(.002, y1 - y0); m.scale.y = h; m.position.y = y0 + h / 2; }
// ---------- tomas ----------
const WIDE = [[7, 7.4, 10], [6, 6.6, 8.8], [-.6, .6, -.6], [-.6, .6, -.6]], CUT = [[1.3, 2.5, 1.9], [1.1, 2.4, 1.6], [.4, .62, -.2], [.8, .62, -.2]], ALONG = [[-6.4, 4.4, 3.8], [-5.8, 4, 3.4], [2, TOP - .7, 0], [2, TOP - .7, 0]], OUT = [[8, 4, 4.6], [7.4, 3.8, 4], [3, TOP - .7, 0], [3, TOP - .7, 0]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.e1 - .3, [-1.6, 3.4, 3.4], [-2, 3, 2.6], [X0 - 1.2, TOP, -1.6], [X0 - 1.2, TOP, -1.6]],
  [K.e1 - .3, K.p2 - .3, ...WIDE],
  [K.p2 - .3, K.p3 - .3, ...ALONG],
  [K.p3 - .3, K.p4 - .3, ...CUT],
  [K.p4 - .3, K.entra - .3, ...CUT],
  [K.entra - .3, K.p5 - .3, ...OUT],
  [K.p5 - .3, K.felic - .3, ...CUT],
  [K.felic - .3, END, [6, 6.6, 8.8], [7.2, 7.6, 10.6], [-.6, .6, -.6], [-.6, .6, -.6]]
];
function animWorld(t) {
  sunAt(0, 0, 0, 14);
  const B = TOP - DEP; // fondo local de la zanja
  TR.rotation.z = -.05 * P(t, K.e2 + .2, 1.2);
  // excavar
  const dig = P(t, K.abres, 3.2) ; const fTop = lerp(TOP, B, dig); lay(FILL, B - .001, Math.min(fTop, TOP - .07)); FILL.visible = dig < .999; FILLG.visible = dig < .05; FILLG.position.y = TOP - .03;
  for (let i = 0; i < 26; i++) { const ph = (t * 1.2 + i / 26) % 1; setP(DIG, i, lerp(X0 + (i % 8) * 1, X0 + (i % 8) * 1 + .3, ph), fTop + Math.sin(ph * Math.PI) * 1.4, lerp(0, -1.3, ph), inn(t, K.abres, K.abres + 3.2), 1, ph * 5); } DIG.instanceMatrix.needsUpdate = true;
  SHOVEL.visible = inn(t, K.abres - .2, K.p2 - .2); SHOVEL.position.set(X0 + .6 + dig * 7.4, fTop + .2 + Math.abs(Math.sin(t * 5)) * .3, .1); SHOVEL.rotation.z = Math.sin(t * 5) * .4;
  ARROW.visible = inn(t, K.e2 + .2, K.p3 - .2); ARROW.position.set(-.3, B + .3, 0);
  // tela, grava, tubo, cubrir
  const fab = P(t, K.e3 + .3, 1); FAB.visible = fab > 0; FAB.scale.set(Math.max(.01, fab), 1, 1); FAB.position.x = -TL / 2 * (1 - fab);
  const g1 = P(t, K.e4 + .3, 1.2); G1.visible = g1 > 0; lay(G1, B + .02, B + .02 + .18 * g1);
  const pk = P(t, K.tubo + .2, .8); PIPE.visible = pk > 0; PIPE.position.set(0, B + .38 + (1 - eout(pk)) * 1.6, 0);
  const g2 = P(t, K.e5 + .3, 1.4); G2.visible = g2 > 0; lay(G2, B + .2, B + .2 + .42 * g2);
  STONES.visible = g1 > 0; STONES.position.y = g2 > 0 ? B + .2 + .42 * g2 + .02 : B + .2 + .02;
  const lid = P(t, K.dobl + .2, .8); LID.visible = lid > 0; LID.scale.x = Math.max(.01, lid); LID.position.set(-TL / 2 * (1 - lid), B + .64, 0);
  const sod = P(t, K.grama + .2, 1); SOD.visible = sod > 0; SOD.position.y = B + .66 + .05 + (1 - eout(sod)) * 1; SOD.scale.y = 1;
  // agua: charco, lluvia y flujo por el tubo
  const working = t > K.entra - .2; const pool = inn(t, 0, K.p1 - .3) ? .25 : t < K.entra ? Math.min(1, P(t, K.p1 + .4, 2)) : 1 - P(t, K.entra, 3); POOL.visible = pool > .02; POOL.scale.set(Math.max(.05, pool), 1, Math.max(.05, pool) * .7);
  const rainOn = inn(t, K.p1 - .3, K.e1 - .3) || inn(t, K.entra - .3, K.p5 - .3) || t > K.felic - .3; for (let i = 0; i < 100; i++) { const ph = (t * .9 + i * .618) % 1; setP(RAIN, i, ((i * 37) % 180) / 10 - 9, 12 - ph * 12, ((i * 53) % 140) / 10 - 7, rainOn, 1); } RAIN.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) { const a = t * (1.6 + (i % 4) * .3) + i * 1.7; setP(MOS, i, X0 - 1.2 + Math.cos(a) * 1.4, TOP + .5 + Math.sin(a * 1.5) * .4, -1.6 + Math.sin(a) * .9, inn(t, K.p1 + 1, K.e1 + 1.5), 1, a); } MOS.instanceMatrix.needsUpdate = true;
  const slopeOK = t > K.e2 + 1.2; for (let i = 0; i < 30; i++) { const ph = (t * (slopeOK ? .5 : .08) + i / 30) % 1; const xl = -TL / 2 + .3 + ph * (TL - .2); const tilt = TR.rotation.z; const lx = xl, ly = (pk > .9 ? B + .38 : B + .08); const wx = TR.position.x + lx * Math.cos(tilt) - ly * Math.sin(tilt), wy = lx * Math.sin(tilt) + ly * Math.cos(tilt); const on = inn(t, K.p2 - .3, K.p3 - .3) || inn(t, K.entra - .3, K.p5); setP(FLOW, i, wx + (ph > .97 ? 1 : 0), wy + .02, Math.sin(i * 3) * .1 + (pk > .9 ? .18 : 0), on && (slopeOK || inn(t, K.p2 - .3, K.e2 + .2) || true), 1); } FLOW.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.p3, K.p3 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3 || inn(t, K.e1 - .3, K.p2 - .3);
  if (wide) { RAI.position.set(1.2, TOP, -2.2); RAI.rotation.y = -.2; } else if (inn(t, K.entra - .3, K.p5 - .3)) { RAI.position.set(3, TOP, -2); RAI.rotation.y = -.6; } else { RAI.position.set(-5.2, TOP, -2.2); RAI.rotation.y = .6; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['PATIO', 'CON GRAMA'], 540, Y, 110);
  label(t, K.p1, K.e1 - .3, ['AGUA EMPOZADA', '+ MOSQUITOS'], 540, Y, 92);
  label(t, K.e1, K.p2 - .3, ['DRENAJE', 'FRANCÉS'], 540, Y, 110);
  label(t, K.p2, K.e2 - .3, ['ZANJA PLANA', '= NO CORRE'], 540, Y, 96); label(t, K.e2, K.p3 - .3, ['DALE', 'CAÍDA'], 540, Y, 110);
  label(t, K.p3, K.e3 - .3, ['LA TIERRA', 'LO TAPA'], 540, Y, 104); label(t, K.e3, K.p4 - .3, ['TELA', 'GEOTEXTIL'], 540, Y, 104);
  label(t, K.p4, K.e4 - .3, ['SIGUE', 'LENTA'], 540, Y, 110); label(t, K.e4, K.p5 - .3, ['GRAVA + TUBO', 'CON HUEQUITOS'], 540, Y, 90);
  label(t, K.p5, K.e5 - .3, ['ZANJA', 'ABIERTA'], 540, Y, 110); label(t, K.e5, K.felic - .3, ['GRAVA, TELA', 'Y GRAMA ENCIMA'], 540, Y, 92);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu patio se inunda cuando llueve?', ['Sí', 'No'], 1320);
}
