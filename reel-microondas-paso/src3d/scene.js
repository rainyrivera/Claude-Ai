// ================= ESTILO D · EL MICROONDAS POR DENTRO =================
const DISC = 'No abras un microondas: guarda alto voltaje aunque esté desenchufado';
const KEYS = ['magnetrón', 'transformador', 'ondas', 'rejilla', 'moléculas', 'calor', 'metal', 'chispas', 'potencia', 'voltaje', 'caliente', 'plato', 'revuelve', 'pareja'];
const KW = { boton: T('botón'), caliente: T('caliente'), aire: T('aire'), plato: T('plato', 2), dentro: T('dentro'), boton2: T('botón', 2), enchufe: T('enchufe'), transformador: T('transformador'), voltaje: T('voltaje'), magnetron1: T('magnetrón'), convierte: T('convierte'), ondas1: T('ondas'), radio: T('radio'), cortas: T('cortas'), vibran: T('vibran'), tubo: T('tubo'), caja: T('caja'), rebotar: T('rebotar'), rejilla: T('rejilla'), caben: T('caben'), adentro: T('adentro'), susc: T('suscríbete'), bueno: T('bueno'), atraviesan: T('atraviesan'), moleculas: T('moléculas'), girar: T('girar'), calor: T('calor'), propias: T('propias'), gira1: T('gira'), reparten: T('reparten'), puntos: T('puntos'), gira2: T('gira', 2), metal: T('metal', 2), refleja: T('refleja'), chispas: T('chispas'), potencia: T('potencia'), prende: T('prende'), revuelve: T('revuelve'), pareja: T('pareja'), coment: T('comentarios') };
room(0, 0, 22, 16, 12); counter(0, -1.5, 14, 4, 3);
const UPPER = add(box(14, 2.4, 2, 0xe9e3d6)); UPPER.position.set(0, 9.6, -6.6);
const OUTLET = add(texPlane(.6, .9, 60, 90, (x, w, h) => { x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, w, h, 10); x.fill(); x.fillStyle = '#333'; x.fillRect(18, 26, 6, 14); x.fillRect(36, 26, 6, 14); x.fillRect(18, 56, 6, 14); x.fillRect(36, 56, 6, 14); })); OUTLET.position.set(4.6, 4.6, -7.95);
// ---------- el microondas (corte) ----------
const MW = add(new THREE.Group()); MW.position.set(0, 3, -1.3);
const shellM = lp(0xe4e6ea, { roughness: .45 }), cavM = lp(0xf6f6f2, { roughness: .6 }), darkM = lp(0x2a2d36, { roughness: .5 });
const W_ = 5.2, H_ = 3, D_ = 3.4, DIV = 1.1;
const mk = (w, h, d, m, x, y, z) => { const o = M(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); MW.add(o); return o; };
mk(W_, .12, D_, shellM, 0, H_ - .06, 0); mk(W_, .12, D_, shellM, 0, .06, 0); mk(W_, H_, .12, shellM, 0, H_ / 2, -D_ / 2 + .06); mk(.12, H_, D_, shellM, -W_ / 2 + .06, H_ / 2, 0); const RWALL = mk(.12, H_, D_, shellM, W_ / 2 - .06, H_ / 2, 0); mk(.1, H_, D_, cavM, DIV, H_ / 2, 0);
for (const [x, y] of [[-2.2, -.12], [2.2, -.12]]) mk(.4, .14, .4, darkM, x, y, 1.2);
const CAV = mk(W_ - 1.5, H_ - .3, D_ - .2, lp(0xfbf7e8, { roughness: .7, side: THREE.BackSide }), (-W_ / 2 + DIV) / 2, H_ / 2, -.05); CAV.scale.z = 1;
const CAVX = (-W_ / 2 + DIV) / 2; // centro de la cavidad
// plato y comida
const PLATE = new THREE.Group(); MW.add(PLATE); PLATE.position.set(CAVX, .22, 0); { const p = cyl(1.2, 1.2, .08, lp(0xdff2ff, { transparent: true, opacity: .8, roughness: .1 }), 32); PLATE.add(p); const ring = M(new THREE.TorusGeometry(.8, .05, 6, 24), darkM); ring.rotation.x = Math.PI / 2; ring.position.y = -.08; PLATE.add(ring); }
const BOWL = new THREE.Group(); PLATE.add(BOWL); BOWL.position.set(.35, .05, 0); { const b = M(new THREE.CylinderGeometry(.75, .5, .6, 24, 1, true), lp(0xffffff, { side: THREE.DoubleSide })); b.position.y = .3; const bt = cyl(.5, .5, .04, 0xffffff, 24); const food = cyl(.7, .7, .1, lp(0xd9822b, { roughness: .8 }), 24); food.position.y = .5; BOWL.add(b, bt, food); BOWL.userData.food = food; }
// puerta con rejilla
const DOOR = new THREE.Group(); MW.add(DOOR); DOOR.position.set(-W_ / 2, 0, D_ / 2 + .06); { const fr = texPlane(W_ - 1.3, H_ - .1, 390, 230, (x, w, h) => { x.fillStyle = '#2a2d36'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(40,46,60,.75)'; x.fillRect(26, 26, w - 52, h - 52); x.fillStyle = 'rgba(0,0,0,.55)'; for (let i = 34; i < w - 34; i += 9) for (let j = 34; j < h - 34; j += 9) { x.beginPath(); x.arc(i, j, 2.6, 0, 6.29); x.fill(); } }, true); fr.material.transparent = true; fr.material.opacity = .85; fr.position.set((W_ - 1.3) / 2, H_ / 2, 0); DOOR.add(fr); const hd = box(.12, 1.8, .2, 0xb9c0cc); hd.position.set(W_ - 1.45, H_ / 2, .12); DOOR.add(hd); }
const PANEL = texPlane(1.3, H_ - .1, 130, 290, (x, w, h) => { x.fillStyle = '#e4e6ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#1a1d26'; rrp(x, 0, 14, 16, w - 28, 50, 8); x.fill(); x.fillStyle = '#3ddc84'; x.font = '800 30px I'; x.textAlign = 'center'; x.fillText('2:00', w / 2, 52); x.fillStyle = '#c9ccd3'; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { x.beginPath(); x.arc(30 + c * 35, 100 + r * 36, 12, 0, 6.29); x.fill(); } x.fillStyle = '#3ddc84'; rrp(x, 0, 18, 250, w - 36, 28, 10); x.fill(); }); PANEL.position.set(DIV + (W_ / 2 - DIV) / 2, H_ / 2, D_ / 2 + .07); MW.add(PANEL);
// electrónica: transformador, magnetrón, guía de ondas
const TRANS = new THREE.Group(); MW.add(TRANS); TRANS.position.set(1.8, .2, .2); { const core = box(.9, .9, .8, 0x5e6573); core.position.y = .45; TRANS.add(core); for (const x of [-.25, .25]) { const c = cyl(.28, .28, .5, lp(0xc8742a, { metalness: .5, roughness: .4 }), 16); c.rotation.z = Math.PI / 2; c.position.set(x, .45, 0); TRANS.add(c); } }
const MAG = new THREE.Group(); MW.add(MAG); MAG.position.set(1.8, 2.05, -.3); { const body = cyl(.38, .38, .7, lp(0xb9c0cc, { metalness: .6, roughness: .3 }), 20); body.rotation.x = Math.PI / 2; MAG.add(body); for (let i = 0; i < 6; i++) { const f = box(.95, .04, .95, 0xd9dde4); f.position.y = -.3 + i * .12; f.position.z = .45; MAG.add(f); } const ant = cyl(.08, .08, .4, 0xffd23a, 8); ant.rotation.z = Math.PI / 2; ant.position.set(-.45, 0, 0); MAG.add(ant); const mg = M(new THREE.TorusGeometry(.42, .12, 8, 20), lp(0xd94a8c, { roughness: .4 })); mg.position.z = -.2; MAG.add(mg); const glow = sph(.55, lp(0xff6ad5, { emissive: 0xff3dbb, emissiveIntensity: 1.2, transparent: true, opacity: .0, depthWrite: false }), 16); MAG.add(glow); MAG.userData.glow = glow; }
const WG = mk(1.1, .45, .7, lp(0xc7cbd3, { metalness: .5, roughness: .35 }), DIV + .05, 2.05, -.3);
const CORD = new THREE.Group(); scene.add(CORD); { const pts = [V(2.4, 3.6, -3.1), V(3.4, 3.4, -4), V(4.3, 4.4, -7.4), V(4.6, 4.5, -7.85)]; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), L = d.length(); const c = cyl(.06, .06, L, 0x1d2029, 6); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); CORD.add(c); } CORD.userData.pts = pts; }
// partículas: corriente, ondas, moléculas, chispas, puntos calientes
const AMP = parts(22, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .07);
const WAVE = parts(90, new THREE.MeshBasicMaterial({ color: 0xff5ac8 }), .055);
const SPK = parts(30, new THREE.MeshBasicMaterial({ color: 0xfff27a }), .05);
const HOT = []; for (let i = 0; i < 6; i++) { const d = M(new THREE.CircleGeometry(.45, 24), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x4aa8ff : 0xff4d3d, transparent: true, opacity: .55, depthWrite: false })); d.rotation.x = -Math.PI / 2; d.position.set(CAVX - 1.2 + (i % 3) * 1.2, .29, -.7 + Math.floor(i / 3) * 1.4); MW.add(d); HOT.push(d); }
const MOLS = []; for (let i = 0; i < 7; i++) { const m = new THREE.Group(); const o = sph(.2, lp(0xff4d4d, { roughness: .3 }), 14); const h1 = sph(.12, lp(0xffffff), 10); h1.position.set(.2, .15, 0); const h2 = sph(.12, lp(0xffffff), 10); h2.position.set(-.2, .15, 0); m.add(o, h1, h2); add(m); MOLS.push(m); }
const STEAM = [0, 1, 2].map(i => { const p = puff(.55); add(p); return p; });
const FORK = new THREE.Group(); MW.add(FORK); { const h = box(.12, .04, 1.3, 0xc9ccd3); h.position.z = .4; FORK.add(h); for (let i = -1.5; i <= 1.5; i++) { const t2 = box(.04, .04, .5, 0xc9ccd3); t2.position.set(i * .06, 0, -.5); FORK.add(t2); } } FORK.position.set(CAVX - .9, .9, .3); FORK.rotation.y = .5;
const SPOON = new THREE.Group(); add(SPOON); { const h = box(.1, 1.6, .1, 0xc9ccd3); h.position.y = .8; const b = sph(.18, lp(0xc9ccd3), 10); b.scale.set(1, .4, 1.4); SPOON.add(h, b); }
const UP = [0, 1].map(() => { const a = arrow3d(0xffd23a, .9); add(a); return a; });
// ---------- tomas ----------
const MWC = V(0, 4.5, -1.3), CAVW = V(CAVX, 4.5, -1.3);
SHOTS = [
  [0, PS(2), [3, 7, 14], [1, 6, 10], [0, 4.3, -1.3], [0, 4.4, -1.3]],
  [PS(2), PS(4), [0, 5.2, 8.5], [-.5, 5, 7.6], [0, 4.4, -1.3], [-.5, 4.4, -1.3]],
  [PS(4), PS(5), [4, 6, 9], [3, 5.6, 8], [.5, 4.4, -1.3], [.8, 4.3, -1.3]],
  [PS(5), PS(6), [6.5, 6.5, 6], [5.4, 5.8, 4.4], [2.6, 4, -2.4], [1.9, 3.6, -1.2]],
  [PS(6), PS(10), [4.2, 5.6, 4.6], [3.4, 5.4, 3.8], [1.8, 5, -1.5], [1.8, 5.1, -1.6]],
  [PS(10), PS(12), [1.2, 6.4, 6.6], [-.2, 6, 6], [.6, 4.8, -1.4], [-.4, 4.6, -1.4]],
  [PS(12), PS(14), [-3, 5.6, 9.5], [-2.2, 5.3, 8.6], [CAVX + .3, 4.4, -.2], [CAVX + .3, 4.4, -.2]],
  [PS(14), PS(16), [0, 7.5, 13], [0, 7, 12], [0, 4.6, -1.3], [0, 4.6, -1.3]],
  [PS(16), PS(20), [CAVX + .4, 5.6, 3.4], [CAVX + .2, 5.2, 2.9], [CAVX + .4, 4.1, -1.3], [CAVX + .4, 4.1, -1.3]],
  [PS(20), PS(24), [CAVX, 8.2, 3.6], [CAVX + .6, 8, 3.2], [CAVX, 3.4, -1.3], [CAVX, 3.4, -1.3]],
  [PS(24), PS(26), [CAVX - 1.6, 5.2, 3.2], [CAVX - 1.2, 5, 2.8], [CAVX - .8, 3.9, -1], [CAVX - .8, 3.9, -1]],
  [PS(26), PS(28), [3.6, 5.6, 4.4], [3.2, 5.4, 3.8], [1.4, 4.8, -1.5], [1.4, 4.8, -1.5]],
  [PS(28), END, [-.6, 6.4, 6.8], [.6, 7, 9.5], [CAVX + .4, 4, -1.3], [0, 4.2, -1.3]]
];
SHAKE = [[KW.chispas - .1, KW.chispas + .5, .04]];
function waveAt(i, n, t, path) { // posición de la partícula i en una trayectoria con ondulación
  const segs = path.length - 1, ph = ((i / n) + t * .35) % 1, f = ph * segs, k = Math.min(segs - 1, Math.floor(f)), u = f - k; const a = path[k], b = path[k + 1]; const p = a.clone().lerp(b, u); p.y += Math.sin(ph * 70) * .12; return p; }
function animWorld(t) {
  sunAt(0, 0, 0, 14); RWALL.visible = t < KW.dentro - .3 || t > PS(28);
  // puerta y panel: se quitan para ver por dentro
  const open = (t > KW.dentro - .3 && t < PS(12) - .2) || (t > PS(14) - .2) ? 1 : 0; const ko = eio(P(t, open ? (t > PS(14) - .2 ? PS(14) - .2 : KW.dentro - .3) : PS(12) - .2, .6));
  const dOff = open ? ko : 1 - ko; DOOR.position.y = 0; DOOR.position.z = D_ / 2 + .06 + dOff * 3.5; DOOR.children.forEach(c => { if (c.material) { c.material.transparent = true; c.material.opacity = (1 - dOff) * (c.geometry.type === 'PlaneGeometry' ? .85 : 1); } }); DOOR.visible = dOff < .98;
  const pOff = t > KW.dentro - .3 && t < PS(28) ? eio(P(t, KW.dentro - .3, .6)) : 0; PANEL.position.z = D_ / 2 + .07 + pOff * 3.5; PANEL.visible = pOff < .98;
  // plato gira cuando el horno está prendido
  const on = t > KW.boton - .3; PLATE.rotation.y = on ? (t - KW.boton) * (inn(t, PS(20), PS(24)) ? 1.2 : .7) : 0;
  // corriente por el cable hasta el transformador
  AMP.visible = inn(t, KW.enchufe - .4, PS(6)); { const P0 = CORD.userData.pts.slice().reverse(); P0.push(V(1.8, 3.6, -1.1)); for (let i = 0; i < 22; i++) { const ph = (t * .5 + i / 22) % 1, segs = P0.length - 1, f = ph * segs, k = Math.min(segs - 1, Math.floor(f)), u = f - k; const p = P0[k].clone().lerp(P0[k + 1], u); setP(AMP, i, p.x, p.y, p.z, AMP.visible, 1); } AMP.instanceMatrix.needsUpdate = true; }
  TRANS.children.forEach(c => { if (c.material && c.geometry.type === 'CylinderGeometry') { c.material.emissive = new THREE.Color(0xff8a00); c.material.emissiveIntensity = inn(t, KW.transformador, PS(7)) ? .3 + .2 * Math.sin(t * 12) : 0; } });
  UP.forEach((a, i) => { a.visible = inn(t, KW.voltaje - .5, PS(6) + 1.2); a.position.set(1.5 + i * .6, 4.4 + ((t * 1.2 + i * .5) % 1) * .5, -.8); });
  // magnetrón: brilla; en "potencia" se prende y apaga
  const magOn = t > KW.convierte - .3 && !(t > KW.prende - .2 && t < PS(28) && Math.floor((t - KW.prende) * 1.5) % 2 === 1); MAG.userData.glow.material.opacity = t > KW.magnetron1 - .3 ? (magOn ? .55 + .25 * Math.sin(t * 20) : .05) : 0;
  // ondas: del magnetrón por la guía a la caja y rebotando
  const path = [V(1.4, 5.05, -1.6), V(.6, 5.05, -1.6), V(-.3, 5.05, -1.4), V(-1.9, 3.5, -.3), V(-.3, 3.3, .4), V(-1.8, 5.5, .2), V(-.5, 5.6, -1.9), V(-2, 3.8, -2.2), V(-.6, 3.4, -.3)];
  const wv = (inn(t, KW.ondas1 - .2, PS(14)) || inn(t, PS(15), PS(20)) || inn(t, PS(24), PS(28))) && magOn; WAVE.visible = wv;
  const nW = t < KW.tubo ? 18 : 90; for (let i = 0; i < 90; i++) { const pth = t < KW.tubo ? [V(1.8, 5.05, -1.4), V(1.8, 5.8, -.6)] : path; const p = waveAt(i, nW, t, pth); setP(WAVE, i, p.x, p.y, p.z, wv && i < nW, 1); } WAVE.instanceMatrix.needsUpdate = true;
  // comida: moléculas y calor
  const molOn = inn(t, KW.moleculas - .4, PS(20)); MOLS.forEach((m, i) => { m.visible = molOn; const a = i * .9; m.position.set(CAVX + .4 + Math.cos(a) * .55, 4.35 + (i % 3) * .28, -1.3 + Math.sin(a) * .5); m.scale.setScalar(.7); const sp = t > KW.girar - .3 ? 14 : 3; m.rotation.z = Math.sin(t * sp + i) * 1.3; m.rotation.y = i; });
  const heat = clamp(P(t, KW.calor - .5, 3)); BOWL.userData.food.material.color.set(new THREE.Color(0xd9822b).lerp(new THREE.Color(0xff5a1f), heat)); BOWL.userData.food.material.emissive = new THREE.Color(0xff3a00); BOWL.userData.food.material.emissiveIntensity = t > PS(20) ? .15 : heat * .4;
  STEAM.forEach((s, i) => { const on2 = inn(t, KW.calor - .2, PS(20)) || t > KW.pareja - .5; s.visible = on2; const ph = (t * .35 + i / 3) % 1; s.position.set(CAVX + .4 + Math.sin(i * 2) * .3, 4.2 + ph * 1.1, -1.1); s.scale.setScalar(.12 + ph * .14); });
  HOT.forEach(h => { h.visible = inn(t, KW.puntos - .5, PS(24)); h.material.opacity = .4 + .2 * Math.sin(t * 4 + h.position.x * 3); });
  // tenedor y chispas
  FORK.visible = inn(t, PS(24) - .1, PS(26) + .3); SPK.visible = inn(t, KW.chispas - .2, PS(26) + .3) || inn(t, KW.refleja + .3, PS(26)); for (let i = 0; i < 30; i++) { const ph = (t * 2.5 + i * .137) % 1, a = i * 2.4; setP(SPK, i, CAVX - .9 - .18 + (i % 4) * .06 + Math.cos(a) * ph * .35, 3.9 + Math.sin(a) * ph * .3 + ph * .2, -1.3 + .3 + .22 + Math.sin(a * 2) * ph * .2, SPK.visible, 1 - ph); } SPK.instanceMatrix.needsUpdate = true;
  // cuchara que revuelve
  SPOON.visible = inn(t, KW.revuelve - .4, END); if (SPOON.visible) { const bw = new THREE.Vector3(); BOWL.getWorldPosition(bw); SPOON.position.set(bw.x + Math.cos(t * 5) * .3, bw.y + .35, bw.z + Math.sin(t * 5) * .3); SPOON.rotation.z = .35; }
}
function overlay2d(t) {
  chip(t, KW.caliente - .5, PS(2), '2:00', 'min', 540, 520);
  label(t, KW.transformador - .2, PS(6), ['TRANSFORMADOR'], 540, 1080);
  chip(t, KW.voltaje - .4, PS(6) + .6, '+ VOLTAJE', '', 540, 520, 56);
  label(t, KW.magnetron1 - .2, PS(8) + 1.2, ['MAGNETRÓN'], 540, 1080, 96);
  label(t, KW.ondas1 - .2, KW.radio + .4, ['ONDAS', 'INVISIBLES'], 540, 1100);
  chip(t, PS(9), PS(10), '2.450', 'millones / seg', 540, 520);
  label(t, KW.tubo - .2, PS(11), ['GUÍA', 'DE ONDAS'], 540, 1100);
  label(t, KW.rejilla - .2, PS(14), ['REJILLA'], 540, 1080, 96);
  label(t, KW.moleculas - .2, PS(18), ['MOLÉCULAS', 'DE AGUA'], 540, 1120);
  label(t, KW.calor - .2, PS(20), ['¡CALOR!'], 540, 1080, 104);
  label(t, KW.gira1 - .4, PS(21), ['PLATO', 'GIRATORIO'], 540, 1100);
  label(t, KW.puntos - .2, PS(24), ['PUNTOS', 'CALIENTES'], 540, 1100);
  label(t, KW.metal - .2, PS(26), ['METAL', '= CHISPAS'], 540, 1100);
  chip(t, KW.prende - .2, PS(28), Math.floor((t - KW.prende) * 1.5) % 2 ? 'OFF' : 'ON', '', 540, 520);
  label(t, KW.revuelve - .3, PS(30), ['REVUELVE', 'A LA MITAD'], 540, 1100);
  label(t, KW.susc - .1, PS(15), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  question(t, KW.coment, '¿Qué es lo más raro que has calentado?', ['Comida normal', 'Algo raro', 'Mejor no digo 😅'], 1320);
}
