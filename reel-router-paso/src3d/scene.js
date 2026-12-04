// ================= ESTILO D · EL ROUTER DETRÁS DEL TELEVISOR =================
const DISC = 'Recreación ilustrativa · la señal real depende de tu casa';
const KEYS = ['router', 'wifi', 'ondas', 'televisor', 'microondas', 'canal', 'vecinos', 'celular', 'metal', 'paredes', 'gigahercios', 'alto', 'centro', 'reinícialo', 'velocidad'];
const KW = { router1: T('router'), lento1: T('lento'), compania: T('compañía'), uno: T('uno'), cable1: T('cable'), traductor: T('traductor'), invisibles: T('invisibles'), wifi2: T('wifi', 2), dos: T('dos'), antenas: T('antenas'), piedra: T('piedra'), debiles: T('débiles'), tres: T('tres'), chocan: T('chocan'), paredes: T('paredes'), espejos: T('espejos'), televisor2: T('televisor', 2), gritando: T('gritando'), susc: T('suscríbete'), cuatro: T('cuatro'), microondas1: T('microondas'), banda: T('banda'), calienta: T('calienta'), congela: T('congela'), peleando: T('peleando'), cinco: T('cinco'), vecinos: T('vecinos'), canal1: T('canal'), carros: T('carros'), seis: T('seis'), celular1: T('celular'), repetir: T('repetir'), haces: T('haces'), saca: T('saca'), alto: T('alto'), alejalo: T('aléjalo'), gigas5: T('cinco', 2), reinicialo: T('reinícialo'), prueba: T('prueba'), llama: T('llama'), coment: T('comentarios') };
room(0, 0, 24, 12, 12, '#e9dcc4', '#d8c8aa', 0xb98a5a);
// ---------- sala: TV, mueble, router, sofá ----------
const STANDM = add(box(5, 1.6, 1.4, 0x6b4a32)); STANDM.position.set(0, .8, -4.9);
const TV = add(new THREE.Group()); { const b = rbox(5.2, 3, .3, .08, lp(0x1d2029, { roughness: .4 })); const sc = texPlane(4.9, 2.7, 490, 270, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#1b2a55'); gr.addColorStop(1, '#2b5fd0'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(w / 2 - 30, h / 2 - 40); x.lineTo(w / 2 + 40, h / 2); x.lineTo(w / 2 - 30, h / 2 + 40); x.fill(); }); sc.position.z = .16; const back = box(4.2, 2.4, .4, lp(0x5e6573, { metalness: .7, roughness: .3 })); back.position.z = -.3; TV.add(b, sc, back); TV.userData.sc = sc; } TV.position.set(0, 3.2, -4.8);
const ROUTER = add(new THREE.Group()); { const b = rbox(1.2, .3, .8, .08, lp(0xf4f4f4)); for (const x of [-.4, .4]) { const a = cyl(.05, .05, .9, 0x2a2d36, 8); a.position.set(x, .55, -.3); ROUTER.add(a); } const leds = texPlane(.8, .1, 80, 10, (x) => { x.fillStyle = '#3ddc84'; for (let i = 0; i < 5; i++) x.fillRect(4 + i * 16, 2, 8, 6); }); leds.position.set(0, .05, .41); ROUTER.add(b, leds); }
const SHELF = add(box(2.4, .15, 1, 0x8a5a36)); SHELF.position.set(-1.5, 6.4, -5.5);
const OUTLET = add(texPlane(.5, .7, 50, 70, (x, w, h) => { x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, w, h, 8); x.fill(); })); OUTLET.position.set(1.8, 1.3, -5.98);
const SOFA = add(new THREE.Group()); { const s = box(5, 1, 2, 0x3a7bd5); s.position.y = .7; const bk = box(5, 1.4, .5, 0x2f68b8); bk.position.set(0, 1.4, -.8); SOFA.add(s, bk); } SOFA.position.set(.5, 0, 3.2); SOFA.rotation.y = Math.PI;
const PHONE = add(new THREE.Group()); { const b = rbox(.5, .95, .06, .03, lp(0x1d2029)); const s = texPlane(.44, .86, 44, 86, (x, w, h) => { x.fillStyle = '#3a4fd8'; x.fillRect(0, 0, w, h); }); s.position.z = .04; PHONE.add(b, s); PHONE.userData.s = s; } PHONE.position.set(1.2, 2.3, 2.6); PHONE.rotation.x = -.3;
const MIRROR = add(rbox(1.6, 2.6, .08, .05, lp(0xcfe9ff, { metalness: .9, roughness: .05 }))); MIRROR.position.set(-5.5, 4, -5.9);
// cocina con microondas (izquierda)
counter(-8, -4.5, 4, 2.4, 3, 0xf2a65e, 0xe9e3d6);
const MICRO = add(new THREE.Group()); { const b = rbox(2, 1.2, 1.3, .08, lp(0xe4e6ea)); const d = texPlane(1.3, .9, 130, 90, (x, w, h) => { x.fillStyle = '#2a2d36'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,.5)'; for (let i = 8; i < w - 8; i += 8) for (let j = 8; j < h - 8; j += 8) { x.beginPath(); x.arc(i, j, 2, 0, 6.29); x.fill(); } }); d.position.set(-.3, 0, .66); MICRO.add(b, d); MICRO.userData.glow = sph(.3, lp(0xffd23a, { emissive: 0xffb020, emissiveIntensity: 0, transparent: true, opacity: 0 }), 10); MICRO.userData.glow.position.set(-.3, 0, .5); MICRO.add(MICRO.userData.glow); } MICRO.position.set(-8, 3.6, -4.5);
// pared de concreto en corte (derecha) y vecinos
const WALLC = add(box(.6, 6, 6, 0xb7b0a4)); WALLC.position.set(5.5, 3, -2.6); const CUT = add(box(.62, 6.02, .05, 0xb5543a)); CUT.position.set(5.5, 3, .42);
const NEIGH = [[10, 3.4, -4, 0xff7a3d], [13, 5.5, -3.5, 0xa98bff], [10.5, 1.4, -2, 0x35d39a]].map(([x, y, z, c]) => { const g0 = new THREE.Group(); const b = rbox(1, .28, .7, .06, lp(0xf4f4f4)); const l = box(.8, .04, .02, lp(c, { emissive: c, emissiveIntensity: .8 })); l.position.set(0, .05, .36); g0.add(b, l); g0.position.set(x, y, z); g0.userData.c = c; add(g0); return g0; });
counter(11.5, -4, 5, 2.4, 1.2, 0x8a5a36, 0x8a5a36);
// ondas wifi: anillos que crecen
function ringSet(n, col) { return Array.from({ length: n }, () => { const r = M(new THREE.TorusGeometry(1, .04, 6, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .8, depthWrite: false })); r.castShadow = false; r.receiveShadow = false; add(r); return r; }); }
const RINGS = ringSet(6, 0x4ab8ff), MRINGS = ringSet(4, 0xff9a3d), NRINGS = NEIGH.map(n => ringSet(3, n.userData.c));
const PACK = parts(16, new THREE.MeshBasicMaterial({ color: 0x4ab8ff }), .08), BAD = parts(10, new THREE.MeshBasicMaterial({ color: 0xff4d4d }), .09);
const CABLEP = [V(1.8, 1.3, -5.9), V(1.2, .2, -5.6), V(.6, 2.15, -5.4)];
// ---------- tomas ----------
const RP = () => ROUTER.position;
SHOTS = [
  [0, PS(2), [3, 5, 9], [1.5, 4.4, 7], [0, 3, -4.6], [.2, 2.8, -4.8]],
  [PS(2), PS(5), [2.2, 4.4, 3], [1.6, 4, 1.8], [.5, 2.6, -5.2], [.5, 2.4, -5.2]],
  [PS(5), PS(10), [2.8, 3.6, 1], [2.4, 3.4, .2], [1, 2, -5.4], [.8, 2.2, -5.3]],
  [PS(10), PS(15), [0, 8, 14], [0, 9, 16], [0, 3, -2], [0, 3, -2]],
  [PS(15), PS(23), [6, 7, 10], [4, 6.5, 9], [1, 3, -3], [1.5, 3, -3]],
  [PS(23), PS(26), [-2, 8, 17], [2, 8, 17], [0, 3.4, -2], [0, 3.4, -2]],
  [PS(26), PS(35), [-4.5, 6.2, 8], [-5.5, 6, 7.5], [-6.5, 3.4, -4], [-6.5, 3.4, -4]],
  [PS(35), PS(41), [10, 8.5, 12], [9, 9, 14], [7, 3.4, -3], [7, 3.4, -3]],
  [PS(41), PS(47), [2.6, 4, 6.2], [2.2, 3.8, 5.4], [.8, 2.6, -.5], [1, 2.4, 1]],
  [PS(47), PS(61), [1, 7.5, 13], [-.5, 8, 14], [-.6, 4, -4], [-.8, 4.4, -4]],
  [PS(61), END, [0, 8, 16], [1, 9, 18], [0, 3.6, -3], [0, 3.6, -3]]
];
SHAKE = [[KW.congela - .1, KW.congela + .4, .03]];
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
function rings(set, t, o, speed, maxR, on, damp) { set.forEach((r, i) => { const ph = (t * speed + i / set.length) % 1; r.visible = on; r.position.copy(o); r.scale.setScalar(.2 + ph * maxR); r.rotation.x = Math.PI / 2; r.material.opacity = on ? (1 - ph) * .8 * (1 - damp * ph) : 0; }); }
function animWorld(t) {
  sunAt(0, 0, -2, 18);
  // el router se muda a la repisa alta al final
  const mv = eio(P(t, KW.alto - .6, 1.2)); ROUTER.position.set(lerp(.6, -1.5, mv), lerp(2.1, 6.55, mv), lerp(-5.3, -5.5, mv));
  TV.position.y = 3.2; const ghost = inn(t, PS(2) - .3, PS(10)) ? .18 : 1; TV.traverse(o => { if (o.material) { o.material.transparent = true; o.material.opacity = ghost; o.material.depthWrite = ghost > .5; } });
  // ondas del router: débiles mientras está detrás del TV (damp) y limpias al final
  const wOn = t > KW.invisibles - .4; const damp = t < KW.alto ? (t > KW.chocan ? .9 : .4) : 0; const RO = ROUTER.position.clone(); RO.y += .4;
  rings(RINGS, t, RO, .35, t > KW.dos ? 9 : 4, wOn, damp);
  // microondas: anillos naranja que pelean con los azules
  const mOn = inn(t, KW.calienta - .6, PS(35)) || inn(t, KW.banda, KW.calienta - .6); MICRO.userData.glow.material.opacity = mOn ? .8 : 0; MICRO.userData.glow.material.emissiveIntensity = mOn ? 1 : 0;
  rings(MRINGS, t, MICRO.position.clone().add(V(0, .2, .5)), .5, 7, mOn, 0);
  // vecinos en el mismo canal
  NEIGH.forEach((n, i) => { pop(n, t, KW.vecinos - .2 + i * .25, .4); rings(NRINGS[i], t + i * .3, n.position.clone().add(V(0, .3, 0)), .4, 6, t > KW.canal1 - .2 && t < PS(41), 0); });
  // datos al celular; con señal débil se repiten (rojo)
  const dataOn = t > KW.traductor && t < KW.alto - .6 || t > KW.alto + .8; PACK.visible = dataOn; const PPTS = [RO, V(1.2, 3.4, 0), PHONE.position.clone()];
  const slow = t < KW.alto ? .25 : .7; for (let i = 0; i < 16; i++) { const p = along(PPTS, (t * slow + i / 16) % 1); setP(PACK, i, p.x, p.y, p.z, dataOn, 1); } PACK.instanceMatrix.needsUpdate = true;
  BAD.visible = inn(t, KW.repetir - .5, PS(47)) || inn(t, KW.congela - .3, PS(35)); for (let i = 0; i < 10; i++) { const p = along(PPTS.slice().reverse(), (t * .4 + i / 10) % 1); setP(BAD, i, p.x + Math.sin(i * 3) * .2, p.y, p.z, BAD.visible, 1); } BAD.instanceMatrix.needsUpdate = true;
  // pantalla del celular: buffering cuando la señal es débil
  { const st = PHONE.userData.s.userData.tex, x = st.x; x.fillStyle = '#1b2a55'; x.fillRect(0, 0, 44, 86); const buf = t < KW.alto && t > KW.chocan; x.strokeStyle = buf ? '#ff4d4d' : '#3ddc84'; x.lineWidth = 4; x.beginPath(); x.arc(22, 43, 10, t * 6, t * 6 + (buf ? 4 : 6.28)); x.stroke(); st.tx.needsUpdate = true; }
  // cable con internet entrando al router
}
const INET = parts(10, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .07);
const _aw = animWorld; animWorld = function (t) { _aw(t); INET.visible = inn(t, KW.cable1 - .3, PS(10)); for (let i = 0; i < 10; i++) { const p = along([CABLEP[0], CABLEP[1], ROUTER.position.clone()], (t * .6 + i / 10) % 1); setP(INET, i, p.x, p.y, p.z, INET.visible, 1); } INET.instanceMatrix.needsUpdate = true; };
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(10), 1); step(KW.dos, PS(15), 2); step(KW.tres, PS(23), 3); step(KW.cuatro, PS(35), 4); step(KW.cinco, PS(41), 5); step(KW.seis, PS(47), 6);
  label(t, KW.router1 - .2, PS(2), ['ROUTER', 'ESCONDIDO'], 540, 1100);
  label(t, KW.compania - .5, PS(4), ['NO ES LA', 'COMPAÑÍA'], 540, 1100);
  label(t, KW.traductor - .3, PS(9), ['TRADUCTOR'], 540, 1080, 96); label(t, KW.wifi2 - .4, PS(10), ['WIFI'], 540, 1080, 120);
  label(t, KW.debiles - .5, PS(15), ['LEJOS =', 'MÁS DÉBIL'], 540, 1100);
  label(t, KW.paredes - .2, PS(19), ['PAREDES'], 540, 1080, 100); label(t, KW.espejos - .5, PS(20), ['METAL Y', 'ESPEJOS'], 540, 1100);
  label(t, KW.televisor2 - .4, PS(21), ['METAL DEL', 'TELEVISOR'], 540, 1100); label(t, KW.gritando - .3, PS(23), ['¡GRITANDO A', 'LA PARED!'], 540, 1100, 80);
  label(t, KW.susc - .1, PS(26), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.microondas1 - .2, PS(28), ['MICROONDAS'], 540, 1080, 96); chip(t, KW.banda - .2, PS(30), '2.4 GHz', 'los dos', 540, 640);
  label(t, KW.congela - .3, PS(35), ['¡VIDEO', 'CONGELADO!'], 540, 1100, 80);
  label(t, KW.vecinos - .2, PS(37), ['VECINOS'], 540, 1080, 100); chip(t, KW.canal1 - .2, PS(41), 'MISMO CANAL', '', 540, 640, 54);
  label(t, KW.celular1 - .3, PS(44), ['CELULAR'], 540, 1080, 100); label(t, KW.repetir - .3, PS(47), ['REPITE', 'LOS DATOS'], 540, 1100);
  const tips = [[KW.saca, 'SÁCALO DE DETRÁS DEL TV'], [KW.alto, 'ALTO Y EN EL CENTRO'], [KW.alejalo, 'LEJOS DEL MICROONDAS'], [KW.gigas5, 'USA LA RED DE 5 GHz'], [KW.reinicialo, 'REINÍCIALO A VECES']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(61), 540, 1180 + i * 82, s, [C.green, C.blue, C.amber, C.purple, C.green][i], 'check', 32));
  label(t, KW.prueba - .3, PS(65), ['PRUEBA DE', 'VELOCIDAD'], 540, 1100);
  question(t, KW.coment, '¿Dónde tienes el router?', ['Detrás del TV', 'En un mueble', 'Alto y visible'], 1320);
}
