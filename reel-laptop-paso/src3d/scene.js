// ================= ESTILO D · LAPTOP SIEMPRE CONECTADA =================
const DISC = 'Recreación ilustrativa · la opción cambia según la marca';
const KEYS = ['batería', 'litio', 'cargador', 'chip', 'calor', 'cama', 'rejillas', 'ochenta', 'carga', 'laptop', 'sobrecarga', 'resorte', 'iones', 'mesa'];
const KW = { conectada: T('conectada'), sobrecarga: T('sobrecarga'), otra: T('otra'), uno: T('uno'), cargador: T('cargador'), enchufe: T('enchufe'), lugares: T('lugares'), computadora: T('computadora'), llenarla: T('llenarla'), dos: T('dos', 2), iones: T('iones'), litio: T('litio'), particulas: T('partículas'), guardadas: T('guardadas'), sin: T('sin'), regresan: T('regresan'), tres: T('tres'), cien: T('cien'), chip: T('chip'), corta: T('corta'), directo: T('directo'), susc: T('suscríbete'), cuatro: T('cuatro'), horas: T('horas'), resorte: T('resorte'), tension: T('tensión'), desgasta: T('desgasta'), cinco: T('cinco'), enemigo: T('enemigo'), calor: T('calor'), duro: T('duro'), cama: T('cama'), almohada: T('almohada'), piernas: T('piernas'), rejillas: T('rejillas'), caliente: T('caliente'), combinacion: T('combinación'), meses: T('meses'), menos: T('menos'), seis: T('seis'), ochenta: T('ochenta'), optimizada: T('optimizada'), conservacion: T('conservación'), umbral: T('umbral'), configuracion: T('configuración'), activala: T('actívala'), mesa: T('mesa'), respire: T('respire'), sol: T('sol'), carro: T('carro'), rato: T('rato'), coment: T('comentarios') };
room(0, 0, 18, 12, 12, '#e6e1f2', '#ffffff', 0xc9a77c);
// ---------- zona A: escritorio ----------
const DESK = add(new THREE.Group()); { const tp = box(7, .25, 3.4, lp(0x9a6b42)); tp.position.y = 3; DESK.add(tp); for (const [x, z] of [[-3.2, -1.4], [3.2, -1.4], [-3.2, 1.4], [3.2, 1.4]]) { const l = box(.2, 3, .2, 0x6b4a2a); l.position.set(x, 1.5, z); DESK.add(l); } } DESK.position.set(0, 0, -3);
function makeLaptop() { const L = new THREE.Group(); const base = M(new THREE.BoxGeometry(3.4, .22, 2.3), lp(0xc9ced6, { transparent: true, opacity: .45, depthWrite: false }), false); base.position.y = .11; L.add(base); const kb = box(3, .02, 1.2, 0x2a2d36); kb.position.set(0, .23, -.3); L.add(kb);
  const lid = new THREE.Group(); const lb = box(3.4, 2.2, .1, lp(0xb7bdc6)); lb.position.y = 1.1; lid.add(lb); const sc = canvasTex(400, 256); const sp = M(new THREE.PlaneGeometry(3.1, 1.95), new THREE.MeshBasicMaterial({ map: sc.tx, toneMapped: false }), false); sp.position.set(0, 1.1, .06); lid.add(sp); lid.position.set(0, .22, -1.1); lid.rotation.x = -.25; L.add(lid);
  const bat = rbox(2.6, .12, .9, .03, lp(0x3a7bd5)); bat.position.set(0, .1, .55); L.add(bat); const chipb = box(.3, .05, .3, lp(0x1d8a3a, { emissive: 0x2aff6a, emissiveIntensity: 0 })); chipb.position.set(1.45, .12, .55); L.add(chipb);
  const vents = []; for (let i = 0; i < 6; i++) { const v = box(.05, .1, .5, 0x1d2029); v.position.set(1.72, .12, -.6 + i * .12 - .3); L.add(v); vents.push(v); }
  L.userData = { sc, bat, chipb, lid }; return L; }
const LAP = makeLaptop(); add(LAP); LAP.position.set(0, 3.13, -3);
const BRICK = add(rbox(.9, .35, .55, .06, lp(0x1d2029))); BRICK.position.set(2.6, 3.3, -2.4);
const OUTL = add(texPlane(.6, .9, 60, 90, (x, w, h) => { x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, w, h, 8); x.fill(); x.fillStyle = '#333'; x.fillRect(18, 26, 6, 14); x.fillRect(36, 26, 6, 14); })); OUTL.position.set(5.5, 1.2, -5.95);
const CORDP = [V(1.72, 3.24, -2.6), V(2.2, 3.3, -2.4), V(3.05, 3.3, -2.4), V(4.2, 3.1, -3.5), V(5.5, 1.2, -5.6)];
{ for (let i = 0; i < CORDP.length - 1; i++) { const p = CORDP[i], q = CORDP[i + 1], d = q.clone().sub(p), L = d.length(); const c = cyl(.04, .04, L, 0x1d2029, 6); c.position.copy(p).add(q).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); add(c); } }
// ---------- zona B: la cama ----------
const BX = 30; room(BX, 0, 18, 12, 12, '#f2e1e1', '#ffffff', 0xc9a77c);
const BED = add(new THREE.Group()); { const f = rbox(7, 1.4, 5, .2, lp(0x8a5a36)); f.position.y = .7; const m = rbox(6.8, .9, 4.8, .35, lp(0xffffff)); m.position.y = 1.8; const bl = rbox(6.9, .3, 3.2, .2, lp(0x6cc4ff)); bl.position.set(0, 2.3, .8); const pw = rbox(2.2, .7, 1.4, .35, lp(0xf2f2f2)); pw.position.set(0, 2.55, -1.2); BED.add(f, m, bl, pw); BED.userData.pw = pw; } BED.position.set(BX, 0, -2.5);
const LAP2 = makeLaptop(); add(LAP2); LAP2.position.set(BX, 2.95, -3.7); LAP2.rotation.x = .12;
// ---------- zona C: la batería gigante por dentro ----------
const CX = -30; room(CX, 0, 18, 12, 12, '#dfe8f2', '#ffffff', 0xb9c2cc);
const CELL = add(new THREE.Group()); CELL.position.set(CX, 3.6, -2.5);
{ const sh = M(new THREE.BoxGeometry(7.2, 4.2, 2.4), lp(0xeef2f6, { transparent: true, opacity: .2, depthWrite: false }), false); CELL.add(sh); const ed = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(7.2, 4.2, 2.4)), new THREE.LineBasicMaterial({ color: 0x4a4f59 })); CELL.add(ed);
  const an = box(1.4, 3.8, 2.1, lp(0x3a3d45)); an.position.x = -2.6; const ca = box(1.4, 3.8, 2.1, lp(0x2f6bd5)); ca.position.x = 2.6; const sep = box(.08, 3.8, 2.1, lp(0xffffff, { transparent: true, opacity: .6 })); CELL.add(an, ca, sep);
  const tA = texPlane(1.2, .5, 120, 50, x => { x.font = '900 34px I'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('—', 60, 38); }); tA.position.set(-2.6, 2.4, 1.1); const tC = texPlane(1.2, .5, 120, 50, x => { x.font = '900 34px I'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('+', 60, 38); }); tC.position.set(2.6, 2.4, 1.1); CELL.add(tA, tC); }
const SPRING = add(new THREE.Group()); { const pts = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 16; pts.push(V(Math.cos(a) * .6, i / 120 * 3, Math.sin(a) * .6)); } const tube = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, .07, 6), lp(0x9aa0aa, { metalness: .7, roughness: .3 })); SPRING.add(tube); const top = cyl(.8, .8, .15, lp(0xff2d3d), 18); top.position.y = 3.05; SPRING.add(top); SPRING.userData.top = top; } SPRING.position.set(CX + 4.2, .1, 1.6);
const IONS = parts(60, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .14), ELEC = parts(40, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .07), HEAT = parts(40, new THREE.MeshBasicMaterial({ color: 0xff6a2a, transparent: true, opacity: .85 }), .12);
// pantallas
let pct = 50;
function drawScreen(L, t, mode) { const x = L.userData.sc.x; x.fillStyle = mode === 'cfg' ? '#f4f6fa' : '#123a8a'; x.fillRect(0, 0, 400, 256);
  if (mode === 'cfg') { x.font = '900 26px I'; x.fillStyle = '#111'; x.fillText('Batería', 24, 44); x.fillStyle = '#fff'; rrp(x, 0, 20, 70, 360, 80, 14); x.fill(); x.font = '800 20px I'; x.fillStyle = '#111'; x.fillText('Limitar carga al 80 %', 36, 118); const on = t > KW.activala - .2; x.fillStyle = on ? '#2ec46a' : '#c9ced6'; rrp(x, 0, 300, 96, 64, 32, 16); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(on ? 348 : 316, 112, 13, 0, 6.29); x.fill(); x.font = '700 16px I'; x.fillStyle = '#666'; x.fillText('(carga optimizada / conservación)', 30, 186); }
  else { x.fillStyle = '#fff'; rrp(x, 0, 110, 80, 160, 80, 10); x.fill(); x.fillRect(270, 105, 12, 30); const k = pct / 100; x.fillStyle = pct >= 100 ? '#ff9a1a' : '#2ec46a'; rrp(x, 0, 118, 88, 144 * k, 64, 6); x.fill(); x.font = '900 34px I'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(Math.round(pct) + ' %', 200, 210); x.textAlign = 'left'; }
  L.userData.sc.tx.needsUpdate = true; }
// ---------- tomas ----------
SHOTS = [
  [0, PS(3), [3, 6.5, 6], [2, 5.8, 4.6], [0, 3.6, -3], [0, 3.6, -3]],
  [PS(3), PS(9), [5, 5.2, 3], [4.2, 4.8, 2], [2.6, 3.2, -3.2], [1.6, 3.4, -3]],
  [PS(9), PS(15), [CX, 5, 19], [CX + .5, 4.6, 17], [CX, 3.4, -2.5], [CX, 3.4, -2.5]],
  [PS(15), PS(21), [2.4, 4.6, 3.2], [1.6, 4.4, 2.6], [.6, 3.4, -2.6], [.6, 3.6, -3]],
  [PS(21), PS(23), [-3, 7, 12], [3, 7, 12], [0, 3.6, -3], [0, 3.6, -3]],
  [PS(23), PS(28), [CX + 1.5, 5, 20], [CX + 2, 4.6, 18], [CX + 1, 3, -2], [CX + 1.2, 3, -2]],
  [PS(28), PS(40), [BX + 4, 6, 6], [BX + 3, 5.4, 4.5], [BX, 3, -3.6], [BX, 3, -3.6]],
  [PS(40), PS(50), [0, 5.4, 3.6], [0, 5, 2.8], [0, 4.2, -3.6], [0, 4.2, -3.6]],
  [PS(50), PS(57), [3, 6.5, 7], [2.2, 6, 6], [0, 3.4, -3], [0, 3.4, -3]],
  [PS(57), END, [0, 7, 13], [1, 8, 15], [0, 3.4, -3], [0, 3.4, -3]]
];
SHAKE = [];
function animWorld(t) {
  const z = t >= PS(28) && t < PS(40) ? BX : (inn(t, PS(9), PS(15)) || inn(t, PS(23), PS(28))) ? CX : 0; sunAt(z, 0, -2, 16);
  // porcentaje de la batería
  pct = t < PS(9) ? 60 + 40 * clamp(P(t, KW.llenarla - 2, 4)) : t < PS(15) ? 60 + 40 * clamp(P(t, KW.particulas, 3)) - (t > KW.sin ? 25 * clamp(P(t, KW.sin, 2)) : 0) : t < PS(21) ? Math.min(100, 85 + 15 * clamp(P(t, PS(15), 2))) : t < PS(40) ? 100 : t < PS(50) ? Math.min(100, 100 - 20 * clamp(P(t, KW.ochenta, 1.5))) : 80;
  const cfg = inn(t, KW.configuracion - .5, PS(50)); drawScreen(LAP, t, cfg ? 'cfg' : 'bat'); drawScreen(LAP2, t, 'bat');
  // corriente del cargador: a la compu y a la batería; el chip corta al 100
  const full = pct >= 99.5 && t > PS(15); LAP.userData.chipb.material.emissiveIntensity = inn(t, KW.chip - .3, PS(21)) ? 1.2 : 0;
  const elecOn = t < PS(21) || t > PS(40) && t < PS(57) - 2;
  for (let i = 0; i < 40; i++) { const ph = (t * .6 + i / 40) % 1; let p; const rev = [...CORDP].reverse(); let L2 = 0; const sg = []; for (let k = 0; k < rev.length - 1; k++) { const l = rev[k].distanceTo(rev[k + 1]); sg.push(l); L2 += l; } let d = ph * L2; p = rev[rev.length - 1].clone(); for (let k = 0; k < sg.length; k++) { if (d <= sg[k]) { p = rev[k].clone().lerp(rev[k + 1], d / sg[k]); break; } d -= sg[k]; }
    if (ph > .95) { const toBat = i % 2 && !full; p = toBat ? V(LAP.position.x + .5, 3.25, -2.45) : V(LAP.position.x, 3.5, -3.6); }
    setP(ELEC, i, p.x, p.y, p.z, elecOn && z === 0, 1); } ELEC.instanceMatrix.needsUpdate = true;
  LAP.userData.bat.material.emissive = new THREE.Color(0xff3a00); LAP.userData.bat.material.emissiveIntensity = 0;
  // iones dentro de la celda: cargar → van al lado negativo; usar → regresan
  const chargeK = t < PS(13) ? clamp(P(t, KW.particulas - .3, 3)) : t < PS(15) ? 1 - clamp(P(t, KW.regresan - .5, 1.5)) : 1;
  for (let i = 0; i < 60; i++) { const r1 = (i * .618) % 1, r2 = (i * .377) % 1; const xC = 2.6 + (r1 - .5) * 1.1, xA = -2.6 + (r1 - .5) * 1.1; const k = clamp(chargeK * 1.15 - (i % 7) * .02); const jit = Math.sin(t * 6 + i) * .05 * (t > PS(23) ? 2.5 : 1); const p = V(CX + xC + (xA - xC) * eio(k), 3.6 - 1.6 + r2 * 3.2 + jit, -1.32 + ((i * .21) % 1) * .2); setP(IONS, i, p.x, p.y, p.z, true, 1); } IONS.instanceMatrix.needsUpdate = true;
  // resorte apretado
  const sq = t > KW.resorte - .3 ? 1 - .55 * eio(P(t, KW.resorte - .3, .8)) : 1; SPRING.scale.set(1, sq, 1); SPRING.visible = t > KW.resorte - .3 && t < PS(28); SPRING.position.y = .1 + Math.sin(t * 30) * .01 * (sq < .6 ? 1 : 0);
  // calor en la cama: rejillas tapadas
  const hotOn = inn(t, KW.calor - .3, PS(40)); const blocked = t > KW.rejillas - .3;
  for (let i = 0; i < 40; i++) { const ph = (t * .4 + i / 40) % 1; const bx = LAP2.position.x + 1.8 + (blocked ? -ph * .4 : ph * 1.5), by = 3.05 + (blocked ? Math.sin(i + t * 4) * .15 : ph * 2), bz = LAP2.position.z - .9 + (i % 6) * .15; const inside = blocked && i % 2; setP(HEAT, i, inside ? LAP2.position.x - 1 + (i % 10) * .22 : bx, inside ? 3.05 + Math.sin(t * 3 + i) * .05 : by, inside ? LAP2.position.z - .3 + Math.cos(i) * .4 : bz, hotOn, 1 - ph * .4); } HEAT.instanceMatrix.needsUpdate = true;
  LAP2.userData.bat.material.emissive = new THREE.Color(0xff3a00); LAP2.userData.bat.material.emissiveIntensity = inn(t, KW.caliente - .3, PS(40)) ? .6 + .3 * Math.sin(t * 5) : 0;
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(9), 1); step(KW.dos, PS(15), 2); step(KW.tres, PS(21), 3); step(KW.cuatro, PS(28), 4); step(KW.cinco, PS(40), 5); step(KW.seis, PS(46), 6);
  label(t, KW.sobrecarga - .4, KW.otra - .3, ['NO SE', 'SOBRECARGA'], 540, 1100, 92); label(t, KW.otra - .3, PS(3), ['PERO LE PASA', 'OTRA COSA'], 540, 1100, 84);
  label(t, KW.cargador - .2, PS(7), ['CARGADOR'], 540, 1080, 100);
  const two = [[KW.computadora, 'A LA COMPUTADORA', C.blue], [KW.llenarla, 'A LA BATERÍA', C.green]]; two.forEach(([a, s, c], i) => pill(t, a - .3, PS(9), 540, 1210 + i * 84, s, c, 'dot', 32));
  label(t, KW.litio - .3, PS(11), ['IONES DE', 'LITIO'], 540, 1100, 96); label(t, KW.guardadas - .4, PS(13), ['SE QUEDAN', 'GUARDADAS'], 540, 1100); label(t, KW.regresan - .3, PS(15), ['REGRESAN'], 540, 1080, 100);
  label(t, KW.chip - .2, KW.directo - .3, ['CHIP DE', 'PROTECCIÓN'], 540, 1100, 88); label(t, KW.directo - .3, PS(21), ['NO HAY', '"SOBRECARGA"'], 540, 1100, 88);
  label(t, KW.susc - .1, PS(23), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.horas - .3, PS(26), ['HORAS', 'AL 100 %'], 540, 1100, 96); label(t, KW.resorte - .3, PS(27), ['RESORTE', 'APRETADO'], 540, 1100, 92); label(t, KW.desgasta - .4, PS(28), ['SE DESGASTA', 'MÁS RÁPIDO'], 540, 1100, 84);
  label(t, KW.calor - .2, PS(31), ['EL CALOR'], 540, 1080, 108);
  const bad = [[KW.cama, 'CAMA'], [KW.almohada, 'ALMOHADA'], [KW.piernas, 'PIERNAS']]; bad.forEach(([a, s], i) => pill(t, a - .3, PS(34), 540, 1210 + i * 84, s, C.red, 'warn', 32));
  label(t, KW.rejillas - .3, PS(36), ['REJILLAS', 'TAPADAS'], 540, 1100, 92); label(t, KW.combinacion - .5, PS(38), ['LLENA +', 'CALIENTE'], 540, 1100, 100);
  chip(t, KW.meses - .3, PS(40), 'MENOS HORAS', 'de batería con los meses', 540, 700);
  chip(t, KW.ochenta - .3, PS(46), 'LÍMITE: 80 %', 'según la marca', 540, 700);
  const names = [[KW.optimizada, 'CARGA OPTIMIZADA'], [KW.conservacion, 'MODO DE CONSERVACIÓN'], [KW.umbral, 'UMBRAL DE CARGA']]; names.forEach(([a, s], i) => pill(t, a - .3, PS(46), 540, 1210 + i * 84, s, C.blue, 'dot', 30));
  const tips = [[KW.activala, 'ACTIVA EL LÍMITE DE 80 %'], [KW.mesa, 'ÚSALA SOBRE UNA MESA'], [KW.sol, 'NI AL SOL NI EN EL CARRO'], [KW.rato, 'A VECES ÚSALA CON BATERÍA']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(57), 540, 1210 + i * 84, s, [C.green, C.blue, C.red, C.amber][i], i === 2 ? 'warn' : 'check', 30));
  question(t, KW.coment, '¿Tu laptop vive conectada?', ['Siempre', 'La desconecto'], 1320);
}
