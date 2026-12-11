// ================= RAI TÉCNICO · INODORO QUE CORRE (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · cierra la llave del agua antes de tocar el tanque';
const KEYS = ['tanque', 'fuga', 'litros', 'colorante', 'taza', 'sapito', 'gomita', 'llave', 'tubo', 'flotador', 'cadena', 'barata'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero el agua del'), fuga: Q('Una fuga'), e1: Q('Entonces haces'), media: Q('Si a la media'), p2: Q('Pero por dónde'), sap: Q('Por el sapito'), dura: Q('Con el tiempo'), e2: Q('Entonces cierras'), bar: Q('Es una pieza'), p3: Q('Pero ahora el'), e3: Q('Entonces bajas'), p4: Q('Pero el sapito nuevo'), e4: Q('Entonces le dejas'), rep: Q('Y repites'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 10, 8, 7, '#cfe8f0', '#ffffff', 0xe8e1d4);
const Z0 = -2.6, TZ = -.5 + Z0, BOT = 1.65, TUBE = 2.95;
const WH = lp(0xffffff, { roughness: .35 });
// ---------- inodoro ----------
{ const base = cyl(.55, .7, 1, WH, 24); base.position.set(0, .5, .5 + Z0); add(base);
  const bowl = cyl(.95, .6, .5, WH, 28); bowl.position.set(0, 1.15, .7 + Z0); add(bowl);
  const seat = M(new THREE.TorusGeometry(.82, .1, 10, 28), WH); seat.rotation.x = Math.PI / 2; seat.position.set(0, 1.47, .7 + Z0); add(seat);
  const tb = box(2.3, .12, 1, WH); tb.position.set(0, BOT - .06, TZ); add(tb);
  const bk = box(2.3, 1.9, .08, WH); bk.position.set(0, BOT + .95, TZ - .46); add(bk);
  [-1.12, 1.12].forEach(x => { const s = box(.08, 1.9, 1, lp(0xffffff, { transparent: true, opacity: .45, roughness: .3 })); s.position.set(x, BOT + .95, TZ); add(s); });
  const fr = box(2.3, 1.9, .04, lp(0xdff4ff, { transparent: true, opacity: .14, roughness: .1, depthWrite: false })); fr.position.set(0, BOT + .95, TZ + .48); add(fr);
  const lid = rbox(2.4, .14, 1.1, .05, WH); lid.position.set(0, BOT + 1.97, TZ); add(lid);
  const hd = cyl(.06, .06, .35, lp(0xc8ccd2, { metalness: .7, roughness: .3 }), 10); hd.rotation.x = Math.PI / 2; hd.position.set(-.85, BOT + 1.6, TZ + .62); add(hd); }
const WATER = add(box(2.14, 1, .86, lp(0x3a8fe0, { transparent: true, opacity: .45, roughness: .1, depthWrite: false })));
const BOWLW = add(cyl(.72, .72, .04, lp(0x7cc0f0, { roughness: .1 }), 28)); BOWLW.position.set(0, 1.41, .7 + Z0);
// válvula de descarga, tubo del medio, sapito
const SEATR = add(M(new THREE.TorusGeometry(.26, .05, 8, 20), lp(0x2a2d35))); SEATR.rotation.x = Math.PI / 2; SEATR.position.set(.3, BOT + .06, TZ);
const OVER = add(cyl(.09, .09, TUBE - BOT, lp(0x9aa3b0), 12)); OVER.position.set(.75, BOT + (TUBE - BOT) / 2, TZ - .2);
const FLAP = add(new THREE.Group()); { const f = cyl(.3, .3, .09, lp(0x7a3a2a), 20); f.position.z = .3; FLAP.add(f); FLAP.userData.f = f; } FLAP.position.set(.3, BOT + .12, TZ - .3);
// válvula de llenado + flotador
const FILL = add(cyl(.08, .08, 1.5, lp(0x6b7380), 10)); FILL.position.set(-.7, BOT + .75, TZ);
const FLOAT = add(cyl(.22, .22, .3, lp(0x2a2d35), 16));
// palanca + cadena
const LEVER = add(box(1.2, .05, .06, lp(0xc8ccd2, { metalness: .6 }))); LEVER.position.set(-.25, BOT + 1.6, TZ + .3);
const BEADS = []; for (let i = 0; i < 10; i++) BEADS.push(add(sph(.035, lp(0xc8ccd2, { metalness: .6 }), 8)));
// llave de paso
const VALVE = add(new THREE.Group()); { const p = cyl(.07, .07, 1.2, lp(0xc8ccd2, { metalness: .6 }), 10); p.position.y = .6; const h = rbox(.36, .14, .08, .03, lp(0xd5402b)); h.position.set(0, .85, .14); VALVE.add(p, h); VALVE.userData.h = h; } VALVE.position.set(-.8, 0, TZ - .3);
// partículas
const LEAK = parts(24, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .06), DYE = parts(10, new THREE.MeshBasicMaterial({ color: 0x8a3ad6 }), .08), OVF = parts(18, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .06);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const WIDE = [[3.2, 4.6, 8], [2.4, 4, 6.6], [.6, 2, Z0], [.6, 2, Z0]], TANK = [[1.2, 3.1, 1.6], [.8, 2.9, 1.1], [.1, 2.4, TZ], [.1, 2.4, TZ]], FL = [[1.3, 2.9, .4], [1, 2.7, -.2], [.3, 2.35, TZ], [.3, 2.3, TZ]], BOWLV = [[.4, 3.4, 1.8], [.2, 3.2, 1.2], [0, 1.3, .3 + Z0], [0, 1.3, .3 + Z0]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.e1 - .3, ...TANK],
  [K.e1 - .3, K.media - .3, ...TANK],
  [K.media - .3, K.p2 - .3, ...BOWLV],
  [K.p2 - .3, K.e2 - .3, ...FL],
  [K.e2 - .3, K.p3 - .3, [2.4, 2.6, 2.6], [1.8, 2.6, 1.8], [-.2, 1.6, TZ], [.2, 2, TZ]],
  [K.p3 - .3, K.p4 - .3, [1.6, 3.4, 1.4], [1.2, 3.2, 1], [.1, 2.7, TZ], [-.2, 2.7, TZ]],
  [K.p4 - .3, K.rep - .3, [1.4, 2.8, 1.2], [1, 2.6, .8], [.3, 2.4, TZ], [.3, 2.2, TZ]],
  [K.rep - .3, K.felic - .3, ...BOWLV],
  [K.felic - .3, END, [3.2, 4.6, 8], [3.8, 5.2, 9.6], [.6, 2, Z0], [.6, 2, Z0]]
];
function animWorld(t) {
  sunAt(0, 0, Z0, 12);
  // nivel del agua en el tanque
  let L = 2.75; const drain = P(t, K.e2 + .8, 1.2), refill = P(t, K.bar, 1.5);
  if (t > K.e2 + .8 && t < K.bar + 1.5) L = lerp(2.75, BOT + .05, drain) + (t > K.bar ? (2.75 - BOT) * refill : 0);
  if (t > K.p3 - .2 && t < K.e3 + 1.6) L = lerp(2.75, 3.03, P(t, K.p3, 1.2)) - (t > K.e3 + .2 ? .28 * P(t, K.e3 + .2, 1.2) : 0);
  const h = Math.max(.02, L - BOT); WATER.scale.y = h; WATER.position.set(0, BOT + h / 2, TZ);
  // colorante
  const dyeT = P(t, K.e1 + .9, 1.6) * (1 - P(t, K.e2 + .8, .6)), dye2 = P(t, K.rep + .4, 1);
  WATER.material.color.setRGB(...[0x3a, 0x8f, 0xe0].map((c, i) => lerp(c, [0x8a, 0x3a, 0xd6][i], Math.max(dyeT, dye2)) / 255));
  const bowlDye = P(t, K.media + .2, 1.2) * (1 - P(t, K.e2 + .5, .5)); BOWLW.material.color.setRGB(lerp(.49, .54, bowlDye), lerp(.75, .23, bowlDye), lerp(.94, .84, bowlDye));
  for (let i = 0; i < 10; i++) { const ph = (t * 1.2 + i / 10) % 1; const on = inn(t, K.e1 + .4, K.e1 + 2.4) || inn(t, K.rep, K.rep + 1.6); setP(DYE, i, -.1 + (i % 3) * .2, 3.7 - ph * 1.2, TZ + .1, on, 1); } DYE.instanceMatrix.needsUpdate = true;
  // sapito: viejo deja pasar; cadena tensa lo levanta
  const newF = t > K.bar - .4; FLAP.userData.f.material.color.set(newF ? 0x1d1f25 : 0x7a3a2a); FLAP.userData.f.scale.set(1, inn(t, K.sap, K.e2 + .8) ? 1.3 : 1, inn(t, K.dura, K.e2) ? .92 : 1);
  const tight = inn(t, K.p4 - .2, K.e4 + .6); const oldLeak = t < K.bar - .4 && !inn(t, K.e2 + .8, K.bar + 1.5);
  FLAP.rotation.x = tight ? -.28 : oldLeak ? -.1 : 0; FLAP.visible = !inn(t, K.e2 + 1.6, K.bar - .4);
  const leaking = (oldLeak && t > K.p1 - .5) || tight;
  for (let i = 0; i < 24; i++) { const ph = (t * .9 + i / 24) % 1; let x, y, z; if (ph < .45) { x = .3 + Math.sin(i) * .2; y = BOT + .1 - ph * .4; z = TZ; } else { const k = (ph - .45) / .55; x = Math.sin(i) * .5; y = BOT - .1 - k * .25; z = lerp(TZ + .2, .3 + Z0, k); } setP(LEAK, i, x, y, z, leaking && t < K.felic - .3, 1); } LEAK.instanceMatrix.needsUpdate = true;
  // desborde por el tubo del medio
  const over = L > TUBE + .02; for (let i = 0; i < 18; i++) { const ph = (t * 1.1 + i / 18) % 1; setP(OVF, i, .75 + Math.sin(i * 3) * .05, TUBE + .02 - ph * (TUBE - BOT), TZ - .2, over, 1); } OVF.instanceMatrix.needsUpdate = true;
  // flotador
  const fy = t > K.e3 + .2 ? lerp(2.95, 2.7, P(t, K.e3 + .2, 1.2)) : 2.95; FLOAT.position.set(-.7, Math.min(fy, L - .05), TZ);
  // cadena
  const top = V(.3, BOT + 1.6, TZ - .05), bot = V(.3, BOT + .2, TZ - .12); BEADS.forEach((b, i) => { const k = i / 9; const p = top.clone().lerp(bot, k); if (!tight) p.x += Math.sin(k * Math.PI) * (inn(t, K.e4, K.felic + 9) ? .28 : .12); b.position.copy(p); });
  // llave de paso
  VALVE.userData.h.rotation.z = t > K.e2 + .2 ? -Math.PI / 2 * P(t, K.e2 + .2, .5) * (1 - P(t, K.bar, .4)) : 0;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.media, K.media + 1.2) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3; RAI.position.set(wide ? 2.9 : -2.6, 0, wide ? Z0 + .2 : Z0 + .6); RAI.rotation.y = wide ? -.5 : .5;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['INODORO', '= BAÑO LISTO'], 540, 1060, 100);
  label(t, K.p1, K.fuga - .2, ['CORRE', 'Y CORRE'], 540, 1060, 104); label(t, K.fuga, K.e1 - .3, ['CIENTOS DE', 'LITROS AL DÍA'], 540, 1060, 96);
  label(t, K.e1, K.media - .3, ['PRUEBA DEL', 'COLORANTE'], 540, 1060, 100); label(t, K.media, K.p2 - .3, ['¿SALIÓ DE COLOR', 'EN LA TAZA? = FUGA'], 540, 1060, 78);
  label(t, K.p2, K.dura - .3, ['EL SAPITO', '(LA GOMITA)'], 540, 1060, 100); label(t, K.dura, K.e2 - .3, ['SE PONE DURO', 'Y NO TAPA'], 540, 1060, 96);
  label(t, K.e2, K.bar - .2, ['CIERRA LA LLAVE', 'Y VACÍA EL TANQUE'], 540, 1060, 80); label(t, K.bar, K.p3 - .3, ['SAPITO NUEVO', '= PIEZA BARATA'], 540, 1060, 88);
  label(t, K.p3, K.e3 - .3, ['SE SALE POR', 'EL TUBO DEL MEDIO'], 540, 1060, 84); label(t, K.e3, K.p4 - .3, ['BAJA EL', 'FLOTADOR'], 540, 1060, 104);
  label(t, K.p4, K.e4 - .3, ['CADENA TENSA', '= NO TAPA'], 540, 1060, 96); label(t, K.e4, K.rep - .3, ['DÉJALE UN', 'POQUITO DE JUEGO'], 540, 1060, 88);
  label(t, K.rep, K.felic - .3, ['REPITE LA', 'PRUEBA'], 540, 1060, 104);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Tu inodoro se queda corriendo?', ['Sí', 'No'], 1320);
}
