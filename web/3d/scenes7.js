// Vaka 6 (İngiltere, 1924): Crumbles, ıssız çakıllı bir kumsal; yalnız bungalovlar, dalgakıranlar, çakıl ocağı
// ve yanında kısa bir sokak: karakol, Mallory'lerin evi, Waterloo emanet bürosu, Emily'nin bürosu,
// Ethel'in pansiyonu, hırdavatçı. Bungalovun içi ve bahçedeki patolog çadırı.
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T, person, rain } from './kit.js';
import { environment } from './scenes.js';
import { sign, paper, room, lampHang } from './scenes3.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const talkItem = (b, k, g, P, reach = 2.4) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, npc: g, reach });

function bleakSky(b, night) {
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#05060a' : '#6a7078'); o.material.uniforms.bot.value.set(night ? '#141820' : '#c4c2b8'); }
    if (o.isDirectionalLight) o.intensity *= night ? 0.5 : 0.55;
  });
}
function shingle(rep) {
  return M('#ffffff', { map: T.picture('shingle' + rep, 256, 256, (g, w, h) => {
    g.fillStyle = '#6a665e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { const c = 80 + Math.random() * 70; g.fillStyle = `rgb(${c},${c - 4},${c - 10})`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, rnd(1.5, 4), rnd(1.2, 3), Math.random() * 3, 0, 7); g.fill(); }
  }), roughness: 1 });
}
function shingleTex(rep) { const m = shingle(rep); m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; m.map.repeat.set(rep, rep); return m; }

/* alçak, beyaz boyalı tahta bungalov (ön yüz +z) */
function bungalowHut(b, x, z, w, d, o = {}) {
  const f = o.face || 1;   // 1: ön yüz güneye (+z), -1: kuzeye, yola dönük
  const wall = M('#ffffff', { map: T.wood(o.color || '#c8c4b4', [w / 2, 1]), roughness: 0.9 });
  b.box(w, 2.6, d, x, 1.3 + 0.3, z, wall, { solid: true });
  b.box(w + 0.2, 0.3, d + 0.2, x, 0.15, z, M('#4a4844'));
  const roof = M('#5a3a2e', { roughness: 0.8 });
  [-1, 1].forEach(sd => { const r = b.box(w + 0.6, 0.12, d / 2 + 0.6, x, 3.4, z + sd * d / 4, roof); r.rotation.x = -sd * 0.42; });
  b.box(0.6, 1.2, 0.6, x + w / 3, 4.0, z, M('#6a4a3a'));
  // veranda
  b.box(w, 0.12, 1.6, x, 0.5, z + f * (d / 2 + 0.8), M('#ffffff', { map: T.wood('#6a5a48') }));
  [-w / 2 + 0.2, w / 2 - 0.2].forEach(px => b.cyl(0.06, 0.06, 2.4, x + px, 1.7, z + f * (d / 2 + 1.5), M('#e8e4d8')));
  b.box(w + 0.3, 0.1, 1.9, x, 2.9, z + f * (d / 2 + 0.8), roof);
  b.box(1.0, 2.1, 0.06, x + (o.doorOff || 0), 1.65, z + f * (d / 2 + 0.03), M('#ffffff', { map: T.wood('#2a3a3a') }));
  for (const wx of [-w / 2 + 1.2, w / 2 - 1.2]) {
    const on = o.lit && Math.random() < 0.7;
    b.box(1.0, 1.1, 0.05, x + wx, 1.9, z + f * (d / 2 + 0.03), M(on ? '#ffc880' : '#1a1e22', on ? { emissive: '#ff9a40', emissiveIntensity: 0.7 } : { roughness: 0.1 }), { cast: false });
    if (o.curtains) b.box(1.0, 1.1, 0.02, x + wx, 1.9, z + f * (d / 2 + 0.06), M('#6a2a2a', { roughness: 1 }), { cast: false });
  }
  if (o.name) b.box(1.6, 0.3, 0.04, x, 2.7, z + f * (d / 2 + 0.05), sign(o.name, 1.6, 0.3, '#e8e4d8', '#2a2a2a'), { ry: f < 0 ? Math.PI : 0 });
  return { doorX: x + (o.doorOff || 0), doorZ: z + f * (d / 2 + 1.0) };
}

/* sokaktaki bina: f = 1 yüzü güneye (+z), -1 kuzeye bakar. Her biri kapı, pencere, çatı ve kendi cephesiyle; kapı yanında mekan levhası */
function streetHouse(b, x, zf, f, o) {
  const w = o.w || 6.2, h = o.h || 5, d = 5, at = (lx, lz) => [x + f * lx, zf + f * lz];
  const box = (bw, bh, bd, lx, y, lz, m, q) => { const [px, pz] = at(lx, lz); return b.box(bw, bh, bd, px, y, pz, m, q); };
  const trim = M(o.trim || '#d8d0bc', { roughness: 0.8 }), roof = M(o.roof || '#33302e', { roughness: 0.8 }), dx = o.doorOff || 0;
  box(w, h, d, 0, h / 2, -d / 2, o.wall, { solid: true });
  box(w + 0.02, 0.4, 0.06, 0, 0.2, 0.02, M(o.base || '#4a4640'), { cast: false });
  if (o.gable) {   // beşik çatı, üçgen alın sokağa bakar
    const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, 1.9); sh.lineTo(-w / 2, 0);
    const g = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }), o.wall2 || o.wall); g.position.set(x, h, f > 0 ? zf - d : zf); b.add(g);
    const len = Math.hypot(w / 2, 1.9) + 0.35, an = Math.atan2(1.9, w / 2);
    [-1, 1].forEach(k => { const p = b.box(len, 0.12, d + 0.6, x + k * w / 4 * 1.03, h + 0.98, zf - f * d / 2, roof); p.rotation.z = -k * an; });
  } else { box(w + 0.3, 0.28, 0.45, 0, h, 0.02, trim); box(w + 0.1, 0.5, d, 0, h + 0.2, -d / 2 - 0.05, roof); }
  box(0.7, 1.6, 0.6, w / 2 - 0.8, h + (o.gable ? 1.3 : 0.9), -d / 2, o.chim || o.wall);
  // kapı, kasa, basamak, tokmak
  const door = box(1.0, 2.2, 0.08, dx, 1.2, 0.03, M('#ffffff', { map: T.wood(o.door) }));
  box(1.24, 0.12, 0.16, dx, 2.36, 0.08, trim); [-0.56, 0.56].forEach(k => box(0.12, 2.3, 0.12, dx + k, 1.2, 0.05, trim));
  box(1.4, 0.14, 0.5, dx, 0.07, 0.25, M('#7a766c')); const [kx, kz] = at(dx + 0.36, 0.1); b.sphere(0.035, kx, 1.15, kz, M('#c8a050', { metalness: 0.8, roughness: 0.3 }));
  // pencereler: [yatay yer, yükseklik, en, boy]
  (o.wins || []).forEach(([wx, y, ww, wh]) => {
    const on = o.lit; box(ww + 0.18, wh + 0.18, 0.05, wx, y, 0.02, trim, { cast: false });
    box(ww, wh, 0.05, wx, y, 0.04, M(on ? '#ffc880' : '#1a2026', on ? { emissive: '#ff9a40', emissiveIntensity: 0.7 } : { roughness: 0.1, metalness: 0.3 }), { cast: false });
    box(0.05, wh, 0.03, wx, y, 0.075, trim, { cast: false }); box(ww, 0.05, 0.03, wx, y, 0.075, trim, { cast: false }); box(ww + 0.3, 0.08, 0.2, wx, y - wh / 2 - 0.1, 0.08, trim, { cast: false });
  });
  if (o.board) box(o.boardW || 3.2, 0.46, 0.08, o.boardX || 0, o.boardY || 2.95, 0.08, sign(o.board, o.boardW || 3.2, 0.46, o.boardBg || '#1a2a22', o.boardFg || '#ece2c8'), { cast: false });
  // mekan levhası (ad ve ipucu sayısı) kapının yanında
  const pl = (lx, y) => { const [px, pz] = at(lx, 0.09); return { x: px, y, z: pz, ry: f > 0 ? 0 : Math.PI, mount: 1, click: 1 }; };
  const [tx, tz] = at(dx, 0.3);
  if (o.id) b.item({ id: o.id, kind: 'place', label: o.label, mesh: door, reach: 2.8, sign: Object.assign(pl(dx + (o.plate || 1.6), 1.72), { w: 1.55, h: 0.64, title: o.title }) });
  return { box, at, pl, doorX: tx, doorZ: tz, stand: { x: tx, z: zf + f * 1.7, yaw: f > 0 ? 0 : Math.PI } };
}

/* ======================================================================
   CRUMBLES (harita yerine)
   ====================================================================== */
export function buildCrumbles(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: -20, sunZ: 30, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 19 || o.hour < 6;
  bleakSky(b, night);
  scene.fog = new THREE.Fog(night ? '#07090c' : '#a8aaa4', 6, night ? 34 : 62);
  // çakıl
  b.plane(160, 120, 0, -0.02, 0, shingleTex(40), { rx: -Math.PI / 2 });
  // toprak yol
  b.plane(90, 3.2, 0, -0.01, -2, M('#ffffff', { map: T.dirt('#6a5e4a', [40, 2]), roughness: 1 }), { rx: -Math.PI / 2 });
  // yoldan bungalova ve çadıra giden patikalar
  b.plane(2.2, 4.2, 12, -0.008, 1.3, M('#ffffff', { map: T.dirt('#6a5e4a', [1, 2]), roughness: 1 }), { rx: -Math.PI / 2 });
  b.plane(1.6, 4.4, 19.5, -0.008, 1.4, M('#ffffff', { map: T.dirt('#6a5e4a', [1, 2]), roughness: 1 }), { rx: -Math.PI / 2 });
  b.plane(1.6, 4.4, 28, -0.008, 1.4, M('#ffffff', { map: T.dirt('#6a5e4a', [1, 2]), roughness: 1 }), { rx: -Math.PI / 2 });
  // deniz (güneyde): dalgalar, köpük
  const seaGeo = new THREE.PlaneGeometry(240, 120, 80, 40); seaGeo.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaGeo, M(night ? '#0a1014' : '#4a5654', { roughness: 0.3, metalness: 0.3, flatShading: true })); sea.position.set(0, -0.9, 82); b.add(sea);
  const sv = seaGeo.attributes.position, base = Float32Array.from(sv.array);
  const foam = b.plane(140, 1.4, 0, -0.55, 23, M('#e0e2dc', { transparent: true, opacity: 0.5 }), { rx: -Math.PI / 2, recv: false });
  let wt = 0;
  b.anim.push(dt => { wt += dt; for (let i = 0; i < sv.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; sv.array[i * 3 + 1] = Math.sin(x * 0.12 + wt * 1.1) * 0.3 + Math.sin(z * 0.22 - wt * 1.7) * 0.35; } sv.needsUpdate = true; seaGeo.computeVertexNormals(); foam.position.z = 23 + Math.sin(wt * 0.7) * 0.9; foam.material.opacity = 0.3 + Math.sin(wt * 0.7 + 1) * 0.25; });
  const shoreP = b.plane(160, 14, 0, -0.5, 17, shingleTex(30), { rx: -Math.PI / 2 }); shoreP.rotation.x = -Math.PI / 2 + 0.07;
  // dalgakıranlar
  const groyne = M('#ffffff', { map: T.wood('#3a3026'), roughness: 1 });
  for (let x = -40; x <= 40; x += 14) { b.box(0.4, 1.0, 16, x, 0.1, 20, groyne); for (let z = 13; z <= 28; z += 1.5) b.cyl(0.12, 0.14, 1.6, x + 0.3, 0.1, z, groyne); }
  b.solid(-50, 50, 15.5, 16); b.solid(-36, -35.5, -14, 16); b.solid(38, 38.5, -14, 16); b.solid(-36, 38, -14.5, -14);
  // deniz çalıları, kuru otlar
  const grass = M('#6a6a48', { roughness: 1, side: THREE.DoubleSide });
  for (let i = 0; i < (o.mobile ? 60 : 180); i++) { const g = new THREE.Mesh(new THREE.ConeGeometry(rnd(0.1, 0.3), rnd(0.3, 0.7), 4), grass); g.position.set(rnd(-34, 36), 0.15, rnd(-13, 14)); if (Math.abs(g.position.z + 2) < 2 || (g.position.x > -25 && g.position.x < -1 && g.position.z > -12 && g.position.z < 8)) continue; b.add(g); }
  // telgraf direkleri yolun güney kenarında, kapıların önünü kesmez
  for (const x of [-30, 4.5, 15.8, 24, 33]) { b.cyl(0.08, 0.1, 6, x, 3, 0.2, M('#3a2a1e')); b.box(0.08, 0.08, 1.2, x, 5.6, 0.2, M('#3a2a1e')); }
  b.box(70, 0.015, 0.015, 2, 5.62, -0.3, M('#111'), { cast: false }); b.box(70, 0.015, 0.015, 2, 5.62, 0.7, M('#111'), { cast: false });

  // BUNGALOV ("Officer's House"): yol sonunda, tek başına, perdeleri kapalı
  const doors = {};
  doors.bungalow = bungalowHut(b, 12, 8, 8, 6, { name: "OFFICER'S HOUSE", curtains: true, lit: night, face: -1 });
  // ön bahçe çiti (yola bakan), ortada bahçe kapısı; çadır (laboratuvar) yan bahçede
  const fence = M('#ffffff', { map: T.wood('#7a6a54') });
  for (let x = 6.5; x <= 17.5; x += 0.5) if (x < 10.8 || x > 13.2) b.box(0.08, 0.9, 0.05, x, 0.45, 1.6, fence, { cast: false });
  b.box(4.3, 0.06, 0.04, 8.65, 0.7, 1.6, fence); b.box(4.3, 0.06, 0.04, 15.35, 0.7, 1.6, fence); b.solid(6.5, 10.8, 1.5, 1.7); b.solid(13.2, 17.5, 1.5, 1.7);
  [10.9, 13.1].forEach(x => b.box(0.14, 1.2, 0.14, x, 0.6, 1.6, fence));
  const canvas = M('#d8d0b8', { roughness: 1, side: THREE.DoubleSide });
  const tent = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.6, 4, 1, true), canvas); tent.position.set(19.5, 1.3, 5.2); tent.rotation.y = Math.PI / 4; b.add(tent); b.solid(18, 21, 3.7, 6.7);
  b.box(0.9, 1.5, 0.02, 19.5, 0.75, 3.68, M('#3a3428', { roughness: 1 }), { cast: false });   // çadırın açık kapısı
  b.lamp(19.5, 1.2, 5.2, '#ffd080', night ? 3 : 0.8, 5);
  // polis memuru bahçe kapısında, yola bakıyor
  person(b, 13.7, 1.1, Math.PI, { skin: '#d8b090', hair: '#2a2018', cloth: '#1a1e2a', legs: '#1a1e2a', hat: '#1a1e2a' }); b.solid(13.45, 13.95, 0.85, 1.35);
  // uzakta bir bungalov daha
  bungalowHut(b, 28, 8, 6, 5, { color: '#c0b8a8', lit: night, face: -1 });
  // SOKAK: Londra'daki altı mekan, yolun iki yanında üçer ayrı bina
  const N = -5.6, G = 1.8, wbr = (c, a, d2) => M('#ffffff', { map: T.brick(c, [a, d2]), roughness: 1 }), wpl = c => M('#ffffff', { map: T.plaster(c, [2, 2]), roughness: 0.95 });
  const pave = M('#8a867c', { roughness: 1 }); b.box(21.5, 0.1, 1.5, -13, 0.05, N + 0.75, pave, { cast: false }); b.box(21.5, 0.1, 1.5, -13, 0.05, G - 0.75, pave, { cast: false });
  // kuzey sıra
  doors.police = streetHouse(b, -20, N, 1, { id: 'police', title: 'Kennington karakolu', label: 'Karakola gir', wall: wbr('#5a3a30', 3, 2.4), h: 5.4, door: '#1a2a4a', doorOff: -1.6, plate: 1.65, lit: night, wins: [[-1.6, 4.1, 1.0, 1.2], [0.4, 4.1, 1.0, 1.2], [2.2, 4.1, 1.0, 1.2]], board: 'POLICE', boardW: 1.7, boardX: -1.6, boardY: 2.78, boardBg: '#16243e' });
  const [blx, blz] = doors.police.at(-2.75, 0.32); b.box(0.06, 0.06, 0.3, blx, 2.72, blz - 0.15, M('#1a1a1a')); b.box(0.28, 0.38, 0.28, blx, 2.5, blz, M('#4a80d8', { emissive: '#2a60ff', emissiveIntensity: night ? 1.6 : 0.5 }), { cast: false });
  b.item({ id: 'acc', kind: 'acc', label: 'Başmüfettiş Sawyer\'a raporu sun', pos: new THREE.Vector3(-18.1, 1.2, N + 0.15), r: 0.01, reach: 2.6, sign: Object.assign(doors.police.pl(2.05, 1.9), { w: 1.5, h: 0.62 }) });
  doors.home = streetHouse(b, -13, N, 1, { id: 'home', title: 'Mallory\'lerin evi', label: 'Mallory\'lerin evine gir', wall: wpl('#d8ccb0'), h: 3.9, gable: 1, roof: '#7a3e2e', door: '#8a2a22', trim: '#f0eadc', doorOff: -1.5, plate: 1.6, chim: wbr('#7a4a3a', 0.5, 0.7), lit: night, wins: [[1.75, 1.75, 1.5, 1.3], [0, 4.55, 0.9, 0.9]] });
  { const h = doors.home; h.box(1.6, 0.2, 0.26, 1.75, 0.92, 0.16, M('#5a3a26')); for (let i = 0; i < 9; i++) { const [px, pz] = h.at(1.05 + i * 0.175, 0.18); b.sphere(0.075, px, 1.07, pz, M(['#c83a3a', '#e8c850', '#4a7a3a'][i % 3])); } }
  doors.station = streetHouse(b, -6, N, 1, { id: 'station', title: 'Waterloo emanet bürosu', label: 'Emanet bürosuna gir', wall: wbr('#8a4432', 3, 2.2), h: 4.8, door: '#2a4a36', doorOff: 1.5, plate: -1.62, trim: '#e0d6ba', lit: night, wins: [[-1.8, 1.7, 1.5, 1.5]], board: 'LEFT LUGGAGE', boardW: 3.4, boardY: 3.1, boardBg: '#1e4632' });
  { const h = doors.station, [px, pz] = h.at(0, 0.06); const c = b.cyl(0.4, 0.4, 0.08, px, 4.05, pz, M('#efe8d4')); c.rotation.x = Math.PI / 2; const k = b.cyl(0.46, 0.46, 0.05, px, 4.05, pz - 0.02, M('#2a2a2a')); k.rotation.x = Math.PI / 2; h.box(0.035, 0.27, 0.02, 0, 4.16, 0.115, M('#1a1a1a')); h.box(0.2, 0.035, 0.02, 0.09, 4.05, 0.115, M('#1a1a1a'));
    [[-2.6, 0.55, '#6a4428'], [-2.0, 0.42, '#4a3020']].forEach(([lx, hh, c2]) => { h.box(0.5, hh, 0.3, lx, 0.1 + hh / 2, 0.35, M(c2)); h.box(0.52, 0.04, 0.32, lx, 0.1 + hh * 0.6, 0.35, M('#b89a60')); }); }
  // güney sıra (yüzü yola, kuzeye)
  doors.office = streetHouse(b, -20, G, -1, { id: 'office', title: 'Emily\'nin bürosu', label: 'Emily\'nin bürosuna gir', wall: wpl('#9a9c98'), h: 5.6, door: '#3a2a1e', trim: '#c8c8c0', doorOff: 0, plate: 1.62, lit: night, wins: [[-2, 1.7, 1.2, 1.4], [-2, 4.3, 1.0, 1.3], [0, 4.3, 1.0, 1.3], [2, 4.3, 1.0, 1.3]], board: 'TYPISTS & CLERKS', boardW: 3.2, boardBg: '#26262a' });
  doors.ethel = streetHouse(b, -13, G, -1, { id: 'ethel', title: 'Ethel Dunn\'ın odası', label: 'Ethel Dunn\'ın pansiyonuna gir', wall: wpl('#8fa8a0'), h: 4.1, gable: 1, roof: '#3a4248', door: '#e0dccc', trim: '#f0ece0', doorOff: 1.5, plate: -1.6, lit: night, wins: [[-1.8, 1.75, 1.3, 1.3], [0, 4.75, 0.9, 0.9]], board: 'ROOMS TO LET', boardW: 1.8, boardX: 1.5, boardY: 2.8, boardBg: '#f0ece0', boardFg: '#2a4a48' });
  doors.shop = streetHouse(b, -6, G, -1, { id: 'shop', title: 'Hırdavatçı', label: 'Hırdavatçıya gir', wall: wbr('#a08c6c', 3, 2.2), h: 4.7, door: '#1e3a2a', trim: '#4a8a62', doorOff: -1.7, plate: 1.5, lit: night, wins: [[1.95, 1.55, 1.7, 1.5], [-1.2, 4.05, 0.9, 0.8], [1.2, 4.05, 0.9, 0.8]], board: 'IRONMONGER', boardW: 3.6, boardY: 3.15, boardBg: '#1e4a32', boardFg: '#f0d890' });
  { const h = doors.shop; const aw = h.box(2.3, 0.05, 0.8, 1.95, 2.62, 0.42, M('#ffffff', { map: T.wallpaper('#e8e0c8', '#a83a30', [2, 1]), side: THREE.DoubleSide })); aw.rotation.x = -0.35;
    [1.45, 1.95, 2.45].forEach((lx, i) => { h.box(0.05, 0.4, 0.03, lx, 1.75, 0.12, M('#6a4a2a')); h.box(i === 1 ? 0.26 : 0.16, 0.12, 0.04, lx, 1.95, 0.12, M('#a8aab0', { metalness: 0.8, roughness: 0.3 })); }); }
  b.solid(-24, -22.9, -11, N); b.solid(-24, -22.9, G, 7);
  // sokağın doğu ucu: taksi (eve dönüş)
  const iron = M('#2a2a2a', { roughness: 0.5, metalness: 0.4 });
  b.cyl(0.05, 0.05, 2.4, 1.4, 1.2, -5.6, iron, { solid: true }); b.box(1.0, 0.34, 0.05, 1.4, 2.25, -5.57, sign('TAXI', 1.0, 0.34, '#e8e4d8', '#1a1a1a'));
  // bekleyen siyah taksi (1920'ler), TAXI tabelasının yanında
  const taxi = new THREE.Group(); taxi.position.set(4.4, 0, -5.9);
  const blk = M('#121214', { roughness: 0.3, metalness: 0.5 }), chr = M('#c8ccd0', { metalness: 0.9, roughness: 0.2 }), tyre = M('#141414', { roughness: 0.8 });
  b.box(3.6, 0.55, 1.6, 0, 0.75, 0, blk, { parent: taxi }); b.box(2.0, 0.85, 1.5, -0.5, 1.45, 0, blk, { parent: taxi });
  b.box(1.2, 0.5, 1.4, 1.3, 1.2, 0, blk, { parent: taxi }); b.box(0.08, 0.5, 1.1, 1.92, 1.0, 0, chr, { parent: taxi });
  [0.45, -0.45].forEach(z => b.sphere(0.12, 1.95, 1.25, z, M('#fff4d0', { emissive: night ? '#ffd890' : '#000', emissiveIntensity: night ? 1.2 : 0 }), { parent: taxi }));
  [[-1.15, 0.8], [1.15, 0.8], [-1.15, -0.8], [1.15, -0.8]].forEach(([x, z]) => b.cyl(0.36, 0.36, 0.2, x, 0.36, z, tyre, { parent: taxi, rx: Math.PI / 2 }));
  [0.76, -0.76].forEach(z => b.box(1.9, 0.5, 0.02, -0.5, 1.5, z, M('#2a3036', { roughness: 0.1, metalness: 0.3 }), { parent: taxi }));
  b.box(0.5, 0.16, 0.3, -0.5, 1.96, 0, M('#e8d890', { emissive: night ? '#ffd860' : '#000', emissiveIntensity: night ? 1 : 0 }), { parent: taxi });   // TAXI lambası
  b.add(taxi); b.solid(2.5, 6.3, -6.8, -5.0);
  b.item({ id: 'home', kind: 'goHome', label: 'Taksiye bin, eve dön', mesh: taxi, reach: 2.8 });
  // rüzgârla savrulan ince yağmur, yerde sis, martılar
  const rn = rain([{ x0: -34, x1: 36, z0: -14, z1: 16 }], o.mobile ? 300 : 900);
  b.add(rn.obj); b.anim.push(rn.update);
  const mistM = new THREE.MeshBasicMaterial({ color: night ? '#3a4048' : '#d0d2cc', transparent: true, opacity: night ? 0.07 : 0.06, depthWrite: false });
  const mists = []; for (let i = 0; i < 9; i++) mists.push(b.plane(rnd(14, 22), rnd(5, 8), rnd(-34, 34), 0.3 + i * 0.12, rnd(-12, 14), mistM, { rx: -Math.PI / 2, recv: false }));
  b.anim.push(dt => mists.forEach((m, i) => { m.position.x += dt * (0.8 + i * 0.06); if (m.position.x > 40) m.position.x = -40; }));
  const lampL = (x, z) => { b.cyl(0.05, 0.08, 3, x, 1.5, z, M('#1a1a1a')); b.box(0.3, 0.4, 0.3, x, 3.1, z, M('#ffe2a0', { emissive: night ? '#ffb050' : '#000', emissiveIntensity: night ? 1.8 : 0, transparent: true, opacity: 0.85 }), { cast: false }); if (night) b.lamp(x, 3, z, '#ffbb66', 7, 10); };
  lampL(-3.4, -4.6); lampL(-9.7, -4.5); lampL(-16.5, 0.7); lampL(9.8, 0.9);
  b.item({ id: 'bungalow', kind: 'place', label: 'Bungalova gir (Officer\'s House)', pos: new THREE.Vector3(doors.bungalow.doorX, 1.4, 4.4), r: 0.7, reach: 2.6, sign: { x: 10.3, y: 1.3, z: 0.95, ry: Math.PI, post: 1 } });
  b.item({ id: 'lab', kind: 'place', label: 'Bahçedeki çadıra gir (Sir Bernard Spencer)', pos: new THREE.Vector3(19.5, 1.2, 3.4), r: 0.7, reach: 2.6, sign: { x: 21.2, y: 1.3, z: 1.0, ry: Math.PI, post: 1 } });
  scene.add(b.g);
  const spawnAt = { bungalow: { x: 12, z: 2.6, yaw: 0 }, lab: { x: 19.5, z: 2.2, yaw: 0 } };
  ['police', 'home', 'station', 'office', 'ethel', 'shop'].forEach(k => { spawnAt[k] = Object.assign({}, doors[k].stand, { yaw: doors[k].stand.yaw + Math.PI }); });
  return Object.assign(b, { api: {}, dark: night, spawn: { x: -25, z: -1.9, yaw: -Math.PI / 2 }, spawnAt, exit: () => false });
}

function inside(b, scene, o, fill, fog = '#4a4a48') {
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false, fill });
  bleakSky(b, o.hour < 6 || o.hour >= 19);
  const dark = sky.night || o.hour >= 18 || o.hour < 7;
  scene.fog = new THREE.Fog(dark ? '#0a0a0c' : fog, 8, 26);
  return dark;
}

/* ======================================================================
   BUNGALOVUN İÇİ: oturma odası (şömine, kömürlük), mutfak, kilitli yatak odası
   ====================================================================== */
export function buildBungalow(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 3]]);
  const H = 2.7;
  const wp = M('#ffffff', { map: T.wallpaper('#5a5a48', '#626252', [3, 1]) });
  room(b, { x0: 0, x1: 10, z0: 0, z1: 6, h: H, door: 5, wall: wp });
  // iç duvarlar: x=4 (mutfak batıda), x=7 (yatak odası doğuda, kapı)
  b.wall('z', 4, 0, 6, H, 0.12, wp, [{ a: 3.6, b: 4.6, y0: 0, y1: 2.1 }]);
  b.wall('z', 7, 0, 6, H, 0.12, wp, [{ a: 4.2, b: 5.2, y0: 0, y1: 2.1 }]);
  const dw = M('#ffffff', { map: T.wood('#4a3424') });
  // oturma odası (x 4..7)
  b.box(1.4, 1.1, 0.4, 5.5, 0.55, 0.22, M('#3a3430'), { solid: true });
  b.box(1.6, 0.08, 0.5, 5.5, 1.14, 0.25, dw);
  const ash = b.box(0.8, 0.05, 0.3, 5.5, 0.12, 0.3, M('#4a4440', { roughness: 1 }));
  for (let i = 0; i < 6; i++) b.box(rnd(0.03, 0.06), 0.02, rnd(0.02, 0.05), 5.2 + rnd(0, 0.6), 0.16, 0.3 + rnd(-0.1, 0.1), M('#e8e0d0'), { cast: false });
  const scuttle = b.cyl(0.18, 0.22, 0.38, 6.5, 0.19, 0.5, M('#6a6a68', { metalness: 0.5, roughness: 0.5 }));
  b.box(1.4, 0.45, 0.7, 5.5, 0.23, 3.0, M('#ffffff', { map: T.fabric('#4a3a32') }), { solid: true });
  b.box(0.8, 0.06, 0.5, 5.5, 0.55, 4.6, dw, { solid: true });
  // mutfak (x 0..4)
  const stove = b.box(1.0, 0.85, 0.6, 1.2, 0.43, 0.35, M('#1a1a1a', { metalness: 0.4 }), { solid: true });
  const pan = b.cyl(0.22, 0.2, 0.25, 1.2, 0.98, 0.35, M('#5a5a58', { metalness: 0.6, roughness: 0.4 }));
  b.box(0.3, 0.25, 0.3, 2.0, 0.98, 0.35, M('#a8201a', { metalness: 0.3 }));
  b.box(1.4, 0.06, 0.7, 2.6, 0.8, 3.2, dw, { solid: true });
  b.box(0.5, 0.5, 0.4, 0.4, 0.25, 4.5, M('#8a8478'), { solid: true });
  // kilitli yatak odası (x 7..10)
  const bdoor = b.box(0.06, 2.1, 1.0, 7.04, 1.05, 4.7, M('#ffffff', { map: T.wood('#3a2a1c') }));
  b.box(1.4, 0.45, 1.9, 9.0, 0.3, 1.4, M('#ffffff', { map: T.fabric('#8a8478') }));
  b.box(1.0, 0.6, 0.6, 8.2, 0.3, 5.2, M('#4a3020', { roughness: 0.7 }));
  lampHang(b, 5.5, H - 0.6, 3, dark, false, 4); lampHang(b, 2, H - 0.6, 2.5, dark, false, 3);
  b.item({ id: 'b0', kind: 'hs', label: 'Şömine', mesh: ash, reach: 2.0 });
  b.item({ id: 'b1', kind: 'hs', label: 'Kömürlük', mesh: scuttle, reach: 1.8 });
  b.item({ id: 'b2', kind: 'hs', label: 'Yatak odasının kapısı', mesh: bdoor, reach: 2.0 });
  b.item({ id: 'b3', kind: 'hs', label: 'Ocaktaki tencere', mesh: pan, reach: 1.8, hidden: true });
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, spawn: { x: 5, z: 5.3, yaw: 0 }, exit: p => p.z > 6.25 });
}

/* ======================================================================
   BAHÇEDEKİ ÇADIR: patolog masası (laboratuvar paneli bunun üstünde açılır)
   ====================================================================== */
export function buildTent(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 3, cz: 3, shadows: false });
  bleakSky(b, sky.night);
  scene.fog = new THREE.Fog('#2a2a28', 6, 20);
  b.plane(12, 12, 3, 0, 3, shingleTex(4), { rx: -Math.PI / 2 });
  const canvas = M('#c8c0a8', { roughness: 1, side: THREE.DoubleSide });
  b.box(6, 0.05, 6, 3, 3, 3, canvas); b.box(0.05, 3, 6, 0, 1.5, 3, canvas); b.box(0.05, 3, 6, 6, 1.5, 3, canvas); b.box(6, 3, 0.05, 3, 1.5, 0, canvas);
  b.solid(-0.2, 0.2, 0, 6); b.solid(5.8, 6.2, 0, 6); b.solid(0, 6, -0.2, 0.2);
  b.box(2.2, 0.06, 0.9, 3, 0.85, 1.6, M('#8a8478'), { solid: true }); [[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]].forEach(([x, z]) => b.box(0.05, 0.82, 0.05, 3 + x, 0.41, 1.6 + z, M('#4a3a2a')));
  for (let i = 0; i < 8; i++) b.box(rnd(0.05, 0.2), 0.04, rnd(0.04, 0.1), 2.2 + rnd(0, 1.6), 0.9, 1.3 + rnd(0, 0.6), M('#c8b8a8'), { cast: false });
  b.cyl(0.15, 0.15, 0.25, 4.6, 0.12, 0.6, M('#6a6a68', { metalness: 0.5 }));
  b.box(0.36, 0.3, 0.3, 1.2, 0.15, 0.6, M('#5a3a22'));
  b.cyl(0.08, 0.1, 0.3, 3.6, 0.95, 1.4, M('#1a1a1a', { metalness: 0.5 })); b.cyl(0.03, 0.03, 0.2, 3.6, 1.15, 1.45, M('#2a2a2a'), { rz: 0.3 });
  b.cyl(0.01, 0.01, 0.6, 3, 2.7, 2, M('#222')); b.sphere(0.1, 3, 2.4, 2, M('#fff0d0', { emissive: '#ffd090', emissiveIntensity: 1 }), { cast: false });
  b.lamp(3, 2.3, 2, '#ffe0a0', 4, 7);
  const npcs = {};
  npcs.spencer = npc(b, 3.0, 0.75, 0, o.P.spencer); b.solid(2.75, 3.25, 0.5, 1.0);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, npcs, spawn: { x: 3, z: 5, yaw: 0 }, exit: p => p.z > 6.25 });
}

/* ======================================================================
   WATERLOO: emanet bürosu (tezgâh, raflarda çantalar, büyük saat)
   ====================================================================== */
export function buildWaterloo(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[5, 3, 4]], '#5a5850');
  const H = 6;
  room(b, { x0: 0, x1: 12, z0: 0, z1: 8, h: H, door: 6, wall: M('#ffffff', { map: T.brick('#7a6a58', [6, 3]) }), floor: M('#ffffff', { map: T.tiles('#5a5650', '#4e4a44', [8, 6]) }), ceil: M('#3a3a3a', { roughness: 0.6 }) });
  // cam çatı kirişleri
  for (let x = 1; x <= 11; x += 2) b.box(0.15, 0.3, 8, x, H - 0.2, 4, M('#2a2a2a', { metalness: 0.5 }));
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  b.box(8, 1.1, 0.7, 6, 0.55, 2.4, dw, { solid: true }); b.box(8, 0.06, 0.8, 6, 1.12, 2.4, M('#5a3a22'));
  b.box(8, 0.5, 0.05, 6, 2.8, 2.1, sign('LEFT LUGGAGE · CLOAK ROOM', 8, 0.5, '#1a2a22', '#e8e0c8'));
  for (let s = 0; s < 3; s++) {
    b.box(10, 0.06, 0.8, 6, 0.5 + s * 0.9, 0.5, dw, { cast: false });
    for (let i = 0; i < 14; i++) b.box(rnd(0.4, 0.6), rnd(0.3, 0.5), 0.4, 1.4 + i * 0.68, 0.75 + s * 0.9, 0.5, M(['#3a2a1a', '#5a3a22', '#2a2a2a', '#4a3a2a'][(i + s) % 4], { roughness: 0.6 }), { cast: false });
  }
  const bag = b.box(0.6, 0.38, 0.32, 5.2, 1.34, 2.4, M('#3a2214', { roughness: 0.5 }));
  const sack = b.box(0.35, 0.2, 0.25, 6.0, 1.25, 2.4, M('#c8b890', { roughness: 1 }));
  const clk = T.picture('wclock', 128, 128, (g, w, h) => { g.fillStyle = '#efe6d0'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 4; g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.moveTo(64, 64); g.lineTo(40, 80); g.stroke(); });
  b.cyl(0.8, 0.8, 0.2, 6, 4.6, 0.3, M('#ffffff', { map: clk }), { rx: Math.PI / 2 });
  b.box(2.2, 0.08, 0.5, 2, 0.48, 6.8, dw); b.solid(0.9, 3.1, 6.5, 7.1);
  [[3, 4], [9, 4]].forEach(([x, z]) => { b.cyl(0.02, 0.02, 2, x, 5, z, M('#222')); b.sphere(0.25, x, 4, z, M('#fff0d0', { emissive: '#ffd090', emissiveIntensity: 1 }), { cast: false }); b.lamp(x, 3.8, z, '#ffe0a0', 3, 12); });
  const npcs = {};
  npcs.baird = npc(b, 2, 6.75, Math.PI, o.P.baird, { sit: true });
  person(b, 6.5, 1.6, 0, { skin: '#d8b090', hair: '#2a2018', cloth: '#2a2a3a', hat: '#2a2a3a' });
  b.item({ id: 's0', kind: 'hs', label: 'Gladstone çantası', mesh: bag, reach: 2.2 });
  b.item({ id: 's1', kind: 'hs', label: 'Kanvas torba', mesh: sack, reach: 2.2, hidden: true });
  talkItem(b, 'baird', npcs.baird, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 6, z: 7.2, yaw: 0 }, exit: p => p.z > 8.25 });
}

/* ======================================================================
   RICHMOND: Mallory'lerin evi (oturma odası, gardırop)
   ====================================================================== */
export function buildMalloryHome(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 2]]);
  const H = 2.8;
  room(b, { x0: 0, x1: 7, z0: 0, z1: 5.5, h: H, door: 1.2, wall: M('#ffffff', { map: T.wallpaper('#6a5a4a', '#72624e', [3, 1]) }), holesN: [{ a: 3, b: 5, y0: 0.8, y1: 2.3 }] });
  b.window('x', 0, 3, 5, 0.8, 2.3, M('#e8e2d4')); b.box(2.2, 1.6, 0.03, 4, 1.55, 0.14, M('#6a3a3a', { roughness: 1 }), { cast: false });
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  const ward = b.box(1.4, 2.1, 0.6, 6.3, 1.05, 1.0, dw, { solid: true, ry: Math.PI / 2 });
  b.box(1.8, 0.5, 0.8, 3.5, 0.25, 3.8, M('#ffffff', { map: T.fabric('#4a5a5a') }), { solid: true }); b.box(1.8, 0.5, 0.15, 3.5, 0.7, 4.2, M('#ffffff', { map: T.fabric('#4a5a5a') }));
  b.cyl(0.5, 0.5, 0.05, 3.5, 0.55, 2.6, dw, { solid: true }); b.cyl(0.05, 0.05, 0.5, 3.5, 0.28, 2.6, dw); b.cyl(0.24, 0.28, 0.04, 3.5, 0.02, 2.6, dw);
  b.box(0.6, 0.4, 0.02, 1.0, 1.7, 0.11, M('#d8c8a0')); b.box(0.4, 0.5, 0.02, 2.0, 1.6, 0.11, M('#c8b8a0'));
  b.lamp(3.5, 2.1, 2.6, '#ffd890', dark ? 2 : 0.5, 5);
  const npcs = {};
  npcs.janet = npc(b, 2.4, 2.4, Math.PI * 0.85, o.P.janet); b.solid(2.15, 2.65, 2.15, 2.65);
  b.item({ id: 'h0', kind: 'hs', label: 'Gardıroptaki takım', mesh: ward, reach: 2.2 });
  talkItem(b, 'janet', npcs.janet, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 1.2, z: 4.8, yaw: -0.5 }, exit: p => p.z > 5.75 });
}

/* ======================================================================
   KENNINGTON KARAKOLU: sorgu masası, eşyalar
   ====================================================================== */
export function buildKennington(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2, 3]]);
  const H = 3.1;
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6.5, h: H, door: 7.5, wall: M('#ffffff', { map: T.tiles('#5a6a5a', '#526252', [6, 2]) }) });
  const dw = M('#ffffff', { map: T.wood('#2a1a10') });
  // sorgu masası: Mallory bir yanda
  b.box(1.8, 0.07, 1.0, 3, 0.76, 2.8, dw, { solid: true }); [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]].forEach(([x, z]) => b.box(0.06, 0.74, 0.06, 3 + x, 0.37, 2.8 + z, dw));
  b.cyl(0.08, 0.06, 0.06, 3.3, 0.82, 2.7, M('#8a8a88', { metalness: 0.6 }));
  // Sawyer'ın masası ve eşyalar
  b.box(2.0, 0.07, 1.0, 7, 0.78, 1.2, dw, { solid: true }); b.box(1.9, 0.74, 0.9, 7, 0.37, 1.2, dw);
  const wallet = b.box(0.18, 0.03, 0.1, 6.5, 0.83, 1.3, M('#3a2214', { roughness: 0.6 }));
  b.box(0.12, 0.02, 0.12, 6.9, 0.83, 1.4, M('#c8a040', { metalness: 0.8 }));
  const coat = b.box(0.6, 1.1, 0.15, 8.8, 1.4, 3.2, M('#ffffff', { map: T.fabric('#3a3a40') }), { ry: Math.PI / 2 });
  lampHang(b, 3, H - 0.6, 2.8, true, false, 4); lampHang(b, 7, H - 0.6, 1.4, dark, false, 3);
  const npcs = {};
  npcs.mallory = npc(b, 3, 2.05, 0, o.P.mallory, { sit: true }); b.solid(2.7, 3.3, 1.75, 2.35);
  npcs.sawyer = npc(b, 7, 0.45, 0, o.P.sawyer, { sit: true }); b.solid(6.7, 7.3, 0.2, 0.7);
  b.item({ id: 'p0', kind: 'hs', label: 'Mallory\'nin cüzdanı', mesh: wallet, reach: 2.0 });
  b.item({ id: 'p1', kind: 'hs', label: 'Paltosunun iç cebi', mesh: coat, reach: 2.0, hidden: true });
  talkItem(b, 'mallory', npcs.mallory, o.P); talkItem(b, 'sawyer', npcs.sawyer, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 7.5, z: 5.8, yaw: 0.6 }, exit: p => p.z > 6.75 });
}

/* ======================================================================
   HIRDAVATÇI: tavanda testereler, tezgâhta bıçaklar
   ====================================================================== */
export function buildIronmonger(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 3]]);
  const H = 3.0;
  room(b, { x0: 0, x1: 6, z0: 0, z1: 7, h: H, door: 3, wall: M('#ffffff', { map: T.wood('#3a3024', [3, 1]) }) });
  const dw = M('#ffffff', { map: T.wood('#2a1a10') });
  b.box(4, 1.0, 0.7, 3, 0.5, 2.2, dw, { solid: true }); b.box(4, 0.05, 0.8, 3, 1.02, 2.2, M('#4a3a2a'));
  const book = b.box(0.45, 0.06, 0.34, 3.6, 1.08, 2.2, M('#2a2a3a', { roughness: 0.6 }));
  const steel = M('#b8bcc0', { metalness: 0.8, roughness: 0.3 });
  for (let i = 0; i < 6; i++) { b.box(0.03, 0.02, 0.3, 1.6 + i * 0.2, 1.06, 2.1, steel); b.box(0.04, 0.03, 0.12, 1.6 + i * 0.2, 1.06, 2.32, M('#3a2a1a')); }
  for (let i = 0; i < 7; i++) { const s = b.box(0.5, 0.12, 0.01, 0.8 + i * 0.7, 2.5, 4.5, steel); s.rotation.z = 0.1; b.cyl(0.005, 0.005, 0.4, 0.8 + i * 0.7, 2.8, 4.5, M('#222')); }
  for (let s = 0; s < 5; s++) for (let i = 0; i < 10; i++) b.box(0.18, 0.15, 0.2, 0.5 + i * 0.5, 0.4 + s * 0.5, 0.25, M(['#5a4a3a', '#6a6a68', '#3a3a3a', '#7a5a3a'][(i + s) % 4], { metalness: 0.3 }), { cast: false });
  b.box(5, 0.05, 0.4, 3, 0.3, 0.25, dw); b.solid(0, 6, 0, 0.5);
  b.lamp(3, 2.4, 2.5, '#ffd890', dark ? 2 : 0.8, 5);
  const npcs = {};
  npcs.pratt = npc(b, 3, 1.4, 0, o.P.pratt); b.solid(2.75, 3.25, 1.15, 1.65);
  b.item({ id: 'd0', kind: 'hs', label: 'Satış defteri', mesh: book, reach: 2.0 });
  talkItem(b, 'pratt', npcs.pratt, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3, z: 6.2, yaw: 0 }, exit: p => p.z > 7.25 });
}

/* ======================================================================
   ETHEL'İN ODASI (Richmond pansiyonu)
   ====================================================================== */
export function buildEthelRoom(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[2, 2, 2]]);
  room(b, { x0: 0, x1: 5, z0: 0, z1: 4.5, h: 2.7, door: 4, wall: M('#ffffff', { map: T.wallpaper('#7a6a7a', '#827282', [2, 1]) }), holesW: [{ a: 1.2, b: 2.6, y0: 0.9, y1: 2.2 }] });
  b.window('z', 0, 1.2, 2.6, 0.9, 2.2, M('#e8e2d4'));
  b.box(1.0, 0.45, 1.9, 3.8, 0.3, 1.2, M('#ffffff', { map: T.fabric('#c8b8c8') }), { solid: true });
  b.box(0.8, 0.06, 0.5, 1.2, 0.72, 3.8, M('#ffffff', { map: T.wood('#4a3424') }), { solid: true });
  b.box(0.3, 0.02, 0.4, 1.1, 0.76, 3.8, M('#d8d0b8'));
  b.lamp(2.5, 2.0, 2.2, '#ffd890', dark ? 1.8 : 0.4, 4);
  const npcs = {};
  npcs.ethel = npc(b, 1.0, 2.0, Math.PI / 2, o.P.ethel); b.solid(0.75, 1.25, 1.75, 2.25);
  talkItem(b, 'ethel', npcs.ethel, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4, z: 4, yaw: 0.6 }, exit: p => p.z > 4.75 });
}

/* ======================================================================
   EMILY'NİN BÜROSU: sıra sıra daktilolar
   ====================================================================== */
export function buildTypistOffice(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2.5, 3]]);
  const H = 3.2;
  room(b, { x0: 0, x1: 10, z0: 0, z1: 7, h: H, door: 8.5, wall: M('#ffffff', { map: T.plaster('#8a8472', [3, 1]) }), holesN: [{ a: 1.5, b: 3.5, y0: 1.0, y1: 2.6 }, { a: 6, b: 8, y0: 1.0, y1: 2.6 }] });
  b.window('x', 0, 1.5, 3.5, 1.0, 2.6, M('#2a2a2a')); b.window('x', 0, 6, 8, 1.0, 2.6, M('#2a2a2a'));
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  let empty = null;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    const x = 1.6 + c * 2.2, z = 2 + r * 2.4;
    const d = b.box(1.2, 0.06, 0.7, x, 0.74, z, dw, { solid: true }); b.box(1.1, 0.7, 0.6, x, 0.35, z, dw);
    b.box(0.42, 0.16, 0.32, x, 0.86, z - 0.05, M('#141414', { metalness: 0.5, roughness: 0.4 }));
    if (r === 1 && c === 3) { empty = d; b.box(0.25, 0.32, 0.02, x + 0.4, 0.92, z - 0.3, M('#e8dcc0')); }
    else b.plane(0.2, 0.25, x, 1.0, z - 0.2, paper('ty' + r + c, 5), { rx: -0.3 });
  }
  lampHang(b, 3, H - 0.6, 3, dark, false, 4); lampHang(b, 7, H - 0.6, 3, dark, false, 4);
  const npcs = {};
  npcs.warren = npc(b, 3.8, 1.3, 0, o.P.warren, { sit: true });
  b.item({ id: 'o0', kind: 'hs', label: 'Emily\'nin boş masası', mesh: empty, reach: 2.0 });
  talkItem(b, 'warren', npcs.warren, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 8.5, z: 6.3, yaw: 0.4 }, exit: p => p.z > 7.25 });
}
