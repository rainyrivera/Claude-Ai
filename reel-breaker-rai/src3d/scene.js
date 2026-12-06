// ================= RAI TÉCNICO · BREAKER MÁS GRANDE (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · cambios eléctricos: solo un electricista';
const KEYS = ['breaker', 'cable', 'corriente', 'calienta', 'plástico', 'chispa', 'circuito', 'grueso', 'medida', 'electricista', 'quemado', 'pared'];
const KW = { grande: T('grande'), dispara: T('dispara'), pero1: T('pero'), molestarte: T('molestarte'), cuidando: T('cuidando'), corriente: T('corriente'), calienta: T('calienta'), ent1: T('entonces'), finito: T('finito'), apaga: T('apaga'), ablanda: T('ablanda'), pero2: T('pero', 3), tocan: T('tocan'), chispa: T('chispa'), quema: T('quema'), ent2: T('entonces', 2), aviso: T('aviso'), circuito: T('circuito'), repartes: T('repartes'), diferentes: T('diferentes'), pero3: T('pero', 4), grueso: T('grueso'), medida: T('medida'), detalle: T('detalle'), prendido: T('prendido'), quemado: T('quemado'), electricista: T('electricista'), felic: T('felicidades'), coment: T('comentarios') };
room(0, 0, 18, 12, 11, '#e8e2d4', '#ffffff', 0xc9a77c);
// pared en corte (el cable va por dentro)
const WALLC = add(M(new THREE.BoxGeometry(16, 8, .8), lp(0xd8cdb8, { transparent: true, opacity: .4, depthWrite: false }), false)); WALLC.position.set(0, 4, -4.6);
// panel de breakers
const PANEL = add(new THREE.Group()); { const b = rbox(2.2, 3, .3, .06, lp(0x9aa0aa)); const inn2 = box(1.9, 2.7, .05, lp(0x2a2d36)); inn2.position.z = .16; PANEL.add(b, inn2); PANEL.userData.br = []; for (let i = 0; i < 8; i++) { const s = rbox(.7, .38, .15, .03, lp(0xf4f4f4)); s.position.set(-.45 + (i % 2) * .9, .95 - Math.floor(i / 2) * .62, .22); PANEL.add(s); PANEL.userData.br.push(s); } } PANEL.position.set(-6, 5, -4.1);
const BIG = PANEL.userData.br[0]; const TAG = add(texPlane(1.1, .45, 110, 45, (x) => { x.fillStyle = '#d8302a'; rrp(x, 0, 0, 0, 110, 45, 8); x.fill(); x.font = '900 24px I'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('GRANDE', 55, 31); })); TAG.position.set(-7.4, 6.2, -3.85);
// cables dentro de la pared: del panel a los enchufes
const CU = lp(0xd9822b, { metalness: .6, roughness: .35, emissive: 0xff2200, emissiveIntensity: 0 }), INS = lp(0xf4f4f4, { emissive: 0x5a2a00, emissiveIntensity: 0 });
function wire(pts, r, mat) { const g0 = new THREE.Group(); for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1], d = q.clone().sub(p), L = d.length(); const c = cyl(r, r, L, mat, 8); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); g0.add(c); } add(g0); return g0; }
const W1P = [V(-6, 3.5, -4.6), V(-6, 1, -4.6), V(2, 1, -4.6), V(2, 1.2, -4.6)]; const W1 = wire(W1P, .09, INS), W1C = wire(W1P, .05, CU);
const W2 = wire([V(-5.6, 3.5, -4.6), V(-5.6, .6, -4.6), V(6, .6, -4.6), V(6, 1.2, -4.6)], .09, lp(0xf4f4f4));
const THICK = wire(W1P, .22, lp(0xd9822b, { metalness: .5, roughness: .4 }));
function outlet(x) { const o = add(texPlane(.6, .9, 60, 90, (c, w, h) => { c.fillStyle = '#f4f4f4'; rrp(c, 0, 0, 0, w, h, 8); c.fill(); c.fillStyle = '#333'; c.fillRect(18, 26, 6, 14); c.fillRect(36, 26, 6, 14); })); o.position.set(x, 1.4, -4.15); return o; }
const O1 = outlet(2), O2 = outlet(6);
// aparatos
const APP = [['aire', [1.8, .9, .8], 0xf4f4f4, [1, 5.2, -3.6]], ['micro', [1.6, 1, 1.1], 0xe4e6ea, [1.6, 2.4, -3]], ['plancha', [.9, .4, .5], 0x3a7bd5, [3.2, 2.4, -3]], ['secador', [.6, .9, .5], 0xff7aa8, [4.2, 2.4, -3]]].map(([n, s, c, p]) => { const g0 = add(rbox(s[0], s[1], s[2], .08, lp(c))); g0.position.set(...p); g0.userData.p0 = V(...p); return g0; });
const TABLE = add(box(5, .2, 1.6, lp(0x9a6b42))); TABLE.position.set(3, 1.85, -3);
// zona B: el cable gigante por dentro
const BX = 30; room(BX, 0, 20, 12, 11, '#e8e2d4', '#ffffff', 0xc9a77c);
const BIGC = add(new THREE.Group()); const WIRES = []; { const sheath = M(new THREE.CylinderGeometry(1.4, 1.4, 8, 32, 1, true), lp(0xf4f4f4, { transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false })); sheath.rotation.z = Math.PI / 2; BIGC.add(sheath); for (const [y, c] of [[.5, 0x2b5fd0], [-.5, 0xd8302a]]) { const ins = M(new THREE.CylinderGeometry(.5, .5, 8.2, 24), lp(c, { transparent: true, opacity: .55 })); ins.rotation.z = Math.PI / 2; ins.position.y = y; const cu = cyl(.26, .26, 8.4, lp(0xd9822b, { metalness: .7, roughness: .3, emissive: 0xff2200, emissiveIntensity: 0 }), 18); cu.rotation.z = Math.PI / 2; cu.position.y = y; BIGC.add(ins, cu); WIRES.push({ ins, cu }); } } BIGC.position.set(BX, 4.2, -2); BIGC.rotation.y = .5; BIGC.scale.set(.8, 1, 1);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
const ELEC = parts(40, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .08), SPK = parts(30, new THREE.MeshBasicMaterial({ color: 0xfff27a }), .07), FIRE = parts(40, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .12), SMOKE = [0, 1, 2].map(() => { const p = puff(.6); p.children.forEach(c => c.material = lp(0x5a5a5a, { transparent: true, opacity: .6 })); add(p); return p; });
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
// ---------- tomas ----------
const inB = t => t >= KW.ent1 - .3 && t < KW.ent2 - .3;
SHOTS = [
  [0, KW.pero1 - .3, [-2, 5.5, 8], [-3, 5.2, 7], [-6, 5, -4], [-6, 5, -4]],
  [KW.pero1 - .3, KW.ent1 - .3, [0, 3.4, 8], [-1.5, 3, 7], [-2, 1.4, -4.6], [-2.5, 1.3, -4.6]],
  [KW.ent1 - .3, KW.ent2 - .3, [BX + 4, 6.5, 19], [BX + 2, 5.8, 16], [BX, 4.2, -2], [BX + .4, 4.2, -2]],
  [KW.ent2 - .3, KW.pero3 - .3, [4, 6, 14], [3, 5.6, 13], [1.5, 2.4, -3.6], [2.5, 2, -3.6]],
  [KW.pero3 - .3, KW.detalle - .3, [-1, 3.2, 7], [-2, 3, 6.4], [-2.5, 1.3, -4.6], [-2.5, 1.3, -4.6]],
  [KW.detalle - .3, KW.felic - .3, [-2, 5.5, 8], [-3, 5.3, 7.2], [-6, 5, -4], [-6, 5, -4]],
  [KW.felic - .3, END, [2, 6, 15], [3, 7, 17], [-1, 3, -3], [-1, 3, -3]]
];
SHAKE = [[KW.chispa - .1, KW.chispa + .5, .06]];
function animWorld(t) {
  sunAt(inB(t) ? BX : 0, 0, -2, 16);
  // breaker grande
  TAG.visible = t > KW.grande - .3 && t < KW.ent2; BIG.material.color.set(TAG.visible ? 0xd8302a : 0xf4f4f4);
  // muchos aparatos en el mismo circuito → repartidos
  const split = t > KW.repartes - .2; APP.forEach((a, i) => { const p = a.userData.p0.clone(); if (split && i >= 2) p.x += 4; a.position.lerp(p, 1); a.visible = t > KW.dispara - .5 || t < 1e9; });
  W2.visible = t > KW.repartes - .3;
  // el cable delgado se calienta
  const heat = t > KW.calienta - .3 && t < KW.ent2 ? clamp(P(t, KW.calienta - .3, 3)) : 0; CU.emissiveIntensity = heat * .9; INS.emissiveIntensity = heat * .5;
  THICK.visible = t > KW.grueso - .3; W1.visible = W1C.visible = !THICK.visible;
  for (let i = 0; i < 40; i++) { const ph = (t * (split ? .3 : .6) + i / 40) % 1; const p = along(W1P, ph); setP(ELEC, i, p.x, p.y, p.z + .1, t > KW.corriente - .3 && !inB(t) && i < (split ? 20 : 40), 1); } ELEC.instanceMatrix.needsUpdate = true;
  // zona B: el cable por dentro
  const hot = clamp(P(t, KW.finito, 2)), soft = clamp(P(t, KW.ablanda - .3, 2)), touch = eio(P(t, KW.tocan - .5, 1));
  WIRES.forEach((w, i) => { w.cu.material.emissiveIntensity = hot * .9; w.ins.scale.set(1, 1 - soft * .25, 1 + soft * .15); w.ins.position.y = (i ? -.5 : .5) * (1 - touch * .55); w.cu.position.y = w.ins.position.y; });
  const sp = inn(t, KW.chispa - .2, KW.ent2); for (let i = 0; i < 30; i++) { const ph = (t * 3 + i * .137) % 1, a = i * 2.4; setP(SPK, i, BX + Math.cos(a) * ph * 1.6, 4.2 + Math.sin(a) * ph * 1.3, -1 + Math.sin(a * 2) * ph, sp, 1 - ph); } SPK.instanceMatrix.needsUpdate = true;
  const fire = inn(t, KW.quema - .5, KW.ent2); for (let i = 0; i < 40; i++) { const ph = (t * 1.2 + i / 40) % 1; setP(FIRE, i, BX - 2.5 + (i % 10) * .5 + Math.sin(t * 6 + i) * .15, 5.2 + ph * 2.5, -2 + Math.cos(i) * .5, fire, (1 - ph) * 1.4); } FIRE.instanceMatrix.needsUpdate = true;
  SMOKE.forEach((s, i) => { const on = fire || inn(t, KW.quemado - .5, KW.electricista + .5); s.visible = on; const ph = (t * .3 + i / 3) % 1; s.position.copy(fire ? V(BX - 1 + i, 6.5 + ph * 3, -2.4) : V(-6 + i * .4, 6.6 + ph * 2, -3.8)); s.scale.setScalar(.6 + ph); });
  // el breaker se dispara (aviso)
  const trip = inn(t, KW.dispara - .3, KW.pero1) || inn(t, KW.aviso - .3, KW.repartes) || inn(t, KW.prendido - .3, KW.electricista); BIG.position.y = .95 + (trip ? (Math.floor(t * 2) % 2 ? .12 : 0) : 0);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const zoneB = inB(t); RAI.position.set(zoneB ? BX + 4.6 : t > KW.felic - .3 ? 2 : t < KW.pero1 - .3 ? -3.4 : -9.4, 0, zoneB ? 2.4 : -.6); RAI.rotation.y = zoneB ? -.6 : -.3;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.dispara - .4, KW.pero1 - .3, ['¿YA NO SE', 'DISPARA?'], 540, 1100, 100);
  label(t, KW.cuidando - .3, KW.ent1 - .3, ['CUIDA', 'EL CABLE'], 540, 1100, 104);
  label(t, KW.finito - .4, KW.ablanda - .3, ['NADIE LO', 'APAGA'], 540, 1100, 100); label(t, KW.ablanda - .3, KW.pero2 - .3, ['SE DERRITE', 'POR DENTRO'], 540, 1100, 92);
  label(t, KW.chispa - .3, KW.quema - .3, ['CORTO-', 'CIRCUITO'], 540, 1100, 96); label(t, KW.quema - .3, KW.ent2 - .3, ['¡INCENDIO!'], 540, 1080, 108);
  label(t, KW.aviso - .3, KW.repartes - .3, ['ES UN', 'AVISO'], 540, 1100, 104); label(t, KW.repartes - .3, KW.pero3 - .3, ['CIRCUITOS', 'DIFERENTES'], 540, 1100, 92);
  label(t, KW.grueso - .5, KW.detalle - .3, ['CABLE GRUESO +', 'BREAKER A LA MEDIDA'], 540, 1100, 76);
  label(t, KW.quemado - .5, KW.felic - .3, ['NO LO SUBAS:', 'ELECTRICISTA'], 540, 1100, 84);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿A ti se te dispara la luz?', ['Sí, mucho', 'Casi nunca'], 1320);
}
