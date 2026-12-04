// ================= ESTILO D · EL MENSAJE DEL PAQUETE FALSO =================
const CAPY = 1430;
const DISC = 'Recreación ilustrativa · ante la duda, llama a tu banco';
const KEYS = ['paquete', 'enlace', 'banco', 'tarjeta', 'código', 'copia', 'trampa', 'dirección', 'datos', 'mensaje', 'tasa', 'alertas', 'oficial', 'claves'];
const KW = { datos: T('datos'), vaciarte: T('vaciarte'), esperando: T('esperando'), trampa: T('trampa'), uno: T('uno'), texto: T('texto'), entregar: T('entregar'), tasa: T('tasa'), enlace: T('enlace'), dos: T('dos'), miles: T('miles'), internet: T('internet'), cae: T('cae'), tres: T('tres'), igualita: T('igualita'), logo: T('logo'), colores: T('colores'), arriba: T('arriba'), copia: T('copia'), susc: T('suscríbete'), compartelo: T('compártelo'), cuatro: T('cuatro'), nombre: T('nombre'), chiquita: T('chiquita'), dolares: T('dólares'), proposito: T('propósito'), cinco: T('cinco'), interesan: T('interesan'), numeros: T('números', 2), codigo1: T('código'), codigo2: T('código', 2), compras: T('compras'), seis: T('seis'), rapidisimo: T('rapidísimo'), falso: T('falso'), usando: T('usando'), proteges: T('proteges'), serias: T('serias'), toques: T('toques'), oficial: T('oficial'), segundo: T('segundo'), nunca: T('nunca'), alertas: T('alertas'), pusiste: T('pusiste'), llama: T('llama'), bloquea: T('bloquea'), coment: T('comentarios') };
room(0, 0, 18, 12, 12, '#dce6f5', '#ffffff', 0xd9b48a);
// sofá
{ const s = add(new THREE.Group()); const b = rbox(6, 1.2, 2.2, .2, lp(0x5a7bd5)); b.position.y = .9; const bk = rbox(6, 2, .6, .2, lp(0x4a68c0)); bk.position.set(0, 2, -.9); s.add(b, bk); s.position.set(0, 0, -4.4); }
// ---------- el celular gigante con pantalla dinámica ----------
const PHONE = add(new THREE.Group()); { const b = rbox(3.3, 6.6, .32, .25, lp(0x1d2029)); PHONE.add(b); } PHONE.position.set(0, 4.6, 0);
const SCR = canvasTex(512, 1024); { const m = new THREE.MeshBasicMaterial({ map: SCR.tx, toneMapped: false }); const p = M(new THREE.PlaneGeometry(3.05, 6.1), m, false); p.position.z = .34; PHONE.add(p); }
function txt(x, s, X, Y, size, col, w = 900, al = 'left') { x.font = `${w} ${size}px I`; x.fillStyle = col; x.textAlign = al; x.fillText(s, X, Y); }
function bar(x, url, bad) { x.fillStyle = '#eef0f4'; x.fillRect(0, 0, 512, 110); x.fillStyle = '#fff'; rrp(x, 0, 20, 40, 472, 56, 28); x.fill(); x.strokeStyle = bad ? '#ff2d3d' : '#cfd3da'; x.lineWidth = bad ? 6 : 2; x.stroke(); txt(x, url, 256, 78, 24, bad ? '#d81b2a' : '#333', 800, 'center'); }
function field(x, Y, lab, val, hot) { txt(x, lab, 40, Y, 24, '#555', 700); x.fillStyle = '#fff'; rrp(x, 0, 36, Y + 12, 440, 60, 12); x.fill(); x.strokeStyle = hot ? '#ff2d3d' : '#c9ced6'; x.lineWidth = hot ? 5 : 2; x.stroke(); txt(x, val, 56, Y + 54, 28, '#111', 800); }
let lastMode = '';
function drawScreen(t) {
  const mode = t < PS(11) || t < KW.uno ? 'sms' : t < PS(28) ? 'fake' : t < PS(36) ? 'pay' : t < PS(48) ? 'otp' : t < PS(58) ? 'safe' : 'bank';
  const x = SCR.x; x.clearRect(0, 0, 512, 1024);
  if (mode === 'sms') { x.fillStyle = '#f4f5f8'; x.fillRect(0, 0, 512, 1024); x.fillStyle = '#e6e8ee'; x.fillRect(0, 0, 512, 120); txt(x, 'Mensajes', 256, 80, 34, '#111', 900, 'center');
    const k = clamp(P(t, KW.uno - .3, .5)) || (t < PS(3) ? 1 : 0); if (k > 0) { x.globalAlpha = k; x.fillStyle = '#e4e6eb'; rrp(x, 0, 24, 170, 440, 420, 30); x.fill(); const L = ['ENVÍOS: Tu paquete', 'no se pudo entregar.', 'Confirma tu dirección', 'y paga una pequeña', 'tasa de 1,99:']; L.forEach((s, i) => txt(x, s, 50, 230 + i * 52, 30, '#111', 700)); txt(x, 'envios-entrega.xyz/pago', 50, 500, 28, '#1a5cff', 800); x.fillStyle = '#1a5cff'; x.fillRect(50, 510, 330, 3); x.globalAlpha = 1; }
    if (t > KW.enlace - .3 && t < PS(17)) { const p = .5 + .5 * Math.sin(t * 8); x.strokeStyle = `rgba(255,45,61,${p})`; x.lineWidth = 6; rrp(x, 0, 40, 460, 420, 64, 16); x.stroke(); } }
  else if (mode === 'fake') { x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 1024); bar(x, 'envios-entrega.xyz', t > KW.arriba - .3); x.fillStyle = '#ffcf2a'; x.fillRect(0, 110, 512, 150); x.fillStyle = '#1d2029'; rrp(x, 0, 40, 140, 90, 90, 18); x.fill(); txt(x, 'ENVÍOS', 150, 205, 54, '#1d2029'); txt(x, 'Seguimiento de paquete', 256, 330, 30, '#111', 800, 'center'); x.fillStyle = '#ffe9b0'; rrp(x, 0, 40, 370, 432, 150, 20); x.fill(); txt(x, 'Entrega pendiente', 256, 435, 32, '#b35b00', 900, 'center'); txt(x, 'Paga 1,99 para reenviar', 256, 485, 26, '#333', 700, 'center'); x.fillStyle = '#ff2d3d'; rrp(x, 0, 100, 560, 312, 80, 40); x.fill(); txt(x, 'PAGAR AHORA', 256, 612, 32, '#fff', 900, 'center'); }
  else if (mode === 'pay' || mode === 'otp') { x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 1024); bar(x, 'envios-entrega.xyz', true); txt(x, mode === 'pay' ? 'Confirma tus datos' : 'Pago de 1,99', 256, 175, 34, '#111', 900, 'center');
    if (mode === 'pay') { field(x, 230, 'Nombre', 'Tu nombre', t > KW.nombre - .3 && t < KW.chiquita); field(x, 340, 'Dirección', 'Tu calle, #12', t > KW.nombre && t < KW.chiquita); if (t > KW.chiquita - .3) { field(x, 450, 'Tarjeta', '•••• •••• •••• ••••', true); field(x, 560, 'Monto', '1,99', t > KW.dolares - .3); } }
    else { field(x, 230, 'Número de tarjeta', '4512 •••• •••• 7781', t > KW.numeros - .3 && t < KW.codigo2 - .3); field(x, 340, 'Vence', '08/29', t > KW.numeros && t < KW.codigo2 - .3); field(x, 450, 'Código de atrás', '•••', t > KW.numeros + .5 && t < KW.codigo2 - .3); if (t > KW.codigo2 - .5) field(x, 560, 'Código que te mandó el banco', '— — — — — —', true); } }
  else if (mode === 'safe') { x.fillStyle = '#f4f6fa'; x.fillRect(0, 0, 512, 1024); txt(x, 'Ante la duda:', 256, 200, 38, '#111', 900, 'center'); const L = [['No toques el enlace', '#d81b2a'], ['Entra tú a la app', '#1a7a3a'], ['oficial de la tienda', '#1a7a3a'], ['Nunca des el código', '#d81b2a'], ['Activa alertas', '#1a5cff']]; L.forEach(([s, c], i) => txt(x, s, 256, 300 + i * 70, 32, c, 900, 'center')); }
  else { x.fillStyle = '#0f3d8a'; x.fillRect(0, 0, 512, 1024); txt(x, 'TU BANCO', 256, 200, 48, '#fff', 900, 'center'); x.fillStyle = '#fff'; rrp(x, 0, 60, 300, 392, 110, 55); x.fill(); txt(x, 'LLAMAR', 256, 372, 40, '#0f3d8a', 900, 'center'); x.fillStyle = '#ff2d3d'; rrp(x, 0, 60, 450, 392, 110, 55); x.fill(); txt(x, 'BLOQUEAR TARJETA', 256, 520, 32, '#fff', 900, 'center'); x.fillStyle = 'rgba(255,255,255,.2)'; rrp(x, 0, 60, 600, 392, 110, 55); x.fill(); txt(x, 'CAMBIAR CLAVES', 256, 668, 32, '#fff', 900, 'center'); }
  SCR.tx.needsUpdate = true;
}
// paquete en el sofá (el que "esperas")
const BOXP = add(rbox(1.2, .9, 1, .05, lp(0xc89a62))); BOXP.position.set(2.2, 1.95, -4);
// ---------- zona B: envío masivo ----------
const BX = 32; room(BX, 0, 22, 14, 12, '#e8e2f5', '#ffffff', 0xcfd3da);
const TOWER = add(new THREE.Group()); { const b = rbox(1.6, 4, 1.6, .1, lp(0x2a2d36)); b.position.y = 2; const a = cyl(.06, .06, 1.6, 0x9aa0aa, 6); a.position.y = 4.8; const l = sph(.18, lp(0xff2d3d, { emissive: 0xff2d3d, emissiveIntensity: 1.5 })); l.position.y = 5.6; TOWER.add(b, a, l); } TOWER.position.set(BX, 0, -6.2);
const MINI = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const p = add(new THREE.Group()); const b = rbox(.7, 1.3, .1, .06, lp(0x1d2029)); const s = box(.6, 1.1, .02, lp(0x334, { emissive: 0x2a6bff, emissiveIntensity: 0 })); s.position.z = .06; p.add(b, s); p.userData.s = s; p.position.set(BX - 6 + c * 1.5, .9, -1 + r * 1.6); p.rotation.x = -.5; MINI.push(p); }
const ENV = parts(36, lp(0xffffff), .2, new THREE.BoxGeometry(.32, .22, .02));
// ---------- zona C: los estafadores ----------
const CX = -32; room(CX, 0, 20, 12, 12, '#3a3f52', '#4a5068', 0x2a2d36);
const DESK = add(new THREE.Group()); { const tp = box(5, .2, 2.4, lp(0x6b4a2a)); tp.position.y = 2.6; DESK.add(tp); for (const [x, z] of [[-2.3, -1], [2.3, -1], [-2.3, 1], [2.3, 1]]) { const l = box(.15, 2.6, .15, 0x4a3420); l.position.set(x, 1.3, z); DESK.add(l); } const lb = box(2.4, .1, 1.6, 0x9aa0aa); lb.position.set(0, 2.75, .2); const ls = box(2.4, 1.6, .08, 0x2a2d36); ls.position.set(0, 3.55, -.6); ls.rotation.x = -.15; const sc = box(2.2, 1.4, .02, lp(0x0a0a0a, { emissive: 0x3aff6a, emissiveIntensity: .35 })); sc.position.set(0, 3.55, -.55); sc.rotation.x = -.15; DESK.add(lb, ls, sc); } DESK.position.set(CX, 0, -3);
const HOOD = add(new THREE.Group()); { const b = M(new THREE.CapsuleGeometry(.9, 1.6, 6, 12), lp(0x15171d)); b.position.y = 2.4; const h = M(new THREE.ConeGeometry(.85, 1.3, 14), lp(0x15171d)); h.position.y = 4.2; const f = sph(.5, lp(0x05060a)); f.position.set(0, 3.8, .35); HOOD.add(b, h, f); } HOOD.position.set(CX, 0, -5.2);
const CARD = add(new THREE.Group()); { const c = texPlane(3.4, 2.1, 340, 210, (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2b6cff'); gr.addColorStop(1, '#7a3aff'); x.fillStyle = gr; rrp(x, 0, 0, 0, w, h, 18); x.fill(); x.fillStyle = '#ffd23a'; rrp(x, 0, 26, 60, 46, 36, 6); x.fill(); x.font = '800 26px I'; x.fillStyle = '#fff'; x.fillText('4512  ••••  ••••  7781', 26, 150); x.font = '700 18px I'; x.fillText('08/29', 26, 185); }); CARD.add(c); } CARD.position.set(CX + 4.5, 4.6, 0);
const DATA = parts(40, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .1), COINS = parts(30, lp(0xffc23a, { metalness: .6, roughness: .3 }), .25, new THREE.CylinderGeometry(.25, .25, .06, 14));
const VAULT = add(new THREE.Group()); { const v = rbox(2.4, 2.6, 1.6, .1, lp(0x9aa0aa, { metalness: .5 })); v.position.y = 1.3; const d = cyl(.7, .7, .1, lp(0x6b7079), 20); d.rotation.x = Math.PI / 2; d.position.set(0, 1.3, .82); VAULT.add(v, d); } VAULT.position.set(CX - 5, 0, -2);
// ---------- tomas ----------
const ph = [0, 3.4, 0];
SHOTS = [
  [0, PS(1), [0, 3.8, 14.5], [0, 3.8, 13.5], ph, ph],
  [PS(1), PS(3), [CX + 3, 5, 9], [CX + 1, 4.6, 8], [CX - 2, 2.8, -2.5], [CX - 2, 2.8, -2.5]],
  [PS(3), PS(11), [1.2, 3.9, 14.5], [.2, 3.8, 13.5], ph, ph],
  [PS(11), PS(17), [BX, 10, 13], [BX + 1, 8.5, 11], [BX, 2, -2.5], [BX, 2, -2]],
  [PS(17), PS(25), [.8, 3.9, 14], [0, 4.4, 11.5], [0, 3.4, 0], [0, 4.8, 0]],
  [PS(25), PS(28), [-3, 6, 14], [3, 6, 14], [0, 3.6, -1], [0, 3.6, -1]],
  [PS(28), PS(36), [-.8, 3.9, 14.5], [0, 3.8, 13.5], ph, ph],
  [PS(36), PS(40), [CX + 2, 6, 10], [CX + 1, 5.6, 9], [CX + 1, 3.6, -2], [CX + 1, 3.6, -2]],
  [PS(40), PS(44), [0, 3.6, 13], [0, 3.4, 12], [0, 3, 0], [0, 3, 0]],
  [PS(44), PS(48), [CX + 4, 7, 12], [CX + 2, 6, 10.5], [CX - 1.5, 2.8, -2.5], [CX - 1.5, 2.8, -2.5]],
  [PS(48), PS(61), [1, 3.9, 15], [0, 3.8, 14], ph, ph],
  [PS(61), END, [0, 6, 14], [1, 7, 16], [0, 4, 0], [0, 4, 0]]
];
SHAKE = [[KW.vaciarte - .1, KW.vaciarte + .4, .03], [KW.cae - .1, KW.cae + .4, .03]];
function animWorld(t) {
  const z = t >= PS(11) && t < PS(17) ? BX : (inn(t, PS(1), PS(3)) || inn(t, PS(36), PS(40)) || inn(t, PS(44), PS(48))) ? CX : 0; sunAt(z, 0, -2, 18);
  drawScreen(t);
  PHONE.rotation.set(0, Math.sin(t * .6) * .06, Math.sin(t * .4) * .02);
  // envío masivo: sobres que salen de la torre a todos los celulares
  const sendOn = inn(t, KW.miles - .5, PS(17));
  for (let i = 0; i < 36; i++) { const m = MINI[i]; const ph2 = clamp((t - KW.miles + .3 - (i % 9) * .08 - Math.floor(i / 9) * .1) / 1); const p = V(BX, 4.4, -6.2).lerp(m.position.clone().add(V(0, .9, 0)), eio(ph2)); setP(ENV, i, p.x, p.y, p.z, sendOn && ph2 > 0 && ph2 < 1, 1, t * 3); m.userData.s.material.emissiveIntensity = ph2 >= 1 && sendOn ? .8 : 0; const lucky = i === 22; m.scale.setScalar(lucky && t > KW.internet ? 1.25 + .1 * Math.sin(t * 6) : 1); if (lucky) m.userData.s.material.emissive.set(t > KW.cae - .2 ? 0xff2d3d : 0x2a6bff); }
  ENV.instanceMatrix.needsUpdate = true;
  // datos de la tarjeta viajando a los estafadores + monedas que salen de la cuenta
  const dOn = inn(t, PS(1), PS(3)) || inn(t, PS(36), PS(40)) || inn(t, PS(44), PS(48));
  for (let i = 0; i < 40; i++) { const ph2 = (t * .5 + i / 40) % 1; const a = V(CX + 4.5, 4.6, 0), b = V(CX, 3.6, -3.4); const p = a.lerp(b, ph2); setP(DATA, i, p.x, p.y + Math.sin(ph2 * 3.14) * 1.2, p.z, dOn && t > PS(36) - 1 && !inn(t, PS(1), PS(3)), 1); } DATA.instanceMatrix.needsUpdate = true;
  const drain = inn(t, PS(1), PS(3)) || inn(t, PS(44), PS(48)) || inn(t, KW.compras - .3, PS(44));
  for (let i = 0; i < 30; i++) { const ph2 = (t * .7 + i / 30) % 1; const p = V(CX - 5, 2.2, -1).lerp(V(CX, 3, -3.6), ph2); setP(COINS, i, p.x, p.y + Math.sin(ph2 * 3.14) * 1.5, p.z, drain, 1, t * 4 + i); } COINS.instanceMatrix.needsUpdate = true;
  CARD.visible = inn(t, PS(36), PS(40)) || inn(t, PS(44), PS(48)); CARD.rotation.y = Math.sin(t) * .2;
  HOOD.rotation.y = Math.sin(t * .8) * .2;
}
function overlay2d(t) {
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 250, 150, 54);
  step(KW.uno, PS(11), 1); step(KW.dos, PS(17), 2); step(KW.tres, PS(25), 3); step(KW.cuatro, PS(36), 4); step(KW.cinco, PS(44), 5); step(KW.seis, PS(48), 6);
  label(t, KW.vaciarte - .3, PS(3), ['¡TE VACÍAN', 'LA CUENTA!'], 540, 1590, 92);
  chip(t, KW.vaciarte, PS(3), 'SALDO: 0', '', 540, 1780, 56);
  label(t, KW.miles - .3, KW.internet, ['A MILES', 'DE NÚMEROS'], 540, 1590, 88); label(t, KW.cae - .3, PS(17), ['ALGUIEN', 'CAE'], 540, 1590, 100);
  label(t, KW.igualita - .3, KW.arriba - .3, ['IGUALITA', 'A LA REAL'], 540, 1590); label(t, KW.copia - .4, PS(25), ['¡ES UNA', 'COPIA!'], 540, 1590, 100);
  label(t, KW.susc - .1, PS(28), ['¡SUSCRÍBETE', 'Y COMPÁRTELO!'], 540, 1590, 84);
  label(t, KW.proposito - .3, PS(36), ['PEQUEÑO A', 'PROPÓSITO'], 540, 1590, 84);
  label(t, KW.interesan - .3, PS(40), ['QUIEREN', 'TU TARJETA'], 540, 1590, 92);
  label(t, KW.codigo2 - .3, PS(42), ['¡Y EL CÓDIGO', 'DEL BANCO!'], 540, 1590, 84);
  label(t, KW.rapidisimo - .3, PS(48), ['TODO PASA', 'RAPIDÍSIMO'], 540, 1590, 88);
  const tips = [[KW.toques, 'NO TOQUES EL ENLACE'], [KW.oficial, 'ENTRA TÚ A LA APP OFICIAL'], [KW.nunca, 'NUNCA DES EL CÓDIGO'], [KW.alertas, 'ACTIVA ALERTAS DE COMPRAS']];
  tips.forEach(([a, s], i) => pill(t, a - .3, PS(58), 540, 1530 + i * 76, s, [C.red, C.green, C.red, C.blue][i], i % 2 ? 'check' : 'warn', 28));
  const fix = [[KW.llama, 'LLAMA A TU BANCO'], [KW.bloquea, 'BLOQUEA Y CAMBIA CLAVES']];
  fix.forEach(([a, s], i) => pill(t, a - .3, PS(61), 540, 1560 + i * 80, s, C.amber, 'check', 30));
  question(t, KW.coment, '¿Te ha llegado un mensaje así?', ['Sí', 'No', 'Varias veces'], 1560);
}
