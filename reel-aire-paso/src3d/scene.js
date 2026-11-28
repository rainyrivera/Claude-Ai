// ================= ESTILO D · EL AIRE ACONDICIONADO POR DENTRO =================
const DISC = (t) => t > PS(39) - .3 ? 'Mantenimiento con gas y electricidad: que lo haga un técnico' : 'Recreación ilustrativa';
const KEYS = ['refrigerante', 'evaporador', 'ventilador', 'compresor', 'condensador', 'válvula', 'termostato', 'calor', 'frío', 'humedad', 'filtros', 'caliente', 'fresco', 'corazón', 'dieciocho'];
const KW = { grados: T('grados'), fresco: T('fresco'), frio: T('frío'), calor1: T('calor'), afuera1: T('afuera'), gas: T('gas'), refrig1: T('refrigerante'), vueltas: T('vueltas'), gasta: T('gasta'), uno: T('uno'), evaporador: T('evaporador'), frio2: T('frío', 2), ventilador1: T('ventilador'), chupa: T('chupa'), traga: T('traga'), rejilla: T('rejilla'), humedad: T('humedad'), manguerita: T('manguerita'), susc: T('suscríbete'), dos: T('dos'), compresor1: T('compresor'), corazon: T('corazón'), aprieta: T('aprieta'), tres: T('tres'), condensador: T('condensador'), parrilla: T('parrilla'), sopla: T('sopla'), calle: T('calle'), cuatro: T('cuatro'), valvula: T('válvula'), presion: T('presión'), enfria: T('enfría'), robar: T('robar'), termostato: T('termostato'), pusiste: T('pusiste'), apaga: T('apaga'), bajo: T('bajo'), gasta2: T('gasta', 2), filtros: T('filtros'), respire: T('respire'), coment: T('comentarios') };
// ---------- casa en corte: cuarto (izquierda) y patio (derecha) ----------
const RM = add(new THREE.Group()); { const fl = box(11, .2, 8, 0xc9a77c); fl.position.set(-5.5, -.1, 0); const bw = M(new THREE.PlaneGeometry(11, 8), new THREE.MeshStandardMaterial({ map: (() => { const t2 = tileTex('#f3e9d2', '#f3e9d2', 1); return t2; })(), roughness: .9 })); bw.position.set(-5.5, 4, -4); const sw = box(.4, 8, 5.2, 0xe9dcc0); sw.position.set(0, 4, -1.4); const cut = box(.42, 8.02, .05, 0xb5543a); cut.position.set(0, 4, 1.22); const lw = M(new THREE.PlaneGeometry(8, 8), lp(0xf3e9d2)); lw.rotation.y = Math.PI / 2; lw.position.set(-11, 4, 0); RM.add(fl, bw, sw, cut, lw); const ow = box(6, 8, .3, 0xe9dcc0); ow.position.set(3, 4, -4.2); RM.add(ow); }
const BED = add(new THREE.Group()); { const b = box(4.2, .9, 2.8, 0x6b8fd6); b.position.y = .7; const p = rbox(1.2, .35, 1.8, .15, lp(0xffffff)); p.position.set(-1.4, 1.3, 0); const hb = box(.2, 2, 2.8, 0x8a5a36); hb.position.set(-2.1, 1.2, 0); BED.add(b, p, hb); } BED.position.set(-4.7, 0, -1.4);
const REMOTE = add(texPlane(.7, 1.4, 70, 140, () => {})); REMOTE.position.set(-3, 1.55, .2); REMOTE.rotation.x = -1.2;
function drawRemote(v) { const r = REMOTE.userData.tex, x = r.x; x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, 70, 140, 14); x.fill(); x.fillStyle = '#10141c'; rrp(x, 0, 8, 10, 54, 40, 6); x.fill(); x.fillStyle = '#6cc4ff'; x.font = '800 28px I'; x.textAlign = 'center'; x.fillText(v + '°', 35, 40); x.fillStyle = '#c9ccd3'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(20 + (i % 2) * 30, 70 + Math.floor(i / 2) * 22, 8, 0, 6.29); x.fill(); } r.tx.needsUpdate = true; }
drawRemote(18);
// unidad interior (corte: frente transparente)
const IN = add(new THREE.Group()); IN.position.set(-2, 6, -3.55); { const sh = M(new THREE.BoxGeometry(3.6, 1.1, .9), lp(0xfafafa, { transparent: true, opacity: 1, roughness: .35 })); IN.add(sh); IN.userData.sh = sh; const coil = new THREE.Group(); for (let i = 0; i < 16; i++) { const f = box(.04, .8, .5, lp(0x6cc4ff, { metalness: .4, roughness: .3 })); f.position.set(-1.5 + i * .2, .05, -.1); coil.add(f); } IN.add(coil); IN.userData.coil = coil; const fan = new THREE.Group(); for (let i = 0; i < 8; i++) { const b = box(3, .04, .14, 0x9aa0aa); const h = new THREE.Group(); h.rotation.x = i * .785; b.position.y = .2; h.add(b); fan.add(h); } fan.position.set(0, -.25, .2); IN.add(fan); IN.userData.fan = fan; const lv = box(3.3, .06, .3, 0xe0e0e0); lv.position.set(0, -.55, .35); lv.rotation.x = .5; IN.add(lv); const filt = box(3.2, .05, .7, lp(0xd8d0b8)); filt.position.set(0, .56, 0); IN.add(filt); IN.userData.filt = filt; }
const HOSE = add(cyl(.06, .06, 6.4, 0xdddddd, 6)); HOSE.position.set(.35, 3.2, -3.3);
// unidad exterior (corte)
const OUTU = add(new THREE.Group()); OUTU.position.set(2.5, 1.4, -2.7); { const sh = M(new THREE.BoxGeometry(3.2, 2.4, 1.4), lp(0xeeeeee, { transparent: true, opacity: 1, roughness: .4 })); OUTU.add(sh); OUTU.userData.sh = sh; const grille = new THREE.Group(); for (let i = 0; i < 12; i++) { const r = box(.05, 2.1, .05, lp(0xc8742a, { metalness: .5, roughness: .4, emissive: 0xff3a00, emissiveIntensity: 0 })); r.position.set(-1.45 + i * .26, 0, -.62); grille.add(r); } OUTU.add(grille); OUTU.userData.grille = grille; const comp = new THREE.Group(); const cb = cyl(.42, .42, 1.2, lp(0x1d2029, { roughness: .5, emissive: 0xff2200, emissiveIntensity: 0 }), 18); cb.position.y = -.5; const ct = sph(.42, lp(0x1d2029), 16); ct.position.y = .1; ct.scale.y = .5; comp.add(cb, ct); comp.position.set(-1, -.1, .1); OUTU.add(comp); OUTU.userData.comp = comp; OUTU.userData.cb = cb; const fan = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = box(.35, .85, .04, 0x2b5fd0); b.position.y = .45; const h = new THREE.Group(); h.rotation.z = i * 2.09; h.add(b); fan.add(h); } const hub = cyl(.15, .15, .2, 0x333333, 12); hub.rotation.x = Math.PI / 2; fan.add(hub); fan.position.set(.6, 0, .45); OUTU.add(fan); OUTU.userData.fan = fan; const ring = M(new THREE.TorusGeometry(.98, .05, 6, 28), lp(0x9aa0aa)); ring.position.set(.6, 0, .66); OUTU.add(ring); }
const VALVE = add(new THREE.Group()); { const b = cyl(.18, .18, .5, lp(0xc9a24a, { metalness: .7, roughness: .3 }), 12); b.rotation.z = Math.PI / 2; const n = cyl(.06, .06, .3, lp(0xc9a24a, { metalness: .7 }), 8); n.position.y = .25; VALVE.add(b, n); } VALVE.position.set(.6, 3.4, -3.75); VALVE.scale.setScalar(1.8); VALVE.children.forEach(c => { c.material.emissive = new THREE.Color(0xc9a24a); c.material.emissiveIntensity = .35; });
// tubos y circuito del refrigerante
const HOTP = [V(-.3, 6.1, -3.5), V(.75, 6.1, -3.5), V(.75, 1.9, -3.4), V(1.5, 1.6, -2.6), V(1.5, 2.4, -3.3), V(3.9, 2.4, -3.3), V(3.9, .5, -3.5), V(.9, .5, -3.75), V(.9, 3.4, -3.75)];
const COLDP = [V(.35, 3.4, -3.75), V(.45, 3.4, -3.85), V(.45, 5.9, -3.85), V(-3.8, 5.9, -3.85), V(-3.8, 6.05, -3.4), V(-.4, 6.05, -3.4)];
function tube(pts, col) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), L = d.length(); const c = cyl(.07, .07, L, lp(col, { metalness: .5, roughness: .4 }), 8); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); add(c); } }
tube(HOTP.slice(0, 3), 0xc8742a); tube(COLDP.slice(1, 4), 0xc8742a);
const HOT = parts(40, new THREE.MeshBasicMaterial({ color: 0xff4d3d }), .1), COLD = parts(34, new THREE.MeshBasicMaterial({ color: 0x4ab8ff }), .1);
const WARM = parts(26, new THREE.MeshBasicMaterial({ color: 0xffa24a, transparent: true, opacity: .75 }), .09), COOL = parts(26, new THREE.MeshBasicMaterial({ color: 0xbfe9ff, transparent: true, opacity: .8 }), .09), OUTAIR = parts(26, new THREE.MeshBasicMaterial({ color: 0xff7a3d, transparent: true, opacity: .75 }), .09);
const DRIP = parts(8, new THREE.MeshBasicMaterial({ color: 0x4aa8ff }), .07), DUST = parts(24, new THREE.MeshBasicMaterial({ color: 0x8a7a5a }), .05), ICE = parts(14, new THREE.MeshBasicMaterial({ color: 0xe8f8ff }), .07);
const HEATAR = [0, 1, 2].map(() => { const a = arrow3d(0xff5a1f, 1); a.rotation.z = -Math.PI / 2; add(a); return a; });
// ---------- tomas ----------
SHOTS = [
  [0, PS(1), [-3, 6, 11], [-2.6, 5.6, 9.5], [-2.6, 3.6, -1.5], [-2.4, 3.8, -1.6]],
  [PS(1), PS(5), [0, 7.5, 20], [.4, 7.2, 19], [.2, 3.8, -2], [.3, 3.8, -2]],
  [PS(5), PS(10), [.4, 7.5, 19.5], [0, 7, 18.5], [.2, 3.8, -2.5], [.2, 3.8, -2.5]],
  [PS(10), PS(18), [-2, 6.6, 4.4], [-1.7, 6.2, 3.6], [-2, 5.6, -3.5], [-1.9, 5.6, -3.5]],
  [PS(18), PS(19), [-1, 8, 21], [1.4, 8, 21], [.2, 3.8, -2], [.2, 3.8, -2]],
  [PS(19), PS(24), [.9, 3, 3.6], [1.2, 2.7, 3], [1.6, 1.2, -2.7], [1.6, 1.2, -2.7]],
  [PS(24), PS(30), [3.4, 3.4, 5.6], [2.9, 3, 4.8], [2.6, 1.6, -2.7], [2.6, 1.6, -2.7]],
  [PS(30), PS(34), [.9, 4.4, 2.4], [.8, 4.1, 1.8], [.6, 3, -3.7], [.6, 3, -3.7]],
  [PS(34), PS(39), [-3.2, 4.2, 4.2], [-3, 3.8, 3.6], [-2.8, 2.4, -.6], [-2.6, 3.4, -1.6]],
  [PS(39), PS(40), [-2, 6.8, 4.2], [-1.7, 6.4, 3.5], [-2, 5.9, -3.5], [-1.9, 5.9, -3.5]],
  [PS(40), END, [0, 7.5, 19.5], [.4, 8, 21], [.2, 3.9, -2], [.2, 3.9, -2]]
];
SHAKE = [[KW.aprieta - .1, KW.aprieta + .5, .04]];
function along(pts, ph) { let L = 0; const seg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); seg.push(l); L += l; } let d = ph * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) return pts[i].clone().lerp(pts[i + 1], d / seg[i]); d -= seg[i]; } return pts[pts.length - 1].clone(); }
function roomTemp(t) { return t < KW.fresco ? 30 : Math.round(lerp(30, 18, clamp(P(t, KW.fresco, PS(3) - KW.fresco)))); }
function animWorld(t) {
  sunAt(-1, 0, -2, 18);
  // el compresor trabaja menos cuando llega a la temperatura (termostato)
  const slow = inn(t, KW.apaga - .5, PS(37)) ? .25 : inn(t, KW.bajo, PS(39)) ? 1.4 : 1;
  const run = t * slow;
  // transparencias para ver por dentro
  IN.userData.sh.material.opacity = t > PS(9) && t < PS(18) || t > PS(39) - .3 ? .22 : 1;
  OUTU.userData.sh.material.opacity = t > PS(19) - .3 && t < PS(34) ? .22 : 1;
  IN.userData.fan.rotation.x = t * 14; OUTU.userData.fan.rotation.z = t * 16 * (slow < 1 ? .2 : 1);
  const sq = inn(t, KW.aprieta - .2, PS(24)) ? 1 + .08 * Math.sin(t * 18) : 1; OUTU.userData.comp.scale.set(sq, 2 - sq, sq);
  const hotC = clamp(P(t, KW.dos, 2)); OUTU.userData.cb.material.emissiveIntensity = inn(t, PS(19), PS(30)) ? .25 * hotC + (t > KW.aprieta ? .25 : 0) : 0;
  OUTU.userData.grille.children.forEach(r => r.material.emissiveIntensity = inn(t, KW.condensador - .3, PS(30)) ? .35 : 0);
  IN.userData.coil.children.forEach(f => { f.material.emissive = new THREE.Color(0x4ab8ff); f.material.emissiveIntensity = inn(t, KW.evaporador - .3, PS(16)) ? .35 : 0; });
  // refrigerante: caliente (rojo) y frío (azul)
  const refOn = t > KW.gas - .3; HOT.visible = refOn; COLD.visible = refOn;
  for (let i = 0; i < 40; i++) { const p = along(HOTP, (run * .09 + i / 40) % 1); setP(HOT, i, p.x, p.y, p.z, refOn, 1); } HOT.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 34; i++) { const p = along(COLDP, (run * .1 + i / 34) % 1); setP(COLD, i, p.x, p.y, p.z, refOn, 1); } COLD.instanceMatrix.needsUpdate = true;
  // aire del cuarto: entra caliente arriba, sale frío abajo
  const airOn = (t < PS(5) && t > KW.grados) || inn(t, KW.chupa - .3, PS(18)) || t > PS(34);
  WARM.visible = airOn; COOL.visible = airOn; for (let i = 0; i < 26; i++) { const ph = (t * .5 + i / 26) % 1; setP(WARM, i, -2 + ((i * .37) % 1 - .5) * 3, lerp(3.2, 6.6, ph), lerp(-1, -3.4, ph), airOn, 1); const ph2 = (t * .55 + i / 26) % 1; setP(COOL, i, -2 + ((i * .53) % 1 - .5) * 3, lerp(5.4, 2.2, ph2), lerp(-3, .5, ph2), airOn, 1); } WARM.instanceMatrix.needsUpdate = true; COOL.instanceMatrix.needsUpdate = true;
  // aire caliente sale afuera por el ventilador grande
  const oa = t > KW.sopla - .4 && t < PS(34) || inn(t, KW.calor1 - .3, PS(5)); OUTAIR.visible = oa; for (let i = 0; i < 26; i++) { const ph = (t * .6 + i / 26) % 1; setP(OUTAIR, i, 3.1 + ((i * .41) % 1 - .5) * 1.6, 1.4 + ((i * .73) % 1 - .5) * 1.6, lerp(-1.9, 2.5, ph), oa, 1 - ph * .4); } OUTAIR.instanceMatrix.needsUpdate = true;
  HEATAR.forEach((a, i) => { a.visible = inn(t, KW.calor1 - .3, PS(3)); a.position.set(-3 + ((t * 1.5 + i / 3) % 1) * 6, 4 + i * .8, -1); });
  // agua de la humedad
  DRIP.visible = inn(t, KW.humedad - .3, PS(18)); for (let i = 0; i < 8; i++) { const ph = (t * .8 + i / 8) % 1; setP(DRIP, i, .5, lerp(.2, 0, 0) + .1, -3.4, false, 1); setP(DRIP, i, .35, lerp(.4, .05, ph), -3.3, DRIP.visible, 1); } DRIP.instanceMatrix.needsUpdate = true;
  // válvula: hielo al perder presión
  ICE.visible = inn(t, KW.presion - .3, PS(34)); for (let i = 0; i < 14; i++) { const ph = (t * .9 + i / 14) % 1; setP(ICE, i, .4 - ph * .3, 3.4 + ph * 1.2 + Math.sin(i * 2) * .15, -3.75 + Math.cos(i * 2) * .15, ICE.visible, 1 - ph * .5); } ICE.instanceMatrix.needsUpdate = true;
  // filtros: salen y sueltan polvo
  const fo = eout(P(t, KW.filtros - .3, .6)); IN.userData.filt.position.z = t > KW.filtros - .3 ? fo * 1.4 : 0; IN.userData.filt.position.y = .56 + (t > KW.filtros - .3 ? fo * .4 : 0);
  DUST.visible = inn(t, KW.filtros, PS(40)); for (let i = 0; i < 24; i++) { const ph = (t * .5 + i / 24) % 1; setP(DUST, i, -2 + ((i * .37) % 1 - .5) * 2.8, 6.9 - ph * 2.5, -2 + ((i * .61) % 1) * .6, DUST.visible, 1); } DUST.instanceMatrix.needsUpdate = true;
  drawRemote(18);
}
function overlay2d(t) {
  chip(t, KW.grados - .3, PS(3), roomTemp(t) + '°', 'en el cuarto', 540, 520);
  label(t, KW.frio - .4, PS(2), ['NO FABRICA', 'FRÍO'], 540, 1100);
  label(t, KW.calor1 - .2, PS(3), ['SACA EL', 'CALOR'], 540, 1100);
  label(t, KW.refrig1 - .2, PS(9), ['REFRIGERANTE'], 540, 1080, 88);
  chip(t, KW.gasta - .3, PS(10), 'CIRCUITO CERRADO', '', 540, 520, 48);
  chip(t, KW.uno - .3, PS(12), 'PASO 1', '', 540, 520); label(t, KW.evaporador - .2, PS(13), ['EVAPORADOR'], 540, 1080, 90);
  label(t, KW.ventilador1 - .2, PS(14), ['VENTILADOR'], 540, 1080, 90);
  label(t, KW.traga - .3, PS(16), ['SE TRAGA', 'EL CALOR'], 540, 1100);
  label(t, KW.humedad - .2, PS(18), ['HUMEDAD', '→ AGUA'], 540, 1100);
  label(t, KW.susc - .1, PS(19), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  chip(t, KW.dos - .3, PS(24), 'PASO 2', '', 540, 520); label(t, KW.compresor1 - .2, PS(22), ['COMPRESOR'], 540, 1080, 92);
  label(t, KW.corazon - .3, PS(22), ['EL CORAZÓN', 'DEL AIRE'], 540, 1100); label(t, KW.aprieta - .2, PS(24), ['APRIETA', 'EL GAS'], 540, 1100);
  chip(t, KW.tres - .3, PS(30), 'PASO 3', '', 540, 520); label(t, KW.condensador - .2, PS(28), ['CONDENSADOR'], 540, 1080, 88);
  label(t, KW.calle - .4, PS(30), ['CALOR', 'A LA CALLE'], 540, 1100);
  chip(t, KW.cuatro - .3, PS(34), 'PASO 4', '', 540, 520); label(t, KW.valvula - .2, PS(32), ['VÁLVULA DE', 'EXPANSIÓN'], 540, 1100, 80);
  label(t, KW.enfria - .4, PS(34), ['SE ENFRÍA', 'DE GOLPE'], 540, 1100);
  chip(t, PS(34) - .2, PS(39), '18°', 'lo que pusiste', 540, 520); label(t, KW.termostato - .2, PS(36), ['TERMOSTATO'], 540, 1080, 92);
  label(t, KW.bajo - .4, PS(39), ['MÁS BAJO ≠', 'MÁS RÁPIDO'], 540, 1100, 80);
  label(t, KW.filtros - .3, PS(40), ['LIMPIA', 'LOS FILTROS'], 540, 1100);
  question(t, KW.coment, '¿A cuántos grados pones el aire?', ['16–18°', '19–22°', '23° o más'], 1320);
}
