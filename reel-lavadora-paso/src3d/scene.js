// ================= ESTILO D · DEMASIADO DETERGENTE =================
const DISC = 'Recreación ilustrativa · sigue la medida del envase';
const KEYS = ['detergente', 'espuma', 'tambor', 'jabón', 'enjuague', 'moho', 'bacterias', 'bomba', 'medida', 'envase', 'mugre', 'grasa', 'ropa', 'lavadora', 'olor', 'técnicos'];
const KW = { det1: T('detergente'), limpia: T('limpia'), contrario: T('contrario'), dano: T('daño'), uno: T('uno'), particulas: T('partículas'), mugre: T('mugre'), rodean: T('rodean'), flotando: T('flotando'), dos: T('dos'), cantidad: T('cantidad'), envase: T('envase'), tres: T('tres'), sobra: T('sobra'), espuma: T('espuma'), amortigua: T('amortigua'), tambor: T('tambor'), golpecito: T('golpecito'), susc: T('suscríbete'), cuatro: T('cuatro'), enjuague: T('enjuague'), alcanza: T('alcanza'), fibras: T('fibras'), tiesa: T('tiesa'), pegajosa: T('pegajosa'), manchitas: T('manchitas'), pica: T('pica'), cinco: T('cinco'), cajoncito: T('cajoncito'), goma: T('goma'), mangueras: T('mangueras'), bacterias: T('bacterias'), olor: T('olor'), seis: T('seis'), conductos: T('conductos'), bomba: T('bomba'), averias: T('averías'), medida: T('medida'), tapon: T('tapón'), menos: T('menos'), tope: T('tope'), espacio: T('espacio'), abierta: T('abierta'), mes: T('mes'), caliente: T('caliente'), coment: T('comentarios') };
room(0, 0, 18, 12, 12, '#e3dcf2', '#ffffff', 0xbfc6cf);
// ---------- lavadora en corte ----------
const WX = 0, WZ = -2.2, DY = 2, DR = 1.25;
const WM = add(new THREE.Group()); WM.position.set(WX, 0, WZ);
const BODY = M(new THREE.BoxGeometry(3.4, 4, 3), lp(0xf6f7fa, { transparent: true, opacity: .28, depthWrite: false }), false); BODY.position.y = 2.05; WM.add(BODY);
for (const [w, h, d, x, y, z] of [[3.4, .12, 3, 0, 4.05, 0], [3.4, .3, 3, 0, .15, 0], [.12, 4, 3, -1.7, 2.05, 0], [3.4, 4, .12, 0, 2.05, -1.5]]) { const p = box(w, h, d, lp(0xf2f3f6)); p.position.set(x, y, z); WM.add(p); }
const PANEL = box(3.4, .6, .14, lp(0xe4e6ea)); PANEL.position.set(0, 3.7, 1.5); WM.add(PANEL);
const KNOB = cyl(.2, .2, .12, lp(0x9aa0aa), 16); KNOB.rotation.x = Math.PI / 2; KNOB.position.set(1, 3.7, 1.6); WM.add(KNOB);
const DRAWER = rbox(1.1, .4, .9, .05, lp(0xdfe3ea)); DRAWER.position.set(-1, 3.7, 1.3); WM.add(DRAWER);
const DRUM = new THREE.Group(); DRUM.position.set(0, DY, 0); WM.add(DRUM);
{ const d = M(new THREE.CylinderGeometry(DR, DR, 2.2, 28, 1, true), lp(0xc9ced6, { side: THREE.DoubleSide, metalness: .5, roughness: .4 })); d.rotation.x = Math.PI / 2; DRUM.add(d); const back = cyl(DR, DR, .06, lp(0xb7bdc6), 28); back.rotation.x = Math.PI / 2; back.position.z = -1.1; DRUM.add(back); for (let i = 0; i < 3; i++) { const p = box(.12, .25, 2, lp(0xb7bdc6)); const a = i * 2.09; p.position.set(Math.cos(a) * (DR - .12), Math.sin(a) * (DR - .12), 0); p.rotation.z = a + Math.PI / 2; DRUM.add(p); } }
const GASKET = M(new THREE.TorusGeometry(DR + .08, .14, 10, 32), lp(0x50555f)); GASKET.position.set(0, DY, 1.45); WM.add(GASKET);
const GLASS = M(new THREE.CircleGeometry(DR, 32), lp(0xbfe6ff, { transparent: true, opacity: .18, depthWrite: false }), false); GLASS.position.set(0, DY, 1.56); WM.add(GLASS);
const HOSE = new THREE.Group(); { const pts = [V(1.2, .5, -1.3), V(1.4, .3, -2.2), V(1.4, 2.6, -2.6)]; for (let i = 0; i < 2; i++) { const p = pts[i], q = pts[i + 1], d = q.clone().sub(p), L = d.length(); const c = cyl(.11, .11, L, lp(0x8a8f99), 8); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); HOSE.add(c); } } WM.add(HOSE);
const PUMP = cyl(.32, .32, .5, lp(0x2a2d36, { emissive: 0xff3a00, emissiveIntensity: 0 }), 14); PUMP.rotation.z = Math.PI / 2; PUMP.position.set(1, .55, .6); WM.add(PUMP);
const WATER = M(new THREE.CylinderGeometry(DR - .05, DR - .05, 2.1, 28, 1, false, 0, Math.PI * 2), lp(0x5ab8ff, { transparent: true, opacity: .35, depthWrite: false }), false); WATER.rotation.x = Math.PI / 2; WATER.position.set(0, DY, 0); WM.add(WATER);
// ropa dentro del tambor
const CLOTHES = [0xff6b5a, 0x3a7bd5, 0xffd23a, 0x6fd36a, 0xff7aa8, 0x9b7bff].map((c, i) => { const g0 = rbox(.75, .18, .9, .08, lp(c)); WM.add(g0); return g0; });
function clothAt(i, t, speed) { const a = t * speed + i * 1.05; const r = .55 + (i % 2) * .25; return V(Math.cos(a) * r, DY + Math.sin(a) * r * .85 - .15, -.6 + (i % 3) * .55); }
// botella de detergente y tapón
const BOT = add(new THREE.Group()); { const b = rbox(.9, 1.5, .6, .12, lp(0x2f9bff)); b.position.y = .75; const c = cyl(.2, .2, .3, lp(0xffffff), 12); c.position.set(.25, 1.6, 0); const lab = box(.6, .6, .05, lp(0xffffff)); lab.position.set(0, .8, .31); BOT.add(b, c, lab); } BOT.position.set(-3.2, 4.1, WZ + .6);
const CUP = add(new THREE.Group()); { const c = M(new THREE.CylinderGeometry(.35, .28, .6, 16, 1, true), lp(0xffffff, { transparent: true, opacity: .6, side: THREE.DoubleSide, depthWrite: false }), false); const f = M(new THREE.CylinderGeometry(.33, .28, .3, 16), lp(0x2f9bff, { transparent: true, opacity: .85 })); f.position.y = -.15; const line = M(new THREE.TorusGeometry(.32, .015, 4, 24), lp(0xff3030)); line.rotation.x = Math.PI / 2; line.position.y = .02; CUP.add(c, f, line); CUP.userData.f = f; } CUP.position.set(2.4, 4.45, WZ + .8);
// partículas
const NDIRT = 22, DIRT = parts(NDIRT, lp(0x5a3418), .13), SURF = parts(NDIRT * 3, new THREE.MeshBasicMaterial({ color: 0x1f8bff }), .06);
const NF = 70, FOAM = parts(NF, lp(0xffffff, { roughness: .9 }), .26, new THREE.IcosahedronGeometry(.26, 1));
const NR = 30, RES = parts(NR, new THREE.MeshBasicMaterial({ color: 0xffffff }), .09), POUR = parts(30, new THREE.MeshBasicMaterial({ color: 0x2f9bff }), .07);
const NM = 40, MOLD = parts(NM, lp(0x2f6b2a), .1), STINK = [0, 1, 2].map(() => { const p = puff(.5); p.children.forEach(c => c.material = lp(0x9ab04a, { transparent: true, opacity: .6 })); add(p); return p; });
const moldPts = []; for (let i = 0; i < NM; i++) { const k = i % 4; let p; if (k === 0 || k === 1) { const a = i * .7; p = V(Math.cos(a) * (DR + .08), DY + Math.sin(a) * (DR + .08), 1.55); } else if (k === 2) p = V(-1.3 + (i % 5) * .15, 3.75, 1.78); else { const s = (i % 10) / 10; p = V(1.4, .3 + s * 2.2, -2.2 - s * .4); } moldPts.push(p); }
// ---------- tomas ----------
SHOTS = [
  [0, PS(3), [3.5, 6.5, 9], [2.5, 6, 8], [-.8, 3, WZ], [-.6, 3, WZ]],
  [PS(3), PS(9), [.6, 3, 4.2], [.3, 2.6, 3.4], [0, 2, WZ], [0, 2, WZ]],
  [PS(9), PS(13), [3, 6, 6], [2.6, 5.6, 5.2], [1.6, 4.2, WZ + .8], [1.2, 4, WZ + .6]],
  [PS(13), PS(19), [.8, 3.2, 5], [.2, 2.6, 4], [0, 2, WZ], [0, 2, WZ]],
  [PS(19), PS(22), [-3, 6, 14], [3, 6, 14], [0, 2.4, WZ], [0, 2.4, WZ]],
  [PS(22), PS(32), [-.6, 2.8, 4.2], [.3, 2.5, 3.6], [0, 2, WZ], [0, 2, WZ]],
  [PS(32), PS(40), [5, 5, 6], [4.2, 4.4, 5], [0, 2.2, WZ], [.2, 2, WZ]],
  [PS(40), PS(45), [5, 3, 5], [4.4, 2.6, 4.2], [.6, 1.2, WZ], [.6, 1, WZ]],
  [PS(45), PS(55), [1.5, 6, 10], [.8, 5.6, 9.2], [0, 2.8, WZ], [0, 2.8, WZ]],
  [PS(55), END, [0, 7, 15], [1, 8, 17], [0, 2.8, WZ], [0, 2.8, WZ]]
];
SHAKE = [[KW.dano - .1, KW.dano + .4, .03], [KW.bomba - .1, KW.bomba + .5, .03]];
function animWorld(t) {
  sunAt(0, 0, -2, 16);
  // cuánto detergente hay: mucho al inicio, poco en los consejos
  const tips = t > PS(45);
  const foamAmt = tips ? 0 : clamp(P(t, KW.espuma - .5, 2.5)) * (1 - .7 * clamp(P(t, KW.enjuague, 3)));
  const speed = tips ? 2 : inn(t, KW.amortigua - .3, PS(19)) ? .6 : 1.8;
  DRUM.rotation.z = t * speed;
  CLOTHES.forEach((c, i) => { const p = clothAt(i, t, speed); if (inn(t, KW.tope - .3, KW.espacio + .6)) { p.x *= .55; p.y = DY + (p.y - DY) * .5; } c.position.copy(p); c.rotation.set(t * .7 + i, i, t * speed + i); c.visible = !(tips && t > KW.abierta - .2 && t < KW.mes - .2 && false); });
  // botella que vierte de más
  const pourA = inn(t, KW.det1 - .2, PS(3)) ? 1 : inn(t, KW.medida - .2, PS(48)) ? .4 : 0;
  BOT.rotation.z = -1.1 * eio(Math.min(1, pourA ? P(t, (pourA === 1 ? KW.det1 : KW.medida) - .2, .5) : 0));
  BOT.position.set(pourA === .4 ? 3.3 : -1.6, 4.9, WZ + 1.3); BOT.visible = pourA > 0;
  POUR.visible = pourA > 0; for (let i = 0; i < 30; i++) { const ph = (t * 1.6 + i / 30) % 1; const sx = BOT.position.x + .7; setP(POUR, i, pourA === .4 ? 2.4 : sx, 5.1 - ph * (pourA === .4 ? .7 : 1.4), WZ + 1.3, POUR.visible && i < pourA * 30, 1); } POUR.instanceMatrix.needsUpdate = true;
  CUP.visible = inn(t, KW.cantidad - .3, PS(13)) || inn(t, KW.medida - .3, PS(48)); CUP.userData.f.scale.y = 1; CUP.position.x = 2.4;
  // mugre que se suelta y partículas que la rodean
  DIRT.visible = t < PS(13) || inn(t, PS(45), 1e9) && false; const rel = clamp(P(t, KW.rodean - .3, 2.5));
  for (let i = 0; i < NDIRT; i++) { const c = CLOTHES[i % 6].position; const fl = V(Math.sin(i * 2.1) * .9, DY + Math.cos(i * 1.7) * .8, -.5 + (i % 5) * .3); const p = c.clone().lerp(fl, rel); const w = WM.localToWorld(p.clone()); setP(DIRT, i, w.x, w.y + Math.sin(t * 2 + i) * .05 * rel, w.z, DIRT.visible && t > KW.uno - .5, 1);
    for (let k = 0; k < 3; k++) { const a = t * 3 + k * 2.1 + i; const on = t > KW.particulas - .3 && t < PS(13); setP(SURF, i * 3 + k, w.x + Math.cos(a) * .17, w.y + Math.sin(a) * .17, w.z + .05, on, 1); } }
  DIRT.instanceMatrix.needsUpdate = true; SURF.instanceMatrix.needsUpdate = true;
  // espuma
  for (let i = 0; i < NF; i++) { const a = i * 2.39, r = Math.sqrt((i + .5) / NF) * (DR - .25); const p = V(Math.cos(a + t * .2) * r, DY + Math.sin(a + t * .2) * r, -.9 + (i % 7) * .3); const w = WM.localToWorld(p); const on = i < foamAmt * NF; setP(FOAM, i, w.x, w.y, w.z, on, .8 + .3 * Math.sin(t * 2 + i)); } FOAM.instanceMatrix.needsUpdate = true;
  // agua del enjuague
  const wl = inn(t, KW.enjuague - .3, PS(32)) ? eout(P(t, KW.enjuague - .3, 1.5)) : inn(t, KW.caliente - .3, 1e9) ? eout(P(t, KW.caliente - .3, 1)) : 0; WATER.visible = wl > 0; WATER.scale.set(wl, 1, wl); WATER.material.color.set(t > KW.caliente - .3 ? 0xff8a6a : 0x5ab8ff);
  // residuos blancos en la ropa
  RES.visible = inn(t, KW.alcanza - .3, PS(32)); for (let i = 0; i < NR; i++) { const c = CLOTHES[i % 6]; const w = WM.localToWorld(c.position.clone().add(V(Math.sin(i) * .25, .12, Math.cos(i * 1.3) * .3))); setP(RES, i, w.x, w.y, w.z, RES.visible, 1); } RES.instanceMatrix.needsUpdate = true;
  // moho y mal olor
  const mold = inn(t, KW.cajoncito - .3, PS(45)) ? 1 : 0; const lim = [KW.cajoncito, KW.goma, KW.mangueras, KW.tambor];
  for (let i = 0; i < NM; i++) { const k = i % 4; const order = k === 2 ? 0 : k === 3 ? 2 : 1; const on = mold && t > [KW.cajoncito, KW.goma, KW.mangueras][order] - .3; const w = WM.localToWorld(moldPts[i].clone()); setP(MOLD, i, w.x, w.y, w.z, on, t > KW.bacterias ? 1.4 : 1); } MOLD.instanceMatrix.needsUpdate = true;
  STINK.forEach((s, i) => { s.visible = inn(t, KW.olor - .3, PS(40)); const ph = (t * .3 + i / 3) % 1; s.position.set(-1 + i, 4.3 + ph * 2.5, WZ + 1.8); s.scale.setScalar(.5 + ph * .8); });
  // bomba forzada
  PUMP.material.emissiveIntensity = inn(t, KW.bomba - .3, PS(45)) ? .5 + .3 * Math.sin(t * 9) : 0; PUMP.rotation.x = t * (inn(t, KW.bomba, PS(45)) ? 18 : 4);
  // puerta abierta al final (ocultar cristal)
  GLASS.visible = !inn(t, KW.abierta - .2, KW.mes - .2);
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(9), 1); step(KW.dos, PS(13), 2); step(KW.tres, PS(19), 3); step(KW.cuatro, PS(32), 4); step(KW.cinco, PS(40), 5); step(KW.seis, PS(45), 6);
  label(t, KW.contrario - .4, KW.dano - .3, ['¡PASA LO', 'CONTRARIO!'], 540, 1100, 88); label(t, KW.dano - .3, PS(3), ['Y LE HACES', 'DAÑO'], 540, 1100, 88);
  label(t, KW.mugre - .3, PS(7), ['AGARRAN', 'LA MUGRE'], 540, 1100); label(t, KW.flotando - .4, PS(9), ['FLOTANDO', 'EN EL AGUA'], 540, 1100, 80);
  chip(t, KW.envase - .4, PS(13), 'LA MEDIDA', 'que dice el envase', 540, 700); label(t, KW.cantidad - .3, PS(12), ['SOLO UNA', 'CANTIDAD'], 540, 1100, 84);
  label(t, KW.espuma - .2, KW.amortigua - .3, ['MUCHÍSIMA', 'ESPUMA'], 540, 1100, 92); label(t, KW.amortigua - .3, PS(19), ['AMORTIGUA', 'LA ROPA'], 540, 1100, 84);
  label(t, KW.susc - .1, PS(22), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.enjuague - .3, PS(25), ['ENJUAGUE'], 540, 1080, 104); label(t, KW.alcanza - .4, PS(28), ['NO ALCANZA', 'EL AGUA'], 540, 1100, 84);
  const sy = [[KW.tiesa, 'TIESA'], [KW.pegajosa, 'PEGAJOSA'], [KW.manchitas, 'MANCHAS BLANCAS'], [KW.pica, 'PICA LA PIEL']];
  sy.forEach(([a, s], i) => pill(t, a - .3, PS(32), 540, 1180 + i * 84, s, C.red, 'warn', 30));
  label(t, KW.bacterias - .3, PS(39), ['BACTERIAS', 'Y MOHO'], 540, 1100, 88); label(t, KW.olor - .3, PS(40), ['MAL OLOR'], 540, 1080, 104);
  label(t, KW.conductos - .5, KW.bomba - .3, ['TAPA', 'CONDUCTOS'], 540, 1100); label(t, KW.bomba - .3, PS(44), ['BOMBA', 'FORZADA'], 540, 1100, 88);
  label(t, KW.averias - .5, PS(45), ['MÁS', 'AVERÍAS'], 540, 1100, 96);
  const tips = [[KW.medida, 'LA MEDIDA DEL ENVASE'], [KW.menos, 'AGUA SUAVE: UN POCO MENOS'], [KW.tope, 'NO LA LLENES AL TOPE'], [KW.abierta, 'PUERTA ABIERTA AL TERMINAR'], [KW.mes, 'CICLO CALIENTE SIN ROPA 1 VEZ AL MES']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(55), 540, 1150 + i * 80, s, [C.green, C.blue, C.amber, C.green, C.blue][i], 'check', 28));
  question(t, KW.coment, '¿Mides el detergente o lo echas al ojo?', ['Lo mido', 'Al ojo'], 1320);
}
