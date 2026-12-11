// ================= RAI TÉCNICO · MOSQUITOS EN CASA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · fiebre alta con dolor de cuerpo: ve al médico';
const KEYS = ['mosquitero', 'mosquitos', 'dengue', 'huevos', 'estancada', 'semana', 'tanque', 'larvas', 'tapas', 'florero', 'cepillas', 'mallas', 'médico', 'fiebre'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero los mosquitos siguen'), deng: Q('El mosquito del'), e1: Q('Entonces buscas'), sem: Q('Una vez a'), p2: Q('Pero el tanque'), lar: Q('Ahí adentro'), e2: Q('Entonces lo tapas'), p3: Q('Pero cambias'), hue: Q('Los huevos estaban'), e3: Q('Entonces cuando'), nob: Q('No basta'), p4: Q('Pero los mosquitos de'), e4: Q('Entonces pones'), fieb: Q('Y si te'), felic: Q('Felicidades'), coment: Q('Dime en los') };
const PX = 30;
// ---------- cuarto ----------
room(0, 0, 12, 9, 7, '#f4e3d0', '#ffffff', 0xc99a6e);
{ const bed = new THREE.Group(); const bb = rbox(3.4, .8, 4.2, .12, lp(0xffffff)); bb.position.y = .55; const bl = rbox(3.4, .2, 3, .1, lp(0x6cc4ff)); bl.position.set(0, 1.02, .5); const pil = rbox(1.4, .3, .8, .12, lp(0xffffff)); pil.position.set(0, 1.1, -1.5); const hb = rbox(3.4, 1.6, .3, .1, lp(0x8a5a2c)); hb.position.set(0, 1, -2.2); bed.add(bb, bl, pil, hb); bed.position.set(-1.8, 0, -1.8); add(bed); }
const NET = add(M(new THREE.CylinderGeometry(.25, 2.6, 4.4, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .28, side: THREE.DoubleSide, depthWrite: false }), false)); NET.position.set(-1.8, 3, -1.8);
const WIN = add(new THREE.Group()); WIN.position.set(3, 3.8, -4.47);
{ const sky = texPlane(2.8, 2.2, 140, 110, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7cc6ff'); gr.addColorStop(1, '#d9f0ff'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#7cc46a'; x.fillRect(0, h * .72, w, h); }); WIN.add(sky);
  const fm = lp(0xffffff); [[0, 1.15, 3.1, .16], [0, -1.15, 3.1, .16], [-1.47, 0, .16, 2.46], [1.47, 0, .16, 2.46]].forEach(([x, y, w, h]) => { const b = box(w, h, .25, fm); b.position.set(x, y, .1); WIN.add(b); }); }
const SCREEN = add(texPlane(2.8, 2.2, 280, 220, (x, w, h) => { x.strokeStyle = 'rgba(40,45,55,.75)'; x.lineWidth = 2; for (let i = 0; i <= w; i += 9) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j <= h; j += 9) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } })); SCREEN.position.set(3, 3.8, -4.3);
const HOLE = add(M(new THREE.CircleGeometry(.28, 16), new THREE.MeshBasicMaterial({ color: 0xff4d61, transparent: true, opacity: .8 }), false)); HOLE.position.set(3.7, 3.3, -4.28);
// ---------- patio ----------
const GLASS = (c = 0xbfe6ff) => lp(c, { transparent: true, opacity: .45, roughness: .1, depthWrite: false });
const WATERM = () => lp(0x3a8fe0, { roughness: .15 });
const TABLE = add(new THREE.Group()); { const tp = cyl(.8, .8, .1, lp(0x8a5a2c), 20); tp.position.y = 1.2; const lg = cyl(.08, .08, 1.2, lp(0x6b4422), 8); lg.position.y = .6; TABLE.add(tp, lg); } TABLE.position.set(PX - 2.6, 0, 0);
const VASE = add(new THREE.Group()); { const v = cyl(.32, .26, 1, GLASS(), 20); v.position.y = .5; const w = cyl(.28, .24, .7, WATERM(), 20); w.position.y = .36; const st = cyl(.03, .03, 1.2, lp(0x3e8a2a), 6); st.position.y = 1.2; const fl = sph(.22, lp(0xff4d8a)); fl.position.y = 1.85; VASE.add(v, w, st, fl); VASE.userData.w = w; } VASE.position.set(PX - 2.6, 1.25, 0);
const EGGS = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; const e = add(sph(.035, lp(0x1d1f25), 6)); e.userData.a = a; EGGS.push(e); }
function container(make) { const g = add(new THREE.Group()); make(g); return g; }
const ITEMS = [
  container(g => { const p = cyl(.5, .38, .8, lp(0xc8643c), 16); p.position.y = .55; const s = cyl(.65, .6, .12, lp(0xb85a34), 20); s.position.y = .06; const w = cyl(.6, .6, .02, WATERM(), 20); w.position.y = .12; const pl = sph(.5, lp(0x4caf50)); pl.position.y = 1.2; g.add(p, s, w, pl); g.userData.w = w; g.position.set(PX - .6, 0, .8); }),
  container(g => { const c = cyl(.5, .4, .9, lp(0x3a7bd5), 18, true); c.position.y = .45; const w = cyl(.46, .46, .02, WATERM(), 18); w.position.y = .92; g.add(c, w); g.userData.w = w; g.position.set(PX + 1, 0, .9); }),
  container(g => { const tr = M(new THREE.TorusGeometry(.6, .26, 10, 20), lp(0x1d1f25)); tr.rotation.x = Math.PI / 2 - .25; tr.position.y = .3; const w = cyl(.4, .4, .02, WATERM(), 14); w.position.y = .2; g.add(tr, w); g.userData.w = w; g.position.set(PX + 2.6, 0, 1); }),
  container(g => { const b = cyl(.16, .16, .8, GLASS(0x9be7b0), 12); b.rotation.z = Math.PI / 2; b.position.y = .17; const w = box(.6, .02, .2, WATERM()); w.position.y = .12; g.add(b, w); g.userData.w = w; g.position.set(PX + .2, 0, 2.2); })
];
const TANK = add(new THREE.Group()); { const t = M(new THREE.CylinderGeometry(1.2, 1.2, 2.2, 24, 1, true), lp(0x2a2d35, { side: THREE.DoubleSide })); t.position.y = 1.1; const w = cyl(1.18, 1.18, .02, lp(0x5aa8f0, { roughness: .15 }), 24); w.position.y = 2.05; TANK.add(t, w); } TANK.position.set(PX + 3.6, 0, -2.6);
const LID = add(cyl(1.3, 1.3, .14, lp(0x2a2d35), 24));
// partículas
const LARVA = parts(40, new THREE.MeshBasicMaterial({ color: 0x1d1f25 }), .04, new THREE.BoxGeometry(.03, .14, .03));
const MOS = parts(18, new THREE.MeshBasicMaterial({ color: 0x14161c }), .05, new THREE.BoxGeometry(.16, .06, .06));
const BRUSH = add(new THREE.Group()); { const h = cyl(.04, .04, .9, lp(0xff7a1a), 8); h.position.y = .45; const b = cyl(.12, .12, .3, lp(0xffd23a), 10); BRUSH.add(h, b); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const BED = [[3.4, 4.6, 8], [2.6, 4.2, 6.6], [-1.2, 2.2, -2.2], [-1.2, 2.2, -2.2]];
SHOTS = [
  [0, K.p1 - .3, ...BED],
  [K.p1 - .3, K.deng - .3, [1.8, 3.2, 3.6], [1.2, 3, 2.6], [-1.8, 2.6, -1.8], [-1.8, 2.4, -1.8]],
  [K.deng - .3, K.p2 - .3, [PX + 1.4, 5.2, 9], [PX + .8, 4.6, 7.6], [PX, .8, .2], [PX, .8, .2]],
  [K.p2 - .3, K.p3 - .3, [PX + 5, 8.8, 1.2], [PX + 4.6, 8.2, .6], [PX + 3.6, .6, -2.6], [PX + 3.6, .6, -2.6]],
  [K.p3 - .3, K.p4 - .3, [PX - 1.6, 2.6, 2.4], [PX - 1.9, 2.5, 1.9], [PX - 2.6, 1.8, 0], [PX - 2.6, 1.7, 0]],
  [K.p4 - .3, K.fieb - .3, [.6, 3.8, 3.4], [1.2, 3.8, 2.4], [3, 3.6, -4.5], [3, 3.6, -4.5]],
  [K.fieb - .3, END, ...BED]
];
function animWorld(t) {
  const inPatio = inn(t, K.deng - .3, K.p4 - .3); sunAt(inPatio ? PX : 0, 0, 0, 14);
  // vaciar / voltear (no el florero)
  ITEMS.forEach((g, i) => { const k = eio(P(t, K.sem + i * .35, .6)); g.rotation.z = (i === 2 ? 1.2 : 1.9) * k * (i % 2 ? -1 : 1); g.position.y = k * (i === 2 ? .3 : .45); g.userData.w.visible = k < .2; });
  // tapa del tanque
  const lk = P(t, K.e2 + .2, .8); LID.position.set(PX + 3.6, 2.3 + (1 - eout(lk)) * 2.5, -2.6); LID.visible = t > K.e2;
  // florero: agua cambia; huevos en la pared; cepillo
  VASE.userData.w.material.color.set(inn(t, K.p3, K.p3 + .8) ? 0x7cc6ff : 0x3a8fe0);
  const brush = P(t, K.e3 + .4, 1.6); EGGS.forEach((e, i) => { e.position.set(PX - 2.6 + Math.cos(e.userData.a) * .3, 1.25 + .78 + (i % 3) * .04, Math.sin(e.userData.a) * .3); e.visible = t > K.hue - .2 && i / 16 >= brush; });
  BRUSH.visible = inn(t, K.e3 + .2, K.nob + 1); BRUSH.position.set(PX - 2.6 + Math.cos(t * 9) * .12, 1.9 + Math.sin(t * 6) * .25, Math.sin(t * 9) * .12);
  // larvas
  for (let i = 0; i < 40; i++) { const w = Math.sin(t * 12 + i * 2) * .5; let x = 0, y = -9, z = 0, on = false;
    if (i < 16) { const g = ITEMS[i % 4]; g.updateMatrixWorld(true); const wp = g.userData.w.getWorldPosition(V(0, 0, 0)); x = wp.x + Math.sin(i * 3) * .2; y = wp.y - .04; z = wp.z + Math.cos(i * 3) * .15; on = inn(t, K.deng, K.sem + .6) && g.userData.w.visible; }
    else if (i < 30) { x = PX + 3.6 + Math.sin(i * 2.3) * .8; y = 2.09; z = -2.6 + Math.cos(i * 1.7) * .8; on = inn(t, K.lar - .3, K.e2 + .8); }
    else { x = PX - 2.6 + Math.sin(i * 2) * .14; y = 1.25 + .55 - (i % 3) * .12; z = Math.cos(i * 2) * .14; on = inn(t, K.p3 + 1, K.e3 + .6) || inn(t, 0, 0); }
    setP(LARVA, i, x, y, z, on, 1, w); } LARVA.instanceMatrix.needsUpdate = true;
  // mosquitos
  const scr = t > K.e4 + .3; SCREEN.visible = scr; SCREEN.material.opacity = P(t, K.e4 + .3, .6); HOLE.visible = inn(t, K.e4 + .3, K.e4 + 2.6);
  for (let i = 0; i < 18; i++) { const a = t * (1.5 + (i % 5) * .3) + i * 1.7; let x = 0, y = 0, z = 0, on = false;
    if (inn(t, K.p1 - .3, K.deng - .3) || (t < K.p1 - .3 && i < 6)) { x = -1.8 + Math.cos(a) * (2.9 + (i % 3) * .3); y = 2 + Math.sin(a * 1.3) * 1.2; z = -1.8 + Math.sin(a) * (2.9 + (i % 3) * .3); on = true; }
    else if (inn(t, K.deng - .3, K.e1 + 1)) { x = PX + Math.cos(a) * 2.6; y = 1.6 + Math.sin(a * 1.7) * .8; z = .6 + Math.sin(a) * 1.4; on = true; }
    else if (inn(t, K.p4 - .3, K.fieb - .3)) { const inside = !scr && (i % 2 === 0); x = 3 + Math.cos(a) * 1.3; y = 3.8 + Math.sin(a * 1.4) * .9; z = inside ? -3 + Math.sin(a) * .8 : -4.1 - Math.abs(Math.sin(a)) * .1; on = true; }
    setP(MOS, i, x, y, z, on, 1, a); } MOS.instanceMatrix.needsUpdate = true;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.lar, K.lar + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  if (inPatio) { const tank = inn(t, K.p2 - .3, K.p3 - .3); RAI.position.set(tank ? PX + 1.4 : PX + 1.2, 0, tank ? -3.4 : -3.2); RAI.rotation.y = tank ? .9 : .3; } else if (inn(t, K.p4 - .3, K.fieb - .3)) { RAI.position.set(-1.4, 0, -3); RAI.rotation.y = .6; } else { RAI.position.set(1.8, 0, -.6); RAI.rotation.y = -.3; }
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['MOSQUITERO', '= SIN PICADAS'], 540, 1060, 96);
  label(t, K.p1, K.deng - .2, ['SE CRÍAN EN', 'TU CASA'], 540, 1060, 100); label(t, K.deng, K.e1 - .3, ['HUEVOS EN', 'AGUA QUIETA'], 540, 1060, 100);
  label(t, K.e1, K.sem - .2, ['BUSCA EL AGUA', 'ESTANCADA'], 540, 1060, 92); label(t, K.sem, K.p2 - .3, ['1 VEZ A LA SEMANA:', 'VACÍA Y VOLTEA'], 540, 1060, 80);
  label(t, K.p2, K.lar - .2, ['TANQUE', 'DESTAPADO'], 540, 1060, 104); label(t, K.lar, K.e2 - .3, ['¡LARVAS!'], 540, 1060, 110); label(t, K.e2, K.p3 - .3, ['TÁPALO BIEN', 'SIN RENDIJAS'], 540, 1060, 96);
  label(t, K.p3, K.hue - .2, ['¿VUELVEN', 'LAS LARVAS?'], 540, 1060, 100); label(t, K.hue, K.e3 - .3, ['HUEVOS PEGADOS', 'A LAS PAREDES'], 540, 1060, 88);
  label(t, K.e3, K.p4 - .3, ['CEPILLA', 'POR DENTRO'], 540, 1060, 104);
  label(t, K.p4, K.e4 - .3, ['ENTRAN POR', 'LAS VENTANAS'], 540, 1060, 100); label(t, K.e4, K.fieb - .3, ['MALLAS SIN', 'HUEQUITOS'], 540, 1060, 100);
  label(t, K.fieb, K.felic - .3, ['FIEBRE ALTA + DOLOR', '= VE AL MÉDICO'], 540, 1060, 78);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿En tu casa hay muchos mosquitos?', ['Sí', 'No'], 1320);
}
