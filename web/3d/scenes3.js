// Vaka 2 (Londra, 1910): sisli sokak, Collins'lerin evi ve bodrumu, ofis, dernek, eczane, Scotland Yard.
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T } from './kit.js';
import { environment } from './scenes.js';

const rnd = (a, b) => a + Math.random() * (b - a);

export function sign(text, w = 1.6, h = 0.45, bg = '#1a1a1a', fg = '#e8d8b0', font = 'Georgia, serif') {
  const tex = T.picture('lsign' + text + bg + fg, 512, Math.round(512 * h / w), (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = fg; g.lineWidth = 5; g.strokeRect(7, 7, W - 14, H - 14);
    g.fillStyle = fg; let fs = Math.round(H * 0.5); g.font = `bold ${fs}px ${font}`;
    while (g.measureText(text).width > W - 40 && fs > 10) { fs -= 2; g.font = `bold ${fs}px ${font}`; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, H / 2 + 2);
  });
  return M('#ffffff', { map: tex, roughness: 0.8 });
}
export function paper(key, lines = 12, title = '', color = '#efe6d2') {
  return M('#ffffff', { map: T.picture('lp' + key, 128, 164, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a2018'; if (title) { g.font = 'bold 12px serif'; g.fillText(title, 10, 16); }
    g.fillStyle = '#4a4038'; for (let i = 0; i < lines; i++) g.fillRect(10, 26 + i * 10, rnd(60, 106), 2);
  }), roughness: 0.95 });
}
function cobbles(rep) {
  return T.picture('cobble' + rep, 256, 256, (g, w, h) => {
    g.fillStyle = '#2a2a2c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 20) for (let x = (y / 20) % 2 ? -12 : 0; x < w; x += 24) {
      const c = 60 + Math.random() * 30; g.fillStyle = `rgb(${c},${c - 2},${c - 4})`;
      g.beginPath(); g.ellipse(x + 12, y + 10, 10.5, 8.5, 0, 0, 7); g.fill();
    }
  });
}

/* sıra ev cephesi: dir=+1 ise ön yüz +z'ye bakar (bina z<zf), dir=-1 ise -z'ye bakar */
function terrace(b, x, zf, w, h, dir, o = {}) {
  const d = 6, cz = zf - dir * d / 2;
  const brick = M('#ffffff', { map: T.brick(o.brick || '#5a3428', [w / 2.2, h / 2.2]) });
  b.box(w, h, d, x, h / 2, cz, brick, { solid: true });
  b.box(w + 0.3, 0.25, d + 0.3, x, h + 0.12, cz, M('#2a2622'));
  // bacalar ve çatı
  const roof = M('#2a2c30', { roughness: 0.7 });
  const rf = b.box(w + 0.2, 0.1, d * 0.62, x, h + 0.75, cz + dir * d * 0.2, roof); rf.rotation.x = dir * 0.55;
  const rb = b.box(w + 0.2, 0.1, d * 0.62, x, h + 0.75, cz - dir * d * 0.2, roof); rb.rotation.x = -dir * 0.55;
  [-w / 2 + 0.6, w / 2 - 0.6].forEach(cx2 => {
    b.box(0.8, 1.6, 0.6, x + cx2, h + 1.0, cz, brick);
    for (let k = 0; k < 3; k++) b.cyl(0.08, 0.1, 0.35, x + cx2 - 0.22 + k * 0.22, h + 1.95, cz, M('#7a4a34'));
  });
  // kornişler
  b.box(w, 0.12, 0.2, x, 1.0 * h / 3 + 1.4, zf + dir * 0.08, M('#b8b0a0'), { cast: false });
  const doorX = x + (o.doorOff || 0);
  const df = zf + dir * 0.03;
  b.box(1.1, 2.3, 0.08, doorX, 1.15, df, M('#ffffff', { map: T.wood(o.door || '#1e1612') }));
  b.box(1.4, 0.15, 0.25, doorX, 2.42, zf + dir * 0.1, M('#c8c0b0'));
  b.box(1.4, 0.2, 0.6, doorX, 0.1, zf + dir * 0.3, M('#8a8680'));
  b.sphere(0.04, doorX + 0.35, 1.1, zf + dir * 0.09, M('#b89040', { metalness: 0.8, roughness: 0.3 }));
  if (o.number) b.box(0.3, 0.2, 0.02, doorX, 2.15, zf + dir * 0.08, sign(o.number, 0.3, 0.2, '#e8e0c8', '#1a1a1a'));
  const lit = o.lit;
  const win = (wx, wy) => {
    if (Math.abs(wx - (o.doorOff || 0)) < 1.0 && wy < 2) return;
    if (wy < 2 && (o.skipWin || []).some(sx => Math.abs(x + wx - sx) < 0.9)) return;   // yan kapının çevresi boş kalsın
    const on = lit && Math.random() < 0.55;
    b.box(0.85, 1.25, 0.05, x + wx, wy, zf + dir * 0.03, M(on ? '#ffcf80' : '#151820', on ? { emissive: '#ffa040', emissiveIntensity: 0.9 } : { roughness: 0.2, metalness: 0.3 }), { cast: false });
    b.box(0.95, 0.06, 0.08, x + wx, wy, zf + dir * 0.06, M('#e0d8c8'), { cast: false });
    b.box(1.05, 0.1, 0.2, x + wx, wy - 0.68, zf + dir * 0.08, M('#c8c0b0'), { cast: false });
  };
  for (let wx = -w / 2 + 1.1; wx <= w / 2 - 1.0; wx += 1.7) { win(wx, 1.5); if (h > 4) win(wx, 3.9); if (h > 6.5) win(wx, 6.1); }
  if (o.sign) b.box(Math.min(w - 0.4, o.signW || 3.2), 0.5, 0.06, doorX, h > 4 ? 2.82 : 2.7, zf + dir * 0.06, sign(o.sign, Math.min(w - 0.4, o.signW || 3.2), 0.5, o.signBg, o.signFg));
  if (dir < 0) b.g.children.slice(-1); // (sadece okunurluk)
  // demir parmaklık
  if (o.rail !== false) {
    const iron = M('#121214', { metalness: 0.6, roughness: 0.5 });
    for (let rx = -w / 2 + 0.2; rx < w / 2; rx += 0.25) if (Math.abs(x + rx - doorX) > 0.75) b.box(0.03, 0.9, 0.03, x + rx, 0.45, zf + dir * 0.7, iron, { cast: false });
    b.box(w, 0.04, 0.04, x, 0.88, zf + dir * 0.7, iron, { cast: false });
  }
  return { doorX, doorZ: zf + dir * 0.4, dir };
}

function gasLamp(b, x, z, night, light) {
  const iron = M('#111214', { metalness: 0.6, roughness: 0.5 });
  b.cyl(0.05, 0.08, 3.3, x, 1.65, z, iron, { solid: true });
  b.cyl(0.18, 0.12, 0.08, x, 3.32, z, iron);
  b.box(0.28, 0.42, 0.28, x, 3.58, z, M('#ffe2a0', { emissive: night ? '#ffb850' : '#000', emissiveIntensity: night ? 1.8 : 0, transparent: true, opacity: 0.8 }), { cast: false });
  b.cyl(0.02, 0.2, 0.18, x, 3.86, z, iron);
  if (night && light) b.lamp(x, 3.4, z, '#ffbb66', 9, 11);
}

/* basit oda: güneyde kapı (z1), iç duvarlar alçı ya da duvar kâğıdı */
export function room(b, r) {
  const { x0, x1, z0, z1, h } = r;
  const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  b.box(w, 0.1, d, cx, -0.05, cz, r.floor || M('#ffffff', { map: T.wood('#4a3424', [w / 2, d / 2]) }), { cast: false });
  b.box(w + 0.4, 0.1, d + 0.4, cx, h + 0.05, cz, r.ceil || M('#ffffff', { map: T.plaster('#8e877a', [2, 2]) }));
  const wall = r.wall || M('#ffffff', { map: T.wallpaper('#3a4a3a', '#425442', [3, 1]) });
  const t = 0.2;
  const doorHole = r.door ? [{ a: r.door - 0.55, b: r.door + 0.55, y0: 0, y1: 2.25 }] : [];
  b.wall('x', z1, x0 - t / 2, x1 + t / 2, h, t, wall, doorHole.concat(r.winS || []), { uv: 1.4 });
  b.wall('x', z0, x0 - t / 2, x1 + t / 2, h, t, wall, r.holesN || [], { uv: 1.4 });
  b.wall('z', x0, z0, z1, h, t, wall, r.holesW || [], { uv: 1.4 });
  b.wall('z', x1, z0, z1, h, t, wall, r.holesE || [], { uv: 1.4 });
  // süpürgelik
  const sk = M('#2a1a12');
  b.box(w, 0.14, 0.04, cx, 0.07, z0 + 0.12, sk, { cast: false }); b.box(0.04, 0.14, d, x0 + 0.12, 0.07, cz, sk, { cast: false }); b.box(0.04, 0.14, d, x1 - 0.12, 0.07, cz, sk, { cast: false });
  if (r.door != null) {
    // dışarıda sis: kapıdan bakınca boşluk görünmesin
    b.box(3, 2.6, 0.1, r.door, 1.3, z1 + 1.6, M('#3a3a40', { emissive: '#2a2a30', emissiveIntensity: 0.4 }), { cast: false });
  }
  return { cx, cz };
}
/* Üst kat zemini (x UX..UX+W, z 0..6) ve batı ucunda güney duvarı boyunca gerçekten aşağı inen merdiven:
   x UX+2.7'den batıya iner. Basamağa yürüyünce ya da herhangi bir yerine bakıp E'ye basınca `to` noktasına inilir. */
export function floorWithStairs(b, UX, W, floorTex, wallMat, to) {
  const X1 = UX + 2.7, Z0 = 4.75, Z1 = 5.95, cz = (Z0 + Z1) / 2;
  const piece = (x0, x1, z0, z1) => {
    const t = floorTex.clone(); t.repeat.set(3 * (x1 - x0) / W, 2 * (z1 - z0) / 6); t.needsUpdate = true;
    b.box(x1 - x0, 0.1, z1 - z0, (x0 + x1) / 2, -0.05, (z0 + z1) / 2, M('#ffffff', { map: t }), { cast: false });
  };
  piece(UX, UX + W, 0, Z0); piece(X1, UX + W, Z0, 6);
  // boşluğun duvarları ve aşağıdaki holün zemini
  b.box(2.8, 2.6, 0.08, UX + 1.35, -1.4, Z0 - 0.04, wallMat, { cast: false }); b.box(2.8, 2.6, 0.08, UX + 1.35, -1.3, Z1 + 0.04, wallMat, { cast: false });
  b.box(0.08, 2.6, 1.3, UX - 0.02, -1.3, cz, wallMat, { cast: false }); b.box(0.08, 2.5, 1.3, X1 + 0.04, -1.35, cz, wallMat, { cast: false });
  b.box(2.8, 0.06, 1.3, UX + 1.35, -2.62, cz, M('#ffffff', { map: T.fabric('#5a2a30') }), { cast: false });
  b.lamp(UX + 0.7, -0.9, cz, '#ffc890', 1.5, 4);
  const g = new THREE.Group(); b.add(g);
  const step = M('#ffffff', { map: T.wood('#7a5a40') }), dark = M('#ffffff', { map: T.wood('#4a2e1c') }), nose = M('#2a1a10');
  for (let i = 0; i < 8; i++) {
    const x = X1 - 0.16 - i * 0.31, y = -0.28 * (i + 1);
    b.box(0.33, 0.3, 1.16, x, y - 0.15, cz, step, { parent: g }); b.box(0.03, 0.035, 1.17, x + 0.155 - 0.31, y + 0.004, cz, nose, { parent: g, cast: false });
  }
  b.box(0.12, 0.05, 1.2, X1 + 0.02, 0.012, cz, nose, { parent: g, cast: false });   // üst eşik
  // korkuluk: boşluğun koridor yanı, başında topuzlu direk; duvarda aşağı inen küpeşte
  b.box(2.7, 0.07, 0.08, UX + 1.35, 0.95, Z0 - 0.05, dark, { parent: g });
  for (let i = 0; i < 14; i++) b.box(0.035, 0.92, 0.035, UX + 0.1 + i * 0.19, 0.46, Z0 - 0.05, dark, { parent: g });
  b.box(0.12, 1.12, 0.12, X1, 0.56, Z0 - 0.05, dark, { parent: g }); b.sphere(0.08, X1, 1.17, Z0 - 0.05, dark, { parent: g });
  b.box(2.9, 0.06, 0.06, UX + 1.45, -0.28, Z1 - 0.08, dark, { parent: g }).rotation.z = Math.atan2(0.28, 0.31);
  // boşluğun üstü: yere bakmak gerekmesin, karşıya bakarken ve korkuluğun arasından da seçilsin
  const zone = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.1, 1.15), new THREE.MeshBasicMaterial({ visible: false })); zone.position.set(UX + 1.35, 0.9, cz); g.add(zone);
  b.solid(UX, UX + 2.1, Z0 - 0.1, 6); b.solid(UX, X1 + 0.05, Z0 - 0.12, Z0 + 0.02);
  return b.item({ id: 'down', kind: 'tp', label: 'Merdivenden aşağı in', mesh: g, reach: 3.1, to, walk: { x0: UX, x1: X1 - 0.08, z0: Z0, z1: 6 } });
}
export const STAIR_TOP = UX => ({ x: UX + 3.4, z: 5.3, yaw: -Math.PI / 2 });   // merdivenden çıkınca varılan yer
/* Merdiven etkileşimi: bütün basamaklar ve aralarındaki boşluk seçilir. from/to: ilk ve son basamağın ortası [x, y, z]. */
export function stairItem(b, steps, item, from, to, width = 1.1) {
  const A = new THREE.Vector3(...from), B = new THREE.Vector3(...to);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(width, 0.42, A.distanceTo(B) + 0.35), new THREE.MeshBasicMaterial({ visible: false }));
  slab.position.copy(A).add(B).multiplyScalar(0.5); slab.lookAt(B); b.add(slab);
  const it = b.item(Object.assign({ kind: 'tp', mesh: slab, reach: 3.1 }, item));
  steps.forEach(m => { m.userData.item = it; });
  return it;
}
export function fogInside(scene, dark) { scene.fog = new THREE.Fog(dark ? '#0a0b10' : '#6a6e74', 10, 36); }
export function lampHang(b, x, y, z, dark, shadow, power = 7) {
  b.cyl(0.005, 0.005, 0.5, x, y + 0.25, z, M('#222'));
  b.sphere(0.1, x, y, z, M('#fff2d0', { emissive: dark ? '#ffcf80' : '#000', emissiveIntensity: dark ? 0.9 : 0, transparent: true, opacity: 0.85 }), { cast: false });
  if (dark) b.lamp(x, y - 0.1, z, '#ffcf8a', power, 8, shadow);
}
export function londonSky(b, night) {
  // Londra: gündüz bile kapalı, gri gökyüzü; güneş zayıf
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#07080d' : '#5c6168'); o.material.uniforms.bot.value.set(night ? '#1a1c26' : '#9a9da2'); }
    if (o.isDirectionalLight) o.intensity *= night ? 0.6 : 0.45;
    if (o.isHemisphereLight) o.intensity *= 0.8;
  });
}
const talkItem = (b, k, g, P, reach = 2.4) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, npc: g, reach });

/* ======================================================================
   LONDRA SOKAĞI (harita yerine)
   ====================================================================== */
export function buildLondon(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 0, sunZ: 25, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 19 || o.hour < 7;
  londonSky(b, night);
  scene.fog = new THREE.Fog(night ? '#101218' : '#7c8086', 8, night ? 40 : 60);
  // yol (arnavut kaldırımı), kaldırımlar
  b.plane(90, 40, 0, -0.02, 0, M('#ffffff', { map: (() => { const t = cobbles(1); t.repeat.set(40, 18); return t; })(), roughness: 0.55, metalness: 0.1 }), { rx: -Math.PI / 2 });
  const pave = M('#ffffff', { map: T.tiles('#6e6a66', '#64605c', [40, 2]), roughness: 0.8 });
  b.box(80, 0.14, 2.6, 0, 0.05, -4.7, pave, { cast: false }); b.box(80, 0.14, 2.6, 0, 0.05, 4.7, pave, { cast: false });
  b.solid(-40, 40, -7, -6.2); b.solid(-40, 40, 6.2, 7); b.solid(-41, -40, -7, 7); b.solid(40, 41, -7, 7);

  const doors = {};
  // kuzey sıra (ön yüz +z'ye bakar, z=-6), aralarında boşluk kalmayan sıra evler
  const north = [], south = [];
  const N = (x, w, h, o2) => { north.push([x, w]); return terrace(b, x, -6, w, h, 1, o2); };
  const S = (x, w, h, o2) => { south.push([x, w]); return terrace(b, x, 6, w, h, -1, o2); };
  doors.house = N(-20, 8, 6.2, { lit: false, number: '39', skipWin: [-21.2], brick: '#4e2e24', door: '#2a1a14' });
  doors.office = N(1, 10, 8.4, { lit: night, skipWin: [2.2], sign: 'ALBION HOUSE', signW: 3.4, brick: '#6a4434', door: '#1a2420' });
  doors.pharmacy = N(13, 8, 6.2, { lit: night, skipWin: [11.8], sign: 'PIKE · CHEMIST', signBg: '#1a2a1e', signFg: '#e8d890', door: '#1a2a1e' });
  // eczane vitrini: renkli şişeler
  [['#3a7a5a', -3.13], ['#8a2a3a', -2.67], ['#2a4a8a', 2.2]].forEach(([c, dx]) => b.box(0.35, 0.6, 0.3, 13 + dx, 1.3, -5.9, M(c, { emissive: c, emissiveIntensity: night ? 0.8 : 0.2, transparent: true, opacity: 0.85 }), { cast: false }));
  // güney sıra (ön yüz -z'ye bakar, z=6)
  doors.guild = S(-8, 10, 6.2, { lit: true, skipWin: [-6.8], sign: "MUSIC HALL LADIES' GUILD", signW: 4.2, signBg: '#3a1a2a', signFg: '#f0d8b0', brick: '#5a3a30' });
  doors.yard = S(19, 14, 8.4, { lit: true, sign: 'METROPOLITAN POLICE', signW: 4.2, signBg: '#1a2238', signFg: '#e8e8f0', brick: '#4a4440', doorOff: -3, skipWin: [14.6, 18.2, 19.9, 21.6, 23.3, 25.0] });   // adli tıp kapısının iki yanında pencere yok
  // boşlukları sıradan evlerle doldur
  const bricks = ['#5a3428', '#62382a', '#4a3026', '#6a3e30', '#553a32'];
  const fill = (row, put) => {
    row.sort((p, q) => p[0] - q[0]);
    let cur = -46; const occ = row.map(([x, w]) => [x - w / 2, x + w / 2]).concat([[46, 46]]);
    for (const [a0, a1] of occ) { while (a0 - cur > 0.5) { const w = Math.min(9, a0 - cur); put(cur + w / 2, w, rnd(5.6, 7.4), { lit: night, brick: bricks[Math.floor(rnd(0, bricks.length))], rail: w > 4 }); cur += w; } cur = Math.max(cur, a1); }
  };
  fill(north.slice(), (x, w, h, o2) => terrace(b, x, -6, w, h, 1, o2));
  fill(south.slice(), (x, w, h, o2) => terrace(b, x, 6, w, h, -1, o2));
  // sokağın iki ucunu kapatan binalar (sis içinde)
  b.box(2, 9, 14, -45, 4.5, 0, M('#ffffff', { map: T.brick('#3a2a24', [6, 4]) }), { solid: true });
  b.box(2, 9, 14, 45, 4.5, 0, M('#ffffff', { map: T.brick('#3a2a24', [6, 4]) }), { solid: true });
  // su birikintileri (ıslak ışık yansıması)
  const wet = M('#3a3c44', { roughness: 0.08, metalness: 0.25 });
  for (let i = 0; i < 14; i++) { const pd = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), wet); pd.rotation.x = -Math.PI / 2; pd.position.set(rnd(-36, 36), 0.004, rnd(-3, 3)); pd.scale.set(rnd(1.2, 2.2 * 2), rnd(0.8, 1.2 * 2), 1); pd.receiveShadow = true; b.add(pd); }
  // fıçılar, sandıklar, afişler
  const barrel = M('#ffffff', { map: T.wood('#4a3020') });
  [[-14.6, -5.4], [7.6, -5.5], [-2.8, 5.4], [27, 5.5]].forEach(([x, z]) => { b.cyl(0.32, 0.28, 0.9, x, 0.45, z, barrel, { solid: true }); });
  [[-27, -5.4], [31, 5.4]].forEach(([x, z]) => b.box(0.7, 0.6, 0.6, x, 0.3, z, barrel, { solid: true }));
  const wanted = T.picture('lwanted', 128, 176, (g, w, h) => { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1a'; g.font = 'bold 15px Georgia'; g.textAlign = 'center'; g.fillText('MISSING', w / 2, 22); g.fillStyle = '#4a3a30'; g.beginPath(); g.ellipse(w / 2, 78, 26, 32, 0, 0, 7); g.fill(); g.fillStyle = '#2a2020'; for (let i = 0; i < 5; i++) g.fillRect(14, 124 + i * 9, 100, 2); });
  [[-6.5, -5.96, 0], [9.5, 5.96, Math.PI], [-28.5, 5.96, Math.PI]].forEach(([x, z, r]) => b.plane(0.45, 0.62, x, 1.7, z, M('#ffffff', { map: wanted }), { ry: r }));
  // mavi polis lambası
  // mavi polis lambaları: yazıyı kesmesin diye levhanın iki yanında, duvardan çıkan demir kolda
  [13.55, 18.45].forEach(lx => {   // üst pencere pervazının altında, alt pencerenin üstünde
    b.box(0.05, 0.05, 0.45, lx, 2.86, 5.75, M('#1a1a1a'), { cast: false });
    b.box(0.26, 0.36, 0.26, lx, 2.64, 5.5, M('#4a7aff', { emissive: '#3060ff', emissiveIntensity: night ? 2 : 0.6, transparent: true, opacity: 0.9 }), { cast: false });
  });
  if (night) b.lamp(16, 2.7, 5.2, '#6090ff', 3, 5);
  // adli tıp kapısı
  b.box(1.0, 2.2, 0.08, 22.5, 1.1, 5.96, M('#ffffff', { map: T.wood('#2a2a2a') }));
  b.box(1.4, 0.35, 0.05, 22.5, 2.45, 5.93, sign('ADLİ TIP', 1.4, 0.35, '#2a2a2a', '#d8e8e0'));
  doors.lab = { doorX: 22.5, doorZ: 5.6, dir: -1 };
  // fayton (eve dönüş)
  const cab = new THREE.Group(); cab.position.set(-35, 0, 1.5);
  const black = M('#141414', { roughness: 0.4 }), wood = M('#ffffff', { map: T.wood('#2a1a12') });
  b.box(1.6, 1.4, 1.3, 0, 1.4, 0, black, { parent: cab }); b.box(1.7, 0.1, 1.4, 0, 2.15, 0, black, { parent: cab });
  b.box(0.6, 0.5, 0.05, 0.3, 1.6, 0.66, M('#2a2a30', { roughness: 0.1, metalness: 0.4 }), { parent: cab });
  [[-0.6, 0.72], [-0.6, -0.72]].forEach(([x, z]) => { const wh = b.cyl(0.62, 0.62, 0.06, x, 0.62, z, wood, { parent: cab }); wh.rotation.x = Math.PI / 2; });
  b.box(2.2, 0.05, 0.05, 1.9, 0.9, 0.45, wood, { parent: cab }); b.box(2.2, 0.05, 0.05, 1.9, 0.9, -0.45, wood, { parent: cab });
  // at
  const horse = M('#3a2a1e', { roughness: 0.8 });
  b.box(1.5, 0.6, 0.5, 3.2, 1.25, 0, horse, { parent: cab });
  [[2.7, 0.15], [2.7, -0.15], [3.7, 0.15], [3.7, -0.15]].forEach(([x, z]) => b.box(0.12, 0.95, 0.12, x, 0.48, z, horse, { parent: cab }));
  const neck = b.box(0.3, 0.8, 0.3, 4.0, 1.7, 0, horse, { parent: cab }); neck.rotation.z = -0.5;
  b.box(0.55, 0.25, 0.25, 4.35, 2.0, 0, horse, { parent: cab });
  b.add(cab); b.solid(-36, -30.5, 0.5, 2.5);
  let ht = 0; b.anim.push(dt => { ht += dt; neck.rotation.z = -0.5 + Math.sin(ht * 0.9) * 0.05; });
  // lambalar
  [[-34, 3.6], [-26, -3.6], [-12, 3.6], [-2, -3.6], [9, 3.6], [20, -3.6], [30, 3.6]].forEach(([x, z], i) => gasLamp(b, x, z, night, !o.mobile || i % 2 === 0));
  // sis tabakası: yerde süzülen yarı saydam düzlemler
  const fogM = new THREE.MeshBasicMaterial({ color: night ? '#5a6070' : '#c8ccd0', transparent: true, opacity: 0.05, depthWrite: false });
  const mists = [];
  if (night) for (let i = 0; i < 10; i++) { const m = b.plane(rnd(10, 18), rnd(4, 6), rnd(-34, 34), 0.35 + i * 0.05, rnd(-3, 3), fogM, { rx: -Math.PI / 2, recv: false }); mists.push(m); }
  b.anim.push(dt => mists.forEach((m, i) => { m.position.x += dt * (0.25 + i * 0.03); if (m.position.x > 38) m.position.x = -38; }));

  const L = (id, label, d, extra) => b.item(Object.assign({ id, kind: 'place', label, pos: new THREE.Vector3(d.doorX, 1.2, d.doorZ - d.dir * 0.3), r: 0.7, reach: 2.6 }, extra));
  L('house', '39 numaraya gir (Collins\'lerin evi)', doors.house);
  L('office', 'Albion Binası\'na gir (Collins\'in ofisi)', doors.office);
  L('pharmacy', 'Eczaneye gir', doors.pharmacy);
  L('guild', 'Müzikhol Kadınlar Derneği\'ne gir', doors.guild);
  L('yard', 'Scotland Yard\'a gir', doors.yard);
  L('lab', 'Adli tıp odasına gir', doors.lab);
  b.item({ id: 'acc', kind: 'acc', label: 'Müfettiş Dale\'e raporu sun', pos: new THREE.Vector3(14.6, 1.35, 5.85), r: 0.3, reach: 2.6, sign: { x: 14.6, y: 1.95, z: 5.92, ry: Math.PI, mount: 1, w: 1.4, h: 0.6, click: 1 } });
  b.item({ id: 'home', kind: 'goHome', label: 'Faytona bin, eve dön', pos: new THREE.Vector3(-35, 1.3, 1.5), r: 1.2, reach: 3 });

  scene.add(b.g);
  const at = d => ({ x: d.doorX, z: d.doorZ + d.dir * 1.6, yaw: d.dir > 0 ? Math.PI : 0 });
  return Object.assign(b, {
    api: {}, dark: night,
    spawn: { x: -31, z: 0.5, yaw: -Math.PI / 2 },
    spawnAt: Object.fromEntries(Object.entries(doors).map(([k, d]) => [k, at(d)])),
    exit: () => false
  });
}

/* ======================================================================
   COLLINS'LERİN EVİ: salon x0..5, yatak odası x5..9 (z0..6), bodrum ayrı (x20..25)
   ====================================================================== */
export function buildCollinsHouse(scene, o) {
  const b = new Builder();
  environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false });
  londonSky(b, o.hour < 7 || o.hour >= 19);
  const dark = true;
  fogInside(scene, true);
  const H = 2.9;
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6, h: H, door: 2.5, wall: M('#ffffff', { map: T.wallpaper('#3a2a30', '#442f36', [3, 1]) }),
    holesN: [{ a: 0.6, b: 1.5, y0: 0, y1: 2.1 }], winS: [{ a: 6.4, b: 7.8, y0: 1.0, y1: 2.3 }] });
  b.window('x', 6, 6.4, 7.8, 1.0, 2.3, M('#2a1a12'));
  // ara duvar (kapı boşluğu z 3.8..4.9)
  const wp2 = M('#ffffff', { map: T.wallpaper('#3a3040', '#433848', [2, 1]) });
  b.wall('z', 5, 0, 6, H, 0.16, wp2, [{ a: 3.8, b: 4.9, y0: 0, y1: 2.2 }], { uv: 1.4 });
  // halı
  b.plane(3, 2.2, 2.6, 0.005, 3, M('#ffffff', { map: T.fabric('#4a2228') }), { rx: -Math.PI / 2 });
  // salon: koltuk, şömine, yazı masası, piyano
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  b.box(1.6, 0.45, 0.7, 2.6, 0.32, 4.6, M('#ffffff', { map: T.fabric('#5a2a32') }), { solid: true }); b.box(1.6, 0.6, 0.15, 2.6, 0.75, 4.95, M('#ffffff', { map: T.fabric('#5a2a32') }));
  b.box(1.4, 1.2, 0.4, 3.5, 0.6, 0.2, M('#ffffff', { map: T.brick('#3a2a22', [1, 1]) }), { solid: true });
  b.box(0.7, 0.55, 0.1, 3.5, 0.42, 0.42, M('#060606'));
  b.box(1.6, 0.08, 0.5, 3.5, 1.22, 0.25, dw);
  const ember = b.box(0.5, 0.12, 0.2, 3.5, 0.25, 0.35, M('#ff6a20', { emissive: '#ff5010', emissiveIntensity: 1.6 }), { cast: false });
  const fire = b.lamp(3.5, 0.5, 0.8, '#ff8a3a', 2.5, 5);
  let ft = 0; b.anim.push(dt => { ft += dt; fire.intensity = 2.2 + Math.sin(ft * 9) * 0.4 + Math.sin(ft * 23) * 0.2; ember.material.emissiveIntensity = 1.3 + Math.sin(ft * 7) * 0.3; });
  // saat (şöminenin üstünde)
  b.box(0.3, 0.38, 0.14, 3.5, 1.45, 0.25, dw);
  // yazı masası
  b.box(1.3, 0.06, 0.7, 0.75, 0.78, 3.0, dw, { solid: true }); b.box(1.2, 0.74, 0.6, 0.75, 0.37, 3.0, dw);
  const letter = b.plane(0.22, 0.3, 0.8, 0.815, 3.0, paper('letterC', 8, 'Dear friends'), { rx: -Math.PI / 2 }); letter.rotation.z = 0.3;
  b.cyl(0.03, 0.03, 0.08, 0.5, 0.84, 2.85, M('#111'));
  // bodrum kapısı (kuzey duvar x 0.6..1.5)
  const cdoor = b.box(0.88, 2.08, 0.06, 1.05, 1.04, 0.05, M('#ffffff', { map: T.wood('#2a1e16') }));
  // yatak odası
  b.box(1.5, 0.45, 2.0, 7.6, 0.3, 1.2, dw, { solid: true });
  b.box(1.4, 0.18, 1.9, 7.6, 0.6, 1.2, M('#d8d0c4'));
  b.box(1.5, 1.0, 0.08, 7.6, 0.8, 0.2, dw);
  b.box(0.5, 0.12, 0.35, 7.3, 0.74, 0.45, M('#efe9e0')); b.box(0.5, 0.12, 0.35, 7.9, 0.74, 0.45, M('#efe9e0'));
  // gardırop
  const ward = b.box(1.4, 2.2, 0.6, 8.6, 1.1, 4.4, dw, { solid: true, ry: Math.PI / 2 });
  b.box(0.02, 2.0, 0.6, 8.29, 1.1, 4.4, M('#1a0e08'), { cast: false });
  // kürk kolu kapaktan sarkıyor
  b.box(0.08, 0.5, 0.12, 8.27, 1.0, 4.7, M('#ffffff', { map: T.fabric('#6a5040') }), { cast: false });
  // tuvalet masası + ayna + mücevher kutusu
  b.box(1.0, 0.75, 0.45, 6.2, 0.38, 0.35, dw, { solid: true });
  b.box(0.7, 0.8, 0.04, 6.2, 1.2, 0.16, M('#a8b4bc', { roughness: 0.05, metalness: 0.9 }));
  const jbox = b.box(0.25, 0.1, 0.18, 6.35, 0.8, 0.4, M('#5a1a2a', { roughness: 0.6 }));
  // komodin
  const night = b.box(0.45, 0.55, 0.4, 6.55, 0.28, 0.5, dw);
  b.box(0.4, 0.03, 0.02, 6.55, 0.42, 0.71, M('#b89040', { metalness: 0.7 }));
  lampHang(b, 2.6, H - 0.6, 3, true, false, 3); lampHang(b, 7, H - 0.6, 2.5, true, false, 2.5);

  // ---------- bodrum (x 20..25, z 0..4.4) ----------
  const cel = { x0: 20, x1: 25, z0: 0, z1: 4.4 };
  const brickF = M('#ffffff', { map: T.brick('#4a3a30', [3, 3]), roughness: 0.95 });
  room(b, { x0: cel.x0, x1: cel.x1, z0: cel.z0, z1: cel.z1, h: 2.2, floor: brickF, ceil: M('#ffffff', { map: T.wood('#2a2018', [3, 2]) }), wall: M('#ffffff', { map: T.brick('#3a3028', [2, 1]) }) });
  // merdiven (geri dönüş)
  const steps = []; for (let i = 0; i < 6; i++) steps.push(b.box(1.0, 0.18, 0.3, 20.7, 0.09 + i * 0.36, 2.65 + i * 0.28, dw, { cast: false }));   // duvara doğru yükselir
  b.solid(20.1, 21.3, 2.4, 4.4);
  // kömür yığını
  const coalM = M('#0c0c0e', { roughness: 0.7, metalness: 0.2 });
  for (let i = 0; i < 26; i++) b.sphere(rnd(0.08, 0.18), 24.3 + rnd(-0.5, 0.4), rnd(0.02, 0.4), 0.7 + rnd(-0.5, 0.6), coalM, { seg: 6 });
  b.solid(23.7, 25, 0, 1.5);
  // kireç çuvalları
  b.box(0.5, 0.35, 0.35, 24.5, 0.18, 3.6, M('#d8d4c8'), { solid: true }); b.box(0.5, 0.3, 0.35, 24.4, 0.5, 3.6, M('#cfcabe'));
  // kürek
  const shovel = new THREE.Group(); shovel.position.set(24.75, 0, 2.6); shovel.rotation.z = 0.25;
  b.cyl(0.02, 0.02, 1.1, 0, 0.75, 0, M('#ffffff', { map: T.wood('#5a4028') }), { parent: shovel });
  b.box(0.25, 0.3, 0.03, 0, 0.15, 0, M('#4a4a4e', { metalness: 0.7 }), { parent: shovel, ry: Math.PI / 2 });
  b.box(0.5, 1.4, 0.5, 0, 0.7, 0, new THREE.MeshBasicMaterial({ visible: false }), { parent: shovel, cast: false, recv: false });
  b.add(shovel);
  b.lamp(24.2, 1.2, 2.6, '#ffcf8a', 1.2, 3);
  // gevşek tuğlalar ve (bulunduktan sonra) çukur
  const loose = new THREE.Group(); loose.position.set(22.6, 0, 1.6);
  for (let i = 0; i < 6; i++) b.box(0.22, 0.04, 0.11, (i % 3) * 0.24 - 0.24, 0.02, Math.floor(i / 3) * 0.13, M('#5a463a'), { parent: loose, cast: false });
  b.box(0.9, 0.25, 0.5, 0, 0.12, 0.06, new THREE.MeshBasicMaterial({ visible: false }), { parent: loose, cast: false, recv: false });
  b.add(loose);
  const pit = new THREE.Group(); pit.position.set(22.6, 0, 1.6); pit.visible = false;
  const remains = new THREE.Group(); pit.add(remains);   // çukurun tamamı tek etkileşim: kumaş, bigudi ve saç birlikte alınır
  b.box(1.4, 0.02, 1.0, 0, 0.012, 0, M('#1a1410'), { parent: remains, cast: false });
  b.box(1.1, 0.03, 0.7, 0, 0.02, 0, M('#c8c4b8', { roughness: 1 }), { parent: remains, cast: false });
  b.box(0.5, 0.04, 0.3, 0.2, 0.04, 0.05, M('#5a5040'), { parent: remains, cast: false });
  for (let i = 0; i < 8; i++) b.box(0.22, 0.06, 0.11, rnd(-1, 1), 0.03, rnd(0.6, 0.9) * (i % 2 ? 1 : -1), M('#5a463a'), { parent: pit, cast: false });
  b.box(0.35, 0.03, 0.25, -0.25, 0.05, -0.1, M('#ffffff', { map: T.fabric('#8a8aa0') }), { parent: remains, cast: false });
  const curler = new THREE.Group(); curler.position.set(0.35, 0.05, 0.2); remains.add(curler);
  b.cyl(0.02, 0.02, 0.1, 0, 0, 0, M('#a0a0a8', { metalness: 0.8, emissive: '#3a3a40', emissiveIntensity: 0.6 }), { parent: curler, rz: Math.PI / 2 });
  b.sphere(0.06, 0.35, 0.05, 0.2, M('#d8b860'), { parent: remains, sx: 1.5, sy: 0.5 });
  b.add(pit);
  // titreyen yağ lambası
  const cl = b.lamp(22.5, 1.9, 2.2, '#ffb060', 1.6, 6);
  let ct = 0; b.anim.push(dt => { ct += dt; cl.intensity = 1.3 + Math.sin(ct * 11) * 0.15 + Math.sin(ct * 3.1) * 0.1; });
  b.sphere(0.04, 22.5, 1.95, 2.2, M('#ffd890', { emissive: '#ffb050', emissiveIntensity: 1.5 }), { cast: false });

  // etkileşimler
  b.item({ id: 'c0', kind: 'hs', label: 'Kora\'nın gardırobu', mesh: ward, reach: 2.2 });
  b.item({ id: 'c1', kind: 'hs', label: 'Tuvalet masası', mesh: jbox, reach: 2.0 });
  b.item({ id: 'c2', kind: 'hs', label: 'Komodin çekmecesi', mesh: night, reach: 1.8, hidden: true });
  b.item({ id: 'c3', kind: 'hs', label: 'Yazı masası', mesh: letter, reach: 2.0 });
  b.item({ id: 'c4', kind: 'hs', label: 'Kömür küreği', mesh: shovel, reach: 2.0 });
  b.item({ id: 'c5', kind: 'hs', label: 'Kömürlüğün tuğla zemini', mesh: loose, reach: 2.0, hidden: true });
  b.item({ id: 'c6', kind: 'hs', label: 'Kirecin içindeki kalıntılar', mesh: remains, reach: 2.2 });
  b.item({ id: 'down', kind: 'tp', label: 'Bodruma in', mesh: cdoor, reach: 2.0, to: { x: 20.7, z: 2.0, yaw: -Math.PI / 2 - 0.4 } });
  stairItem(b, steps, { id: 'up', label: 'Merdivenden yukarı çık', to: { x: 1.05, z: 1.0, yaw: Math.PI } }, [20.7, 0.09, 2.65], [20.7, 1.89, 4.05]);

  scene.add(b.g);
  return Object.assign(b, {
    api: {}, dark, spawn: { x: 2.5, z: 5.2, yaw: 0 }, exit: p => p.z > 6.25 && p.x < 10,
    update(st) { const found = st.S.cs.clues.includes('kalinti'); pit.visible = found; loose.visible = !found; }
  });
}

/* ======================================================================
   ALBION BİNASI: Collins'in ofisi (x0..8, z0..6)
   ====================================================================== */
export function buildOffice(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false, fill: [[4, 2, 3]] });
  londonSky(b, o.hour < 7 || o.hour >= 19);
  const dark = sky.night || o.hour >= 18 || o.hour < 8;
  fogInside(scene, dark);
  const H = 3.0;
  room(b, { x0: 0, x1: 8, z0: 0, z1: 6, h: H, door: 4, wall: M('#ffffff', { map: T.wallpaper('#3a4038', '#40483e', [3, 1]) }), holesW: [{ a: 2, b: 3.6, y0: 1, y1: 2.4 }] });
  b.window('z', 0, 2, 3.6, 1, 2.4, M('#2a1a12'));
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // Collins'in masası
  b.box(1.8, 0.07, 0.9, 4, 0.78, 1.4, dw, { solid: true }); b.box(1.7, 0.74, 0.8, 4, 0.37, 1.4, dw);
  const drawer = b.box(0.5, 0.15, 0.04, 4.55, 0.62, 1.82, M('#ffffff', { map: T.wood('#4a3020') }));
  b.box(0.5, 0.05, 0.5, 4, 0.48, 0.5, dw); b.box(0.5, 0.7, 0.06, 4, 0.82, 0.26, dw);
  b.plane(0.2, 0.28, 3.6, 0.82, 1.4, paper('rx', 10, 'Rx'), { rx: -Math.PI / 2 });
  // ilaç rafları
  for (let s = 0; s < 4; s++) {
    b.box(2.2, 0.05, 0.35, 1.4, 0.6 + s * 0.5, 0.22, dw, { cast: false });
    for (let i = 0; i < 9; i++) b.cyl(0.04, 0.04, 0.16, 0.45 + i * 0.22, 0.72 + s * 0.5, 0.22, M(['#5a2a1a', '#2a4a2a', '#e8e0d0'][(i + s) % 3], { roughness: 0.3 }), { cast: false });
  }
  b.solid(0.2, 2.6, 0, 0.45);
  b.box(1.6, 0.4, 0.04, 1.4, 2.6, 0.12, sign("MUNYON'S REMEDIES", 1.6, 0.4, '#2a1a10', '#e8c890'));
  // takvim
  const cal = b.plane(0.4, 0.55, 6.2, 1.7, 0.11, M('#ffffff', { map: T.picture('cal1910', 128, 176, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a1a1a'; g.font = 'bold 20px serif'; g.fillText('1910', 38, 24); g.fillStyle = '#2a2018'; g.font = '11px serif'; g.fillText('JANUARY', 36, 42); for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillText(String(r * 7 + c + 1).padStart(2, ' '), 8 + c * 17, 62 + r * 20); g.strokeStyle = '#2a2a2a'; g.beginPath(); g.moveTo(40, 136); g.lineTo(52, 146); g.moveTo(52, 136); g.lineTo(40, 146); g.stroke(); }) }));
  // Edith'in daktilo masası
  b.box(1.2, 0.06, 0.7, 6.6, 0.74, 3.4, dw, { solid: true }); b.box(1.1, 0.7, 0.6, 6.6, 0.35, 3.4, dw);
  b.box(0.42, 0.18, 0.32, 6.6, 0.86, 3.3, M('#141414', { metalness: 0.5, roughness: 0.4 }));
  b.plane(0.2, 0.25, 6.6, 1.04, 3.18, paper('tw', 5), { rx: -0.3 });
  b.box(0.45, 0.05, 0.45, 6.0, 0.46, 3.4, dw);
  // ceket askısı, şapka
  b.cyl(0.03, 0.04, 1.8, 7.5, 0.9, 5.4, dw, { solid: true }); b.cyl(0.14, 0.15, 0.1, 7.5, 1.85, 5.4, M('#1a1a1a'));
  lampHang(b, 4, H - 0.6, 2.5, dark, false); lampHang(b, 6.6, H - 0.6, 3.6, dark, false);
  b.lamp(4, 1.2, 1.2, '#ffd890', dark ? 2 : 0.6, 3.5);
  const npcs = {};
  npcs.harvey = npc(b, 4, 0.55, 0, o.P.harvey, { sit: true });
  npcs.edith = npc(b, 5.95, 3.4, Math.PI / 2, o.P.edith, { sit: true });
  b.solid(3.7, 4.3, 0.3, 0.8); b.solid(5.7, 6.2, 3.1, 3.7);
  b.item({ id: 'o1', kind: 'hs', label: 'Duvardaki takvim', mesh: cal, reach: 2.0 });
  b.item({ id: 'o2', kind: 'hs', label: 'Collins\'in çekmecesi', mesh: drawer, reach: 1.8, hidden: true });
  talkItem(b, 'harvey', npcs.harvey, o.P); talkItem(b, 'edith', npcs.edith, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4, z: 5.2, yaw: 0 }, exit: p => p.z > 6.25 });
}

/* ======================================================================
   MÜZİKHOL KADINLAR DERNEĞİ (x0..9, z0..7)
   ====================================================================== */
export function buildGuild(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false, fill: [[4.5, 2, 3.5]] });
  londonSky(b, o.hour < 7 || o.hour >= 19);
  const dark = sky.night || o.hour >= 18 || o.hour < 8;
  fogInside(scene, dark);
  const H = 3.2;
  room(b, { x0: 0, x1: 9, z0: 0, z1: 7, h: H, door: 4.5, wall: M('#ffffff', { map: T.wallpaper('#4a2a32', '#55303a', [3, 1]) }), floor: M('#ffffff', { map: T.wood('#5a3a22', [4, 3]) }) });
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // piyano
  b.box(1.6, 1.3, 0.6, 1.4, 0.65, 0.45, M('#0e0a08', { roughness: 0.3 }), { solid: true });
  b.box(1.4, 0.05, 0.25, 1.4, 0.8, 0.85, M('#f0ece0'));
  // sahne afişi (kuzey duvar)
  const poster = b.plane(1.1, 1.6, 5.5, 1.75, 0.11, M('#ffffff', { map: T.picture('belle', 220, 320, (g, w, h) => {
    g.fillStyle = '#e8d4a8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#6a1a22'; g.font = 'bold 30px Georgia'; g.textAlign = 'center'; g.fillText('BELLE', w / 2, 40); g.fillText('AURORA', w / 2, 74);
    g.fillStyle = '#d8b090'; g.beginPath(); g.ellipse(w / 2, 150, 34, 42, 0, 0, 7); g.fill();
    g.fillStyle = '#5a3a20'; g.beginPath(); g.ellipse(w / 2, 120, 60, 20, 0, 0, 7); g.fill();
    g.fillStyle = '#7a2a3a'; g.fillRect(w / 2 - 60, 194, 120, 110);
    g.fillStyle = '#ffd860'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 6 : 13; g.lineTo(w / 2 + Math.cos(a) * r, 222 + Math.sin(a) * r); } g.fill();
    g.fillStyle = '#2a1a10'; g.font = 'italic 14px Georgia'; g.fillText("London's American Songbird", w / 2, 312);
  }) }));
  // pano (batı duvarı)
  const board = b.box(0.05, 0.9, 1.3, 0.13, 1.6, 3.2, M('#7a5a3a'));
  [[1.4, 2.7], [1.8, 3.4], [1.45, 3.65]].forEach(([y, z], i) => b.plane(0.22, 0.3, 0.17, y, z, paper('gb' + i, 7), { ry: Math.PI / 2 }));
  // masa ve sandalyeler, çay takımı
  b.cyl(0.6, 0.6, 0.05, 5.5, 0.74, 4, dw, { solid: true }); b.cyl(0.06, 0.1, 0.74, 5.5, 0.37, 4, dw);
  b.cyl(0.08, 0.06, 0.15, 5.3, 0.84, 3.9, M('#f4f0e8')); b.cyl(0.05, 0.04, 0.06, 5.7, 0.8, 4.1, M('#f4f0e8'));
  b.box(0.45, 0.05, 0.45, 6.4, 0.46, 4.2, dw);
  // kostüm askısı
  b.box(1.6, 0.04, 0.04, 8.2, 1.7, 2.5, M('#222'), { ry: Math.PI / 2 }); b.solid(7.9, 8.5, 1.6, 3.4);
  ['#8a2a5a', '#2a5a7a', '#c8a040', '#5a2a2a'].forEach((c, i) => b.box(0.08, 1.1, 0.4, 8.2, 1.1, 1.9 + i * 0.4, M('#ffffff', { map: T.fabric(c) }), { cast: false }));
  // sahne ışıkları
  lampHang(b, 4.5, H - 0.6, 3.5, dark, false);
  b.lamp(5.5, 2.5, 1.2, '#ffd8a0', dark ? 3 : 1, 4);
  const npcs = {};
  npcs.lillian = npc(b, 6.4, 4.2, -Math.PI / 2 - 0.4, o.P.lillian, { sit: true });
  b.solid(6.1, 6.7, 3.9, 4.5);
  b.item({ id: 'g1', kind: 'hs', label: 'Pano: gelen mektuplar', mesh: board, reach: 2.0 });
  b.item({ id: 'g2', kind: 'hs', label: 'Duvardaki afiş', mesh: poster, reach: 2.4 });
  talkItem(b, 'lillian', npcs.lillian, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4.5, z: 6.2, yaw: 0 }, exit: p => p.z > 7.25 });
}

/* ======================================================================
   PIKE ECZANESİ (x0..7, z0..5)
   ====================================================================== */
export function buildPharmacy(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 3.5, cz: 2.5, shadows: false, fill: [[3.5, 2, 3]] });
  londonSky(b, o.hour < 7 || o.hour >= 19);
  const dark = sky.night || o.hour >= 18 || o.hour < 8;
  fogInside(scene, dark);
  const H = 3.0;
  room(b, { x0: 0, x1: 7, z0: 0, z1: 5, h: H, door: 3.5, wall: M('#ffffff', { map: T.plaster('#c8c0a8', [2, 1]) }), floor: M('#ffffff', { map: T.tiles('#d8d0c0', '#2a2a2a', [6, 4]) }) });
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // kavanoz rafları
  for (let s = 0; s < 5; s++) {
    b.box(6.4, 0.05, 0.4, 3.5, 0.5 + s * 0.48, 0.25, dw, { cast: false });
    for (let i = 0; i < 18; i++) b.cyl(0.07, 0.07, 0.24 - (i % 3) * 0.04, 0.5 + i * 0.35, 0.65 + s * 0.48, 0.25, M(['#e8e0d0', '#3a6a4a', '#7a2a2a', '#2a3a7a', '#c8a040'][(i * 7 + s) % 5], { roughness: 0.15, transparent: true, opacity: 0.85 }), { cast: false });
  }
  b.solid(0, 7, 0, 0.5);
  // tezgâh
  b.box(4.5, 1.0, 0.7, 3.5, 0.5, 2.0, dw, { solid: true });
  b.box(4.6, 0.06, 0.8, 3.5, 1.03, 2.0, M('#2a1a10', { roughness: 0.3 }));
  // terazi
  b.cyl(0.02, 0.02, 0.4, 2.2, 1.26, 2.0, M('#b89040', { metalness: 0.8 }));
  b.box(0.5, 0.02, 0.02, 2.2, 1.46, 2.0, M('#b89040', { metalness: 0.8 }));
  b.cyl(0.08, 0.06, 0.02, 1.97, 1.3, 2.0, M('#b89040', { metalness: 0.8 })); b.cyl(0.08, 0.06, 0.02, 2.43, 1.3, 2.0, M('#b89040', { metalness: 0.8 }));
  // zehir defteri
  const book = b.box(0.42, 0.05, 0.3, 4.4, 1.08, 2.15, M('#ffffff', { map: T.picture('poisonbook', 128, 96, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a1a1a'; g.font = 'bold 10px serif'; g.fillText('POISONS', 6, 12); g.fillStyle = '#3a3028'; for (let i = 0; i < 7; i++) g.fillRect(6, 20 + i * 10, 116, 1); }) }));
  // vitrin şişeleri (kapı yanında)
  [['#3a7a5a', 1.2], ['#8a2a3a', 5.8]].forEach(([c, x]) => { b.box(0.4, 0.9, 0.4, x, 0.45, 4.6, dw, { solid: true }); b.sphere(0.22, x, 1.15, 4.6, M(c, { emissive: c, emissiveIntensity: 0.6, transparent: true, opacity: 0.8 })); });
  lampHang(b, 3.5, H - 0.6, 2.2, dark, false);
  const npcs = {};
  npcs.pike = npc(b, 3.2, 1.25, 0, o.P.pike);
  b.solid(2.95, 3.45, 1.0, 1.5);
  b.item({ id: 'f1', kind: 'hs', label: 'Zehir satış defteri', mesh: book, reach: 2.0 });
  talkItem(b, 'pike', npcs.pike, o.P, 2.8);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3.5, z: 4.2, yaw: 0 }, exit: p => p.z > 5.25 });
}

/* ======================================================================
   SCOTLAND YARD: Dale'in odası ve adli tıp masası (x0..10, z0..7)
   ====================================================================== */
export function buildYard(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 5, cz: 3.5, shadows: false, fill: [[3, 2, 3], [8, 2, 3]] });
  londonSky(b, o.hour < 7 || o.hour >= 19);
  const dark = sky.night || o.hour >= 18 || o.hour < 8;
  fogInside(scene, dark);
  const H = 3.2;
  room(b, { x0: 0, x1: 10, z0: 0, z1: 7, h: H, door: 3, wall: M('#ffffff', { map: T.plaster('#8a8a7a', [3, 1]) }), holesN: [{ a: 4, b: 6, y0: 1.1, y1: 2.6 }] });
  b.window('x', 0, 4, 6, 1.1, 2.6, M('#1a1a1a'));
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // Dale'in masası
  b.box(2.2, 0.07, 1.0, 3, 0.78, 1.8, dw, { solid: true }); b.box(2.1, 0.74, 0.9, 3, 0.37, 1.8, dw);
  const file = b.box(0.3, 0.03, 0.4, 2.5, 0.83, 2.0, M('#c8b890'));
  const tele = b.plane(0.2, 0.14, 3.2, 0.82, 2.05, M('#ffffff', { map: T.picture('tele', 128, 90, (g, w, h) => { g.fillStyle = '#f0e8c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2018'; g.font = 'bold 9px monospace'; g.fillText('WESTERN UNION', 18, 12); for (let i = 0; i < 4; i++) g.fillRect(8, 26 + i * 12, rnd(80, 110), 6); }) }), { rx: -Math.PI / 2 });
  const chi = b.plane(0.2, 0.28, 3.7, 0.82, 1.95, paper('chicago', 9, 'CHICAGO P.D.'), { rx: -Math.PI / 2 });
  b.cyl(0.05, 0.04, 0.09, 2.2, 0.86, 1.6, M('#f4f0e8'));
  b.box(0.5, 0.05, 0.5, 3, 0.48, 0.9, dw); b.box(0.5, 0.7, 0.06, 3, 0.82, 0.66, dw);
  // dosya dolapları
  [7.4, 8.2, 9.0].forEach(x => b.box(0.75, 1.6, 0.55, x, 0.8, 0.35, M('#3a3a34', { metalness: 0.4, roughness: 0.6 }), { solid: true }));
  // adli tıp masası (doğu tarafı)
  b.box(2.4, 0.06, 1.0, 8.2, 0.9, 4.6, M('#d8d8d0', { roughness: 0.3, metalness: 0.2 }), { solid: true });
  b.box(2.3, 0.88, 0.9, 8.2, 0.44, 4.6, M('#4a4a48'));
  b.cyl(0.05, 0.07, 0.25, 7.6, 1.06, 4.4, M('#1a1a1a', { metalness: 0.6 })); b.cyl(0.025, 0.025, 0.2, 7.6, 1.25, 4.45, M('#1a1a1a', { metalness: 0.6 }), { rx: 0.4 });
  [0, 1, 2].forEach(i => b.cyl(0.04, 0.04, 0.16, 8.3 + i * 0.18, 1.0, 4.4, M('#c8e0d8', { transparent: true, opacity: 0.6, roughness: 0.1 })));
  b.box(0.8, 0.08, 0.5, 8.9, 0.97, 4.8, M('#8a8a8a', { metalness: 0.7, roughness: 0.3 }));
  lampHang(b, 3, H - 0.6, 2, dark, false); lampHang(b, 8.2, H - 0.6, 4.6, true, false);
  const npcs = {};
  npcs.dale = npc(b, 3, 1.0, 0, o.P.dale, { sit: true });
  b.solid(2.7, 3.3, 0.7, 1.3);
  b.item({ id: 'y1', kind: 'hs', label: 'Kayıp kişi dosyası', mesh: file, reach: 2.2 });
  b.item({ id: 'y2', kind: 'hs', label: 'Amerika\'dan gelen telgraf', mesh: tele, reach: 2.2 });
  b.item({ id: 'y3', kind: 'hs', label: 'Chicago polisinin mektubu', mesh: chi, reach: 2.2 });
  talkItem(b, 'dale', npcs.dale, o.P, 2.6);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3, z: 6.2, yaw: 0 }, exit: p => p.z > 7.25 });
}
