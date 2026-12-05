// ================= RAI TÉCNICO · EL VENTILADOR QUE NO ENFRÍA =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · si afuera hace más calor, cierra la ventana';
const KEYS = ['ventilador', 'calor', 'aire', 'ventana', 'afuera', 'cruzada', 'metro', 'cortinas', 'fresco', 'paredes', 'techo', 'sol', 'mediodía', 'tarde'];
const KW = { cara: T('cara'), cree: T('cree'), uno: T('uno'), mueve: T('mueve'), sudor: T('sudor'), caliente1: T('caliente'), motor: T('motor'), prendido: T('prendido'), dos: T('dos'), techo: T('techo'), piedra: T('piedra'), sube: T('sube'), atrapado: T('atrapado'), tres: T('tres'), volteas: T('volteas'), afuera: T('afuera'), calle: T('calle'), nuevo: T('nuevo'), susc: T('suscríbete'), cuatro: T('cuatro'), contrario: T('contrario'), cruzada: T('cruzada'), atraviesa: T('atraviesa'), dos2: T('dos', 2), cinco: T('cinco'), marco: T('marco'), metro: T('metro'), seis: T('seis'), importante: T('importante'), mediodia: T('mediodía'), tarde2: T('tarde', 2), siete: T('siete'), cortinas2: T('cortinas', 2), bombillos: T('bombillos'), brisa: T('brisa'), felic: T('felicidades'), coment: T('comentarios') };
room(0, 0, 16, 12, 10, '#bfe0f2', '#ffffff', 0xd9b48a);
const CEIL = add(box(16, .25, 12, lp(0xf4f4f4, { transparent: true, opacity: .25, emissive: 0xff3a00, emissiveIntensity: 0 }), false)); CEIL.position.set(0, 10, 0);
// ---------- ventanas (A: pared izquierda, lado del sol; B: pared del fondo, lado contrario) ----------
function windowAt(x, y, z, ry) { const g0 = add(new THREE.Group()); const sky = M(new THREE.PlaneGeometry(2.8, 2.6), new THREE.MeshBasicMaterial({ color: 0x9fd8ff }), false); sky.position.z = .02; g0.add(sky); for (const [w, h, px, py] of [[3.2, .2, 0, 1.4], [3.2, .2, 0, -1.4], [.2, 3, -1.5, 0], [.2, 3, 1.5, 0], [.1, 2.6, 0, 0]]) { const f = box(w, h, .2, 0xffffff); f.position.set(px, py, .08); g0.add(f); } g0.position.set(x, y, z); g0.rotation.y = ry; g0.userData.sky = sky; return g0; }
const WA = windowAt(-7.9, 4.2, -1, Math.PI / 2), WB = windowAt(4, 4.2, -5.9, 0);
const CURT = [-1, 1].map(s => { const c = box(.12, 3.2, 1.6, lp(0xff9a5a)); c.position.set(-7.6, 4.3, -1 + s * .8); add(c); return c; });
const SUN = add(sph(1.4, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(-14, 11, 3);
// ---------- muebles ----------
const BED = add(new THREE.Group()); { const f = rbox(4.2, .9, 6, .15, lp(0x8a5a36)); f.position.y = .45; const m = rbox(4, .6, 5.8, .25, lp(0xffffff)); m.position.y = 1.2; const bl = rbox(4.1, .25, 3.4, .15, lp(0x6cc4ff)); bl.position.set(0, 1.55, .9); const pw = rbox(2.6, .5, 1.1, .25, lp(0xf2f2f2)); pw.position.set(0, 1.7, -2.2); const hb = rbox(4.2, 2.4, .3, .1, lp(0x8a5a36)); hb.position.set(0, 1.2, -3); BED.add(f, m, bl, pw, hb); } BED.position.set(3.6, 0, -1.8);
const LAMP = add(new THREE.Group()); { const c = cyl(.05, .05, 1, 0x2a2d36, 6); c.position.y = -.5; const b = sph(.45, lp(0xfff3b0, { emissive: 0xffd04a, emissiveIntensity: 1.2 })); b.position.y = -1.2; LAMP.add(c, b); LAMP.userData.b = b; } LAMP.position.set(0, 10, 0);
const TV = add(new THREE.Group()); { const s = rbox(2.6, 1.6, .15, .05, lp(0x1d2029)); const sc = box(2.4, 1.4, .02, lp(0x2a2d36, { emissive: 0x3a8bff, emissiveIntensity: .8 })); sc.position.z = .09; const st = box(2.4, 1.6, 1, lp(0x9a6b42)); st.position.set(0, -1.6, -.2); TV.add(s, sc, st); TV.userData.sc = sc; } TV.position.set(-3.5, 2.4, -5.2);
// ---------- ventilador(es) ----------
function makeFan() { const g0 = new THREE.Group(); const base = cyl(.8, .9, .15, lp(0x2a2d36), 24); base.position.y = .08; const pole = cyl(.08, .08, 3.2, lp(0xc9ced6, { metalness: .6 }), 10); pole.position.y = 1.7; g0.add(base, pole); const head = new THREE.Group(); head.position.y = 3.6; g0.add(head); const mot = M(new THREE.CapsuleGeometry(.35, .4, 6, 12), lp(0xf4f4f4)); mot.rotation.x = Math.PI / 2; mot.position.z = -.4; head.add(mot); const bl = new THREE.Group(); bl.position.z = .05; head.add(bl); for (let i = 0; i < 3; i++) { const b = M(new THREE.CircleGeometry(.6, 16, 0, .9), lp(0x3a8bff, { side: THREE.DoubleSide, transparent: true, opacity: .9 })); b.rotation.z = i * 2.09; bl.add(b); } const cage = M(new THREE.TorusGeometry(.85, .04, 8, 36), lp(0xc9ced6, { metalness: .6 })); cage.position.z = .1; head.add(cage); const cage2 = cage.clone(); cage2.position.z = -.15; head.add(cage2); for (let i = 0; i < 8; i++) { const r = box(.03, 1.7, .03, 0xc9ced6); r.rotation.z = i * Math.PI / 8; r.position.z = .12; head.add(r); } g0.userData = { bl, head }; return g0; }
const FAN = add(makeFan()), FAN2 = add(makeFan());
// ---------- Rai, el técnico ----------
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.9);
// ---------- partículas ----------
const NH = 60, HOT = parts(NH, new THREE.MeshBasicMaterial({ color: 0xff4a1a, transparent: true, opacity: .85 }), .16), NC = 60, COOL = parts(NC, new THREE.MeshBasicMaterial({ color: 0x2f9bff }), .14), WIND = parts(30, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8 }), .08), SWEAT = parts(12, new THREE.MeshBasicMaterial({ color: 0x5ab8ff }), .09), RAYS = parts(40, new THREE.MeshBasicMaterial({ color: 0xffd04a }), .1);
const FLOW = [V(4, 4.2, -5.6), V(2.5, 3.8, -3), V(-1, 3.6, -1), V(-5.5, 3.6, -1), V(-8, 4, -1), V(-12, 4.4, -1)];
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
// ---------- tomas ----------
SHOTS = [
  [0, KW.uno - .3, [5, 5.5, 15], [4, 5, 13], [2.6, 3.4, 0], [2.6, 3.6, 0]],
  [KW.uno - .3, KW.dos - .3, [6, 5, 11.5], [5, 4.8, 10.5], [2.6, 3.4, .8], [2.4, 3.4, .8]],
  [KW.dos - .3, KW.tres - .3, [6, 9, 20], [3, 8, 19], [-1, 5, -1], [-1, 5.5, -1]],
  [KW.tres - .3, KW.susc - .2, [2, 5.5, 13], [0, 5, 12], [-5, 3.5, -1], [-5.5, 3.5, -1]],
  [KW.susc - .2, KW.cuatro - .3, [3, 7, 17], [5, 7, 17], [2, 3.8, 0], [2, 3.8, 0]],
  [KW.cuatro - .3, KW.cinco - .3, [7, 10, 18], [5, 11, 16], [-1, 3.5, -2], [-1, 3.5, -2]],
  [KW.cinco - .3, KW.seis - .3, [-1, 5, 10], [-2, 4.6, 8.6], [-6.5, 3.4, -1], [-6, 3.4, -1]],
  [KW.seis - .3, KW.siete - .3, [3, 6, 16], [1, 6, 15], [-4, 4, -1.5], [-4, 4, -1.5]],
  [KW.siete - .3, KW.felic - .3, [5, 6.5, 15], [3, 6, 13], [0, 4, -2], [0, 4, -2]],
  [KW.felic - .3, END, [4, 5, 13], [5, 6, 16], [2.6, 3.6, .6], [2.6, 3.6, .6]]
];
function animWorld(t) {
  sunAt(0, 0, -1, 16);
  // ¿es mediodía (calor afuera) o tarde (fresco afuera)?
  const noon = inn(t, KW.mediodia - .3, KW.tarde2 - .2), evening = t > KW.tarde2 - .2;
  const skyCol = noon ? 0xfff0a0 : evening ? 0xff9a6a : 0x9fd8ff; WA.userData.sky.material.color.set(skyCol); WB.userData.sky.material.color.set(skyCol);
  SUN.position.set(evening ? -12 : -14, evening ? 4 : 11, 3); SUN.material.color.set(evening ? 0xff7a3a : 0xffd04a);
  // cortinas: abiertas, se cierran al mediodía, se abren en la tarde, y las gruesas al final
  const cl = noon ? eio(P(t, KW.mediodia, .8)) : (t > KW.cortinas2 - .3 && t < KW.brisa - 1 ? .6 : 0); CURT.forEach((c, i) => { c.scale.z = .25 + cl * .75; c.position.z = -1 + (i ? 1 : -1) * (1.2 - cl * .4); });
  // estado del ventilador: apuntando a Rai → en la ventana hacia afuera (pegado) → a un metro
  const outMode = t > KW.volteas - .2 && t < KW.brisa - .4; const glued = t < KW.metro - .2;
  if (!outMode) { FAN.position.set(1.4, 0, 1.4); FAN.rotation.y = Math.PI / 2 - .2; }
  else { const k = eio(P(t, KW.volteas - .2, 1)); const tx = glued ? -6.9 : -6.9 + 2 * eio(P(t, KW.metro - .2, .8)); FAN.position.set(1.4 + (tx - 1.4) * k, 0, 1.4 + (-1 - 1.4) * k); FAN.rotation.y = (Math.PI / 2 - .2) + (-Math.PI - .2 + .2) * k; }
  const fanOn = !(noon && t < KW.tarde2 - .5) || t < KW.mediodia; FAN.userData.bl.rotation.z = fanOn ? t * 25 : 0;
  FAN2.visible = t > KW.dos2 - .3 && t < KW.cinco - .3; FAN2.position.set(4, 0, -3.6); FAN2.rotation.y = 0; FAN2.userData.bl.rotation.z = t * 25;
  // Rai: siente la brisa al inicio, explica, celebra al final
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.uno ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const raiPos = t < KW.tres - .3 ? [4.4, 0, 2] : t < KW.felic - .3 ? [5.2, 0, 3.2] : [3.4, 0, 2.6]; RAI.position.set(...raiPos); RAI.rotation.y = t < KW.tres - .3 ? -.45 : t < KW.felic - .3 ? -.3 : -.1;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.uno ? { brazoD: .3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
  // sudor mientras hace calor
  const hot = t < KW.cruzada || noon; for (let i = 0; i < 12; i++) { const ph = (t * .8 + i / 12) % 1; const p = RAI.localToWorld(V((i % 2 ? .45 : -.45), 2.4 - ph * .8, .3)); setP(SWEAT, i, p.x, p.y, p.z, hot && t < KW.felic - .3, 1 - ph * .5); } SWEAT.instanceMatrix.needsUpdate = true;
  // calor: sol en paredes/techo, sube y se queda arriba; sale por la ventana cuando el ventilador lo empuja
  const heatLvl = t < KW.dos ? .6 : t < KW.tres ? 1 : t < KW.cruzada ? .8 - .5 * clamp(P(t, KW.calle, 4)) : noon ? .7 : evening ? .15 : .3;
  CEIL.material.emissiveIntensity = heatLvl * (inn(t, KW.techo - .3, KW.tres) ? .6 : .25);
  for (let i = 0; i < NH; i++) { const on = i < heatLvl * NH; const ph = (t * .12 + i / NH) % 1; const bx = -7 + (i * 1.37) % 14, bz = -5 + (i * .91) % 9; let x = bx, y = 2 + ph * 7.5, z = bz; if (inn(t, KW.piedra - .5, KW.sube)) { x = (i % 2 ? -7.6 : bx); z = (i % 2 ? bz : -5.6); y = 1 + (i * .37) % 7; } if (outMode && i % 3 === 0) { const q = along(FLOW.slice(2), ph); x = q.x; y = q.y + Math.sin(i) * .3; z = q.z + Math.cos(i) * .3; } setP(HOT, i, x, Math.min(y, 9.6), z, on, 1); }
  HOT.instanceMatrix.needsUpdate = true;
  // aire fresco que entra por la ventana B y sale por la A (ventilación cruzada)
  const coolOn = (t > KW.contrario - .3 && !noon) || t > KW.tarde2; const fast = !glued && outMode ? 1.4 : 1;
  for (let i = 0; i < NC; i++) { const ph = (t * .09 * fast + i / NC) % 1; const q = along(FLOW, ph); setP(COOL, i, q.x + Math.sin(i * 2.3) * .6 * (1 - Math.abs(ph - .5)), q.y + Math.cos(i * 1.7) * .6, q.z + Math.sin(i) * .5, coolOn && t < KW.felic + 2, 1); } COOL.instanceMatrix.needsUpdate = true;
  // brisa del ventilador hacia Rai (inicio y final)
  const breeze = t < KW.tres - .3 || t > KW.brisa - .4; for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; const p = FAN.localToWorld(V(Math.sin(i * 2.1) * .5, 3.6 + Math.cos(i * 1.3) * .5, .3 + ph * 4)); setP(WIND, i, p.x, p.y, p.z, breeze, 1 - ph); } WIND.instanceMatrix.needsUpdate = true;
  // rayos del sol entrando por la ventana A al mediodía
  for (let i = 0; i < 40; i++) { const ph = (t * .6 + i / 40) % 1; setP(RAYS, i, -11 + ph * 6, 6 - ph * 3 + (i % 5) * .3, -2 + (i % 4) * .6, (inn(t, KW.dos, KW.piedra + 1) || (noon && cl < .5)), 1); } RAYS.instanceMatrix.needsUpdate = true;
  // bombillo y TV que se apagan
  const off = t > KW.bombillos - .2; LAMP.userData.b.material.emissiveIntensity = off ? 0 : 1.2; TV.userData.sc.material.emissiveIntensity = off ? 0 : .8;
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, KW.dos - .3, 1); step(KW.dos, KW.tres - .3, 2); step(KW.tres, KW.susc - .3, 3); step(KW.cuatro, KW.cinco - .3, 4); step(KW.cinco, KW.seis - .3, 5); step(KW.seis, KW.siete - .3, 6); step(KW.siete, KW.felic - .3, 7);
  label(t, KW.cree - .3, KW.uno - .3, ['¿CUARTO', 'FRESCO?'], 540, 1100, 100);
  label(t, KW.mueve - .3, KW.sudor - .3, ['NO ENFRÍA:', 'SOLO MUEVE'], 540, 1100, 92); label(t, KW.motor - .3, KW.dos - .3, ['EL MOTOR', 'SUELTA CALOR'], 540, 1100, 84);
  label(t, KW.piedra - .4, KW.sube - .3, ['LAS PAREDES', 'GUARDAN CALOR'], 540, 1100, 84); label(t, KW.sube - .3, KW.atrapado - .3, ['EL CALOR', 'SUBE'], 540, 1100, 96); label(t, KW.atrapado - .3, KW.tres - .3, ['CALOR', 'ATRAPADO'], 540, 1100, 100);
  label(t, KW.afuera - .3, KW.nuevo - .3, ['HACIA', 'AFUERA'], 540, 1100, 104); label(t, KW.nuevo - .3, KW.susc - .3, ['ENTRA AIRE', 'NUEVO'], 540, 1100, 92);
  label(t, KW.susc - .1, KW.cuatro - .3, ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.cruzada - .5, KW.dos2 - .3, ['VENTILACIÓN', 'CRUZADA'], 540, 1100, 92);
  chip(t, KW.metro - .3, KW.seis - .3, '~1 METRO', 'de la ventana', 540, 700);
  label(t, KW.importante - .3, KW.mediodia - .3, ['LO MÁS', 'IMPORTANTE'], 540, 1100, 92);
  chip(t, KW.mediodia - .3, KW.tarde2 - .3, 'MEDIODÍA', 'afuera más caliente: cierra', 540, 700); chip(t, KW.tarde2 - .3, KW.siete - .3, 'TARDE / NOCHE', 'afuera más fresco: abre', 540, 700);
  const tips = [[KW.cortinas2, 'CORTINAS DONDE DA EL SOL'], [KW.bombillos, 'APAGA LO QUE NO USES'], [KW.brisa, 'YA FRESCO: VENTILADOR CERCA']];
  tips.forEach(([a, s], i) => pill(t, a - .3, KW.felic - .3, 540, 1210 + i * 84, s, [C.amber, C.blue, C.green][i], 'check', 30));
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Duermes con el ventilador en la cara?', ['Sí', 'No'], 1320);
}
