// ================= RAI TÉCNICO · LAVADORA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · revisa el manual de tu lavadora';
const KEYS = ['lavadora', 'puerta', 'moho', 'filtro', 'detergente', 'medida', 'nivelas', 'patas', 'humedad'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero la ropa sale'), e1: Q('Entonces después de'), moho: Q('Ahí adentro la humedad'), p2: Q('Pero el mal olor'), e2: Q('Entonces buscas el filtro'), pel: Q('Ahí se quedan'), p3: Q('Pero ahora la ropa'), e3: Q('Entonces usas la medida'), mas: Q('Más detergente no'), p4: Q('Pero cuando centrifuga'), e4: Q('Entonces la nivelas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 12, 9, 6.5, '#e3eef2', '#ffffff', 0xcfd6dc);
// ---------- lavadora en corte ----------
const WASH = add(new THREE.Group()); const WBODY = lp(0xf4f6fa);
{ const b = M(new THREE.BoxGeometry(2.6, 3, 2.4), WBODY); b.position.y = 1.7; WASH.add(b); const panel = box(2.6, .5, .1, lp(0xd9dde4)); panel.position.set(0, 3, 1.22); WASH.add(panel); }
const DRAWER = box(.8, .3, .5, lp(0xe9edf3)); DRAWER.position.set(-.7, 3, 1.1); WASH.add(DRAWER);
const DRUM = new THREE.Group(); { const d = M(new THREE.CylinderGeometry(1, 1, 1.6, 28, 1, true), lp(0xc9ced8, { metalness: .7, side: THREE.DoubleSide }), false); d.rotation.x = Math.PI / 2; DRUM.add(d); for (let i = 0; i < 3; i++) { const fin = box(.12, .2, 1.5, lp(0xaeb4bf)); fin.position.set(Math.cos(i * 2.09) * .9, Math.sin(i * 2.09) * .9, 0); fin.rotation.z = i * 2.09; DRUM.add(fin); } } DRUM.position.set(0, 1.7, .4); WASH.add(DRUM);
const GASKET = M(new THREE.TorusGeometry(.95, .12, 10, 32), lp(0x3a3f4c), false); GASKET.position.set(0, 1.7, 1.22); WASH.add(GASKET);
const DOORG = new THREE.Group(); { const ring = M(new THREE.TorusGeometry(.95, .14, 10, 32), lp(0xd9dde4, { metalness: .5 }), false); const gl = M(new THREE.CircleGeometry(.9, 32), lp(0x9fd6ff, { transparent: true, opacity: .4 }), false); gl.position.z = .02; ring.position.x = .95; gl.position.x = .95; DOORG.add(ring, gl); } DOORG.position.set(-.95, 1.7, 1.3); WASH.add(DOORG);
const HATCH = box(.5, .4, .06, lp(0xd9dde4)); HATCH.position.set(.8, .45, 1.22); WASH.add(HATCH);
const FEET = [[-1.1, -1], [1.1, -1], [-1.1, 1], [1.1, 1]].map(([x, z]) => { const f = cyl(.12, .14, .25, lp(0x3a3f4c), 10); f.position.set(x, .12, z); WASH.add(f); return f; });
// moho, pelusas, espuma, ropa
const MOLD = [0, 1, 2, 3, 4, 5].map(i => { const m = sph(.09, lp(0x2f6d3a)); const a = i * 1.05; m.position.set(Math.cos(a) * .95, 1.7 + Math.sin(a) * .95, 1.34); WASH.add(m); return m; });
const FILT = add(new THREE.Group()); { const c = cyl(.18, .18, .6, lp(0xd9dde4), 14); c.rotation.z = Math.PI / 2; FILT.add(c); for (let i = 0; i < 5; i++) { const l = sph(.09, lp(i < 3 ? 0x9a8a7a : 0xc9a227, { metalness: i < 3 ? 0 : .8 })); l.position.set(-.2 + i * .1, .18, 0); if (i >= 3) l.scale.set(1, .25, 1); FILT.add(l); } }
const CLOTHES = []; for (let i = 0; i < 8; i++) { const c = add(rbox(.5, .14, .4, .06, lp([0x3a7bd5, 0xff7a1a, 0x35d39a, 0xffd23a][i % 4]))); CLOTHES.push(c); }
const STAINS = add(new THREE.Group()); for (let i = 0; i < 10; i++) { const s = sph(.07, lp(0xffffff)); s.position.set(Math.sin(i * 2.3) * .5, Math.cos(i * 1.7) * .4, 0); STAINS.add(s); }
const CUP = add(new THREE.Group()); { const c = cyl(.22, .16, .4, lp(0x3aa0ff, { transparent: true, opacity: .8 }), 14); const l = box(.46, .04, .02, lp(0xffffff)); l.position.set(0, .05, .2); CUP.add(c, l); }
const FOAM = parts(30, lp(0xffffff), .14), AIR = parts(24, new THREE.MeshBasicMaterial({ color: 0xcfe8ff }), .06), STINK = [0, 1].map(() => { const p = puff(.4); p.children.forEach(c => c.material = lp(0x9ad66a, { transparent: true, opacity: .45 })); add(p); return p; });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const WV = [[2, 4.4, 12], [1.2, 4, 10.8], [0, 1.8, -2.4], [0, 2, -2.4]], DR = [[1.2, 2.6, 4], [.9, 2.4, 3.4], [0, 1.7, -2.2], [0, 1.7, -2.2]];
SHOTS = [
  [0, K.p1 - .3, ...WV],
  [K.p1 - .3, K.e2 - .3, ...DR],
  [K.e2 - .3, K.p3 - .3, [2, 1.3, 1.6], [1.8, 1.2, 1.2], [1.2, .6, -1.8], [1.2, .6, -1.8]],
  [K.p3 - .3, K.p4 - .3, [-1, 3.6, 3.4], [-.8, 3.4, 2.8], [-.6, 2.6, -2.4], [-.6, 2.6, -2.4]],
  [K.p4 - .3, K.felic - .3, [2.6, 2.6, 6], [2.2, 2.2, 5.2], [0, .9, -2.6], [0, .9, -2.6]],
  [K.felic - .3, END, [2, 4.4, 12], [2.8, 5.2, 14], [0, 2, -2.4], [0, 2, -2.4]]
];
function animWorld(t) {
  sunAt(0, 0, 0, 16);
  // caminar al centrifugar
  const spin = inn(t, K.p4, K.e4 + .3), walk = spin ? Math.min(1, P(t, K.p4, 3)) * .6 : 0; WASH.position.set(Math.sin(t * 30) * (spin ? .06 : 0) + walk * .5, 0, -3.6 + (spin ? Math.cos(t * 27) * .05 : 0)); WASH.rotation.z = spin ? Math.sin(t * 25) * .02 : 0;
  DRUM.rotation.z = -t * (spin ? 20 : 1.5);
  FEET.forEach((f, i) => { f.scale.y = t > K.e4 && (i === 1 || i === 3) ? 1.6 : 1; });
  // puerta abierta después del lavado
  const open = t > K.e1 - .2 && !spin; DOORG.rotation.y = open ? -1.6 : 0;
  MOLD.forEach(m => { m.visible = inn(t, K.p1, K.e1 + 2.5); });
  STINK.forEach((s, i) => { s.visible = inn(t, K.p1, K.e1) || inn(t, K.p2, K.e2 + 1); const ph = (t * .35 + i / 2) % 1; s.position.set(WASH.position.x + .4 + i * .5, 2.6 + ph * 1.4, -2.2); s.scale.setScalar(.5 + ph * .6); });
  for (let i = 0; i < 24; i++) { const ph = (t * .5 + i / 24) % 1; setP(AIR, i, 2.6 - ph * 2.6, 1.3 + (i % 5) * .2, -1.6 + Math.sin(i) * .3, inn(t, K.e1, K.p2), 1); } AIR.instanceMatrix.needsUpdate = true;
  // filtro
  const fo = inn(t, K.e2, K.p3 + .3); HATCH.rotation.x = fo ? -1.2 : 0; FILT.visible = fo; FILT.position.set(WASH.position.x + .8 + (fo ? Math.min(1, P(t, K.e2 + .4, .8)) * .9 : 0), .45, -2.2 + Math.min(1, P(t, K.e2 + .4, .8)) * .6);
  // ropa con manchas, espuma, medida
  const stain = inn(t, K.p3, K.e3 + .3); STAINS.visible = stain; STAINS.position.set(WASH.position.x - .7, 3.9, -2.2);
  CLOTHES.forEach((c, i) => { const over = spin && t < K.e4 + .3; c.visible = stain ? i < 1 : true; c.position.set(stain ? WASH.position.x - .7 : WASH.position.x + Math.cos(t * (spin ? 20 : 1.5) + i * .8) * (over ? .75 : .6), stain ? 3.8 : 1.7 + Math.sin(t * (spin ? 20 : 1.5) + i * .8) * (over ? .75 : .6), stain ? -2.25 : -3.2 + (i % 3) * .3); c.scale.setScalar(stain && i === 0 ? 2.4 : 1); });
  for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; setP(FOAM, i, WASH.position.x - .7 + Math.sin(i * 2.1) * .4, 3.1 + ph * .8, -2.4 + Math.cos(i) * .2, inn(t, K.p3 + 1.5, K.e3), 1 - ph * .5); } FOAM.instanceMatrix.needsUpdate = true;
  CUP.visible = inn(t, K.e3, K.p4); CUP.position.set(WASH.position.x - .7, 3.6, -2.2);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > K.felic - .3 || t < K.p1 ? 2.4 : 3.4, 0, t > K.felic - .3 || t < K.p1 ? -.4 : -1.2); RAI.rotation.y = -.6;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, .3, K.p1 - .3, ['¿ROPA', 'LIMPIA?'], 540, 1060, 104); label(t, K.p1, K.e1 - .3, ['HUELE A', 'HUMEDAD'], 540, 1060, 100);
  label(t, K.e1, K.p2 - .3, t < K.moho ? ['PUERTA', 'ABIERTA'] : ['LA HUMEDAD', 'CRÍA MOHO'], 540, 1060, 96);
  label(t, K.p2, K.e2 - .3, ['SIGUE EL', 'MAL OLOR'], 540, 1060, 100); label(t, K.e2, K.p3 - .3, t < K.pel ? ['LIMPIA EL', 'FILTRO'] : ['PELUSAS, PELOS', 'Y MONEDAS'], 540, 1060, 88);
  label(t, K.p3, K.e3 - .3, ['DEMASIADO', 'DETERGENTE'], 540, 1060, 96); label(t, K.e3, K.p4 - .3, t < K.mas ? ['LA MEDIDA', 'DEL ENVASE'] : ['MÁS DETERGENTE', 'NO LAVA MÁS'], 540, 1060, 86);
  label(t, K.p4, K.e4 - .3, ['¡BRINCA Y', 'CAMINA!'], 540, 1060, 100); label(t, K.e4, K.felic - .3, ['NIVELA LAS PATAS', 'Y NO LA LLENES'], 540, 1060, 80);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Cada cuánto limpias tu lavadora?', ['Cada mes', 'Nunca'], 1320);
}
