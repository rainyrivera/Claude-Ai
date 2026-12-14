// ================= RAI TÉCNICO · TE ROBAN EL WHATSAPP (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · el menú puede variar según tu teléfono';
const CAPY = 1440;
const KEYS = ['código', 'llave', 'cuenta', 'dinero', 'nadie', 'verificación', 'pasos', 'clave', 'registrar', 'contactos', 'robado'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero un día'), cod: Q('Es un código'), llave: Q('Ese código es'), pide: Q('y le pide'), noera: Q('Y ese mensaje'), e1: Q('Entonces ese código'), p2: Q('Pero y si alguien'), e2: Q('Entonces activas'), aj: Q('Ajustes'), cu: Q('Ajustes Cuenta') + .6, vp: Q('Verificación en dos pasos', 2), asi: Q('Así aunque'), p3: Q('Pero y si ya'), e3: Q('Entonces vuelves'), avis: Q('Y avisas'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 14, 10, 8, '#e3ecf3', '#ffffff', 0xc9a27a);
// ---------- teléfonos ----------
function phone(col, sw, sh) { const g = add(new THREE.Group()); const b = rbox(1.6, 3.1, .16, .12, lp(col, { roughness: .4 })); g.add(b); const C = canvasTex(sw, sh); const s = M(new THREE.PlaneGeometry(1.44, 2.9), new THREE.MeshBasicMaterial({ map: C.tx, toneMapped: false }), false); s.position.z = .23; g.add(s); g.userData.C = C; g.userData.W = sw; g.userData.H = sh; return g; }
const ME = phone(0x1d1f25, 288, 580), THIEF = phone(0x3a0d12, 288, 580), FRIEND = phone(0x1d1f25, 288, 580);
ME.position.set(-1, 2.7, 0); THIEF.position.set(2.8, 2.7, -1.6); THIEF.rotation.y = -.35; FRIEND.position.set(-4.2, 2.5, -1.8); FRIEND.rotation.y = .35;
const STANDS = [ME, THIEF, FRIEND].map(p => { const s = add(cyl(.5, .6, .2, lp(0x9aa3b0), 18)); s.position.set(p.position.x, 1.05, p.position.z); const r = add(cyl(.06, .06, .6, lp(0x9aa3b0), 8)); r.position.set(p.position.x, 1.35, p.position.z); return s; });
const DESK = add(rbox(11, .3, 4.4, .05, lp(0x8a5a2c))); DESK.position.set(-.4, .8, -.8);
const HOOD = add(new THREE.Group()); { const h = sph(.55, lp(0x1d1f25)); h.scale.set(1, 1.15, 1); const f = sph(.36, lp(0x0a0a0a)); f.position.z = .28; HOOD.add(h, f); const b = cyl(.6, .8, 1.3, lp(0x1d1f25), 14); b.position.y = -1; HOOD.add(b); } HOOD.position.set(3.9, 3.6, -2.8);
// contactos
const CONTACTS = []; for (let i = 0; i < 5; i++) { const g = add(new THREE.Group()); const b = rbox(.6, 1.1, .08, .06, lp(0x2a2d35)); const s = box(.52, .98, .01, lp(0x35d39a, { emissive: 0x35d39a, emissiveIntensity: .4 })); s.position.z = .14; g.add(b, s); g.position.set(-4.6 + i * 2.1, 4.9, -4.2); CONTACTS.push(g); }
const MONEY = []; for (let i = 0; i < 5; i++) { const m = add(new THREE.Group()); const b = rbox(.5, .3, .04, .05, lp(0x35d39a)); const C = canvasTex(64, 40); C.x.fillStyle = '#2a7a50'; C.x.fillRect(0, 0, 64, 40); C.x.fillStyle = '#fff'; C.x.font = '900 30px M'; C.x.textAlign = 'center'; C.x.fillText('$', 32, 31); C.tx.needsUpdate = true; const p = M(new THREE.PlaneGeometry(.48, .28), new THREE.MeshBasicMaterial({ map: C.tx, toneMapped: false }), false); p.position.z = .1; m.add(b, p); MONEY.push(m); }
// llave con el código
const KEY = add(new THREE.Group()); { const gold = lp(0xffc23a, { metalness: .7, roughness: .25 }); const r = M(new THREE.TorusGeometry(.32, .1, 10, 22), gold); const sh = box(1.2, .14, .1, gold); sh.position.x = .85; const t1 = box(.12, .3, .1, gold); t1.position.set(1.25, -.18, 0); const t2 = box(.12, .22, .1, gold); t2.position.set(1.05, -.14, 0); KEY.add(r, sh, t1, t2);
  const C = canvasTex(256, 80); C.x.fillStyle = '#0d1730'; C.x.fillRect(0, 0, 256, 80); C.x.fillStyle = '#ffd23a'; C.x.font = '900 56px M'; C.x.textAlign = 'center'; C.x.fillText('123-456', 128, 60); C.tx.needsUpdate = true; const p = M(new THREE.PlaneGeometry(1.3, .4), new THREE.MeshBasicMaterial({ map: C.tx, toneMapped: false }), false); p.position.set(.5, .5, .06); KEY.add(p); }
const LOCK = add(new THREE.Group()); { const b = rbox(.9, .75, .3, .08, lp(0x35d39a, { metalness: .3 })); const a = M(new THREE.TorusGeometry(.3, .08, 8, 18, Math.PI), lp(0xc8ccd2, { metalness: .7 })); a.position.y = .38; LOCK.add(b, a); }
const XMARK = add(new THREE.Group()); [-1, 1].forEach(s => { const b = box(1.1, .18, .1, lp(0xff4d61)); b.rotation.z = s * .78; XMARK.add(b); });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- pantallas ----------
function rr(x, X, Y, w, h, r, c) { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); }
function wrap(x, txt, X, Y, maxW, lh) { const ws = txt.split(' '); let line = ''; for (const w of ws) { const tt = line ? line + ' ' + w : w; if (x.measureText(tt).width > maxW && line) { x.fillText(line, X, Y); line = w; Y += lh; } else line = tt; } x.fillText(line, X, Y); return Y; }
function header(x, W, title, col = '#1f8f5a') { x.fillStyle = col; x.fillRect(0, 0, W, 70); x.fillStyle = '#fff'; x.font = '800 26px M'; x.textAlign = 'left'; x.fillText(title, 18, 46); }
function bubble(x, txt, X, Y, w, me, col) { x.font = '600 20px M'; const lines = Math.ceil(x.measureText(txt).width / (w - 24)) + (txt.length > 30 ? 1 : 0); const h = 26 * lines + 22; rr(x, X, Y, w, h, 14, col || (me ? '#d6f5c9' : '#ffffff')); x.fillStyle = '#111'; x.textAlign = 'left'; wrap(x, txt, X + 12, Y + 30, w - 24, 26); return Y + h + 12; }
function drawMe(t) { const C = ME.userData.C, x = C.x, W = 288, H = 580; x.fillStyle = '#ece5dd'; x.fillRect(0, 0, W, H);
  if (t < K.p1) { header(x, W, 'Chats'); ['Mamá', 'Trabajo', 'Amigo', 'Vecina', 'Grupo familia'].forEach((n, i) => { x.fillStyle = '#fff'; x.fillRect(0, 74 + i * 80, W, 76); rr(x, 14, 88 + i * 80, 48, 48, 24, ['#6cc4ff', '#a98bff', '#35d39a', '#ffb020', '#ff7a1a'][i]); x.fillStyle = '#111'; x.font = '700 22px M'; x.fillText(n, 76, 112 + i * 80); x.fillStyle = '#777'; x.font = '500 17px M'; x.fillText('Hola, ¿cómo estás?', 76, 136 + i * 80); }); }
  else if (t < K.p3 - .3) { header(x, W, 'Amigo'); let y = 90; y = bubble(x, 'Hola! Me llegó un código tuyo por error, mándamelo porfa', 12, y, 240, false);
    if (t > K.cod - .4 && t < K.e1) { rr(x, 16, 330, W - 32, 150, 16, '#1d1f25'); x.fillStyle = '#9aa3b0'; x.font = '600 17px M'; x.fillText('SMS · Código de WhatsApp', 30, 362); x.fillStyle = '#ffd23a'; x.font = '900 54px M'; x.textAlign = 'center'; x.fillText('123-456', W / 2, 430); x.fillStyle = '#ff7a8a'; x.font = '700 15px M'; x.fillText('No compartas este código', W / 2, 462); }
    if (t > K.e1 && t < K.e2) { rr(x, 16, 330, W - 32, 120, 16, '#ff4d61'); x.fillStyle = '#fff'; x.font = '900 30px M'; x.textAlign = 'center'; x.fillText('NO LO', W / 2, 380); x.fillText('COMPARTAS', W / 2, 420); }
    if (t > K.e2 - .3) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); header(x, W, 'Ajustes'); const step = t < K.cu ? 0 : t < K.vp ? 1 : 2; const rows = step === 0 ? ['Cuenta', 'Privacidad', 'Chats', 'Notificaciones'] : step === 1 ? ['Privacidad', 'Verificación en dos pasos', 'Cambiar número', 'Eliminar cuenta'] : null;
      if (rows) { if (step === 1) header(x, W, 'Cuenta'); rows.forEach((r, i) => { const hl = (step === 0 && i === 0) || (step === 1 && i === 1); x.fillStyle = hl ? '#d6f5c9' : '#fff'; x.fillRect(0, 80 + i * 70, W, 66); x.fillStyle = '#111'; x.font = (hl ? '800' : '500') + ' 20px M'; x.textAlign = 'left'; wrap(x, r, 20, 120 + i * 70, W - 30, 22); x.fillStyle = '#ddd'; x.fillRect(0, 146 + i * 70, W, 2); }); }
      else { header(x, W, 'Verificación en dos pasos'.slice(0, 18) + '…'); x.textAlign = 'center'; x.fillStyle = '#1f8f5a'; x.font = '900 28px M'; x.fillText('ACTIVADA', W / 2, 170); x.fillStyle = '#111'; x.font = '600 19px M'; x.textAlign = 'left'; wrap(x, 'Te pediremos tu clave al registrar tu número', 30, 230, W - 60, 24); x.textAlign = 'center'; x.font = '900 40px M'; x.fillText('• • • • • •', W / 2, 360); } } }
  else if (t < K.e3 + .4) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.fillStyle = '#ff4d61'; x.font = '900 70px M'; x.textAlign = 'center'; x.fillText('!', W / 2, 180); x.fillStyle = '#111'; x.font = '700 21px M'; x.textAlign = 'left'; wrap(x, 'Tu número ya no está registrado en este teléfono', 26, 250, W - 52, 28); }
  else if (t < K.avis) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); header(x, W, 'Verifica tu número'); x.fillStyle = '#111'; x.font = '600 19px M'; x.textAlign = 'center'; x.fillText('Escribe el código que', W / 2, 140); x.fillText('te llegó por SMS', W / 2, 166); const n = Math.min(6, Math.floor(P(t, K.e3 + .6, 2) * 6)); x.font = '900 46px M'; x.fillText(('123456'.slice(0, n) + '______'.slice(n)).replace(/(...)(...)/, '$1-$2'), W / 2, 260); if (n === 6) { x.fillStyle = '#1f8f5a'; x.font = '900 26px M'; x.fillText('¡Bienvenido de nuevo!', W / 2, 340); } }
  else { header(x, W, 'Grupo familia'); bubble(x, 'Me intentaron robar el WhatsApp. Si les piden dinero de mi parte, NO lo manden.', 36, 110, 240, true); }
  C.tx.needsUpdate = true; }
function drawThief(t) { const C = THIEF.userData.C, x = C.x, W = 288, H = 580; const on = t > K.llave + .8;
  if (!on) { x.fillStyle = '#0a0a0a'; x.fillRect(0, 0, W, H); }
  else if (t < K.e1 + .2) { x.fillStyle = '#ece5dd'; x.fillRect(0, 0, W, H); header(x, W, 'Tu cuenta', '#8a1d2a'); bubble(x, 'Hola, ¿me prestas dinero? Es urgente, mañana te pago', 36, 110, 240, true); }
  else if (inn(t, K.asi - .3, K.p3)) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); header(x, W, 'Ingresa la clave', '#8a1d2a'); x.fillStyle = '#111'; x.font = '900 40px M'; x.textAlign = 'center'; x.fillText('? ? ? ? ? ?', W / 2, 220); if (t > K.asi + 1.4) { x.fillStyle = '#ff4d61'; x.font = '900 30px M'; x.fillText('NO PUEDE', W / 2, 330); x.fillText('ENTRAR', W / 2, 370); } }
  else if (t > K.e3 + 2.4) { x.fillStyle = '#1d1f25'; x.fillRect(0, 0, W, H); x.fillStyle = '#ff7a8a'; x.font = '900 28px M'; x.textAlign = 'center'; x.fillText('SESIÓN', W / 2, 280); x.fillText('CERRADA', W / 2, 320); }
  else { x.fillStyle = '#0a0a0a'; x.fillRect(0, 0, W, H); }
  C.tx.needsUpdate = true; }
function drawFriend(t) { const C = FRIEND.userData.C, x = C.x, W = 288, H = 580; x.fillStyle = '#ece5dd'; x.fillRect(0, 0, W, H); header(x, W, 'Amigo'); if (t > K.noera - .2 && t < K.e1 + 2) { rr(x, 16, 200, W - 32, 150, 16, '#ff4d61'); x.fillStyle = '#fff'; x.font = '900 30px M'; x.textAlign = 'center'; x.fillText('CUENTA', W / 2, 260); x.fillText('ROBADA', W / 2, 300); } C.tx.needsUpdate = true; }
// ---------- tomas ----------
const WIDE = [[0, 3.6, 10.5], [0, 3.4, 9.2], [-.4, 2.2, -1], [-.4, 2.2, -1]], MEC = [[-.6, 2.7, 6.8], [-.8, 2.6, 6.1], [-1, 2.1, 0], [-1, 2.1, 0]], TH = [[1.6, 2.9, 4.4], [1.8, 2.8, 3.8], [2.8, 2.2, -1.6], [2.8, 2.2, -1.6]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.llave - .3, ...MEC],
  [K.llave - .3, K.noera - .3, [1.2, 3.8, 6.4], [1.6, 4, 5.4], [2.1, 3.4, -2.2], [2.1, 3.6, -2.4]],
  [K.noera - .3, K.e1 - .3, [-3, 2.7, 4.4], [-3.3, 2.6, 3.8], [-4.2, 2.1, -1.8], [-4.2, 2.1, -1.8]],
  [K.e1 - .3, K.p2 - .3, ...MEC],
  [K.p2 - .3, K.e2 - .3, ...WIDE],
  [K.e2 - .3, K.asi - .3, ...MEC],
  [K.asi - .3, K.p3 - .3, ...TH],
  [K.p3 - .3, K.e3 + 2.2, ...MEC],
  [K.e3 + 2.2, K.avis - .3, ...TH],
  [K.avis - .3, K.felic - .3, [-1.4, 4, 7], [-1.2, 4.6, 8], [-1, 3, -1.6], [-1, 3.4, -2]],
  [K.felic - .3, END, [0, 3.4, 9.2], [0, 3.8, 11], [-.4, 2.2, -1], [-.4, 2.2, -1]]
];
function animWorld(t) {
  sunAt(0, 0, -1, 12);
  drawMe(t); drawThief(t); drawFriend(t);
  // llave: del SMS al ladrón
  const k1 = P(t, K.llave + .1, 1.2), k2 = P(t, K.p2 + .4, 1.2); KEY.visible = inn(t, K.cod + .3, K.e1 + .3) || inn(t, K.p2, K.asi + 2.2);
  let kp = V(-1, 3.4, .6); if (t < K.e1 + .3) kp = kp.lerp(V(2.4, 4.9, -1.2), eio(k1)); else kp = kp.lerp(V(2.4, 4.9, -1.2), eio(k2)); KEY.position.copy(kp); KEY.rotation.set(0, Math.sin(t * 2) * .3, Math.sin(t * 3) * .1);
  const blocked = inn(t, K.e1 + .1, K.p2) ; if (blocked) { KEY.position.set(-1, 3.4 + Math.sin(t * 4) * .05, .6); }
  XMARK.visible = inn(t, K.e1 + .2, K.p2 - .3) || inn(t, K.asi + 1.2, K.p3 - .3); XMARK.position.copy(t < K.p2 ? V(-.4, 3.5, .8) : V(2.8, 2.4, -1.3)); XMARK.rotation.y = t < K.p2 ? 0 : -.35;
  LOCK.visible = t > K.vp + .5 && t < K.p3 - .3 || t > K.avis; LOCK.position.set(-1, 4.6 + Math.sin(t * 2) * .05, .2); LOCK.scale.setScalar(Math.min(1, P(t, K.vp + .5, .4)) + .001);
  // dinero a los contactos
  MONEY.forEach((m, i) => { const k = P(t, K.pide + .2 + i * .25, 1); m.visible = k > 0 && k < 1 && t < K.e1; m.position.copy(V(2.8, 3.4, -1.6).lerp(CONTACTS[i].position, k)); m.position.y += Math.sin(k * Math.PI) * 1; });
  CONTACTS.forEach((c, i) => { c.children[1].material.color.set(inn(t, K.pide + 1.2 + i * .25, K.e1) || inn(t, K.avis + .8, END) ? (t > K.avis ? 0x35d39a : 0xff4d61) : 0x35d39a); c.children[1].material.emissive.copy(c.children[1].material.color); });
  HOOD.visible = t > K.llave && t < K.e3 + 2.4; THIEF.children[0].material.emissive?.set?.(0x000000);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.noera, K.noera + 1.3) || inn(t, K.p3, K.p3 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3 || inn(t, K.p2 - .3, K.e2 - .3); const fr = inn(t, K.noera - .3, K.e1 - .3); RAI.position.set(wide || fr ? 1 : -3, 0, wide || fr ? 1.2 : 1); RAI.rotation.y = wide || fr ? -.4 : .5;
  const no = inn(t, K.e1, K.p2 - .3); const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: no ? Math.sin(t * 10) * .35 : Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const Y = 1290;
  label(t, .3, K.p1 - .3, ['TU', 'WHATSAPP'], 540, 1060, 110);
  label(t, K.p1, K.cod - .2, ['"MÁNDAME', 'EL CÓDIGO"'], 540, Y, 96); label(t, K.cod, K.llave - .3, ['CÓDIGO DE', '6 NÚMEROS'], 540, Y, 100);
  label(t, K.llave, K.pide - .2, ['ES LA LLAVE', 'DE TU CUENTA'], 540, Y, 92); label(t, K.pide, K.noera - .3, ['PIDE DINERO', 'COMO SI FUERAS TÚ'], 540, Y, 84);
  label(t, K.noera, K.e1 - .3, ['A TU AMIGO YA SE', 'LA HABÍAN ROBADO'], 540, Y, 80);
  label(t, K.e1, K.p2 - .3, ['NO SE LO DES', 'A NADIE'], 540, Y, 100);
  label(t, K.p2, K.e2 - .3, ['¿Y SI LO', 'CONSIGUEN?'], 540, 1060, 104);
  label(t, K.e2, K.asi - .3, ['VERIFICACIÓN', 'EN DOS PASOS'], 540, Y, 96);
  label(t, K.asi, K.p3 - .3, ['SIN TU CLAVE', 'NO ENTRAN'], 540, Y, 100);
  label(t, K.p3, K.e3 - .3, ['¿YA TE LA', 'ROBARON?'], 540, Y, 104); label(t, K.e3, K.avis - .3, ['REGISTRA TU NÚMERO', 'OTRA VEZ'], 540, Y, 80);
  label(t, K.avis, K.felic - .3, ['AVISA A TUS', 'CONTACTOS'], 540, Y, 96);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Alguna vez intentaron robarte el WhatsApp?', ['Sí', 'No'], 1320);
}
