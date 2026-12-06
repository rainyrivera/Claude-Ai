// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — Así funciona con Rai
import * as THREE from 'three';

const W = 1080, H = 1920, END = 89.46;   // END = última palabra + ~4,2 s (cierre 3,7 s)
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
// ================= RAI TÉCNICO · AGUA DE LLUVIA (Pero… Entonces…) =================
import { makeRai } from './personaje.js';
const DISC = 'Recreación ilustrativa · agua de lluvia: no es potable sin tratarla';
const KEYS = ['desagüe', 'separador', 'sucia', 'limpia', 'larvas', 'tapa', 'malla', 'filtro', 'canaleta', 'algas', 'sombra', 'oscuro', 'tomar', 'salida'];
const KW = { desague: T('desagüe'), gratis: T('gratis'), pero1: T('pero'), polvo: T('polvo'), bichos: T('bichos'), ent1: T('entonces'), separador: T('separador'), sucia: T('sucia'), limpia: T('limpia'), pero2: T('pero', 2), destapado: T('destapado'), larvas: T('larvas'), ent2: T('entonces', 2), tapa: T('tapa'), malla: T('malla'), pero3: T('pero', 3), tapan: T('tapan'), desborda: T('desborda'), ent3: T('entonces', 3), filtro: T('filtro'), llueva: T('llueva'), pero4: T('pero', 4), sol: T('sol'), algas: T('algas'), ent4: T('entonces', 4), sombra: T('sombra'), oscuro: T('oscuro'), pero5: T('pero', 5), tomar: T('tomar'), inodoro: T('inodoro'), filtrarla: T('filtrarla'), detalle: T('detalle'), salida: T('salida'), sobrante: T('sobrante'), felic: T('felicidades'), coment: T('comentarios') };
// ---------- patio y casa ----------
const GND = add(box(60, .2, 40, 0x8fcf6a)); GND.position.set(0, -.1, 0);
const PAT = add(box(12, .05, 8, lp(0xcfc6b4))); PAT.position.set(1, .03, 1);
const WALL = add(box(14, 5, .5, lp(0xf1e4c6))); WALL.position.set(-1, 2.5, -2.5);
const ROOF = add(box(14.6, .3, 4, lp(0xb85a3a))); ROOF.position.set(-1, 5.3, -.6); ROOF.rotation.x = .25;
const SUN = add(sph(1.3, new THREE.MeshBasicMaterial({ color: 0xffd04a }))); SUN.position.set(8, 15, -6);
tree(-10, -6, 1.3); tree(11, -7, 1.1);
// canaleta + bajante
const GUT = add(new THREE.Group()); { const g = M(new THREE.CylinderGeometry(.28, .28, 13, 16, 1, true, Math.PI / 2, Math.PI), lp(0xf4f4f4, { side: THREE.DoubleSide })); g.rotation.z = Math.PI / 2; GUT.add(g); } GUT.position.set(-1, 4.75, 1.4);
const LEAFF = add(M(new THREE.BoxGeometry(13, .05, .6), lp(0x9aa0aa, { transparent: true, opacity: .7, wireframe: true }), false)); LEAFF.position.set(-1, 5.02, 1.4);
const DOWN = add(cyl(.2, .2, 3.4, lp(0xf4f4f4), 12)); DOWN.position.set(5.4, 3.1, 1.4);
const ELB = add(cyl(.2, .2, 1.4, lp(0xf4f4f4), 12)); ELB.rotation.z = Math.PI / 2; ELB.position.set(6.1, 1.4 + 1.0, 1.4);
// separador de primeras lluvias (tubo vertical transparente)
const FF = add(new THREE.Group()); { const tb = M(new THREE.CylinderGeometry(.3, .3, 2.6, 16, 1, true), lp(0xcfe8ff, { transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }), false); tb.position.y = 1.3; FF.add(tb); FF.userData.lev = cyl(.27, .27, 1, lp(0x8a6a3a, { transparent: true, opacity: .85 }), 16); FF.add(FF.userData.lev); const ball = sph(.22, lp(0xff7a1a)); FF.add(ball); FF.userData.ball = ball; } FF.position.set(5.4, -.0, 1.4);
// tanque en corte
const TR = 1.6, TH = 2.6, TX = 7.6, TZ = 1.4; const TANK = add(new THREE.Group());
const TMAT = lp(0x3a8bff, { side: THREE.DoubleSide }); const TSH = M(new THREE.CylinderGeometry(TR, TR, TH, 32, 1, true, Math.PI * .6, Math.PI * 1.3), TMAT, true); TSH.position.y = TH / 2; TANK.add(TSH);
const WMAT = lp(0x6fb8ff, { transparent: true, opacity: .8 }); const WAT = M(new THREE.CylinderGeometry(TR - .06, TR - .06, 1, 32, 1, false, Math.PI * .6, Math.PI * 1.3), WMAT, false); TANK.add(WAT);
const LID = cyl(TR + .08, TR + .08, .14, lp(0x1d4fa0), 32); LID.position.y = TH + .07; TANK.add(LID);
const MESH = M(new THREE.CylinderGeometry(.45, .45, .05, 16), lp(0xdddddd, { wireframe: true }), false); MESH.position.set(-1.1, TH + .17, 0); TANK.add(MESH);
const OVF = cyl(.13, .13, 2.2, lp(0xf4f4f4), 10); OVF.rotation.z = Math.PI / 2; OVF.position.set(TR + 1, TH - .3, 0); TANK.add(OVF);
TANK.position.set(TX, 0, TZ);
const SHADE = add(new THREE.Group()); { const tp = box(4.2, .12, 4.2, lp(0x2f6d3a)); tp.position.y = 4.4; SHADE.add(tp);[[-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]].forEach(([x, z]) => { const p = cyl(.08, .08, 4.4, lp(0x9a6b42), 6); p.position.set(x, 2.2, z); SHADE.add(p); }); } SHADE.position.set(TX, 0, TZ);
// usos: inodoro, cubeta, matas
const TOIL = add(new THREE.Group()); { const b = rbox(.8, .8, 1, .2, lp(0xf4f4f4)); b.position.y = .4; const tk = rbox(.8, .8, .3, .1, lp(0xf4f4f4)); tk.position.set(0, 1.1, -.45); TOIL.add(b, tk); } TOIL.position.set(-3, 0, 2.5);
const BUCK = add(cyl(.45, .35, .7, lp(0xffc21a), 16)); BUCK.position.set(-1.2, .35, 2.8);
const PLANTS = add(new THREE.Group()); for (let i = 0; i < 3; i++) { const p = cyl(.3, .22, .5, lp(0xc0602a), 10); p.position.set(i * .8, .25, 0); const l = sph(.4, lp(0x35b36a)); l.position.set(i * .8, .8, 0); PLANTS.add(p, l); } PLANTS.position.set(.6, 0, 2.8);
const GLASS = add(new THREE.Group()); { const g = M(new THREE.CylinderGeometry(.25, .2, .6, 16), lp(0xcfe8ff, { transparent: true, opacity: .5 })); g.position.y = .3; GLASS.add(g); } GLASS.position.set(1.6, 0, 3.6); GLASS.scale.setScalar(2.2);
// partículas
const RAIN = parts(60, new THREE.MeshBasicMaterial({ color: 0x9ad3ff }), .05), DIRT = parts(30, lp(0x6b4a2a), .1), LEAVES = parts(24, lp(0x5aa83a), .16, new THREE.BoxGeometry(.3, .04, .18)), LARV = parts(24, lp(0x2a2a2a), .06, new THREE.CapsuleGeometry(.04, .14, 4, 6)), MOSQ = parts(14, lp(0x111111), .06), ALG = parts(30, lp(0x2f9a3a), .12), POUR = parts(40, new THREE.MeshBasicMaterial({ color: 0x6fb8ff }), .07), SPILL = parts(30, new THREE.MeshBasicMaterial({ color: 0x9ad3ff }), .07);
const RAI = add(makeRai(THREE, { traje: 'mecanico' })); RAI.scale.setScalar(1.6);
// ---------- tomas ----------
const TK = [TX, 1.4, TZ];
SHOTS = [
  [0, KW.pero1 - .3, [6, 6.5, 21], [6.5, 6, 19], [5.6, 2.8, .5], [5.8, 2.6, .5]],
  [KW.pero1 - .3, KW.ent1 - .3, [0, 4.2, 8.5], [1, 4.1, 7.8], [1.5, 4.7, 1.4], [2.5, 4.6, 1.4]],
  [KW.ent1 - .3, KW.pero2 - .3, [9, 4, 8.5], [8.4, 3.6, 7.8], [5.6, 2, 1.4], [5.8, 1.8, 1.4]],
  [KW.pero2 - .3, KW.pero3 - .3, [10.5, 6, 8], [10, 5.6, 7.4], TK, TK],
  [KW.pero3 - .3, KW.pero4 - .3, [1.5, 4.3, 8], [2.5, 4.2, 7.4], [3, 4.7, 1.4], [3.4, 4.6, 1.4]],
  [KW.pero4 - .3, KW.pero5 - .3, [12, 6.5, 12], [11, 6, 11.4], [TX, 2.2, TZ], [TX, 2.2, TZ]],
  [KW.pero5 - .3, KW.detalle - .3, [0, 3.4, 10], [1, 3.2, 9.4], [1.2, 1, 2.6], [1.4, 1, 2.6]],
  [KW.detalle - .3, KW.felic - .3, [13, 4.5, 9], [12.6, 4.2, 8.4], [TX + 1.6, 2, TZ], [TX + 1.8, 1.8, TZ]],
  [KW.felic - .3, END, [3, 7, 20], [4, 8, 22], [3, 2.5, 0], [3, 2.5, 0]]
];
function animWorld(t) {
  sunAt(2, 0, 0, 22);
  const rain = !inn(t, KW.pero4 - .3, KW.pero5 - .3) && t < KW.pero5 - .3 && t > .3; SUN.visible = !rain;
  for (let i = 0; i < 60; i++) { const ph = (t * .9 + i * .0137 * 7) % 1; setP(RAIN, i, -7 + (i * 3.7) % 18, 12 - ph * 10, -1 + (i * 1.3) % 6, rain, 1); } RAIN.instanceMatrix.needsUpdate = true;
  const sep = t > KW.separador - .3; FF.visible = sep; FF.scale.setScalar(sep ? eback(P(t, KW.separador - .3, .6)) : .01);
  const fl = clamp(P(t, KW.sucia - .3, 2.5)); FF.userData.lev.scale.y = Math.max(.01, fl * 2.4); FF.userData.lev.position.y = fl * 1.2; FF.userData.ball.position.y = .2 + fl * 2.3;
  // suciedad: antes del separador va al tanque
  const dirty = inn(t, KW.polvo - .3, KW.ent1 + 1); for (let i = 0; i < 30; i++) { const ph = (t * .6 + i / 30) % 1; const p = ph < .5 ? V(-4 + i * .3 + ph * 18, 4.8, 1.4) : V(5.4, 4.8 - (ph - .5) * 7, 1.4); if (ph > .9) p.set(TX - .4, 2.6 - (ph - .9) * 10, TZ); setP(DIRT, i, p.x, p.y, p.z, dirty || inn(t, KW.sucia - .3, KW.limpia), 1); } DIRT.instanceMatrix.needsUpdate = true;
  // agua limpia al tanque
  const pour = rain && t > KW.limpia - .3; for (let i = 0; i < 40; i++) { const ph = (t * 1.2 + i / 40) % 1; setP(POUR, i, 6.1 + ph * .9, 2.4 - ph * .2 + Math.sin(i) * .05, 1.4 + Math.cos(i) * .08, pour, 1); } POUR.instanceMatrix.needsUpdate = true;
  WAT.scale.y = 1 + clamp(P(t, 2, 40)) * 1.1; WAT.position.y = WAT.scale.y / 2 + .05;
  WMAT.color.set(t > KW.ent1 && t < KW.limpia ? 0x8a7a4a : t > KW.algas - .4 && t < KW.sombra ? 0x3a9a4a : 0x6fb8ff);
  LID.visible = t < KW.pero2 - .3 || t > KW.tapa - .3; MESH.visible = t > KW.malla - .3;
  for (let i = 0; i < 24; i++) { const a = i * 2.6, r = (i % 5) * .25; setP(LARV, i, TX + Math.cos(a) * r, WAT.scale.y + Math.sin(t * 4 + i) * .1 - .2, TZ + Math.sin(a) * r + .3, inn(t, KW.larvas - .3, KW.tapa), 1, Math.sin(t * 8 + i)); } LARV.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 14; i++) setP(MOSQ, i, TX + Math.sin(t * 3 + i) * 1.5, TH + .8 + Math.cos(t * 2.3 + i * 2) * .6, TZ + Math.cos(t * 2 + i) * 1.2, inn(t, KW.larvas, KW.tapa), 1); MOSQ.instanceMatrix.needsUpdate = true;
  // hojas tapan la canaleta → se desborda → filtro
  const clog = inn(t, KW.tapan - .4, KW.filtro); for (let i = 0; i < 24; i++) setP(LEAVES, i, 3 + (i % 8) * .3, 4.85 + Math.floor(i / 8) * .06, 1.3 + (i % 3) * .1, clog || inn(t, KW.bichos - 3, KW.ent1), 1, i); LEAVES.instanceMatrix.needsUpdate = true;
  LEAFF.visible = t > KW.filtro - .3;
  const spill = inn(t, KW.desborda - .4, KW.filtro), ovf = t > KW.salida - .3 && t < KW.felic; for (let i = 0; i < 30; i++) { const ph = (t * 1.2 + i / 30) % 1; if (ovf) setP(SPILL, i, TX + TR + 2.1 + ph * 1.2, TH - .3 - ph * ph * 2.3, TZ + Math.sin(i) * .1, true, 1); else setP(SPILL, i, 3 + (i % 6) * .5, 4.8 - ph * 4.6, 1.8, spill, 1); } SPILL.instanceMatrix.needsUpdate = true;
  // sol → algas → sombra / tanque oscuro
  for (let i = 0; i < 30; i++) { const a = i * 2.3; setP(ALG, i, TX + Math.cos(a) * 1.4, .4 + (i % 6) * .35, TZ + Math.sin(a) * 1.4, inn(t, KW.algas - .3, KW.sombra), 1); } ALG.instanceMatrix.needsUpdate = true;
  SHADE.visible = t > KW.sombra - .3; SHADE.scale.setScalar(SHADE.visible ? eback(P(t, KW.sombra - .3, .6)) : .01);
  TMAT.color.set(t > KW.oscuro - .3 ? 0x1d2029 : 0x3a8bff); LID.material.color.set(t > KW.oscuro - .3 ? 0x111114 : 0x1d4fa0);
  OVF.visible = t > KW.salida - .4;
  // usos
  const uses = t > KW.pero5 - .3; [TOIL, BUCK, PLANTS].forEach((o, i) => { o.visible = uses && t > KW.inodoro - .3 + i * .6; }); GLASS.visible = uses; GLASS.rotation.z = t > KW.tomar - .3 && t < KW.inodoro ? .2 : 0;
  // Rai
  const talk = Math.floor(t * 7) % 2; RAI.userData.setCara(t < KW.pero1 ? 'feliz' : talk ? 'explica' : 'feliz'); RAI.userData.parpadeo(t);
  RAI.position.set(t > KW.felic - .3 ? 1.5 : t > KW.pero5 - .3 && t < KW.detalle - .3 ? -5.4 : t > KW.detalle - .3 ? 4.2 : t < KW.pero1 - .3 ? 9.6 : 11.2, 0, t > KW.felic - .3 ? 3 : t > KW.detalle - .3 ? 2 : 3.6); RAI.rotation.y = RAI.position.x > 5 ? -.6 : .4;
  const cel = t > KW.felic - .3; RAI.userData.setPose(cel ? { brazoD: 2.6 + Math.sin(t * 8) * .2, brazoI: -2.6 - Math.sin(t * 8) * .2 } : t < KW.pero1 ? { brazoD: 2.3, brazoI: -.3 } : { brazoD: 1.3 + Math.sin(t * 2) * .15, brazoI: -.25, cabeza: Math.sin(t * 1.3) * .08 });
}
function overlay2d(t) {
  label(t, KW.desague - .2, KW.pero1 - .3, ['AGUA', 'GRATIS'], 540, 1100, 108);
  label(t, KW.polvo - .3, KW.ent1 - .3, ['POLVO, HOJAS', 'Y BICHOS'], 540, 1100, 92);
  label(t, KW.separador - .3, KW.pero2 - .3, ['SEPARADOR DE', 'PRIMERAS LLUVIAS'], 540, 1100, 78);
  label(t, KW.larvas - .4, KW.ent2 - .3, ['LARVAS DE', 'MOSQUITO'], 540, 1100, 96); label(t, KW.tapa - .3, KW.pero3 - .3, ['TAPA +', 'MALLA FINA'], 540, 1100, 104);
  label(t, KW.desborda - .4, KW.ent3 - .3, ['SE', 'DESBORDA'], 540, 1100, 104); label(t, KW.filtro - .3, KW.pero4 - .3, ['FILTRO', 'DE HOJAS'], 540, 1100, 104);
  label(t, KW.algas - .4, KW.ent4 - .3, ['ALGAS', 'VERDES'], 540, 1100, 104); label(t, KW.sombra - .3, KW.pero5 - .3, ['SOMBRA O', 'TANQUE OSCURO'], 540, 1100, 88);
  label(t, KW.tomar - .4, KW.inodoro - .3, ['NO ES', 'PARA TOMAR'], 540, 1100, 100); label(t, KW.inodoro - .3, KW.filtrarla - .3, ['INODORO, LAVAR,', 'PATIO, MATAS'], 540, 1100, 84);
  label(t, KW.filtrarla - .3, KW.detalle - .3, ['FILTRAR +', 'DESINFECTAR'], 540, 1100, 96);
  label(t, KW.salida - .3, KW.felic - .3, ['SALIDA DEL', 'SOBRANTE'], 540, 1100, 100);
  label(t, KW.felic - .2, KW.coment - .3, ['¡FELICIDADES!'], 540, 1100, 104);
  question(t, KW.coment, '¿En tu casa falta el agua?', ['Sí, mucho', 'Casi nunca'], 1320);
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
