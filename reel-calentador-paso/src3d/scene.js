// ================= ESTILO D · CALENTADOR DE AGUA AL MÁXIMO =================
const DISC = 'Recreación ilustrativa · reparaciones: solo un técnico';
const KEYS = ['calentador', 'resistencia', 'termostato', 'temperatura', 'calor', 'aislante', 'tanque', 'factura', 'sarro', 'técnico', 'tubos', 'máximo', 'electricidad', 'agua'];
const KW = { maximo: T('máximo'), prendido: T('prendido'), factura: T('factura'), uno: T('uno'), tanque: T('tanque'), aislante: T('aislante'), reves: T('revés'), dos: T('dos'), resistencia: T('resistencia'), barra: T('barra'), electricidad: T('electricidad'), plancha: T('plancha'), tres: T('tres'), termostato: T('termostato'), temperatura: T('temperatura'), fria: T('fría'), prende: T('prende'), apaga: T('apaga'), susc: T('suscríbete'), cuatro: T('cuatro'), nadie: T('nadie'), enfriando: T('enfriando'), paredes: T('paredes'), tubos: T('tubos'), baja: T('baja'), prender: T('prender'), dia2: T('día', 2), dias: T('días'), cinco: T('cinco'), ducha: T('ducha'), arriba: T('arriba'), abajo: T('abajo', 2), nueva: T('nueva'), seguidos: T('seguidos'), tibia: T('tibia'), seis: T('seis'), alta: T('alta'), rapido: T('rápido'), veces: T('veces'), quema: T('quema'), maximo2: T('máximo', 2), cincuenta: T('cincuenta'), bacterias: T('bacterias'), aislalo: T('aíslalo'), tubos3: T('tubos', 2), cortas: T('cortas'), gasta: T('gasta'), anos: T('años'), sarro: T('sarro'), tecnico: T('técnico'), juntas: T('juntas'), coment: T('comentarios') };
room(0, 0, 20, 12, 13, '#d6ecef', '#ffffff', 0xb9c2cc);
// ---------- el tanque en corte ----------
const TX = -2, TZ = -2.6, TR = 1.7, TH = 6.4, TB = .6;
const TANK = add(new THREE.Group()); TANK.position.set(TX, 0, TZ);
const OUTER = M(new THREE.CylinderGeometry(TR, TR, TH, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0xf2f3f6, { side: THREE.DoubleSide }), true); OUTER.position.y = TB + TH / 2; TANK.add(OUTER);
const FOAM = M(new THREE.CylinderGeometry(TR - .08, TR - .08, TH - .1, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0xffd23a, { side: THREE.DoubleSide, roughness: 1 }), false); FOAM.position.y = TB + TH / 2; FOAM.scale.set(.97, 1, .97); TANK.add(FOAM);
const CAPS = [TB, TB + TH].map(y => { const c = cyl(TR, TR, .2, lp(0xe4e6ea), 32); c.position.y = y; TANK.add(c); return c; });
const LEGS = [0, 1, 2].map(i => { const l = cyl(.08, .08, TB, 0x9aa0aa, 6); const a = i * 2.1; l.position.set(Math.cos(a) * 1.2, TB / 2, Math.sin(a) * 1.2); TANK.add(l); return l; });
// agua por capas (fría abajo, caliente arriba)
const NL = 12, LAY = []; for (let i = 0; i < NL; i++) { const m = M(new THREE.CylinderGeometry(TR - .45, TR - .45, TH / NL - .02, 28), lp(0x5ab8ff, { transparent: true, opacity: .6, depthWrite: false }), false); m.position.y = TB + .1 + (i + .5) * (TH - .2) / NL; TANK.add(m); LAY.push(m); }
const ELEM = new THREE.Group(); { const b = cyl(.09, .09, 2.2, lp(0x8a8f99, { emissive: 0xff2200, emissiveIntensity: 0, metalness: .6 }), 10); b.rotation.z = Math.PI / 2; const b2 = b.clone(); b2.material = b.material; b2.position.y = .25; const u = M(new THREE.TorusGeometry(.125, .09, 6, 12, Math.PI), b.material); u.position.set(-1.1, .125, 0); u.rotation.z = Math.PI / 2; ELEM.add(b, b2, u); ELEM.userData.m = b.material; } ELEM.position.set(.35, TB + 1, 0); TANK.add(ELEM);
const THERMO = new THREE.Group(); { const b = rbox(.9, 1.3, .3, .06, lp(0x2a2d36)); const d = cyl(.3, .3, .12, lp(0xf4f4f4), 20); d.rotation.x = Math.PI / 2; d.position.z = .18; const n = box(.06, .26, .05, 0xff2d3d); n.position.set(0, .1, .25); THERMO.add(b, d, n); THERMO.userData.n = n; THERMO.userData.led = sph(.09, lp(0x333333, { emissive: 0xff2d3d, emissiveIntensity: 0 })); THERMO.userData.led.position.set(.3, .48, .17); THERMO.add(THERMO.userData.led); } THERMO.position.set(TR + .25, TB + 1.6, .6); THERMO.rotation.y = .45; TANK.add(THERMO);
const SARRO = new THREE.Group(); for (let i = 0; i < 30; i++) { const s = M(new THREE.IcosahedronGeometry(.1 + (i % 3) * .05, 0), lp(0xefe9dc, { flatShading: true })); const a = i * 2.4, r = (i % 7) / 7 * 1.1; s.position.set(Math.cos(a) * r, TB + .2 + (i % 2) * .05, Math.sin(a) * r); SARRO.add(s); } TANK.add(SARRO);
// tubos: caliente sale arriba, fría entra abajo; ducha a la derecha
function pipe(pts, col, r = .13) { const g0 = new THREE.Group(); for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1], d = q.clone().sub(p), L = d.length(); const c = cyl(r, r, L, lp(col, { metalness: .5, roughness: .4 }), 10); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); g0.add(c); } add(g0); return g0; }
const HOTP = [V(TX + .6, TB + TH, TZ), V(TX + .6, TB + TH + 1.2, TZ), V(5, TB + TH + 1.2, TZ), V(5, 6.2, TZ), V(5, 6.2, TZ + 1.4)];
const COLDP = [V(9, 1.2, TZ - 1), V(TX + 2.6, 1.2, TZ - 1), V(TX + .4, 1.2, TZ - 1), V(TX + .4, TB + .6, TZ)];
pipe(HOTP, 0xd06a3a); pipe(COLDP, 0x3a7bd5);
const SLEEVE = pipe(HOTP.slice(0, 4), 0x2a2d36, .22);
const SHOWER = add(new THREE.Group()); { const h = cyl(.5, .25, .3, lp(0xc9ced6, { metalness: .6 }), 16); h.rotation.x = Math.PI / 2 - .4; SHOWER.add(h); } SHOWER.position.set(5, 6.1, TZ + 1.6);
const BLANKET = M(new THREE.CylinderGeometry(TR + .12, TR + .12, TH - .3, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0xb8c4d4, { side: THREE.DoubleSide, roughness: 1 }), false); BLANKET.position.set(TX, TB + TH / 2, TZ); add(BLANKET);
const CLOCK = add(new THREE.Group()); { const f = texPlane(1.6, 1.6, 160, 160, (x) => { x.fillStyle = '#fff'; x.beginPath(); x.arc(80, 80, 76, 0, 6.29); x.fill(); x.strokeStyle = '#2a2d36'; x.lineWidth = 8; x.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.fillStyle = '#2a2d36'; x.fillRect(80 + Math.cos(a) * 60 - 4, 80 + Math.sin(a) * 60 - 4, 8, 8); } }, false); CLOCK.add(f); const hd = box(.06, .6, .04, 0xff2d3d); hd.position.set(0, .25, .03); const pv = new THREE.Group(); pv.add(hd); pv.position.z = .02; CLOCK.add(pv); CLOCK.userData.h = pv; } CLOCK.position.set(3.5, 7.2, -5.9);
// partículas
const NH = 40, LOSS = parts(NH, new THREE.MeshBasicMaterial({ color: 0xff7a2a }), .1), HOT = parts(30, new THREE.MeshBasicMaterial({ color: 0xff3a1a }), .1), COLD = parts(30, new THREE.MeshBasicMaterial({ color: 0x2f7bff }), .1), DROPS = parts(40, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .07), ZAP = parts(20, new THREE.MeshBasicMaterial({ color: 0xffe14a }), .06);
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
const cA = new THREE.Color(0x3a8bff), cB = new THREE.Color(0xff3a1a), cT = new THREE.Color();
// ---------- tomas ----------
const tk = [TX, 3.6, TZ];
SHOTS = [
  [0, PS(2), [3, 7, 13], [2, 6.5, 11.5], [0, 4, TZ], [0, 4, TZ]],
  [PS(2), PS(8), [3.5, 5.6, 9], [2.6, 5.2, 8], tk, tk],
  [PS(8), PS(12), [2.2, 3, 7.4], [1.5, 2.6, 6.6], [TX + .2, 1.7, TZ], [TX + .2, 1.6, TZ]],
  [PS(12), PS(19), [2.6, 3.6, 4.4], [2, 3.2, 3.8], [TX + 1.6, 2.4, TZ], [TX + 1.4, 2.2, TZ]],
  [PS(19), PS(21), [-3, 7, 15], [3, 7, 15], [0, 4, TZ], [0, 4, TZ]],
  [PS(21), PS(31), [4.5, 6, 9.5], [3.4, 5.6, 8.4], [TX + .5, 4.2, TZ], [TX + .5, 4.2, TZ]],
  [PS(31), PS(37), [8, 6, 12], [7, 5.6, 11], [2, 3.6, TZ], [2, 3.6, TZ]],
  [PS(37), PS(43), [3, 6.6, 8.6], [2.4, 6, 7.6], tk, tk],
  [PS(43), PS(59), [3.6, 6, 10.5], [2.4, 6.4, 11.5], [0, 3.8, TZ], [0, 3.8, TZ]],
  [PS(59), END, [2, 8, 16], [3, 9, 18], [0, 4, TZ], [0, 4, TZ]]
];
SHAKE = [[KW.quema - .1, KW.quema + .4, .03]];
function animWorld(t) {
  sunAt(0, 0, -2, 16);
  // temperatura del agua (0 = fría, 1 = al máximo) y estado de la resistencia
  const setp = t > KW.maximo2 - .2 ? .72 : 1;
  let temp, on;
  if (t < PS(12)) { temp = .6 + .4 * clamp(P(t, KW.resistencia, 6)); on = inn(t, KW.resistencia - .3, PS(12)) || t < PS(2); }
  else if (t < PS(21)) { const cyc = inn(t, KW.prende - .2, KW.apaga - .2); temp = cyc ? .75 + .2 * P(t, KW.prende, 4) : t < KW.prende ? .75 : .95; on = cyc; }
  else if (t < PS(31)) { const ph = ((t - PS(21)) % 5) / 5; on = ph > .7; temp = on ? .82 + (ph - .7) / .3 * .13 : .95 - ph / .7 * .13; }
  else if (t < PS(37)) { on = t > KW.nueva - .4; temp = .95 - .5 * clamp(P(t, KW.arriba, 4)) + (t > KW.tibia ? -.1 : 0); }
  else if (t < PS(43)) { const ph = ((t - PS(37)) % 2.4) / 2.4; on = ph > .4; temp = 1; }
  else { const ph = ((t - PS(43)) % 6) / 6; on = ph > .82; temp = .72 * setp + .1; }
  // capas: abajo más frío
  LAY.forEach((m, i) => { const k = clamp(temp - (1 - i / NL) * (t > PS(31) && t < PS(37) ? .9 : .35)); cT.copy(cA).lerp(cB, k); m.material.color.copy(cT); });
  ELEM.userData.m.emissiveIntensity = on ? 1.2 + .3 * Math.sin(t * 10) : 0; THERMO.userData.led.material.emissiveIntensity = on ? 1.5 : 0;
  THERMO.userData.n.parent.rotation.z = 0; THERMO.children[2].rotation.z = -(setp === 1 ? 2.2 : 1.1);
  // electricidad entrando a la resistencia
  ZAP.visible = inn(t, KW.electricidad - .3, PS(12)) || inn(t, KW.prende - .3, KW.apaga); for (let i = 0; i < 20; i++) { const ph = (t * 1.5 + i / 20) % 1; const p = TANK.localToWorld(V(TR + .25, TB + 1.6, .6).lerp(V(.35 + 1.1, TB + 1.1, 0), ph)); setP(ZAP, i, p.x, p.y + Math.sin(i * 7 + t * 20) * .05, p.z, ZAP.visible, 1); } ZAP.instanceMatrix.needsUpdate = true;
  // calor que se escapa por paredes y tubos (más si está al máximo, menos si está aislado)
  const insul = clamp(P(t, KW.aislalo - .3, 1)) * (t > PS(52) ? 1 : 0); BLANKET.visible = insul > 0; BLANKET.scale.y = insul; SLEEVE.visible = t > KW.tubos3 - .3 && t < PS(52) + 30; SLEEVE.scale.setScalar(1);
  const lossOn = inn(t, KW.enfriando - .3, PS(31)) || inn(t, KW.alta - .3, PS(43)) || inn(t, KW.maximo - .2, PS(2)); const rate = t > PS(37) && t < PS(43) ? 1 : .7;
  for (let i = 0; i < NH; i++) { const ph = (t * .35 * rate + i / NH) % 1; let p; if (i % 4 === 3) { p = along(HOTP.slice(0, 3), (i * .137) % 1).add(V(0, ph * 1.2, .2)); } else { const a = Math.PI * .6 + (i * .61) % (Math.PI * 1.3); p = V(TX + Math.sin(a) * (TR + ph * 1.4), TB + .6 + (i * .37) % (TH - 1) + ph * .6, TZ + Math.cos(a) * (TR + ph * 1.4)); } setP(LOSS, i, p.x, p.y, p.z, lossOn && !(insul > .5 && i % 3), 1 - ph * .6); }
  LOSS.instanceMatrix.needsUpdate = true;
  // ducha: caliente sale arriba, fría entra abajo
  const shower = inn(t, KW.ducha - .3, PS(37)) || inn(t, KW.cortas - .3, KW.anos - .3);
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; const h = along(HOTP, ph); setP(HOT, i, h.x, h.y, h.z, shower, 1); const c = along(COLDP, ph); setP(COLD, i, c.x, c.y, c.z, shower, 1); } HOT.instanceMatrix.needsUpdate = true; COLD.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 40; i++) { const ph = (t * 1.4 + i / 40) % 1; setP(DROPS, i, 5 + Math.sin(i * 2.3) * .4 * (1 + ph), 6 - ph * 5.5, TZ + 1.9 + Math.cos(i * 1.7) * .4 * (1 + ph), shower, 1); } DROPS.instanceMatrix.needsUpdate = true;
  // reloj "todo el día"
  CLOCK.visible = inn(t, KW.dia2 - .5, PS(31)); CLOCK.userData.h.rotation.z = -t * 4;
  SARRO.visible = t > KW.sarro - .3 && t < PS(59);
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(8), 1); step(KW.dos, PS(12), 2); step(KW.tres, PS(19), 3); step(KW.cuatro, PS(31), 4); step(KW.cinco, PS(37), 5); step(KW.seis, PS(43), 6);
  chip(t, KW.maximo - .2, PS(2), 'AL MÁXIMO', 'todo el día', 540, 700);
  label(t, KW.factura - .3, PS(2), ['TU FACTURA', 'DE LUZ'], 540, 1100, 88);
  label(t, KW.aislante - .3, PS(8), ['AISLANTE'], 540, 1080, 104);
  label(t, KW.resistencia - .2, KW.plancha - .3, ['RESISTENCIA'], 540, 1080, 92); label(t, KW.plancha - .3, PS(12), ['COMO LA DE', 'UNA PLANCHA'], 540, 1100, 84);
  label(t, KW.termostato - .2, KW.prende - .3, ['TERMOSTATO'], 540, 1080, 92); label(t, KW.prende - .3, KW.apaga - .3, ['PRENDE'], 540, 1080, 108); label(t, KW.apaga - .3, PS(19), ['APAGA'], 540, 1080, 108);
  label(t, KW.susc - .1, PS(21), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.enfriando - .3, KW.prender - .3, ['SE ENFRÍA', 'SOLITA'], 540, 1100); label(t, KW.prender - .3, PS(28), ['SE VUELVE', 'A PRENDER'], 540, 1100);
  label(t, KW.dia2 - .3, PS(31), ['TODO EL DÍA,', 'TODOS LOS DÍAS'], 540, 1100, 80);
  label(t, KW.abajo - .3, PS(35), ['ENTRA FRÍA', 'POR ABAJO'], 540, 1100, 84); label(t, KW.tibia - .3, PS(37), ['AL ÚLTIMO:', 'TIBIA'], 540, 1100, 88);
  label(t, KW.rapido - .3, KW.quema - .5, ['MÁS CALOR', 'SE ESCAPA'], 540, 1100, 84); label(t, KW.quema - .4, PS(43), ['PAGAS DE MÁS'], 540, 1080, 92);
  chip(t, KW.cincuenta - .3, PS(48), '55–60 °C', 'muchas guías', 540, 700);
  const tips = [[KW.maximo2, 'NO LO PONGAS AL MÁXIMO'], [KW.aislalo, 'AÍSLALO (Y LOS TUBOS)'], [KW.cortas, 'DUCHAS MÁS CORTAS'], [KW.sarro, 'VIEJO: PUEDE TENER SARRO']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(59), 540, 1210 + i * 84, s, [C.green, C.blue, C.amber, C.red][i], i === 3 ? 'warn' : 'check', 30));
  label(t, KW.tecnico - .5, PS(61), ['TÉCNICO'], 540, 1080, 104); label(t, KW.juntas - .5, PS(61), ['AGUA + ELECTRICIDAD'], 540, 1240, 60);
  question(t, KW.coment, '¿Te bañas con agua caliente o fría?', ['Caliente', 'Fría'], 1320);
}
