// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — Así funciona con Rai
import * as THREE from 'three';

const W = 1600, H = 900, END = 481.36;   // END = última palabra + ~4,2 s (cierre 3,7 s)
const CTA_ST = END - 3.7;
const RS = .8;                           // escala del render 3D (los textos van a resolución completa)
const BRAND = 'Así funciona con Rai';
const YT = true;
const CTA = { big: '¡SUSCRÍBETE!', btn: 'SUSCRIBIRSE', col: '#ff2d3d', bw: 560 }; // un solo video para todas las redes (desde 2026-11-28)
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
const cam = new THREE.PerspectiveCamera(34, W / H, .05, 400);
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
  cam.position.copy(V(...s[2]).lerp(V(...s[3]), k)); cam.fov = s[6] || 34; cam.updateProjectionMatrix(); cam.lookAt(V(...s[4]).lerp(V(...s[5]), k));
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
  X = clamp(X, w / 2 + 30, W - w / 2 - 30); Y = clamp(Y, 170, H - 70);
  g.translate(X, Y); g.scale(k, k); g.globalAlpha = clamp(P(t, a, .12));
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = 'rgba(20,20,26,.9)'; rrp(g, 0, -w / 2, -h / 2, w, h, 14); g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = col; g.stroke();
  if (ic) icon(-w / 2 + size * .65 + iw * .3, 0, ic, col);
  g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, -w / 2 + size * .65 + iw, 2); g.restore();
}
// palabra golpe grande: parts = [[texto, color], ...]
function punch(t, a, b, parts, x = 800, y = 560, o = {}) {
  if (!inn(t, a, b + .2)) return; const size = o.size || 96; const k = Math.max(.001, eback(P(t, a, .3))) * (1 - eout(P(t, b, .2)));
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
function question(t, a, q, opts, y = 640) {
  if (t < a) return; const k = eout(P(t, a, .45));
  g.save(); g.globalAlpha = k; g.translate(800, y + (1 - k) * 60); const w = 1000;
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

// ---------- Estilo D: subtítulo de UNA palabra en el centro ----------
const CAP_Y = typeof CAPY !== 'undefined' ? CAPY : 770, CAP_FS = 60;
const KEYW = typeof KEYS !== 'undefined' ? new Set(KEYS.map(norm)) : new Set();
function caption(t) {
  let i = -1; for (let k = 0; k < WORDS.length; k++) if (t >= WORDS[k].s - .03) i = k; if (i < 0) return;
  const w = WORDS[i], nx = WORDS[i + 1]; if (t > (nx ? Math.min(nx.s - .03, w.e + .5) : w.e + .6)) return;
  const txt = w.w.replace(/^[¿¡"«]+|[.,;:!?…"»]+$/g, ''); if (!txt) return; const s = norm(txt);
  const word = txt.charAt(0).toUpperCase() + txt.slice(1);
  const k = eback(P(t, w.s - .03, .16)); g.save(); g.translate(800, CAP_Y); g.scale(.75 + .25 * k, .75 + .25 * k);
  let fs = CAP_FS; g.font = `900 ${fs}px I`; const mw = g.measureText(word).width; if (mw > 900) { fs = Math.floor(fs * 900 / mw); g.font = `900 ${fs}px I`; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = fs * .2; g.strokeStyle = '#14161f'; g.strokeText(word, 0, 0);
  g.fillStyle = KEYW.has(s) ? '#ffd23a' : '#ffffff'; g.fillText(word, 0, 0); g.restore();
}
// rótulo amarillo itálico de 1–2 líneas (nombre de pieza)
function label(t, a, b, lines, x = 800, y = 560, size = 72) {
  if (t < a || t > b) return; const k = eback(P(t, a, .3)), o = 1 - P(t, b - .25, .25);
  g.save(); g.globalAlpha = o; g.translate(x, y); g.rotate(-.06); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  lines.forEach((ln, i) => { let fs = size; g.font = `italic 900 ${fs}px I`; const mw = g.measureText(ln).width; if (mw > 1200) { fs = Math.floor(fs * 1200 / mw); g.font = `italic 900 ${fs}px I`; }
    const yy = (i - (lines.length - 1) / 2) * size * 1.0; g.lineWidth = fs * .22; g.strokeStyle = '#14161f'; g.strokeText(ln, 0, yy); g.fillStyle = '#ffc61a'; g.fillText(ln, 0, yy); });
  g.restore();
}
// chip oscuro de dato ("120 °C", "0 min")
function chip(t, a, b, big, small, x = 800, y = 140, size = 52) {
  if (t < a || t > b) return; const k = eback(P(t, a, .3)), o = 1 - P(t, b - .2, .2);
  g.save(); g.globalAlpha = o; g.translate(x, y); g.scale(k, k); g.font = `900 ${size}px I`; const w1 = g.measureText(big).width; g.font = `800 ${size * .45}px I`; const w2 = small ? g.measureText(small).width + 8 : 0;
  const W2 = w1 + w2 + 56, H2 = size * 1.5; g.fillStyle = 'rgba(28,32,44,.88)'; rrp(g, 0, -W2 / 2, -H2 / 2, W2, H2, 22); g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; g.stroke();
  g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#ffffff'; g.font = `900 ${size}px I`; g.fillText(big, -W2 / 2 + 28, 2); if (small) { g.font = `800 ${size * .45}px I`; g.fillStyle = '#c8ccd6'; g.fillText(small, -W2 / 2 + 28 + w1 + 8, size * .18); }
  g.restore();
}
// ---------- marca de agua, aviso y cierre ----------
function watermark(t) {
  g.save(); g.globalAlpha = .7 * (1 - P(t, CTA_ST, .3)); g.font = '800 24px M'; const w = g.measureText(BRAND).width;
  const x = W - 30 - w - 50, y = 44; g.fillStyle = 'rgba(10,14,28,.42)'; rrp(g, 0, x - 10, y - 22, w + 68, 44, 22); g.fill();
  g.save(); g.beginPath(); g.arc(x + 15, y, 17, 0, 6.29); g.clip(); g.drawImage(MASCOT, x - 2, y - 17, 34, 34); g.restore();
  g.fillStyle = '#ffffff'; g.textBaseline = 'middle'; g.fillText(BRAND, x + 40, y + 2); g.restore();
}
function disclaimer(t) { if (t >= CTA_ST) return; g.save(); g.font = '500 20px I'; g.fillStyle = 'rgba(255,255,255,.55)'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 6; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(typeof DISC === 'function' ? DISC(t) : DISC, 40, 870); g.restore(); }
function followCTA(t) {
  const st = CTA_ST; if (t < st) return; const a = P(t, st, .3);
  g.save(); g.fillStyle = `rgba(6,10,24,${.72 * a})`; g.fillRect(0, 0, W, H);
  const k = eback(P(t, st + .05, .45)); g.translate(800, 300); g.scale(k * .62, k * .62);
  g.save(); g.beginPath(); g.arc(0, 0, 190, 0, 6.29); g.fillStyle = '#ffcc33'; g.fill(); g.beginPath(); g.arc(0, 0, 176, 0, 6.29); g.clip(); g.drawImage(MASCOT, -176, -176, 352, 352); g.restore();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  let fs = 128; g.font = `900 ${fs}px I`; const mw = g.measureText(CTA.big).width; if (mw > 1200) { fs = Math.floor(fs * 1200 / mw); g.font = `900 ${fs}px I`; }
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
  const vg = g.createRadialGradient(800, 450, 500, 800, 450, 1000); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  if (t < CTA_ST) { overlay2d(t); caption(t); disclaimer(t); } watermark(t); followCTA(t);
  const fo = P(t, END - .3, .3); if (fo > 0) { g.fillStyle = `rgba(0,0,0,${fo})`; g.fillRect(0, 0, W, H); }
}
window.renderAt = renderAt; window.END = END;
window.frameJPG = (t, q = .92) => { renderAt(t); return out.toDataURL('image/jpeg', q).split(',')[1]; };
window.READY = true;
