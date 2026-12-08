// ================= RAI TÉCNICO · SISTEMA SOLAR COMPLETO (video largo 16:9, Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · la instalación la hace un electricista o técnico solar';
const KEYS = ['panel', 'inversor', 'baterías', 'batería', 'litio', 'plomo', 'breaker', 'fusible', 'cable', 'tierra', 'sombra', 'factura', 'kilovatios', 'paneles', 'anclas', 'suscríbete', 'comentarios'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { pues: Q('Pues no'), hoy: Q('Hoy vamos a armar'), s1: Q('Si pones un panel en'), pdc: Q('Pero esa electricidad'), einv: Q('Entonces pones un inversor'), cell: Q('y cómo sale'), dentro: Q('Mira por dentro'), empuja: Q('empuja los electrones'), sinsol: Q('Sin sol'),
  pcheap: Q('Pero compraste'), esize: Q('Entonces escoges'), fresh: Q('Y lo pones en un lugar'), pnight: Q('Pero llegan las siete'), ebat: Q('Entonces le pones baterías'), types: Q('Y aquí ojo'), litio: Q('Las de litio'), pprof: Q('Pero las baterías no'), eprof: Q('Entonces revisas'),
  porder: Q('Pero ahora conectas todo'), eorder: Q('Entonces conectas en orden'), breaker: Q('Y entre cada parte'), pcable: Q('Pero los cables que usaste'), ecable: Q('Entonces usas el cable'), pearth: Q('Pero todavía falta algo'), eearth: Q('Entonces conectas la estructura'),
  subs: Q('Y si hasta aquí'), casi: Q('Ahora viene la parte'), pshade: Q('Pero ahora a las tres'), eshade: Q('Entonces cuidas'), orient: Q('no mezclas paneles'), pflat: Q('Pero los pusiste'), etilt: Q('Entonces los inclinas'), pcount: Q('Pero todavía falta la pregunta'), ecount: Q('Entonces sacas tu factura'),
  ej: Q('Por ejemplo'), h150: Q('son ciento cincuenta horas'), d2: Q('Trescientos entre ciento'), p5: Q('Con paneles de cuatrocientos'), margen: Q('Y siempre le dejas'), area: Q('Y cada panel ocupa'), doble: Q('Y si gastas el doble'), d4: Q('seiscientos entre ciento'), p10: Q('son diez paneles'), simple: Q('Así de simple'),
  pbat: Q('Pero ahora quieres que'), ecrit: Q('Entonces decides'), prueba: Q('Haz la prueba'), pwind: Q('Pero viene un viento'), eanchor: Q('Entonces los anclas'), pdirt: Q('Pero pasan los meses'), eclean: Q('Entonces los limpias'), app: Q('Y si tu inversor tiene'),
  felic: Q('Felicidades'), recuerda: Q('Y recuerda'), coment: Q('Ahora dime en los'), cfin: Q('Y te digo más') };
// ---------- casa en corte (techo plano) ----------
const HW = 12, HD = 8, HH = 4.4;
const FLOOR = add(box(HW, .2, HD, lp(0xe8d2ac))); FLOOR.position.set(0, .1, 0);
const BACKT = tileTex('#f1e4c6', '#e6d6b2', 6); BACKT.repeat.set(3, 1.2); const BACK = add(M(new THREE.BoxGeometry(HW, HH, .3), new THREE.MeshStandardMaterial({ map: BACKT, roughness: .9 }))); BACK.position.set(0, HH / 2, -HD / 2);
const LW = add(box(.3, HH, HD, lp(0xe8d9b8))); LW.position.set(-HW / 2, HH / 2, 0);
const RW = add(box(.3, HH, HD, lp(0xe8d9b8))); RW.position.set(HW / 2, HH / 2, 0);
const ROOF = add(box(HW + .6, .4, HD + .6, lp(0xbdbab2))); ROOF.position.set(0, HH + .2, 0); const RT = HH + .4;
// sala: nevera, TV, abanico, bombillos, aire, estufa
const FRIDGE = add(rbox(1.1, 2.4, 1, .08, lp(0xf4f6fa))); FRIDGE.position.set(-4.8, 1.3, -3.2);
const TVS = canvasTex(256, 144); const TV = add(new THREE.Group()); { const b = rbox(2, 1.15, .1, .03, lp(0x16181f)); const s = M(new THREE.PlaneGeometry(1.85, 1.02), new THREE.MeshStandardMaterial({ map: TVS.tx, emissive: 0xffffff, emissiveMap: TVS.tx, emissiveIntensity: 1 }), false); s.position.z = .06; TV.add(b, s); } TV.position.set(-1.8, 2.3, -3.8);
const FAN = add(new THREE.Group()); { const st = cyl(.06, .06, 1.6, lp(0x9aa0aa), 8); st.position.y = .8; const bs = cyl(.4, .45, .1, lp(0x9aa0aa), 16); FAN.add(st, bs); const hd = new THREE.Group(); hd.position.y = 1.7; for (let i = 0; i < 3; i++) { const bl = box(.7, .2, .02, lp(0x6cc4ff)); bl.rotation.z = i * 2.09; hd.add(bl); } FAN.add(hd); FAN.userData.hd = hd; } FAN.position.set(-3.2, 0, -.6);
const BULBM = new THREE.MeshStandardMaterial({ color: 0xfff1c0, emissive: 0xffc46a, emissiveIntensity: 0 }); const BULBS = [-3, 0, 3].map(x => { const b = add(M(new THREE.SphereGeometry(.22, 16, 12), BULBM, false)); b.position.set(x, HH - .4, -.5); return b; });
const AC = add(rbox(2, .6, .45, .1, lp(0xf8f8f8))); AC.position.set(-5.6, 3.5, -1.2); AC.rotation.y = Math.PI / 2;
const STOVE = add(rbox(1.6, 1.8, 1, .06, lp(0xd9dde4))); STOVE.position.set(4.9, .95, 2.4);
// inversor + baterías + breakers
const INVS = canvasTex(128, 160); const INV = add(new THREE.Group()); const INVM = lp(0xe9edf3, { emissive: 0xff2a00, emissiveIntensity: 0 });
{ const b = rbox(1.1, 1.4, .35, .06, INVM); const d = M(new THREE.PlaneGeometry(.8, 1), new THREE.MeshStandardMaterial({ map: INVS.tx, emissive: 0xffffff, emissiveMap: INVS.tx, emissiveIntensity: .9 }), false); d.position.z = .18; INV.add(b, d); }
INV.position.set(2.6, 2.4, -3.7);
function drawInv(mode) { const x = INVS.x; x.fillStyle = '#0d1730'; x.fillRect(0, 0, 128, 160); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 22px M';
  if (mode === 'off') { x.fillStyle = '#ff4d61'; x.fillText('ERROR', 64, 80); } else if (mode === 'hot') { x.fillStyle = '#ff7a1a'; x.fillText('¡CALIENTE!', 64, 80); } else if (mode === 'lit') { x.fillStyle = '#35d39a'; x.fillText('LITIO ✓', 64, 80); } else { x.fillStyle = '#ffcc33'; x.fillText('DC', 32, 40); x.fillStyle = '#fff'; x.fillText('→', 64, 40); x.fillStyle = '#6cc4ff'; x.fillText('AC', 96, 40); x.strokeStyle = '#6cc4ff'; x.lineWidth = 4; x.beginPath(); for (let i = 0; i <= 100; i++) { const xx = 14 + i, yy = 105 + Math.sin(i / 8 + mode * 3) * 20; i ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke(); }
  INVS.tx.needsUpdate = true; }
const BATG = add(new THREE.Group()); const BATFILL = []; for (let i = 0; i < 3; i++) { const b = rbox(.9, .7, .55, .05, lp(0x2c3245)); b.position.set(i * 1.0, .4, 0); BATG.add(b); const f = M(new THREE.BoxGeometry(.1, .5, .02), new THREE.MeshStandardMaterial({ color: 0x35d39a, emissive: 0x35d39a, emissiveIntensity: .8 }), false); f.position.set(i * 1.0 + .3, .4, .29); BATG.add(f); BATFILL.push(f); } BATG.position.set(1.6, 0, -3.3);
const BRK = [[1.3, 2.6], [3.9, 1.3]].map(([x, y]) => { const b = add(new THREE.Group()); const bx = rbox(.45, .6, .18, .04, lp(0x3a3f4c)); const sw = box(.12, .22, .06, lp(0xff4d61)); sw.position.z = .1; b.add(bx, sw); b.position.set(x, y, -3.75); return b; });
// cables (delgado → grueso)
function tube(pts, r, m) { return add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, r, 8), m, false)); }
const CABM = lp(0x1d1f25, { emissive: 0xff2a00, emissiveIntensity: 0 });
const PV2INV = [V(4.5, RT + .3, 1), V(6.3, RT, 1), V(6.3, 3.6, -3.2), V(3.2, 2.9, -3.6)], BAT2INV = [V(2.6, .8, -3.3), V(2.6, 1.7, -3.6)];
const THIN = [tube(PV2INV, .04, CABM), tube(BAT2INV, .04, CABM)], THICK = [tube(PV2INV, .1, lp(0x1d1f25)), tube(BAT2INV, .1, lp(0x1d1f25))];
const EARTHW = tube([V(3.1, 1.8, -3.6), V(5.7, .3, -3.6), V(6.6, .1, -3.6), V(7.2, -.2, -3)], .05, lp(0x35b36a)); const ROD = add(cyl(.07, .07, 1.6, lp(0xb87333, { metalness: .6 }), 8)); ROD.position.set(7.2, 0, -3);
const EARTHS = add(texPlane(.9, .7, 90, 70, (x) => { x.strokeStyle = '#35d39a'; x.lineWidth = 7; x.beginPath(); x.moveTo(45, 0); x.lineTo(45, 30); x.moveTo(15, 30); x.lineTo(75, 30); x.moveTo(25, 45); x.lineTo(65, 45); x.moveTo(35, 60); x.lineTo(55, 60); x.stroke(); })); EARTHS.position.set(7.2, 1.3, -3);
// paneles del techo (2 filas × 5)
const PT = canvasTex(128, 96); { const x = PT.x; x.fillStyle = '#16284f'; x.fillRect(0, 0, 128, 96); x.strokeStyle = '#7f9cd6'; x.lineWidth = 2; for (let i = 0; i <= 6; i++) { x.beginPath(); x.moveTo(i * 21.3, 0); x.lineTo(i * 21.3, 96); x.stroke(); } for (let j = 0; j <= 4; j++) { x.beginPath(); x.moveTo(0, j * 24); x.lineTo(128, j * 24); x.stroke(); } x.strokeStyle = '#d7dde8'; x.lineWidth = 6; x.strokeRect(0, 0, 128, 96); PT.tx.needsUpdate = true; }
const PANELS = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const g0 = add(new THREE.Group()); const m = new THREE.MeshStandardMaterial({ map: PT.tx, roughness: .25, metalness: .3, emissive: 0x6cc4ff, emissiveIntensity: 0, color: 0xffffff }); const p = M(new THREE.BoxGeometry(1.7, .06, 1.1), m); g0.add(p); const lg = box(.08, .4, .08, lp(0xb9c0d0)); lg.position.set(0, -.2, -.45); g0.add(lg); g0.userData = { m, p, lg, x: -4 + c * 1.9, z: -1.6 + r * 2.4 }; g0.position.set(g0.userData.x, RT + .3, g0.userData.z); PANELS.push(g0); }
const ANCH = PANELS.map(p => { const a = add(box(.3, .2, .3, lp(0x7a7f88, { metalness: .5 }))); a.position.set(p.userData.x, RT + .1, p.userData.z + .4); return a; });
const DIRT = PANELS.map(p => { const d = add(texPlane(1.7, 1.1, 128, 84, (x) => { for (let i = 0; i < 40; i++) { x.fillStyle = i % 5 ? 'rgba(120,95,60,.55)' : 'rgba(250,250,240,.8)'; x.beginPath(); x.arc((i * 47) % 128, (i * 29) % 84, 4 + (i % 4) * 3, 0, 6.29); x.fill(); } })); d.rotation.x = -Math.PI / 2; return d; });
const TREE = add(new THREE.Group()); { const tk = cyl(.3, .4, 5, lp(0x7a5230), 8); tk.position.y = 2.5; const cr = M(new THREE.IcosahedronGeometry(2.6, 0), lp(0x4f9a3e, { flatShading: true })); cr.position.y = 6.4; TREE.add(tk, cr); } TREE.position.set(-9.5, 0, -1.5);
const SHADOW = add(M(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .45, depthWrite: false }), false)); SHADOW.rotation.x = -Math.PI / 2; SHADOW.position.set(-4, RT + .42, -1.6);
const SUN = add(sph(1.6, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); const MOON = add(sph(1.1, new THREE.MeshBasicMaterial({ color: 0xf0f4ff })));
tree(-14, -8, 1.4); tree(14, -9, 1.2); tree(12, 6, 1);
// ---------- zona B: la celda por dentro ----------
const BX = 40; const CELL = add(new THREE.Group()); { const gl = box(8, .25, 5, lp(0xbfe6ff, { transparent: true, opacity: .45 })); gl.position.y = 2.2; const n = box(8, .9, 5, lp(0x2b5fd0)); n.position.y = 1.5; const pL = box(8, 1.1, 5, lp(0x6a3fb0)); pL.position.y = .5; CELL.add(gl, n, pL); for (let i = -3; i <= 3; i++) { const f = box(.08, .1, 5, lp(0xd8dde4, { metalness: .8 })); f.position.set(i, 2.05, 0); CELL.add(f); } } CELL.position.set(BX, 0, -1);
const LOOP = new THREE.CatmullRomCurve3([V(BX + 4, 1.5, -1), V(BX + 6, 2.5, -1), V(BX + 6, 5, -1), V(BX, 6, -1), V(BX - 6, 5, -1), V(BX - 6, 2.5, -1), V(BX - 4, .5, -1)]); tube(LOOP.points, .08, lp(0xd9822b, { metalness: .6 }));
const CBULB = add(sph(.5, new THREE.MeshStandardMaterial({ color: 0xfff1c0, emissive: 0xffc46a, emissiveIntensity: 0 }))); CBULB.position.set(BX, 6.2, -1);
// ---------- zona C: la pizarra de la cuenta ----------
const CX = -40; const BOARDT = canvasTex(1024, 640); const BOARD = add(new THREE.Group()); { const fr = rbox(10.4, 6.6, .3, .1, lp(0x9a6b42)); const s = M(new THREE.PlaneGeometry(10, 6.2), new THREE.MeshBasicMaterial({ map: BOARDT.tx, toneMapped: false }), false); s.position.z = .16; BOARD.add(fr, s); } BOARD.position.set(CX, 4, -3);
let lastBoard = '';
function drawBoard(lines) { const key = lines.join('|'); if (key === lastBoard) return; lastBoard = key; const x = BOARDT.x; x.fillStyle = '#1f4d3a'; x.fillRect(0, 0, 1024, 640); x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((l, i) => { x.font = (i === 0 ? '900 52px M' : '800 58px M'); x.fillStyle = i === lines.length - 1 && lines.length > 1 ? '#ffd23a' : '#ffffff'; x.fillText(l, 512, 90 + i * 120); }); BOARDT.tx.needsUpdate = true; }
// partículas
const SUNP = parts(30, new THREE.MeshBasicMaterial({ color: 0xffe27a }), .09), DCP = parts(24, new THREE.MeshBasicMaterial({ color: 0xffcc33 }), .08), ACP = parts(24, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .08), BATP = parts(14, new THREE.MeshBasicMaterial({ color: 0x35d39a }), .08), ELEC = parts(40, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .14), SPARK = parts(30, new THREE.MeshBasicMaterial({ color: 0xfff27a }), .07), WIND = parts(40, new THREE.MeshBasicMaterial({ color: 0xe8f4ff }), .06), WATER = parts(30, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .06), HEAT = parts(24, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .08);
const SMOKE = [0, 1, 2].map(() => { const p = puff(.5); p.children.forEach(c => c.material = lp(0x555555, { transparent: true, opacity: .6 })); add(p); return p; });
const CLOTH = add(rbox(.6, .08, .4, .03, lp(0x3aa0ff))); const PHONE = null;
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
const curPV = new THREE.CatmullRomCurve3(PV2INV), curBAT = new THREE.CatmullRomCurve3(BAT2INV), curHOUSE = new THREE.CatmullRomCurve3([V(2.1, 2.2, -3.6), V(0, 2.5, -3.6), V(-1.8, 2.3, -3.7), V(-4.3, 2, -3.1)]);
function flow(m, curve, n, t, sp, on, dir = 1) { for (let i = 0; i < n; i++) { let u = ((t * sp + i / n) % 1 + 1) % 1; if (dir < 0) u = 1 - u; const p = curve.getPoint(u); setP(m, i, p.x, p.y, p.z, on, 1); } m.instanceMatrix.needsUpdate = true; }
// ---------- tomas ----------
const IN = [[4.5, 3.6, 11.5], [3.8, 3.4, 10.5], [.4, 2.2, -2.8], [.6, 2.2, -2.8]];
const ROOFV = [[-2, 11, 12], [-1, 10.5, 11], [-.5, RT, -.4], [0, RT, -.4]];
const WIDEA = [[6, 7.5, 19], [4.6, 7, 17.6], [0, 2.6, -.5], [0, 2.8, -.5]];
const sh = (a, b, v, fov) => [a, b, v[0], v[1], v[2], v[3], fov];
SHOTS = [
  sh(0, K.pues, [[-9.5, 9.5, 11], [-8.4, 8.8, 9.4], [-2.8, RT + .8, -.8], [-2.8, RT + .8, -.8]]),
  sh(K.pues, K.hoy, IN), sh(K.hoy, K.s1, WIDEA),
  sh(K.s1, K.pdc, [[-6, 7, 5], [-5.6, 6.7, 4.4], [-4, RT, -1.6], [-4, RT, -1.6]]),
  sh(K.pdc, K.einv, [[3.4, 3.4, 10.5], [2.8, 3.2, 9.8], [-2, 2, -3], [-2.2, 2, -3]]),
  sh(K.einv, K.cell, IN),
  sh(K.cell, K.pcheap, [[BX + 2, 6, 15], [BX + 1, 5.4, 12.5], [BX, 2.6, -1], [BX, 2.4, -1]]),
  sh(K.pcheap, K.fresh, [[4.4, 3, 6], [4, 2.9, 5.4], [2.6, 2.4, -3.7], [2.6, 2.4, -3.7]]),
  sh(K.fresh, K.pnight, IN),
  sh(K.pnight, K.ebat, WIDEA),
  sh(K.ebat, K.pprof, [[3.6, 2.6, 7], [3.2, 2.3, 6.2], [2.4, 1, -3.3], [2.4, 1, -3.3]]),
  sh(K.pprof, K.porder, IN),
  sh(K.porder, K.pcable, [[4.4, 3.2, 6.4], [4, 3, 5.8], [2.6, 1.9, -3.6], [2.6, 1.9, -3.6]]),
  sh(K.pcable, K.pearth, [[8, 4.5, 6], [7.4, 4.2, 5.4], [5, 3, -2], [5, 3, -2]]),
  sh(K.pearth, K.subs, [[10, 3, 5], [9.4, 2.8, 4.4], [6.5, .6, -3], [6.6, .6, -3]]),
  sh(K.subs, K.pshade, WIDEA),
  sh(K.pshade, K.pflat, [[-10, 10, 11], [-9, 9.5, 10], [-4, RT, -1], [-3.5, RT, -1]]),
  sh(K.pflat, K.pcount, [[9, 7.6, 8], [8.4, 7.3, 7.4], [-.2, RT + .3, -.4], [-.2, RT + .3, -.4]]),
  sh(K.pcount, K.ecount, WIDEA),
  sh(K.ecount, K.area, [[CX + 3, 4.6, 14], [CX + 2.4, 4.4, 13], [CX, 4, -3], [CX, 4, -3]]),
  sh(K.area, K.doble, ROOFV),
  sh(K.doble, K.pbat, [[CX - 2, 4.6, 14], [CX - 1.4, 4.4, 13], [CX, 4, -3], [CX, 4, -3]]),
  sh(K.pbat, K.pwind, [[3.4, 3.4, 10.5], [2.8, 3.2, 9.8], [-1.2, 1.8, -2.8], [-1, 1.8, -2.8]]),
  sh(K.pwind, K.pdirt, [[8, 8, 10], [7, 7.6, 9.4], [0, RT, -.4], [0, RT, -.4]]),
  sh(K.pdirt, K.app, [[-3, 8.6, 6], [-2.6, 8.3, 5.6], [-2, RT, -1], [-2, RT, -1]]),
  sh(K.app, K.felic, IN),
  sh(K.felic, END + 1, [[5, 7, 20], [6.5, 8, 22], [0, 3, -.5], [0, 3, -.5]])
];
SHAKE = [[K.pwind, K.pwind + 1.2, .05]];
const RAIP = (t) => { // [x, y, z, rotY]
  if (inn(t, K.cell, K.pcheap)) return [BX + 6.5, 0, 1.6, -.6];
  if (inn(t, K.ecount, K.area) || inn(t, K.doble, K.pbat)) return [CX + 6, 0, -.6, -.5];
  if (t < K.pues || inn(t, K.s1, K.pdc)) return [-1.4, RT, .6, -.7];
  if (inn(t, K.pshade, K.pflat)) return [2.6, RT, 2.6, -.5];
  if (inn(t, K.pflat, K.pcount) || inn(t, K.pwind, K.app)) return [-5.4, RT, 2.8, .5];
  if (inn(t, K.area, K.doble)) return [5, RT, 2.8, -.5];
  if (t > K.felic) return [2.2, 0, 1.6, -.2];
  return [-4.4, 0, 2.2, .5];
};
function animWorld(t) {
  const zone = inn(t, K.cell, K.pcheap) ? BX : (inn(t, K.ecount, K.area) || inn(t, K.doble, K.pbat)) ? CX : 0; sunAt(zone, 0, 0, 20); cloudsAt(t);
  // noche
  const night = inn(t, K.pnight, K.ebat + 1.5); hemi.intensity = night ? .45 : 1.25; sunL.intensity = night ? .3 : 2.7; scene.background && (scene.userData.bg0 = scene.userData.bg0 || scene.background); scene.background = night ? new THREE.Color(0x101a3a) : scene.userData.bg0;
  SUN.visible = !night; SUN.position.set(-14, 18, -20); MOON.visible = night; MOON.position.set(-12, 14, -22);
  // cuántos paneles se ven
  const nP = t < K.p5 ? 1 : t < K.doble ? 5 : 10; PANELS.forEach((p, i) => { const on = i < nP || t > K.felic - 1 || inn(t, K.pshade, K.pcount) || inn(t, K.pwind, K.felic); const vis = on; p.visible = vis; const tilt = t > K.etilt - .3 || t < K.pflat ? .25 : 0; p.rotation.x = -tilt; p.rotation.z = inn(t, K.pwind, K.eanchor) ? Math.sin(t * 14 + i) * .06 : 0; p.position.y = RT + .3 + (inn(t, K.pwind, K.eanchor) ? Math.abs(Math.sin(t * 9 + i)) * .1 : 0);
    const shaded = i === 0 && inn(t, K.pshade, K.eshade + .5); p.userData.m.color.set(shaded ? 0x404040 : 0xffffff); p.userData.m.emissiveIntensity = (!night && t > K.s1 - .3 && !inn(t, K.pshade, K.eshade)) ? .12 + Math.sin(t * 2) * .04 : 0; });
  SHADOW.visible = inn(t, K.pshade, K.eshade + .5); ANCH.forEach((a, i) => { a.visible = t > K.eanchor - .3 && PANELS[i].visible; });
  DIRT.forEach((d, i) => { const p = PANELS[i]; d.position.set(p.position.x, p.position.y + .06, p.position.z); d.rotation.set(-Math.PI / 2 - p.rotation.x, 0, 0); d.visible = p.visible && inn(t, K.pdirt - .2, K.eclean + 2.5); d.material.opacity = inn(t, K.eclean, K.eclean + 2.5) ? 1 - P(t, K.eclean, 2.5) : 1; });
  // inversor, baterías
  INV.visible = t > K.einv - .3; INV.scale.setScalar(INV.visible ? Math.min(1, eback(P(t, K.einv - .3, .5))) : .01);
  const hot = inn(t, K.pcheap + .5, K.esize) || inn(t, K.fresh + 2, K.fresh + 6); INVM.emissiveIntensity = hot ? .5 + Math.sin(t * 6) * .15 : 0;
  drawInv(inn(t, K.porder + .5, K.eorder) ? 'off' : hot ? 'hot' : inn(t, K.eprof, K.porder) ? 'lit' : Math.floor(t * 4) % 4);
  BATG.visible = t > K.ebat - .3; BATG.scale.setScalar(BATG.visible ? Math.min(1, eback(P(t, K.ebat - .3, .6))) : .01);
  const batLvl = inn(t, K.pprof, K.eprof) ? .4 : night ? 1 - P(t, K.ebat, 6) * .4 : .9; BATFILL.forEach(f => { f.scale.y = Math.max(.05, batLvl); });
  BRK.forEach((b, i) => { b.visible = t > K.breaker - .3 + i * 1.2; });
  // cables
  const thick = t > K.ecable - .3; THIN.forEach(c => c.visible = !thick); THICK.forEach(c => c.visible = thick); CABM.emissiveIntensity = inn(t, K.pcable + 1, K.ecable) ? .7 + Math.sin(t * 8) * .2 : 0;
  const earth = t > K.eearth - .3; EARTHW.visible = ROD.visible = EARTHS.visible = earth;
  // flujos de energía
  const sysOn = t > K.einv && !inn(t, K.porder, K.eorder + 1);
  flow(DCP, curPV, 24, t, .5, sysOn && !night && zone === 0); flow(ACP, curHOUSE, 24, t, .5, sysOn && zone === 0 && !inn(t, K.pnight, K.ebat)); flow(BATP, curBAT, 14, t, .4, BATG.visible && zone === 0, night ? 1 : -1);
  for (let i = 0; i < 30; i++) { const ph = (t * .7 + i / 30) % 1; setP(SUNP, i, -4 + (i % 5) * 1.9 - 3 + ph * 3, RT + 6 - ph * 5.6, -1.6 + Math.floor(i / 15) * 2.4, !night && zone === 0 && inn(t, K.s1, K.pdc + 4), 1); } SUNP.instanceMatrix.needsUpdate = true;
  BULBM.emissiveIntensity = (sysOn && (night ? t > K.ebat + .3 : true)) ? 1.6 : 0; drawTV(sysOn && !inn(t, K.pnight, K.ebat)); FAN.userData.hd.rotation.z = sysOn ? -t * 12 : 0;
  // chispa / humo (orden y cable)
  const sp = inn(t, K.porder + .5, K.eorder); for (let i = 0; i < 30; i++) { const ph = (t * 3 + i * .137) % 1, a = i * 2.4; setP(SPARK, i, 2.6 + Math.cos(a) * ph, 2.4 + Math.sin(a) * ph, -3.4, sp, 1 - ph); } SPARK.instanceMatrix.needsUpdate = true;
  SMOKE.forEach((s, i) => { const on = inn(t, K.pcable + 2, K.ecable) || inn(t, K.pcheap + 1, K.esize); s.visible = on; const ph = (t * .35 + i / 3) % 1; s.position.set(inn(t, K.pcable, K.ecable) ? 5.6 : 2.6, (inn(t, K.pcable, K.ecable) ? 3.4 : 3.2) + ph * 2, -3.2); s.scale.setScalar(.4 + ph * .6); });
  for (let i = 0; i < 24; i++) { const ph = (t * .8 + i / 24) % 1; setP(HEAT, i, 2.2 + (i % 6) * .16, 3.2 + ph * 1.4, -3.4, hot, 1); } HEAT.instanceMatrix.needsUpdate = true;
  // zona B: electrones
  CBULB.material.emissiveIntensity = inn(t, K.empuja, K.sinsol) ? 2 : 0; for (let i = 0; i < 40; i++) { const u = (t * .25 + i / 40) % 1, p = LOOP.getPoint(u), on = inn(t, K.empuja - .3, K.sinsol); setP(ELEC, i, on ? p.x : BX + Math.sin(i) * 3, on ? p.y : 1.2, on ? p.z + .2 : -1 + Math.cos(i) * 2, zone === BX, 1); } ELEC.instanceMatrix.needsUpdate = true;
  // viento, agua
  for (let i = 0; i < 40; i++) { const ph = (t * .9 + i / 40) % 1; setP(WIND, i, -12 + ph * 22, RT + .5 + (i % 6) * .4, -3 + (i % 7) * 1, inn(t, K.pwind, K.eanchor), 1); setP(WATER, i % 30, -4 + (i % 10) * 1, RT + 1.6 - ph * 1.3, -1.6 + (i % 3) * 1.2, inn(t, K.eclean, K.app) && i < 30, 1); } WIND.instanceMatrix.needsUpdate = WATER.instanceMatrix.needsUpdate = true;
  CLOTH.visible = inn(t, K.eclean, K.app); CLOTH.position.set(-4 + Math.sin(t * 2) * 3, RT + .5, -1.6 + Math.cos(t * 1.3) * .8);
  // pizarra
  const L = [ 'CONSUMO ÷ HORAS DE SOL ÷ PANEL' ];
  if (t > K.ej - .2) L.push(t > K.doble ? '600 kWh/mes' : '300 kWh/mes'); if (t > K.h150 - .2) L.push('5 h × 30 días = 150 h'); if (t > K.d2 - .2 && t < K.doble) L.push('300 ÷ 150 = 2 kW'); if (t > K.d4 - .2) L.push('600 ÷ 150 = 4 kW'); if (t > K.p5 - .2 && t < K.doble) L.push('2000 W ÷ 400 W = 5 PANELES'); if (t > K.p10 - .3) L.push('4000 W ÷ 400 W = 10 PANELES');
  if (zone === CX) drawBoard(L);
  // Rai
  const [rx, ry, rz, rr] = RAIP(t); RAI.position.set(rx, ry, rz); RAI.rotation.y = rr;
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.pues ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.pues ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function drawTV(on) { const x = TVS.x; if (!on) { x.fillStyle = '#050608'; x.fillRect(0, 0, 256, 144); } else { const gr = x.createLinearGradient(0, 0, 256, 144); gr.addColorStop(0, '#3d8bff'); gr.addColorStop(1, '#a98bff'); x.fillStyle = gr; x.fillRect(0, 0, 256, 144); x.fillStyle = '#ffcc33'; x.beginPath(); x.arc(170, 60, 26, 0, 6.29); x.fill(); } TVS.tx.needsUpdate = true; }
// ---------- 2D: suscripción, cargas críticas, app ----------
function subscribe2d(t) { if (!inn(t, K.subs, K.pshade - .2)) return; const k = eback(P(t, K.subs, .4)) * (1 - P(t, K.pshade - .5, .3)); g.save(); g.globalAlpha = k; g.translate(800, 470); g.scale(k, k); const clicked = t > K.subs + 2.2;
  g.fillStyle = clicked ? '#5a5f6b' : '#ff2d3d'; rrp(g, 0, -230, -48, 460, 96, 48); g.fill(); g.fillStyle = '#fff'; g.font = '900 44px I'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(clicked ? 'SUSCRITO ✓' : 'SUSCRIBIRSE', 0, 4);
  const cx = 120 + (1 - P(t, K.subs + 1, 1.1)) * 260, cy = 40 + (1 - P(t, K.subs + 1, 1.1)) * 140; g.fillStyle = '#fff'; g.strokeStyle = '#14161f'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 56); g.lineTo(cx + 14, cy + 42); g.lineTo(cx + 34, cy + 50); g.closePath(); g.fill(); g.stroke(); g.restore(); }
function loads2d(t) { if (!inn(t, K.prueba, K.pwind - .2)) return; const k = eback(P(t, K.prueba, .4)) * (1 - P(t, K.pwind - .5, .3)); const rows = [['Nevera', .18], ['4 bombillos', .05], ['Abanico', .06], ['Módem', .02], ['Aire acondicionado', .9]]; g.save(); g.globalAlpha = k; g.translate(1040, 250);
  g.fillStyle = 'rgba(20,24,34,.88)'; rrp(g, 0, 0, 0, 500, 330, 24); g.fill(); g.font = '800 26px I'; g.textBaseline = 'middle';
  rows.forEach(([n, v], i) => { const y = 45 + i * 60, sh = P(t, K.prueba + .4 + i * .5, .5); g.fillStyle = '#fff'; g.fillText(n, 24, y); g.fillStyle = i === 4 ? '#ff4d61' : '#35d39a'; rrp(g, 0, 250, y - 13, 220 * v * eout(sh) + 4, 26, 8); g.fill(); }); g.restore(); }
function app2d(t) { if (!inn(t, K.app, K.felic - .2)) return; const k = eback(P(t, K.app, .4)) * (1 - P(t, K.felic - .5, .3)); g.save(); g.globalAlpha = k; g.translate(1160, 160); g.fillStyle = '#14161f'; rrp(g, 0, 0, 0, 300, 560, 40); g.fill(); g.fillStyle = '#f4f6fa'; rrp(g, 0, 14, 14, 272, 532, 30); g.fill();
  g.fillStyle = '#14161f'; g.font = '900 26px I'; g.textAlign = 'center'; g.fillText('Producción', 150, 70); const v = [.8, .85, .78, .9, .82, .35, .8]; v.forEach((h, i) => { const sh = eout(P(t, K.app + .5 + i * .2, .4)); g.fillStyle = i === 5 ? '#ff4d61' : '#35d39a'; rrp(g, 0, 36 + i * 34, 470 - 330 * h * sh, 24, 330 * h * sh, 6); g.fill(); }); g.restore(); }
function overlay2d(t) {
  const Y = 190;
  label(t, .2, K.pues - .2, ['¿LUZ GRATIS?'], 800, Y, 76); label(t, K.pues, K.hoy - .2, ['¡ASÍ NO PRENDE', 'NI UN BOMBILLO!'], 800, Y, 64);
  label(t, K.pdc + .5, K.einv - .2, ['CORRIENTE DIRECTA ≠', 'CORRIENTE ALTERNA'], 800, Y, 56); label(t, K.einv, K.cell - .2, ['INVERSOR', 'DC → AC'], 800, Y, 68);
  label(t, K.dentro, K.empuja - .2, ['CELDAS DE SILICIO'], 800, Y, 64); label(t, K.empuja, K.pcheap - .2, ['LA LUZ EMPUJA', 'LOS ELECTRONES'], 800, Y, 62);
  label(t, K.pcheap + .3, K.esize - .2, ['INVERSOR MUY', 'PEQUEÑO'], 800, Y, 66); label(t, K.esize, K.fresh - .2, ['DEL TAMAÑO', 'CORRECTO'], 800, Y, 68); label(t, K.fresh, K.pnight - .2, ['LUGAR FRESCO', 'Y VENTILADO'], 800, Y, 64);
  label(t, K.pnight, K.ebat - .2, ['7:00 PM', 'SIN SOL'], 800, Y, 72); label(t, K.ebat, K.types - .2, ['BATERÍAS'], 800, Y, 76); label(t, K.types, K.pprof - .2, t < K.litio ? ['PLOMO: MÁS BARATA,', 'DURA MENOS'] : ['LITIO: CUESTA MÁS,', 'MÁS CICLOS'], 800, Y, 58);
  label(t, K.pprof + .3, K.eprof - .2, ['CONFIGURACIÓN', 'EQUIVOCADA'], 800, Y, 64); label(t, K.eprof, K.porder - .2, ['PERFIL CORRECTO', 'DE LA BATERÍA'], 800, Y, 62);
  label(t, K.porder + .3, K.eorder - .2, ['¡ERROR!'], 800, Y, 80); label(t, K.eorder, K.breaker - .2, ['1. BATERÍA', '2. PANELES'], 800, Y, 66); label(t, K.breaker, K.pcable - .2, ['BREAKER O FUSIBLE', 'EN CADA PARTE'], 800, Y, 58);
  label(t, K.pcable + .5, K.ecable - .2, ['CABLE FINITO =', 'SE CALIENTA'], 800, Y, 62); label(t, K.ecable, K.pearth - .2, ['CABLE DEL', 'GROSOR CORRECTO'], 800, Y, 62); label(t, K.eearth, K.subs - .2, ['CONEXIÓN', 'A TIERRA'], 800, Y, 70);
  label(t, K.pshade + .5, K.eshade - .2, ['UNA SOMBRA BAJA', 'TODA LA FILA'], 800, Y, 60); label(t, K.eshade, K.pflat - .2, t < K.orient ? ['SIN SOMBRA'] : ['CADA ORIENTACIÓN', 'POR SU LADO'], 800, Y, 62);
  label(t, K.pflat + .3, K.etilt - .2, ['PLANOS =', 'PRODUCEN MENOS'], 800, Y, 64); label(t, K.etilt, K.pcount - .2, ['INCLINADOS', 'HACIA EL SOL'], 800, Y, 66); label(t, K.pcount, K.ecount - .2, ['¿CUÁNTOS PANELES?'], 800, Y, 70);
  label(t, K.area, K.doble - .2, ['1 PANEL ≈ 2 m²'], 800, Y, 76); label(t, K.simple, K.pbat - .2, ['PRIMERO:', 'TU FACTURA'], 800, Y, 70);
  label(t, K.pbat + .3, K.ecrit - .2, ['¿TODA LA CASA?', 'CARÍSIMO'], 800, Y, 66); label(t, K.ecrit, K.prueba - .2, ['SOLO LO', 'IMPORTANTE'], 800, Y, 68);
  label(t, K.pwind + .3, K.eanchor - .2, ['¡VIENTO FUERTE!'], 800, Y, 72); label(t, K.eanchor, K.pdirt - .2, ['BIEN ANCLADOS'], 800, Y, 70); label(t, K.pdirt + .3, K.eclean - .2, ['POLVO, HOJAS,', 'CACA DE PÁJARO'], 800, Y, 60); label(t, K.eclean, K.app - .2, ['LIMPIAR 1 VEZ', 'AL AÑO (MÍNIMO)'], 800, Y, 60);
  label(t, K.felic, K.recuerda - .2, ['¡FELICIDADES!'], 800, Y, 80); label(t, K.recuerda, K.coment - .2, ['LO INSTALA UN', 'ELECTRICISTA'], 800, Y, 64);
  subscribe2d(t); loads2d(t); app2d(t);
  question(t, K.coment, '¿Cuánto pagas de luz al mes?', ['Menos de 300 kWh', 'Más de 300 kWh'], 600);
}
