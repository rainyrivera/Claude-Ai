// Reel 9:16 3D — Estilo C "Escalada 3D" (ref. referencias/estilo-escalada-balcon.mp4) — El carro arrancando por dentro
import * as THREE from 'three';

const W = 1080, H = 1920, END = 104.68;   // END = última palabra + ~4,2 s (cierre 3,7 s)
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
// ================= ESTILO D · EL CARRO ARRANCANDO POR DENTRO =================
const DISC = 'Recreación simplificada · cada motor es distinto';
const KEYS = ['solenoide', 'piñón', 'volante', 'cigüeñal', 'marcha', 'bomba', 'inyectores', 'pistones', 'bujía', 'chispa', 'explosión', 'alternador', 'batería', 'correa', 'clic', 'combustible'];
const KW = { llave: T('llave'), giras: T('giras'), segundo: T('segundo', 2), uno: T('uno'), boton: T('botón'), bateria1: T('batería'), solenoide1: T('solenoide'), dos: T('dos'), empuja: T('empuja'), pinon1: T('piñón'), engancha: T('engancha'), volante: T('volante'), cigueñal: T('cigüeñal'), ruido: T('ruido'), marcha1: T('marcha'), fuerza: T('fuerza'), tres: T('tres'), bomba: T('bomba'), inyectores: T('inyectores'), aire: T('aire'), susc: T('suscríbete'), cuatro: T('cuatro'), pistones: T('pistones'), aprietan: T('aprietan'), bujia: T('bujía'), chispa: T('chispa'), pum: PS(22), explosion: T('explosión'), cilindros2: T('cilindros', 2), miles: T('miles'), cinco: T('cinco'), solo: T('solo'), sueltas: T('sueltas'), descansa: T('descansa'), seis: T('seis'), correa: T('correa'), alternador1: T('alternador'), electricidad: T('electricidad'), luces: T('luces'), cargar: T('cargar'), clic: T('clic'), descargada: T('descargada'), revisa: T('revisa'), coment: T('comentarios') };
room(0, 0, 26, 14, 12, '#c9d3de', '#e8edf3', 0x8a8f99);
// ---------- banco del motor ----------
const STAND = add(new THREE.Group()); for (const x of [-2, 2]) for (const z of [-1, 1]) { const l = box(.2, 1.6, .2, 0xd9822b); l.position.set(x, .8, z); STAND.add(l); }
const BLOCK = add(M(new THREE.BoxGeometry(4.6, 3.4, 2.2), lp(0x9aa6b4, { transparent: true, opacity: 1, roughness: .5, metalness: .3, depthWrite: false })));
BLOCK.position.set(0, 3.3, 0);
const HEAD = add(box(4.6, .5, 2.2, 0x7d8896)); HEAD.position.set(0, 5.25, 0);
const CX4 = [-1.5, -.5, .5, 1.5];
const CYLS = CX4.map(x => { const c = M(new THREE.CylinderGeometry(.42, .42, 2.2, 20, 1, true), lp(0xdfe6ee, { transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); c.position.set(x, 3.9, 0); add(c); return c; });
const PISTONS = CX4.map(x => { const p = new THREE.Group(); const h = cyl(.38, .38, .5, lp(0xc9ced6, { metalness: .6, roughness: .3 }), 20); const rod = box(.12, 1.2, .12, 0x8a8f99); rod.position.y = -.8; p.add(h, rod); p.position.x = x; add(p); return p; });
const CRANK = add(cyl(.14, .14, 6, lp(0x6e737c, { metalness: .6 }), 12)); CRANK.rotation.z = Math.PI / 2; CRANK.position.set(0, 2.1, 0);
const PLUGS = CX4.map(x => { const p = new THREE.Group(); const b = cyl(.1, .1, .5, 0xffffff, 10); const t2 = cyl(.06, .06, .3, 0x9aa0aa, 8); t2.position.y = .35; p.add(b, t2); p.position.set(x, 5.6, .3); add(p); return p; });
const INJ = CX4.map(x => { const i = cyl(.07, .05, .6, 0x2b5fd0, 8); i.position.set(x, 5.3, -.55); i.rotation.x = -.5; add(i); return i; });
const RAIL = add(cyl(.08, .08, 3.6, 0x2b5fd0, 8)); RAIL.rotation.z = Math.PI / 2; RAIL.position.set(0, 5.6, -.7);
// volante (rueda dentada) y motor de arranque
const FLY = add(new THREE.Group()); { const d = cyl(1.3, 1.3, .2, lp(0x5e6573, { metalness: .6, roughness: .35 }), 40); d.rotation.z = Math.PI / 2; FLY.add(d); for (let i = 0; i < 30; i++) { const th = box(.22, .16, .16, 0x5e6573); const a = i / 30 * Math.PI * 2; th.position.set(0, Math.cos(a) * 1.36, Math.sin(a) * 1.36); th.rotation.x = -a; FLY.add(th); } const mk = box(.25, .5, .1, 0xffd23a); mk.position.set(.12, .8, 0); FLY.add(mk); } FLY.position.set(-2.8, 2.1, 0);
const STARTER = add(new THREE.Group()); { const m = cyl(.42, .42, 1.5, lp(0x3a3f4b, { metalness: .4 }), 18); m.rotation.z = Math.PI / 2; STARTER.add(m); } STARTER.position.set(-4, .75, .7);
const SOL = add(cyl(.22, .22, .9, lp(0xc9ced6, { metalness: .5, emissive: 0xffd23a, emissiveIntensity: 0 }), 14)); SOL.rotation.z = Math.PI / 2; SOL.position.set(-4, 1.35, .7);
const PINION = add(new THREE.Group()); { const g0 = cyl(.26, .26, .25, 0xd9822b, 12); g0.rotation.z = Math.PI / 2; PINION.add(g0); for (let i = 0; i < 8; i++) { const th = box(.25, .1, .1, 0xd9822b); const a = i / 8 * Math.PI * 2; th.position.set(0, Math.cos(a) * .3, Math.sin(a) * .3); th.rotation.x = -a; PINION.add(th); } }
// batería, llave, cables
const BAT = add(new THREE.Group()); { const b = box(1.6, 1.3, 1.1, lp(0x22252c)); b.position.y = .65; const lb = texPlane(1.3, .45, 260, 90, (x, w, h) => { x.fillStyle = '#ffd23a'; x.font = '900 52px I'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BATERÍA', w / 2, h / 2); }); lb.position.set(0, .7, .56); const t1 = cyl(.12, .12, .2, 0xe0303c, 10); t1.position.set(-.45, 1.4, 0); const t2 = cyl(.12, .12, .2, 0x2a2d36, 10); t2.position.set(.45, 1.4, 0); BAT.add(b, lb, t1, t2); BAT.userData.b = b; } BAT.position.set(-5.7, 0, .9);
const DASH = add(box(2, 1.6, .5, 0x2a2d36)); DASH.position.set(-5.7, 4.4, .2);
const KEY = add(new THREE.Group()); { const hd = box(.5, .5, .1, 0x1d2029); hd.position.y = .4; const sh = box(.12, .6, .06, 0xc9ced6); const ring = M(new THREE.TorusGeometry(.12, .03, 6, 12), lp(0xc9ced6)); ring.position.y = .75; KEY.add(hd, sh, ring); } KEY.position.set(-5.7, 4.4, .5); KEY.rotation.x = Math.PI / 2;
const WIRE1 = [V(-5.25, 1.5, .9), V(-4.8, 1.7, .8), V(-4.4, 1.6, .7)], WIRE2 = [V(-6.15, 1.5, .9), V(-5.7, 3.6, .4)];
function tubeP(pts, col, r = .05) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), L = d.length(); const c = cyl(r, r, L, col, 6); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); add(c); } }
tubeP(WIRE1, 0xe0303c, .06); tubeP(WIRE2, 0xe0303c, .05);
// combustible
const TANK = add(rbox(2.2, 1.4, 1.6, .2, lp(0x3a3f4b))); TANK.position.set(5.6, .9, -1);
const PUMP = add(cyl(.25, .25, .6, lp(0x2b5fd0, { emissive: 0x2b5fd0, emissiveIntensity: 0 }), 12)); PUMP.position.set(5.6, 1.9, -1);
const FUELP = [V(5.6, 2.2, -1), V(5.6, 5.6, -.9), V(1.8, 5.6, -.7), V(-1.8, 5.6, -.7)]; tubeP(FUELP.slice(0, 3), 0xffb020, .05);
// alternador y correa
const ALT = add(new THREE.Group()); { const b = cyl(.6, .6, 1, lp(0xc9ced6, { metalness: .5, roughness: .35 }), 20); b.rotation.z = Math.PI / 2; ALT.add(b); for (let i = 0; i < 8; i++) { const f = box(1.02, .06, .14, 0x9aa0aa); const a = i / 8 * Math.PI * 2; f.position.set(0, Math.cos(a) * .6, Math.sin(a) * .6); f.rotation.x = -a; ALT.add(f); } } ALT.position.set(3.4, 4.6, 1.2);
const PUL1 = add(cyl(.5, .5, .2, 0x2a2d36, 20)); PUL1.rotation.z = Math.PI / 2; PUL1.position.set(3, 2.1, 0);
const PUL2 = add(cyl(.32, .32, .2, 0x2a2d36, 16)); PUL2.rotation.z = Math.PI / 2; PUL2.position.set(2.8, 4.6, 1.2);
tubeP([V(2.95, 2.6, 0), V(2.95, 4.92, 1.2)], 0x1d2029, .05); tubeP([V(2.95, 1.6, 0), V(2.95, 4.28, 1.2)], 0x1d2029, .05);
const LAMP = add(sph(.45, lp(0xfff2b0, { emissive: 0xffd23a, emissiveIntensity: 0 }), 16)); LAMP.position.set(6, 4.6, 1);
const ELW = [V(3.4, 4.6, 1.7), V(5.6, 4.6, 1)], ELB = [V(3.4, 4.2, 1.7), V(3.4, 1.8, 2), V(-6.15, 1.8, 1.4), V(-6.15, 1.45, 1)];
// partículas
const AMP = parts(20, new THREE.MeshBasicMaterial({ color: 0xffd23a }), .08), FUEL = parts(24, new THREE.MeshBasicMaterial({ color: 0xffb020 }), .07), SPRAY = parts(40, new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: .8 }), .045), SPK = parts(28, new THREE.MeshBasicMaterial({ color: 0xbfe6ff }), .05), FIRE = parts(40, new THREE.MeshBasicMaterial({ color: 0xff6a1f }), .09), ELEC = parts(26, new THREE.MeshBasicMaterial({ color: 0x6cc4ff }), .07);
const ARR = arrow3d(0xff3b30, .9); add(ARR); ARR.rotation.z = Math.PI;
// ---------- tomas ----------
SHOTS = [
  [0, PS(2), [-4.6, 5.4, 8.5], [-5.2, 5.1, 7.2], [-5.2, 3.6, 0], [-5.6, 3.8, 0]],
  [PS(2), PS(4), [0, 7.5, 18], [-1, 7, 16.5], [-1, 3.2, 0], [-1, 3.2, 0]],
  [PS(4), PS(7), [-4.6, 3.8, 10], [-4.3, 3.6, 9], [-4.9, 2.3, .5], [-4.7, 2.3, .5]],
  [PS(7), PS(11), [-1.6, 3.4, 5.6], [-1.8, 3, 4.6], [-3.2, 1.6, .3], [-3.2, 1.6, .3]],
  [PS(11), PS(14), [-4.6, 5, 9], [-3.4, 5.4, 9], [-2.4, 2.5, 0], [-2.4, 2.5, 0]],
  [PS(14), PS(18), [4, 7.5, 8.5], [2.5, 7.2, 7.5], [2, 4.4, -.5], [1, 4.6, -.5]],
  [PS(18), PS(19), [-1, 8, 19], [1, 8, 19], [-.5, 3.2, 0], [-.5, 3.2, 0]],
  [PS(19), PS(24), [-.6, 4.8, 5.6], [-.4, 4.6, 4.8], [-.5, 4, 0], [-.5, 4, 0]],
  [PS(24), PS(27), [2.2, 6, 8], [-1.6, 6, 8], [0, 3.8, 0], [0, 3.8, 0]],
  [PS(27), PS(30), [-1.6, 3.6, 6], [-1.4, 3.3, 5.2], [-3.2, 1.6, .3], [-3.2, 1.6, .3]],
  [PS(30), PS(34), [6, 6.2, 7.5], [5.4, 5.8, 6.6], [3.6, 4, .6], [3.8, 4, .6]],
  [PS(34), PS(37), [-4.8, 3.2, 7.5], [-5, 3, 6.6], [-5.5, 1.9, .5], [-5.5, 1.9, .5]],
  [PS(37), END, [0, 7.5, 18], [1, 8, 19.5], [-.5, 3.4, 0], [-.5, 3.4, 0]]
];
SHAKE = [[KW.pum - .05, KW.pum + .5, .07], [KW.ruido, PS(14), .015]];
function along(pts, ph) { let L = 0; const sg = []; for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); sg.push(l); L += l; } let d = ph * L; for (let i = 0; i < sg.length; i++) { if (d <= sg[i]) return pts[i].clone().lerp(pts[i + 1], d / sg[i]); d -= sg[i]; } return pts[pts.length - 1].clone(); }
let crankA = 0, lastT = 0;
function animWorld(t) {
  sunAt(-1, 0, 0, 18);
  BLOCK.material.opacity = t > PS(3) ? .28 : 1;
  // llave: gira al inicio y en "al girar la llave"
  const keyTurn = (inn(t, KW.giras - .3, PS(2)) || inn(t, KW.uno, PS(7)) || inn(t, KW.clic - .3, PS(35))) ? 1 : 0; KEY.rotation.z = -keyTurn * eout(P(t, [KW.giras - .3, KW.uno, KW.clic - .3].filter(a => a <= t).pop() || 0, .3)) * 1.2;
  // velocidad del cigüeñal: motor de arranque (lento) → motor solo (rápido)
  const cranking = inn(t, KW.engancha, PS(19)) || inn(t, KW.giras, PS(2)); const running = t > KW.pum - .1 || inn(t, .9, PS(2)); const spd = running ? 9 : cranking ? 3 : 0; crankA += spd * Math.max(0, Math.min(.1, t - lastT)); if (t < lastT) crankA = spd * t; lastT = t; const A = crankA;
  CRANK.rotation.x = A; FLY.rotation.x = A; PUL1.rotation.x = A; PUL2.rotation.x = A * 1.6; ALT.rotation.x = A * 1.6;
  PISTONS.forEach((p, i) => { const ph = A + [0, Math.PI, Math.PI, 0][i]; p.position.y = 3.6 + Math.cos(ph) * .5; });
  // piñón: sale y engancha el volante; se suelta en "se desengancha"
  const out = inn(t, KW.empuja - .2, KW.sueltas + .8) ? eout(P(t, KW.empuja - .2, .5)) * (1 - eout(P(t, KW.sueltas + .3, .5))) : 0; PINION.position.set(lerp(-3.4, -2.8, out), lerp(.95, 1.05, out), .7 - out * .05); PINION.rotation.x = -A * 5;
  SOL.material.emissiveIntensity = inn(t, KW.solenoide1 - .2, PS(9)) || inn(t, KW.clic - .2, KW.clic + .6) ? .5 + .3 * Math.sin(t * 20) : 0;
  // corriente batería → solenoide
  AMP.visible = inn(t, KW.bateria1 - .3, PS(14)) || inn(t, KW.clic - .2, KW.clic + .5); for (let i = 0; i < 20; i++) { const p = along(WIRE1, (t * .8 + i / 20) % 1); setP(AMP, i, p.x, p.y + .05, p.z, AMP.visible, 1); } AMP.instanceMatrix.needsUpdate = true;
  // combustible: bomba → riel; rocío de los inyectores
  const fuelOn = t > KW.bomba - .3 && t < PS(37); PUMP.material.emissiveIntensity = inn(t, KW.bomba - .3, PS(18)) ? .5 : 0; FUEL.visible = fuelOn && t < PS(30); for (let i = 0; i < 24; i++) { const p = along(FUELP, (t * .5 + i / 24) % 1); setP(FUEL, i, p.x, p.y, p.z, FUEL.visible, 1); } FUEL.instanceMatrix.needsUpdate = true;
  SPRAY.visible = inn(t, KW.inyectores - .2, PS(19)) || inn(t, PS(19), PS(27)); for (let i = 0; i < 40; i++) { const c = i % 4, ph = (t * 1.5 + i / 40) % 1; setP(SPRAY, i, CX4[c] + Math.sin(i * 3) * ph * .25, 5 - ph * .9, -.4 + ph * .3 + Math.cos(i * 2) * ph * .15, SPRAY.visible, 1); } SPRAY.instanceMatrix.needsUpdate = true;
  // chispa y explosión en cada cilindro (cuando el pistón está arriba)
  const fireOn = t > KW.bujia - .3 && t < PS(30) || t > PS(37); SPK.visible = fireOn; FIRE.visible = t > KW.explosion - 1.2 && t < PS(27);
  for (let i = 0; i < 28; i++) { const c = i % 4, top = Math.cos(A + [0, Math.PI, Math.PI, 0][c]) > .85 || (t > KW.chispa - .2 && t < KW.chispa + .6 && c === 1); const a = i * 2.3; setP(SPK, i, CX4[c] + Math.cos(a) * .18, 4.95 + Math.sin(a) * .12, Math.sin(a * 2) * .15, fireOn && top, 1); } SPK.instanceMatrix.needsUpdate = true;
  for (let i = 0; i < 40; i++) { const c = i % 4, ph = Math.cos(A + [0, Math.PI, Math.PI, 0][c]), boom = ph > .3 ? 0 : 1 - (ph + 1) / 1.3; const a = i * 2.4; setP(FIRE, i, CX4[c] + Math.cos(a) * .25 * boom, 4.5 + Math.sin(a) * .2, Math.sin(a * 1.7) * .25 * boom, FIRE.visible && ph < .5 && ph > -.6, .6 + boom); } FIRE.instanceMatrix.needsUpdate = true;
  ARR.visible = inn(t, KW.explosion - .2, PS(24)); ARR.position.set(-.5, 4.6 - ((t * 1.5) % 1) * .6, .9);
  // alternador: electricidad a la lámpara y a la batería
  const elOn = t > KW.electricidad - .4 && t < PS(34) || t > PS(37); ELEC.visible = elOn; for (let i = 0; i < 26; i++) { const pth = i < 10 ? ELW : ELB, ph = (t * .5 + i / (i < 10 ? 10 : 16)) % 1; const p = along(pth, ph); setP(ELEC, i, p.x, p.y, p.z, elOn && (i < 10 || t > KW.cargar - .5), 1); } ELEC.instanceMatrix.needsUpdate = true;
  LAMP.material.emissiveIntensity = t > KW.luces - .3 && (t < PS(34) || t > PS(37)) ? 1 : 0;
  BAT.userData.b.material.emissive = new THREE.Color(t > KW.descargada - .2 && t < PS(37) ? 0xff2020 : 0x3ddc84); BAT.userData.b.material.emissiveIntensity = inn(t, KW.cargar - .3, PS(34)) ? .3 : inn(t, KW.descargada - .2, PS(37)) ? .3 + .2 * Math.sin(t * 8) : 0;
}
function overlay2d(t) {
  chip(t, KW.segundo - .4, PS(2), '1', 'segundo', 540, 520);
  const step = (a, b, n) => chip(t, a - .2, b, 'PASO ' + n, '', 540, 520);
  step(KW.uno, PS(7), 1); step(KW.dos, PS(14), 2); step(KW.tres, PS(18), 3); step(KW.cuatro, PS(27), 4); step(KW.cinco, PS(30), 5); step(KW.seis, PS(34), 6);
  label(t, KW.bateria1 - .2, PS(6) + 1.2, ['BATERÍA'], 540, 1080, 96); label(t, KW.solenoide1 - .2, PS(8), ['SOLENOIDE'], 540, 1080, 96);
  label(t, KW.pinon1 - .2, PS(9), ['PIÑÓN'], 540, 1080, 100); label(t, KW.volante - .2, PS(10), ['VOLANTE', 'DEL MOTOR'], 540, 1100); label(t, KW.cigueñal - .2, PS(11), ['CIGÜEÑAL'], 540, 1080, 96);
  label(t, KW.marcha1 - .4, PS(14), ['MOTOR DE', 'ARRANQUE'], 540, 1100, 80);
  label(t, KW.bomba - .2, PS(17), ['BOMBA DE', 'GASOLINA'], 540, 1100); label(t, KW.inyectores - .2, PS(18), ['INYECTORES'], 540, 1080, 92);
  label(t, KW.susc - .1, PS(19), ['¡SUSCRÍBETE!'], 540, 1100, 100);
  label(t, KW.pistones - .2, PS(21), ['PISTONES'], 540, 1080, 96); label(t, KW.bujia - .2, PS(22), ['BUJÍA'], 540, 1080, 100);
  label(t, KW.pum - .05, PS(23), ['¡PUM!'], 540, 1080, 130); label(t, KW.explosion - .2, PS(24), ['EXPLOSIÓN'], 540, 1080, 96);
  chip(t, KW.miles - .3, PS(27), 'MILES', 'por minuto', 540, 640);
  label(t, KW.solo - .4, PS(29), ['GIRA', 'SOLO'], 540, 1100, 96); label(t, KW.descansa - .5, PS(30), ['LA MARCHA', 'DESCANSA'], 540, 1100);
  label(t, KW.correa - .3, PS(32), ['CORREA'], 540, 1080, 96); label(t, KW.alternador1 - .2, PS(33), ['ALTERNADOR'], 540, 1080, 92);
  label(t, KW.cargar - .3, PS(34), ['CARGA LA', 'BATERÍA'], 540, 1100);
  label(t, KW.clic - .2, PS(36), ['CLIC =', 'BATERÍA'], 540, 1100); label(t, KW.revisa - .4, PS(37), ['REVISA EL', 'ALTERNADOR'], 540, 1100, 80);
  question(t, KW.coment, '¿Tu carro es de llave o de botón?', ['Llave', 'Botón'], 1320);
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
