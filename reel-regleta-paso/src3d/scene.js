// ================= ESTILO D · LA REGLETA SOBRECARGADA =================
const DISC = 'Recreación ilustrativa · revisa la potencia máxima de tu regleta';
const KEYS = ['regleta', 'corriente', 'vatios', 'cable', 'cobre', 'plástico', 'cortocircuito', 'chispa', 'incendio', 'breaker', 'pared', 'protección', 'electricista', 'máximo', 'calienta'];
const KW = { plancha1: T('plancha'), cafetera1: T('cafetera'), microondas1: T('microondas'), derretida: T('derretida'), peor: T('peor'), uno: T('uno'), corriente1: T('corriente'), poquita: T('poquita'), muchisima: T('muchísima'), calientan: T('calientan'), secador1: T('secador'), calentador: T('calentador'), dos: T('dos'), solo: T('solo'), cable1: T('cable'), manguera1: T('manguera'), tres: T('tres'), maximo: T('máximo'), vatios: T('vatios'), plancha3: T('plancha', 3), sumale: T('súmale'), pasaste: T('pasaste'), susc: T('suscríbete'), cuatro: T('cuatro'), calienta: T('calienta'), cobre: T('cobre'), ablandar: T('ablandar'), cinco: T('cinco', 2), blandito: T('blandito'), tocar: T('tocar'), cortocircuito: T('cortocircuito'), chispa: T('chispa'), quemado: T('quemado'), cortinas: T('cortinas'), incendio: T('incendio'), seis: T('seis'), breaker1: T('breaker'), salta: T('salta'), peor2: T('peor', 2), multiplicas: T('multiplicas'), haces: T('haces'), directo: T('directo'), pequenas: T('pequeñas'), proteccion: T('protección'), toca: T('toca'), electricista: T('electricista'), coment: T('comentarios') };
room(0, 0, 24, 12, 12, '#cfe3d6', '#ffffff', 0xc9a77c);
counter(-1, -4.5, 12, 2.6, 3, 0xf2a65e, 0xe9e3d6);
// ---------- aparatos ----------
function plancha() { const g0 = new THREE.Group(); const b = M(new THREE.ConeGeometry(.6, 1.4, 3), lp(0x3a7bd5)); b.rotation.set(Math.PI / 2, 0, 0); b.scale.set(1, 1, .35); b.position.y = .25; const h = M(new THREE.TorusGeometry(.35, .08, 6, 12, Math.PI), lp(0x1d2029)); h.position.set(0, .55, 0); h.rotation.y = Math.PI / 2; g0.add(b, h); return g0; }
function cafetera() { const g0 = new THREE.Group(); const b = rbox(.9, 1.6, .9, .1, lp(0x2a2d36)); b.position.y = .8; const j = cyl(.35, .4, .7, lp(0x9fd0ff, { transparent: true, opacity: .6 }), 16); j.position.set(0, .4, .45); g0.add(b, j); return g0; }
function micro() { const g0 = new THREE.Group(); const b = rbox(1.9, 1.1, 1.3, .08, lp(0xe4e6ea)); b.position.y = .55; const d = box(1.2, .8, .05, 0x2a2d36); d.position.set(-.25, .55, .66); g0.add(b, d); return g0; }
function secador() { const g0 = new THREE.Group(); const b = cyl(.28, .32, 1, lp(0xff7aa8), 14); b.rotation.z = Math.PI / 2; b.position.y = .9; const h = cyl(.14, .14, .8, lp(0xff7aa8), 10); h.position.set(.2, .45, 0); g0.add(b, h); return g0; }
function cargadorC() { const g0 = new THREE.Group(); const b = rbox(.35, .35, .3, .05, lp(0xf4f4f4)); b.position.y = .2; g0.add(b); return g0; }
const APS = [[plancha(), -5.6, 'p'], [cafetera(), -3.6, 'c'], [micro(), -1.2, 'm'], [secador(), 1.4, 's'], [cargadorC(), 3.2, 'g']].map(([o, x]) => { add(o); o.position.set(x, 3, -4.5); return o; });
// regleta en el piso y cables
const STRIP = add(new THREE.Group()); { const b = rbox(4.2, .35, .9, .08, lp(0xf4f4f4)); b.position.y = .2; STRIP.add(b); for (let i = 0; i < 5; i++) { const s = texPlane(.5, .5, 50, 50, (x) => { x.fillStyle = '#d0d3da'; x.beginPath(); x.arc(25, 25, 22, 0, 6.29); x.fill(); x.fillStyle = '#333'; x.fillRect(14, 18, 6, 14); x.fillRect(30, 18, 6, 14); }); s.rotation.x = -Math.PI / 2; s.position.set(-1.6 + i * .8, .38, 0); STRIP.add(s); } const led = box(.2, .06, .1, lp(0xff3030, { emissive: 0xff3030, emissiveIntensity: 1 })); led.position.set(1.9, .38, .3); STRIP.add(led); STRIP.userData.b = b; } STRIP.position.set(0, 0, 1);
const OUTL = add(texPlane(.6, .9, 60, 90, (x, w, h) => { x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, w, h, 8); x.fill(); x.fillStyle = '#333'; x.fillRect(18, 26, 6, 14); x.fillRect(36, 26, 6, 14); })); OUTL.position.set(5, 1.2, -5.95);
function cordPts(ax) { return [V(ax, 3.1, -3.4), V(ax * .5, .25, -1.2), V(-1.6 + APS.length, .3, 1)]; }
const CORDS = APS.map((o, i) => { const g0 = new THREE.Group(); add(g0); const a = V(o.position.x, 3.05, -3.3), m = V(o.position.x * .6, .15, -.8), b = V(-1.6 + i * .8, .4, 1); for (const [p, q] of [[a, m], [m, b]]) { const d = q.clone().sub(p), L = d.length(); const c = cyl(.05, .05, L, 0x1d2029, 6); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); g0.add(c); } g0.userData.pts = [a, m, b]; return g0; });
const MAINP = [V(2.1, .25, 1), V(4, .1, .5), V(5, .1, -5.6), V(5, 1.1, -5.9)];
{ for (let i = 0; i < MAINP.length - 1; i++) { const p = MAINP[i], q = MAINP[i + 1], d = q.clone().sub(p), L = d.length(); const c = cyl(.08, .08, L, 0xf4f4f4, 6); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); add(c); } }
const STRIP2 = add(rbox(3, .3, .8, .07, lp(0xf4f4f4))); STRIP2.position.set(-2.4, .2, 2.6); STRIP2.rotation.y = .3;
const CURT = add(new THREE.Group()); { for (let i = 0; i < 6; i++) { const p = box(.5, 6, .1, lp(i % 2 ? 0xd8a7c8 : 0xe8b8d8)); p.position.set(i * .45, 3.4, 0); p.rotation.y = (i % 2 ? .3 : -.3); CURT.add(p); } } CURT.position.set(6.2, 0, -4);
const PANEL = add(new THREE.Group()); { const b = box(1.6, 2.2, .3, 0x9aa0aa); const inner = box(1.3, 1.9, .05, 0x2a2d36); inner.position.z = .16; PANEL.add(b, inner); for (let i = 0; i < 6; i++) { const s = box(.3, .2, .1, 0xf4f4f4); s.position.set(-.35 + (i % 2) * .7, .6 - Math.floor(i / 2) * .55, .22); PANEL.add(s); } PANEL.userData.sw = PANEL.children[2]; } PANEL.position.set(-8, 6, -5.8);
// ---------- zona B: corte del cable gigante ----------
const BX = 22; room(BX, 0, 22, 12, 12, '#cfe3d6', '#ffffff', 0xc9a77c);
const BIGC = add(new THREE.Group()); const WIRES = []; { const sheath = M(new THREE.CylinderGeometry(1.5, 1.5, 9, 32, 1, true), lp(0xf4f4f4, { transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); sheath.rotation.z = Math.PI / 2; BIGC.add(sheath); for (const [y, c] of [[.55, 0x2b5fd0], [-.55, 0x8a5a36]]) { const ins = M(new THREE.CylinderGeometry(.55, .55, 9.2, 24), lp(c, { transparent: true, opacity: .55 })); ins.rotation.z = Math.PI / 2; ins.position.y = y; const cu = cyl(.3, .3, 9.4, lp(0xd9822b, { metalness: .7, roughness: .3, emissive: 0xff2200, emissiveIntensity: 0 }), 18); cu.rotation.z = Math.PI / 2; cu.position.y = y; BIGC.add(ins, cu); WIRES.push({ ins, cu }); } } BIGC.position.set(BX, 4, -2); BIGC.rotation.y = .55; BIGC.scale.set(.75, 1, 1);
const ELEC = parts(40, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .09), HEAT = parts(24, new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: .8 }), .1);
const SPK = parts(30, new THREE.MeshBasicMaterial({ color: 0xfff27a }), .07), FIRE = parts(40, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .12), SMOKE = [0, 1, 2].map(() => { const p = puff(.6); p.children.forEach(c => c.material = lp(0x6b6b6b, { flatShading: true })); add(p); return p; });
// ---------- tomas ----------
SHOTS = [
  [0, PS(5), [0, 7.5, 18], [-1.5, 7, 16], [-2, 2.6, -3], [-2, 2.4, -2.5]],
  [PS(5), PS(15), [-1, 8, 17], [0, 7.5, 15.5], [-1, 2.6, -2.5], [-.6, 2.6, -2.5]],
  [PS(15), PS(21), [4.5, 5, 9.5], [3.4, 4.4, 8.4], [1.5, .6, .2], [2.4, .6, -.4]],
  [PS(21), PS(28), [0, 7.5, 14], [.6, 7, 12.5], [0, 1.8, -1], [0, 1.8, -1]],
  [PS(28), PS(30), [-3, 8, 16], [3, 8, 16], [0, 3, -1], [0, 3, -1]],
  [PS(30), PS(44), [BX + 4, 7, 21], [BX + 2, 6, 17], [BX, 4, -2], [BX + .4, 4, -2]],
  [PS(44), PS(48), [-6, 6.4, 3.2], [-6.6, 6.2, 2.4], [-8, 5.8, -5.6], [-8, 5.8, -5.6]],
  [PS(48), PS(52), [-1.5, 3.6, 6.5], [-1, 3.2, 5.6], [-1.4, .6, 1.8], [-1.2, .6, 1.6]],
  [PS(52), PS(70), [1.5, 8, 17], [0, 8.5, 18], [0, 2.4, -2.5], [0, 2.4, -2.5]],
  [PS(70), END, [0, 9, 19], [1, 10, 21], [0, 3, -2], [0, 3, -2]]
];
SHAKE = [[KW.cortocircuito - .1, KW.cortocircuito + .5, .06], [KW.incendio - .1, KW.incendio + .5, .05]];
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
function animWorld(t) {
  sunAt(t >= PS(30) && t < PS(44) ? BX : 0, 0, -2, 18);
  // aparatos que se van "prendiendo" (pop) y a la pared al final
  const on = [KW.plancha1, KW.cafetera1, KW.microondas1, KW.secador1, KW.poquita];
  APS.forEach((o, i) => { pop(o, t, on[i] - .3, .35); });
  const toWall = t > KW.directo - .3 && t < PS(70); CORDS.forEach((c, i) => { c.visible = !(toWall && i < 4); });
  // corriente por los cables: más aparatos = más partículas y más rápido
  const nOn = on.filter(a => t > a).length; const amp = t > PS(52) - .2 ? 1 : nOn;
  ELEC.visible = t > KW.corriente1 - .3 && !(t >= PS(30) && t < PS(44)); const inBig = t >= PS(30) && t < PS(44);
  for (let i = 0; i < 40; i++) { const vis = i < amp * 8; const p = along(MAINP.slice().reverse().reverse(), ((t * (.2 + amp * .12)) + i / 40) % 1); setP(ELEC, i, p.x, p.y + .08, p.z, ELEC.visible && vis, 1); }
  if (inBig) { ELEC.visible = true; for (let i = 0; i < 40; i++) { const ph = (t * .5 + i / 40) % 1; setP(ELEC, i, BX - 4.5 + ph * 9, 4 + (i % 2 ? .55 : -.55) + Math.sin(i) * .1, -2 + Math.cos(i) * .12, true, 1.3); } }
  ELEC.instanceMatrix.needsUpdate = true;
  // regleta: se calienta (LED rojo parpadea y el cuerpo se oscurece)
  const over = clamp(P(t, KW.sumale, 2)); STRIP.userData.b.material.emissive = new THREE.Color(0xff3a00); STRIP.userData.b.material.emissiveIntensity = t < PS(52) ? over * (.25 + .15 * Math.sin(t * 8)) : 0;
  // cable gigante: el cobre se pone rojo, el plástico se ablanda y se juntan
  const hot = clamp(P(t, KW.calienta - .3, 3)); const soft = clamp(P(t, KW.ablandar - .3, 3)); const touch = eio(P(t, KW.tocar - .5, 1.2));
  WIRES.forEach((w, i) => { w.cu.material.emissiveIntensity = hot * .9; w.ins.scale.set(1, 1 - soft * .25, 1 + soft * .15); const s = i ? 1 : -1; w.ins.position.y = (i ? -.55 : .55) * (1 - touch * .55); w.cu.position.y = w.ins.position.y; });
  HEAT.visible = inn(t, KW.calienta - .2, PS(44)); for (let i = 0; i < 24; i++) { const ph = (t * .6 + i / 24) % 1; setP(HEAT, i, BX - 4 + (i % 8), 5.3 + ph * 2, -2 + Math.sin(i) * .6, HEAT.visible, 1 - ph * .5); } HEAT.instanceMatrix.needsUpdate = true;
  SPK.visible = inn(t, KW.cortocircuito - .2, PS(44)); for (let i = 0; i < 30; i++) { const ph = (t * 3 + i * .137) % 1, a = i * 2.4; setP(SPK, i, BX + Math.cos(a) * ph * 1.6, 4 + Math.sin(a) * ph * 1.3, -1 + Math.sin(a * 2) * ph, SPK.visible, 1 - ph); } SPK.instanceMatrix.needsUpdate = true;
  FIRE.visible = inn(t, KW.incendio - .6, PS(44)); for (let i = 0; i < 40; i++) { const ph = (t * 1.2 + i / 40) % 1; setP(FIRE, i, BX - 2 + (i % 10) * .45 + Math.sin(t * 6 + i) * .15, 5.3 + ph * 2.4, -2 + Math.cos(i) * .5, FIRE.visible, (1 - ph) * 1.4); } FIRE.instanceMatrix.needsUpdate = true;
  SMOKE.forEach((s, i) => { s.visible = inn(t, KW.quemado - .3, PS(44)); const ph = (t * .3 + i / 3) % 1; s.position.set(BX - 1 + i, 6 + ph * 3, -2.4); s.scale.setScalar(.6 + ph); });
  // breaker
  PANEL.userData.sw.position.y = .6 + (inn(t, KW.salta - .2, PS(48)) ? (Math.floor(t * 2) % 2 ? .08 : 0) : 0);
  // regleta dentro de regleta
  pop(STRIP2, t, KW.peor2 - .3, .4, PS(52));
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(15), 1); step(KW.dos, PS(21), 2); step(KW.tres, PS(28), 3); step(KW.cuatro, PS(36), 4); step(KW.cinco, PS(44), 5); step(KW.seis, PS(48), 6);
  label(t, KW.derretida - .3, PS(5), ['¡DERRETIDA!'], 540, 1080, 104);
  label(t, KW.poquita - .3, PS(11), ['POQUITA', 'CORRIENTE'], 540, 1100); label(t, KW.muchisima - .2, PS(15), ['MUCHÍSIMA:', 'LOS QUE CALIENTAN'], 540, 1100, 72);
  label(t, KW.solo - .3, PS(18), ['UN SOLO', 'CABLE'], 540, 1100); label(t, KW.manguera1 - .2, PS(21), ['COMO UNA', 'MANGUERA'], 540, 1100);
  const W = t < KW.plancha3 ? 0 : t < KW.sumale ? 1200 : t < KW.pasaste - .3 ? 2100 : 3100; if (t < KW.plancha3) chip(t, KW.maximo - .2, KW.plancha3, '1.200–2.000 W', 'MÁXIMO', 540, 700); else chip(t, KW.plancha3 - .2, PS(28), W + ' W', 'de 2.000 W', 540, 700);
  label(t, KW.pasaste - .3, PS(28), ['¡TE', 'PASASTE!'], 540, 1100, 96);
  label(t, KW.susc - .1, PS(30), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.calienta - .2, PS(34), ['EL CABLE', 'SE CALIENTA'], 540, 1100); label(t, KW.cobre - .2, PS(35), ['COBRE'], 540, 1080, 110); label(t, KW.ablandar - .5, PS(37), ['PLÁSTICO', 'BLANDITO'], 540, 1100);
  label(t, KW.cortocircuito - .2, PS(41), ['CORTO-', 'CIRCUITO'], 540, 1100, 96); label(t, KW.incendio - .3, PS(44), ['¡INCENDIO!'], 540, 1080, 108);
  label(t, KW.breaker1 - .3, PS(48), ['BREAKER'], 540, 1080, 104); label(t, KW.peor2 - .3, PS(52), ['REGLETA EN', 'REGLETA: NO'], 540, 1100, 80);
  const tips = [[KW.directo, 'LOS QUE CALIENTAN: A LA PARED'], [KW.pequenas, 'REGLETA: COSAS PEQUEÑAS'], [KW.proteccion, 'CON PROTECCIÓN E INTERRUPTOR'], [KW.toca, 'SI ESTÁ CALIENTE: CÁMBIALA']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(70), 540, 1210 + i * 84, s, [C.green, C.blue, C.amber, C.red][i], i === 3 ? 'warn' : 'check', 30));
  label(t, KW.electricista - .5, PS(70), ['ELECTRICISTA'], 540, 1080, 88);
  question(t, KW.coment, '¿Cuántas cosas tienes en tu regleta?', ['1 o 2', '3 o 4', '¡Todas!'], 1320);
}
