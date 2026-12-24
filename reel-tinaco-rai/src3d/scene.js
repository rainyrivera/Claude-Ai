// ================= RAI TÉCNICO · TANQUE ELEVADO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · por el peso, que la base la revise un ingeniero';
const KEYS = ['tanque', 'presión', 'tonelada', 'columnas', 'varillas', 'concreto', 'losa', 'bomba', 'desborda', 'flotador', 'mosquitos', 'tapas', 'ingeniero'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero sale sin'), e1: Q('Entonces subes el'), metro: Q('Cada metro'), p2: Q('Pero un tanque de mil'), e2: Q('Entonces haces cuatro'), losa: Q('y arriba una losa'), p3: Q('Pero ahora el agua'), e3: Q('Entonces pones una bomba'), p4: Q('Pero si la bomba'), e4: Q('Entonces le pones un flotador'), p5: Q('Pero el tanque destapado'), e5: Q('Entonces lo tapas'), lavas: Q('y lo lavas'), ing: Q('Por el peso'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const TX = 1.8, HB = 3, CUT0 = Math.PI * .35, CUTL = Math.PI * 1.3;
// ---------- patio, casa con baño en corte ----------
{ const g = box(40, .2, 40, lp(0x7cc45a)); g.position.y = -.1; add(g); const pad = box(2.2, .06, 2.2, lp(0xb9b2a4)); pad.position.set(TX, .03, 0); add(pad);
  const H = add(new THREE.Group()); const wm = lp(0xf3dfc4); const bw = box(2.6, 2.6, .2, wm); bw.position.set(0, 1.3, -1.2); H.add(bw); const lw = box(.2, 2.6, 2.4, lp(0xe9d2b0)); lw.position.set(-1.3, 1.3, 0); H.add(lw); const rw = lw.clone(); rw.position.x = 1.3; H.add(rw); const rf = box(2.9, .18, 2.7, lp(0xcfd2d6)); rf.position.set(0, 2.69, 0); H.add(rf);
  const tx = tileTex('#cfe8f0', '#ffffff'); tx.repeat.set(2, 2); bw.material = new THREE.MeshStandardMaterial({ map: tx, roughness: .6 }); const tray = box(1, .1, 1, lp(0xffffff)); tray.position.set(-.3, .05, -.6); H.add(tray); H.position.set(-2.1, 0, 0); }
const SHH = add(cyl(.2, .14, .1, lp(0xc8ccd2, { metalness: .7 }), 14)); SHH.position.set(-2.4, 2.05, -.75);
const SHW = parts(40, new THREE.MeshBasicMaterial({ color: 0x5aa8f0 }), .03, new THREE.BoxGeometry(.025, .18, .025));
// tanque
const TK = add(new THREE.Group()); TK.add(M(new THREE.CylinderGeometry(.7, .7, 1.3, 32, 1, true, CUT0, CUTL), lp(0x1d2330, { side: THREE.DoubleSide, roughness: .6 })));
const TB = cyl(.7, .7, .04, lp(0x1d2330), 32); TB.position.y = -.63; TK.add(TB);
const WATM = lp(0x3aa0ff, { transparent: true, opacity: .75, roughness: .1 }); const WATER = M(new THREE.CylinderGeometry(.67, .67, 1, 32, 1, false, CUT0, CUTL), WATM, false); TK.add(WATER);
const LID = cyl(.73, .73, .06, lp(0x1d2330), 32); TK.add(LID);
const FLOAT = new THREE.Group(); { const ball = sph(.11, lp(0xffd23a)); FLOAT.add(ball); const arm = cyl(.012, .012, .45, lp(0xc8ccd2), 6); arm.rotation.z = Math.PI / 2; arm.position.x = .22; FLOAT.add(arm); } TK.add(FLOAT);
// bases
const STILT = add(new THREE.Group()); [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]].forEach(([x, z]) => { const s = box(.08, HB, .08, lp(0xc8893c)); s.position.set(x, HB / 2, z); STILT.add(s); }); STILT.position.x = TX;
const COLS = [], REB = []; [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]].forEach(([x, z]) => { const r = new THREE.Group(); for (let k = 0; k < 4; k++) { const b = cyl(.012, .012, HB, lp(0x8a4a2a, { metalness: .5 }), 5); b.position.set((k % 2 - .5) * .12, HB / 2, (Math.floor(k / 2) - .5) * .12); r.add(b); } r.position.set(TX + x, 0, z); add(r); REB.push(r); const c = box(.26, HB, .26, lp(0xa9adb3)); c.position.set(TX + x, HB / 2, z); add(c); COLS.push(c); });
const SLAB = add(box(1.7, .15, 1.7, lp(0xa9adb3))); SLAB.position.set(TX, HB + .075, 0);
// tuberías
const PIPE = new THREE.CatmullRomCurve3([V(TX, HB + .2, .2), V(TX - .3, HB - .3, .2), V(TX - .9, 2.95, .2), V(-.8, 2.95, -.2), V(-2.4, 2.4, -.75), V(-2.4, 2.1, -.75)]);
const PIPEM = add(M(new THREE.TubeGeometry(PIPE, 60, .035, 6), lp(0xe9ecef), false));
const STREET = new THREE.CatmullRomCurve3([V(6, .1, .8), V(TX + .9, .1, .8), V(TX + .9, .35, .8), V(TX + .9, HB + .3, .7), V(TX + .4, HB + .85, .5)]);
const STM = add(M(new THREE.TubeGeometry(STREET, 60, .03, 6), lp(0x3a7bd5), false));
const PUMP = add(new THREE.Group()); { const b = rbox(.35, .3, .25, .05, lp(0x2b5fd5)); PUMP.add(b); const m = cyl(.1, .1, .2, lp(0xc8ccd2, { metalness: .6 }), 12); m.rotation.z = Math.PI / 2; m.position.x = -.25; PUMP.add(m); const led = sph(.03, new THREE.MeshBasicMaterial({ color: 0x35d39a })); led.position.set(0, .18, .13); PUMP.add(led); PUMP.userData.led = led; } PUMP.position.set(TX + .9, .2, .8);
const FLOW = parts(26, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .045), UP = parts(24, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .045), SPILL = parts(30, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .04);
const MOS = parts(12, new THREE.MeshBasicMaterial({ color: 0x111111 }), .035), LEAF = parts(8, new THREE.MeshBasicMaterial({ color: 0x8a6a2a }), .05, new THREE.BoxGeometry(.1, .01, .06));
const RULER = add(new THREE.Group()); { const mm = new THREE.MeshBasicMaterial({ color: 0xffd23a }); const v = M(new THREE.BoxGeometry(.04, HB, .04), mm, false); v.position.y = HB / 2; RULER.add(v); for (let i = 0; i <= 3; i++) { const tk = M(new THREE.BoxGeometry(.3, .04, .04), mm, false); tk.position.y = i; RULER.add(tk); } } RULER.position.set(TX + 1.2, 0, .9);
const BRUSH = add(new THREE.Group()); { const h = cyl(.02, .02, .7, lp(0xd9a35a), 6); h.position.y = .35; BRUSH.add(h); const b = box(.25, .06, .12, lp(0x2b7bd5)); BRUSH.add(b); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const WIDE = [[3.4, 4.3, 10.6], [2.9, 4, 9.6], [.1, 2.4, 0], [.1, 2.4, 0]], SHOW = [[-1, 1.9, 3.2], [-1.2, 1.8, 2.7], [-2.3, 1.4, -.5], [-2.3, 1.4, -.5]], BASE = [[5.6, 3.2, 6.8], [5.1, 3, 6.1], [TX, 2.3, 0], [TX, 2.3, 0]], TANKV = [[3.6, 5.2, 4], [3.2, 5, 3.4], [TX, HB + .7, 0], [TX, HB + .7, 0]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.e1 - .3, ...SHOW],
  [K.e1 - .3, K.p2 - .3, ...WIDE],
  [K.p2 - .3, K.p3 - .3, ...BASE],
  [K.p3 - .3, K.p4 - .3, ...WIDE],
  [K.p4 - .3, K.ing - .3, ...TANKV],
  [K.ing - .3, K.felic - .3, ...BASE],
  [K.felic - .3, END, [3.6, 4.4, 11], [4.2, 4.8, 12.4], [.1, 2.4, 0], [.1, 2.4, 0]]
];
function animWorld(t) {
  sunAt(0, 1.5, 0, 10);
  // altura del tanque
  const up = eout(P(t, K.e1 + .2, 1.4)); const ty = lerp(.68, HB + .15 + .68, up);
  const stilt = t > K.e1 + .2 && t < K.e2 + .6; STILT.visible = stilt; STILT.scale.y = Math.max(.01, up);
  const bend = inn(t, K.p2 + .6, K.e2 + .6) ? eout(P(t, K.p2 + .6, 1.2)) : 0; STILT.children.forEach((s, i) => { s.rotation.z = bend * (i % 2 ? .12 : .12); s.rotation.x = bend * .08; });
  REB.forEach((r, i) => { const k = P(t, K.e2 + .3 + i * .15, .5); r.visible = k > 0; r.scale.y = Math.max(.01, k); });
  COLS.forEach((c, i) => { const k = P(t, K.e2 + 1.4 + i * .2, .7); c.visible = k > 0; c.scale.y = Math.max(.01, k); c.position.y = HB / 2 * c.scale.y; });
  const sl = P(t, K.losa, .6); SLAB.visible = sl > 0; SLAB.position.y = HB + .075 + (1 - eout(sl)) * 1;
  TK.position.set(TX, ty - bend * .25, 0); TK.rotation.z = bend * .18;
  // nivel de agua
  const empty = inn(t, K.p3 + .3, K.e3 + .8); const lvl = empty ? .25 : t < K.p4 ? .75 : inn(t, K.p4, K.e4 + 1.5) ? Math.min(1, .75 + P(t, K.p4, 1) * .3) : .75;
  WATER.scale.y = Math.max(.01, lvl * 1.24); WATER.position.y = -.63 + lvl * .62; FLOAT.position.set(-.25, -.63 + lvl * 1.24 + .05, .1); FLOAT.visible = t > K.e4 + .3;
  WATM.color.set(inn(t, K.p5 + .3, K.e5 + .6) ? 0x5a8a4a : 0x3aa0ff);
  LID.visible = !inn(t, K.p5 - .2, K.e5 + .3); LID.position.y = .66 + (1 - eout(P(t, K.e5 + .1, .5))) * (inn(t, K.e5, K.e5 + .7) ? .8 : 0);
  // bomba
  const pump = t > K.e3 + .3; PUMP.visible = pump; PUMP.scale.setScalar(Math.max(.01, eout(P(t, K.e3 + .3, .5)))); const pumpOn = pump && !(t > K.e4 + 1.4 && t < K.p5);
  PUMP.userData.led.material.color.set(pumpOn ? 0x35d39a : 0xff4d61); STM.visible = t > K.p3 - .2;
  for (let i = 0; i < 24; i++) { const ph = (t * .5 + i / 24) % 1; const lim = pumpOn ? 1 : .28; const p = STREET.getPoint(ph * lim); setP(UP, i, p.x, p.y, p.z, t > K.p3 - .2 && t < K.p5, 1); } UP.instanceMatrix.needsUpdate = true;
  const over = inn(t, K.p4 + .5, K.e4 + 1.3); for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; const a = i * 2.1; setP(SPILL, i, TX + Math.cos(a) * (.72 + ph * .2), ty + .66 - ph * (ty + .6), Math.sin(a) * (.72 + ph * .2), over, 1); } SPILL.instanceMatrix.needsUpdate = true;
  // ducha
  const pres = t < K.e1 + .5 ? .15 : t < K.p3 + .5 ? .25 + .75 * up : empty ? .25 : 1;
  for (let i = 0; i < 26; i++) { const ph = (t * .5 + i / 26) % 1; const p = PIPE.getPoint(ph); setP(FLOW, i, p.x, p.y, p.z, t > K.e1 + 1, 1); } FLOW.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 40; i++) { const ph = (t * (1 + pres) + i * .137) % 1; const a = i * 2.4, r = (i % 7) / 7 * .15 * pres + ph * .25 * pres; setP(SHW, i, -2.4 + Math.cos(a) * r, 1.98 - ph * 1.85, -.75 + Math.sin(a) * r, i < 40 * pres, 1); } SHW.instanceMatrix.needsUpdate = true;
  PIPEM.visible = t > K.e1 + 1;
  RULER.visible = inn(t, K.metro - .2, K.p2); RULER.scale.y = Math.max(.01, P(t, K.metro - .2, 1));
  for (let i = 0; i < 12; i++) { const a = i * 2 + t * 2; setP(MOS, i, TX + Math.cos(a) * .5, ty + .9 + Math.sin(a * 1.3) * .2, Math.sin(a) * .5, inn(t, K.p5 + .3, K.e5), 1); if (i < 8) setP(LEAF, i, TX + Math.cos(i * 2) * .4, ty + .2 + lvl * .0 + .25, Math.sin(i * 2) * .4, inn(t, K.p5 + .3, K.lavas), 1, i); } MOS.instanceMatrix.needsUpdate = LEAF.instanceMatrix.needsUpdate = true;
  BRUSH.visible = inn(t, K.lavas, K.ing - .2); BRUSH.position.set(TX + Math.sin(t * 4) * .35, ty - .3, .1); BRUSH.rotation.z = Math.sin(t * 4) * .3;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.4) || inn(t, K.p2 + .6, K.p2 + 2) || inn(t, K.p4 + .4, K.p4 + 1.6) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const inBath = t < K.e1 - .3; RAI.position.set(-.1, 0, 1.4); RAI.rotation.y = .2; RAI.visible = t > K.felic - .3 || t < K.p1 - .3;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['TANQUE EN', 'EL PATIO'], 540, Y, 112); label(t, K.p1, K.e1 - .3, ['LA DUCHA', 'APENAS GOTEA'], 540, Y, 104);
  label(t, K.e1, K.p2 - .3, ['MÁS ALTO', '= MÁS PRESIÓN'], 540, Y, 108); label(t, K.p2, K.e2 - .3, ['1000 LITROS', '= 1 TONELADA'], 540, Y, 104);
  label(t, K.e2, K.p3 - .3, ['4 COLUMNAS', '+ LOSA'], 540, Y, 112); label(t, K.p3, K.e3 - .3, ['EL AGUA', 'NO SUBE'], 540, Y, 116);
  label(t, K.e3, K.p4 - .3, ['BOMBA', 'PEQUEÑA'], 540, Y, 120); label(t, K.p4, K.e4 - .3, ['¡SE', 'DESBORDA!'], 540, Y, 116);
  label(t, K.e4, K.p5 - .3, ['FLOTADOR', 'APAGA LA BOMBA'], 540, Y, 100); label(t, K.p5, K.e5 - .3, ['DESTAPADO', '= MOSQUITOS'], 540, Y, 104);
  label(t, K.e5, K.ing - .3, ['TÁPALO Y LÁVALO', 'CADA 6 MESES'], 540, Y, 90); label(t, K.ing, K.felic - .3, ['QUE LA REVISE', 'UN INGENIERO'], 540, Y, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Cuántos días pasas sin agua?', ['1–2', 'Más'], 1320);
}
