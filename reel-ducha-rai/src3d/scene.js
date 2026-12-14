// ================= RAI TÉCNICO · DUCHA SIN PRESIÓN (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · si la presión es baja en toda la casa, consulta a un plomero';
const KEYS = ['sarro', 'regadera', 'huequitos', 'vinagre', 'bolsa', 'cepillo', 'aireador', 'lavamanos', 'llave', 'paso', 'plomero', 'minerales'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero con los'), sarro: Q('Es el sarro'), e1: Q('Entonces llenas'), rato: Q('y la dejas'), p2: Q('Pero algunos'), e2: Q('Entonces los frotas'), abres: Q('y abres el'), p3: Q('Pero en el lavamanos'), e3: Q('Entonces desenroscas'), limp: Q('y lo limpias'), p4: Q('Pero y si'), e4: Q('Entonces el problema'), rev: Q('Revisa que'), plom: Q('llama a un'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 12, 9, 8, '#cfe8f0', '#ffffff', 0xe8e1d4);
const HX = 1.2, HY = 5.4, HZ = -3.2;
const STEEL = lp(0xc8ccd2, { metalness: .75, roughness: .25 });
// ---------- regadera ----------
{ const arm = cyl(.07, .07, 1.3, STEEL, 10); arm.rotation.x = Math.PI / 2 - .35; arm.position.set(HX, HY + .25, HZ - .62); add(arm); }
const HEAD = add(new THREE.Group()); HEAD.position.set(HX, HY, HZ);
{ const d = cyl(.62, .45, .3, STEEL, 28); HEAD.add(d); }
const FACE = canvasTex(160, 160); const FACEM = M(new THREE.CircleGeometry(.58, 32), new THREE.MeshBasicMaterial({ map: FACE.tx, toneMapped: false }), false); FACEM.rotation.x = Math.PI / 2; FACEM.position.y = -.16; HEAD.add(FACEM);
const HOLES = []; for (let r = 0; r < 4; r++) { const n = r === 0 ? 1 : r * 7; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r; HOLES.push([80 + Math.cos(a) * r * 17, 80 + Math.sin(a) * r * 17, (i * 7 + r * 3) % 10]); } }
function drawFace(scale, stuck) { const x = FACE.x; x.fillStyle = '#b8bcc4'; x.fillRect(0, 0, 160, 160); HOLES.forEach(([hx, hy, k]) => { const blocked = k / 10 < scale; const hard = k / 10 < stuck; x.fillStyle = '#2a2d35'; x.beginPath(); x.arc(hx, hy, 4.5, 0, 7); x.fill(); if (blocked || hard) { x.fillStyle = '#f4f1e6'; x.beginPath(); x.arc(hx, hy, 7, 0, 7); x.fill(); x.fillStyle = 'rgba(200,190,160,.8)'; x.beginPath(); x.arc(hx + 2, hy + 1, 3, 0, 7); x.fill(); } }); FACE.tx.needsUpdate = true; }
const SPRAY = parts(70, new THREE.MeshBasicMaterial({ color: 0x5aa8f0 }), .045, new THREE.BoxGeometry(.03, .22, .03));
const BAG = add(sph(.95, lp(0xfff4c2, { transparent: true, opacity: .45, roughness: .1, depthWrite: false }), 20)); BAG.scale.set(1, .85, 1);
const VIN = add(sph(.9, lp(0xf2e3a0, { transparent: true, opacity: .35, depthWrite: false }), 18)); VIN.scale.set(1, .45, 1);
const BUB = parts(20, new THREE.MeshBasicMaterial({ color: 0xffffff }), .04);
const BRUSH = add(new THREE.Group()); { const h = box(.12, .08, 1.3, lp(0x35a06a)); const b = box(.14, .14, .34, lp(0xffffff)); b.position.set(0, .1, .45); BRUSH.add(h, b); }
const CRUMB = parts(16, new THREE.MeshBasicMaterial({ color: 0xf4f1e6 }), .05);
// ---------- lavamanos ----------
const SX = 4.2, SZ = -3.4;
{ const ped = cyl(.35, .5, 2.4, lp(0xffffff), 16); ped.position.set(SX, 1.2, SZ); add(ped); const bs = cyl(1, .7, .5, lp(0xffffff, { roughness: .3 }), 24); bs.position.set(SX, 2.65, SZ); add(bs); const fu = cyl(.1, .1, 1.4, lp(0x6b7380, { metalness: .6 }), 10); fu.position.set(SX, 3.55, SZ - .7); add(fu); const fa = cyl(.08, .08, .6, lp(0x6b7380, { metalness: .6 }), 10); fa.rotation.x = Math.PI / 2; fa.position.set(SX, 4.2, SZ - .45); add(fa); }
const AER = add(cyl(.1, .1, .16, lp(0x9aa3b0, { metalness: .6 }), 12)); const AERH = V(SX, 4.12, SZ - .17);
const CUP = add(cyl(.3, .26, .4, lp(0xdff4ff, { transparent: true, opacity: .5 }), 16)); CUP.position.set(SX + .5, 3.2, SZ + .3);
const TAPW = parts(20, new THREE.MeshBasicMaterial({ color: 0x5aa8f0 }), .04);
// ---------- llave de paso ----------
const VP = add(new THREE.Group()); { const p = cyl(.12, .12, 2.4, lp(0x9aa3b0), 10); p.rotation.z = Math.PI / 2; const b = cyl(.2, .2, .3, lp(0xd8b03a, { metalness: .6 }), 12); b.rotation.x = Math.PI / 2; const h = rbox(.7, .14, .1, .03, lp(0xe0533d)); h.position.z = .2; VP.add(p, b, h); VP.userData.h = h; } VP.position.set(-3.6, 1.4, -4.3);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const WIDE = [[3, 4.6, 9.6], [2.4, 4.4, 8.4], [1.4, 3.2, -2.4], [1.4, 3.2, -2.4]], FACEV = [[2, 3.2, -1.4], [1.8, 3.4, -1.6], [HX, HY, HZ], [HX, HY, HZ]], SPR = [[2.8, 3.8, 3.4], [2.4, 3.6, 2.6], [HX, 3.6, HZ], [HX, 3.6, HZ]], SINKV = [[5.4, 4.6, .2], [5.1, 4.5, -.4], [SX, 3.7, SZ - .3], [SX, 3.7, SZ - .3]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.sarro - .3, ...SPR],
  [K.sarro - .3, K.e1 - .3, ...FACEV],
  [K.e1 - .3, K.p2 - .3, [3.4, 5.2, 1.8], [3, 5, 1.2], [HX, HY - .6, HZ], [HX, HY - .6, HZ]],
  [K.p2 - .3, K.abres - .3, ...FACEV],
  [K.abres - .3, K.p3 - .3, ...SPR],
  [K.p3 - .3, K.p4 - .3, ...SINKV],
  [K.p4 - .3, K.rev - .3, ...WIDE],
  [K.rev - .3, K.felic - .3, [-1.6, 2.6, -.6], [-2, 2.4, -1.2], [-3.6, 1.4, -4.3], [-3.6, 1.4, -4.3]],
  [K.felic - .3, END, [2.4, 4.4, 8.4], [3, 4.8, 10], [1.4, 3.2, -2.4], [1.4, 3.2, -2.4]]
];
function animWorld(t) {
  sunAt(0, 0, -2, 12);
  // sarro: crece; el vinagre lo suelta; el cepillo quita el resto
  const grow = Math.min(1, P(t, K.p1, 4)); const vin = P(t, K.rato, 1.5); const brush = P(t, K.e2 + .3, 2); const scale = grow * (1 - vin) * .7 + (t < K.p1 ? 0 : 0); const stuck = t > K.rato ? .35 * (1 - brush) : 0;
  drawFace(t > K.felic - 2 ? 0 : scale, stuck);
  // chorro
  const allWeak = inn(t, K.p4 - .3, K.rev + 1.6); const open = t > K.rev + 1.6; const blockFrac = allWeak ? .8 : Math.max(scale, stuck);
  const run = !inn(t, K.e1 - .2, K.abres - .2) && t < K.p3 - .3 || inn(t, K.p4 - .3, K.felic + 9) && !inn(t, K.p3, K.p4 - .3);
  const nOn = Math.round(70 * (1 - blockFrac * .9)), tilt = blockFrac > .3 ? .5 : 0;
  for (let i = 0; i < 70; i++) { const ph = (t * 1.6 + i * .137) % 1; const a = i * 2.399, r = Math.sqrt((i % 23) / 23) * .5; const sp = .1 + (1 - blockFrac) * .35; setP(SPRAY, i, HX + Math.cos(a) * (r + ph * sp) + tilt * ph * (i % 3 === 0 ? 1.2 : -.3), HY - .25 - ph * 4.2, HZ + Math.sin(a) * (r + ph * sp), run && i < nOn, 1); } SPRAY.instanceMatrix.needsUpdate = true;
  // bolsa de vinagre
  const bag = inn(t, K.e1 + .3, K.p2 - .2); const bk = P(t, K.e1 + .3, .8); BAG.visible = VIN.visible = bag; BAG.position.set(HX, HY - .1, HZ); BAG.scale.set(bk, .85 * bk, bk); VIN.position.set(HX, HY - .45, HZ); VIN.scale.set(bk, .45 * bk, bk);
  for (let i = 0; i < 20; i++) { const ph = (t * .6 + i / 20) % 1; setP(BUB, i, HX + Math.sin(i * 3) * .5, HY - .7 + ph * .5, HZ + Math.cos(i * 2) * .5, bag && bk > .9, 1); } BUB.instanceMatrix.needsUpdate = true;
  // cepillo
  BRUSH.visible = inn(t, K.e2, K.abres + .2); BRUSH.position.set(HX + Math.sin(t * 10) * .35, HY - .3, HZ + .3 + Math.cos(t * 7) * .2); BRUSH.rotation.set(-.3, 0, 0);
  for (let i = 0; i < 16; i++) { const ph = (t * 1.2 + i / 16) % 1; setP(CRUMB, i, HX + Math.sin(i * 2) * .4, HY - .3 - ph * 3, HZ + Math.cos(i) * .3, inn(t, K.e2 + .3, K.p3 - .3), 1); } CRUMB.instanceMatrix.needsUpdate = true;
  // lavamanos: aireador
  const aOff = P(t, K.e3 + .3, .8) * (1 - P(t, K.p4 - 1.2, .6)); AER.position.copy(AERH.clone().lerp(V(SX + .5, 3.3, SZ + .3), aOff)); AER.rotation.y = t * (inn(t, K.e3, K.e3 + 1.2) ? 8 : 0);
  const sinkOn = inn(t, K.p3 - .3, K.e3 + .2) || inn(t, K.p4 - 1.2, K.felic + 9); const sinkWeak = inn(t, K.p3 - .3, K.e3 + .2) || allWeak;
  for (let i = 0; i < 20; i++) { const ph = (t * 1.8 + i / 20) % 1; setP(TAPW, i, SX + Math.sin(i * 5) * (sinkWeak ? .01 : .04), 4.03 - ph * 1.3, SZ - .17, sinkOn && (sinkWeak ? i % 4 === 0 : true), 1); } TAPW.instanceMatrix.needsUpdate = true;
  CUP.visible = inn(t, K.e3, K.p4);
  // llave de paso
  VP.userData.h.rotation.z = t > K.rev + .4 ? -Math.PI / 2 * (1 - P(t, K.rev + .4, .8)) : -Math.PI / 2 * .6;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.p4, K.p4 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3 || inn(t, K.p4 - .3, K.rev - .3); const valve = inn(t, K.rev - .3, K.felic - .3);
  if (wide) { RAI.position.set(-.4, 0, -.2); RAI.rotation.y = .5; } else if (valve) { RAI.position.set(-1.4, 0, -3.4); RAI.rotation.y = -.6; } else { RAI.position.set(-1.8, 0, -1.4); RAI.rotation.y = .5; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 1290;
  label(t, .3, K.p1 - .3, ['BUEN', 'CHORRO'], 540, 1060, 110);
  label(t, K.p1, K.sarro - .2, ['FLOJA', 'Y TORCIDA'], 540, 1060, 104); label(t, K.sarro, K.e1 - .3, ['ES EL', 'SARRO'], 540, Y, 110);
  label(t, K.e1, K.p2 - .3, ['BOLSA CON', 'VINAGRE BLANCO'], 540, Y, 92);
  label(t, K.p2, K.e2 - .3, ['ALGUNOS SIGUEN', 'TAPADOS'], 540, Y, 92); label(t, K.e2, K.p3 - .3, ['CEPILLO DE', 'DIENTES VIEJO'], 540, Y, 96);
  label(t, K.p3, K.e3 - .3, ['¿EL LAVAMANOS', 'TAMBIÉN?'], 540, 1060, 96); label(t, K.e3, K.p4 - .3, ['LIMPIA EL', 'AIREADOR'], 540, 1060, 104);
  label(t, K.p4, K.rev - .3, ['¿FLOJA EN', 'TODA LA CASA?'], 540, 1060, 96); label(t, K.rev, K.plom - .2, ['LLAVE DE PASO', 'ABIERTA COMPLETA'], 540, 420, 86);
  label(t, K.plom, K.felic - .3, ['SI SIGUE:', 'PLOMERO'], 540, 420, 104);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu ducha sale floja?', ['Sí', 'No'], 1320);
}
