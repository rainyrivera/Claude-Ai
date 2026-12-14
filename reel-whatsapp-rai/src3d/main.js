// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — x
import * as THREE from 'three';

const W = 1080, H = 1920, END = 75.4;   // END = última palabra + ~4,2 s (cierre 3,7 s)
const CTA_ST = END - 3.7;
const RS = .72;                           // escala del render 3D (los textos van a resolución completa)
const BRAND = 'Así funciona con Rai';
const YT = new URLSearchParams(location.search).get('cta') === 'yt';
const CTA = { big: '¡SÍGUEME!', btn: 'SEGUIR · SUSCRIBIRSE', col: '#ff2d3d', bw: 660 }; // un solo video para todas las redes (desde 2026-11-28)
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
