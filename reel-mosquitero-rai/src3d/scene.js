// ================= RAI TÉCNICO · MOSQUITERO PARA VENTANA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa';
const KEYS = ['ventanas', 'fresco', 'mosquitos', 'noche', 'mosquitero', 'mides', 'hueco', 'grande', 'pequeño', 'listones', 'escuadra', 'malla', 'floja', 'estiras', 'grapas', 'rendijas', 'goma', 'tiradores'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero también entran'), e1: Q('Entonces haces un'), mides: Q('Mides el hueco'), p2: Q('Pero si el marco'), peq: Q('y si queda pequeño'), e2: Q('Entonces cortas cuatro'), unes: Q('y los unes'), p3: Q('Pero la malla floja'), e3: Q('Entonces la estiras'), grapas: Q('y la grapas'), contr: Q('el lado contrario'), p4: Q('Pero quedan rendijas'), e4: Q('Entonces le pegas'), p5: Q('Pero y para limpiar'), e5: Q('Entonces le pones dos'), felic: Q('Felicidades'), coment: Q('Dime en los') };
scene.background = new THREE.Color(0x0e1630);
const OW = 1.6, OH = 1.4, OY = 1.7, FW = 1.54, FH = 1.34;
// ---------- cuarto ----------
{ const wm = lp(0xe9dcc6); const top = box(6, 2, .3, wm); top.position.set(0, OY + OH / 2 + 1, 0); const bot = box(6, OY - OH / 2, .3, wm); bot.position.set(0, (OY - OH / 2) / 2, 0); const l = box(2.2, OH, .3, wm); l.position.set(-OW / 2 - 1.1, OY, 0); const r = l.clone(); r.position.x = OW / 2 + 1.1; [top, bot, l, r].forEach(o => add(o));
  const fl = box(6, .1, 5, lp(0xb08a5e)); fl.position.set(0, -.05, 2.4); add(fl); const side = box(.2, 4, 5, lp(0xdccdb4)); side.position.set(-3, 2, 2.4); add(side);
  const bed = box(2, .5, 1.2, lp(0xf2f2f2)); bed.position.set(-1.7, .3, 2.6); add(bed); const bl = box(2, .1, 1.2, lp(0x6c93b8)); bl.position.set(-1.7, .58, 2.6); add(bl); const pil = rbox(.5, .14, .8, .06, lp(0xffffff)); pil.position.set(-2.4, .68, 2.6); add(pil);
  const sill = box(OW + .2, .05, .4, lp(0xffffff)); sill.position.set(0, OY - OH / 2 - .02, .05); add(sill);
  const moon = sph(.3, new THREE.MeshBasicMaterial({ color: 0xf4f1d6 })); moon.position.set(1.4, 3.4, -6); add(moon);
  for (let i = 0; i < 4; i++) { const tr = sph(.9 + i * .2, lp(0x24543a)); tr.position.set(-2.4 + i * 1.6, 1 + (i % 2) * .4, -5 - i * .5); add(tr); } }
const LAMP = new THREE.PointLight(0xffd9a0, 6, 8); LAMP.position.set(0, 3, 2.4); add(LAMP);
// hojas de ventana abiertas
[-1, 1].forEach(sd => { const g = new THREE.Group(); const f = box(OW / 2, OH, .04, lp(0x9fd4f0, { transparent: true, opacity: .5 })); f.position.x = sd * OW / 4; g.add(f); g.position.set(sd * OW / 2, OY, -.18); g.rotation.y = sd * 1.2; add(g); });
// marcos
function frame(w, h, mat, th = .07) { const g = new THREE.Group(); const a = box(w, th, .06, mat), b = a.clone(); a.position.y = h / 2 - th / 2; b.position.y = -h / 2 + th / 2; const c = box(th, h, .06, mat), d = c.clone(); c.position.x = -w / 2 + th / 2; d.position.x = w / 2 - th / 2; g.add(a, b, c, d); g.userData.parts = [a, b, c, d]; return g; }
const WOOD = lp(0xc8893c, { roughness: .8 });
const FR = add(frame(FW, FH, WOOD)); FR.position.set(0, OY, .02);
const BIG = add(frame(1.9, 1.7, new THREE.MeshStandardMaterial({ color: 0xff4d61, transparent: true, opacity: .75 }))); const SMALL = add(frame(1.25, 1.08, new THREE.MeshStandardMaterial({ color: 0xffb020, transparent: true, opacity: .8 })));
const RUB = add(frame(FW + .05, FH + .05, lp(0x15161a, { roughness: .9 }), .03)); RUB.position.set(0, OY, .02);
const SQ = add(new THREE.Group()); { const m = new THREE.MeshBasicMaterial({ color: 0x35d39a }); const a = M(new THREE.BoxGeometry(.25, .025, .01), m, false), b = M(new THREE.BoxGeometry(.025, .25, .01), m, false); a.position.set(.125, 0, 0); b.position.set(0, .125, 0); SQ.add(a, b); }
// malla
const MT = canvasTex(256, 256); { const x = MT.x; x.clearRect(0, 0, 256, 256); x.strokeStyle = 'rgba(60,64,72,.95)'; x.lineWidth = 2; for (let i = 0; i <= 256; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); } MT.tx.needsUpdate = true; MT.tx.wrapS = MT.tx.wrapT = THREE.RepeatWrapping; MT.tx.repeat.set(2, 2); }
const MG = new THREE.PlaneGeometry(FW - .1, FH - .1, 14, 14); const MP = MG.attributes.position.array.slice();
const MESH = add(M(MG, new THREE.MeshBasicMaterial({ map: MT.tx, transparent: true, side: THREE.DoubleSide, depthWrite: false }), false)); MESH.position.set(0, OY, .04);
const TEAR = add(M(new THREE.CircleGeometry(.14, 10), new THREE.MeshBasicMaterial({ color: 0x0e1630 }), false)); TEAR.position.set(.25, OY - .25, .05);
const STAP = parts(28, new THREE.MeshBasicMaterial({ color: 0xd9dde3 }), .02, new THREE.BoxGeometry(.06, .015, .015));
const HAND = add(new THREE.Group()); [-1, 1].forEach(sd => { const h = M(new THREE.TorusGeometry(.05, .014, 6, 12, Math.PI), lp(0x2b2f36)); h.position.set(sd * (FW / 2 - .035), 0, .06); h.rotation.z = sd * Math.PI / 2; HAND.add(h); });
// medida
const MEAS = add(new THREE.Group()); { const mm = new THREE.MeshBasicMaterial({ color: 0xffd23a }); const hz = M(new THREE.BoxGeometry(OW, .03, .03), mm, false); hz.position.set(0, OY + OH / 2 + .12, .2); const vt = M(new THREE.BoxGeometry(.03, OH, .03), mm, false); vt.position.set(OW / 2 + .12, OY, .2); MEAS.add(hz, vt); MEAS.userData = { hz, vt }; }
const MOS = add(new THREE.Group()); const MOSL = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); const b = sph(.035, new THREE.MeshBasicMaterial({ color: 0x111111 })); b.scale.set(1.6, 1, 1); g.add(b); [-1, 1].forEach(sd => { const w = M(new THREE.PlaneGeometry(.07, .03), new THREE.MeshBasicMaterial({ color: 0xcfe8ff, transparent: true, opacity: .7, side: THREE.DoubleSide }), false); w.position.set(0, .02, sd * .03); w.rotation.x = Math.PI / 2; g.add(w); g.userData['w' + sd] = w; }); MOS.add(g); MOSL.push(g); }
const RAI = add(makeRai(THREE, { traje: 'mecanico' }));
// ---------- tomas ----------
const ROOM = [[1.6, 2.4, 6.6], [1.2, 2.2, 5.8], [0, 1.5, .6], [0, 1.5, .6]], WIN = [[.6, 1.9, 4], [.4, 1.8, 3.5], [0, OY, 0], [0, OY, 0]], CLOSE = [[.6, 1.9, 2.2], [.4, 1.8, 2], [0, OY, 0], [0, OY, 0]], SIDE = [[1.8, 2, 2.2], [1.6, 1.9, 1.9], [.5, OY, 0], [.5, OY, 0]];
SHOTS = [
  [0, K.e1 - .3, ...ROOM],
  [K.e1 - .3, K.p3 - .3, ...WIN],
  [K.p3 - .3, K.p4 - .3, ...CLOSE],
  [K.p4 - .3, K.e4 + 1.2, ...SIDE],
  [K.e4 + 1.2, K.felic - .3, ...WIN],
  [K.felic - .3, END, [1.8, 2.6, 7.4], [2.4, 3, 8.6], [0, 1.6, .6], [0, 1.6, .6]]
];
function animWorld(t) {
  sunL.intensity = .35; hemi.intensity = .55; sunAt(0, 2, 2, 8);
  // medida
  MEAS.visible = inn(t, K.mides, K.p2); MEAS.userData.hz.scale.x = Math.max(.01, P(t, K.mides + .2, .7)); MEAS.userData.vt.scale.y = Math.max(.01, P(t, K.mides + 1, .7));
  // marcos de prueba
  BIG.visible = inn(t, K.p2 + .2, K.peq); BIG.position.set(Math.sin(t * 30) * .01 * (inn(t, K.p2 + .8, K.peq) ? 1 : 0), OY, .2 - eout(P(t, K.p2 + .2, .6)) * .0);
  SMALL.visible = inn(t, K.peq, K.e2); SMALL.position.set(0, OY, .02);
  // marco bueno: listones que llegan y se unen
  const fv = t > K.e2 + .2; FR.visible = fv; FR.userData.parts.forEach((p, i) => { const k = eout(P(t, K.e2 + .3 + i * .25, .6)); const dir = [[0, 1], [0, -1], [-1, 0], [1, 0]][i]; p.position.x = (i > 1 ? (dir[0] * (FW / 2 - .035)) : 0) + dir[0] * (1 - k) * .8; p.position.y = (i < 2 ? dir[1] * (FH / 2 - .035) : 0) + dir[1] * (1 - k) * .8; });
  SQ.visible = inn(t, K.unes + .3, K.p3); SQ.position.set(-FW / 2 + .07, OY - FH / 2 + .07, .07);
  // malla
  const mv = t > K.p3 - .1; MESH.visible = mv; const loose = inn(t, K.p3, K.e3 + .4) ? 1 : t < K.e3 + 1.6 ? 1 - P(t, K.e3 + .4, 1.2) : 0; const pa = MG.attributes.position.array;
  for (let i = 0; i < pa.length; i += 3) { const u = MP[i] / (FW - .1) + .5, v = MP[i + 1] / (FH - .1) + .5; pa[i + 2] = loose * (Math.sin(Math.PI * u) * Math.sin(Math.PI * v) * .16 + Math.sin(u * 9 + t * 2) * .02); pa[i + 1] = MP[i + 1] - loose * Math.sin(Math.PI * u) * Math.sin(Math.PI * v) * .08; } MG.attributes.position.needsUpdate = true;
  TEAR.visible = inn(t, K.p3 + 1.2, K.e3);
  // grapas: lado izq, lado der, arriba, abajo
  for (let i = 0; i < 28; i++) { const side = Math.floor(i / 7), k = i % 7; let x, y, rz = 0; const tt = side === 0 ? K.grapas + .2 : side === 1 ? K.contr : K.contr + .8 + (side - 2) * .4; if (side < 2) { x = (side ? 1 : -1) * (FW / 2 - .035); y = OY - FH / 2 + .12 + k * (FH - .24) / 6; rz = Math.PI / 2; } else { y = OY + (side === 2 ? 1 : -1) * (FH / 2 - .035); x = -FW / 2 + .12 + k * (FW - .24) / 6; } setP(STAP, i, x, y, .065, t > tt + k * .08, 1, 0); } STAP.instanceMatrix.needsUpdate = true;
  // goma
  const rb = P(t, K.e4 + .2, 1); RUB.visible = rb > 0; RUB.scale.set(1, 1, Math.max(.01, rb));
  // tiradores + sacar/poner
  HAND.visible = t > K.e5 + .3; const out = inn(t, K.e5 + 1.6, K.felic - .5) ? Math.sin(P(t, K.e5 + 1.6, 2.4) * Math.PI) : 0; const dz = out * .7;
  [FR, MESH, RUB, HAND].forEach(o => o.position.z = ({ [FR.id]: .02, [MESH.id]: .04, [RUB.id]: .02, [HAND.id]: .02 })[o.id] + dz); HAND.position.y = OY; STAP.position.z = dz;
  // mosquitos
  const mode = t < K.p1 ? 0 : t < K.e1 ? 1 : inn(t, K.peq + .3, K.e2) ? 2 : inn(t, K.p3 + 1.2, K.e3) ? 3 : inn(t, K.p4 + .3, K.e4 + .6) ? 4 : t > K.e1 ? 5 : 0;
  MOSL.forEach((m, i) => { const ph = (t * .25 + i / 14) % 1; let x, y, z; const wob = Math.sin(t * 7 + i) * .05;
    if (mode === 1 || mode === 2 || mode === 3 || mode === 4) { const ex = mode === 2 ? (i % 2 ? 1 : -1) * .7 : mode === 4 ? (i % 2 ? 1 : -1) * .79 : mode === 3 ? .25 : (Math.sin(i * 3) * .6); const ey = mode === 3 ? OY - .25 : OY + Math.cos(i * 2) * (mode === 4 ? .6 : .5); x = lerp(ex + Math.sin(i) * .5, ex + Math.sin(i * 5) * 1.2, ph); y = lerp(ey + .3, ey + Math.cos(i) * .6, ph) + wob; z = lerp(-1.5, 2.6, ph); }
    else { x = Math.sin(i * 2.3 + t * .8) * .6; y = OY + Math.cos(i * 1.7 + t) * .5 + wob; z = -.25 - (i % 3) * .15; }
    m.position.set(x, y, z); m.visible = mode > 0; m.userData.w1.rotation.y = Math.sin(t * 60 + i) * .8; m.userData['w-1'].rotation.y = -Math.sin(t * 60 + i) * .8; });
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(inn(t, K.p1, K.p1 + 1.6) || inn(t, K.p4, K.p4 + 1.3) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(1.45, 0, .9); RAI.rotation.y = -.3; RAI.visible = !inn(t, K.e1 - .3, K.felic - .3);
  const swat = inn(t, K.p1 + .3, K.e1 - .3); const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : swat ? { brazoD: 2 + Math.sin(t * 14) * .6, brazoI: -1.6 - Math.sin(t * 14) * .6 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 420;
  label(t, .3, K.p1 - .3, ['VENTANA', 'ABIERTA = FRESCO'], 540, Y, 96); label(t, K.p1, K.e1 - .3, ['¡Y ENTRAN', 'LOS MOSQUITOS!'], 540, Y, 100);
  label(t, K.e1, K.p2 - .3, ['MIDE EL HUECO', 'ANCHO Y ALTO'], 540, Y, 96); label(t, K.p2, K.peq - .2, ['MUY GRANDE', '= NO CABE'], 540, Y, 104); label(t, K.peq, K.e2 - .3, ['MUY PEQUEÑO', '= ENTRAN'], 540, Y, 104);
  label(t, K.e2, K.unes - .2, ['4 LISTONES', 'UN POCO MÁS PEQUEÑOS'], 540, Y, 80); label(t, K.unes, K.p3 - .3, ['ESQUINAS', 'EN ESCUADRA'], 540, Y, 104);
  label(t, K.p3, K.e3 - .3, ['MALLA FLOJA', '= SE ROMPE'], 540, Y, 104); label(t, K.e3, K.p4 - .3, ['ESTIRA Y GRAPA', 'LADO A LADO'], 540, Y, 96);
  label(t, K.p4, K.e4 - .3, ['RENDIJAS', 'EN LOS BORDES'], 540, Y, 104); label(t, K.e4, K.p5 - .3, ['TIRA DE GOMA', 'ALREDEDOR'], 540, Y, 100);
  label(t, K.p5, K.e5 - .3, ['¿Y PARA', 'LIMPIAR?'], 540, Y, 120); label(t, K.e5, K.felic - .3, ['2 TIRADORES', 'SALE Y ENTRA'], 540, Y, 100);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Te pican los mosquitos de noche?', ['Sí', 'No'], 1320);
}
