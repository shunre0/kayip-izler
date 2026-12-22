// Vaka 1'in diğer yerleri: kasaba (harita yerine, evin arkasındaki kuyulu bahçe dahil), karakol, meydan.
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T, rain } from './kit.js';
import { environment } from './scenes.js';

const rnd = (a, b) => a + Math.random() * (b - a);

function sign(text, w = 1.6, h = 0.45, bg = '#2a1a10', fg = '#e8d8b0') {
  const tex = T.picture('sign' + text + bg, 512, Math.round(512 * h / w), (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, H - 16);
    g.fillStyle = fg; g.font = `bold ${Math.round(H * 0.46)}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, W / 2, H / 2 + 2);
  });
  return M('#ffffff', { map: tex, roughness: 0.8 });
}

/* bir kerpiç ev: önü +z'ye bakar, kapı ortada */
function adobeHouse(b, x, z, w, d, h, o = {}) {
  const wall = M('#ffffff', { map: T.plaster(o.color || '#d6c8ac', [w / 3, h / 3]) });
  b.box(w, h, d, x, h / 2, z, wall, { solid: true });
  const roof = M(o.roof || '#7a3a22', { roughness: 0.9 });
  b.box(w + 0.6, 0.22, d + 0.8, x, h + 0.11, z, roof);
  b.box(w + 0.6, 0.35, 0.12, x, h - 0.05, z + d / 2 + 0.4, roof);
  const doorX = x + (o.doorOff || 0);
  if (!o.noDoor) {
    b.box(1.0, 2.05, 0.08, doorX, 1.03, z + d / 2 + 0.02, M('#ffffff', { map: T.wood(o.door || '#3a2416') }));
    b.box(1.2, 0.12, 0.12, doorX, 2.1, z + d / 2 + 0.05, M('#3a2a1c'));
  }
  (o.windows || [-w / 3, w / 3]).forEach(wx => {
    if (!o.noDoor && Math.abs(wx - (o.doorOff || 0)) < 0.9) return;
    b.box(0.8, 0.9, 0.06, x + wx, 1.5, z + d / 2 + 0.02, M(o.lit ? '#ffd58a' : '#1a1410', o.lit ? { emissive: '#ffb050', emissiveIntensity: 1.1 } : {}), { cast: false });
    b.box(0.95, 0.08, 0.14, x + wx, 1.02, z + d / 2 + 0.06, M('#5a4430'));
  });
  if (o.veranda) {
    // galería: direkler ve öne eğik teneke/kiremit saçak
    const wood = M('#ffffff', { map: T.wood('#4a3424') });
    const vz = z + d / 2 + 1.5;
    const posts = o.posts || [0, 1, 2, 3].map(i => (w - 0.4) * (i / 3 - 0.5));   // evin ortasına göre
    posts.forEach(px => b.box(0.12, 2.3, 0.12, x + px, 1.15, vz, wood, { solid: true }));
    const vr = b.box(w + 0.4, 0.06, 1.8, x, 2.42, z + d / 2 + 0.75, M('#5a5450', { roughness: 0.5, metalness: 0.4 })); vr.rotation.x = 0.12;
    b.box(w, 0.08, 1.6, x, 0.04, z + d / 2 + 0.8, M('#ffffff', { map: T.wood('#5a4232', [w / 2, 1]) }), { cast: false });
  }
  return { doorX, doorZ: z + d / 2 + 0.35 };
}


// döndürülebilir kerpiç ev (yüzü yerel +z): meydanı çevreleyen sıra evler için
function ringHouse(b, x, z, w, d, h, ry, o = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry;
  const wall = M('#ffffff', { map: T.plaster(o.color || '#d6c8ac', [w / 3, h / 3]) });
  b.box(w, h, d, 0, h / 2, 0, wall, { parent: g });
  const roof = M(o.roof || '#7a3a22', { roughness: 0.9 });
  b.box(w + 0.3, 0.2, d + 0.6, 0, h + 0.1, 0, roof, { parent: g, cast: false });
  b.box(w + 0.3, 0.3, 0.12, 0, h - 0.05, d / 2 + 0.3, roof, { parent: g, cast: false });
  if (o.door !== false) {
    const dx = o.doorOff || 0;
    b.box(1.0, 2.05, 0.08, dx, 1.03, d / 2 + 0.02, M('#ffffff', { map: T.wood(o.doorC || '#3a2416') }), { parent: g, cast: false });
    b.box(1.2, 0.12, 0.12, dx, 2.1, d / 2 + 0.05, M('#3a2a1c'), { parent: g, cast: false });
  }
  (o.windows || [-w / 3, w / 3]).forEach(wx => {
    if (o.door !== false && Math.abs(wx - (o.doorOff || 0)) < 0.9) return;
    b.box(0.8, 0.9, 0.06, wx, 1.5, d / 2 + 0.02, M(o.lit ? '#ffd58a' : '#1a1410', o.lit ? { emissive: '#ffb050', emissiveIntensity: 1.0 } : {}), { parent: g, cast: false });
    b.box(0.95, 0.08, 0.14, wx, 1.02, d / 2 + 0.06, M('#5a4430'), { parent: g, cast: false });
  });
  b.add(g);
}
// sıra: a0..a1 boyunca bitişik evler. side: 'n' (yüzü +z), 's' (-z), 'w' (+x), 'e' (-x); skip: [a, b] boş bırakılacak aralık
function houseRow(b, side, fixed, a0, a1, night, skip) {
  const cols = ['#d6c2a2', '#cdb894', '#d8ccb4', '#c4a888', '#d2c0a0', '#b8a080'];
  const ry = { n: 0, s: Math.PI, w: Math.PI / 2, e: -Math.PI / 2 }[side];
  let a = a0, i = Math.abs(Math.round(fixed * 7));
  while (a < a1 - 0.5) {
    let w = Math.min(4.5 + ((i * 37) % 3), a1 - a);
    if (skip && a < skip[1] && a + w > skip[0]) { if (a < skip[0]) w = skip[0] - a; else { a = skip[1]; continue; } }
    if (w < 1.5) { a += w; continue; }
    const h = 2.6 + ((i * 13) % 4) * 0.25, c = a + w / 2;
    const x = side === 'n' || side === 's' ? c : fixed, z = side === 'n' || side === 's' ? fixed : c;
    ringHouse(b, x, z, w, 5, h, ry, { color: cols[i % cols.length], lit: night && (i % 3 === 0), door: false,   // meydanı çeviren evlere gidilmez: kapısız
       windows: w > 3.5 ? [-w / 3.2, w / 3.2] : [0] });
    a += w; i++;
  }
}

function overcast(b, night) {
  // üç gündür yağan yağmur: kapalı, kahverengimsi gri gökyüzü
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#05060a' : '#4e5258'); o.material.uniforms.bot.value.set(night ? '#14141a' : '#8e8a80'); }
    if (o.isDirectionalLight) o.intensity *= night ? 0.6 : 0.5;
  });
}

function ground(b, color, rep, size = 160) {
  b.plane(size, size, 0, -0.02, 0, M('#ffffff', { map: T.dirt(color, [rep, rep]), roughness: 1 }), { rx: -Math.PI / 2 });
}

function lampPost(b, x, z, night, light) {
  const pole = M('#1e1e22', { metalness: 0.5, roughness: 0.5 });
  b.cyl(0.05, 0.07, 3, x, 1.5, z, pole, { solid: true });
  b.box(0.3, 0.4, 0.3, x, 3.15, z, M('#ffe9b0', { emissive: night ? '#ffc060' : '#000', emissiveIntensity: night ? 1.6 : 0, transparent: true, opacity: 0.85 }), { cast: false });
  if (night && light) b.lamp(x, 3.0, z, '#ffc070', 10, 12);
}

// tahta perde: x0,z0'dan x1,z1'e; ht yükseklik, inward destek kirişlerinin tarafı
function plankFence(b, x0, z0, x1, z1, ht = 1.9, inward = 1, solid = true) {
  const post = M('#5a4430'), L = Math.hypot(x1 - x0, z1 - z0), alongX = z0 === z1, n = Math.max(1, Math.round(L / 0.22));
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(alongX ? 0.2 : 0.04, 1, alongX ? 0.04 : 0.2), M('#ffffff', { map: T.wood('#5f4732') }), n);
  const m4 = new THREE.Matrix4(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n, h = ht + rnd(0, 0.14);
    m4.makeScale(1, h, 1).setPosition(x0 + (x1 - x0) * k, h / 2, z0 + (z1 - z0) * k); im.setMatrixAt(i, m4);
    im.setColorAt(i, c.setScalar(rnd(0.75, 1)));
  }
  im.castShadow = im.receiveShadow = true; b.add(im);
  const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, o = 0.05 * inward;
  [0.24, 0.79].forEach(f => b.box(alongX ? L : 0.05, 0.09, alongX ? 0.05 : L, mx + (alongX ? 0 : o), ht * f, mz + (alongX ? o : 0), post, { cast: false }));
  if (solid) b.solid(Math.min(x0, x1) - 0.1, Math.max(x0, x1) + 0.1, Math.min(z0, z1) - 0.1, Math.max(z0, z1) + 0.1);
}

/* Rosa'nın evinin arka bahçesi: evin (x -24..-16, z -12..-6) sağındaki kapıdan dar geçitle arkaya varılır. */
function backyard(b, night) {
  const X0 = -24.1, X1 = -14.4, Z0 = -20.4, HZ = -12, GZ = -6.2;   // bahçenin solu, sağı, dibi; evin arka duvarı; kapı
  const post = M('#5a4430');
  // tahta perde: bahçe sokaktan görünmesin
  plankFence(b, X1, GZ, X1, Z0, 1.9, -1); plankFence(b, X0, HZ, X0, Z0); plankFence(b, X0, Z0, X1, Z0);
  // kapı baştan beri açık: içeri, evin duvarına doğru dönmüş duruyor
  b.box(0.12, 1.5, 0.12, -15.7, 0.75, GZ, post); b.box(0.12, 1.5, 0.12, X1, 0.75, GZ, post);
  const gate = new THREE.Group(); gate.position.set(-15.64, 0, GZ); gate.rotation.y = 1.45; b.add(gate);
  b.box(1.16, 1.15, 0.06, 0.59, 0.68, 0, M('#ffffff', { map: T.wood('#6a5038') }), { parent: gate });
  [0.35, 1.0].forEach(y => b.box(1.16, 0.09, 0.09, 0.59, y, 0, post, { parent: gate }));
  b.sphere(0.035, 1.08, 0.75, 0.07, M('#1a1a1a', { metalness: 0.6, roughness: 0.5 }), { parent: gate, cast: false });
  // evin arka kapısı ve lambası
  const DX = -18.2;
  b.box(0.95, 2.0, 0.08, DX, 1.0, HZ - 0.03, M('#ffffff', { map: T.wood('#4a3220') }));
  b.box(1.15, 0.12, 0.12, DX, 2.06, HZ - 0.05, M('#3a2a1c'));
  const lantern = (x, y, z) => { b.box(0.2, 0.28, 0.2, x, y, z, M('#e0b070', { emissive: night ? '#ffa850' : '#000', emissiveIntensity: night ? 0.7 : 0 }), { cast: false }); b.box(0.26, 0.05, 0.26, x, y + 0.17, z, M('#1a1a1a')); };
  lantern(DX - 0.9, 1.95, HZ - 0.16);
  if (night) b.lamp(DX - 0.6, 2.0, HZ - 1.3, '#ffb060', 2.2, 7);
  // kuyu
  const wx = -19.6, wz = -16.2;
  const stone = M('#ffffff', { map: T.brick('#7a7064', [3, 1]) }); stone.side = THREE.DoubleSide;
  const well = new THREE.Group(); well.position.set(wx, 0, wz); b.add(well);   // kuyunun her parçası (ağız taşı, dibi) seçilebilsin
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.8, 0.8, 20, 1, true), stone); ring.position.y = 0.4; ring.castShadow = true; well.add(ring);
  b.cyl(0.85, 0.85, 0.08, 0, 0.82, 0, M('#6a6054'), { parent: well });
  b.cyl(0.7, 0.7, 0.02, 0, 0.1, 0, M('#050505'), { parent: well });
  b.solid(wx - 0.85, wx + 0.85, wz - 0.85, wz + 0.85);
  const woodD = M('#ffffff', { map: T.wood('#4a3020') });
  b.box(0.1, 1.6, 0.1, wx - 0.8, 1.6, wz, woodD); b.box(0.1, 1.6, 0.1, wx + 0.8, 1.6, wz, woodD);
  b.cyl(0.06, 0.06, 1.7, wx, 2.2, wz, woodD, { rz: Math.PI / 2 });
  b.cyl(0.012, 0.012, 1.3, wx, 1.55, wz, M('#5a5a5a', { metalness: 0.8, roughness: 0.4 }));
  b.cyl(0.14, 0.11, 0.22, wx, 0.95, wz, M('#ffffff', { map: T.wood('#5a4028') }));
  b.box(1.9, 0.08, 0.9, wx, 2.55, wz, M('#7a3a22'));
  b.item({ id: 'w1', kind: 'hs', label: 'Kuyunun dibi', mesh: well, reach: 2.2, at: 'well', early: 'Kuyu karanlık, dibi görünmüyor. Ne aradığını bilmeden kancayı sallamanın anlamı yok.' });
  // arka kapıdan kuyuya çamurda ayak izleri
  const fp = T.picture('fp', 64, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(40,28,18,.55)'; g.beginPath(); g.ellipse(32, 40, 13, 24, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(32, 98, 11, 14, 0, 0, 7); g.fill(); });
  const fpm = M('#ffffff', { map: fp, transparent: true, depthWrite: false });
  [[-18.3, -12.8], [-18.4, -13.5], [-18.75, -14.2], [-18.9, -14.9]].forEach(([x, z], i) => { const m = b.plane(0.14, 0.28, x + (i % 2) * 0.22, 0.004, z, fpm, { rx: -Math.PI / 2 }); m.rotation.z = -0.35; });
  // dönüş yolu: kuyudan bakınca görünen ok, bir de kapının iç yanında
  const ok = (t, w, x, y, z, ry) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; b.box(w, 0.36, 0.05, 0, 0, 0, sign(t, w, 0.36, '#3a2a1a', '#f0e0c0'), { parent: g, cast: false }); b.add(g); };
  ok('SOKAK →', 1.3, X1 - 0.13, 1.65, HZ - 1.2, -Math.PI / 2);
  lantern(X1 - 0.18, 2.12, HZ - 1.2);
  if (night) b.lamp(X1 - 1.1, 1.9, HZ - 0.9, '#ffb060', 1.6, 6);
  return {
    gate: { x: -15, z: GZ },
    deep: p => p.z < GZ - 0.8,   // kapıdan iyice girilmiş
    spawn: { x: -16.2, z: -13.4, yaw: 0.85 },
    inside: p => p.x > X0 && p.x < X1 && p.z > Z0 && p.z < GZ,
    outside: p => p.z > GZ + 0.55
  };
}

/* ======================================================================
   KASABA: haritanın yerine yürünebilir sokak
   ====================================================================== */
export function buildTown(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 0, sunZ: 25, cx: 0, cz: -4, shadows: o.shadows });
  const night = sky.night || o.hour >= 19 || o.hour < 7;
  overcast(b, night);
  scene.fog = new THREE.Fog(night ? '#0c0c10' : '#7a766c', 6, night ? 40 : 55);
  ground(b, '#6a5a3e', 50);
  // yağmur
  const rn = rain([{ x0: -40, x1: 40, z0: -21, z1: 12 }], o.mobile ? 500 : 1300);
  b.add(rn.obj); b.anim.push(rn.update);
  // tekerlek izleri, çamur birikintileri
  const rut = M('#3e3220', { roughness: 0.4 });
  [-1.1, 1.1].forEach(rz => b.plane(80, 0.35, 0, 0.003, rz, rut, { rx: -Math.PI / 2, recv: true }));
  const wet = M('#5a5040', { roughness: 0.08, metalness: 0.25 });
  for (let i = 0; i < 18; i++) { const pd = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), wet); pd.rotation.x = -Math.PI / 2; pd.position.set(rnd(-36, 36), 0.006, rnd(-3, 3)); pd.scale.set(rnd(1.2, 2.6 * 2), rnd(0.8, 1.4 * 2), 1); pd.receiveShadow = true; b.add(pd); }
  // uzak tepeler
  const hill = M('#3a3a30', { roughness: 1 });
  [[-60, -70, 30], [0, -80, 40], [60, -70, 34], [-70, 40, 30], [50, 60, 36]].forEach(([x, z, r]) => b.sphere(r, x, -r * 0.82, z, hill, { sy: 1, seg: 12 }));
  // kilise kulesi (evlerin arkasında)
  const chW = M('#ffffff', { map: T.plaster('#d8ccb0', [2, 3]) });
  b.box(5, 6, 8, 7, 3, -21, chW); b.box(5.4, 0.3, 8.4, 7, 6.1, -21, M('#6a3a22'));
  b.box(2.6, 11, 2.6, 7, 5.5, -16.4, chW);
  b.box(1.0, 1.4, 2.7, 7, 9.6, -16.4, M('#141414')); b.box(2.7, 1.4, 1.0, 7, 9.6, -16.4, M('#141414'));
  b.cyl(0.01, 1.9, 1.6, 7, 11.8, -16.4, M('#6a3a22'), { seg: 4 });
  b.box(0.08, 0.9, 0.08, 7, 13.0, -16.4, M('#222')); b.box(0.5, 0.08, 0.08, 7, 13.15, -16.4, M('#222'));
  const bell = b.sphere(0.35, 7, 9.5, -16.4, M('#8a6a2a', { metalness: 0.8, roughness: 0.4 }), { sy: 1.2 });
  // yel değirmeni (su pompası)
  const wm = new THREE.Group(); wm.position.set(-28, 0, -17);
  const steel = M('#3a3a3e', { metalness: 0.6, roughness: 0.5 });
  [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(([x, z]) => { const l = b.box(0.08, 9, 0.08, x * 0.6, 4.5, z * 0.6, steel, { parent: wm }); l.rotation.z = -x * 0.06; l.rotation.x = z * 0.06; });
  const rotor = new THREE.Group(); rotor.position.set(0, 9.2, 0.5); wm.add(rotor);
  for (let i = 0; i < 12; i++) { const bl = b.box(0.3, 1.6, 0.03, 0, 0.9, 0, M('#7a7a78', { metalness: 0.5 }), { parent: new THREE.Group() }); const pv = bl.parent; pv.rotation.z = i / 12 * Math.PI * 2; rotor.add(pv); }
  b.box(0.1, 0.4, 1.6, 0, 9.2, -0.6, steel, { parent: wm });
  b.cyl(1.3, 1.3, 1.2, 1.8, 0.6, 0, M('#5a5a5a', { metalness: 0.5 }), { parent: wm });
  b.add(wm);
  b.anim.push(dt => { rotor.rotation.z -= dt * 0.9; });
  // telgraf direkleri ve teller
  const pole = M('#3a2c20');
  const poles = [-36, -24, -12, 0, 12, 24, 36];
  poles.forEach(x => { b.cyl(0.07, 0.09, 6.5, x, 3.25, 5.6, pole, { solid: true }); b.box(1.2, 0.08, 0.08, x, 6.2, 5.6, pole); });
  for (let i = 0; i < poles.length - 1; i++) [-0.45, 0.45].forEach(dz => { const w = b.box(12, 0.015, 0.015, poles[i] + 6, 6.05, 5.6 + dz * 0.0 + (dz > 0 ? 0.45 : -0.45), M('#111'), { cast: false }); w.position.y = 6.0; });
  // bağlama direği ve at (karakolun önü)
  const hw = M('#ffffff', { map: T.wood('#5a4030') });
  b.box(3, 0.1, 0.1, -6, 1.0, -4.5, hw); b.box(0.12, 1.0, 0.12, -7.4, 0.5, -4.5, hw); b.box(0.12, 1.0, 0.12, -4.6, 0.5, -4.5, hw);
  b.solid(-7.5, -4.5, -4.7, -4.3);
  const horse = new THREE.Group(); horse.position.set(-30.4, 0, 1.5); horse.rotation.y = Math.PI;   // eve dönüş arabasına koşulu
  const hm = M('#4a3020', { roughness: 0.75 });
  b.box(1.6, 0.65, 0.55, 0, 1.3, 0, hm, { parent: horse });
  [[-0.6, 0.18], [-0.6, -0.18], [0.6, 0.18], [0.6, -0.18]].forEach(([x, z]) => b.box(0.13, 1.0, 0.13, x, 0.5, z, hm, { parent: horse }));
  const hn = b.box(0.32, 0.85, 0.32, -0.95, 1.75, 0, hm, { parent: horse }); hn.rotation.z = 0.5;
  b.box(0.6, 0.26, 0.26, -1.3, 2.05, 0, hm, { parent: horse });
  b.box(0.06, 0.7, 0.1, 0.85, 1.1, 0, M('#1a1008'), { parent: horse }).rotation.z = -0.3;
  b.box(0.7, 0.1, 0.6, 0.1, 1.68, 0, M('#2a1a10'), { parent: horse });
  // koşum: boyun tasması, sırt kayışı
  const strap = M('#1a1008', { roughness: 0.6 });
  b.box(0.12, 0.7, 0.62, -0.72, 1.55, 0, strap, { parent: horse }).rotation.z = 0.5;
  b.box(0.12, 0.75, 0.6, 0.05, 1.3, 0, strap, { parent: horse });
  b.add(horse);
  let hT = 0; b.anim.push(dt => { hT += dt; hn.rotation.z = 0.5 + Math.sin(hT * 0.7) * 0.06; });
  // çamaşır ipi
  b.box(0.08, 2.2, 0.08, -26, 1.1, 5.5, pole); b.box(0.08, 2.2, 0.08, -21, 1.1, 5.5, pole);
  b.box(5, 0.01, 0.01, -23.5, 2.1, 5.5, M('#ddd'), { cast: false });
  ['#d8d0c0', '#8a3a3a', '#5a6a8a'].forEach((c, i) => { const cl = b.box(0.7, 0.8, 0.02, -25 + i * 1.3, 1.7, 5.5, M('#ffffff', { map: T.fabric(c), side: THREE.DoubleSide })); b.anim.push(dt => { cl.rotation.x = Math.sin(performance.now() / 700 + i) * 0.12; }); });
  // fıçılar ve sandıklar
  const barrel = M('#ffffff', { map: T.wood('#5a3a22') });
  [[-17.5, -5.4], [4.8, -6.6], [13.6, -5.8]].forEach(([x, z]) => b.cyl(0.32, 0.28, 0.9, x, 0.45, z, barrel, { solid: true }));
  // sokak
  b.plane(80, 7, 0, -0.01, 0, M('#ffffff', { map: T.dirt('#5e5038', [30, 3]), roughness: 1 }), { rx: -Math.PI / 2 });
  // sınırlar (sokağın dışına uzak gitmesin)
  b.solid(-40, 40, 9, 10); b.solid(-40, 40, -22, -21); b.solid(-41, -40, -22, 10); b.solid(40, 41, -22, 10);
  // evlerin arasından boş arka tarafa geçilmesin. Arka bahçeye yalnız bahçe kapısından girilir.
  [[-40, -24], [-16, -15.6], [-14.4, -12], [6.5, 8], [14, 40]].forEach(([x0, x1]) => { b.solid(x0, x1, -9, -6.2); if (x1 - x0 > 1) plankFence(b, x0, -6.4, x1, -6.4, x1 - x0 > 5 ? 1.3 : 1.9, -1, false); });   // önünde tahta perde: yolun kapalı olduğu görünsün

  const doors = {};
  // Rosa'nın evi
  const rosa = adobeHouse(b, -20, -9, 8, 6, 2.8, { color: '#cdb894', lit: night, veranda: true, posts: [-3.8, -2.1, 2.1, 3.8] });   // direkler duvardaki levhayı kapatmaz
  doors.house = rosa;
  // evin yanındaki bahçe kapısı ve evin arkasındaki bahçe (kuyu)
  const garden = backyard(b, night);
  doors.well = { doorX: -15, doorZ: -5.6 };
  // Karakol
  const st = adobeHouse(b, 0, -11, 13, 7, 3.4, { color: '#e2dccc', roof: '#5a3a2a', door: '#22303a', lit: night, windows: [-4.5, 4.5] });   // -2.5'teki pencere kalktı: yerinde rapor levhası
  doors.station = st;
  b.box(2.4, 0.5, 0.06, 0, 2.86, -7.45, sign('POLICÍA', 2.4, 0.5, '#1e2a3a', '#e8d8b0'));
  // bayrak direği
  b.cyl(0.04, 0.05, 5, 5.8, 2.5, -6.6, M('#ddd'));
  const flag = b.box(1.0, 0.6, 0.02, 6.32, 4.6, -6.6, M('#75aadb', { side: THREE.DoubleSide }));
  let ft = 0; b.anim.push(dt => { ft += dt; flag.rotation.y = Math.sin(ft * 2.2) * 0.25; });
  // parmak izi odası (karakolun yan girişi)
  b.box(1.0, 2.05, 0.08, 3.2, 1.03, -7.46, M('#ffffff', { map: T.wood('#3a2a22') }));
  b.box(1.3, 0.35, 0.05, 3.2, 2.78, -7.44, sign('LABORATORIO', 1.3, 0.35, '#2a2a2a', '#d8e8e0'));
  doors.lab = { doorX: 3.2, doorZ: -7.1 };
  // rapor için zil
  // meydan kemeri
  const arch = M('#ffffff', { map: T.plaster('#c8b89a') });
  b.box(0.6, 3.4, 0.6, 18.5, 1.7, -4, arch, { solid: true }); b.box(0.6, 3.4, 0.6, 18.5, 1.7, 4, arch, { solid: true });
  b.box(0.6, 0.6, 8.6, 18.5, 3.6, 0, arch);
  b.box(2.2, 0.5, 0.06, 18.5, 3.6, 0, sign('PLAZA', 2.2, 0.5, '#3a2a1a', '#f0e0c0'), {}).rotation.y = -Math.PI / 2;
  doors.square = { doorX: 18.5, doorZ: 0, side: true };
  // meydanın arkasında görünen ağaçlar
  const leaf = M('#3a5a2a', { roughness: 1 }), trunk = M('#4a3424');
  [[24, -3], [26, 3], [23, 6], [28, -6]].forEach(([x, z]) => { b.cyl(0.18, 0.25, 2.6, x, 1.3, z, trunk); b.sphere(1.6, x, 3.4, z, leaf, { sy: 0.8 }); });
  // diğer evler
  // Doña Inés: Rosa'nın yan komşusu, bahçe kapısının hemen yanındaki evin önünde oturur
  const ih = adobeHouse(b, -9, -9, 6, 5, 2.6, { color: '#d8c4a4', lit: night, veranda: true, posts: [-2.8, 2.8], windows: [-2] });   // sağdaki pencerenin yerinde levhası
  const SX = -10.6, SZ = -5.75;
  b.box(0.5, 0.06, 0.5, SX, 0.45, SZ + 0.15, M('#ffffff', { map: T.wood('#6a4a30') }), { solid: true });
  [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].forEach(([x, z]) => b.box(0.05, 0.42, 0.05, SX + x, 0.21, SZ + 0.15 + z, M('#4a3424')));
  const npcs = { ines: npc(b, SX, SZ, 0, o.P.ines, { sit: true }) };
  if (night) b.lamp(SX + 0.7, 2.1, SZ + 0.9, '#ffb060', 1.8, 5);
  const inesYard = { near: true, gate: { x: SX, z: SZ }, spawn: { x: SX, z: SZ + 1.7, yaw: 0 }, inside: p => Math.hypot(p.x - SX, p.z - SZ) < 3.2, outside: p => Math.hypot(p.x - SX, p.z - SZ) > 3.5 };
  adobeHouse(b, 11, -9, 6, 5, 2.6, { color: '#c8b898', lit: night, veranda: true });
  [[-24, 8], [-12, 8], [0, 8], [10, 8]].forEach(([x, z]) => { const h = adobeHouse(b, x, z + 3, 7, 5, 2.7, { color: ['#d2c0a0', '#c4a888', '#d8ccb4', '#b8a080'][Math.abs(x) % 4], lit: night && Math.random() < 0.6 }); });
  // kasabaya ait şeyler: at arabası (eve dönüş)
  const cart = new THREE.Group(); cart.position.set(-33, 0, 1.5);
  const cw = M('#ffffff', { map: T.wood('#6a4a2a') });
  b.box(2.2, 0.15, 1.3, 0, 0.75, 0, cw, { parent: cart }); b.box(2.2, 0.5, 0.08, 0, 1.05, 0.62, cw, { parent: cart }); b.box(2.2, 0.5, 0.08, 0, 1.05, -0.62, cw, { parent: cart });
  [[-0.7, 0.72], [0.7, 0.72], [-0.7, -0.72], [0.7, -0.72]].forEach(([x, z]) => { const wh = b.cyl(0.42, 0.42, 0.08, x, 0.42, z, M('#3a2a1a'), { parent: cart }); wh.rotation.x = Math.PI / 2; });
  // arabanın okları atın iki yanından koşum kayışına uzanır
  b.box(2.3, 0.07, 0.07, 2.2, 1.05, 0.38, cw, { parent: cart }); b.box(2.3, 0.07, 0.07, 2.2, 1.05, -0.38, cw, { parent: cart });
  b.add(cart); b.solid(-34.2, -29.4, 0.6, 2.4);
  b.box(1.4, 0.4, 0.05, -30, 1.6, -2.6, sign('EV ←', 1.4, 0.4, '#3a2a1a', '#f0e0c0'));
  b.cyl(0.05, 0.05, 1.8, -30, 0.9, -2.69, M('#4a3424'));
  // lambalar
  [[-12, 3.6], [6, 3.6], [-26, -3.6], [14, -3.6]].forEach(([x, z], i) => lampPost(b, x, z, night, !o.mobile || i < 2));
  // çalılar
  const shrub = M('#4a5a2a', { roughness: 1 });
  for (let i = 0; i < 30; i++) {
    const x = rnd(-38, 38), z = rnd(13, 30) * (Math.random() < 0.5 ? 1 : -1);
    if (z < 0 && z > -21.5 && x > -25.5 && x < -13) continue;   // bahçenin içinde değil
    b.sphere(rnd(0.3, 0.7), x, 0.15, z, shrub, { sx: 1.4, sy: 0.6, seg: 6 });
  }

  // etkileşim noktaları
  const L = (id, label, pos, extra) => b.item(Object.assign({ id, kind: 'place', label, pos: new THREE.Vector3(...pos), r: 0.7, reach: 2.6 }, extra));
  L('house', 'Rosa\'nın evine gir', [rosa.doorX, 1.1, -5.9]);
  L('well', 'Arka bahçeye geç', [-15, 0.9, -6.2], { sign: { x: -13.55, y: 1.7, z: -5.9, ry: 0, post: 1, w: 1.1, h: 0.46, title: 'Arka bahçe' } });   // kapının yanında, kendi direğinde
  L('inesev', 'Doña Inés\'le konuş', [ih.doorX, 1.1, -6.4], { talk: 'ines' });
  b.item({ id: 'ines', kind: 'talk', label: 'Konuş: ' + o.P.ines.name, mesh: npcs.ines, npc: npcs.ines, reach: 2.4, at: 'inesev' });
  L('station', 'Karakola gir', [st.doorX, 1.1, -7.4], { sign: { x: st.doorX, y: 2.33, z: -7.45, ry: 0, mount: 1, w: 1.15, h: 0.3, click: 1 } });   // POLICÍA'nın hemen altında, küçük
  L('lab', 'Parmak izi odasına gir', [3.2, 1.1, -7.4], { sign: { x: 3.2, y: 2.33, z: -7.45, ry: 0, mount: 1, w: 1.2, h: 0.32, click: 1 } });   // LABORATORIO'nun altında
  L('square', 'Meydana git', [18.5, 1.6, 0], { r: 1.6, reach: 3, walk: { x0: 18.1, x1: 30, z0: -3.6, z1: 3.6 }, sign: { x: 18.5, y: 2.55, z: 0, ry: -Math.PI / 2, hang: 3.3 } });   // kemerin altından yürüyünce geçilir   // tabela kemerden sarkar
  b.item({ id: 'acc', kind: 'acc', label: 'Komisere raporu sun', pos: new THREE.Vector3(-2.5, 1.35, -7.3), r: 0.3, reach: 2.6, sign: { x: -2.5, y: 1.95, z: -7.45, ry: 0, mount: 1, w: 1.4, h: 0.6, click: 1 } });   // pencerenin yerinde, tıklanır
  b.item({ id: 'home', kind: 'goHome', label: 'Eve dön', pos: new THREE.Vector3(-33, 1, 1.5), r: 1.2, reach: 3 });

  scene.add(b.g);
  const at = (d, back = 1.8) => d.side ? { x: d.doorX - back, z: d.doorZ, yaw: -Math.PI / 2 + Math.PI } : { x: d.doorX, z: d.doorZ + back, yaw: Math.PI };
  return Object.assign(b, {
    api: {}, npcs,
    spawn: { x: -30, z: 0, yaw: -Math.PI / 2 },
    yards: { well: garden, inesev: inesYard },   // sokağın parçası olan yer: sahne değişmez, yürüyerek girilip çıkılır
    spawnAt: { house: at(rosa), well: at(doors.well), inesev: inesYard.spawn, station: at(st), lab: at(doors.lab), square: { x: 16, z: 0, yaw: Math.PI / 2 } },
    exit: () => false
  });
}

/* ======================================================================
   KARAKOL: x 0..10, z 0..7, kapı güneyde (z=7, x 4.5..5.5)
   ====================================================================== */
export function buildStation(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 5, sunZ: 20, cx: 5, cz: 3.5, shadows: o.shadows, fill: [[3, 2, 4], [7, 2, 4]] });
  const dark = sky.night || o.hour >= 19 || o.hour < 7;
  ground(b, '#7a6a48', 40);
  const H = 3.0;
  b.box(10, 0.1, 7, 5, -0.05, 3.5, M('#ffffff', { map: T.wood('#5a4632', [4, 3]) }), { cast: false });
  b.box(10.4, 0.1, 7.4, 5, H + 0.05, 3.5, M('#ffffff', { map: T.plaster('#d8d0c0', [3, 3]) }));
  const wall = M('#ffffff', { map: T.plaster('#cfc6b0') });
  const t = 0.3;
  b.wall('x', 0, -0.15, 10.15, H, t, wall, [{ a: 2, b: 3.2, y0: 1.1, y1: 2.3 }], { uv: 1.5 });
  b.wall('x', 7, -0.15, 10.15, H, t, wall, [{ a: 4.5, b: 5.5, y0: 0, y1: 2.2 }, { a: 1.5, b: 2.7, y0: 1.1, y1: 2.3 }], { uv: 1.5 });
  b.wall('z', 0, 0, 7, H, t, wall, [], { uv: 1.5 });
  b.wall('z', 10, 0, 7, H, t, wall, [{ a: 4.6, b: 5.8, y0: 1.1, y1: 2.3 }], { uv: 1.5 });
  const wf = M('#3a2a1c');
  b.window('x', 0, 2, 3.2, 1.1, 2.3, wf); b.window('x', 7, 1.5, 2.7, 1.1, 2.3, wf); b.window('z', 10, 4.6, 5.8, 1.1, 2.3, wf);
  // komiserin masası
  const woodD = M('#ffffff', { map: T.wood('#4a3020') }), woodL = M('#ffffff', { map: T.wood('#6a4a30') });
  b.box(2.2, 0.08, 1.0, 4.6, 0.8, 2.2, woodD, { solid: true });
  b.box(0.08, 0.78, 0.95, 3.55, 0.39, 2.2, woodD); b.box(0.08, 0.78, 0.95, 5.65, 0.39, 2.2, woodD);
  b.box(2.1, 0.5, 0.05, 4.6, 0.5, 2.68, woodD);
  const drawer = b.box(0.5, 0.16, 0.04, 5.25, 0.68, 2.72, woodL);
  b.sphere(0.025, 5.25, 0.68, 2.75, M('#b89040', { metalness: 0.7 }));
  const paperT = T.picture('report', 128, 160, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a4038'; for (let y = 22; y < h - 10; y += 9) g.fillRect(12, y, rnd(50, 104), 2); g.fillStyle = '#2a2018'; g.font = 'bold 12px serif'; g.fillText('INFORME', 12, 14); });
  const report = b.plane(0.22, 0.3, 4.0, 0.845, 2.3, M('#ffffff', { map: paperT, roughness: 0.95 }), { rx: -Math.PI / 2 });
  report.rotation.z = 0.2;
  b.cyl(0.05, 0.06, 0.12, 5.2, 0.9, 2.0, M('#2a2a2a'));
  b.box(0.3, 0.05, 0.22, 4.7, 0.86, 2.0, M('#2a1a10'));
  // sandalyeler
  b.box(0.45, 0.06, 0.45, 4.6, 0.48, 1.4, woodD, { solid: true }); b.box(0.45, 0.6, 0.05, 4.6, 0.8, 1.18, woodD);
  // duvar: aranan afişleri, harita
  const poster = T.picture('wanted', 128, 170, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2018'; g.font = 'bold 18px serif'; g.textAlign = 'center'; g.fillText('SE BUSCA', w / 2, 24); g.fillStyle = '#5a4a3a'; g.beginPath(); g.arc(w / 2, 80, 26, 0, 7); g.fill(); g.fillRect(w / 2 - 30, 104, 60, 40); });
  b.plane(0.4, 0.53, 2.4, 1.9, 0.16, M('#ffffff', { map: poster }));
  b.plane(0.4, 0.53, 6.0, 1.9, 0.16, M('#ffffff', { map: poster }));
  // hücre (x 7.4..10, z 0.15..3.6)
  const bar = M('#2a2a2e', { metalness: 0.7, roughness: 0.4 });
  for (let z = 0.3; z < 3.6; z += 0.16) b.cyl(0.018, 0.018, H, 7.4, H / 2, z, bar, { cast: true }).userData.see = 1;
  for (let x = 7.5; x < 10; x += 0.16) b.cyl(0.018, 0.018, H, x, H / 2, 3.6, bar).userData.see = 1;  // parmaklık arasından konuşulur
  b.box(0.06, 0.06, 3.4, 7.4, 2.2, 1.9, bar); b.box(2.6, 0.06, 0.06, 8.7, 2.2, 3.6, bar);
  b.solid(7.3, 10.2, 0.1, 3.7);
  b.box(0.6, 0.45, 2.0, 9.6, 0.22, 1.5, woodL);
  b.cyl(0.14, 0.12, 0.28, 8.0, 0.14, 0.5, M('#6a6a6a', { metalness: 0.5 }));
  // bekleme bankı (Rosa)
  b.box(0.5, 0.45, 2.2, 0.45, 0.22, 4.8, woodL, { solid: true });
  b.box(0.08, 0.6, 2.2, 0.2, 0.75, 4.8, woodL);
  // dosya dolabı
  b.box(0.9, 1.6, 0.5, 1.0, 0.8, 0.4, woodD, { solid: true });
  // lamba
  b.cyl(0.005, 0.005, 0.5, 4.6, H - 0.25, 2.5, M('#222'));
  b.cyl(0.1, 0.25, 0.18, 4.6, H - 0.55, 2.5, M('#2a3a2a', { emissive: dark ? '#ffd090' : '#000', emissiveIntensity: dark ? 0.6 : 0, side: THREE.DoubleSide }), { cast: false });
  if (dark) b.lamp(4.6, H - 0.7, 2.5, '#ffd090', 8, 9, o.shadows && !o.mobile);
  if (dark) b.lamp(1.5, 2.2, 5, '#ffc070', 3, 6);

  // karakterler
  const npcs = {};
  const P = o.P;
  npcs.ruiz = npc(b, 4.6, 1.46, 0, P.ruiz, { sit: true }); b.solid(4.3, 4.9, 1.0, 1.6);
  npcs.tomas = npc(b, 9.55, 1.6, -Math.PI / 2, P.tomas, { sit: true });
  npcs.rosa = npc(b, 0.5, 4.6, Math.PI / 2, P.rosa, { sit: true });
  npcs.ramon = npc(b, 8.6, 5.6, -Math.PI * 0.7, P.ramon); b.solid(8.35, 8.85, 5.35, 5.85);

  // etkileşimler
  b.item({ id: 's1', kind: 'hs', label: 'Doktor raporu', mesh: report, reach: 2.0 });
  b.item({ id: 's2', kind: 'hs', label: 'Komiserin çekmecesi', mesh: drawer, reach: 2.0 });
  Object.entries(npcs).forEach(([k, g]) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, reach: k === 'tomas' ? 3.0 : 2.4, npc: g }));

  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 5, z: 6.3, yaw: 0 }, exit: p => p.z > 7.25 });
}

/* ======================================================================
   MEYDAN: açık alan, kuzeyde Inés'in evi, doğuda estancia bürosu
   ====================================================================== */
export function buildSquare(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 0, sunZ: 25, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 19 || o.hour < 7;
  ground(b, '#7a6a48', 50);
  scene.fog = new THREE.Fog(night ? '#0c0c10' : '#7a766c', 6, night ? 40 : 55);
  overcast(b, night);   // sokaktaki gibi kapalı, yağmurlu hava (meydan ayrı bir dünya gibi durmasın)
  const rn = rain([{ x0: -13, x1: 13, z0: -13, z1: 30 }], o.mobile ? 300 : 800); b.add(rn.obj); b.anim.push(rn.update);
  b.plane(22, 22, 0, -0.005, 0, M('#ffffff', { map: T.tiles('#9a8a70', '#8a7a62', [8, 8]), roughness: 1 }), { rx: -Math.PI / 2 });
  b.solid(-12, 12, -13, -12); b.solid(-13, -12, -12, 12); b.solid(12, 13, -12, 12); b.solid(-12, -1.5, 12, 13); b.solid(1.5, 12, 12, 13);
  // ağaç ve banklar
  b.cyl(0.3, 0.4, 3.2, 0, 1.6, 0, M('#4a3424'), { solid: true });
  const leaf = M('#3a5a2a', { roughness: 1 });
  b.sphere(2.2, 0, 4.2, 0, leaf, { sy: 0.75 }); b.sphere(1.5, 1.2, 4.8, 0.6, leaf);
  const woodL = M('#ffffff', { map: T.wood('#6a4a30') });
  [[0, 2.8, 0], [0, -2.8, Math.PI], [2.8, 0, Math.PI / 2]].forEach(([x, z, r]) => { b.box(1.8, 0.08, 0.5, x, 0.45, z, woodL, { ry: r, solid: true }); });
  adobeHouse(b, -3, -9, 8, 5, 2.8, { color: '#d6c2a2', lit: night, noDoor: true });   // gidilmeyen ev: kapısız
  // estancia bürosu
  const wall = M('#ffffff', { map: T.plaster('#e0d4bc') });
  b.box(5, 3, 6, 9.5, 1.5, -1, wall, { solid: true });
  b.box(5.6, 0.22, 6.6, 9.5, 3.1, -1, M('#5a3a2a'));
  b.box(0.08, 2.05, 1.0, 6.98, 1.03, -1, M('#ffffff', { map: T.wood('#3a2416') }));
  const sp = b.plane(2.0, 0.5, 6.94, 2.55, -1, sign('ESTANCIA', 2.0, 0.5, '#3a2a1a', '#f0e0c0'), { ry: -Math.PI / 2 });
  // diğer evler
  adobeHouse(b, -9, 4, 5, 6, 2.6, { color: '#cdb894', lit: night, noDoor: true, windows: [-1.2, 0, 1.2] });   // gidilmeyen ev: kapısız
  lampPost(b, -4, 4, night, true); lampPost(b, 5, -6, night, !o.mobile);
  // patika: girişteki kemerden estancia kapısına
  const pathM = M('#ffffff', { map: T.dirt('#5a4a36', [1, 4]), roughness: 1 });
  const seg = (x1, z1, x2, z2, w = 1.2) => { const L = Math.hypot(x2 - x1, z2 - z1); return b.box(w, 0.025, L + w * 0.5, (x1 + x2) / 2, 0.012, (z1 + z2) / 2, pathM, { ry: Math.atan2(x2 - x1, z2 - z1), cast: false }); };
  seg(0.7, 11.2, 4.6, 5.2); seg(4.6, 5.2, 6.3, -1);          // estancia bürosunun kapısı
  [[6.2, -1]].forEach(([x, z]) => b.cyl(0.65, 0.65, 0.026, x, 0.013, z, pathM, { cast: false, seg: 14 }));   // kapı önündeki aşınmış alan
  b.item({ id: 'q1', kind: 'hs', label: 'Estancia bürosu', pos: new THREE.Vector3(6.9, 1.2, -1), r: 0.6, reach: 2.2 });
  // sokağa dönüş kemeri: girişteki kemerin eşi, ortasında zincirle sarkan tabela
  const archM = M('#ffffff', { map: T.plaster('#c8b89a') });
  b.box(0.6, 3.4, 0.6, -1.9, 1.7, 12.2, archM, { solid: true }); b.box(0.6, 3.4, 0.6, 1.9, 1.7, 12.2, archM, { solid: true });
  b.box(4.4, 0.6, 0.6, 0, 3.6, 12.2, archM);
  const hang = new THREE.Group(); hang.position.set(0, 3.3, 12.2); b.add(hang);
  const iron = M('#1a1a1a', { metalness: 0.6, roughness: 0.5 });
  [-0.68, 0.68].forEach(x => b.box(0.02, 0.5, 0.02, x, -0.25, 0, iron, { parent: hang, cast: false }));
  const board = b.box(1.6, 0.6, 0.05, 0, -0.8, 0, sign('SOKAK', 1.6, 0.6, '#3a2a1a', '#f0e0c0'), { parent: hang });
  let swing = 0; b.anim.push(dt => { swing += dt; hang.rotation.x = Math.sin(swing * 1.2) * 0.03; });
  // meydanı çepeçevre saran sıra evler: dışarısı görünmez, kasabanın içinde olduğun hissedilir
  houseRow(b, 'n', -15.2, -15, 15, night);
  houseRow(b, 'w', -15.2, -12.7, 12.7, night);
  houseRow(b, 'e', 15.2, -12.7, 12.7, night);
  houseRow(b, 's', 15.2, -15, 15, night, [-2.3, 2.3]);
  // kemerin ötesi: sokağa açılan dar geçit, iki yanda evler, sonda kapalı
  houseRow(b, 'e', -4.8, 17.7, 30, night);
  houseRow(b, 'w', 4.8, 17.7, 30, night);
  houseRow(b, 's', 32.6, -7, 7, night);
  b.plane(4.6, 20, 0, 0.003, 22, M('#ffffff', { map: T.dirt('#6a5a40', [2, 8]), roughness: 1 }), { rx: -Math.PI / 2, recv: true });

  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: night, spawn: { x: 0, z: 10, yaw: 0 }, exit: p => p.z > 11.6 && Math.abs(p.x) < 1.6 });
}
