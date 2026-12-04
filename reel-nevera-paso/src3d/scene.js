// ================= ESTILO D · NEVERA PEGADA A LA PARED =================
const DISC = 'Recreación ilustrativa · revisa el manual de tu nevera';
const KEYS = ['nevera', 'calor', 'refrigerante', 'compresor', 'condensador', 'parrilla', 'pared', 'factura', 'polvo', 'estufa', 'sol', 'puerta', 'técnico', 'frío', 'atrapado', 'gas'];
const KW = { pegadita: T('pegadita'), doble: T('doble'), factura: T('factura'), uno: T('uno'), fabrica: T('fabrica'), sacar: T('sacar'), botarlo: T('botarlo'), gas: T('gas'), refrig: T('refrigerante'), tubos: T('tubos'), dos: T('dos'), congelador: T('congelador'), traga: T('traga'), tres: T('tres'), compresor: T('compresor'), motorcito: T('motorcito'), aprieta: T('aprieta'), susc: T('suscríbete'), cuatro: T('cuatro'), condensador: T('condensador'), parrilla: T('parrilla'), suelta: T('suelta'), mano: T('mano'), cinco: T('cinco'), pegada: T('pegada'), atrapado: T('atrapado'), prendido: T('prendido'), cara: T('cara'), seis: T('seis'), estufa: T('estufa'), sol: T('sol'), polvo: T('polvo'), puerta: T('puerta'), separala: T('sepárala'), centimetros: T('centímetros'), alejala: T('aléjala'), limpiale: T('límpiale'), desench: T('desenchufada'), vacia: T('vacía'), tecnico: T('técnico'), coment: T('comentarios') };
room(0, 0, 20, 12, 12, '#d9e8f2', '#ffffff', 0xc9a77c);
// ---------- estufa y ventana con sol ----------
const STOVE = add(new THREE.Group()); { const b = rbox(2.6, 3, 2.2, .08, lp(0xf4f4f4)); b.position.y = 1.5; STOVE.add(b); for (const [x, z] of [[-.6, -.5], [.6, -.5], [-.6, .5], [.6, .5]]) { const f = cyl(.38, .38, .06, lp(0x2a2d36), 18); f.position.set(x, 3.03, z); STOVE.add(f); } STOVE.userData.fl = []; for (const [x, z] of [[-.6, .5], [.6, -.5]]) { const fl = M(new THREE.ConeGeometry(.3, .5, 10), lp(0x3a8bff, { emissive: 0x2a6bff, emissiveIntensity: 1.2, transparent: true, opacity: .85 })); fl.position.set(x, 3.3, z); STOVE.add(fl); STOVE.userData.fl.push(fl); } } STOVE.position.set(-8.8, 0, -4.8);
const WIN = add(new THREE.Group()); { const fr = box(3, 3, .2, 0xffffff); const gl = box(2.6, 2.6, .05, lp(0xbfe6ff, { emissive: 0xfff3b0, emissiveIntensity: .6 })); gl.position.z = .12; WIN.add(fr, gl); } WIN.position.set(-5.5, 6.5, -5.9);
const RAYS = add(new THREE.Group()); for (let i = 0; i < 4; i++) { const r = box(.5, .04, 6, lp(0xffe08a, { transparent: true, opacity: .35, emissive: 0xffd04a, emissiveIntensity: .6 }), false); r.position.set(-.6 + i * .4, 0, 0); RAYS.add(r); } RAYS.position.set(-6.8, 4.4, -3.6); RAYS.rotation.set(.5, -.5, 0);
// ---------- la nevera (corte lateral) ----------
const FW = 2.4, FH = 5.2, FD = 2.2;
const FR = add(new THREE.Group()); FR.rotation.y = Math.PI / 2;
const SHELL = M(new THREE.BoxGeometry(FW, FH, FD), lp(0xeef2f6, { transparent: true, opacity: .22, depthWrite: false }), false); SHELL.position.y = FH / 2 + .15; FR.add(SHELL);
for (const [w, h, d, x, y, z] of [[FW, .12, FD, 0, .15, 0], [FW, .12, FD, 0, FH + .15, 0], [.12, FH, FD, FW / 2, FH / 2 + .15, 0], [FW, FH, .1, 0, FH / 2 + .15, -FD / 2], [FW, .1, FD, 0, 3.7, 0]]) { const p = box(w, h, d, lp(0xf4f6f9)); p.position.set(x, y, z); FR.add(p); }
const DOOR = new THREE.Group(); { const d = box(FW, FH, .14, lp(0xdfe4ea)); d.position.set(FW / 2, FH / 2 + .15, 0); DOOR.add(d); const hd = box(.1, 1.6, .12, 0x9aa0aa); hd.position.set(FW - .2, 3.2, .12); DOOR.add(hd); } DOOR.position.set(-FW / 2, 0, FD / 2 + .07); FR.add(DOOR);
const FOOD = []; for (const [c, x, y, z, w, h] of [[0xff6b5a, -.5, 1.2, .6, .7, .6], [0x6fd36a, .3, 1.1, .6, .6, .5], [0xffd23a, -.3, 2.2, -.1, .5, .8], [0x9b7bff, .5, 2.3, .4, .4, .7], [0x6cc4ff, 0, 4.4, .2, .9, .5]]) { const f = rbox(w, h, .6, .06, lp(c)); f.position.set(x, y, z); FR.add(f); FOOD.push(f); }
const EVAP = box(FW - .5, 1.1, .08, lp(0x8fd3ff, { emissive: 0x3aa0ff, emissiveIntensity: .35 })); EVAP.position.set(0, 4.5, -FD / 2 + .12); FR.add(EVAP);
const COMP = new THREE.Group(); { const c = M(new THREE.CapsuleGeometry(.42, .5, 6, 14), lp(0x1d2029, { metalness: .4, roughness: .5 })); c.rotation.z = Math.PI / 2; COMP.add(c); } COMP.position.set(.3, .55, -FD / 2 + .5); FR.add(COMP);
const COND = new THREE.Group(); { for (let i = 0; i < 9; i++) { const r = cyl(.05, .05, FW - .4, lp(0x2a2d36), 6); r.rotation.z = Math.PI / 2; r.position.set(0, 1.4 + i * .42, 0); COND.add(r); } for (const x of [-.95, -.5, 0, .5, .95]) { const v = box(.03, 3.5, .03, 0x2a2d36); v.position.set(x, 3.08, 0); COND.add(v); } } COND.position.z = -FD / 2 - .22; FR.add(COND);
const DUST = new THREE.Group(); for (let i = 0; i < 26; i++) { const d = sph(.07 + (i % 3) * .03, lp(0x9a948a), 6); d.position.set(-1 + (i * .37) % 2, 1.4 + (i * .61) % 3.4, 0); DUST.add(d); } COND.add(DUST);
// recorrido del refrigerante (coordenadas locales de la nevera)
const bz = -FD / 2, cz = bz - .22;
const PATHP = [V(-.9, 5, bz + .2), V(.9, 5, bz + .2), V(.9, 4.6, bz + .2), V(-.9, 4.6, bz + .2), V(-.9, 4.2, bz + .2), V(.9, 4.2, bz + .2), V(.9, 4, bz - .3), V(.9, .9, bz - .3), V(.9, .55, bz + .5), V(-.4, .55, bz + .5), V(-1, 1.4, cz), V(1, 1.4, cz), V(1, 2.24, cz), V(-1, 2.24, cz), V(-1, 3.08, cz), V(1, 3.08, cz), V(1, 3.92, cz), V(-1, 3.92, cz), V(-1, 4.6, cz), V(-1.1, 5.3, bz + .1), V(-.9, 5, bz + .2)];
{ for (let i = 0; i < PATHP.length - 1; i++) { const p = PATHP[i], q = PATHP[i + 1], d = q.clone().sub(p), L = d.length(); if (L < .01) continue; const c = cyl(.035, .035, L, lp(0xb87333, { metalness: .6, roughness: .35 }), 6); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); FR.add(c); } }
const PL = []; { let L = 0; for (let i = 0; i < PATHP.length - 1; i++) { PL.push(L); L += PATHP[i].distanceTo(PATHP[i + 1]); } PL.push(L); PL.total = L; }
function along(ph) { let d = ph * PL.total; for (let i = 0; i < PATHP.length - 1; i++) { const l = PL[i + 1] - PL[i]; if (d <= l) return [PATHP[i].clone().lerp(PATHP[i + 1], l ? d / l : 0), i]; d -= l; } return [PATHP[0].clone(), 0]; }
const NG = 46, GAS = parts(NG, new THREE.MeshBasicMaterial({ color: 0x1f6bff }), .12), GASH = parts(NG, new THREE.MeshBasicMaterial({ color: 0xff2a10 }), .12), GASW = parts(NG, new THREE.MeshBasicMaterial({ color: 0xff9a1a }), .12);
const NH = 40, HEAT = parts(NH, new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: .85 }), .12);
const NI = 16, HIN = parts(NI, new THREE.MeshBasicMaterial({ color: 0xff7a2a }), .1); // calor de la comida / puerta
const HAND = new THREE.Group(); FR.add(HAND); { const pm = rbox(.9, .25, 1.1, .1, lp(0xe0a989)); HAND.add(pm); for (let i = 0; i < 4; i++) { const f = rbox(.18, .2, .7, .08, lp(0xe0a989)); f.position.set(-.33 + i * .22, 0, .85); HAND.add(f); } } HAND.rotation.set(Math.PI / 2, 0, 0);
// ---------- tomas ----------
const ZW = -10, zAt = t => { const sep = eio(P(t, KW.separala - .2, 1.4)); return ZW + FD / 2 + .3 + .08 + sep * 1.2; }; // trasera de la nevera a 0,08 de la pared -> separada
SHOTS = [
  [0, PS(3), [-1, 6.5, 13], [-2, 6, 11.5], [-8.6, 3, -2.4], [-8.6, 3, -2.4]],
  [PS(3), PS(11), [-3.5, 5.5, 9], [-4.2, 5.2, 8], [-8.8, 3.2, -2], [-8.8, 3.2, -2]],
  [PS(11), PS(16), [-4.5, 6.2, 5.5], [-5, 6, 4.8], [-8.7, 4.3, -2], [-8.7, 4.3, -2]],
  [PS(16), PS(24), [-6.6, 2.2, 3.6], [-7, 2, 3], [-9.3, .8, -2], [-9.3, .8, -2]],
  [PS(24), PS(26), [-4, 7, 14], [1, 7, 14], [-7, 3.2, -2], [-7, 3.2, -2]],
  [PS(26), PS(33), [-8.2, 4.4, 5.5], [-8.6, 4.2, 4.6], [-9.8, 3, -2], [-9.8, 3, -2]],
  [PS(33), PS(44), [-4.5, 6, 8], [-5, 5.6, 7], [-9.2, 3, -2], [-9.2, 3, -2]],
  [PS(44), PS(52), [-1.5, 9, 7], [-1, 8.6, 6.4], [-8.5, 2.6, -3.4], [-8.5, 2.6, -3.4]],
  [PS(52), PS(61), [-2.5, 6.5, 9], [-3, 6, 8], [-8.2, 3, -2.8], [-8.2, 3, -2.8]],
  [PS(61), END, [-1, 8, 16], [0, 9, 18], [-7, 3.2, -2], [-7, 3.2, -2]]
];
SHAKE = [[KW.atrapado - .1, KW.atrapado + .4, .03]];
function animWorld(t) {
  sunAt(0, 0, -3, 16);
  FR.position.set(zAt(t), 0, -2);
  const gap = clamp((zAt(t) - (ZW + FD / 2 + .3 + .08)) / 1.2);
  // trabajo del compresor: normal, luego "atrapado" (más tiempo), después separado
  const bad = inn(t, KW.pegadita, KW.separala) ? (t > KW.cinco - .3 ? 1 : .55) : .3;
  COMP.position.x = .3 + Math.sin(t * 60) * .012 * (bad > .5 ? 2 : 1); COMP.children[0].material.emissive = new THREE.Color(0xff3a00); COMP.children[0].material.emissiveIntensity = t > KW.aprieta - .2 ? (bad > .9 ? .25 + .12 * Math.sin(t * 6) : .1) : 0;
  // gas: azul dentro (frío), rojo tras el compresor, se va enfriando en la parrilla
  GAS.visible = t > KW.gas - .3; const sp = .07 + bad * .03;
  for (let i = 0; i < NG; i++) { const [p, seg] = along((t * sp + i / NG) % 1); const w = FR.localToWorld(p.clone()); 
    const hotK = seg < 6 ? 0 : seg < 10 ? .5 + .5 * (seg - 6) / 4 : seg < 19 ? 1 - (seg - 10) / 9 * (bad > .9 ? .35 : .85) : .1; const k = hotK > .7 ? 2 : hotK > .35 ? 1 : 0; setP(GAS, i, w.x, w.y, w.z, GAS.visible && k === 0, 1); setP(GASW, i, w.x, w.y, w.z, GAS.visible && k === 1, 1); setP(GASH, i, w.x, w.y, w.z, GAS.visible && k === 2, 1); }
  for (const g of [GAS, GASW, GASH]) g.instanceMatrix.needsUpdate = true;
  // calor que sale de la parrilla: atrapado si no hay espacio
  HEAT.visible = t > KW.suelta - .5 || inn(t, KW.pegadita, PS(3)); const nH = bad > .9 ? NH : 26;
  for (let i = 0; i < NH; i++) { const ph = (t * .22 + i / NH) % 1; const x = -1 + ((i * .53) % 2); const out = gap * ph * 2.2; const y = 1.4 + ph * (gap > .3 ? 5 : 3.2) + Math.sin(t * 3 + i) * .08; const zz = -FD / 2 - .32 - .04 - out * .9 + (gap < .3 ? Math.sin(t * 5 + i) * .03 : 0); const hw = FR.localToWorld(V(x + (gap > .3 ? Math.sin(i) * ph : 0), y, zz)); setP(HEAT, i, hw.x, hw.y, hw.z, HEAT.visible && i < nH, (gap < .3 ? 1.1 : 1 - ph * .6)); }
  HEAT.instanceMatrix.needsUpdate = true;
  // calor de la comida hacia el evaporador / calor que entra por la puerta
  const doorOpen = eio(P(t, KW.puerta - .2, .6)) * (1 - P(t, PS(52) - .6, .6)); DOOR.rotation.y = -doorOpen * 1.6; DOOR.position.z = doorOpen * -FD / 2 * 0;
  HIN.visible = inn(t, KW.congelador, PS(16)) || inn(t, KW.puerta, PS(52));
  for (let i = 0; i < NI; i++) { const ph = (t * .5 + i / NI) % 1; let p; if (t < PS(16)) { const f = FOOD[i % 4].position; p = V(f.x, f.y + ph * (4.4 - f.y), f.z - ph * .9); } else { p = V(-.6 + (i % 3) * .5, 1 + (i % 5) * .8, FD / 2 + 2.2 - ph * 2.6); } const w = FR.localToWorld(p); setP(HIN, i, w.x, w.y, w.z, HIN.visible, 1 - ph * .4); }
  HIN.instanceMatrix.needsUpdate = true;
  EVAP.material.emissiveIntensity = .35 + .25 * Math.sin(t * 2);
  // mano detrás
  HAND.visible = inn(t, KW.mano - .3, PS(33)); HAND.position.set(.2, FH + 1.2 - .5 * eout(P(t, KW.mano - .3, .6)) + Math.sin(t * 2) * .05, -FD / 2 - .05);
  // estufa, sol, polvo
  STOVE.userData.fl.forEach((f, i) => { f.visible = inn(t, KW.estufa - .3, PS(48)); f.scale.y = 1 + .2 * Math.sin(t * 14 + i); });
  STOVE.position.z = -4.8 - eio(P(t, KW.alejala - .2, 1)) * 2.5;
  RAYS.visible = inn(t, KW.sol - .3, PS(48)); WIN.children[1].material.emissiveIntensity = RAYS.visible ? 1 : .3;
  DUST.visible = inn(t, KW.polvo - .5, KW.limpiale + .8); DUST.children.forEach((d, i) => d.scale.setScalar(t > KW.limpiale ? 1 - P(t, KW.limpiale + i * .02, .5) : 1));
  // nevera casi vacía al final
  FOOD.forEach((f, i) => { f.visible = !(inn(t, KW.vacia - .2, PS(60)) && i > 0); });
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(11), 1); step(KW.dos, PS(16), 2); step(KW.tres, PS(24), 3); step(KW.cuatro, PS(33), 4); step(KW.cinco, PS(44), 5); step(KW.seis, PS(52), 6);
  label(t, KW.doble - .4, PS(2), ['¡EL DOBLE', 'DE TRABAJO!'], 540, 1100, 88);
  chip(t, KW.factura - .3, PS(3), '+ LUZ', 'en tu factura', 540, 700);
  label(t, KW.fabrica - .3, KW.sacar - .2, ['NO FABRICA', 'FRÍO'], 540, 1100); label(t, KW.sacar - .2, PS(8), ['SACA EL', 'CALOR'], 540, 1100);
  label(t, KW.refrig - .3, PS(11), ['REFRIGERANTE'], 540, 1100, 80);
  label(t, KW.traga - .4, PS(16), ['SE TRAGA', 'EL CALOR'], 540, 1100);
  label(t, KW.compresor - .2, KW.aprieta - .2, ['COMPRESOR'], 540, 1100, 96); label(t, KW.aprieta - .2, PS(24), ['LO APRIETA:', 'MÁS CALIENTE'], 540, 1100, 80);
  label(t, KW.susc - .1, PS(26), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.condensador - .2, KW.suelta - .3, ['CONDENSADOR'], 540, 1100, 88); label(t, KW.suelta - .3, PS(33), ['SUELTA EL', 'CALOR AQUÍ'], 540, 1100);
  label(t, KW.atrapado - .4, PS(40), ['CALOR', 'ATRAPADO'], 540, 1100, 96);
  chip(t, KW.prendido - .5, PS(44), 'MÁS TIEMPO', 'prendido = más luz', 540, 700);
  label(t, KW.cara - .3, PS(44), ['LA PIEZA', 'MÁS CARA'], 540, 1100, 84);
  label(t, KW.estufa - .2, PS(47), ['ESTUFA', 'Y SOL'], 540, 1100); label(t, KW.polvo - .3, PS(50), ['POLVO'], 540, 1080, 108); label(t, KW.puerta - .3, PS(52), ['PUERTA', 'ABIERTA'], 540, 1100);
  chip(t, KW.centimetros - .3, PS(56), '5 cm o más', 'atrás · revisa tu manual', 540, 700);
  const tips = [[KW.separala, 'SEPÁRALA DE LA PARED'], [KW.alejala, 'LEJOS DE ESTUFA Y SOL'], [KW.limpiale, 'LIMPIA LA PARRILLA (DESENCHUFADA)'], [KW.vacia, 'NO LA TENGAS VACÍA']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(61), 540, 1210 + i * 84, s, [C.green, C.blue, C.amber, C.purple || C.blue][i], 'check', 30));
  label(t, KW.tecnico - .5, PS(63), ['TÉCNICO'], 540, 1080, 104);
  question(t, KW.coment, '¿Tu nevera está pegada a la pared?', ['Pegada', 'Con espacio'], 1320);
}
