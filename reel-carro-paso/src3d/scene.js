// ================= ESTILO D · EL CARRO ARRANCANDO POR DENTRO =================
const DISC = 'Recreación simplificada · cada motor es distinto';
const KEYS = ['solenoide', 'piñón', 'volante', 'cigüeñal', 'marcha', 'bomba', 'inyectores', 'pistones', 'bujía', 'chispa', 'explosión', 'alternador', 'batería', 'correa', 'clic', 'combustible'];
const KW = { llave: T('llave'), giras: T('giras'), segundo: T('segundo', 2), uno: T('uno'), boton: T('botón'), bateria1: T('batería'), solenoide1: T('solenoide'), dos: T('dos'), empuja: T('empuja'), pinon1: T('piñón'), engancha: T('engancha'), volante: T('volante'), cigueñal: T('cigüeñal'), ruido: T('ruido'), marcha1: T('marcha'), fuerza: T('fuerza'), tres: T('tres'), bomba: T('bomba'), inyectores: T('inyectores'), aire: T('aire'), susc: T('suscríbete'), cuatro: T('cuatro'), pistones: T('pistones'), aprietan: T('aprietan'), bujia: T('bujía'), chispa: T('chispa'), pum: PS(22), explosion: T('explosión'), cilindros2: T('cilindros', 2), miles: T('miles'), cinco: T('cinco'), solo: T('solo'), sueltas: T('sueltas'), descansa: T('descansa'), seis: T('seis'), correa: T('correa'), alternador1: T('alternador'), electricidad: T('electricidad'), luces: T('luces'), cargar: T('cargar'), clic: T('clic'), descargada: T('descargada'), revisa: T('revisa'), coment: T('comentarios') };
room(0, 0, 26, 14, 12, '#c9d3de', '#e8edf3', 0x8a8f99);
// ---------- banco del motor ----------
const STAND = add(new THREE.Group()); for (const x of [-2, 2]) for (const z of [-1, 1]) { const l = box(.2, 1.6, .2, 0xd9822b); l.position.set(x, .8, z); STAND.add(l); }
const BLOCK = add(M(new THREE.BoxGeometry(4.6, 3.4, 2.2), lp(0x9aa6b4, { transparent: true, opacity: 1, roughness: .5, metalness: .3, depthWrite: false })));
BLOCK.position.set(0, 3.3, 0);
const HEAD = add(box(4.6, .5, 2.2, 0x7d8896)); HEAD.position.set(0, 5.25, 0);
const CX4 = [-1.5, -.5, .5, 1.5];
const CYLS = CX4.map(x => { const c = M(new THREE.CylinderGeometry(.42, .42, 2.2, 20, 1, true), lp(0xdfe6ee, { transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); c.position.set(x, 3.9, 0); add(c); return c; });
const PISTONS = CX4.map(x => { const p = new THREE.Group(); const h = cyl(.38, .38, .5, lp(0xc9ced6, { metalness: .6, roughness: .3 }), 20); const rod = box(.12, 1.2, .12, 0x8a8f99); rod.position.y = -.8; p.add(h, rod); p.position.x = x; add(p); return p; });
const CRANK = add(cyl(.14, .14, 6, lp(0x6e737c, { metalness: .6 }), 12)); CRANK.rotation.z = Math.PI / 2; CRANK.position.set(0, 2.1, 0);
const PLUGS = CX4.map(x => { const p = new THREE.Group(); const b = cyl(.1, .1, .5, 0xffffff, 10); const t2 = cyl(.06, .06, .3, 0x9aa0aa, 8); t2.position.y = .35; p.add(b, t2); p.position.set(x, 5.6, .3); add(p); return p; });
const INJ = CX4.map(x => { const i = cyl(.07, .05, .6, 0x2b5fd0, 8); i.position.set(x, 5.3, -.55); i.rotation.x = -.5; add(i); return i; });
const RAIL = add(cyl(.08, .08, 3.6, 0x2b5fd0, 8)); RAIL.rotation.z = Math.PI / 2; RAIL.position.set(0, 5.6, -.7);
// volante (rueda dentada) y motor de arranque
const FLY = add(new THREE.Group()); { const d = cyl(1.3, 1.3, .2, lp(0x5e6573, { metalness: .6, roughness: .35 }), 40); d.rotation.z = Math.PI / 2; FLY.add(d); for (let i = 0; i < 30; i++) { const th = box(.22, .16, .16, 0x5e6573); const a = i / 30 * Math.PI * 2; th.position.set(0, Math.cos(a) * 1.36, Math.sin(a) * 1.36); th.rotation.x = -a; FLY.add(th); } const mk = box(.25, .5, .1, 0xffd23a); mk.position.set(.12, .8, 0); FLY.add(mk); } FLY.position.set(-2.8, 2.1, 0);
const STARTER = add(new THREE.Group()); { const m = cyl(.42, .42, 1.5, lp(0x3a3f4b, { metalness: .4 }), 18); m.rotation.z = Math.PI / 2; STARTER.add(m); } STARTER.position.set(-4, .75, .7);
const SOL = add(cyl(.22, .22, .9, lp(0xc9ced6, { metalness: .5, emissive: 0xffd23a, emissiveIntensity: 0 }), 14)); SOL.rotation.z = Math.PI / 2; SOL.position.set(-4, 1.35, .7);
const PINION = add(new THREE.Group()); { const g0 = cyl(.26, .26, .25, 0xd9822b, 12); g0.rotation.z = Math.PI / 2; PINION.add(g0); for (let i = 0; i < 8; i++) { const th = box(.25, .1, .1, 0xd9822b); const a = i / 8 * Math.PI * 2; th.position.set(0, Math.cos(a) * .3, Math.sin(a) * .3); th.rotation.x = -a; PINION.add(th); } }
// batería, llave, cables
const BAT = add(new THREE.Group()); { const b = box(1.6, 1.3, 1.1, lp(0x22252c)); b.position.y = .65; const lb = texPlane(1.3, .45, 260, 90, (x, w, h) => { x.fillStyle = '#ffd23a'; x.font = '900 52px I'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BATERÍA', w / 2, h / 2); }); lb.position.set(0, .7, .56); const t1 = cyl(.12, .12, .2, 0xe0303c, 10); t1.position.set(-.45, 1.4, 0); const t2 = cyl(.12, .12, .2, 0x2a2d36, 10); t2.position.set(.45, 1.4, 0); BAT.add(b, lb, t1, t2); BAT.userData.b = b; } BAT.position.set(-5.7, 0, .9);
const DASH = add(box(2, 1.6, .5, 0x2a2d36)); DASH.position.set(-5.7, 4.4, .2);
const KEY = add(new THREE.Group()); { const hd = box(.5, .5, .1, 0x1d2029); hd.position.y = .4; const sh = box(.12, .6, .06, 0xc9ced6); const ring = M(new THREE.TorusGeometry(.12, .03, 6, 12), lp(0xc9ced6)); ring.position.y = .75; KEY.add(hd, sh, ring); } KEY.position.set(-5.7, 4.4, .5); KEY.rotation.x = Math.PI / 2;
const WIRE1 = [V(-5.25, 1.5, .9), V(-4.8, 1.7, .8), V(-4.4, 1.6, .7)], WIRE2 = [V(-6.15, 1.5, .9), V(-5.7, 3.6, .4)];
function tubeP(pts, col, r = .05) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), L = d.length(); const c = cyl(r, r, L, col, 6); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); add(c); } }
tubeP(WIRE1, 0xe0303c, .06); tubeP(WIRE2, 0xe0303c, .05);
// combustible
const TANK = add(rbox(2.2, 1.4, 1.6, .2, lp(0x3a3f4b))); TANK.position.set(5.6, .9, -1);
const PUMP = add(cyl(.25, .25, .6, lp(0x2b5fd0, { emissive: 0x2b5fd0, emissiveIntensity: 0 }), 12)); PUMP.position.set(5.6, 1.9, -1);
const FUELP = [V(5.6, 2.2, -1), V(5.6, 5.6, -.9), V(1.8, 5.6, -.7), V(-1.8, 5.6, -.7)]; tubeP(FUELP.slice(0, 3), 0xffb020, .05);
// alternador y correa
const ALT = add(new THREE.Group()); { const b = cyl(.6, .6, 1, lp(0xc9ced6, { metalness: .5, roughness: .35 }), 20); b.rotation.z = Math.PI / 2; ALT.add(b); for (let i = 0; i < 8; i++) { const f = box(1.02, .06, .14, 0x9aa0aa); const a = i / 8 * Math.PI * 2; f.position.set(0, Math.cos(a) * .6, Math.sin(a) * .6); f.rotation.x = -a; ALT.add(f); } } ALT.position.set(3.4, 4.6, 1.2);
const PUL1 = add(cyl(.5, .5, .2, 0x2a2d36, 20)); PUL1.rotation.z = Math.PI / 2; PUL1.position.set(3, 2.1, 0);
const PUL2 = add(cyl(.32, .32, .2, 0x2a2d36, 16)); PUL2.rotation.z = Math.PI / 2; PUL2.position.set(2.8, 4.6, 1.2);
tubeP([V(2.95, 2.6, 0), V(2.95, 4.92, 1.2)], 0x1d2029, .05); tubeP([V(2.95, 1.6, 0), V(2.95, 4.28, 1.2)], 0x1d2029, .05);
const LAMP = add(sph(.45, lp(0xfff2b0, { emissive: 0xffd23a, emissiveIntensity: 0 }), 16)); LAMP.position.set(6, 4.6, 1);
const ELW = [V(3.4, 4.6, 1.7), V(5.6, 4.6, 1)], ELB = [V(3.4, 4.2, 1.7), V(3.4, 1.8, 2), V(-6.15, 1.8, 1.4), V(-6.15, 1.45, 1)];
// partículas
const AMP = parts(20, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .08), FUEL = parts(24, new THREE.MeshBasicMaterial({ color: 0xffb020 }), .07), SPRAY = parts(40, new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: .8 }), .045), SPK = parts(28, new THREE.MeshBasicMaterial({ color: 0xbfe6ff }), .05), FIRE = parts(40, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .09), ELEC = parts(26, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .07);
const ARR = arrow3d(0xff3b30, .9); add(ARR); ARR.rotation.z = Math.PI;
// ---------- tomas ----------
SHOTS = [
  [0, PS(2), [-4.6, 5.4, 8.5], [-5.2, 5.1, 7.2], [-5.2, 3.6, 0], [-5.6, 3.8, 0]],
  [PS(2), PS(4), [0, 7.5, 18], [-1, 7, 16.5], [-1, 3.2, 0], [-1, 3.2, 0]],
  [PS(4), PS(7), [-4.6, 3.8, 10], [-4.3, 3.6, 9], [-4.9, 2.3, .5], [-4.7, 2.3, .5]],
  [PS(7), PS(11), [-1.6, 3.4, 5.6], [-1.8, 3, 4.6], [-3.2, 1.6, .3], [-3.2, 1.6, .3]],
  [PS(11), PS(14), [-4.6, 5, 9], [-3.4, 5.4, 9], [-2.4, 2.5, 0], [-2.4, 2.5, 0]],
  [PS(14), PS(18), [4, 7.5, 8.5], [2.5, 7.2, 7.5], [2, 4.4, -.5], [1, 4.6, -.5]],
  [PS(18), PS(19), [-1, 8, 19], [1, 8, 19], [-.5, 3.2, 0], [-.5, 3.2, 0]],
  [PS(19), PS(24), [-.6, 4.8, 5.6], [-.4, 4.6, 4.8], [-.5, 4, 0], [-.5, 4, 0]],
  [PS(24), PS(27), [2.2, 6, 8], [-1.6, 6, 8], [0, 3.8, 0], [0, 3.8, 0]],
  [PS(27), PS(30), [-1.6, 3.6, 6], [-1.4, 3.3, 5.2], [-3.2, 1.6, .3], [-3.2, 1.6, .3]],
  [PS(30), PS(34), [6, 6.2, 7.5], [5.4, 5.8, 6.6], [3.6, 4, .6], [3.8, 4, .6]],
  [PS(34), PS(37), [-4.8, 3.2, 7.5], [-5, 3, 6.6], [-5.5, 1.9, .5], [-5.5, 1.9, .5]],
  [PS(37), END, [0, 7.5, 18], [1, 8, 19.5], [-.5, 3.4, 0], [-.5, 3.4, 0]]
];
SHAKE = [[KW.pum - .05, KW.pum + .5, .07], [KW.ruido, PS(14), .015]];
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
let crankA = 0, lastT = 0;
function animWorld(t) {
  sunAt(-1, 0, 0, 18);
  BLOCK.material.opacity = t > PS(3) ? .28 : 1;
  // llave: gira al inicio y en "al girar la llave"
  const keyTurn = (inn(t, KW.giras - .3, PS(2)) || inn(t, KW.uno, PS(7)) || inn(t, KW.clic - .3, PS(35))) ? 1 : 0; KEY.rotation.z = -keyTurn * eout(P(t, [KW.giras - .3, KW.uno, KW.clic - .3].filter(a => a <= t).pop() || 0, .3)) * 1.2;
  // velocidad del cigüeñal: motor de arranque (lento) → motor solo (rápido)
  const cranking = inn(t, KW.engancha, PS(19)) || inn(t, KW.giras, PS(2)); const running = t > KW.pum - .1 || inn(t, .9, PS(2)); const spd = running ? 9 : cranking ? 3 : 0; crankA += spd * Math.max(0, Math.min(.1, t - lastT)); if (t < lastT) crankA = spd * t; lastT = t; const A = crankA;
  CRANK.rotation.x = A; FLY.rotation.x = A; PUL1.rotation.x = A; PUL2.rotation.x = A * 1.6; ALT.rotation.x = A * 1.6;
  PISTONS.forEach((p, i) => { const ph = A + [0, Math.PI, Math.PI, 0][i]; p.position.y = 3.6 + Math.cos(ph) * .5; });
  // piñón: sale y engancha el volante; se suelta en "se desengancha"
  const out = inn(t, KW.empuja - .2, KW.sueltas + .8) ? eout(P(t, KW.empuja - .2, .5)) * (1 - eout(P(t, KW.sueltas + .3, .5))) : 0; PINION.position.set(lerp(-3.4, -2.8, out), lerp(.95, 1.05, out), .7 - out * .05); PINION.rotation.x = -A * 5;
  SOL.material.emissiveIntensity = inn(t, KW.solenoide1 - .2, PS(9)) || inn(t, KW.clic - .2, KW.clic + .6) ? .5 + .3 * Math.sin(t * 20) : 0;
  // corriente batería → solenoide
  AMP.visible = inn(t, KW.bateria1 - .3, PS(14)) || inn(t, KW.clic - .2, KW.clic + .5); for (let i = 0; i < 20; i++) { const p = along(WIRE1, (t * .8 + i / 20) % 1); setP(AMP, i, p.x, p.y + .05, p.z, AMP.visible, 1); } AMP.instanceMatrix.needsUpdate = true;
  // combustible: bomba → riel; rocío de los inyectores
  const fuelOn = t > KW.bomba - .3 && t < PS(37); PUMP.material.emissiveIntensity = inn(t, KW.bomba - .3, PS(18)) ? .5 : 0; FUEL.visible = fuelOn && t < PS(30); for (let i = 0; i < 24; i++) { const p = along(FUELP, (t * .5 + i / 24) % 1); setP(FUEL, i, p.x, p.y, p.z, FUEL.visible, 1); } FUEL.instanceMatrix.needsUpdate = true;
  SPRAY.visible = inn(t, KW.inyectores - .2, PS(19)) || inn(t, PS(19), PS(27)); for (let i = 0; i < 40; i++) { const c = i % 4, ph = (t * 1.5 + i / 40) % 1; setP(SPRAY, i, CX4[c] + Math.sin(i * 3) * ph * .25, 5 - ph * .9, -.4 + ph * .3 + Math.cos(i * 2) * ph * .15, SPRAY.visible, 1); } SPRAY.instanceMatrix.needsUpdate = true;
  // chispa y explosión en cada cilindro (cuando el pistón está arriba)
  const fireOn = t > KW.bujia - .3 && t < PS(30) || t > PS(37); SPK.visible = fireOn; FIRE.visible = t > KW.explosion - 1.2 && t < PS(27);
  for (let i = 0; i < 28; i++) { const c = i % 4, top = Math.cos(A + [0, Math.PI, Math.PI, 0][c]) > .85 || (t > KW.chispa - .2 && t < KW.chispa + .6 && c === 1); const a = i * 2.3; setP(SPK, i, CX4[c] + Math.cos(a) * .18, 4.95 + Math.sin(a) * .12, Math.sin(a * 2) * .15, fireOn && top, 1); } SPK.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 40; i++) { const c = i % 4, ph = Math.cos(A + [0, Math.PI, Math.PI, 0][c]), boom = ph > .3 ? 0 : 1 - (ph + 1) / 1.3; const a = i * 2.4; setP(FIRE, i, CX4[c] + Math.cos(a) * .25 * boom, 4.5 + Math.sin(a) * .2, Math.sin(a * 1.7) * .25 * boom, FIRE.visible && ph < .5 && ph > -.6, .6 + boom); } FIRE.instanceMatrix.needsUpdate = true;
  ARR.visible = inn(t, KW.explosion - .2, PS(24)); ARR.position.set(-.5, 4.6 - ((t * 1.5) % 1) * .6, .9);
  // alternador: electricidad a la lámpara y a la batería
  const elOn = t > KW.electricidad - .4 && t < PS(34) || t > PS(37); ELEC.visible = elOn; for (let i = 0; i < 26; i++) { const pth = i < 10 ? ELW : ELB, ph = (t * .5 + i / (i < 10 ? 10 : 16)) % 1; const p = along(pth, ph); setP(ELEC, i, p.x, p.y, p.z, elOn && (i < 10 || t > KW.cargar - .5), 1); } ELEC.instanceMatrix.needsUpdate = true;
  LAMP.material.emissiveIntensity = t > KW.luces - .3 && (t < PS(34) || t > PS(37)) ? 1 : 0;
  BAT.userData.b.material.emissive = new THREE.Color(t > KW.descargada - .2 && t < PS(37) ? 0xff2020 : 0x3ddc84); BAT.userData.b.material.emissiveIntensity = inn(t, KW.cargar - .3, PS(34)) ? .3 : inn(t, KW.descargada - .2, PS(37)) ? .3 + .2 * Math.sin(t * 8) : 0;
}
function overlay2d(t) {
  chip(t, KW.segundo - .4, PS(2), '1', 'segundo', 540, 520);
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(7), 1); step(KW.dos, PS(14), 2); step(KW.tres, PS(18), 3); step(KW.cuatro, PS(27), 4); step(KW.cinco, PS(30), 5); step(KW.seis, PS(34), 6);
  label(t, KW.bateria1 - .2, PS(6) + 1.2, ['BATERÍA'], 540, 1080, 96); label(t, KW.solenoide1 - .2, PS(8), ['SOLENOIDE'], 540, 1080, 96);
  label(t, KW.pinon1 - .2, PS(9), ['PIÑÓN'], 540, 1080, 100); label(t, KW.volante - .2, PS(10), ['VOLANTE', 'DEL MOTOR'], 540, 1100); label(t, KW.cigueñal - .2, PS(11), ['CIGÜEÑAL'], 540, 1080, 96);
  label(t, KW.marcha1 - .4, PS(14), ['MOTOR DE', 'ARRANQUE'], 540, 1100, 80);
  label(t, KW.bomba - .2, PS(17), ['BOMBA DE', 'GASOLINA'], 540, 1100); label(t, KW.inyectores - .2, PS(18), ['INYECTORES'], 540, 1080, 92);
  label(t, KW.susc - .1, PS(19), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.pistones - .2, PS(21), ['PISTONES'], 540, 1080, 96); label(t, KW.bujia - .2, PS(22), ['BUJÍA'], 540, 1080, 100);
  label(t, KW.pum - .05, PS(23), ['¡PUM!'], 540, 1080, 130); label(t, KW.explosion - .2, PS(24), ['EXPLOSIÓN'], 540, 1080, 96);
  chip(t, KW.miles - .3, PS(27), 'MILES', 'por minuto', 540, 640);
  label(t, KW.solo - .4, PS(29), ['GIRA', 'SOLO'], 540, 1100, 96); label(t, KW.descansa - .5, PS(30), ['LA MARCHA', 'DESCANSA'], 540, 1100);
  label(t, KW.correa - .3, PS(32), ['CORREA'], 540, 1080, 96); label(t, KW.alternador1 - .2, PS(33), ['ALTERNADOR'], 540, 1080, 92);
  label(t, KW.cargar - .3, PS(34), ['CARGA LA', 'BATERÍA'], 540, 1100);
  label(t, KW.clic - .2, PS(36), ['CLIC =', 'BATERÍA'], 540, 1100); label(t, KW.revisa - .4, PS(37), ['REVISA EL', 'ALTERNADOR'], 540, 1100, 80);
  question(t, KW.coment, '¿Tu carro es de llave o de botón?', ['Llave', 'Botón'], 1320);
}
