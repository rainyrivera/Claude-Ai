// ================= RAI TÉCNICO · HUMEDAD EN LA PARED (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · si la humedad es grande, consulta a un técnico';
const KEYS = ['moho', 'humedad', 'ventilas', 'ventanas', 'tierra', 'tratamiento', 'llueve', 'grieta', 'tubo', 'pintar', 'pared'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero al mes'), moho: Q('Eso es moho'), e1: Q('Entonces abres'), p2: Q('Pero en otra'), sube: Q('Esa humedad sube'), e2: Q('Entonces le pones'), p3: Q('Pero en el cuarto'), ahi: Q('Ahí el agua'), e3: Q('Entonces arreglas'), limp: Q('limpias y vuelves'), solo: Q('Si solo pintas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 14, 10, 8, '#f4ecdc', '#ffffff', 0xc99a6e);
const BW = -4.97, LW = -6.97;
// ---------- moho en la esquina (condensación) ----------
function blobs(x, w, h, col, n, sd) { let s = sd; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const cx = r() * w, cy = r() * h, rr = 6 + r() * 26; x.fillStyle = col; x.globalAlpha = .55 + r() * .4; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.fill(); } x.globalAlpha = 1; }
const MOLD = add(texPlane(3.4, 2.6, 340, 260, (x, w, h) => { const gr = x.createRadialGradient(0, 0, 10, 0, 0, 300); gr.addColorStop(0, 'rgba(30,40,30,.9)'); gr.addColorStop(1, 'rgba(30,40,30,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); blobs(x, w * .8, h * .8, '#1d241c', 90, 11); blobs(x, w * .6, h * .6, '#3c5a2e', 40, 23); }));
MOLD.position.set(-5.2, 6.6, BW + .02);
// ventana
const WIN = add(new THREE.Group()); WIN.position.set(1.4, 4.4, BW);
{ const sky = texPlane(2.8, 2.2, 140, 110, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7cc6ff'); gr.addColorStop(1, '#d9f0ff'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }); sky.position.z = .01; WIN.add(sky);
  const fm = lp(0xffffff); [[0, 1.15, 3.1, .16], [0, -1.15, 3.1, .16], [-1.47, 0, .16, 2.46], [1.47, 0, .16, 2.46]].forEach(([x, y, w, h]) => { const b = box(w, h, .25, fm); b.position.set(x, y, .1); WIN.add(b); }); }
const PANES = [-1, 1].map(sg => { const hinge = new THREE.Group(); hinge.position.set(sg * 1.4, 0, .15); const p = box(1.38, 2.2, .06, lp(0xbfe6ff, { transparent: true, opacity: .55 })); p.position.x = -sg * .69; const f = box(1.4, 2.24, .02, lp(0xffffff)); f.position.set(-sg * .69, 0, -.03); f.scale.set(1, 1, 1); hinge.add(p); WIN.add(hinge); hinge.userData.sg = sg; return hinge; });
const RAIN = parts(40, new THREE.MeshBasicMaterial({ color: 0x5b8fd6 }), .03, new THREE.BoxGeometry(.025, .32, .025));
// estufa con olla (vapor)
const STOVE = add(new THREE.Group()); { const b = rbox(2.4, 2.2, 1.6, .08, lp(0xffffff)); b.position.y = 1.1; const tp = box(2.4, .08, 1.6, lp(0x2a2d35)); tp.position.y = 2.24; const pot = cyl(.5, .45, .6, lp(0x9aa3b0, { metalness: .6, roughness: .35 })); pot.position.set(-.4, 2.6, 0); const lid = cyl(.52, .52, .06, lp(0x6b7380)); lid.position.set(-.4, 2.92, 0); STOVE.add(b, tp, pot, lid); }
STOVE.position.set(-4.6, 0, -3.8);
const STEAM = parts(30, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .65 }), .2);
// ---------- humedad que sube del piso (pared izquierda) ----------
const DAMP = add(texPlane(6, 2, 300, 100, (x, w, h) => { const gr = x.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgba(110,80,45,.85)'); gr.addColorStop(.75, 'rgba(140,105,60,.55)'); gr.addColorStop(1, 'rgba(140,105,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 60; i++) { x.fillRect((i * 37) % w, h * .55 + (i * 13) % 30, 3, 3); } }));
DAMP.rotation.y = Math.PI / 2; DAMP.position.set(LW + .02, 1, -1);
const BLIST = []; for (let i = 0; i < 7; i++) { const b = add(sph(.16, lp(0xf2e9d8))); b.scale.set(.35, 1, 1); BLIST.push(b); }
const RISE = parts(36, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .06);
const BARRIER = add(box(.06, .22, 6, lp(0x8a93a3))); BARRIER.position.set(LW + .03, .35, -1);
const HOLES = []; for (let i = 0; i < 10; i++) { const h = add(cyl(.05, .05, .08, lp(0x2a2d35), 8)); h.rotation.z = Math.PI / 2; h.position.set(LW + .05, .35, -3.7 + i * .6); HOLES.push(h); }
const INJ = add(new THREE.Group()); { const c = cyl(.1, .1, 1.2, lp(0xff7a1a), 10); c.rotation.z = Math.PI / 2; const n = cyl(.03, .03, .5, lp(0x2a2d35), 6); n.rotation.z = Math.PI / 2; n.position.x = -.8; INJ.add(c, n); }
// ---------- filtración (grieta + mancha) ----------
const STAIN = add(texPlane(2.6, 3, 130, 150, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h * .3, 5, w / 2, h * .45, 90); gr.addColorStop(0, 'rgba(170,130,60,.9)'); gr.addColorStop(.7, 'rgba(190,150,80,.55)'); gr.addColorStop(1, 'rgba(190,150,80,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,85,40,.8)'; x.lineWidth = 3; x.beginPath(); x.ellipse(w / 2, h * .45, 55, 70, 0, 0, 7); x.stroke(); }));
STAIN.position.set(5, 4.4, BW + .02);
const CRACK = add(texPlane(1.6, 1.4, 160, 140, (x, w, h) => { x.strokeStyle = '#2a2018'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(20, 10); x.lineTo(60, 45); x.lineTo(50, 80); x.lineTo(95, 110); x.lineTo(140, 130); x.moveTo(60, 45); x.lineTo(110, 30); x.stroke(); }));
CRACK.position.set(5, 6, BW + .03);
const SEAL = add(texPlane(1.6, 1.4, 160, 140, (x, w, h) => { x.strokeStyle = '#9aa3b0'; x.lineWidth = 14; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(20, 10); x.lineTo(60, 45); x.lineTo(50, 80); x.lineTo(95, 110); x.lineTo(140, 130); x.moveTo(60, 45); x.lineTo(110, 30); x.stroke(); }));
SEAL.position.set(5, 6, BW + .04);
const DRIP = parts(14, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .07);
// rodillo
const ROLL = add(new THREE.Group()); { const r = cyl(.22, .22, 1.3, lp(0xffffff, { roughness: 1 }), 14); r.rotation.z = Math.PI / 2; const fr = box(.06, .9, .06, lp(0x9aa3b0)); fr.position.set(.68, -.45, .05); const hd = cyl(.06, .06, 1.6, lp(0xff7a1a), 8); hd.position.set(.68, -1.6, .1); ROLL.add(r, fr, hd); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const WIDE = [[2.4, 5.2, 13.5], [1.8, 4.8, 12], [-.6, 3.6, -3], [-.6, 3.6, -3]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.e1 - .3, [-1.6, 5.4, 3.4], [-2.2, 5.8, 2.2], [-5, 5.6, -5], [-5, 6.1, -5]],
  [K.e1 - .3, K.p2 - .3, [.4, 4.6, 6.4], [.8, 4.4, 5], [-1.4, 4, -5], [.2, 4.2, -5]],
  [K.p2 - .3, K.e2 - .3, [.6, 2.6, 2.4], [0, 2.2, 1.6], [-7, 1.2, -1.6], [-7, .9, -1.2]],
  [K.e2 - .3, K.p3 - .3, [-.6, 1.8, 2], [-.2, 2.3, 2.8], [-7, .6, -1.4], [-7, 1, -1]],
  [K.p3 - .3, K.e3 - .3, [2.6, 4.8, 4.4], [3.2, 5, 3.2], [3.8, 4.8, -5], [5, 5, -5]],
  [K.e3 - .3, K.solo - .3, [3.4, 4.8, 3.6], [3, 4.6, 4.6], [4.6, 5, -5], [4.6, 4.6, -5]],
  [K.solo - .3, K.felic - .3, ...WIDE],
  [K.felic - .3, END, [2.4, 5.2, 13.5], [3, 5.8, 15.5], [-.6, 3.6, -3], [-.6, 3.6, -3]]
];
function animWorld(t) {
  sunAt(0, 0, -2, 16);
  // moho: crece y se limpia tras ventilar
  const mg = inn(t, K.p1 - .2, K.e1 + 5) ? Math.min(1, P(t, K.p1, 2.2)) * (1 - P(t, K.e1 + 3, 1.5)) : 0; MOLD.visible = mg > .01; MOLD.material.opacity = mg; MOLD.scale.setScalar(.5 + mg * .5);
  // ventana
  const op = t > K.e1 ? eout(P(t, K.e1, .8)) : 0; PANES.forEach(h => h.rotation.y = h.userData.sg * op * 1.4);
  // vapor: sube a la esquina; con ventana abierta sale por ella
  for (let i = 0; i < 30; i++) { const ph = (t * .35 + i / 30) % 1; let x = -5 + Math.sin(i * 7) * .3, y = 3 + ph * 4, z = -3.8; if (op > .5) { x = lerp(-5, 1.4, ph); y = 3 + ph * 1.6 + Math.sin(i) * .3; z = lerp(-3.8, -5.6, ph); } setP(STEAM, i, x, y, z, t < K.p2 - .3 && (t > .2), .6 + ph * 1.1); } STEAM.instanceMatrix.needsUpdate = true;
  // humedad que sube
  const dh = inn(t, K.p2 - .2, K.limp) ? Math.min(1, P(t, K.p2, 2)) * (1 - P(t, K.e2 + 2.5, 2.5)) : 0; DAMP.visible = dh > .01; DAMP.scale.y = Math.max(.01, dh); DAMP.position.y = dh; DAMP.material.opacity = Math.min(1, dh * 1.5);
  BLIST.forEach((b, i) => { b.visible = dh > .6; b.position.set(LW + .04, .6 + (i % 3) * .4, -3.4 + i * .8); b.scale.set(.35, 1, 1); });
  for (let i = 0; i < 36; i++) { const ph = (t * .5 + i / 36) % 1; const blocked = t > K.e2 + 1; const y = blocked ? Math.min(ph * 1.6, .3) - .05 : ph * 1.8 - .1; setP(RISE, i, LW + .25, y, -3.8 + (i % 12) * .52, inn(t, K.sube - .3, K.p3 - .3), 1); } RISE.instanceMatrix.needsUpdate = true;
  const bk = t > K.e2 + .3; BARRIER.visible = bk; BARRIER.scale.z = Math.max(.01, P(t, K.e2 + .3, 1.5)); BARRIER.position.z = -4 + 3 * BARRIER.scale.z;
  HOLES.forEach((h, i) => h.visible = t > K.e2 + i * .12);
  INJ.visible = inn(t, K.e2, K.p3 - .3); INJ.position.set(LW + .95, .35, -3.7 + Math.min(9, Math.floor(P(t, K.e2, 2.2) * 10)) * .6);
  // filtración: lluvia, grieta, gotas, mancha
  const rainOn = inn(t, K.p3 - .3, K.e3 + 1);
  for (let i = 0; i < 40; i++) { const ph = (t * 1.6 + i / 40) % 1; setP(RAIN, i, 1.4 - 1.2 + (i % 10) * .27, 5.4 - ph * 2.2, BW - .15, rainOn && op > .5, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const sg = inn(t, K.p3 - .2, K.limp + 2) ? Math.min(1, P(t, K.p3, 2.5)) : 0; const painted = P(t, K.limp + .2, 1.6); STAIN.visible = sg > .01 && painted < 1; STAIN.material.opacity = sg * (1 - painted); STAIN.scale.setScalar(.4 + sg * .6);
  CRACK.visible = inn(t, K.ahi - .4, K.limp + 2) && painted < 1; CRACK.material.opacity = 1 - painted;
  SEAL.visible = t > K.e3 + .4 && painted < 1; SEAL.scale.x = P(t, K.e3 + .4, 1.2); SEAL.material.opacity = 1 - painted;
  for (let i = 0; i < 14; i++) { const ph = (t * .9 + i / 14) % 1; setP(DRIP, i, 4.6 + (i % 4) * .25, 5.6 - ph * 3, BW + .1, inn(t, K.ahi - .2, K.e3 + .6), 1); } DRIP.instanceMatrix.needsUpdate = true;
  // rodillo: pinta al inicio y al final
  const r1 = inn(t, 0, K.p1 - .2), r2 = inn(t, K.limp, K.solo + .4); ROLL.visible = r1 || r2;
  if (r1) ROLL.position.set(-1.6 + Math.sin(t * 1.4) * .4, 4 + Math.sin(t * 3) * 1.4, BW + .3); if (r2) ROLL.position.set(5 + Math.sin(t * 2) * .5, 4.4 + Math.sin(t * 3.4) * 1.2, BW + .3);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.2) || inn(t, K.p3, K.p3 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const zone = t < K.p2 - .3 ? 0 : t < K.p3 - .3 ? 1 : t < K.solo - .3 ? 2 : 0;
  const pos = t < K.p1 - .3 || t > K.solo - .3 ? [2, 0, .4] : zone === 0 ? (t < K.e1 - .3 ? [-1.6, 0, -4.2] : [3.6, 0, -2.4]) : zone === 1 ? [-5, 0, -4.2] : [2, 0, -4];
  RAI.position.set(...pos); RAI.rotation.y = zone === 1 ? .7 : t < K.e1 - .3 && t > K.p1 - .3 ? -.4 : -.5;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['¿PARED', 'RECIÉN PINTADA?'], 540, 1060, 96);
  label(t, K.p1, K.moho - .2, ['MANCHAS', 'NEGRAS'], 540, 1060, 104); label(t, K.moho, K.e1 - .3, ['ES MOHO', '+ HUMEDAD'], 540, 1060, 100);
  label(t, K.e1, K.p2 - .3, ['VENTILA', 'TODOS LOS DÍAS'], 540, 1060, 96);
  label(t, K.p2, K.sube - .2, ['MANCHA ABAJO', 'PINTURA INFLADA'], 540, 1060, 84); label(t, K.sube, K.e2 - .3, ['SUBE DESDE', 'LA TIERRA'], 540, 1060, 100);
  label(t, K.e2, K.p3 - .3, ['TRATAMIENTO', 'ANTIHUMEDAD ABAJO'], 540, 1060, 80);
  label(t, K.p3, K.ahi - .2, ['CRECE', 'CUANDO LLUEVE'], 540, 1060, 96); label(t, K.ahi, K.e3 - .3, ['GRIETA O', 'TUBO ROTO'], 540, 1060, 100);
  label(t, K.e3, K.limp - .2, ['PRIMERO ARREGLA', 'POR DÓNDE ENTRA'], 540, 1060, 82); label(t, K.limp, K.solo - .3, ['DESPUÉS LIMPIA', 'Y PINTA'], 540, 1060, 92);
  label(t, K.solo, K.felic - .3, ['SOLO PINTAR', '= VUELVE'], 540, 1060, 100);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tienes manchas de humedad en tu casa?', ['Sí', 'No'], 1320);
}
