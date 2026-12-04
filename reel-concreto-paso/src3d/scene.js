// ================= ESTILO D · CONCRETO CON AGUA DE MÁS =================
const DISC = 'Recreación ilustrativa · sigue la dosificación del ingeniero';
const KEYS = ['agua', 'cemento', 'arena', 'piedra', 'cristales', 'concreto', 'huecos', 'poros', 'resistencia', 'varillas', 'óxido', 'ingeniero', 'grietas', 'mezcla', 'aditivo'];
const KW = { agua1: T('agua'), debil: T('débil'), grietas: T('grietas'), uno: T('uno'), cemento: T('cemento'), arena: T('arena'), piedra: T('piedra'), esqueleto: T('esqueleto'), pegamento: T('pegamento'), dos: T('dos'), reacciona: T('reacciona'), cristales: T('cristales'), endurecen: T('endurecen'), tres: T('tres'), cantidad: T('cantidad'), nomas: T('no', 2), error: T('error'), corra: T('corra'), susc: T('suscríbete'), cuatro: T('cuatro'), suelta: T('suelta'), secando: T('secando'), evapora: T('evapora'), cinco: T('cinco'), huecos: T('huecos'), poritos: T('poritos'), esponja: T('esponja'), peso: T('peso'), relacion: T('relación'), resistencia: T('resistencia'), seis: T('seis'), lluvia: T('lluvia'), varillas: T('varillas'), oxido: T('óxido'), raja: T('raja'), dosif: T('dosificación'), ojo: T('ojo'), aditivo: T('aditivo'), vaciar: T('vaciar'), humedo: T('húmedo'), ingeniero2: T('ingeniero', 2), coment: T('comentarios') };
// ---------- zona A: la obra ----------
const ground0 = add(box(30, .2, 24, 0xc9b48a)); ground0.position.set(0, -.08, -2);
const MIXER = add(new THREE.Group()); { const d = M(new THREE.CylinderGeometry(1.1, 1.6, 2.6, 18), lp(0xff8a2a)); d.rotation.z = Math.PI / 2 - .5; d.position.set(0, 2.4, 0); const m = M(new THREE.CylinderGeometry(.9, 1.1, .2, 18), lp(0x2a2d36)); m.position.set(-1.1, 3.1, 0); m.rotation.z = Math.PI / 2 - .5; const fr = box(.3, 2, .3, 0x4a4f59); fr.position.set(.6, 1, 0); const w1 = cyl(.5, .5, .3, 0x2a2d36, 14); w1.rotation.x = Math.PI / 2; w1.position.set(.8, .5, .9); const w2 = w1.clone(); w2.position.z = -.9; MIXER.add(d, m, fr, w1, w2); MIXER.userData.d = d; } MIXER.position.set(-2.5, 0, -1.5);
const BAGS = add(new THREE.Group()); for (let i = 0; i < 3; i++) { const b = rbox(1.2, .5, .8, .15, lp(0xd9d2c0)); b.position.set(0, .25 + i * .5, 0); b.rotation.y = i * .3; BAGS.add(b); } { const lab = texPlane(1, .4, 100, 40, (x) => { x.fillStyle = '#d81b2a'; x.fillRect(0, 0, 100, 40); x.font = '900 22px I'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('CEMENTO', 50, 28); }); lab.position.set(0, 1.25, .41); lab.rotation.y = .6; BAGS.add(lab); } BAGS.position.set(-5.8, 0, -2.5);
const SAND = add(M(new THREE.ConeGeometry(1.6, 1.4, 16), lp(0xe0c07a, { flatShading: true }))); SAND.position.set(-6.5, .7, .6);
const STONES = add(new THREE.Group()); for (let i = 0; i < 24; i++) { const s = M(new THREE.IcosahedronGeometry(.25 + (i % 3) * .08, 0), lp(0x8f949c, { flatShading: true })); s.position.set(Math.sin(i * 2.4) * (i % 5) * .25, .2 + Math.floor(i / 8) * .3, Math.cos(i * 2.4) * (i % 5) * .25); STONES.add(s); } STONES.position.set(-4.4, 0, 2.4);
const BUCKET = add(new THREE.Group()); { const b = M(new THREE.CylinderGeometry(.55, .45, 1, 16, 1, true), lp(0x3a7bd5, { side: THREE.DoubleSide })); b.position.y = .5; const w = cyl(.52, .52, .1, lp(0x5ab8ff, { transparent: true, opacity: .8 }), 16); w.position.y = .85; BUCKET.add(b, w); } BUCKET.position.set(0, 0, 2);
const COL = add(new THREE.Group()); { const f = box(1.4, 6, 1.4, lp(0xc89a62)); f.position.y = 3; COL.add(f); } COL.position.set(3.5, 0, -2.5);
const WALL = add(new THREE.Group()); { const w = box(5, 3.2, .4, lp(0xbfc3c9)); w.position.y = 1.6; WALL.add(w); WALL.userData.cracks = []; for (let i = 0; i < 6; i++) { const c = box(.06, .7 + (i % 3) * .3, .05, 0x2a2d36); c.position.set(-1.6 + i * .6, 1.6 + Math.sin(i * 3) * .6, .22); c.rotation.z = (i % 2 ? .5 : -.4); WALL.add(c); WALL.userData.cracks.push(c); } } WALL.position.set(4, 0, 1.2); WALL.rotation.y = -.3;
const POUR = parts(30, new THREE.MeshBasicMaterial({ color: 0x5ab8ff }), .09);
const HELMET = add(new THREE.Group()); { const h = M(new THREE.SphereGeometry(.7, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), lp(0xffd23a)); const b = cyl(.85, .85, .08, lp(0xffd23a), 18); HELMET.add(h, b); } HELMET.position.set(1.5, .05, 3.2);
const PLAST = add(new THREE.Group()); { const b = rbox(.6, 1.1, .4, .1, lp(0x6fd36a)); b.position.y = .55; const c = cyl(.15, .15, .2, 0xffffff, 10); c.position.y = 1.2; PLAST.add(b, c); } PLAST.position.set(-.8, 0, 3);
const BURLAP = add(box(5.2, .08, .6, lp(0xb08a5a))); BURLAP.position.set(4, 3.26, 1.2); BURLAP.rotation.y = -.3;
// ---------- zona B: el concreto por dentro (bloque gigante en corte) ----------
const BX = 32; room(BX, -2, 26, 16, 14, '#cfd8e3', '#ffffff', 0x9aa3ad);
const BLOCK = add(new THREE.Group()); BLOCK.position.set(BX, 0, -2);
const PASTE = M(new THREE.BoxGeometry(7, 7, 3), lp(0xb5b8bd, { transparent: true, opacity: .32, depthWrite: false }), false); PASTE.position.y = 3.8; BLOCK.add(PASTE);
const EDGE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(7, 7, 3)), new THREE.LineBasicMaterial({ color: 0x4a4f59 })); EDGE.position.y = 3.8; BLOCK.add(EDGE);
seed = 11; const ROCKS = []; for (let i = 0; i < 26; i++) { const r = M(new THREE.IcosahedronGeometry(.35 + rnd() * .35, 0), lp(0x7d828b, { flatShading: true })); r.position.set(-3 + rnd() * 6, .8 + rnd() * 6, -1 + rnd() * 2); BLOCK.add(r); ROCKS.push(r); }
const SANDP = parts(140, lp(0xd9b46a), .07), CEM = parts(90, lp(0x6b7079), .06), H2O = parts(90, new THREE.MeshBasicMaterial({ color: 0x2f8bff }), .13), XTAL = parts(90, lp(0xeef2f6, { emissive: 0xffffff, emissiveIntensity: .25 }), .05, new THREE.CylinderGeometry(.025, .025, .5, 4)), PORES = parts(60, lp(0x1a1c22), .16), RAIN = parts(40, new THREE.MeshBasicMaterial({ color: 0x5ab8ff }), .07), STEAM = parts(40, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .7 }), .1);
const SP = []; for (let i = 0; i < 140; i++) SP.push(V(BX - 3.3 + rnd() * 6.6, .5 + rnd() * 6.6, -2.6 + rnd() * 1.2));
const CP = []; for (let i = 0; i < 90; i++) CP.push(V(BX - 3.3 + rnd() * 6.6, .5 + rnd() * 6.6, -2.6 + rnd() * 1.2));
const WP = []; for (let i = 0; i < 90; i++) WP.push(V(BX - 3.3 + rnd() * 6.6, .5 + rnd() * 6.6, -2.4 + rnd() * 1));
const REBAR = []; for (const y of [1.6, 6]) { const b = cyl(.18, .18, 7.2, lp(0x5a5f69, { metalness: .6 }), 10); b.rotation.z = Math.PI / 2; b.position.set(0, y, 0); BLOCK.add(b); REBAR.push(b); }
const RUST = []; REBAR.forEach(b => { const r = cyl(.3, .3, 7.1, lp(0xd8641f, { roughness: 1, flatShading: true, emissive: 0x8a2a00, emissiveIntensity: .4 }), 8); r.rotation.z = Math.PI / 2; r.position.copy(b.position); BLOCK.add(r); RUST.push(r); });
const BCRACKS = []; for (let i = 0; i < 7; i++) { const c = box(.08, 1.2 + (i % 3) * .5, 3.05, 0x1a1c22); c.position.set(-2.6 + i * .85, i % 2 ? 1.9 : 5.7, 0); c.rotation.z = (i % 2 ? .4 : -.5); BLOCK.add(c); BCRACKS.push(c); }
// ---------- tomas ----------
SHOTS = [
  [0, PS(4), [8, 4.5, 11], [7, 4, 9.5], [3.4, 1.8, .6], [3.6, 1.8, .8]],
  [PS(4), PS(9), [-1, 5.5, 10], [-2, 5, 9], [-4.4, 1.6, -.4], [-4.4, 1.6, -.4]],
  [PS(9), PS(20), [BX + 1, 6, 18], [BX + .6, 5, 15.5], [BX, 3.8, -2], [BX, 3.8, -2]],
  [PS(20), PS(23), [4, 6, 12], [3, 5.5, 10.5], [-1.6, 2.2, -.8], [-1.6, 2.2, -.8]],
  [PS(23), PS(26), [-4, 8, 16], [4, 8, 16], [0, 2.4, -1], [0, 2.4, -1]],
  [PS(26), PS(42), [BX - 1, 6, 17.5], [BX + 1, 5, 14.5], [BX, 3.8, -2], [BX, 3.8, -2]],
  [PS(42), PS(48), [BX + 3, 5, 16.5], [BX + 1.5, 4.5, 14], [BX, 3.8, -2], [BX, 3.8, -2]],
  [PS(48), PS(58), [3, 6, 12], [1.5, 5.5, 10.5], [0, 2, .5], [0, 2, .5]],
  [PS(58), END, [0, 8, 17], [1, 9, 19], [0, 2.6, -1], [0, 2.6, -1]]
];
SHAKE = [[KW.raja - .1, KW.raja + .5, .05], [KW.grietas - .1, KW.grietas + .4, .03]];
function animWorld(t) {
  const inB = (t >= PS(9) && t < PS(20)) || (t >= PS(26) && t < PS(48)); sunAt(inB ? BX : 0, 0, -2, 18);
  MIXER.userData.d.rotation.y = t * 2;
  // agua de más vertiéndose en la mezcladora (inicio y error)
  const pouring = inn(t, KW.agua1 - .3, PS(2)) || inn(t, KW.corra - .6, PS(23));
  BUCKET.position.set(pouring ? -1.2 : 0, pouring ? 3.4 : 0, pouring ? -1 : 2); BUCKET.rotation.z = pouring ? 1.6 : 0;
  for (let i = 0; i < 30; i++) { const ph = (t * 1.6 + i / 30) % 1; setP(POUR, i, -1.8 - ph * .3, 3.3 - ph * .8, -1.2, pouring, 1); } POUR.instanceMatrix.needsUpdate = true;
  WALL.userData.cracks.forEach((c, i) => { c.visible = t > KW.grietas - .2 + i * .08 && t < PS(4); });
  // dentro del bloque: arena, cemento, agua, cristales, poros
  const extra = t > PS(20) ? 1 : 0; const nW = extra ? 90 : 40;
  const cryst = clamp(P(t, KW.cristales - .3, 3)); const evap = clamp(P(t, KW.evapora - .5, 2.5));
  for (let i = 0; i < 140; i++) { const p = SP[i]; setP(SANDP, i, p.x, p.y, p.z, inB, 1); } SANDP.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 90; i++) { const p = CP[i]; setP(CEM, i, p.x, p.y, p.z, inB, 1 - cryst * .4); const r = i * 1.7; setP(XTAL, i, p.x + Math.cos(r) * .15, p.y + Math.sin(r) * .15, p.z + .05, inB && cryst > 0 && (t < PS(20) || t > PS(26)), cryst, r); } CEM.instanceMatrix.needsUpdate = true; XTAL.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 90; i++) { const p = WP[i]; const bound = i < 40; const used = bound ? clamp(P(t, KW.reacciona - .3, 2.5)) : 0; const free = !bound; const ev = free ? evap : 0; const wob = free && t > KW.suelta - .5 ? Math.sin(t * 3 + i) * .08 : 0; setP(H2O, i, p.x + wob, p.y + ev * 1.5, p.z, inB && i < nW && used < 1 && ev < 1, (1 - used) * (1 - ev)); setP(STEAM, i % 40, p.x, p.y + 1 + ((t * .5 + i * .1) % 1) * 2.5, p.z, inB && free && evap > 0 && evap < 1 && i % 2 === 0, 1); } H2O.instanceMatrix.needsUpdate = true; STEAM.instanceMatrix.needsUpdate = true;
  const showP = inB && t > KW.evapora; for (let i = 0; i < 60; i++) { const p = WP[40 + (i % 50)]; setP(PORES, i, p.x, p.y, p.z - .02, showP && i < 50, (t > KW.poritos ? 1 : .7) * clamp(P(t, KW.evapora + i * .02, .5))); } PORES.instanceMatrix.needsUpdate = true;
  PASTE.material.opacity = .32 - (t > KW.esponja && t < PS(42) ? .08 : 0);
  // seis: lluvia entra por los poros, varillas se oxidan y rajan el bloque
  const rainOn = inn(t, KW.lluvia - .3, PS(48)); for (let i = 0; i < 40; i++) { const ph = (t * .8 + i / 40) % 1; const p = WP[40 + (i % 50)]; setP(RAIN, i, p.x, 8.5 - ph * (8.5 - p.y), p.z, rainOn, 1); } RAIN.instanceMatrix.needsUpdate = true;
  REBAR.forEach(b => b.visible = t > KW.varillas - .5 || t < PS(42) && t > PS(9));
  const rust = clamp(P(t, KW.oxidar - .3, 3)); RUST.forEach(r => { r.visible = rust > 0 && inn(t, PS(42), PS(48)); r.scale.set(1, .6 + rust * .9, .6 + rust * .9); });
  BCRACKS.forEach((c, i) => { c.visible = inn(t, KW.raja - .2 + i * .06, PS(48)); });
  // consejos
  PLAST.visible = t > KW.aditivo - .3 && t < PS(58); HELMET.visible = t > KW.dosif - .5; BURLAP.visible = t > KW.humedo - .3 && t < PS(58);
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(11), 1); step(KW.dos, PS(16), 2); step(KW.tres, PS(23), 3); step(KW.cuatro, PS(32), 4); step(KW.cinco, PS(42), 5); step(KW.seis, PS(48), 6);
  label(t, KW.debil - .3, KW.grietas - .2, ['¡MÁS', 'DÉBIL!'], 540, 1100, 104); label(t, KW.grietas - .2, PS(4), ['GRIETAS'], 540, 1080, 108);
  const ing = [[KW.cemento, 'CEMENTO', C.blue], [KW.arena, 'ARENA', C.amber], [KW.piedra, 'PIEDRA', C.purple || C.blue], [T('agua', 2), 'AGUA', C.blue]];
  ing.forEach(([a, s, c], i) => pill(t, a - .3, PS(9), 540, 1180 + i * 80, s, c, 'dot', 32));
  label(t, KW.esqueleto - .3, KW.pegamento - .3, ['ESQUELETO'], 540, 1080, 100); label(t, KW.pegamento - .3, PS(11), ['PEGAMENTO'], 540, 1080, 100);
  label(t, KW.cristales - .3, PS(16), ['CRISTALES', 'QUE SE TRABAN'], 540, 1100, 84);
  chip(t, KW.cantidad - .3, PS(20), 'UNA CANTIDAD', 'no más', 540, 700);
  label(t, KW.error - .3, PS(23), ['EL ERROR'], 540, 1080, 108);
  label(t, KW.susc - .1, PS(26), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.suelta - .3, PS(30), ['AGUA', 'SUELTA'], 540, 1100, 100); label(t, KW.evapora - .3, PS(32), ['SE EVAPORA'], 540, 1080, 96);
  label(t, KW.huecos - .2, KW.esponja - .3, ['HUECOS'], 540, 1080, 112); label(t, KW.esponja - .3, PS(39), ['ESPONJA', 'DURA'], 540, 1100, 100);
  chip(t, KW.relacion - .3, PS(42), 'MÁS AGUA', '= menos resistencia', 540, 700);
  label(t, KW.lluvia - .3, KW.varillas - .2, ['ENTRA', 'LA LLUVIA'], 540, 1100); label(t, KW.oxido - .3, KW.raja - .3, ['EL ÓXIDO', 'EMPUJA'], 540, 1100, 92); label(t, KW.raja - .3, PS(48), ['¡Y LO RAJA!'], 540, 1080, 100);
  const tips = [[KW.dosif, 'EL AGUA QUE DICE EL INGENIERO'], [KW.aditivo, 'DURA: MEZCLA MÁS O ADITIVO'], [KW.humedo, 'MANTENLO HÚMEDO UNOS DÍAS']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(58), 540, 1210 + i * 84, s, [C.green, C.blue, C.amber][i], 'check', 30));
  label(t, KW.ingeniero2 - .5, PS(60), ['INGENIERO'], 540, 1080, 100);
  question(t, KW.coment, '¿Estás construyendo o pensando construir?', ['Construyendo', 'Pensándolo'], 1320);
}
