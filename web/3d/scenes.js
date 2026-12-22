// Sahneler: dedektifin evi ve Rosa'nın evi (Vaka 1 olay yeri).
import { mirror } from './mirror.js';
import * as THREE from 'three';
import { glassMat, Builder, M, T, skyDome, skyColors, rain, fixUV } from './kit.js';

const H = 2.7; // tavan yüksekliği

// Abajur: yanarken içindeki ışıktan etkilenmez, yoksa bembeyaz patlar
const abajur = yanik => yanik
  ? new THREE.MeshBasicMaterial({ color: '#d9a45c', side: THREE.DoubleSide })
  : M('#f0e4cc', { side: THREE.DoubleSide });

/* ---------------- ortak: gökyüzü + ışık ---------------- */
export function environment(b, scene, hour, opts) {
  const s = skyColors(hour);
  b.add(skyDome(hour));
  scene.fog = new THREE.Fog(s.fog, 18, 70);
  const hemi = new THREE.HemisphereLight(s.night ? '#4a5678' : s.top, '#2a1a14', s.night ? s.amb * 3.2 : s.amb * 0.9);   // gece: ay ışığı, simsiyah olmasın
  b.add(hemi);
  const amb = new THREE.AmbientLight('#ffe8d0', s.night ? 0.5 : 0.45);
  b.add(amb);
  if (s.sun > 0) {
    const sun = new THREE.DirectionalLight(hour < 12 ? '#ffe2b8' : hour >= 17 ? '#ffb070' : '#fff4e0', s.sun * 1.6);
    const ang = ((hour - 6) / 13) * Math.PI;
    sun.position.set(opts.sunX + Math.cos(ang) * 14, 4 + Math.sin(ang) * 12, opts.sunZ);
    sun.target.position.set(opts.cx, 0, opts.cz);
    sun.castShadow = opts.shadows;
    if (opts.shadows) {
      sun.shadow.mapSize.set(2048, 2048);
      const c = sun.shadow.camera; c.left = -12; c.right = 12; c.top = 12; c.bottom = -12; c.near = 1; c.far = 60;
      sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    }
    b.add(sun); b.add(sun.target);
  } else {
    const moon = new THREE.DirectionalLight('#8090c0', 0.6);
    moon.position.set(opts.sunX, 14, opts.sunZ); moon.target.position.set(opts.cx, 0, opts.cz);
    b.add(moon); b.add(moon.target);
  }
  // gündüz iç mekana pencerelerden yansıyan ışık
  if (!s.night && opts.fill) opts.fill.forEach(([x, y, z]) => { const l = new THREE.PointLight(hour >= 17 ? '#ffc8a0' : '#e8eeff', s.sun * (opts.fillI || 4), 9, 1.2); l.position.set(x, opts.fillY || Math.max(y, 2.2), z); b.add(l); });   // tavana yakın: yüzlerin dibinde parlamasın
  return s;
}

/* ---------------- şehir sokağı (evin dışı) ---------------- */
function cityOutside(b, night, mobile) {
  const asph = M('#ffffff', { map: T.asphalt([30, 30]), roughness: 0.6 });
  b.plane(120, 120, 5, -0.02, 0, asph, { rx: -Math.PI / 2 });
  const side = M('#8a8580', { map: T.tiles('#8a8580', '#7e7974', [12, 12]), roughness: 0.9 });
  // kaldırımlar
  b.box(40, 0.12, 2.6, 5, 0.04, -1.3, side, { cast: false });
  b.box(2.6, 0.12, 30, 11.3, 0.04, 12, side, { cast: false });
  // yol çizgileri
  const lineM = M('#d8d0b0', { roughness: 0.7 });
  for (let x = -14; x < 26; x += 3) b.box(1.4, 0.01, 0.12, x, 0.005, -6, lineM, { cast: false, recv: false });
  for (let z = -4; z < 24; z += 3) b.box(0.12, 0.01, 1.4, 16, 0.005, z, lineM, { cast: false, recv: false });
  // karşı binalar
  const cols = ['#6a3a2e', '#5a4a3e', '#4a3a3a', '#7a5a42', '#5a3a30'];
  const winLit = M('#ffd58a', { emissive: '#ffb84a', emissiveIntensity: 1.4 });
  const winDark = M('#1a2230', { roughness: 0.2, metalness: 0.3 });
  const facade = (x0, x1, z, face) => {
    let x = x0, i = 0;
    while (x < x1) {
      const w = 5 + ((i * 7) % 4), h = 7 + ((i * 5) % 8);
      const mat = M('#ffffff', { map: T.brick(cols[i % cols.length], [w / 2, h / 2]) });
      const m = face === 'z' ? b.box(w, h, 6, x + w / 2, h / 2, z, mat) : b.box(6, h, w, z, h / 2, x + w / 2, mat);
      fixUV(m, 1, 1, 1);
      for (let fy = 1.4; fy < h - 1; fy += 2.8) for (let fx = 0.9; fx < w - 0.6; fx += 1.6) {
        const lit = night && Math.random() < 0.35;
        const wm = lit ? winLit : winDark;
        if (face === 'z') b.box(0.8, 1.2, 0.05, x + fx + 0.4, fy + 0.6, z + 3.01, wm, { cast: false });
        else b.box(0.05, 1.2, 0.8, z - 3.01, fy + 0.6, x + fx + 0.4, wm, { cast: false });
      }
      x += w + 0.2; i++;
    }
  };
  facade(-30, 34, -19, 'z');
  facade(-4, 34, 26, 'x');
  // sokak lambaları
  const pole = M('#1e1e22', { metalness: 0.6, roughness: 0.4 });
  const glow = M('#fff1c8', { emissive: night ? '#ffd58a' : '#000000', emissiveIntensity: night ? 2 : 0 });
  [[3, -2.3], [12.2, 6]].forEach(([x, z], i) => {
    b.cyl(0.06, 0.08, 4.2, x, 2.1, z, pole);
    b.box(0.5, 0.18, 0.3, x, 4.25, z, pole);
    b.box(0.36, 0.06, 0.22, x, 4.14, z, glow, { cast: false });
    if (night && (!mobile || i === 0)) b.lamp(x, 4.0, z, '#ffcf80', 18, 14);
  });
  // yağmur
  const r = rain([{ x0: -12, x1: 24, z0: -14, z1: -0.3 }, { x0: 10.3, x1: 24, z0: -0.3, z1: 18 }], mobile ? 600 : 1400);
  b.add(r.obj); b.anim.push(r.update);
}

/* ======================================================================
   DEDEKTİFİN EVİ
   Yatak odası x 0..4, salon x 4..10, z 0..4.5. Kuzey duvarda (z=0) pencereler,
   doğu duvarda (x=10) ön kapı.
   ====================================================================== */
export function buildHome(scene, o) {
  const b = new Builder();
  const ch = o.ch, isAsli = o.chId === 'asli';
  const sky = environment(b, scene, o.hour, { sunX: 5, sunZ: -16, cx: 5, cz: 2, shadows: o.shadows, fill: [[2.4, 0, 1.3], [7.9, 0, 1.5]], fillY: 1.4, fillI: 3.4 });   // evde yüzü yanacak kimse yok: ışık alçakta, tavanda beyaz leke yapmaz
  const night = sky.night || o.hour >= 18 || o.hour < 8;
  cityOutside(b, sky.night, o.mobile);

  // zemin ve tavan
  const floorM = M('#ffffff', { map: T.wood(ch.floorWood, [3, 3]), roughness: 0.7 });
  b.box(4, 0.1, 4.5, 2, -0.05, 2.25, floorM, { cast: false });
  b.box(6, 0.1, 4.5, 7, -0.05, 2.25, floorM, { cast: false });
  const ceil = M('#e8e0d4', { map: T.plaster('#e8e0d4', [3, 3]) });
  b.box(10.3, 0.1, 4.8, 5, H + 0.05, 2.25, ceil, { cast: true });

  // duvarlar
  const wallA = M('#ffffff', { map: T.wallpaper(ch.wall, ch.wallLine, [1, 1]) });
  const wallS = M('#ffffff', { map: T.wallpaper(ch.wall2, ch.wallLine2, [1, 1]) });
  const t = 0.15;
  b.wall('x', 0, 0, 4, H, t, wallA, [{ a: 1.3, b: 2.7, y0: 0.9, y1: 2.2 }], { uv: 1.2 });
  b.wall('x', 0, 4, 10.08, H, t, wallS, [{ a: 5.6, b: 7.2, y0: 0.9, y1: 2.2 }], { uv: 1.2 });
  b.wall('x', 4.5, 0, 4, H, t, wallA, [], { uv: 1.2 });
  b.wall('x', 4.5, 4, 10.08, H, t, wallS, [], { uv: 1.2 });
  b.wall('z', 0, -0.08, 4.58, H, t, wallA, [], { uv: 1.2 });
  b.wall('z', 4, 0, 4.5, H, t, wallA, [{ a: 2.8, b: 3.7, y0: 0, y1: 2.1 }], { uv: 1.2 });
  b.wall('z', 10, -0.08, 4.58, H, t, wallS, [{ a: 1.8, b: 2.8, y0: 0, y1: 2.15 }], { uv: 1.2 });
  // süpürgelik
  const trim = M('#2a1a12', { roughness: 0.6 });
  [[2, 0.09, 4], [7, 0.09, 6]].forEach(([x, z, w]) => b.box(w, 0.12, 0.03, x, 0.06, z, trim, { cast: false }));
  [[2, 4.41, 4], [7, 4.41, 6]].forEach(([x, z, w]) => b.box(w, 0.12, 0.03, x, 0.06, z, trim, { cast: false }));
  // kapı pervazları (iç geçiş)
  const frameM = M('#3a2418', { roughness: 0.6 });
  b.box(0.22, 2.1, 0.08, 4, 1.05, 2.76, frameM); b.box(0.22, 2.1, 0.08, 4, 1.05, 3.74, frameM); b.box(0.22, 0.1, 1.06, 4, 2.13, 3.25, frameM);
  // pencereler
  const winF = M('#c4bdb0', { roughness: 0.7 });   // güneş vurunca göz almasın
  const paneM = glassMat.clone(); paneM.roughness = 0.6;   // oda ışığı camda parlak top gibi yansımasın
  [[1.3, 2.7], [5.6, 7.2]].forEach(([x0, x1]) => { b.window('x', 0, x0, x1, 0.9, 2.2, winF).material = paneM; });
  // perdeler
  const cur = M('#ffffff', { map: T.fabric(ch.accent), side: THREE.DoubleSide });
  [[1.05, 0.12], [2.95, 0.12], [5.35, 0.12], [7.45, 0.12]].forEach(([x, z]) => {
    const m = b.box(0.45, 2.1, 0.04, x, 1.45, z, cur);
    m.scale.x = 1;
  });
  b.cyl(0.015, 0.015, 2.4, 2.0, 2.45, 0.14, trim, { rz: Math.PI / 2 });
  b.cyl(0.015, 0.015, 2.4, 6.4, 2.45, 0.14, trim, { rz: Math.PI / 2 });

  /* ---- yatak odası ---- */
  const woodD = M('#ffffff', { map: T.wood('#4a2c1c') });
  const woodL = M('#ffffff', { map: T.wood('#7a5236') });
  // yatak (başı batı duvarında)
  b.box(2.1, 0.32, 1.5, 1.12, 0.26, 3.3, woodD, { solid: true });
  b.box(0.08, 1.05, 1.5, 0.11, 0.6, 3.3, woodD);
  b.box(2.0, 0.2, 1.42, 1.12, 0.5, 3.3, M('#efe9e0', { map: T.fabric('#efe9e0') }));
  const blanket = b.box(1.35, 0.08, 1.48, 1.45, 0.62, 3.3, M('#ffffff', { map: T.fabric(ch.accent) }));
  blanket.rotation.z = 0.02;
  b.box(0.45, 0.14, 0.62, 0.42, 0.68, 3.0, M('#f4efe6', { map: T.fabric('#f4efe6') }));
  b.box(0.45, 0.14, 0.62, 0.42, 0.68, 3.62, M('#f4efe6', { map: T.fabric('#f4efe6') }));
  b.item({ id: 'bed', kind: 'home', label: 'Yatak', pos: new THREE.Vector3(1.2, 0.6, 3.3), r: 0.6 });
  // komodin
  b.box(0.45, 0.55, 0.42, 0.33, 0.275, 2.18, woodL, { solid: true });
  b.box(0.36, 0.14, 0.02, 0.33, 0.38, 2.4, woodD);
  // komodin lambası
  b.cyl(0.05, 0.07, 0.3, 0.25, 0.7, 2.12, M('#c9a060', { metalness: 0.5, roughness: 0.4 }));
  b.cyl(0.08, 0.15, 0.18, 0.25, 0.9, 2.12, abajur(night));
  if (night) b.lamp(0.45, 1.05, 2.2, '#ffc070', 0.9, 4);
  // kedi Pamuk ya da Kemal'in kahvesi
  if (isAsli) {
    const cat = new THREE.Group(); cat.position.set(1.95, 0.7, 3.55); cat.rotation.y = -0.6;
    const fur = M('#f4f0ea', { roughness: 1 });
    b.sphere(0.17, 0, 0.1, 0, fur, { parent: cat, sx: 1.4, sy: 0.75, sz: 1 });
    b.sphere(0.1, 0.2, 0.17, 0.02, fur, { parent: cat });
    const ear = new THREE.ConeGeometry(0.035, 0.07, 4);
    [-0.045, 0.045].forEach(dz => { const e = new THREE.Mesh(ear, fur); e.position.set(0.22, 0.27, dz); cat.add(e); });
    b.sphere(0.014, 0.29, 0.19, 0.035, M('#3a7a50', { emissive: '#204020' }), { parent: cat, cast: false });
    b.sphere(0.014, 0.29, 0.19, -0.035, M('#3a7a50', { emissive: '#204020' }), { parent: cat, cast: false });
    const tail = b.cyl(0.025, 0.03, 0.35, -0.24, 0.06, 0.12, fur, { parent: cat, rz: 1.3 }); tail.rotation.y = 0.8;
    b.add(cat);
    let tt = 0; b.anim.push(dt => { tt += dt; cat.scale.y = 1 + Math.sin(tt * 2.2) * 0.025; tail.rotation.x = Math.sin(tt * 1.3) * 0.25; });
    b.item({ id: 'pet', kind: 'home', label: 'Pamuk', mesh: cat });
  } else {
    b.cyl(0.04, 0.035, 0.09, 0.42, 0.6, 2.24, M('#efe9e0'));
    b.cyl(0.032, 0.032, 0.005, 0.42, 0.645, 2.24, M('#2a160c'));
    b.box(0.06, 0.1, 0.04, 0.24, 0.6, 2.32, M('#d8e0e8'));
    b.item({ id: 'pet', kind: 'home', label: 'Komodin', pos: new THREE.Vector3(0.33, 0.6, 2.18), r: 0.3 });
  }
  // şifonyer ve kişisel eşya
  b.box(0.95, 0.85, 0.45, 3.35, 0.425, 0.32, woodD, { solid: true });
  for (let i = 0; i < 3; i++) { b.box(0.85, 0.22, 0.02, 3.35, 0.18 + i * 0.26, 0.555, woodL); b.box(0.12, 0.025, 0.03, 3.35, 0.2 + i * 0.26, 0.57, M('#c9a060', { metalness: 0.6, roughness: 0.3 })); }
  if (isAsli) {
    const photo = T.picture('asliphoto', 128, 160, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a89070'); gr.addColorStop(1, '#6a5440'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#2a2018'; g.beginPath(); g.arc(48, 46, 15, 0, 7); g.fill(); g.fillRect(28, 62, 42, 80); g.fillStyle = '#1a1410'; g.fillRect(30, 40, 38, 10);
      g.fillStyle = '#3a2a20'; g.beginPath(); g.arc(86, 82, 11, 0, 7); g.fill(); g.fillRect(72, 94, 28, 48);
      g.fillStyle = 'rgba(255,240,200,.15)'; g.fillRect(0, 0, w, h);
    });
    const fr = new THREE.Group(); fr.position.set(3.25, 0.98, 0.3); fr.rotation.y = 0.25; fr.rotation.x = -0.12;
    b.box(0.2, 0.25, 0.02, 0, 0, 0, M('#2a1a10'), { parent: fr });
    b.plane(0.16, 0.2, 0, 0, 0.011, M('#ffffff', { map: photo, roughness: 0.4 }), { parent: fr });
    b.add(fr);
    b.item({ id: 'item', kind: 'home', label: ch.item.l, mesh: fr });
  } else {
    const draw = T.picture('ela', 192, 140, (g, w, h) => {
      g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffd000'; g.beginPath(); g.arc(160, 26, 18, 0, 7); g.fill();
      g.strokeStyle = '#ffb000'; g.lineWidth = 3; for (let a = 0; a < 6.28; a += 0.6) { g.beginPath(); g.moveTo(160 + Math.cos(a) * 22, 26 + Math.sin(a) * 22); g.lineTo(160 + Math.cos(a) * 30, 26 + Math.sin(a) * 30); g.stroke(); }
      g.strokeStyle = '#2a4aa0'; g.lineWidth = 4;
      const fig = (x, s) => { g.beginPath(); g.arc(x, 62 - s * 8, 9 * s, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, 72 - s * 8 + 9 * s - 9); g.lineTo(x, 104); g.moveTo(x, 104); g.lineTo(x - 10, 126); g.moveTo(x, 104); g.lineTo(x + 10, 126); g.moveTo(x - 14, 84); g.lineTo(x + 14, 84); g.stroke(); };
      fig(60, 1.3); g.strokeStyle = '#d02060'; fig(100, 1);
      g.fillStyle = '#20a040'; g.fillRect(0, 128, w, 12);
      g.fillStyle = '#333'; g.font = '14px sans-serif'; g.fillText('Babam dedektif', 10, 20);
    });
    const p = b.plane(0.42, 0.31, 3.35, 1.45, 0.085, M('#ffffff', { map: draw, roughness: 0.9, side: THREE.DoubleSide }));
    b.box(0.03, 0.03, 0.02, 3.35, 1.58, 0.09, M('#c02020'));
    b.item({ id: 'item', kind: 'home', label: ch.item.l, mesh: p });
  }
  // dolap
  b.box(0.5, 2.1, 1.2, 3.68, 1.05, 1.45, woodD, { solid: true });
  b.box(0.02, 1.9, 0.02, 3.42, 1.05, 1.45, M('#1a0e08'));
  // halı
  b.plane(1.6, 2.2, 2.6, 0.005, 2.7, M('#ffffff', { map: T.fabric('#5a2a30', [3, 3]) }), { rx: -Math.PI / 2 });
  // pencere etkileşimi
  b.item({ id: 'win', kind: 'home', label: 'Pencere', pos: new THREE.Vector3(2.0, 1.5, 0.05), r: 0.6 });
  // tavan lambası: ışık uzaklıkla yavaş azalır, yoksa dibindeki tavan bembeyaz yanarken yer karanlıkta kalıyor
  const tavanLambasi = (x, guc, golge) => { b.lamp(x, H - 0.75, 2.25, '#ffd090', guc, 7, golge).decay = 0.7; };
  const shadeM = abajur(night);
  b.cyl(0.005, 0.005, 0.4, 2, H - 0.2, 2.25, trim);
  b.cyl(0.12, 0.26, 0.2, 2, H - 0.45, 2.25, shadeM, { cast: false });
  if (night) tavanLambasi(2, 2.6, o.shadows);

  /* ---- salon ---- */
  const sofaM = M('#ffffff', { map: T.fabric(ch.sofa) });
  b.box(2.2, 0.42, 0.85, 6.1, 0.21, 4.0, sofaM, { solid: true });
  b.box(2.2, 0.55, 0.2, 6.1, 0.65, 4.33, sofaM);
  b.box(0.2, 0.62, 0.85, 4.95, 0.31, 4.0, sofaM); b.box(0.2, 0.62, 0.85, 7.25, 0.31, 4.0, sofaM);
  [5.55, 6.65].forEach(x => b.box(1.05, 0.14, 0.7, x, 0.48, 3.95, sofaM));
  // sehpa
  b.box(1.1, 0.05, 0.6, 6.1, 0.42, 2.9, woodL, { solid: true });
  [[5.6, 2.65], [6.6, 2.65], [5.6, 3.15], [6.6, 3.15]].forEach(([x, z]) => b.box(0.05, 0.4, 0.05, x, 0.2, z, woodD));
  b.cyl(0.04, 0.035, 0.09, 6.3, 0.49, 2.85, M('#efe9e0'));
  b.box(0.3, 0.02, 0.22, 5.9, 0.455, 2.95, M('#d8ccb2'));
  // çalışma masası + dosyalar
  b.box(1.5, 0.05, 0.7, 8.6, 0.76, 0.45, woodD, { solid: true });
  [[7.9, 0.15], [9.3, 0.15], [7.9, 0.75], [9.3, 0.75]].forEach(([x, z]) => b.box(0.05, 0.74, 0.05, x, 0.37, z, woodD));
  const paper = T.picture('paper', 128, 160, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a5048'; for (let y = 18; y < h - 10; y += 9) g.fillRect(12, y, rnd(50, 104), 2); g.fillStyle = '#8a1a1a'; g.fillRect(12, 6, 40, 6); });
  const files = new THREE.Group();
  const pm = M('#ffffff', { map: paper, roughness: 0.95 });
  [[8.35, 0.42, 0.2], [8.6, 0.5, -0.15], [8.85, 0.38, 0.05]].forEach(([x, z, r]) => { const p = b.plane(0.21, 0.29, x, 0.787, z, pm, { rx: -Math.PI / 2, parent: files }); p.rotation.z = r; });
  b.box(0.24, 0.03, 0.32, 9.05, 0.8, 0.5, M('#8a6a3a'), { parent: files });
  b.add(files);
  b.item({ id: 'files', kind: 'home', label: 'Vaka dosyaları', mesh: files });
  b.box(0.36, 0.38, 0.36, 8.6, 0.25, 1.1, woodD, { solid: true }); // sandalye oturağı
  b.box(0.36, 0.5, 0.04, 8.6, 0.65, 1.28, woodD);
  // masa lambası
  b.cyl(0.07, 0.08, 0.02, 9.25, 0.79, 0.3, M('#2a3a2a', { metalness: 0.5 }));
  b.cyl(0.012, 0.012, 0.35, 9.25, 0.96, 0.3, M('#2a3a2a', { metalness: 0.5 }));
  b.cyl(0.04, 0.12, 0.1, 9.2, 1.12, 0.35, M('#1e4a2e', { emissive: night ? '#ffd090' : '#000', emissiveIntensity: night ? 0.4 : 0, side: THREE.DoubleSide }));
  if (night) b.lamp(9.0, 1.15, 0.6, '#ffd090', 0.8, 3);
  // mantar pano: fotoğraflar ve kırmızı ip
  const board = T.picture('board', 256, 160, (g, w, h) => {
    g.fillStyle = '#a07a50'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(0,0,0,${rnd(0, .12)})`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); }
    const pts = [[40, 40], [120, 30], [200, 50], [70, 110], [170, 115]];
    pts.forEach(([x, y], i) => { g.fillStyle = i % 2 ? '#efe6d2' : '#d8d0c0'; g.fillRect(x - 22, y - 16, 44, 32); g.fillStyle = '#3a3028'; g.fillRect(x - 12, y - 10, 24, 18); });
    g.strokeStyle = '#c01818'; g.lineWidth = 2; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.lineTo(pts[1][0], pts[1][1]); g.stroke();
    pts.forEach(([x, y]) => { g.fillStyle = '#e02020'; g.beginPath(); g.arc(x, y - 14, 3, 0, 7); g.fill(); });
  });
  b.box(1.3, 0.85, 0.03, 8.6, 1.65, 0.09, M('#ffffff', { map: board }));
  // kitaplık
  b.box(0.32, 2.0, 1.4, 4.24, 1.0, 1.1, woodD, { solid: true });
  const bookCols = ['#6a2020', '#20406a', '#2a5a2a', '#6a5a20', '#3a2a4a', '#5a3a20'];
  for (let s = 0; s < 4; s++) {
    b.box(0.3, 0.025, 1.36, 4.26, 0.25 + s * 0.48, 1.1, woodL);
    let z = 0.45;
    while (z < 1.72) { const w = rnd(0.04, 0.08), hh = rnd(0.24, 0.38); b.box(0.22, hh, w, 4.3, 0.27 + s * 0.48 + hh / 2, z + w / 2, M(bookCols[Math.floor(Math.random() * bookCols.length)]), { cast: false }); z += w + 0.005; }
  }
  // ayaklı lamba
  b.cyl(0.14, 0.14, 0.03, 4.55, 0.015, 4.15, trim);
  b.cyl(0.015, 0.015, 1.5, 4.55, 0.77, 4.15, trim);
  b.cyl(0.14, 0.24, 0.28, 4.55, 1.62, 4.15, abajur(night), { cast: false });
  if (night) b.lamp(4.75, 1.45, 3.8, '#ffc878', 1.4, 6, o.shadows && !o.mobile);
  // salon tavan lambası
  b.cyl(0.005, 0.005, 0.4, 7, H - 0.2, 2.25, trim);
  b.cyl(0.12, 0.26, 0.2, 7, H - 0.45, 2.25, shadeM, { cast: false });
  if (night) tavanLambasi(7, 2.4, false);
  b.plane(2.4, 1.6, 6.1, 0.005, 2.9, M('#ffffff', { map: T.fabric('#3a2a22', [3, 3]) }), { rx: -Math.PI / 2 });
  b.item({ id: 'win2', kind: 'home', label: 'Pencere', pos: new THREE.Vector3(6.4, 1.5, 0.05), r: 0.6 });
  // portmanto
  b.cyl(0.02, 0.025, 1.8, 9.6, 0.9, 3.6, trim, { solid: true });
  const coat = b.box(0.36, 0.9, 0.18, 9.6, 1.25, 3.7, M('#ffffff', { map: T.fabric(isAsli ? '#2a2a32' : '#5a4632') }));
  coat.rotation.y = 0.3;

  // boy aynası: koltukla portmanto arasındaki duvarda
  const glass = mirror(0.72, 1.8, o.mobile); glass.position.set(8.35, 1.08, 4.375); glass.rotation.y = Math.PI; b.add(glass);
  b.box(0.86, 1.94, 0.03, 8.35, 1.08, 4.405, woodD);
  [-0.395, 0.395].forEach(x => b.box(0.07, 1.94, 0.06, 8.35 + x, 1.08, 4.38, woodL));
  [0.145, 2.015].forEach(y => b.box(0.86, 0.07, 0.06, 8.35, y, 4.38, woodL));
  b.solid(7.92, 8.78, 4.2, 4.5);
  b.lamp(8.35, 1.75, 3.5, '#ffe2bc', 1.6, 4);   // aynaya bakanın yüzü karanlıkta kalmasın

  // ön kapı (menteşe x=10, z=1.8)
  const doorPivot = new THREE.Group(); doorPivot.position.set(9.97, 0, 1.8);
  const doorM = M('#ffffff', { map: T.wood('#3a2216') });
  b.box(0.06, 2.12, 1.0, 0, 1.06, 0.5, doorM, { parent: doorPivot });
  [0.55, 1.5].forEach(y => b.box(0.08, 0.6, 0.7, 0, y, 0.5, M('#ffffff', { map: T.wood('#2e1a10') }), { parent: doorPivot, cast: false }));
  b.sphere(0.035, -0.06, 1.05, 0.88, M('#c9a060', { metalness: 0.8, roughness: 0.3 }), { parent: doorPivot });
  b.add(doorPivot);
  const doorCol = { x0: 9.88, x1: 10.05, z0: 1.8, z1: 2.8 };
  b.cols.push(doorCol);
  b.box(0.22, 2.2, 0.08, 10, 1.1, 1.76, frameM); b.box(0.22, 2.2, 0.08, 10, 1.1, 2.84, frameM); b.box(0.22, 0.1, 1.16, 10, 2.2, 2.3, frameM);
  b.item({ id: 'front', kind: 'home', label: 'Ön kapı', mesh: doorPivot });
  // kapı paspası
  b.plane(0.6, 0.9, 9.55, 0.006, 2.3, M('#5a4a3a'), { rx: -Math.PI / 2 });

  b.zone('bed', -1, 4, -1, 6);
  b.zone('salon', 4, 10.2, -1, 6);

  let doorAng = 0;
  const api = {
    setDoor(open) { this.doorOpen = open; },
    doorOpen: false,
    doorCol
  };
  b.anim.push(dt => {
    const target = api.doorOpen ? -Math.PI * 0.55 : 0;
    doorAng += (target - doorAng) * Math.min(1, dt * 4);
    doorPivot.rotation.y = doorAng;
  });

  scene.add(b.g);
  return Object.assign(b, {
    api,
    spawnBed: { x: 0.75, y: 0.95, z: 3.3, yaw: Math.PI / 2, pitch: 1.2 },  // yatakta, tavana bakarak
    spawnStand: { x: 2.6, z: 2.15, yaw: Math.PI * 0.15 },                  // yatağın yanında, pencereye dönük
    spawnSalon: { x: 8.9, z: 2.3, yaw: Math.PI / 2 },
    doorway: { x: 10, z: 2.3 },
    outsideX: 10.25,
    mirror: glass,
    bounds: { x0: 0.1, x1: 11.5, z0: 0.1, z1: 4.4 }
  });
}

/* ======================================================================
   ROSA'NIN EVİ (Vaka 1, 1892)
   Ana oda x 0..6, yatak odası x 6..10, z 0..5. Ön kapı güney duvarda (z=5).
   ====================================================================== */
export function buildRosaHouse(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 5, cz: 2.5, shadows: o.shadows, fill: [[3, 1.8, 3.5], [8, 1.8, 3]] });
  const dark = sky.night || o.hour >= 19 || o.hour < 7;
  const Hh = 2.6;

  // dış: kuru ova
  const dirt = M('#ffffff', { map: T.dirt('#7a6a48', [40, 40]), roughness: 1 });
  b.plane(160, 160, 5, -0.02, 2.5, dirt, { rx: -Math.PI / 2 });
  const shrub = M('#4a5a2a', { roughness: 1 });
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2, r = rnd(9, 40);
    b.sphere(rnd(0.3, 0.8), 5 + Math.cos(a) * r, 0.1, 2.5 + Math.sin(a) * r, shrub, { sx: 1.4, sy: 0.6, sz: 1.2, seg: 6 });
  }
  // uzaktaki evler
  const white = M('#ffffff', { map: T.plaster('#d8ccb4', [2, 1]) });
  const roofM = M('#7a3a22', { roughness: 0.9 });
  [[-14, 16], [22, 20], [30, -6], [-20, -10]].forEach(([x, z]) => {
    b.box(6, 2.8, 5, x, 1.4, z, white);
    const r = b.box(6.4, 0.2, 5.6, x, 2.95, z, roofM); r.rotation.x = 0.05;
    if (dark) b.box(0.8, 0.8, 0.05, x, 1.4, z + 2.51, M('#ffd58a', { emissive: '#ffb050', emissiveIntensity: 1.2 }), { cast: false });
  });
  // çit
  const post = M('#5a4430');
  for (let x = -3; x <= 13; x += 2) b.box(0.1, 1.1, 0.1, x, 0.55, 9, post);
  b.box(16, 0.06, 0.04, 5, 0.9, 9, post); b.box(16, 0.06, 0.04, 5, 0.5, 9, post);

  // zemin, tavan, kirişler
  const floorM = M('#ffffff', { map: T.tiles('#8a5a3e', '#7a4e34', [5, 4]) });
  b.box(10, 0.1, 5, 5, -0.05, 2.5, floorM, { cast: false });
  const ceilM = M('#ffffff', { map: T.wood('#5a4632', [4, 2]) });
  b.box(10.3, 0.1, 5.3, 5, Hh + 0.05, 2.5, ceilM);
  const beam = M('#3a2a1c');
  for (let x = 0.6; x < 10; x += 1.2) b.box(0.14, 0.16, 5.1, x, Hh - 0.08, 2.5, beam);
  // dış çatı
  b.box(11, 0.25, 6.4, 5, Hh + 0.25, 2.5, roofM);

  // kerpiç duvarlar
  const adobe = M('#ffffff', { map: T.plaster('#c8b08a') });
  const t = 0.3;
  b.wall('x', 0, -0.15, 10.15, Hh, t, adobe, [{ a: 2, b: 3, y0: 1.0, y1: 1.8 }, { a: 7.5, b: 8.5, y0: 1.0, y1: 1.8 }], { uv: 1.5 });
  b.wall('x', 5, -0.15, 10.15, Hh, t, adobe, [{ a: 2.3, b: 3.3, y0: 0, y1: 2.05 }], { uv: 1.5 });
  b.wall('z', 0, 0, 5, Hh, t, adobe, [], { uv: 1.5 });
  b.wall('z', 10, 0, 5, Hh, t, adobe, [], { uv: 1.5 });
  b.wall('z', 6, 0, 5, Hh, 0.2, adobe, [{ a: 1.8, b: 2.8, y0: 0, y1: 2.0 }], { uv: 1.5 });
  // küçük pencere kepenkleri
  const shut = M('#ffffff', { map: T.wood('#4a3a2a') });
  [[2, 0], [7.5, 0]].forEach(([x]) => { b.box(0.05, 0.8, 0.5, x - 0.02, 1.4, -0.35, shut); });
  const winF = M('#4a3424');
  b.window('x', 0, 2, 3, 1.0, 1.8, winF);
  b.window('x', 0, 7.5, 8.5, 1.0, 1.8, winF);

  // yatak odası kapı çerçevesi (iz burada)
  const frameM = M('#ffffff', { map: T.wood('#5a4028') });
  // direkler duvar boşluğunun kenarını tam ortalar: kenar yüzeyleri direğin içinde kalır, geçerken titreşmez
  const postA = b.box(0.26, 2.06, 0.13, 6, 1.03, 1.8, frameM);
  const postB = b.box(0.26, 2.06, 0.13, 6, 1.03, 2.8, frameM);
  b.box(0.26, 0.12, 1.2, 6, 2.04, 2.3, frameM);
  const print = T.picture('thumb', 64, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = 'rgba(150,22,12,.95)'; g.lineWidth = 2.6;
    for (let r = 4; r < 22; r += 3.2) { g.beginPath(); g.ellipse(32, 34, r * 0.75, r, 0.2, Math.PI * 0.1, Math.PI * 1.95); g.stroke(); }
    g.fillStyle = 'rgba(140,18,10,.45)'; g.beginPath(); g.ellipse(32, 34, 17, 23, 0.2, 0, 7); g.fill();
  });
  const thumb = b.plane(0.05, 0.065, 6, 1.36, 2.795, M('#ffffff', { map: print, transparent: true, roughness: 0.9, depthWrite: false, emissive: '#5a0c06', emissiveMap: print, emissiveIntensity: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), { recv: false });
  thumb.rotation.y = Math.PI; // ana odaya bakan yüz değil; çerçevenin iç yüzü
  thumb.position.set(5.995, 1.36, 2.797);
  thumb.rotation.y = 0;
  // izi direğin ana odaya bakan yüzüne yerleştir
  thumb.position.set(5.866, 1.36, 2.8); thumb.rotation.y = -Math.PI / 2; thumb.scale.set(1.2, 1.2, 1);
  b.item({ id: 'h1', kind: 'hs', hidden: true, label: 'Kapı çerçevesi', pos: new THREE.Vector3(5.86, 1.36, 2.8), r: 0.14, reach: 1.4 });

  // ön kapı (açık, içeri doğru) ve sürgü
  const doorPivot = new THREE.Group(); doorPivot.position.set(2.3, 0, 4.88);
  const doorM = M('#ffffff', { map: T.wood('#4a3220') });
  b.box(1.0, 2.0, 0.06, 0.5, 1.0, 0, doorM, { parent: doorPivot });
  const bolt = new THREE.Group(); bolt.position.set(0.86, 1.15, -0.05);
  b.box(0.22, 0.05, 0.03, 0, 0, 0, M('#3a3a3a', { metalness: 0.7, roughness: 0.4 }), { parent: bolt });
  b.box(0.04, 0.08, 0.03, -0.06, 0.04, 0, M('#3a3a3a', { metalness: 0.7, roughness: 0.4 }), { parent: bolt });
  doorPivot.add(bolt);
  doorPivot.rotation.y = Math.PI * 0.55;
  b.add(doorPivot);
  b.box(0.12, 0.12, 0.06, 3.26, 1.15, 4.84, M('#3a3a3a', { metalness: 0.7, roughness: 0.4 })); // karşılık
  b.item({ id: 'h2', kind: 'hs', label: 'Ön kapının sürgüsü', mesh: bolt, reach: 2.0 });
  b.solid(2.2, 2.4, 3.7, 4.9);

  /* ---- ana oda: mutfak köşesi ---- */
  const woodD = M('#ffffff', { map: T.wood('#4a3020') });
  const woodL = M('#ffffff', { map: T.wood('#7a5a3a') });
  // ocak
  b.box(1.4, 0.9, 0.7, 0.9, 0.45, 0.5, M('#ffffff', { map: T.plaster('#9a8a70') }), { solid: true });
  b.box(1.2, 0.06, 0.6, 0.9, 0.93, 0.5, M('#2a2420'));
  b.cyl(0.16, 0.13, 0.22, 0.65, 1.07, 0.5, M('#2a2a2a', { metalness: 0.6, roughness: 0.5 }));
  b.cyl(0.1, 0.1, 0.14, 1.15, 1.03, 0.45, M('#6a4a2a'));
  if (!dark) { /* gündüz ocak sönük */ } else b.lamp(0.9, 1.0, 0.6, '#ff8a40', 1.5, 3);
  // tezgah
  b.box(1.4, 0.85, 0.6, 3.9, 0.425, 0.45, woodD, { solid: true });
  b.box(1.45, 0.05, 0.65, 3.9, 0.87, 0.45, woodL);
  b.cyl(0.12, 0.1, 0.28, 3.5, 1.03, 0.4, M('#9a5a3a', { roughness: 0.9 }));
  b.cyl(0.18, 0.12, 0.08, 4.25, 0.93, 0.45, M('#c8c0b0'));
  // bıçak askısı (gizli nokta): tezgahın üstünde duvarda
  const rack = new THREE.Group(); rack.position.set(4.0, 1.45, 0.17);
  b.box(0.7, 0.12, 0.04, 0, 0, 0, woodD, { parent: rack });
  const steel = M('#c8ccd0', { metalness: 0.9, roughness: 0.25 });
  const handle = M('#2a1a10');
  // en büyük bıçağın yeri boş (soldaki)
  b.box(0.012, 0.03, 0.03, -0.24, 0.04, 0.02, M('#1a1008'), { parent: rack, cast: false });
  [[-0.05, 0.3], [0.12, 0.24], [0.26, 0.18]].forEach(([x, l]) => {
    b.box(0.03, 0.12, 0.02, x, 0.1, 0.03, handle, { parent: rack });
    b.box(0.02, l, 0.005, x, -l / 2, 0.03, steel, { parent: rack });
  });
  b.add(rack);
  b.item({ id: 'h3', kind: 'hs', hidden: true, label: 'Bıçak askısı', mesh: rack, reach: 1.5 });
  // masa ve sandalyeler
  b.box(1.4, 0.06, 0.9, 3.2, 0.75, 2.6, woodL, { solid: true });
  [[2.6, 2.25], [3.8, 2.25], [2.6, 2.95], [3.8, 2.95]].forEach(([x, z]) => b.box(0.06, 0.73, 0.06, x, 0.365, z, woodD));
  const chair = (x, z, ry, fallen) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry;
    b.box(0.42, 0.04, 0.42, 0, 0.45, 0, woodD, { parent: g });
    [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([a, c]) => b.box(0.04, 0.45, 0.04, a, 0.225, c, woodD, { parent: g }));
    b.box(0.42, 0.5, 0.04, 0, 0.72, 0.19, woodD, { parent: g });
    if (fallen) { g.rotation.z = Math.PI / 2; g.position.y = 0.21; }
    b.add(g);
    b.solid(x - 0.25, x + 0.25, z - 0.25, z + 0.25);
  };
  chair(3.2, 1.8, Math.PI, false); chair(3.2, 3.45, 0, false); chair(1.9, 3.3, 0.7, true);
  // gaz lambası (masada)
  b.cyl(0.07, 0.09, 0.04, 3.4, 0.8, 2.55, M('#8a6a3a', { metalness: 0.6 }));
  b.cyl(0.05, 0.05, 0.16, 3.4, 0.9, 2.55, M('#f0e0b0', { transparent: true, opacity: 0.55, emissive: dark ? '#ffb050' : '#000', emissiveIntensity: dark ? 1.5 : 0 }), { cast: false });
  if (dark) b.lamp(3.4, 1.0, 2.55, '#ffb060', 3, 6, o.shadows && !o.mobile);
  // testi ve çanak
  b.cyl(0.09, 0.12, 0.3, 0.5, 0.15, 2.0, M('#9a5a3a'));
  b.cyl(0.13, 0.08, 0.06, 2.9, 0.81, 2.7, M('#d8d0c0'));

  /* ---- yatak odası ---- */
  // çocukların yatağı
  b.box(1.3, 0.35, 0.95, 9.25, 0.18, 4.4, woodD, { solid: true });
  b.box(1.25, 0.14, 0.9, 9.25, 0.42, 4.4, M('#ffffff', { map: T.fabric('#d8d0c0') }));
  const sheet = b.box(0.9, 0.05, 0.92, 9.05, 0.5, 4.4, M('#ffffff', { map: T.fabric('#8a7a60') }));
  sheet.rotation.z = 0.06;
  const stain = T.picture('stain', 128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(${rnd(60, 90)},14,10,${rnd(.35, .7)})`; g.beginPath(); g.ellipse(64 + rnd(-30, 30), 64 + rnd(-30, 30), rnd(4, 22), rnd(4, 16), rnd(0, 3), 0, 7); g.fill(); }
  });
  const stM = M('#ffffff', { map: stain, transparent: true, depthWrite: false, roughness: 1 });
  b.plane(0.6, 0.6, 9.35, 0.535, 4.35, stM, { rx: -Math.PI / 2, recv: false });
  b.plane(0.5, 0.5, 8.4, 0.004, 4.1, stM, { rx: -Math.PI / 2, recv: false });
  b.box(0.3, 0.1, 0.4, 9.75, 0.54, 4.4, M('#efe6d6', { map: T.fabric('#efe6d6') }));
  // oyuncak at (devrik)
  const horse = new THREE.Group(); horse.position.set(8.3, 0.08, 3.6); horse.rotation.set(0, 0.6, Math.PI / 2);
  const hm = M('#a06a3a');
  b.box(0.22, 0.09, 0.08, 0, 0.16, 0, hm, { parent: horse }); b.box(0.07, 0.12, 0.06, 0.12, 0.24, 0, hm, { parent: horse });
  [[-0.08, -0.025], [0.08, -0.025], [-0.08, 0.025], [0.08, 0.025]].forEach(([x, z]) => b.box(0.025, 0.1, 0.025, x, 0.07, z, hm, { parent: horse }));
  b.add(horse);
  b.item({ id: 'h0', kind: 'hs', label: 'Çocukların yatağı', pos: new THREE.Vector3(9.25, 0.5, 4.4), r: 0.55 });
  // Rosa'nın yatağı (yastık gizli nokta)
  b.box(1.9, 0.4, 1.35, 8.95, 0.2, 0.95, woodD, { solid: true });
  b.box(0.08, 1.1, 1.35, 9.92, 0.55, 0.95, woodD);
  b.box(1.85, 0.16, 1.3, 8.95, 0.47, 0.95, M('#ffffff', { map: T.fabric('#cfc4b0') }));
  b.box(1.2, 0.05, 1.33, 8.6, 0.57, 0.95, M('#ffffff', { map: T.fabric('#5a3a3a') }));
  const pillow = b.box(0.42, 0.14, 0.6, 9.62, 0.6, 0.95, M('#efe8dc', { map: T.fabric('#efe8dc') }));
  b.sphere(0.04, 9.62, 0.66, 1.08, M('#efe8dc', { map: T.fabric('#efe8dc') }), { sx: 1.4, sy: 0.6, sz: 1 }); // ufak şişlik
  b.item({ id: 'h5', kind: 'hs', hidden: true, label: 'Rosa\'nın yastığı', mesh: pillow, reach: 1.5 });
  // şifonyer (kilitli çekmece)
  const chest = new THREE.Group(); chest.position.set(6.9, 0, 4.72);
  b.box(1.0, 0.9, 0.45, 0, 0.45, 0, woodD, { parent: chest });
  [0.22, 0.5, 0.76].forEach(y => { b.box(0.9, 0.22, 0.02, 0, y, -0.235, woodL, { parent: chest }); b.box(0.05, 0.05, 0.02, 0, y, -0.25, M('#b89040', { metalness: 0.7, roughness: 0.3 }), { parent: chest }); });
  b.add(chest); b.solid(6.35, 7.45, 4.45, 5);
  b.cyl(0.03, 0.03, 0.14, 6.6, 0.97, 4.75, M('#efe6d0', { emissive: dark ? '#ffb050' : '#000', emissiveIntensity: dark ? 0.6 : 0 }));
  b.item({ id: 'h4', kind: 'hs', label: 'Çekmece', mesh: chest });
  // duvarda haç
  b.box(0.04, 0.3, 0.02, 9.86, 1.75, 2.4, M('#3a2a1a'), {}).rotation.y = Math.PI / 2;
  b.box(0.04, 0.02, 0.18, 9.86, 1.8, 2.4, M('#3a2a1a'));
  if (dark) b.lamp(8, 2.2, 2.5, '#8090c0', 0.6, 6);

  b.zone('main', -1, 6, -1, 6); b.zone('bedroom', 6, 11, -1, 6);
  scene.add(b.g);
  return Object.assign(b, {
    api: {},
    dark,
    spawn: { x: 2.8, z: 4.3, yaw: 0 },
    exitZ: 5.25,
    exit: p => p.z > 5.25,
    door: { x: 2.8, z: 5 }
  });
}

function rnd(a, b) { return a + Math.random() * (b - a); }
