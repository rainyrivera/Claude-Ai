// ================= ESTILO D · EL CELULAR CARGANDO POR DENTRO =================
const DISC = 'Usa cargadores certificados · no lo cargues bajo la almohada';
const KEYS = ['cargador', 'corriente', 'batería', 'iones', 'litio', 'rápida', 'potencia', 'ochenta', 'cien', 'protección', 'calor', 'fresco', 'lámina', 'energía', 'directa'];
const KW = { cargar: T('cargar'), mitad: T('mitad'), pedacito: T('pedacito'), porque: PS(2), dentro: T('dentro'), primero: T('primero'), enchufe: T('enchufe'), fuerte: T('fuerte'), baja: T('baja'), directa: T('directa'), aguanta: T('aguanta'), segundo: T('segundo'), acuerdo: T('acuerdo'), rapida: T('rápida'), potencia: T('potencia'), normal: T('normal'), tercero: T('tercero'), bateria3: PS(14), lados: T('lados'), lamina: T('lámina'), iones: T('iones'), guardadas: T('guardadas'), energia: T('energía'), susc: T('suscríbete'), truco: T('truco'), vacia: T('vacía'), rapido: T('rápido'), ochenta1: T('ochenta'), poquito: T('poquito'), tanto: T('tanto'), cien2: T('cien', 2), proteccion: T('protección'), llenando: T('llenando'), enemigo: T('enemigo'), calor: T('calor'), usas2: T('usas', 2), almohada: T('almohada'), sol: T('sol'), desgasta: T('desgasta'), frenan: T('frenan'), caliente: T('caliente'), fresco: T('fresco'), bueno: T('bueno'), obsesiones: T('obsesiones'), coment: T('comentarios') };
room(0, 0, 22, 10, 12, '#b9d3f0'); counter(0, -3, 14, 4, 3, 0xc9a77c, 0xe9e3d6);
// ---------- celular (vista explotada) ----------
const PHN = add(new THREE.Group()); PHN.position.set(.6, 3.12, -2.6); PHN.rotation.y = -.25;
const phBody = rbox(1.7, .2, 3.3, .08, lp(0x1d2029, { roughness: .4 })); phBody.position.y = .1; PHN.add(phBody);
const SCREEN = texPlane(1.55, 3.1, 155, 310, () => {}); SCREEN.rotation.x = -Math.PI / 2; SCREEN.position.y = .21; PHN.add(SCREEN);
function drawScreen(pct, fast, hot) { const st = SCREEN.userData.tex, x = st.x, w = 155, h = 310; const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, hot ? '#6a1d1d' : '#13234a'); gr.addColorStop(1, hot ? '#c0392b' : '#2b5fd0'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '900 40px I'; x.fillText(Math.round(pct) + '%', w / 2, 150); x.strokeStyle = '#fff'; x.lineWidth = 4; rrp(x, 0, 38, 172, 72, 32, 6); x.stroke(); x.fillRect(110, 182, 6, 12); x.fillStyle = pct > 80 ? '#3ddc84' : pct < 20 ? '#ff4d4d' : '#ffd23a'; x.fillRect(42, 176, 64 * pct / 100, 24); if (fast) { x.font = '800 18px I'; x.fillStyle = '#ffd23a'; x.fillText('Carga rápida', w / 2, 236); } st.tx.needsUpdate = true; }
const INSIDE = new THREE.Group(); PHN.add(INSIDE); { const bat = box(1.4, .12, 2.2, lp(0x2b5fd0, { roughness: .5 })); bat.position.set(0, .14, .35); const lb = texPlane(1.2, .5, 240, 100, (x, w, h) => { x.fillStyle = '#fff'; x.font = '900 46px I'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BATERÍA', w / 2, h / 2); }); lb.rotation.x = -Math.PI / 2; lb.position.set(0, .21, .35); const brd = box(1.4, .06, .75, lp(0x1f8a4c)); brd.position.set(0, .12, -1.2); const chipP = box(.35, .08, .3, lp(0x22252c, { emissive: 0x3ddc84, emissiveIntensity: 0 })); chipP.position.set(.3, .18, -1.2); INSIDE.add(bat, lb, brd, chipP); INSIDE.userData.chip = chipP; }
// ---------- cargador (corte) y cable ----------
const CH = add(new THREE.Group()); CH.position.set(-3.6, 4.4, -4.6); { const sh = M(new THREE.BoxGeometry(1.2, 1.5, .9), lp(0xf4f4f4, { transparent: true, opacity: 1, roughness: .4 })); CH.add(sh); CH.userData.sh = sh; const coil = cyl(.3, .3, .5, lp(0xc8742a, { metalness: .5, roughness: .4 }), 16); coil.position.set(0, .2, 0); const core = box(.25, .8, .25, 0x5e6573); core.position.set(0, .2, 0); const brd = box(.9, .06, .6, lp(0x1f8a4c)); brd.position.y = -.45; CH.add(coil, core, brd); }
const OUT = add(texPlane(.9, 1.3, 90, 130, (x, w, h) => { x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, w, h, 12); x.fill(); })); OUT.position.set(-3.6, 4.4, -4.98);
const CPTS = [V(-3.6, 3.65, -4.4), V(-3.4, 3.05, -4.0), V(-1.5, 3.05, -3.6), V(.05, 3.12, -4.15)]; { for (let i = 0; i < CPTS.length - 1; i++) { const a = CPTS[i], b = CPTS[i + 1], d = b.clone().sub(a), L = d.length(); const c = cyl(.05, .05, L, 0xf4f4f4, 6); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); add(c); } }
const AC = parts(24, new THREE.MeshBasicMaterial({ color: 0xff8a00 }), .08), DC = parts(30, new THREE.MeshBasicMaterial({ color: 0x3ddc84 }), .07), HS = parts(10, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .09);
// ---------- batería gigante en corte (zona B) ----------
const BX = 22; room(BX, 0, 22, 10, 12, "#b9d3f0"); counter(BX, -3, 12, 4, 3, 0xc9a77c, 0xe9e3d6);
const BAT = add(new THREE.Group()); BAT.position.set(BX, 3, -2.6); { const shell = M(new THREE.BoxGeometry(6.4, 2.6, 2.4), lp(0x2b5fd0, { transparent: true, opacity: .18, depthWrite: false })); shell.position.y = 1.3; const an = box(2.6, 2.2, 2, lp(0x4a4f5c, { roughness: .8 })); an.position.set(-1.6, 1.3, 0); const ca = box(2.6, 2.2, 2, lp(0x3a7bd5, { roughness: .6 })); ca.position.set(1.6, 1.3, 0); const sep = box(.08, 2.4, 2.2, lp(0xffffff, { transparent: true, opacity: .85 })); sep.position.set(0, 1.3, 0); BAT.add(shell, an, ca, sep); BAT.userData.sep = sep; const mk2 = (s, x) => { const p = texPlane(1.6, .5, 320, 100, (c, w, h) => { c.fillStyle = '#fff'; c.font = '900 52px I'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, w / 2, h / 2); }); p.position.set(x, 2.75, 1.05); BAT.add(p); }; mk2('LADO −', -1.6); mk2('LADO +', 1.6); }
const IONS = []; for (let i = 0; i < 26; i++) { const o = sph(.14, lp(0x3ddc84, { emissive: 0x1a8040, emissiveIntensity: .7 }), 10); add(o); IONS.push(o); }
const HEAT = parts(18, new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: .8 }), .09);
// almohada y sol
const PILLOW = add(rbox(3.2, .7, 2.2, .3, lp(0xf6f2ea, { roughness: .9 })));
const SUN = add(new THREE.Group()); { const s = sph(.8, lp(0xffc23a, { emissive: 0xff9a00, emissiveIntensity: .8 }), 20); SUN.add(s); for (let i = 0; i < 10; i++) { const r = box(.12, .5, .08, lp(0xffb020, { emissive: 0xff8800 })); const h = new THREE.Group(); h.rotation.z = i * .628; r.position.y = 1.2; h.add(r); SUN.add(h); } } SUN.position.set(2.8, 6.4, -3.5);
const FAN = add(new THREE.Group()); { const r = M(new THREE.TorusGeometry(.7, .06, 6, 24), lp(0x4aa8ff)); const bl = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = box(.22, .6, .03, 0xffffff); b.position.y = .3; const h = new THREE.Group(); h.rotation.z = i * 2.09; h.add(b); bl.add(h); } FAN.add(r, bl); FAN.userData.bl = bl; const st = cyl(.06, .06, 1.2, 0x9aa0aa); st.position.y = -1.2; FAN.add(st); } FAN.position.set(-2.4, 5, -3.6);
// ---------- tomas ----------
const PHC = V(.6, 3.2, -2.6);
SHOTS = [
  [0, PS(1), [3.5, 8, 6], [2.5, 7.5, 4.5], [-.6, 3.6, -3], [-.4, 3.4, -2.8]],
  [PS(1), PS(3), [1, 7.6, 1.6], [.8, 7, 1.1], [.6, 3.1, -2.5], [.6, 3.1, -2.5]],
  [PS(3), PS(4), [2.8, 6.8, 3.6], [2.2, 6, 2.8], [.6, 3.4, -2.6], [.6, 3.4, -2.6]],
  [PS(4), PS(8), [-1.2, 5.4, 1.6], [-1.8, 5.2, .9], [-3.4, 4.2, -4.4], [-3.4, 4.1, -4.4]],
  [PS(8), PS(13), [1.5, 8.5, 5.5], [0, 8, 4.8], [-1.4, 3.6, -3.4], [-1.2, 3.6, -3.4]],
  [PS(13), PS(15), [1.6, 6.4, 1.2], [1.2, 6, .6], [.6, 3.4, -2.6], [.6, 3.4, -2.6]],
  [PS(15), PS(18), [BX, 7, 16], [BX + .8, 6.6, 14.5], [BX, 4.6, -2.6], [BX + .2, 4.6, -2.6]],
  [PS(18), PS(20), [BX - 4, 8.5, 16], [BX + 4, 8.5, 16], [BX, 4.3, -2.6], [BX, 4.3, -2.6]],
  [PS(20), PS(24), [2.2, 9, 4.2], [1.6, 9.4, 3.6], [.6, 3.2, -2.6], [.6, 3.2, -2.6]],
  [PS(24), PS(26), [3.2, 7.6, 3.6], [2.6, 7.2, 3], [.6, 3.4, -2.8], [.6, 3.4, -2.8]],
  [PS(26), PS(31), [3, 7.2, 4.8], [2.2, 6.8, 3.8], [.8, 4, -2.8], [.8, 4, -2.8]],
  [PS(31), END, [-1, 7, 5.5], [1, 7.6, 6.5], [-.4, 3.8, -3], [-.4, 3.8, -3]]
];
SHAKE = [[KW.calor - .1, KW.calor + .5, .05]];
function along(pts, ph) { const segs = pts.length - 1, f = ph * segs, k = Math.min(segs - 1, Math.floor(f)), u = f - k; return pts[k].clone().lerp(pts[k + 1], u); }
function pctAt(t) { if (t < KW.cargar) return 12; if (t < PS(20)) return lerp(12, 55, clamp(P(t, KW.cargar, KW.pedacito - KW.cargar))); if (t < PS(22)) return lerp(10, 78, eout(P(t, PS(20), PS(22) - PS(20)))); if (t < PS(24)) return lerp(80, 99, P(t, PS(22), PS(24) - PS(22))); if (t < PS(31)) return 100; return 80; }
function animWorld(t) {
  sunAt(t >= PS(15) && t < PS(20) ? BX : 0, 0, -2, 14);
  const pct = pctAt(t), hot = inn(t, KW.calor - .2, PS(31)); drawScreen(pct, inn(t, KW.rapida - .2, KW.normal) || inn(t, PS(20), PS(22)), hot);
  // vista explotada: la pantalla y el cuerpo se separan para ver adentro
  const ex = (inn(t, KW.dentro - .3, PS(4)) || inn(t, PS(13), PS(15)) || inn(t, PS(20), PS(26))) ? 1 : 0; const kx = eio(P(t, ex ? Math.max(KW.dentro - .3, [KW.dentro - .3, PS(13), PS(20)].filter(a => a <= t).pop()) : [PS(4), PS(15), PS(26)].filter(a => a <= t).pop() || 0, .6)); const lift = ex ? kx : 1 - kx;
  SCREEN.position.y = .33 + lift * .9; phBody.position.y = .1 + lift * .75; phBody.material.transparent = true; phBody.material.opacity = 1 - lift * .8; INSIDE.visible = lift > .05;
  INSIDE.userData.chip.material.emissiveIntensity = inn(t, KW.proteccion - .3, PS(26)) ? .6 + .4 * Math.sin(t * 10) : inn(t, KW.acuerdo - .4, PS(13)) ? .5 : 0;
  // cargador transparente cuando se explica
  CH.userData.sh.material.opacity = inn(t, KW.primero - .2, PS(8)) ? .25 : 1;
  // corriente: alterna (naranja, zigzag) entra; directa (verde) sale al celular
  const curOn = t > KW.cargar - .2 && !(t > KW.llenando - 1 && t < PS(26)) && t < PS(31);
  AC.visible = inn(t, KW.enchufe - .3, PS(8)); for (let i = 0; i < 24; i++) { const ph = (t * .8 + i / 24) % 1; setP(AC, i, -3.6 + Math.sin(ph * 40) * .25, 4.4, -4.95 + ph * .5, AC.visible, 1); } AC.instanceMatrix.needsUpdate = true;
  const dcN = t > PS(22) && t < PS(24) ? Math.round(lerp(30, 6, P(t, PS(22), 3))) : 30; DC.visible = curOn && !(t >= PS(15) && t < PS(20)); for (let i = 0; i < 30; i++) { const p = along(CPTS, (t * (inn(t, KW.rapida, KW.normal) ? .9 : .45) + i / 30) % 1); setP(DC, i, p.x, p.y + .06, p.z, DC.visible && i < dcN, 1); } DC.instanceMatrix.needsUpdate = true;
  // negociación cargador ↔ celular
  HS.visible = inn(t, KW.acuerdo - .4, PS(13)); for (let i = 0; i < 10; i++) { const ph = (t * .7 + i / 10) % 1, back = i % 2; const p = along(back ? CPTS.slice().reverse() : CPTS, ph); setP(HS, i, p.x, p.y + .35, p.z, HS.visible, 1.2); } HS.instanceMatrix.needsUpdate = true;
  // iones de litio: pasan del lado + al lado − al cargar
  const ionOn = inn(t, KW.iones - .4, PS(20)); const kI = clamp(P(t, KW.iones, KW.energia - KW.iones)); IONS.forEach((o, i) => { o.visible = ionOn || inn(t, KW.lados - .2, PS(20)); const share = i / IONS.length < (ionOn ? kI : 0); const yy = .5 + (i % 6) * .35, zz = -.8 + Math.floor(i / 6) * .4; const tx = share ? -1.6 + ((i * .37) % 1 - .5) * 2.2 : 1.6 + ((i * .53) % 1 - .5) * 2.2; o.position.set(BX + tx, 3 + yy, -2.6 + zz + .2); });
  BAT.userData.sep.material.emissive = new THREE.Color(0xffffff); BAT.userData.sep.material.emissiveIntensity = inn(t, KW.lamina - .2, PS(16)) ? .6 : 0;
  // calor: almohada, sol, partículas
  const pil = inn(t, KW.almohada - .3, KW.sol - .2); PILLOW.visible = pil; PILLOW.position.set(.6, 3.5 + (1 - eout(P(t, KW.almohada - .3, .4))) * 1.5, -2.6);
  pop(SUN, t, KW.sol - .3, .4, PS(30)); SUN.rotation.z = t * .6;
  HEAT.visible = hot; for (let i = 0; i < 18; i++) { const ph = (t * .6 + i / 18) % 1; setP(HEAT, i, .6 + Math.cos(i * 2.1) * .7, 3.4 + ph * 1.6, -2.6 + Math.sin(i * 2.1) * 1.2, hot, 1 - ph * .5); } HEAT.instanceMatrix.needsUpdate = true;
  pop(FAN, t, KW.fresco - .4, .4); FAN.userData.bl.rotation.z = t * 12;
}
function batIcon(t, a, b, x, y) { if (t < a || t > b) return; const k = eback(P(t, a, .3)), pct = pctAt(t); g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = 'rgba(28,32,44,.88)'; rrp(g, 0, -170, -60, 340, 120, 24); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 6; rrp(g, 0, -140, -32, 180, 64, 10); g.stroke(); g.fillStyle = '#fff'; g.fillRect(42, -14, 10, 28); g.fillStyle = pct >= 80 ? '#3ddc84' : '#ffd23a'; g.fillRect(-134, -26, 168 * pct / 100, 52); g.font = '900 46px I'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(Math.round(pct) + '%', 66, 2); g.restore(); }
function overlay2d(t) {
  batIcon(t, KW.cargar - .2, PS(3), 540, 520); batIcon(t, PS(20), PS(24) + 1, 540, 520);
  label(t, KW.primero - .2, PS(5) + .5, ['CARGADOR'], 540, 1080, 96);
  chip(t, KW.baja - .2, PS(8), 'ALTERNA → DIRECTA', '', 540, 520, 46);
  label(t, KW.acuerdo - .3, PS(10), ['SE PONEN', 'DE ACUERDO'], 540, 1100);
  chip(t, KW.rapida - .3, PS(11), 'CARGA RÁPIDA', '', 540, 520, 50); chip(t, PS(11), PS(13), 'CARGA NORMAL', '', 540, 520, 50);
  label(t, KW.bateria3 - .2, PS(15) + .4, ['BATERÍA'], 540, 1080, 96);
  label(t, KW.lamina - .4, PS(16), ['LÁMINA', 'SEPARADORA'], 540, 1100);
  label(t, KW.iones - .2, PS(17) + .6, ['IONES', 'DE LITIO'], 540, 1100);
  label(t, KW.susc - .1, PS(19), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.vacia - .2, PS(22), ['MUCHA', 'CORRIENTE'], 540, 1100);
  label(t, KW.ochenta1 - .2, PS(24), ['80% →', 'MÁS LENTO'], 540, 1100);
  label(t, KW.proteccion - .3, PS(26), ['CIRCUITO DE', 'PROTECCIÓN'], 540, 1100, 76);
  label(t, KW.calor - .2, PS(28), ['¡EL CALOR!'], 540, 1080, 104);
  chip(t, KW.frenan - .3, PS(31), 'CALIENTE → FRENA EN 80%', '', 540, 520, 46);
  const tips = [[KW.fresco, 'LUGAR FRESCO'], [KW.bueno, 'CARGADOR BUENO'], [KW.obsesiones, 'NO SIEMPRE AL 100%']]; tips.forEach(([a, s], i) => pill(t, a - .3, PS(35), 540, 1300 + i * 86, s, [C.blue, C.amber, C.green][i], 'check', 34));
  question(t, KW.coment, '¿Cómo lo cargas tú?', ['Toda la noche', 'Lo quito al 100', 'Cuando me acuerdo'], 1320);
}
