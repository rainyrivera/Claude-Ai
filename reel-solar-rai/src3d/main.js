// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — Así funciona con Rai
import * as THREE from 'three';

const W = 1080, H = 1920, END = 89.42;   // END = última palabra + ~4,2 s (cierre 3,7 s)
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
// ================= RAI TÉCNICO · CALENTADOR SOLAR (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · el peso en el techo: que lo revise un ingeniero';
const KEYS = ['manguera', 'tanque', 'aislante', 'arriba', 'termosifón', 'lámina', 'caja', 'transparente', 'mezclas', 'kilos', 'techo'];
const KW = { manguera: T('manguera'), gratis: T('gratis'), pero1: T('pero'), hirviendo: T('hirviendo'), siete: T('siete'), fria: T('fría'), ent1: T('entonces'), guardar: T('guardar'), pero2: T('pero', 2), ratito: T('ratito'), forras: T('forras'), aislado: T('aislado'), pero3: T('pero', 3), arriba: T('arriba'), pesa: T('pesa'), baja: T('baja'), termosifon: T('termosifón'), pero4: T('pero', 4), viento: T('viento'), enrollas: T('enrollas'), caja: T('caja'), transparente: T('transparente'), atrapado: T('atrapado'), pero5: T('pero', 5), quema: T('quema'), mezclas: T('mezclas'), detalle: T('detalle'), kilos: T('kilos'), revise: T('revise'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- casa en corte ----------
const GND = add(box(60, .2, 40, 0x8fcf6a)); GND.position.set(0, -.1, 0);
const HW = 10, HH = 4, HD = 7;
const FLOOR = add(box(HW, .2, HD, lp(0xd8c4a0))); FLOOR.position.set(0, .1, 0);
const BACK = add(box(HW, HH, .3, lp(0xf1e4c6))); BACK.position.set(0, HH / 2, -HD / 2);
const SIDE = [-1, 1].map(s => { const w = add(box(.3, HH, HD, lp(0xe8d9b8))); w.position.set(s * HW / 2, HH / 2, 0); return w; });
const ROOF = add(box(HW + .6, .35, HD + .6, lp(0xb8b8b0))); ROOF.position.set(0, HH + .17, 0);
const RTOP = HH + .35;
tree(-9, -5, 1.2); tree(9.5, -6, 1);
const SUN = add(sph(1.3, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(-6, 16, -10);
// ducha dentro
const SHOW = add(new THREE.Group()); { const p = cyl(.06, .06, 2.2, lp(0xc0c4cc, { metalness: .7 }), 8); p.position.y = 2.6; const h = cyl(.25, .15, .15, lp(0xc0c4cc, { metalness: .7 }), 16); h.position.set(0, 3.6, .25); h.rotation.x = .5; SHOW.add(p, h); const kH = sph(.17, lp(0xd8302a)), kC = sph(.17, lp(0x2b5fd0)); kH.position.set(-.35, 1.6, .1); kC.position.set(.35, 1.6, .1); SHOW.add(kH, kC); } SHOW.position.set(2.5, 0, -HD / 2 + .3);
const TUB = add(rbox(2, .5, 1.4, .1, lp(0xf4f4f4))); TUB.position.set(2.5, .35, -2.4);
// ---------- manguera negra ----------
const HOSEM = lp(0x18181c, { roughness: .6, emissive: 0xff3300, emissiveIntensity: 0 });
const HOSE = add(new THREE.Group()); for (let r = 0; r < 4; r++) { const tor = M(new THREE.TorusGeometry(.6 + r * .32, .1, 8, 40), HOSEM); tor.rotation.x = -Math.PI / 2; HOSE.add(tor); }
const H0 = V(-2.5, RTOP + .12, .5);
// caja colectora
const BOXC = add(new THREE.Group()); { const b = rbox(3.6, .35, 3.6, .05, lp(0x9a6b42)); b.position.y = -.12; const sh = box(3.3, .04, 3.3, lp(0x111114)); sh.position.y = .08; BOXC.add(b, sh); const ins = box(3.3, .08, 3.3, lp(0xf2e36a)); ins.position.y = .02; BOXC.add(ins); BOXC.userData.glass = M(new THREE.BoxGeometry(3.6, .05, 3.6), lp(0xbfe6ff, { transparent: true, opacity: .35, depthWrite: false }), false); BOXC.userData.glass.position.y = .45; BOXC.add(BOXC.userData.glass); } BOXC.position.set(-2.5, RTOP + .2, .5);
// tanque (corte)
const TR = 1, TH = 2; const TANK = add(new THREE.Group());
const TSH = M(new THREE.CylinderGeometry(TR, TR, TH, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0x2a2d36, { side: THREE.DoubleSide }), true); TSH.position.y = TH / 2; TANK.add(TSH);
const TCAP = cyl(TR, TR, .1, lp(0x2a2d36), 32); TCAP.position.y = TH; TANK.add(TCAP);
const JACK = M(new THREE.CylinderGeometry(TR + .25, TR + .25, TH + .2, 32, 1, true, Math.PI * .6, Math.PI * 1.3), lp(0xd9dde4, { metalness: .6, roughness: .35, side: THREE.DoubleSide }), true); JACK.position.y = TH / 2; TANK.add(JACK);
const WATER = M(new THREE.CylinderGeometry(TR - .05, TR - .05, 1, 32, 1, false, Math.PI * .6, Math.PI * 1.3), lp(0x3a8bff, { transparent: true, opacity: .75, emissive: 0xff3300, emissiveIntensity: 0 }), false); TANK.add(WATER);
const STAND = add(new THREE.Group()); [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]].forEach(([x, z]) => { const l = box(.15, 2.2, .15, lp(0x7a7f88, { metalness: .5 })); l.position.set(x, 1.1, z); STAND.add(l); }); { const pl = box(2, .15, 2, lp(0x7a7f88, { metalness: .5 })); pl.position.y = 2.2; STAND.add(pl); }
const T0 = V(2.4, RTOP, .5);
// tubos tanque ↔ manguera
const PIPEM = lp(0xf4f4f4); function pipe(a, b, r = .08) { const d = b.clone().sub(a), L = d.length(); const c = cyl(r, r, L, PIPEM, 8); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return c; }
const PIPES = add(new THREE.Group()), PIPESUP = add(new THREE.Group());
// partículas
const HOTP = parts(30, new THREE.MeshBasicMaterial({ color: 0xff4a1f }), .1), COLDP = parts(30, new THREE.MeshBasicMaterial({ color: 0x3aa0ff }), .1), WIND = parts(30, new THREE.MeshBasicMaterial({ color: 0xe8f4ff }), .05), HEAT = parts(30, new THREE.MeshBasicMaterial({ color: 0xffb02a }), .07), SHOWP = parts(30, new THREE.MeshBasicMaterial({ color: 0x8fd3ff }), .06);
const STEAM = [0, 1, 2].map(() => { const p = puff(.4); p.children.forEach(c => c.material = lp(0xffffff, { transparent: true, opacity: .55 })); add(p); return p; });
const WEIGHT = add(new THREE.Group()); [-1, 0, 1].forEach(i => { const a = M(new THREE.ConeGeometry(.3, .6, 12), lp(0xd8302a)); a.rotation.x = Math.PI; a.position.set(i * .9, 0, 0); WEIGHT.add(a); });
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const ROOFV = [0, RTOP + 1, .5];
SHOTS = [
  [0, KW.pero1 - .3, [-6, 9, 11], [-5, 8, 9.5], [-2.5, RTOP, .5], [-2.5, RTOP, .5]],
  [KW.pero1 - .3, KW.ent1 - .3, [3.4, 3.4, 5.2], [3, 3.1, 4.4], [2.5, 2.4, -3], [2.5, 2.2, -3]],
  [KW.ent1 - .3, KW.pero2 - .3, [2, 10, 12], [1, 9.5, 11], ROOFV, ROOFV],
  [KW.pero2 - .3, KW.pero3 - .3, [6, 8.5, 8], [5.4, 8, 7.4], [2.4, RTOP + 1, .5], [2.4, RTOP + 1, .5]],
  [KW.pero3 - .3, KW.pero4 - .3, [1, 9.5, 13], [0, 10, 12.5], [0, RTOP + 1.8, .5], [0, RTOP + 1.8, .5]],
  [KW.pero4 - .3, KW.pero5 - .3, [-6, 9, 9], [-5.6, 8.5, 8.4], [-2.5, RTOP, .5], [-2.5, RTOP, .5]],
  [KW.pero5 - .3, KW.detalle - .3, [3, 4.3, 7], [2.8, 4, 6.2], [2.5, 2.2, -2.8], [2.5, 2.2, -2.8]],
  [KW.detalle - .3, KW.felic - .3, [9, 7, 15], [8, 6.5, 14], [1, 4, 0], [1, 4.5, 0]],
  [KW.felic - .3, END, [0, 9, 20], [1, 10, 22], [0, 4.5, 0], [0, 4.5, 0]]
];
SHAKE = [[KW.kilos - .1, KW.kilos + .6, .05]];
function animWorld(t) {
  sunAt(0, 0, 0, 22);
  const night = inn(t, KW.siete - .3, KW.ent1 - .3); SUN.visible = !night;
  const inBox = t > KW.enrollas - .3, tankOn = t > KW.guardar - .5, insul = t > KW.forras - .2, up = eio(P(t, KW.arriba - .4, 1.2));
  // manguera: suelta → dentro de la caja
  HOSE.position.copy(H0); HOSE.position.y += inBox ? .2 : 0; BOXC.visible = inBox; BOXC.scale.setScalar(inBox ? eback(P(t, KW.enrollas - .3, .6)) : .01);
  BOXC.userData.glass.visible = t > KW.transparente - .3;
  const hot = t < KW.siete - .3 ? clamp(P(t, 1, 3)) : t < KW.ent1 ? .1 : .7; HOSEM.emissiveIntensity = hot * .22;
  // tanque
  TANK.visible = tankOn; TANK.scale.setScalar(tankOn ? eback(P(t, KW.guardar - .5, .6)) : .01);
  TANK.position.copy(T0); TANK.position.y += up * 2.3; STAND.position.copy(T0); STAND.visible = up > 0; STAND.scale.set(1, Math.max(.01, up), 1);
  JACK.visible = insul; JACK.scale.setScalar(insul ? Math.min(1, eback(P(t, KW.forras - .2, .6))) : .01);
  const lose = t > KW.ratito - .6 && t < KW.forras ? clamp(P(t, KW.ratito - .6, 1.5)) : 0; WATER.material.emissiveIntensity = tankOn ? (.5 - lose * .5) : 0; WATER.scale.y = 1.6; WATER.position.y = .85;
  // tubos
  PIPES.clear(); PIPESUP.clear(); if (tankOn) { const tp = TANK.position, hp = HOSE.position; PIPES.add(pipe(V(hp.x + 1.6, hp.y, hp.z), V(tp.x - .9, tp.y + 1.5, tp.z))); PIPES.add(pipe(V(hp.x + 1.6, hp.y, hp.z + .4), V(tp.x - .9, tp.y + .3, tp.z + .4))); PIPESUP.add(pipe(V(tp.x, tp.y, tp.z + .6), V(2.5, 3.6, -HD / 2 + .6), .07)); }
  // termosifón: caliente sube, fría baja
  const flow = t > KW.pesa - .4; const tp = TANK.position, hp = HOSE.position;
  const a1 = V(hp.x + 1.6, hp.y, hp.z), b1 = V(tp.x - .9, tp.y + 1.5, tp.z), a2 = V(tp.x - .9, tp.y + .3, tp.z + .4), b2 = V(hp.x + 1.6, hp.y, hp.z + .4);
  for (let i = 0; i < 30; i++) { const ph = (t * .5 + i / 30) % 1; const p = a1.clone().lerp(b1, ph), q = a2.clone().lerp(b2, ph); setP(HOTP, i, p.x, p.y + .15, p.z, flow && tankOn, 1); setP(COLDP, i, q.x, q.y + .15, q.z, flow && tankOn && t > KW.baja - .4, 1); } HOTP.instanceMatrix.needsUpdate = COLDP.instanceMatrix.needsUpdate = true;
  // viento y calor atrapado
  const wind = inn(t, KW.viento - .4, KW.enrollas); for (let i = 0; i < 30; i++) { const ph = (t * .8 + i / 30) % 1; setP(WIND, i, -9 + ph * 13, RTOP + .4 + (i % 5) * .25, -1 + (i % 7) * .4, wind, 1); setP(HEAT, i, -2.5 + Math.sin(i * 2.1) * 1.4, RTOP + .3 + ((t * .6 + i / 30) % 1) * .3, .5 + Math.cos(i * 1.7) * 1.4, t > KW.atrapado - .4 && t < KW.pero5, 1); } WIND.instanceMatrix.needsUpdate = HEAT.instanceMatrix.needsUpdate = true;
  // ducha: sale muy caliente → se mezcla
  const shOn = inn(t, KW.pero5 - .3, KW.detalle - .3) || night; for (let i = 0; i < 30; i++) { const ph = (t * 1.4 + i / 30) % 1; setP(SHOWP, i, 2.5 + Math.sin(i) * .25, 3.5 - ph * 2.8, -HD / 2 + .55 + ph * .5, shOn, 1); } SHOWP.instanceMatrix.needsUpdate = true;
  STEAM.forEach((s, i) => { const on = inn(t, KW.quema - .5, KW.mezclas) || inn(t, KW.hirviendo - .3, KW.siete - .3); s.visible = on; const ph = (t * .35 + i / 3) % 1; s.position.set(2.2 + i * .3, 2 + ph * 2, -2.6); s.scale.setScalar(.5 + ph); });
  // peso
  WEIGHT.visible = inn(t, KW.kilos - .5, KW.felic - .3); WEIGHT.position.set(tp.x, tp.y + 3.2 + Math.abs(Math.sin(t * 5)) * .3, tp.z);
  ROOF.material.color.set(WEIGHT.visible ? 0xd9a090 : 0xb8b8b0);
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  const onRoof = t < KW.pero1 - .3 || (t > KW.ent1 - .3 && t < KW.pero5 - .3);
  const mid = t > KW.pero2 - .3 && t < KW.pero4 - .3; RAI.position.set(t > KW.felic - .3 ? 2.6 : onRoof ? (mid ? -.6 : -5.6) : 7, onRoof ? RTOP : 0, onRoof ? (mid ? -2.4 : 2.2) : t > KW.felic - .3 ? 5.5 : 3); RAI.rotation.y = onRoof && mid ? .5 : .4;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.manguera - .2, KW.pero1 - .3, ['AGUA CALIENTE', 'GRATIS'], 540, 1100, 88);
  label(t, KW.pero1 - .2, KW.siete - .3, ['2:00 PM', '¡MUY CALIENTE!'], 540, 1100, 96); label(t, KW.siete - .3, KW.ent1 - .3, ['7:00 PM', 'FRÍA'], 540, 1100, 104);
  label(t, KW.guardar - .3, KW.pero2 - .3, ['UN TANQUE'], 540, 1100, 104);
  label(t, KW.ratito - .5, KW.forras - .3, ['PIERDE', 'EL CALOR'], 540, 1100, 104); label(t, KW.forras - .2, KW.pero3 - .3, ['TANQUE', 'AISLADO'], 540, 1100, 104);
  label(t, KW.arriba - .3, KW.pesa - .3, ['TANQUE', 'MÁS ARRIBA'], 540, 1100, 104); label(t, KW.pesa - .3, KW.pero4 - .3, ['TERMOSIFÓN'], 540, 1100, 100);
  label(t, KW.viento - .4, KW.enrollas - .3, ['EL VIENTO', 'LA ENFRÍA'], 540, 1100, 96); label(t, KW.enrollas - .3, KW.pero5 - .3, ['CAJA + LÁMINA', 'NEGRA + PLÁSTICO'], 540, 1100, 84);
  label(t, KW.quema - .4, KW.mezclas - .3, ['¡QUEMA!'], 540, 1100, 108); label(t, KW.mezclas - .3, KW.detalle - .3, ['MEZCLA', 'CON FRÍA'], 540, 1100, 104);
  label(t, KW.kilos - .6, KW.felic - .3, ['100 L ≈ 100 KG', 'REVISA EL TECHO'], 540, 1100, 84);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿Agua fría o caliente?', ['Fría', 'Caliente'], 1320);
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
