// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — El microondas por dentro
import * as THREE from 'three';

const W = 1080, H = 1920, END = 110.2;   // END = última palabra + ~4,2 s (cierre 3,7 s)
const CTA_ST = END - 3.7;
const RS = .72;                           // escala del render 3D (los textos van a resolución completa)
const BRAND = 'Así funciona con Rai';
const YT = new URLSearchParams(location.search).get('cta') === 'yt';
const CTA = YT ? { big: '¡SUSCRÍBETE!', btn: 'SUSCRIBIRSE', col: '#ff2d3d', bw: 560 } : { big: '¡SÍGUEME!', btn: '+ SEGUIR', col: '#3d7bff', bw: 420 };
const MASCOT = new Image(); MASCOT.src = 'mascota.png'; await new Promise(r => { MASCOT.onload = r; MASCOT.onerror = r; });
const TIM = await (await fetch('timing.json')).json();
const WORDS = TIM.words, PH = TIM.phrases;
await Promise.all(['500 20px M', '800 20px M', '900 20px M', '500 20px I', '600 20px I', '700 20px I', '800 20px I', '900 20px I'].map(f => document.fonts.load(f)));

// ---------- utilidades ----------
const C = { amber: '#ffb020', red: '#ff4d4d', blue: '#4aa8ff', green: '#3ddc84', white: '#ffffff', purple: '#a98bff' };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const P = (t, a, d) => clamp((t - a) / d);
const eout = x => 1 - Math.pow(1 - x, 3);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eback = x => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const norm = s => s.toLowerCase().replace(/[¿?¡!.,:…;"«»]/g, '');
const T = (w, n = 1) => { let k = 0; for (const x of WORDS) if (norm(x.w) === norm(w) && ++k === n) return x.s; throw new Error('word ' + w); };
const PS = i => PH[i].s, PE = i => PH[i].e;
const inn = (t, a, b) => t >= a && t < b;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function rrp(x, c, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return { c, x: c.getContext('2d'), tx }; }

// ---------- renderer: día, low-poly limpio ----------
const glc = document.getElementById('gl'), out = document.getElementById('out'), g = out.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(Math.round(W * RS), Math.round(H * RS), false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
{ const s = canvasTex(4, 256), x = s.x, gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5fa8e8'); gr.addColorStop(.6, '#a9d6f5'); gr.addColorStop(1, '#e3f1fb'); x.fillStyle = gr; x.fillRect(0, 0, 4, 256); s.tx.needsUpdate = true; scene.background = s.tx; }
scene.fog = new THREE.Fog(0xcfe7f7, 40, 130);
const cam = new THREE.PerspectiveCamera(42, W / H, .05, 400);
const hemi = new THREE.HemisphereLight(0xdcefff, 0x8a9a6a, 1.25); scene.add(hemi);
const sunL = new THREE.DirectionalLight(0xfff1d6, 2.7); sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024); sunL.shadow.bias = -.0004; sunL.shadow.normalBias = .03;
Object.assign(sunL.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80 }); sunL.position.set(9, 22, 12); scene.add(sunL, sunL.target);
function sunAt(x, y, z, r = 16) { sunL.position.set(x + 9, y + 22, z + 12); sunL.target.position.set(x, y, z); Object.assign(sunL.shadow.camera, { left: -r, right: r, top: r, bottom: -r }); sunL.shadow.camera.updateProjectionMatrix(); }

// ---------- primitivas ----------
const lp = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .82, ...o });
const add = (o, p = scene) => { p.add(o); return o; };
function M(geo, m, cast = true) { const o = new THREE.Mesh(geo, m); o.castShadow = cast; o.receiveShadow = true; return o; }
const box = (x, y, z, m) => M(new THREE.BoxGeometry(x, y, z), m.isMaterial ? m : lp(m));
const cyl = (r1, r2, h, m, s = 24) => M(new THREE.CylinderGeometry(r1, r2, h, s), m.isMaterial ? m : lp(m));
const sph = (r, m, s = 20) => M(new THREE.SphereGeometry(r, s, s), m.isMaterial ? m : lp(m));
function at(o, x, y, z) { o.position.set(x, y, z); return o; }
function rbox(x, y, z, r, m) {
  const s = new THREE.Shape(), w = x / 2 - r, h = y / 2 - r;
  s.moveTo(-w, -y / 2); s.lineTo(w, -y / 2); s.quadraticCurveTo(x / 2, -y / 2, x / 2, -h); s.lineTo(x / 2, h); s.quadraticCurveTo(x / 2, y / 2, w, y / 2); s.lineTo(-w, y / 2); s.quadraticCurveTo(-x / 2, y / 2, -x / 2, h); s.lineTo(-x / 2, -h); s.quadraticCurveTo(-x / 2, -y / 2, -w, -y / 2);
  const gm = new THREE.ExtrudeGeometry(s, { depth: Math.max(.01, z - r * 2), bevelEnabled: true, bevelThickness: r, bevelSize: r * .6, bevelSegments: 3, curveSegments: 6 }); gm.center(); return M(gm, m.isMaterial ? m : lp(m));
}
function texPlane(w, h, cw, ch, draw, basic = true) { const t = canvasTex(cw, ch); draw(t.x, cw, ch); t.tx.needsUpdate = true; const m = basic ? new THREE.MeshBasicMaterial({ map: t.tx, transparent: true, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: t.tx, roughness: .8 }); const o = M(new THREE.PlaneGeometry(w, h), m, false); o.userData.tex = t; return o; }
// aparición con rebote (escala 0→1) — todo depende solo de t
function pop(o, t, a, d = .45, b = 1e9) { if (!o.userData.s0) o.userData.s0 = o.scale.clone(); const k = eback(P(t, a, d)) * (1 - eout(P(t, b, .3))); o.visible = t >= a && t < b + .3; o.scale.copy(o.userData.s0).multiplyScalar(Math.max(.001, k)); }
function drop(o, t, a, y0, y1, d = .5) { o.visible = t >= a; const k = P(t, a, d); const b = k < 1 ? k * k : 1; o.position.y = lerp(y0, y1, b) + (k >= 1 ? Math.sin(P(t, a + d, .25) * Math.PI) * .06 * (1 - P(t, a + d, .25)) : 0); }

// ---------- mundo base ----------
const grassM = lp(0x7cc46a); const ground = add(M(new THREE.PlaneGeometry(400, 400), grassM)); ground.rotation.x = -Math.PI / 2; ground.position.y = -.01;
const clouds = []; for (let i = 0; i < 14; i++) { const c = new THREE.Group(); for (let k = 0; k < 6; k++) { const s = M(new THREE.SphereGeometry(1.3 + rnd() * 1.2, 10, 8), lp(0xffffff, { roughness: 1 }), false); s.position.set(k * 1.6 - 4, rnd() * .9, rnd() * 1.2); s.scale.y = .7; c.add(s); } c.position.set(-80 + i * 12, 26 + rnd() * 12, -55 - rnd() * 30); c.userData.v = .25 + rnd() * .35; scene.add(c); clouds.push(c); }
function cloudsAt(t) { clouds.forEach((c, i) => { c.position.x = ((-80 + i * 12 + t * c.userData.v + 160) % 170) - 85; }); }
function road(x, z, len, rot = 0, w = 6) { const gr = add(new THREE.Group()); const r = M(new THREE.PlaneGeometry(len, w), lp(0x3a3d44)); r.rotation.x = -Math.PI / 2; gr.add(r); for (let i = -len / 2 + 2; i < len / 2; i += 4) { const d = M(new THREE.PlaneGeometry(2, .18), lp(0xf2f2f2), false); d.rotation.x = -Math.PI / 2; d.position.set(i, .01, 0); gr.add(d); } const sw = M(new THREE.BoxGeometry(len, .15, 1.4), lp(0xb8bcc4)); sw.position.set(0, .07, w / 2 + .7); gr.add(sw); gr.position.set(x, .01, z); gr.rotation.y = rot; return gr; }
function building(x, z, w, d, fl, col = 0xe8d7b0, opt = {}) {
  const gr = add(new THREE.Group()); const fh = 1.15, h = fl * fh; const b = box(w, h, d, col); b.position.y = h / 2; gr.add(b);
  const top = box(w + .12, .14, d + .12, 0xcfc6b2); top.position.y = h + .07; gr.add(top);
  const wm = lp(0x23406e, { roughness: .35 }), fm = lp(0xf4f4f0);
  const nx = Math.max(1, Math.floor(w / 1.1)); for (let f = 0; f < fl; f++) for (let i = 0; i < nx; i++) { const xx = -w / 2 + (i + .5) * w / nx; for (const s of [1]) { const fr = box(.56, .7, .05, fm); fr.position.set(xx, f * fh + .65, d / 2 + .02); const gl = box(.46, .6, .04, wm); gl.position.set(xx, f * fh + .65, d / 2 + .05); gr.add(fr, gl); } }
  gr.position.set(x, 0, z); if (opt.rot) gr.rotation.y = opt.rot; return gr;
}
function tree(x, z, s = 1) { const tr = add(new THREE.Group()); const tk = cyl(.12 * s, .16 * s, 1.2 * s, 0x7a5230, 6); tk.position.y = .6 * s; const cr = M(new THREE.IcosahedronGeometry(.9 * s, 0), lp(0x4f9a3e, { flatShading: true })); cr.position.y = 1.7 * s; tr.add(tk, cr); tr.position.set(x, 0, z); return tr; }

// ---------- cámara: tomas + desenfoque en los cambios ----------
let SHOTS = [], BLURS = [], SHAKE = [];
function camAt(t) {
  const s = SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1]; const k = eio(clamp((t - s[0]) / (Math.min(s[1], END) - s[0])));
  cam.position.copy(V(...s[2]).lerp(V(...s[3]), k)); cam.fov = s[6] || 42; cam.updateProjectionMatrix(); cam.lookAt(V(...s[4]).lerp(V(...s[5]), k));
  for (const [a, b, amp] of SHAKE) if (inn(t, a, b)) { const q = (amp || .08) * (1 - P(t, a, b - a)); cam.position.x += Math.sin(t * 61) * q; cam.position.y += Math.sin(t * 47) * q * .7; }
}
function blurAt(t) { let b = 0; for (const c of BLURS) { const d = Math.abs(t - c); if (d < .32) b = Math.max(b, 22 * (1 - d / .32)); } for (const s of SHOTS) { const d = Math.abs(t - s[0]); if (s[0] > 0 && d < .28 && !s[7]) b = Math.max(b, 18 * (1 - d / .28)); } return b; }
const proj = v => { const p = v.clone().project(cam); return { x: (p.x * .5 + .5) * W, y: (-p.y * .5 + .5) * H, ok: p.z < 1 }; };

// ---------- capa 2D: píldoras, palabras golpe, tarjetas ----------
function icon(x, y, kind, col) {
  g.save(); g.translate(x, y); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 4.5; g.lineCap = 'round'; g.lineJoin = 'round';
  if (kind === 'check') { g.beginPath(); g.moveTo(-9, 0); g.lineTo(-3, 7); g.lineTo(10, -8); g.stroke(); }
  else if (kind === 'x') { g.beginPath(); g.moveTo(-8, -8); g.lineTo(8, 8); g.moveTo(8, -8); g.lineTo(-8, 8); g.stroke(); }
  else if (kind === 'warn') { g.beginPath(); g.moveTo(0, -11); g.lineTo(11, 9); g.lineTo(-11, 9); g.closePath(); g.fill(); g.fillStyle = '#16161c'; g.fillRect(-1.6, -4, 3.2, 7); g.fillRect(-1.6, 5, 3.2, 2.6); }
  else if (kind === 'arrow') { g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.moveTo(3, -6); g.lineTo(9, 0); g.lineTo(3, 6); g.stroke(); }
  else if (kind === 'clock') { g.beginPath(); g.arc(0, 0, 10, 0, 6.29); g.stroke(); g.beginPath(); g.moveTo(0, -6); g.lineTo(0, 0); g.lineTo(5, 3); g.stroke(); }
  else if (kind === 'star') { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4.5 : 11, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); }
  else if (kind === 'quote') { g.font = '900 30px I'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('»', 0, 0); }
  else if (kind === 'mic') { g.beginPath(); rrp(g, 0, -5, -11, 10, 15, 5); g.fill(); g.beginPath(); g.arc(0, 1, 9, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(0, 10); g.lineTo(0, 13); g.stroke(); }
  else { g.beginPath(); g.arc(0, 0, 7, 0, 6.29); g.fill(); }
  g.restore();
}
// píldora oscura con borde de color: [a,b) visible, (x,y) centro, o anclada a un Vector3
function pill(t, a, b, x, y, text, col = C.amber, ic = 'dot', size = 36) {
  if (!inn(t, a, b + .25)) return; let X = x, Y = y; if (x && x.isVector3) { const p = proj(x); if (!p.ok) return; X = p.x; Y = p.y + (y || 0); }
  const k = Math.max(.001, eback(P(t, a, .35))) * (1 - eout(P(t, b, .25)));
  g.save(); g.font = `800 ${size}px I`; const tw = g.measureText(text).width, iw = ic ? size * 1.05 : 0, w = tw + iw + size * 1.3, h = size * 1.75;
  X = clamp(X, w / 2 + 30, W - w / 2 - 30); Y = clamp(Y, 380, 1640);
  g.translate(X, Y); g.scale(k, k); g.globalAlpha = clamp(P(t, a, .12));
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = 'rgba(20,20,26,.9)'; rrp(g, 0, -w / 2, -h / 2, w, h, 14); g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = col; g.stroke();
  if (ic) icon(-w / 2 + size * .65 + iw * .3, 0, ic, col);
  g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, -w / 2 + size * .65 + iw, 2); g.restore();
}
// palabra golpe grande: parts = [[texto, color], ...]
function punch(t, a, b, parts, x = 540, y = 1180, o = {}) {
  if (!inn(t, a, b + .2)) return; const size = o.size || 120; const k = Math.max(.001, eback(P(t, a, .3))) * (1 - eout(P(t, b, .2)));
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(k * (o.stamp ? lerp(1.6, 1, eout(P(t, a, .25))) : 1), k * (o.stamp ? lerp(1.6, 1, eout(P(t, a, .25))) : 1));
  g.font = `900 ${size}px I`; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const ws = parts.map(p => g.measureText(p[0]).width), sp = size * .25, tw = ws.reduce((s, v) => s + v, 0) + sp * (parts.length - 1);
  if (o.stamp) { g.lineWidth = 10; g.strokeStyle = o.stamp; g.fillStyle = hexA(o.stamp, .92); rrp(g, 0, -tw / 2 - 40, -size * .72, tw + 80, size * 1.44, 18); g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 6; rrp(g, 0, -tw / 2 - 28, -size * .6, tw + 56, size * 1.2, 12); g.stroke(); }
  let cx = -tw / 2; parts.forEach((p, i) => { g.textAlign = 'left'; if (!o.stamp) { g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 20; g.shadowOffsetY = 8; g.lineWidth = size * .16; g.strokeStyle = 'rgba(18,20,34,.9)'; g.strokeText(p[0], cx, 4); g.shadowColor = 'transparent'; } g.fillStyle = p[1]; g.fillText(p[0], cx, 4); cx += ws[i] + sp; });
  g.restore();
}
const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
// panel oscuro con título (explicaciones)
function panel(t, a, b, x, y, w, h, title, tcol, body) {
  if (!inn(t, a, b + .25)) return; const k = eout(P(t, a, .35)) * (1 - eout(P(t, b, .25)));
  g.save(); g.globalAlpha = k; g.translate(x, y + (1 - k) * 40); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; g.fillStyle = 'rgba(14,16,24,.9)'; rrp(g, 0, -w / 2, -h / 2, w, h, 22); g.fill(); g.shadowColor = 'transparent';
  if (title) { g.font = '800 30px I'; g.fillStyle = tcol || C.amber; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(title, -w / 2 + 30, -h / 2 + 42); }
  body(g, w, h, P(t, a, 1e-9)); g.restore();
}
// tarjeta de papel (documentos)
function paper(t, a, b, x, y, w, h, body, rot = -.03) {
  if (!inn(t, a, b + .25)) return; const k = Math.max(.001, eback(P(t, a, .4))) * (1 - eout(P(t, b, .25)));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 26; g.shadowOffsetY = 10; g.fillStyle = '#fbf8ef'; rrp(g, 0, -w / 2, -h / 2, w, h, 10); g.fill(); g.shadowColor = 'transparent';
  body(g, w, h); g.restore();
}
// medidor tipo "TU BALCÓN AGUANTA 200 kg/m²"
function meter(t, a, b, x, y, label, value, col, fill = 1) {
  panel(t, a, b, x, y, 420, 150, null, null, (g, w, h) => {
    g.font = '700 22px I'; g.fillStyle = 'rgba(255,255,255,.7)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(label, -w / 2 + 24, -h / 2 + 34);
    g.font = '900 54px I'; g.fillStyle = col; g.fillText(value, -w / 2 + 24, 8);
    const f = clamp(fill) * eout(P(t, a + .2, .8)); g.fillStyle = 'rgba(255,255,255,.12)'; rrp(g, 0, -w / 2 + 24, h / 2 - 30, w - 48, 10, 5); g.fill();
    const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#3ddc84'); gr.addColorStop(.55, '#ffb020'); gr.addColorStop(1, '#ff4d4d'); g.fillStyle = gr; rrp(g, 0, -w / 2 + 24, h / 2 - 30, Math.max(10, (w - 48) * f), 10, 5); g.fill();
  });
}
// tarjeta final de pregunta con opciones
function question(t, a, q, opts, y = 1300) {
  if (t < a) return; const k = eout(P(t, a, .45));
  g.save(); g.globalAlpha = k; g.translate(540, y + (1 - k) * 60); const w = 900;
  g.font = '800 40px I'; const qh = 96;
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 28; g.fillStyle = '#ffffff'; rrp(g, 0, -w / 2, -qh / 2, w, qh, 26); g.fill(); g.shadowColor = 'transparent';
  g.fillStyle = '#4aa8ff'; g.beginPath(); g.arc(-w / 2 + 52, 0, 20, 0, 6.29); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 40, 12); g.lineTo(-w / 2 + 36, 26); g.lineTo(-w / 2 + 54, 16); g.fill();
  g.fillStyle = '#16161c'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(q, -w / 2 + 92, 2);
  g.font = '700 30px I'; let cx = -w / 2, cy = qh / 2 + 52;
  opts.forEach((o, i) => { const kk = eback(P(t, a + .35 + i * .22, .35)); const ow = g.measureText(o).width + 52; if (cx + ow > w / 2) { cx = -w / 2; cy += 76; } g.save(); g.translate(cx + ow / 2, cy); g.scale(Math.max(.001, kk), Math.max(.001, kk)); g.fillStyle = 'rgba(20,20,26,.92)'; rrp(g, 0, -ow / 2, -30, ow, 60, 30); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(o, 0, 2); g.restore(); cx += ow + 16; });
  g.restore();
}
// plumas/partículas ambientales en 2D (cayendo, girando)
function floaters(t, n = 14, col = 'rgba(255,255,255,.85)', kind = 'leaf') {
  for (let i = 0; i < n; i++) {
    const sp = 40 + (i * 37) % 50, x0 = (i * 211) % W, ph = i * 1.7; const y = ((t * sp + i * 271) % (H + 200)) - 100; const x = x0 + Math.sin(t * .8 + ph) * 60; const r = Math.sin(t * 1.3 + ph) * 1.2;
    g.save(); g.translate(x, y); g.rotate(r); g.globalAlpha = .75; g.fillStyle = col;
    if (kind === 'leaf') { g.beginPath(); g.ellipse(0, 0, 26, 7, 0, 0, 6.29); g.fill(); g.strokeStyle = 'rgba(120,120,130,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-24, 0); g.lineTo(24, 0); g.stroke(); }
    else if (kind === 'dust') { g.beginPath(); g.arc(0, 0, 4 + (i % 3) * 2, 0, 6.29); g.fill(); }
    else if (kind === 'drop') { g.beginPath(); g.moveTo(0, -12); g.quadraticCurveTo(10, 4, 0, 10); g.quadraticCurveTo(-10, 4, 0, -12); g.fill(); }
    g.restore();
  }
}
// cota / línea de medida
function dimLine(t, a, b, p0, p1, text, col = '#ffffff') { if (!inn(t, a, b)) return; const A = proj(p0), B = proj(p1); const k = eout(P(t, a, .4)); g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(lerp(A.x, B.x, k), lerp(A.y, B.y, k)); g.stroke(); g.font = '800 34px I'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; if (k > .9) g.fillText(text, (A.x + B.x) / 2 + 50, (A.y + B.y) / 2); g.restore(); }
// partículas instanciadas
function parts(n, c, r = .05, geo) { const m = new THREE.InstancedMesh(geo || new THREE.SphereGeometry(r, 6, 4), c.isMaterial ? c : new THREE.MeshBasicMaterial({ color: c }), n); m.frustumCulled = false; scene.add(m); return m; }
const tmp = new THREE.Object3D();
function setP(m, i, x, y, z, vis, s = 1, rot = 0) { tmp.position.set(x, y, z); tmp.rotation.set(rot, rot * .7, 0); tmp.scale.setScalar(vis ? s : .001); tmp.updateMatrix(); m.setMatrixAt(i, tmp.matrix); }
// ===== Estilo D: helpers de escenario =====
function tileTex(col, line, n = 8) { const s = canvasTex(256, 256), x = s.x; x.fillStyle = col; x.fillRect(0, 0, 256, 256); x.strokeStyle = line; x.lineWidth = 6; for (let i = 0; i <= n; i++) { const p = i * 256 / n; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, 256); x.stroke(); x.beginPath(); x.moveTo(0, p); x.lineTo(256, p); x.stroke(); } s.tx.needsUpdate = true; s.tx.wrapS = s.tx.wrapT = THREE.RepeatWrapping; return s.tx; }
// habitación: piso, pared de fondo con azulejos y pared lateral
function room(x, z, w = 16, d = 12, h = 9, wallCol = '#a8dcc4', lineCol = '#ffffff', floorCol = 0xf3b37a) {
  const gr = add(new THREE.Group()); const fl = box(w, .2, d, floorCol); fl.position.y = -.1; gr.add(fl);
  const tx = tileTex(wallCol, lineCol); tx.repeat.set(w / 4, h / 4); const bw = M(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, roughness: .8 })); bw.position.set(0, h / 2, -d / 2); gr.add(bw);
  const t2 = tileTex(wallCol, lineCol); t2.repeat.set(d / 4, h / 4); const sw = M(new THREE.PlaneGeometry(d, h), new THREE.MeshStandardMaterial({ map: t2, roughness: .8 })); sw.rotation.y = Math.PI / 2; sw.position.set(-w / 2, h / 2, 0); gr.add(sw);
  gr.position.set(x, 0, z); return gr; }
function counter(x, z, w = 10, d = 3, h = 3, top = 0xf2a65e, body = 0xe9e3d6) { const gr = add(new THREE.Group()); const b = box(w, h - .2, d, body); b.position.y = (h - .2) / 2; const tp = box(w + .2, .2, d + .2, top); tp.position.y = h - .1; gr.add(b, tp); gr.position.set(x, 0, z); return gr; }
// flecha 3D (cono + cilindro), apunta hacia +Y local
function arrow3d(col = 0xff3b30, s = 1) { const gr = new THREE.Group(); const m = lp(col, { emissive: col, emissiveIntensity: .25 }); const sh = M(new THREE.CylinderGeometry(.12, .12, .7, 10), m); sh.position.y = .35; const hd = M(new THREE.ConeGeometry(.3, .5, 12), m); hd.position.y = .95; gr.add(sh, hd); gr.scale.setScalar(s); return gr; }
// nube de vapor low-poly
function puff(s = 1) { const gr = new THREE.Group(); const m = lp(0xffffff, { roughness: 1, flatShading: true }); for (let i = 0; i < 5; i++) { const b = M(new THREE.IcosahedronGeometry(.35 + (i % 3) * .12, 0), m); b.position.set((i - 2) * .32, Math.sin(i * 2) * .12, Math.cos(i * 3) * .15); gr.add(b); } gr.scale.setScalar(s); return gr; }
function setOn(o, on) { o.visible = on; }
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

// ---------- Estilo D: subtítulo de UNA palabra en el centro ----------
const CAP_Y = typeof CAPY !== 'undefined' ? CAPY : 900, CAP_FS = 78;
const KEYW = typeof KEYS !== 'undefined' ? new Set(KEYS.map(norm)) : new Set();
function caption(t) {
  let i = -1; for (let k = 0; k < WORDS.length; k++) if (t >= WORDS[k].s - .03) i = k; if (i < 0) return;
  const w = WORDS[i], nx = WORDS[i + 1]; if (t > (nx ? Math.min(nx.s - .03, w.e + .5) : w.e + .6)) return;
  const txt = w.w.replace(/^[¿¡"«]+|[.,;:!?…"»]+$/g, ''); if (!txt) return; const s = norm(txt);
  const word = txt.charAt(0).toUpperCase() + txt.slice(1);
  const k = eback(P(t, w.s - .03, .16)); g.save(); g.translate(540, CAP_Y); g.scale(.75 + .25 * k, .75 + .25 * k);
  let fs = CAP_FS; g.font = `900 ${fs}px I`; const mw = g.measureText(word).width; if (mw > 900) { fs = Math.floor(fs * 900 / mw); g.font = `900 ${fs}px I`; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = fs * .2; g.strokeStyle = '#14161f'; g.strokeText(word, 0, 0);
  g.fillStyle = KEYW.has(s) ? '#ffd23a' : '#ffffff'; g.fillText(word, 0, 0); g.restore();
}
// rótulo amarillo itálico de 1–2 líneas (nombre de pieza)
function label(t, a, b, lines, x = 540, y = 1060, size = 84) {
  if (t < a || t > b) return; const k = eback(P(t, a, .3)), o = 1 - P(t, b - .25, .25);
  g.save(); g.globalAlpha = o; g.translate(x, y); g.rotate(-.06); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  lines.forEach((ln, i) => { let fs = size; g.font = `italic 900 ${fs}px I`; const mw = g.measureText(ln).width; if (mw > 940) { fs = Math.floor(fs * 940 / mw); g.font = `italic 900 ${fs}px I`; }
    const yy = (i - (lines.length - 1) / 2) * size * 1.0; g.lineWidth = fs * .22; g.strokeStyle = '#14161f'; g.strokeText(ln, 0, yy); g.fillStyle = '#ffc61a'; g.fillText(ln, 0, yy); });
  g.restore();
}
// chip oscuro de dato ("120 °C", "0 min")
function chip(t, a, b, big, small, x = 540, y = 560, size = 64) {
  if (t < a || t > b) return; const k = eback(P(t, a, .3)), o = 1 - P(t, b - .2, .2);
  g.save(); g.globalAlpha = o; g.translate(x, y); g.scale(k, k); g.font = `900 ${size}px I`; const w1 = g.measureText(big).width; g.font = `800 ${size * .45}px I`; const w2 = small ? g.measureText(small).width + 8 : 0;
  const W2 = w1 + w2 + 56, H2 = size * 1.5; g.fillStyle = 'rgba(28,32,44,.88)'; rrp(g, 0, -W2 / 2, -H2 / 2, W2, H2, 22); g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; g.stroke();
  g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#ffffff'; g.font = `900 ${size}px I`; g.fillText(big, -W2 / 2 + 28, 2); if (small) { g.font = `800 ${size * .45}px I`; g.fillStyle = '#c8ccd6'; g.fillText(small, -W2 / 2 + 28 + w1 + 8, size * .18); }
  g.restore();
}
// ---------- marca de agua, aviso y cierre ----------
function watermark(t) {
  g.save(); g.globalAlpha = .7 * (1 - P(t, CTA_ST, .3)); g.font = '800 34px M'; const w = g.measureText(BRAND).width;
  const x = W - 40 - w - 66, y = 130; g.fillStyle = 'rgba(10,14,28,.42)'; rrp(g, 0, x - 12, y - 29, w + 90, 58, 29); g.fill();
  g.save(); g.beginPath(); g.arc(x + 20, y, 22, 0, 6.29); g.clip(); g.drawImage(MASCOT, x - 2, y - 22, 44, 44); g.restore();
  g.fillStyle = '#ffffff'; g.textBaseline = 'middle'; g.fillText(BRAND, x + 52, y + 2); g.restore();
}
function disclaimer(t) { if (t >= CTA_ST) return; g.save(); g.font = '500 24px I'; g.fillStyle = 'rgba(255,255,255,.55)'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 6; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(typeof DISC === 'function' ? DISC(t) : DISC, 56, 1560); g.restore(); }
function followCTA(t) {
  const st = CTA_ST; if (t < st) return; const a = P(t, st, .3);
  g.save(); g.fillStyle = `rgba(6,10,24,${.72 * a})`; g.fillRect(0, 0, W, H);
  const k = eback(P(t, st + .05, .45)); g.translate(540, 820); g.scale(k, k);
  g.save(); g.beginPath(); g.arc(0, 0, 190, 0, 6.29); g.fillStyle = '#ffcc33'; g.fill(); g.beginPath(); g.arc(0, 0, 176, 0, 6.29); g.clip(); g.drawImage(MASCOT, -176, -176, 352, 352); g.restore();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  let fs = 128; g.font = `900 ${fs}px I`; const mw = g.measureText(CTA.big).width; if (mw > 940) { fs = Math.floor(fs * 940 / mw); g.font = `900 ${fs}px I`; }
  g.lineWidth = 20 * fs / 128; g.strokeStyle = 'rgba(18,20,34,.95)'; g.strokeText(CTA.big, 0, 330); g.fillStyle = '#ffffff'; g.fillText(CTA.big, 0, 330);
  g.font = '800 56px I'; g.fillStyle = '#ffb020'; g.fillText(BRAND, 0, 450);
  const pb = .5 + .5 * Math.sin((t - st) * 6), bw = CTA.bw; g.fillStyle = CTA.col; rrp(g, 0, -bw / 2, 520, bw, 104, 52); g.fill(); g.lineWidth = 6; g.strokeStyle = `rgba(255,255,255,${.4 + .4 * pb})`; g.stroke();
  g.font = '900 50px I'; g.fillStyle = '#ffffff'; g.fillText(CTA.btn, 0, 574);
  g.font = '600 36px I'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText('Más videos de cómo funcionan las cosas', 0, 700);
  g.restore();
}
// ---------- render ----------
function renderAt(t) {
  seed = 7 + Math.floor(t * 30) * 13;
  cloudsAt(t); camAt(t); animWorld(t);
  renderer.render(scene, cam);
  const b = blurAt(t); g.save(); if (b > .5) g.filter = `blur(${b.toFixed(1)}px)`; g.drawImage(glc, 0, 0, W, H); g.restore();
  const vg = g.createRadialGradient(540, 960, 700, 540, 960, 1350); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (t < CTA_ST) { overlay2d(t); caption(t); disclaimer(t); } watermark(t); followCTA(t);
  const fo = P(t, END - .3, .3); if (fo > 0) { g.fillStyle = `rgba(0,0,0,${fo})`; g.fillRect(0, 0, W, H); }
}
window.renderAt = renderAt; window.END = END;
window.frameJPG = (t, q = .92) => { renderAt(t); return out.toDataURL('image/jpeg', q).split(',')[1]; };
window.READY = true;
