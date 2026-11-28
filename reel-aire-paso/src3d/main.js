// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — El aire acondicionado por dentro
import * as THREE from 'three';

const W = 1080, H = 1920, END = 114.85;   // END = última palabra + ~4,2 s (cierre 3,7 s)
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
// ================= ESTILO D · EL AIRE ACONDICIONADO POR DENTRO =================
const DISC = (t) => t > PS(39) - .3 ? 'Mantenimiento con gas y electricidad: que lo haga un técnico' : 'Recreación ilustrativa';
const KEYS = ['refrigerante', 'evaporador', 'ventilador', 'compresor', 'condensador', 'válvula', 'termostato', 'calor', 'frío', 'humedad', 'filtros', 'caliente', 'fresco', 'corazón', 'dieciocho'];
const KW = { grados: T('grados'), fresco: T('fresco'), frio: T('frío'), calor1: T('calor'), afuera1: T('afuera'), gas: T('gas'), refrig1: T('refrigerante'), vueltas: T('vueltas'), gasta: T('gasta'), uno: T('uno'), evaporador: T('evaporador'), frio2: T('frío', 2), ventilador1: T('ventilador'), chupa: T('chupa'), traga: T('traga'), rejilla: T('rejilla'), humedad: T('humedad'), manguerita: T('manguerita'), susc: T('suscríbete'), dos: T('dos'), compresor1: T('compresor'), corazon: T('corazón'), aprieta: T('aprieta'), tres: T('tres'), condensador: T('condensador'), parrilla: T('parrilla'), sopla: T('sopla'), calle: T('calle'), cuatro: T('cuatro'), valvula: T('válvula'), presion: T('presión'), enfria: T('enfría'), robar: T('robar'), termostato: T('termostato'), pusiste: T('pusiste'), apaga: T('apaga'), bajo: T('bajo'), gasta2: T('gasta', 2), filtros: T('filtros'), respire: T('respire'), coment: T('comentarios') };
// ---------- casa en corte: cuarto (izquierda) y patio (derecha) ----------
const RM = add(new THREE.Group()); { const fl = box(11, .2, 8, 0xc9a77c); fl.position.set(-5.5, -.1, 0); const bw = M(new THREE.PlaneGeometry(11, 8), new THREE.MeshStandardMaterial({ map: (() => { const t2 = tileTex('#f3e9d2', '#f3e9d2', 1); return t2; })(), roughness: .9 })); bw.position.set(-5.5, 4, -4); const sw = box(.4, 8, 5.2, 0xe9dcc0); sw.position.set(0, 4, -1.4); const cut = box(.42, 8.02, .05, 0xb5543a); cut.position.set(0, 4, 1.22); const lw = M(new THREE.PlaneGeometry(8, 8), lp(0xf3e9d2)); lw.rotation.y = Math.PI / 2; lw.position.set(-11, 4, 0); RM.add(fl, bw, sw, cut, lw); const ow = box(6, 8, .3, 0xe9dcc0); ow.position.set(3, 4, -4.2); RM.add(ow); }
const BED = add(new THREE.Group()); { const b = box(4.2, .9, 2.8, 0x6b8fd6); b.position.y = .7; const p = rbox(1.2, .35, 1.8, .15, lp(0xffffff)); p.position.set(-1.4, 1.3, 0); const hb = box(.2, 2, 2.8, 0x8a5a36); hb.position.set(-2.1, 1.2, 0); BED.add(b, p, hb); } BED.position.set(-4.7, 0, -1.4);
const REMOTE = add(texPlane(.7, 1.4, 70, 140, () => {})); REMOTE.position.set(-3, 1.55, .2); REMOTE.rotation.x = -1.2;
function drawRemote(v) { const r = REMOTE.userData.tex, x = r.x; x.fillStyle = '#f4f4f4'; rrp(x, 0, 0, 0, 70, 140, 14); x.fill(); x.fillStyle = '#10141c'; rrp(x, 0, 8, 10, 54, 40, 6); x.fill(); x.fillStyle = '#6cc4ff'; x.font = '800 28px I'; x.textAlign = 'center'; x.fillText(v + '°', 35, 40); x.fillStyle = '#c9ccd3'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(20 + (i % 2) * 30, 70 + Math.floor(i / 2) * 22, 8, 0, 6.29); x.fill(); } r.tx.needsUpdate = true; }
drawRemote(18);
// unidad interior (corte: frente transparente)
const IN = add(new THREE.Group()); IN.position.set(-2, 6, -3.55); { const sh = M(new THREE.BoxGeometry(3.6, 1.1, .9), lp(0xfafafa, { transparent: true, opacity: 1, roughness: .35 })); IN.add(sh); IN.userData.sh = sh; const coil = new THREE.Group(); for (let i = 0; i < 16; i++) { const f = box(.04, .8, .5, lp(0x6cc4ff, { metalness: .4, roughness: .3 })); f.position.set(-1.5 + i * .2, .05, -.1); coil.add(f); } IN.add(coil); IN.userData.coil = coil; const fan = new THREE.Group(); for (let i = 0; i < 8; i++) { const b = box(3, .04, .14, 0x9aa0aa); const h = new THREE.Group(); h.rotation.x = i * .785; b.position.y = .2; h.add(b); fan.add(h); } fan.position.set(0, -.25, .2); IN.add(fan); IN.userData.fan = fan; const lv = box(3.3, .06, .3, 0xe0e0e0); lv.position.set(0, -.55, .35); lv.rotation.x = .5; IN.add(lv); const filt = box(3.2, .05, .7, lp(0xd8d0b8)); filt.position.set(0, .56, 0); IN.add(filt); IN.userData.filt = filt; }
const HOSE = add(cyl(.06, .06, 6.4, 0xdddddd, 6)); HOSE.position.set(.35, 3.2, -3.3);
// unidad exterior (corte)
const OUTU = add(new THREE.Group()); OUTU.position.set(2.5, 1.4, -2.7); { const sh = M(new THREE.BoxGeometry(3.2, 2.4, 1.4), lp(0xeeeeee, { transparent: true, opacity: 1, roughness: .4 })); OUTU.add(sh); OUTU.userData.sh = sh; const grille = new THREE.Group(); for (let i = 0; i < 12; i++) { const r = box(.05, 2.1, .05, lp(0xc8742a, { metalness: .5, roughness: .4, emissive: 0xff3a00, emissiveIntensity: 0 })); r.position.set(-1.45 + i * .26, 0, -.62); grille.add(r); } OUTU.add(grille); OUTU.userData.grille = grille; const comp = new THREE.Group(); const cb = cyl(.42, .42, 1.2, lp(0x1d2029, { roughness: .5, emissive: 0xff2200, emissiveIntensity: 0 }), 18); cb.position.y = -.5; const ct = sph(.42, lp(0x1d2029), 16); ct.position.y = .1; ct.scale.y = .5; comp.add(cb, ct); comp.position.set(-1, -.1, .1); OUTU.add(comp); OUTU.userData.comp = comp; OUTU.userData.cb = cb; const fan = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = box(.35, .85, .04, 0x2b5fd0); b.position.y = .45; const h = new THREE.Group(); h.rotation.z = i * 2.09; h.add(b); fan.add(h); } const hub = cyl(.15, .15, .2, 0x333333, 12); hub.rotation.x = Math.PI / 2; fan.add(hub); fan.position.set(.6, 0, .45); OUTU.add(fan); OUTU.userData.fan = fan; const ring = M(new THREE.TorusGeometry(.98, .05, 6, 28), lp(0x9aa0aa)); ring.position.set(.6, 0, .66); OUTU.add(ring); }
const VALVE = add(new THREE.Group()); { const b = cyl(.18, .18, .5, lp(0xc9a24a, { metalness: .7, roughness: .3 }), 12); b.rotation.z = Math.PI / 2; const n = cyl(.06, .06, .3, lp(0xc9a24a, { metalness: .7 }), 8); n.position.y = .25; VALVE.add(b, n); } VALVE.position.set(.6, 3.4, -3.75); VALVE.scale.setScalar(1.8); VALVE.children.forEach(c => { c.material.emissive = new THREE.Color(0xc9a24a); c.material.emissiveIntensity = .35; });
// tubos y circuito del refrigerante
const HOTP = [V(-.3, 6.1, -3.5), V(.75, 6.1, -3.5), V(.75, 1.9, -3.4), V(1.5, 1.6, -2.6), V(1.5, 2.4, -3.3), V(3.9, 2.4, -3.3), V(3.9, .5, -3.5), V(.9, .5, -3.75), V(.9, 3.4, -3.75)];
const COLDP = [V(.35, 3.4, -3.75), V(.45, 3.4, -3.85), V(.45, 5.9, -3.85), V(-3.8, 5.9, -3.85), V(-3.8, 6.05, -3.4), V(-.4, 6.05, -3.4)];
function tube(pts, col) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), L = d.length(); const c = cyl(.07, .07, L, lp(col, { metalness: .5, roughness: .4 }), 8); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); add(c); } }
tube(HOTP.slice(0, 3), 0xc8742a); tube(COLDP.slice(1, 4), 0xc8742a);
const HOT = parts(40, new THREE.MeshBasicMaterial({ color: 0xff4d3d }), .1), COLD = parts(34, new THREE.MeshBasicMaterial({ color: 0x4ab8ff }), .1);
const WARM = parts(26, new THREE.MeshBasicMaterial({ color: 0xffa24a, transparent: true, opacity: .75 }), .09), COOL = parts(26, new THREE.MeshBasicMaterial({ color: 0xbfe9ff, transparent: true, opacity: .8 }), .09), OUTAIR = parts(26, new THREE.MeshBasicMaterial({ color: 0xff7a3d, transparent: true, opacity: .75 }), .09);
const DRIP = parts(8, new THREE.MeshBasicMaterial({ color: 0x4aa8ff }), .07), DUST = parts(24, new THREE.MeshBasicMaterial({ color: 0x8a7a5a }), .05), ICE = parts(14, new THREE.MeshBasicMaterial({ color: 0xe8f8ff }), .07);
const HEATAR = [0, 1, 2].map(() => { const a = arrow3d(0xff5a1f, 1); a.rotation.z = -Math.PI / 2; add(a); return a; });
// ---------- tomas ----------
SHOTS = [
  [0, PS(1), [-3, 6, 11], [-2.6, 5.6, 9.5], [-2.6, 3.6, -1.5], [-2.4, 3.8, -1.6]],
  [PS(1), PS(5), [0, 7.5, 20], [.4, 7.2, 19], [.2, 3.8, -2], [.3, 3.8, -2]],
  [PS(5), PS(10), [.4, 7.5, 19.5], [0, 7, 18.5], [.2, 3.8, -2.5], [.2, 3.8, -2.5]],
  [PS(10), PS(18), [-2, 6.6, 4.4], [-1.7, 6.2, 3.6], [-2, 5.6, -3.5], [-1.9, 5.6, -3.5]],
  [PS(18), PS(19), [-1, 8, 21], [1.4, 8, 21], [.2, 3.8, -2], [.2, 3.8, -2]],
  [PS(19), PS(24), [.9, 3, 3.6], [1.2, 2.7, 3], [1.6, 1.2, -2.7], [1.6, 1.2, -2.7]],
  [PS(24), PS(30), [3.4, 3.4, 5.6], [2.9, 3, 4.8], [2.6, 1.6, -2.7], [2.6, 1.6, -2.7]],
  [PS(30), PS(34), [.9, 4.4, 2.4], [.8, 4.1, 1.8], [.6, 3, -3.7], [.6, 3, -3.7]],
  [PS(34), PS(39), [-3.2, 4.2, 4.2], [-3, 3.8, 3.6], [-2.8, 2.4, -.6], [-2.6, 3.4, -1.6]],
  [PS(39), PS(40), [-2, 6.8, 4.2], [-1.7, 6.4, 3.5], [-2, 5.9, -3.5], [-1.9, 5.9, -3.5]],
  [PS(40), END, [0, 7.5, 19.5], [.4, 8, 21], [.2, 3.9, -2], [.2, 3.9, -2]]
];
SHAKE = [[KW.aprieta - .1, KW.aprieta + .5, .04]];
function along(pts, ph) { let L = 0; const seg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); seg.push(l); L += l; } let d = ph * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) return pts[i].clone().lerp(pts[i + 1], d / seg[i]); d -= seg[i]; } return pts[pts.length - 1].clone(); }
function roomTemp(t) { return t < KW.fresco ? 30 : Math.round(lerp(30, 18, clamp(P(t, KW.fresco, PS(3) - KW.fresco)))); }
function animWorld(t) {
  sunAt(-1, 0, -2, 18);
  // el compresor trabaja menos cuando llega a la temperatura (termostato)
  const slow = inn(t, KW.apaga - .5, PS(37)) ? .25 : inn(t, KW.bajo, PS(39)) ? 1.4 : 1;
  const run = t * slow;
  // transparencias para ver por dentro
  IN.userData.sh.material.opacity = t > PS(9) && t < PS(18) || t > PS(39) - .3 ? .22 : 1;
  OUTU.userData.sh.material.opacity = t > PS(19) - .3 && t < PS(34) ? .22 : 1;
  IN.userData.fan.rotation.x = t * 14; OUTU.userData.fan.rotation.z = t * 16 * (slow < 1 ? .2 : 1);
  const sq = inn(t, KW.aprieta - .2, PS(24)) ? 1 + .08 * Math.sin(t * 18) : 1; OUTU.userData.comp.scale.set(sq, 2 - sq, sq);
  const hotC = clamp(P(t, KW.dos, 2)); OUTU.userData.cb.material.emissiveIntensity = inn(t, PS(19), PS(30)) ? .25 * hotC + (t > KW.aprieta ? .25 : 0) : 0;
  OUTU.userData.grille.children.forEach(r => r.material.emissiveIntensity = inn(t, KW.condensador - .3, PS(30)) ? .35 : 0);
  IN.userData.coil.children.forEach(f => { f.material.emissive = new THREE.Color(0x4ab8ff); f.material.emissiveIntensity = inn(t, KW.evaporador - .3, PS(16)) ? .35 : 0; });
  // refrigerante: caliente (rojo) y frío (azul)
  const refOn = t > KW.gas - .3; HOT.visible = refOn; COLD.visible = refOn;
  for (let i = 0; i < 40; i++) { const p = along(HOTP, (run * .09 + i / 40) % 1); setP(HOT, i, p.x, p.y, p.z, refOn, 1); } HOT.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 34; i++) { const p = along(COLDP, (run * .1 + i / 34) % 1); setP(COLD, i, p.x, p.y, p.z, refOn, 1); } COLD.instanceMatrix.needsUpdate = true;
  // aire del cuarto: entra caliente arriba, sale frío abajo
  const airOn = (t < PS(5) && t > KW.grados) || inn(t, KW.chupa - .3, PS(18)) || t > PS(34);
  WARM.visible = airOn; COOL.visible = airOn; for (let i = 0; i < 26; i++) { const ph = (t * .5 + i / 26) % 1; setP(WARM, i, -2 + ((i * .37) % 1 - .5) * 3, lerp(3.2, 6.6, ph), lerp(-1, -3.4, ph), airOn, 1); const ph2 = (t * .55 + i / 26) % 1; setP(COOL, i, -2 + ((i * .53) % 1 - .5) * 3, lerp(5.4, 2.2, ph2), lerp(-3, .5, ph2), airOn, 1); } WARM.instanceMatrix.needsUpdate = true; COOL.instanceMatrix.needsUpdate = true;
  // aire caliente sale afuera por el ventilador grande
  const oa = t > KW.sopla - .4 && t < PS(34) || inn(t, KW.calor1 - .3, PS(5)); OUTAIR.visible = oa; for (let i = 0; i < 26; i++) { const ph = (t * .6 + i / 26) % 1; setP(OUTAIR, i, 3.1 + ((i * .41) % 1 - .5) * 1.6, 1.4 + ((i * .73) % 1 - .5) * 1.6, lerp(-1.9, 2.5, ph), oa, 1 - ph * .4); } OUTAIR.instanceMatrix.needsUpdate = true;
  HEATAR.forEach((a, i) => { a.visible = inn(t, KW.calor1 - .3, PS(3)); a.position.set(-3 + ((t * 1.5 + i / 3) % 1) * 6, 4 + i * .8, -1); });
  // agua de la humedad
  DRIP.visible = inn(t, KW.humedad - .3, PS(18)); for (let i = 0; i < 8; i++) { const ph = (t * .8 + i / 8) % 1; setP(DRIP, i, .5, lerp(.2, 0, 0) + .1, -3.4, false, 1); setP(DRIP, i, .35, lerp(.4, .05, ph), -3.3, DRIP.visible, 1); } DRIP.instanceMatrix.needsUpdate = true;
  // válvula: hielo al perder presión
  ICE.visible = inn(t, KW.presion - .3, PS(34)); for (let i = 0; i < 14; i++) { const ph = (t * .9 + i / 14) % 1; setP(ICE, i, .4 - ph * .3, 3.4 + ph * 1.2 + Math.sin(i * 2) * .15, -3.75 + Math.cos(i * 2) * .15, ICE.visible, 1 - ph * .5); } ICE.instanceMatrix.needsUpdate = true;
  // filtros: salen y sueltan polvo
  const fo = eout(P(t, KW.filtros - .3, .6)); IN.userData.filt.position.z = t > KW.filtros - .3 ? fo * 1.4 : 0; IN.userData.filt.position.y = .56 + (t > KW.filtros - .3 ? fo * .4 : 0);
  DUST.visible = inn(t, KW.filtros, PS(40)); for (let i = 0; i < 24; i++) { const ph = (t * .5 + i / 24) % 1; setP(DUST, i, -2 + ((i * .37) % 1 - .5) * 2.8, 6.9 - ph * 2.5, -2 + ((i * .61) % 1) * .6, DUST.visible, 1); } DUST.instanceMatrix.needsUpdate = true;
  drawRemote(18);
}
function overlay2d(t) {
  chip(t, KW.grados - .3, PS(3), roomTemp(t) + '°', 'en el cuarto', 540, 520);
  label(t, KW.frio - .4, PS(2), ['NO FABRICA', 'FRÍO'], 540, 1100);
  label(t, KW.calor1 - .2, PS(3), ['SACA EL', 'CALOR'], 540, 1100);
  label(t, KW.refrig1 - .2, PS(9), ['REFRIGERANTE'], 540, 1080, 88);
  chip(t, KW.gasta - .3, PS(10), 'CIRCUITO CERRADO', '', 540, 520, 48);
  chip(t, KW.uno - .3, PS(12), 'PASO 1', '', 540, 520); label(t, KW.evaporador - .2, PS(13), ['EVAPORADOR'], 540, 1080, 90);
  label(t, KW.ventilador1 - .2, PS(14), ['VENTILADOR'], 540, 1080, 90);
  label(t, KW.traga - .3, PS(16), ['SE TRAGA', 'EL CALOR'], 540, 1100);
  label(t, KW.humedad - .2, PS(18), ['HUMEDAD', '→ AGUA'], 540, 1100);
  label(t, KW.susc - .1, PS(19), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  chip(t, KW.dos - .3, PS(24), 'PASO 2', '', 540, 520); label(t, KW.compresor1 - .2, PS(22), ['COMPRESOR'], 540, 1080, 92);
  label(t, KW.corazon - .3, PS(22), ['EL CORAZÓN', 'DEL AIRE'], 540, 1100); label(t, KW.aprieta - .2, PS(24), ['APRIETA', 'EL GAS'], 540, 1100);
  chip(t, KW.tres - .3, PS(30), 'PASO 3', '', 540, 520); label(t, KW.condensador - .2, PS(28), ['CONDENSADOR'], 540, 1080, 88);
  label(t, KW.calle - .4, PS(30), ['CALOR', 'A LA CALLE'], 540, 1100);
  chip(t, KW.cuatro - .3, PS(34), 'PASO 4', '', 540, 520); label(t, KW.valvula - .2, PS(32), ['VÁLVULA DE', 'EXPANSIÓN'], 540, 1100, 80);
  label(t, KW.enfria - .4, PS(34), ['SE ENFRÍA', 'DE GOLPE'], 540, 1100);
  chip(t, PS(34) - .2, PS(39), '18°', 'lo que pusiste', 540, 520); label(t, KW.termostato - .2, PS(36), ['TERMOSTATO'], 540, 1080, 92);
  label(t, KW.bajo - .4, PS(39), ['MÁS BAJO ≠', 'MÁS RÁPIDO'], 540, 1100, 80);
  label(t, KW.filtros - .3, PS(40), ['LIMPIA', 'LOS FILTROS'], 540, 1100);
  question(t, KW.coment, '¿A cuántos grados pones el aire?', ['16–18°', '19–22°', '23° o más'], 1320);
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
