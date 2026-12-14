// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — x
import * as THREE from 'three';

const W = 1080, H = 1920, END = 78.2;   // END = última palabra + ~4,2 s (cierre 3,7 s)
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
// ================= RAI TÉCNICO · FREGADERO TAPADO (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · pon una cubeta antes de abrir el sifón';
const KEYS = ['fregadero', 'grasa', 'aceite', 'basura', 'rejilla', 'sifón', 'mugre', 'cubeta', 'caliente', 'jabón', 'semana', 'tubo'];
function Q(str, n = 1) { const ws = str.split(' ').map(norm); let c = 0; for (let i = 0; i + ws.length <= WORDS.length; i++) { let ok = true; for (let j = 0; j < ws.length; j++) if (norm(WORDS[i + j].w) !== ws[j]) { ok = false; break; } if (ok && ++c === n) return WORDS[i].s; } console.error('Q? ' + str); return 9999; }
const K = { p1: Q('Pero el agua empieza'), tap: Q('Ahí adentro se'), ace: Q('El aceite de'), enf: Q('Pero dentro del'), e1: Q('Entonces el aceite usado'), bot: Q('y lo botas'), p2: Q('Pero el agua sigue'), e2: Q('Entonces le pones'), rest: Q('y los restos van'), p3: Q('Pero el olor'), sif: Q('Debajo hay'), e3: Q('Entonces pones una cubeta'), desen: Q('lo desenroscas'), vuel: Q('y lo vuelves'), p4: Q('Pero cómo evitas'), e4: Q('Entonces una vez'), golpe: Q('y la dejas bajar'), felic: Q('Felicidades'), coment: Q('Dime en los') };
room(0, 0, 12, 9, 7, '#e9f0f4', '#ffffff', 0xc99a6e);
const SX = -.6, SZ = -3.5, BOT = 2.1, TOP = 3;
const STEEL = lp(0xc8ccd2, { metalness: .7, roughness: .3 });
// ---------- mueble + tope + fregadero ----------
{ const wood = lp(0x8a5a2c), top = lp(0x2a2d35, { roughness: .4 });
  [[-3, 1.5, -3.5, .1, 2.9, 2], [3, 1.5, -3.5, .1, 2.9, 2], [0, .1, -3.5, 6, .2, 2], [0, 1.5, -4.48, 6, 2.9, .05]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, wood); b.position.set(x, y, z); add(b); });
  // tope con hueco del fregadero
  [[-2.3, TOP, -3.5, 1.4, .12, 2], [1.4, TOP, -3.5, 3.2, .12, 2], [SX, TOP, -2.7, 2.2, .12, .4], [SX, TOP, -4.3, 2.2, .12, .4]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, top); b.position.set(x, y, z); add(b); });
  // fregadero
  [[SX, BOT, SZ, 2.2, .06, 1.2], [SX - 1.08, (BOT + TOP) / 2, SZ, .06, TOP - BOT, 1.2], [SX + 1.08, (BOT + TOP) / 2, SZ, .06, TOP - BOT, 1.2], [SX, (BOT + TOP) / 2, SZ - .58, 2.2, TOP - BOT, .06], [SX, (BOT + TOP) / 2, SZ + .58, 2.2, TOP - BOT, .06]].forEach(([x, y, z, w, h, d]) => { const b = box(w, h, d, STEEL); b.position.set(x, y, z); add(b); });
  const ring = M(new THREE.TorusGeometry(.17, .04, 8, 18), lp(0x6b7380, { metalness: .6 })); ring.rotation.x = Math.PI / 2; ring.position.set(SX, BOT + .04, SZ); add(ring);
  // llave
  const p1 = cyl(.07, .07, 1, STEEL, 10); p1.position.set(SX, TOP + .5, SZ - .75); add(p1); const p2 = cyl(.06, .06, .7, STEEL, 10); p2.rotation.x = Math.PI / 2; p2.position.set(SX, TOP + 1, SZ - .45); add(p2); }
// ---------- tubería transparente ----------
const GLASSM = lp(0xdff4ff, { transparent: true, opacity: .32, roughness: .1, depthWrite: false });
const PA = new THREE.CatmullRomCurve3([V(SX, BOT, SZ), V(SX, 1.6, SZ), V(SX, 1.25, SZ)]);
const PU = new THREE.CatmullRomCurve3([V(SX, 1.25, SZ), V(SX, .95, SZ), V(SX + .3, .72, SZ), V(SX + .6, .95, SZ), V(SX + .6, 1.25, SZ)]);
const PC = new THREE.CatmullRomCurve3([V(SX + .6, 1.25, SZ), V(SX + .6, 1.38, SZ - .2), V(SX + .6, 1.4, SZ - .5), V(SX + .6, 1.4, -4.48)]);
const TA = add(M(new THREE.TubeGeometry(PA, 8, .15, 12), GLASSM, false)), TC = add(M(new THREE.TubeGeometry(PC, 16, .15, 12), GLASSM, false));
const UG = add(new THREE.Group()); UG.add(M(new THREE.TubeGeometry(PU, 24, .15, 12), GLASSM, false));
[[SX, 1.25, SZ], [SX + .6, 1.25, SZ]].forEach(p => { const n = cyl(.19, .19, .12, lp(0xffffff), 14); n.position.set(...p); add(n); });
// grasa dentro del tubo + mugre en el sifón
const GREASE = []; for (let i = 0; i < 12; i++) { const g = add(sph(.11, lp(0xe8c24a, { roughness: .6 }), 10)); g.userData.u = i / 12; GREASE.push(g); }
const MUD = sph(.13, lp(0x4a3a20), 10); MUD.position.set(SX + .3, .76, SZ); UG.add(MUD);
const MUD2 = sph(.1, lp(0x4a3a20), 10); MUD2.position.set(SX + .12, .82, SZ); UG.add(MUD2);
// agua en el fregadero
const POOL = add(box(2.1, 1, 1.1, lp(0x5aa8f0, { transparent: true, opacity: .55, roughness: .1, depthWrite: false })));
const FOAM = parts(30, new THREE.MeshBasicMaterial({ color: 0xffffff }), .09);
const FLOW = parts(24, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .07);
const TAPW = parts(14, new THREE.MeshBasicMaterial({ color: 0x7cc6ff }), .05);
const OIL = parts(18, new THREE.MeshBasicMaterial({ color: 0xf2c23a }), .06);
const SMELL = parts(16, new THREE.MeshBasicMaterial({ color: 0x7ab648, transparent: true, opacity: .7 }), .09);
const STEAM = parts(14, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 }), .14);
// sartén, pote, zafacón, rejilla, restos, cubeta
const PAN = add(new THREE.Group()); { const d = cyl(.5, .42, .14, lp(0x2a2d35), 20); const h = box(.9, .06, .1, lp(0x1d1f25)); h.position.x = .8; PAN.add(d, h); }
const JAR = add(new THREE.Group()); { const j = cyl(.22, .22, .5, lp(0xbfe6ff, { transparent: true, opacity: .5 }), 14); const o = cyl(.2, .2, .1, lp(0xf2c23a), 14); o.position.y = -.12; JAR.add(j, o); JAR.userData.o = o; }
const BIN = add(new THREE.Group()); { const b = cyl(.55, .45, 1.3, lp(0x35a06a), 18); b.position.y = .65; const l = cyl(.58, .58, .08, lp(0x2a7a50), 18); l.position.y = 1.34; BIN.add(b, l); BIN.userData.l = l; } BIN.position.set(4.3, 0, -2.6);
const GRID = add(texPlane(.46, .46, 92, 92, (x, w, h) => { x.fillStyle = '#9aa3b0'; x.beginPath(); x.arc(46, 46, 45, 0, 7); x.fill(); x.fillStyle = '#2a2d35'; for (let i = 14; i < 84; i += 12) for (let j = 14; j < 84; j += 12) if ((i - 46) ** 2 + (j - 46) ** 2 < 1300) { x.beginPath(); x.arc(i, j, 3, 0, 7); x.fill(); } }));
GRID.rotation.x = -Math.PI / 2; GRID.position.set(SX, BOT + .07, SZ);
const SCRAPS = []; for (let i = 0; i < 8; i++) { const s = add(box(.12, .07, .1, lp([0xe0533d, 0x4caf50, 0xf5f0e0, 0xe9a23b][i % 4]))); s.userData.a = i * .8; SCRAPS.push(s); }
const BUCKET = add(cyl(.55, .45, .6, lp(0x3a7bd5), 18)); BUCKET.position.set(SX + .3, .3, SZ);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.45);
// ---------- tomas ----------
const WIDE = [[4.4, 5.2, 8.4], [3.8, 4.8, 7.2], [.4, 2.2, -3.2], [.4, 2.2, -3.2]], BASIN = [[.4, 5, -.8], [.2, 4.8, -1.4], [SX, 2.2, SZ], [SX, 2.2, SZ]], PIPE = [[1.9, 2.4, .9], [1.5, 2.2, .2], [SX + .2, 1.75, SZ], [SX + .2, 1.7, SZ]];
SHOTS = [
  [0, K.p1 - .3, ...WIDE],
  [K.p1 - .3, K.tap - .3, ...BASIN],
  [K.tap - .3, K.e1 - .3, ...PIPE],
  [K.e1 - .3, K.p2 - .3, [4.4, 4.8, 3.6], [4, 4.4, 2.8], [2, 2.2, -3], [2.6, 1.6, -2.8]],
  [K.p2 - .3, K.p3 - .3, ...BASIN],
  [K.p3 - .3, K.p4 - .3, ...PIPE],
  [K.p4 - .3, K.golpe - .3, ...BASIN],
  [K.golpe - .3, K.felic - .3, ...PIPE],
  [K.felic - .3, END, [3.8, 4.8, 7.2], [4.6, 5.4, 8.8], [.4, 2.2, -3.2], [.4, 2.2, -3.2]]
];
function animWorld(t) {
  sunAt(0, 0, -3, 12);
  // tapón: crece con el aceite, se lava con el agua caliente
  const clean = P(t, K.golpe + .2, 2.2); const clog = Math.min(1, P(t, K.p1 - 1, 3) * .6 + P(t, K.ace, 6) * .4) * (1 - clean);
  GREASE.forEach((g, i) => { const u = .25 + g.userData.u * .7; const p = PA.getPoint(Math.min(.99, u)); g.position.set(p.x + Math.sin(i * 2) * .06, p.y, p.z + Math.cos(i * 2) * .06); g.scale.setScalar(Math.max(.01, clog * (.7 + (i % 3) * .2))); g.visible = clog > .02; });
  // sifón: se baja, se limpia, se sube
  const down = P(t, K.desen - .3, .8) * (1 - P(t, K.vuel, .8)); UG.position.y = -.55 * down; const washed = t > K.desen + 1.2; MUD.visible = MUD2.visible = !washed && t > K.sif - 2; BUCKET.visible = inn(t, K.e3, K.p4);
  // agua estancada en el fregadero
  const slow = inn(t, K.p1, K.e2 + 1) || inn(t, K.p2, K.e2); const fill = inn(t, K.e4, K.golpe + 1.5) ? Math.min(1, P(t, K.e4 + .5, 2.5)) * (1 - P(t, K.golpe, 1.2)) : slow ? .35 * Math.min(1, P(t, K.p1, 2)) : 0;
  POOL.visible = fill > .02; POOL.scale.y = Math.max(.01, fill * .7); POOL.position.set(SX, BOT + .03 + fill * .35, SZ);
  for (let i = 0; i < 30; i++) { setP(FOAM, i, SX - .9 + (i % 10) * .2, BOT + .06 + fill * .7, SZ - .4 + Math.floor(i / 10) * .4, inn(t, K.e4 + 1.4, K.golpe + .8), .8 + Math.sin(i + t * 3) * .3); } FOAM.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) { const ph = (t * .6 + i / 14) % 1; setP(STEAM, i, SX + Math.sin(i * 3) * .6, BOT + .7 + ph * 1.6, SZ + Math.cos(i * 2) * .3, inn(t, K.e4 + 1, K.golpe + 1), .6 + ph); } STEAM.instanceMatrix.needsUpdate = true;
  // agua por el tubo
  const fast = t > K.golpe - .2 && t < K.felic + 9; const sp = fast ? 1.5 : .45 * (1 - clog * .8);
  for (let i = 0; i < 24; i++) { const u = (t * sp + i / 24) % 1; let p; if (u < .3) p = PA.getPoint(u / .3); else if (u < .65) { p = PU.getPoint((u - .3) / .35); p.y += UG.position.y; } else p = PC.getPoint((u - .65) / .35); setP(FLOW, i, p.x, p.y, p.z, down < .05 && (inn(t, 0, K.e3) || fast), 1); } FLOW.instanceMatrix.needsUpdate = true;
  // chorro de la llave
  const tapOn = t < K.p1 + 3 || inn(t, K.e4 + .3, K.e4 + 3.5);
  for (let i = 0; i < 14; i++) { const ph = (t * 2 + i / 14) % 1; setP(TAPW, i, SX, TOP + .95 - ph * (TOP + .95 - BOT - fill * .7), SZ - .12, tapOn, 1); } TAPW.instanceMatrix.needsUpdate = true;
  // olor
  for (let i = 0; i < 16; i++) { const ph = (t * .5 + i / 16) % 1; setP(SMELL, i, SX + Math.sin(ph * 9 + i) * .25, BOT + .2 + ph * 1.6, SZ + Math.cos(i) * .2, inn(t, K.p1 + 1.5, K.tap) || inn(t, K.p3 - .2, K.sif + 2), .7 + ph); } SMELL.instanceMatrix.needsUpdate = true;
  // sartén: echa aceite al fregadero; luego al pote
  const panA = inn(t, K.ace - .6, K.enf), panB = inn(t, K.e1, K.bot - .2); PAN.visible = panA || panB;
  if (panA) { PAN.position.set(SX + .6, TOP + .9, SZ); PAN.rotation.z = .7; } if (panB) { PAN.position.set(2.2, TOP + 1.1, -3.4); PAN.rotation.z = .7; }
  for (let i = 0; i < 18; i++) { const ph = (t * 1.6 + i / 18) % 1; const tx = panA ? SX + .25 : 1.85; setP(OIL, i, tx, TOP + .9 - ph * (panA ? 1.1 : .9), panA ? SZ : -3.4, panA || panB, 1); } OIL.instanceMatrix.needsUpdate = true;
  const jt = P(t, K.bot, 1.2); JAR.visible = inn(t, K.e1 - .2, K.p2); JAR.position.set(lerp(1.85, 4.3, jt), TOP + .25 + Math.sin(jt * Math.PI) * 1 - jt * 1.4, lerp(-3.4, -2.6, jt)); JAR.userData.o.scale.y = Math.min(1, P(t, K.e1 + .3, 1.5)) * 3 + .01;
  BIN.userData.l.rotation.x = inn(t, K.bot - .2, K.bot + 1.6) || inn(t, K.rest - .2, K.rest + 1.4) ? -1.2 : 0; BIN.userData.l.position.z = BIN.userData.l.rotation.x ? -.45 : 0;
  // rejilla y restos
  GRID.visible = t > K.e2 + .3;
  SCRAPS.forEach((s, i) => { const a = s.userData.a; let x = SX + Math.cos(a) * .5, y = BOT + .08, z = SZ + Math.sin(a) * .3, v = t > K.p2 - .3 && t < K.rest + 1.4;
    if (inn(t, K.p2 - .3, K.e2)) { const k = P(t, K.p2 + i * .25, .8); x = lerp(x, SX, k); z = lerp(z, SZ, k); y -= k * .5; v = k < .99; }
    else if (t > K.e2) { x = SX + Math.cos(a) * .12; z = SZ + Math.sin(a) * .12; y = BOT + .12; const k = P(t, K.rest, 1.2); x = lerp(x, 4.3, k); y = y + Math.sin(k * Math.PI) * 1.4 - k * .9; z = lerp(z, -2.6, k); }
    s.position.set(x, y, z); s.visible = v; });
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < K.p1 ? 'feliz' : inn(t, K.p1, K.p1 + 1.3) || inn(t, K.p3, K.p3 + 1) ? 'sorpresa' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const wide = t < K.p1 - .3 || t > K.felic - .3; RAI.position.set(wide ? 2.4 : -3.6, 0, wide ? -1.9 : -1.8); RAI.rotation.y = wide ? -.3 : .5;
  const cel = t > K.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < K.p1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  const LY = (inn(t, K.tap - .3, K.e1 - .3) || inn(t, K.p3 - .3, K.p4 - .3) || inn(t, K.golpe - .3, K.felic - .3)) ? 420 : 1060;
  label(t, .3, K.p1 - .3, ['FREGADERO', 'LISTO'], 540, 1060, 104);
  label(t, K.p1, K.tap - .2, ['BAJA LENTO', 'Y HUELE MAL'], 540, 1060, 100); label(t, K.tap, K.enf - .2, ['TAPÓN', 'DE GRASA'], 540, LY, 110); label(t, K.enf, K.e1 - .3, ['EN EL TUBO SE', 'PONE DURO'], 540, LY, 92);
  label(t, K.e1, K.p2 - .3, ['ACEITE USADO', 'A LA BASURA'], 540, 1060, 96);
  label(t, K.p2, K.e2 - .3, ['RESTOS DE', 'COMIDA'], 540, 1060, 104); label(t, K.e2, K.p3 - .3, ['PONLE UNA', 'REJILLA'], 540, 1060, 104);
  label(t, K.p3, K.sif - .2, ['SIGUE EL', 'OLOR'], 540, LY, 104); label(t, K.sif, K.e3 - .3, ['EL SIFÓN', '(TUBO EN U)'], 540, LY, 100);
  label(t, K.e3, K.p4 - .3, ['CUBETA, DESENROSCA', 'Y LIMPIA'], 540, LY, 80);
  label(t, K.p4, K.e4 - .3, ['¿Y PARA QUE', 'NO VUELVA?'], 540, 1060, 96); label(t, K.e4, K.felic - .3, ['1 VEZ A LA SEMANA:', 'AGUA CALIENTE + JABÓN'], 540, LY, 78);
  label(t, K.felic - .2, K.coment - .3, ['¡FELICIDADES!'], 540, 1060, 104);
  question(t, K.coment, '¿Se te tapa el fregadero?', ['Sí', 'No'], 1320);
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
