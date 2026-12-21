// ================= RAI TÉCNICO · ESCALONES DE CONCRETO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · medidas orientativas: revisa la norma de tu zona';
const KEYS = ['puerta', 'salto', 'escalones', 'altura', 'diecisiete', 'igual', 'pisada', 'veintiocho', 'riega', 'formaletas', 'amarras', 'raja', 'varillas', 'concreto', 'resbala', 'escoba', 'rugoso'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero para entrar'), e1: Q('Entonces haces unos'), mides: Q('Mides la altura'), divides: Q('y la divides'), p2: Q('Pero si cada'), e2: Q('Entonces todos miden'), pisada: Q('y la pisada'), p3: Q('Pero el concreto líquido'), e3: Q('Entonces armas formaletas'), amarras: Q('y las amarras'), p4: Q('Pero el concreto solo'), e4: Q('Entonces adentro pones'), rell: Q('y rellenas con'), apis: Q('apisonando para que'), p5: Q('Pero cuando llueve'), e5: Q('Entonces le pasas'), rug: Q('para que quede rugoso'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const SC = 1.5, RIS = .17 * SC, TRD = .28 * SC, NS = 3, HH = (NS + 1) * RIS, SWD = 1.6 * SC;
const DAYBG = scene.background, RAINBG = new THREE.Color(0x8b98a8);
// ---------- casa y patio ----------
{ const g = box(30, .2, 30, lp(0xcfc7b8)); g.position.y = -.1; add(g);
  const porch = box(6, HH, 1.4, lp(0xb9b4aa)); porch.position.set(0, HH / 2, -.7); add(porch);
  const wall = box(8, 4, .3, lp(0xf3dfc4)); wall.position.set(0, HH + 2, -1.55); add(wall); const wb = box(8, HH, .3, lp(0xe0cdb0)); wb.position.set(0, HH / 2, -1.55); add(wb);
  const door = box(1.1, 2.2, .06, lp(0x7a4a2a)); door.position.set(0, HH + 1.1, -1.38); add(door); const kn = sph(.05, lp(0xffd23a, { metalness: .6 })); kn.position.set(.38, HH + 1.1, -1.33); add(kn);
  const win = box(1.2, .9, .06, lp(0x9fd4f0)); win.position.set(2.4, HH + 1.6, -1.38); add(win); }
const PUD = add(cyl(1.6, 1.6, .02, lp(0x3aa0ff, { transparent: true, opacity: .7, roughness: .05 }), 28)); PUD.position.set(.6, .02, 3);
// ---------- escalera ----------
const shp = new THREE.Shape(); shp.moveTo(0, 0); shp.lineTo(0, NS * RIS); for (let i = 0; i < NS; i++) { shp.lineTo((i + 1) * TRD, (NS - i) * RIS); shp.lineTo((i + 1) * TRD, (NS - i - 1) * RIS); } shp.closePath();
const stairGeo = new THREE.ExtrudeGeometry(shp, { depth: SWD, bevelEnabled: false });
const CT = canvasTex(256, 256); { const x = CT.x; x.fillStyle = '#b6b8bc'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(80,80,85,.55)'; x.lineWidth = 2; for (let i = 0; i < 40; i++) { x.beginPath(); x.moveTo(i * 7, 0); x.lineTo(i * 7 + 3, 256); x.stroke(); } CT.tx.needsUpdate = true; CT.tx.wrapS = CT.tx.wrapT = THREE.RepeatWrapping; CT.tx.repeat.set(3, 3); }
const CONM = lp(0xb6b8bc, { roughness: .85 }); const STAIR = add(M(stairGeo, CONM)); STAIR.rotation.y = -Math.PI / 2; STAIR.position.set(SWD / 2, 0, 0);
// formaletas
const FORM = add(new THREE.Group()); { const wm = lp(0xc8893c, { roughness: .9 }); const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.lineTo(0, NS * RIS + .08); for (let i = 0; i < NS; i++) { fs.lineTo((i + 1) * TRD + .02, (NS - i) * RIS + .08); fs.lineTo((i + 1) * TRD + .02, (NS - i - 1) * RIS + .08); } fs.lineTo(NS * TRD + .02, 0); fs.closePath(); const fg = new THREE.ExtrudeGeometry(fs, { depth: .05, bevelEnabled: false });
  [-1, 1].forEach(sd => { const m = M(fg, wm); m.rotation.y = -Math.PI / 2; m.position.set(sd * (SWD / 2 + .03) + .025, 0, 0); FORM.add(m); });
  for (let i = 0; i < NS; i++) { const b = box(SWD + .14, RIS, .04, wm); b.position.set(0, (NS - i - .5) * RIS, (i + 1) * TRD + .03); FORM.add(b); }
  [[-1, .3], [1, .3], [-1, 1.1], [1, 1.1]].forEach(([sd, z]) => { const st = box(.07, .8, .07, lp(0x9a6a3c)); st.position.set(sd * (SWD / 2 + .14), .3, z); st.userData.stake = 1; FORM.add(st); }); }
const REBAR = add(new THREE.Group()); { const rm = lp(0x8a4a2a, { metalness: .5, roughness: .5 }); const L = Math.hypot(NS * TRD, NS * RIS); for (let k = 0; k < 4; k++) { const b = cyl(.018, .018, L, rm, 6); b.position.set(-SWD / 2 + .25 + k * (SWD - .5) / 3, NS * RIS / 2 + .02, NS * TRD / 2); b.rotation.x = -Math.atan2(TRD, RIS); b.position.y -= .07; REBAR.add(b); } for (let i = 0; i < NS; i++) { const b = cyl(.018, .018, SWD - .3, rm, 6); b.rotation.z = Math.PI / 2; b.position.set(0, (NS - i - .5) * RIS, (i + .55) * TRD); REBAR.add(b); } }
// fantasmas
const GH = (col) => new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: .55, depthWrite: false });
const BAD = add(new THREE.Group()), GOOD = add(new THREE.Group()); { const hs = [.32, .12, .3]; let y = 0; for (let i = 0; i < NS; i++) { const top = HH - hs.slice(0, i + 1).reduce((a, b) => a + b, 0) * SC * .85 - .02; const b = box(SWD, Math.max(.05, top), TRD, GH(0xff4d61)); b.position.set(0, top / 2, (i + .5) * TRD); BAD.add(b); } for (let i = 0; i < NS; i++) { const top = (NS - i) * RIS; const b = box(SWD, top, TRD, GH(0x35d39a)); b.position.set(0, top / 2, (i + .5) * TRD); GOOD.add(b); } }
// medida
const MEAS = add(new THREE.Group()); { const mm = new THREE.MeshBasicMaterial({ color: 0xffd23a }); const v = M(new THREE.BoxGeometry(.04, HH, .04), mm, false); v.position.y = HH / 2; MEAS.add(v); for (let i = 0; i <= NS + 1; i++) { const tk = M(new THREE.BoxGeometry(.3, .03, .03), mm, false); tk.position.y = i * RIS; tk.userData.tick = i; MEAS.add(tk); } } MEAS.position.set(.4, 0, NS * TRD + .3);
const TREADM = add(new THREE.Group()); { const mm = new THREE.MeshBasicMaterial({ color: 0x6cc4ff }); const h = M(new THREE.BoxGeometry(.03, .03, TRD), mm, false); h.position.set(SWD / 2 + .05, RIS * 2 + .06, TRD * 1.5); TREADM.add(h); }
const SPILL = add(cyl(1, 1, .05, lp(0xa9adb3, { roughness: .4 }), 24)); SPILL.position.set(0, .03, 1.2);
const CRACK = add(new THREE.Group()); { const cm = new THREE.MeshBasicMaterial({ color: 0x1a1a1a }); [[0, RIS * 2 + .002, TRD * 1.5, 1.2, .3], [.4, RIS + .002, TRD * 2.5, .9, -.5]].forEach(([x, y, z, l, r]) => { const c = M(new THREE.BoxGeometry(l, .006, .03), cm, false); c.position.set(x, y + .002, z); c.rotation.y = r; CRACK.add(c); }); }
const BROOM = add(new THREE.Group()); { const st = cyl(.03, .03, 1.6, lp(0xd9a35a), 8); st.position.y = .8; st.rotation.x = .5; BROOM.add(st); const hd = box(.6, .08, .12, lp(0x2b2f36)); hd.position.set(0, .04, .38); BROOM.add(hd); }
const POUR = parts(24, new THREE.MeshBasicMaterial({ color: 0x9a9ea6 }), .06);
const TAMP = parts(10, new THREE.MeshBasicMaterial({ color: 0xffffff }), .03);
const RAIN = parts(60, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .03, new THREE.BoxGeometry(.025, .3, .025));
const WET = add(new THREE.Group()); for (let i = 0; i < NS; i++) { const w = box(SWD - .1, .01, TRD - .05, lp(0x3aa0ff, { transparent: true, opacity: .55, roughness: .02 })); w.position.set(0, (NS - i) * RIS + .006, (i + .5) * TRD); WET.add(w); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const WIDE = [[5.4, 3.8, 8.2], [4.9, 3.5, 7.4], [.2, 1.3, .3], [.2, 1.3, .3]], ST = [[3.4, 2.2, 4.4], [3, 2, 3.8], [0, .5, .7], [0, .5, .7]], TOPV = [[2.2, 3.4, 3.8], [1.8, 3.1, 3.2], [0, .4, .7], [0, .4, .7]];
SHOTS = [
  [0, K.e1 - .3, ...WIDE],
  [K.e1 - .3, K.p3 - .3, ...ST],
  [K.p3 - .3, K.p4 - .3, ...ST],
  [K.p4 - .3, K.p5 - .3, ...TOPV],
  [K.p5 - .3, K.felic - .3, ...TOPV],
  [K.felic - .3, END, [5.2, 3.4, 7.4], [6, 3.8, 8.6], [0, 1.2, 0], [0, 1.2, 0]]
];
function animWorld(t) {
  const rainy = t < K.p1 - .3 || inn(t, K.p5, K.e5); scene.background = rainy ? RAINBG : DAYBG; sunL.intensity = rainy ? 1.3 : 2.6; sunAt(0, 0, 0, 10);
  PUD.visible = t < K.p1;
  for (let i = 0; i < 60; i++) { const ph = (t * 1.3 + i * .137) % 1; const x = -3 + (i * .61 % 1) * 6, z = -.6 + (i * .37 % 1) * 5; setP(RAIN, i, x, 5 - ph * 5, z, rainy, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const ms = P(t, K.mides, .8); MEAS.visible = inn(t, K.mides, K.p2); MEAS.scale.y = Math.max(.01, ms); MEAS.children.forEach(c => { if (c.userData.tick !== undefined) c.visible = c.userData.tick === 0 || c.userData.tick === NS + 1 || t > K.divides + .3 + c.userData.tick * .25; });
  const bad = P(t, K.p2 + .2, .6); BAD.visible = inn(t, K.p2, K.e2); BAD.scale.y = Math.max(.01, bad);
  const good = P(t, K.e2 + .2, .6); GOOD.visible = inn(t, K.e2, K.p3 + .3); GOOD.scale.y = Math.max(.01, good); TREADM.visible = inn(t, K.pisada, K.p3);
  const sp = P(t, K.p3 + .3, 1.2); SPILL.visible = inn(t, K.p3, K.e3 + .3); SPILL.scale.set(.2 + sp, 1, .2 + sp * .8);
  const fm = P(t, K.e3 + .2, .8); FORM.visible = fm > 0 && t < K.p5 + .3; FORM.position.y = (1 - eout(fm)) * 1.5; FORM.children.forEach(c => { if (c.userData.stake) c.visible = t > K.amarras; });
  // concreto que se raja (fantasma) y relleno
  const crackShow = inn(t, K.p4 + .4, K.e4); CRACK.visible = crackShow;
  const fill = t < K.p4 ? 0 : t < K.e4 ? 1 : P(t, K.rell, 2.2); STAIR.visible = fill > 0; STAIR.scale.y = Math.max(.01, fill); CONM.color.set(t < K.e4 ? 0xcfd1d4 : 0xb6b8bc); CONM.transparent = t < K.e4; CONM.opacity = t < K.e4 ? .6 : 1;
  REBAR.visible = t > K.e4 + .2; REBAR.position.y = (1 - eout(P(t, K.e4 + .2, .7))) * 1.4;
  for (let i = 0; i < 24; i++) { const ph = (t * 1.6 + i / 24) % 1; setP(POUR, i, -.5 + (i % 4) * .3, 2.2 - ph * 1.6, .6 + Math.floor(i / 4) * .12, inn(t, K.rell, K.apis + 1), 1); } POUR.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; setP(TAMP, i, .3 + Math.cos(a) * .25, RIS * 2 + .05 + Math.abs(Math.sin(t * 9)) * .05, TRD * 1.5 + Math.sin(a) * .15, inn(t, K.apis, K.p5) && Math.sin(t * 9) > .6, 1); } TAMP.instanceMatrix.needsUpdate = true;
  WET.visible = inn(t, K.p5, K.e5 + .4);
  const br = inn(t, K.e5, K.felic - .3); BROOM.visible = br; const bp = P(t, K.e5 + .2, 3); const step = Math.min(NS - 1, Math.floor(bp * NS)); BROOM.position.set(-SWD / 2 + .3 + ((bp * NS) % 1) * (SWD - .6), (NS - step) * RIS, (step + .5) * TRD - .3);
  CONM.map = t > K.e5 + .5 ? CT.tx : null; CONM.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.6) || inn(t, K.p2 + .4, K.p2 + 1.8) || inn(t, K.p5, K.p5 + 1.2) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.rotation.set(0, 0, 0);
  if (t < K.e1 - .3) { const j = inn(t, K.p1 + .3, K.p1 + 1.5) ? Math.abs(Math.sin((t - K.p1 - .3) * Math.PI / 1.2)) * .9 : 0; RAI.position.set(1.3, j, 1.8); RAI.rotation.y = -.5; }
  else if (t > K.felic - .3) { const c = eout(P(t, K.felic, 2)); RAI.position.set(-1.6 + c * 1.2, 0, 1.9); RAI.rotation.y = .4; }
  else { RAI.position.set(-2.2, 0, 1.9); RAI.rotation.y = .5; if (inn(t, K.p2 + .6, K.p2 + 1.8)) RAI.rotation.x = Math.sin((t - K.p2 - .6) / 1.2 * Math.PI) * .5; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['PUERTA ALTA', '= NO ENTRA AGUA'], 540, Y, 96); label(t, K.p1, K.e1 - .3, ['¡HAY QUE', 'DAR UN SALTO!'], 540, Y, 104);
  label(t, K.e1, K.divides - .2, ['MIDE LA', 'ALTURA TOTAL'], 540, Y, 104); label(t, K.divides, K.p2 - .3, ['DIVIDE EN', 'ESCALONES DE ~17 CM'], 540, Y, 84);
  label(t, K.p2, K.e2 - .3, ['ALTURAS DISTINTAS', '= TROPIEZOS'], 540, Y, 86); label(t, K.e2, K.pisada - .2, ['TODOS', 'IGUALES'], 540, Y, 120); label(t, K.pisada, K.p3 - .3, ['PISADA', '~28 CM'], 540, Y, 120);
  label(t, K.p3, K.e3 - .3, ['EL CONCRETO', 'SE RIEGA'], 540, Y, 108); label(t, K.e3, K.p4 - .3, ['FORMALETAS', 'BIEN AMARRADAS'], 540, Y, 96);
  label(t, K.p4, K.e4 - .3, ['CONCRETO SOLO', 'SE RAJA'], 540, Y, 100); label(t, K.e4, K.rell - .2, ['VARILLAS', 'ADENTRO'], 540, Y, 116); label(t, K.rell, K.p5 - .3, ['RELLENA', 'Y APISONA'], 540, Y, 116);
  label(t, K.p5, K.e5 - .3, ['MOJADO', 'RESBALA'], 540, Y, 120); label(t, K.e5, K.felic - .3, ['ESCOBA', '= RUGOSO'], 540, Y, 120);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿La entrada de tu casa tiene escalones?', ['SCí', 'No'], 1320);
}
