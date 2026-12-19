// Basit 3D yapı taşları: kodla üretilen dokular, kutular, duvarlar, etkileşim noktaları.
import * as THREE from 'three';

/* ---------------- dokular (canvas ile) ---------------- */
const texCache = new Map();
function canvasTex(key, w, h, draw, repeat) {
  const k = key + '|' + (repeat || []).join(',');
  if (texCache.has(k)) return texCache.get(k);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  texCache.set(k, t);
  return t;
}
const rnd = (a, b) => a + Math.random() * (b - a);
function shadeHex(hex, f) {
  const c = new THREE.Color(hex); c.multiplyScalar(f); return '#' + c.getHexString();
}

export const T = {
  wood(color = '#5a3a26', rep = [1, 1]) {
    return canvasTex('wood' + color, 256, 256, (g, w, h) => {
      g.fillStyle = color; g.fillRect(0, 0, w, h);
      const n = 6, ph = h / n;
      for (let i = 0; i < n; i++) {
        g.fillStyle = shadeHex(color, rnd(0.82, 1.12)); g.fillRect(0, i * ph, w, ph - 2);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, i * ph + ph - 2, w, 2);
        const off = rnd(0, w); g.fillRect(off, i * ph, 2, ph);
        g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 1;
        for (let k = 0; k < 7; k++) {
          g.beginPath(); const y = i * ph + rnd(3, ph - 4); g.moveTo(0, y);
          for (let x = 0; x <= w; x += 32) g.lineTo(x, y + rnd(-1.5, 1.5)); g.stroke();
        }
      }
    }, rep);
  },
  wallpaper(base = '#33444c', line = '#3d525b', rep = [1, 1]) {
    return canvasTex('wp' + base + line, 256, 256, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      g.fillStyle = line; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 10, h);
      g.fillStyle = 'rgba(255,255,255,.05)';
      for (let y = 16; y < h; y += 32) for (let x = 21; x < w; x += 32) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${rnd(0, .06)})`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); }
    }, rep);
  },
  plaster(color = '#b89a76', rep = [1, 1]) {
    return canvasTex('pl' + color, 256, 256, (g, w, h) => {
      g.fillStyle = color; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,255,255'},${rnd(0, .07)})`; const s = rnd(1, 5); g.fillRect(rnd(0, w), rnd(0, h), s, s); }
      g.strokeStyle = 'rgba(60,40,20,.15)';
      for (let i = 0; i < 6; i++) { g.beginPath(); let x = rnd(0, w), y = rnd(0, h); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += rnd(-20, 20); y += rnd(5, 20); g.lineTo(x, y); } g.stroke(); }
    }, rep);
  },
  tiles(a = '#7a4a32', b = '#6a3e2a', rep = [1, 1]) {
    return canvasTex('ti' + a + b, 256, 256, (g, w, h) => {
      const s = 64;
      for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
        g.fillStyle = shadeHex((x + y) / s % 2 ? a : b, rnd(.9, 1.08)); g.fillRect(x, y, s, s);
        g.strokeStyle = 'rgba(0,0,0,.4)'; g.strokeRect(x + .5, y + .5, s - 1, s - 1);
      }
    }, rep);
  },
  brick(color = '#6a3a2e', rep = [1, 1]) {
    return canvasTex('br' + color, 256, 256, (g, w, h) => {
      g.fillStyle = '#3a2a24'; g.fillRect(0, 0, w, h);
      const bh = 32, bw = 64;
      for (let r = 0; r < h / bh; r++) for (let x = -bw; x < w; x += bw) {
        g.fillStyle = shadeHex(color, rnd(.8, 1.15)); g.fillRect(x + (r % 2) * bw / 2 + 2, r * bh + 2, bw - 4, bh - 4);
      }
    }, rep);
  },
  fabric(color = '#8b3a4a', rep = [1, 1]) {
    return canvasTex('fa' + color, 128, 128, (g, w, h) => {
      g.fillStyle = color; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(0,0,0,${y % 4 ? .06 : .0})`; g.fillRect(0, y, w, 1); }
      for (let x = 0; x < w; x += 2) { g.fillStyle = `rgba(255,255,255,${x % 4 ? .04 : 0})`; g.fillRect(x, 0, 1, h); }
    }, rep);
  },
  asphalt(rep = [1, 1]) {
    return canvasTex('as', 256, 256, (g, w, h) => {
      g.fillStyle = '#2a2a2e'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(255,255,255,${rnd(0, .06)})`; g.fillRect(rnd(0, w), rnd(0, h), 1.5, 1.5); }
    }, rep);
  },
  dirt(color = '#6a5a3e', rep = [1, 1]) {
    return canvasTex('di' + color, 256, 256, (g, w, h) => {
      g.fillStyle = color; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,240,200'},${rnd(0, .1)})`; const s = rnd(1, 4); g.fillRect(rnd(0, w), rnd(0, h), s, s); }
    }, rep);
  },
  // Sahne içi küçük resimler (fotoğraf, çizim, kağıt) için
  picture(key, w, h, draw) { return canvasTex('pic' + key, w, h, draw); }
};

/* ---------------- malzemeler ---------------- */
const matCache = new Map();
export function M(color, o = {}) {
  const k = color + JSON.stringify(o, (key, v) => (v && v.isTexture ? v.uuid : v));
  if (matCache.has(k)) return matCache.get(k);
  const m = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
  matCache.set(k, m);
  return m;
}
export const glassMat = new THREE.MeshStandardMaterial({ color: '#9fc4d8', transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.2, depthWrite: false });

/* ---------------- sahne kurucusu ---------------- */
export class Builder {
  constructor() {
    this.g = new THREE.Group();
    this.cols = [];      // {x0,x1,z0,z1} çarpışma kutuları
    this.items = [];     // etkileşim noktaları
    this.zones = [];     // {id,x0,x1,z0,z1}
    this.anim = [];      // her karede çağrılacak fonksiyonlar
    this.lights = { lamps: [] };
  }
  add(o, parent) { (parent || this.g).add(o); return o; }
  box(w, h, d, x, y, z, mat, o = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (o.ry) m.rotation.y = o.ry;
    m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false;
    this.add(m, o.parent);
    if (o.solid) {
      const sw = Math.abs(Math.cos(o.ry || 0)) > .5 ? w : d, sd = Math.abs(Math.cos(o.ry || 0)) > .5 ? d : w;
      this.cols.push({ x0: x - sw / 2, x1: x + sw / 2, z0: z - sd / 2, z1: z + sd / 2 });
    }
    return m;
  }
  cyl(rt, rb, h, x, y, z, mat, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, o.seg || 16), mat);
    m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = true;
    if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz;
    this.add(m, o.parent);
    if (o.solid) this.cols.push({ x0: x - rb, x1: x + rb, z0: z - rb, z1: z + rb });
    return m;
  }
  sphere(r, x, y, z, mat, o = {}) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 16, o.seg ? o.seg * .75 : 12), mat);
    m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = true;
    if (o.sx) m.scale.set(o.sx, o.sy || 1, o.sz || 1);
    this.add(m, o.parent);
    return m;
  }
  plane(w, h, x, y, z, mat, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    if (o.rx != null) m.rotation.x = o.rx; if (o.ry != null) m.rotation.y = o.ry;
    m.receiveShadow = o.recv !== false;
    this.add(m, o.parent);
    return m;
  }
  solid(x0, x1, z0, z1) { this.cols.push({ x0, x1, z0, z1 }); }
  /**
   * Eksene paralel duvar. axis 'x': z sabit, x0..x1 boyunca. axis 'z': x sabit, z0..z1 boyunca.
   * holes: [{a,b,y0,y1}] duvar boyunca a..b arası, y0..y1 yüksekliği boş.
   */
  wall(axis, fixed, a0, a1, h, t, mat, holes = [], o = {}) {
    holes = holes.slice().sort((p, q) => p.a - q.a);
    const seg = (a, b, y0, y1, solid) => {
      if (b - a < 1e-3 || y1 - y0 < 1e-3) return;
      const len = b - a, mid = (a + b) / 2, hy = (y0 + y1) / 2;
      const m = axis === 'x'
        ? this.box(len, y1 - y0, t, mid, hy, fixed, mat, { solid: false })
        : this.box(t, y1 - y0, len, fixed, hy, mid, mat, { solid: false });
      if (o.uv) fixUV(m, axis === 'x' ? len : len, y1 - y0, o.uv);
      if (solid) {
        if (axis === 'x') this.solid(a, b, fixed - t / 2, fixed + t / 2);
        else this.solid(fixed - t / 2, fixed + t / 2, a, b);
      }
    };
    let cur = a0;
    for (const hl of holes) {
      seg(cur, hl.a, 0, h, true);
      seg(hl.a, hl.b, 0, hl.y0, hl.y0 > 0.3);
      seg(hl.a, hl.b, hl.y1, h, false);
      if (hl.y0 > 0.3) { /* pencere: alt kısım zaten katı */ }
      cur = hl.b;
    }
    seg(cur, a1, 0, h, true);
  }
  /** Pencere çerçevesi + cam. */
  window(axis, fixed, a, b, y0, y1, frameMat) {
    const w = b - a, h = y1 - y0, mid = (a + b) / 2, my = (y0 + y1) / 2, f = 0.06, d = 0.14;
    const P = (along, y, sx, sy, sz) => axis === 'x' ? this.box(sx, sy, sz, along, y, fixed, frameMat, { cast: false }) : this.box(sz, sy, sx, fixed, y, along, frameMat, { cast: false });
    P(mid, y0 + f / 2, w, f, d); P(mid, y1 - f / 2, w, f, d); P(a + f / 2, my, f, h, d); P(b - f / 2, my, f, h, d);
    P(mid, my, f * .6, h, d * .6); P(mid, my, w, f * .6, d * .6);
    P(mid, y0 - 0.03, w + 0.12, 0.05, 0.28); // pervaz
    const g = axis === 'x' ? this.plane(w, h, mid, my, fixed, glassMat, { recv: false }) : this.plane(w, h, fixed, my, mid, glassMat, { ry: Math.PI / 2, recv: false });
    g.castShadow = false; g.renderOrder = 2;
    return g;
  }
  /** Etkileşim: id, tür ('home' | 'hs' | 'talk' | 'exit'), konum, yazı. */
  item(def) {
    const it = Object.assign({ reach: 2.2, r: 0.35 }, def);
    if (!it.mesh) {
      it.mesh = new THREE.Mesh(new THREE.SphereGeometry(it.r, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
      it.mesh.position.copy(it.pos);
      this.add(it.mesh);
    }
    it.mesh.userData.item = it;
    it.mesh.traverse(o => { o.userData.item = it; });
    this.items.push(it);
    return it;
  }
  zone(id, x0, x1, z0, z1) { this.zones.push({ id, x0, x1, z0, z1 }); }
  lamp(x, y, z, color = '#ffd58a', intensity = 6, dist = 7, shadow = false) {
    const l = new THREE.PointLight(color, intensity, dist, 1.6);
    l.position.set(x, y, z); l.castShadow = shadow;
    if (shadow) { l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.004; }
    this.add(l); this.lights.lamps.push(l);
    return l;
  }
}

function fixUV(mesh, w, h, scale) {
  // Kutu yüzlerinde dokuyu boyuta göre tekrarla
  const uv = mesh.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / scale, uv.getY(i) * h / scale);
  uv.needsUpdate = true;
}
export { fixUV };

/* ---------------- dış dünya parçaları ---------------- */
export function skyColors(hour) {
  if (hour < 6 || hour >= 21) return { top: '#05070f', bot: '#141a30', sun: 0.0, amb: 0.18, fog: '#0a0d18', night: true };
  if (hour < 8) return { top: '#4a5a8a', bot: '#e8a070', sun: 0.6, amb: 0.45, fog: '#8a7a80', night: false };
  if (hour < 17) return { top: '#6f9cc8', bot: '#c8d8e4', sun: 1.6, amb: 0.75, fog: '#a8b4c0', night: false };
  if (hour < 19) return { top: '#4a4a7a', bot: '#e0804a', sun: 0.7, amb: 0.45, fog: '#806070', night: false };
  return { top: '#141a3a', bot: '#5a3a5a', sun: 0.15, amb: 0.28, fog: '#2a2236', night: true };
}

export function skyDome(hour) {
  const s = skyColors(hour);
  const geo = new THREE.SphereGeometry(200, 24, 12);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(s.top) }, bot: { value: new THREE.Color(s.bot) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 vP; void main(){ float t = clamp(vP.y*1.6+0.1,0.0,1.0); gl_FragColor = vec4(mix(bot, top, t), 1.0); }'
  });
  const m = new THREE.Mesh(geo, mat);
  m.renderOrder = -1;
  return m;
}

/** Yağmur: verilen dış alan kutularında düşen çizgiler. */
export function rain(areas, count = 1400) {
  const pos = new Float32Array(count * 6);
  const pick = () => areas[Math.floor(Math.random() * areas.length)];
  const drops = [];
  for (let i = 0; i < count; i++) {
    const a = pick();
    drops.push({ a, x: rnd(a.x0, a.x1), y: rnd(0, 14), z: rnd(a.z0, a.z1), v: rnd(9, 13) });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.LineBasicMaterial({ color: '#9fb0c8', transparent: true, opacity: 0.35 });
  const lines = new THREE.LineSegments(geo, mat);
  lines.frustumCulled = false;
  const update = dt => {
    for (let i = 0; i < count; i++) {
      const d = drops[i]; d.y -= d.v * dt;
      if (d.y < 0) { d.y = rnd(10, 14); d.x = rnd(d.a.x0, d.a.x1); d.z = rnd(d.a.z0, d.a.z1); }
      pos.set([d.x, d.y, d.z, d.x + 0.02, d.y + 0.35, d.z], i * 6);
    }
    geo.attributes.position.needsUpdate = true;
  };
  update(0);
  return { obj: lines, update };
}

/** Karakter figürü: gövde, kafa, yüz (kaşlar, ağız). g.userData: head, mouth. */
export function person(b, x, z, ry, look, o = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0;
  const skin = M(look.skin || '#d9a982', { roughness: 0.7 }), cloth = M('#ffffff', { map: T.fabric(look.cloth || '#3a2a3a') }), hair = M(look.hair || '#1c120e', { roughness: 0.9 });
  const legs = M('#ffffff', { map: T.fabric(look.legs || '#2a2420') });
  const sit = !!o.sit;
  const hipY = sit ? 0.48 : 0.9;
  if (sit) {
    b.box(0.17, 0.16, 0.48, -0.1, hipY - 0.02, 0.2, legs, { parent: g }); b.box(0.17, 0.16, 0.48, 0.1, hipY - 0.02, 0.2, legs, { parent: g });
    b.box(0.15, 0.46, 0.15, -0.1, 0.23, 0.42, legs, { parent: g }); b.box(0.15, 0.46, 0.15, 0.1, 0.23, 0.42, legs, { parent: g });
  } else {
    b.box(0.16, 0.88, 0.18, -0.1, 0.44, 0, legs, { parent: g }); b.box(0.16, 0.88, 0.18, 0.1, 0.44, 0, legs, { parent: g });
  }
  b.box(0.18, 0.07, 0.26, -0.1, 0.035, sit ? 0.46 : 0.04, M('#1a120c'), { parent: g }); b.box(0.18, 0.07, 0.26, 0.1, 0.035, sit ? 0.46 : 0.04, M('#1a120c'), { parent: g });
  if (look.female) { const sk = b.cyl(0.2, 0.34, sit ? 0.4 : 0.78, 0, sit ? hipY + 0.05 : 0.55, sit ? 0.08 : 0, cloth, { parent: g }); if (sit) sk.rotation.x = -0.3; }
  const torsoY = hipY + 0.32;
  b.box(0.46, 0.64, 0.26, 0, torsoY, 0, cloth, { parent: g });
  if (look.collar) b.box(0.2, 0.12, 0.05, 0, torsoY + 0.27, 0.13, M(look.collar), { parent: g, cast: false });
  if (look.shawl || look.wrap) b.box(0.5, 0.26, 0.3, 0, torsoY + 0.22, 0, M('#ffffff', { map: T.fabric(look.shawl || '#3a3030') }), { parent: g });
  // kollar
  const arm = (sx) => { const a = new THREE.Group(); a.position.set(sx * 0.3, torsoY + 0.27, 0); b.box(0.12, 0.6, 0.13, 0, -0.29, sit ? 0.06 : 0, cloth, { parent: a }); b.sphere(0.06, 0, -0.62, sit ? 0.12 : 0, skin, { parent: a }); if (sit) a.rotation.x = -0.6; g.add(a); return a; };
  arm(-1); arm(1);
  // kafa
  const head = new THREE.Group(); head.position.set(0, torsoY + 0.36, 0); g.add(head);
  b.cyl(0.06, 0.07, 0.12, 0, 0.04, 0, skin, { parent: head });
  b.sphere(0.125, 0, 0.21, 0.01, skin, { parent: head, sy: 1.18, sz: 1.02 });
  b.sphere(0.13, 0, 0.27, -0.025, hair, { parent: head, sy: 0.85 });
  if (look.female) b.box(0.27, 0.32, 0.1, 0, 0.16, -0.07, hair, { parent: head });
  b.sphere(0.035, -0.125, 0.2, 0, skin, { parent: head, sx: 0.5 }); b.sphere(0.035, 0.125, 0.2, 0, skin, { parent: head, sx: 0.5 });
  const white = M('#f4f0ea', { roughness: 0.4 }), iris = M(look.eye || '#2a1a10', { roughness: 0.3 });
  [-0.045, 0.045].forEach(ex => { b.sphere(0.022, ex, 0.235, 0.115, white, { parent: head, cast: false, seg: 10 }); b.sphere(0.012, ex, 0.235, 0.133, iris, { parent: head, cast: false, seg: 8 }); b.box(0.055, 0.012, 0.02, ex, 0.27, 0.12, hair, { parent: head, cast: false }); });
  b.box(0.026, 0.05, 0.03, 0, 0.2, 0.13, skin, { parent: head, cast: false });
  const mouth = b.box(0.065, 0.014, 0.02, 0, 0.145, 0.12, M('#6a2a28'), { parent: head, cast: false });
  if (look.mous) b.box(0.1, 0.022, 0.025, 0, 0.168, 0.125, hair, { parent: head, cast: false });
  if (look.bruise) b.sphere(0.03, 0.07, 0.22, 0.1, M('#6a4a6a'), { parent: head, cast: false, sx: 1, sy: 0.7, sz: 0.4 });
  if (look.glasses) {
    const gm = M('#1a1a1a', { metalness: 0.6, roughness: 0.3 });
    [-0.045, 0.045].forEach(ex => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.005, 6, 16), gm); r.position.set(ex, 0.235, 0.14); head.add(r); });
    b.box(0.03, 0.005, 0.005, 0, 0.24, 0.14, gm, { parent: head, cast: false });
  }
  if (look.hat) { b.cyl(0.24, 0.24, 0.02, 0, 0.34, 0, M(look.hat), { parent: head }); b.cyl(0.13, 0.14, 0.13, 0, 0.41, 0, M(look.hat), { parent: head }); }
  g.userData.head = head; g.userData.mouth = mouth; g.userData.baseRy = ry || 0;
  b.add(g);
  return g;
}
