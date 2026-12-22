// Vaka 4 (İngiltere, 1915): kışın rüzgârlı bir sahil kasabası. Gezinti yolu, iskele, dalgalar,
// cumbalı pansiyonlar; Croft Pansiyonu (salon + üst kattaki banyo), muayenehane, sigorta, okuma salonu, karakol.
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T, rain } from './kit.js';
import { environment } from './scenes.js';
import { sign, paper, room, lampHang, floorWithStairs, STAIR_TOP, stairItem } from './scenes3.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const talkItem = (b, k, g, P, reach = 2.4) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, npc: g, reach });

function seaSky(b, night) {
  // denizden gelen ağır, alçak bulutlar; gündüz bile soluk
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#06080c' : '#4e5862'); o.material.uniforms.bot.value.set(night ? '#161c24' : '#a4acb2'); }
    if (o.isDirectionalLight) o.intensity *= night ? 0.6 : 0.5;
  });
}
function stucco(color, rep) { return M('#ffffff', { map: T.plaster(color, rep), roughness: 0.95 }); }

/* cumbalı pansiyon cephesi: ön yüz +z'ye bakar, bina z<zf */
function bayHouse(b, x, zf, w, h, color, o = {}) {
  const d = 8, cz = zf - d / 2;
  const wallM = stucco(color, [w / 3, h / 3]);
  b.box(w, h, d, x, h / 2, cz, wallM, { solid: true });
  const trim = M('#e8e2d4', { roughness: 0.8 });
  // kat silmeleri ve saçak
  [3.1, 6.1].forEach(y => { if (y < h) b.box(w + 0.05, 0.14, 0.16, x, y, zf + 0.06, trim, { cast: false }); });
  b.box(w + 0.3, 0.3, 0.5, x, h + 0.1, zf + 0.05, trim);
  // çatı ve bacalar
  const slate = M('#2c3036', { roughness: 0.6 });
  const rf = b.box(w + 0.2, 0.12, 4.6, x, h + 1.0, zf - 1.8, slate); rf.rotation.x = 0.6;
  b.box(0.9, 1.8, 0.7, x + w / 2 - 0.7, h + 1.4, zf - 4, wallM);
  for (let k = 0; k < 3; k++) b.cyl(0.08, 0.1, 0.35, x + w / 2 - 0.95 + k * 0.25, h + 2.45, zf - 4, M('#7a4a34'));
  // giriş
  const doorX = x + (o.doorOff != null ? o.doorOff : -w / 2 + 1.1);
  b.box(1.0, 2.3, 0.08, doorX, 1.15 + 0.3, zf + 0.03, M('#ffffff', { map: T.wood(o.door || '#1a2a22') }));
  b.box(1.4, 0.15, 0.4, doorX, 2.75, zf + 0.2, trim);
  [-0.6, 0.6].forEach(px => b.cyl(0.07, 0.08, 2.4, doorX + px, 1.5, zf + 0.25, trim));
  b.box(1.6, 0.15, 0.9, doorX, 0.08, zf + 0.45, M('#8a8680')); b.box(1.4, 0.15, 0.5, doorX, 0.22, zf + 0.25, M('#8a8680'));
  b.sphere(0.04, doorX + 0.35, 1.4, zf + 0.09, M('#b89040', { metalness: 0.8, roughness: 0.3 }));
  if (o.number) b.box(0.3, 0.2, 0.02, doorX, 2.45, zf + 0.08, sign(o.number, 0.3, 0.2, '#e8e0c8', '#1a1a1a'));
  // cumba: iki katlı çıkıntı, üç pencere
  const bx = doorX < x ? x + w / 4 : x - w / 4, bw = Math.min(2.8, w / 2 - 0.3);
  const lit = o.lit;
  const glassOn = () => lit && Math.random() < 0.55;
  for (let fl = 0; fl < 2; fl++) {
    const y0 = 0.2 + fl * 3;
    b.box(bw, 3, 0.9, bx, y0 + 1.5, zf + 0.45, wallM, { solid: fl === 0 });
    b.box(bw + 0.2, 0.14, 1.05, bx, y0 + 3.0, zf + 0.5, trim);
    [-bw / 3, 0, bw / 3].forEach(px => {
      const on = glassOn();
      b.box(bw / 3 - 0.2, 1.5, 0.05, bx + px, y0 + 1.7, zf + 0.92, M(on ? '#ffc880' : '#141820', on ? { emissive: '#ff9a40', emissiveIntensity: 0.9 } : { roughness: 0.1, metalness: 0.3 }), { cast: false });
      b.box(bw / 3 - 0.1, 0.06, 0.08, bx + px, y0 + 1.7, zf + 0.95, trim, { cast: false });
    });
  }
  // üst kat pencereleri
  for (let wx = -w / 2 + 1.2; wx < w / 2 - 0.8; wx += 1.9) {
    if (Math.abs(x + wx - bx) < bw / 2 + 0.4) continue;
    for (let fl = (Math.abs(x + wx - doorX) < 1 ? 1 : 0); fl < 3; fl++) {
      const y = 1.8 + fl * 3; if (y > h - 0.8) continue;
      const on = glassOn();
      b.box(0.8, 1.3, 0.05, x + wx, y, zf + 0.03, M(on ? '#ffc070' : '#12161c', on ? { emissive: '#ff9a30', emissiveIntensity: 1.0 } : { roughness: 0.1, metalness: 0.3 }), { cast: false });
      b.box(1.0, 0.1, 0.18, x + wx, y - 0.7, zf + 0.08, trim, { cast: false });
    }
  }
  // tabela ("Boş oda var" kartı vs.)
  if (o.sign) b.box(o.signW || 2.6, 0.45, 0.06, x + (o.signOff || 0), 3.5, zf + 0.12, sign(o.sign, o.signW || 2.6, 0.45, o.signBg || '#1a2a22', o.signFg || '#e8dcc0'));
  if (o.card) b.box(0.6, 0.25, 0.02, bx, 1.4, zf + 0.96, sign(o.card, 0.6, 0.25, '#efe6d0', '#7a1a1a'), { cast: false });
  return { doorX, doorZ: zf + 0.6, dir: 1 };
}

function promLamp(b, x, z, night, light) {
  const iron = M('#1a2a24', { metalness: 0.5, roughness: 0.5 });
  b.cyl(0.06, 0.1, 3.6, x, 1.8, z, iron, { solid: true });
  b.box(0.9, 0.05, 0.05, x, 3.5, z, iron);
  [-0.42, 0.42].forEach(dx => {
    b.sphere(0.16, x + dx, 3.3, z, M('#ffe8c0', { emissive: night ? '#ffc070' : '#000', emissiveIntensity: night ? 1.6 : 0, transparent: true, opacity: 0.85 }), { cast: false });
  });
  if (night && light) b.lamp(x, 3.2, z, '#ffc477', 8, 12);
}

/* ======================================================================
   SAHİL KASABASI (harita yerine)
   ====================================================================== */
export function buildSeaside(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 0, sunZ: 30, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 18 || o.hour < 8;
  seaSky(b, night);
  scene.fog = new THREE.Fog(night ? '#0a0d12' : '#8c969e', 8, night ? 42 : 85);
  // gezinti yolu, tramvay rayları, kaldırım
  b.plane(100, 12, 0, -0.01, -1, M('#ffffff', { map: T.asphalt([40, 5]), roughness: 0.55, metalness: 0.1 }), { rx: -Math.PI / 2 });
  b.plane(100, 2.2, 0, 0.0, -5.1, M('#ffffff', { map: T.tiles('#6e6a64', '#625e58', [50, 1]), roughness: 0.8 }), { rx: -Math.PI / 2 });
  b.plane(100, 3.4, 0, 0.0, 4.8, M('#ffffff', { map: T.tiles('#8a7a6a', '#7e6e5e', [50, 2]), roughness: 0.7 }), { rx: -Math.PI / 2 });
  const railM = M('#6a6e72', { metalness: 0.8, roughness: 0.3 });
  [-0.2, 0.75].forEach(rz => b.box(100, 0.03, 0.07, 0, 0.015, rz, railM, { cast: false }));
  const wet = M('#3a3e44', { roughness: 0.05, metalness: 0.3 });
  for (let i = 0; i < 16; i++) { const pd = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), wet); pd.rotation.x = -Math.PI / 2; pd.position.set(rnd(-38, 38), 0.006, rnd(-4, 2.5)); pd.scale.set(rnd(2, 5), rnd(1.2, 2.4), 1); b.add(pd); }
  // tramvay direkleri ve teli
  for (let x = -40; x <= 40; x += 10) { b.cyl(0.06, 0.08, 6, x, 3, -3.2, M('#1a2a24'), { solid: true }); b.box(0.05, 0.05, 3.6, x, 5.8, -1.5, M('#1a2a24')); }
  b.box(84, 0.015, 0.015, 0, 5.6, 0.27, M('#111'), { cast: false });

  // deniz duvarı ve korkuluk
  const wallStone = M('#ffffff', { map: T.brick('#6a6a64', [40, 1]), roughness: 1 });
  b.box(130, 0.9, 0.5, 0, 0.45, 6.7, wallStone, { cast: false });
  b.solid(-42, 9.8, 6.45, 6.95); b.solid(14.2, 42, 6.45, 6.95);
  const rail = M('#d8dcd8', { metalness: 0.3, roughness: 0.5 });
  b.box(130, 0.06, 0.06, 0, 1.25, 6.7, rail, { cast: false });
  for (let x = -41; x <= 41; x += 2) if (x < 9.5 || x > 14.5) b.cyl(0.03, 0.03, 0.4, x, 1.05, 6.7, rail, { cast: false });
  // kum ve deniz
  const sand = M('#ffffff', { map: T.dirt('#8a8070', [30, 4]), roughness: 1 });
  const sp = b.plane(110, 14, 0, -0.6, 13.5, sand, { rx: -Math.PI / 2 }); sp.rotation.x = -Math.PI / 2 + 0.08;
  const seaGeo = new THREE.PlaneGeometry(260, 140, 90, 50); seaGeo.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaGeo, M(night ? '#0a1418' : '#26363c', { roughness: 0.2, metalness: 0.45, flatShading: true }));
  sea.position.set(0, -1.15, 88); b.add(sea);
  const sv = seaGeo.attributes.position, base = Float32Array.from(sv.array);
  // köpük şeridi
  const foam = b.plane(110, 1.2, 0, -1.0, 19.2, M('#d8dcd8', { transparent: true, opacity: 0.5, roughness: 1 }), { rx: -Math.PI / 2, recv: false });
  let wt = 0;
  b.anim.push(dt => {
    wt += dt;
    for (let i = 0; i < sv.count; i++) {
      const x = base[i * 3], z = base[i * 3 + 2];
      sv.array[i * 3 + 1] = Math.sin(x * 0.18 + wt * 1.3) * 0.22 + Math.sin(z * 0.27 - wt * 1.9) * 0.3 + Math.sin((x + z) * 0.6 + wt * 2.6) * 0.06;
    }
    sv.needsUpdate = true; seaGeo.computeVertexNormals();
    foam.position.z = 19.2 + Math.sin(wt * 0.8) * 0.7; foam.material.opacity = 0.35 + Math.sin(wt * 0.8 + 1) * 0.2;
  });
  // plaj: tekerlekli soyunma kabinleri, ters çevrilmiş sandal
  const cabin = (x, z, c) => {
    b.box(1.6, 2.0, 1.4, x, 0.6, z, M('#ffffff', { map: T.wood(c) }));
    const r = b.box(1.8, 0.1, 1.6, x, 1.66, z, M('#3a3a3a')); r.rotation.z = 0.12;
    [[-0.6, 0.72], [0.6, 0.72], [-0.6, -0.72], [0.6, -0.72]].forEach(([wx, wz]) => { const w = b.cyl(0.35, 0.35, 0.06, x + wx, -0.25, z + wz, M('#2a2018')); w.rotation.x = Math.PI / 2; });
  };
  cabin(-28, 12, '#7a3a2a'); cabin(-25, 12.4, '#2a4a6a'); cabin(-22, 12.1, '#6a6a5a'); cabin(26, 12.5, '#4a2a2a');
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 4, 12, 1, false, 0, Math.PI), M('#ffffff', { map: T.wood('#6a3a2a') }));
  hull.rotation.z = Math.PI / 2; hull.rotation.y = 0.2; hull.position.set(-6, -0.55, 11); hull.castShadow = true; b.add(hull);

  // İSKELE: güneye uzanan ahşap güverte, korkuluklar, ucunda köşk
  const deck = M('#ffffff', { map: T.wood('#4a3a2c', [2, 20]), roughness: 0.85 });
  b.box(4.4, 0.2, 40, 12, -0.1, 27, deck, { cast: false });
  b.solid(9.6, 9.9, 7, 46); b.solid(14.1, 14.4, 7, 46);
  for (let z = 8; z <= 46; z += 2) {
    [9.75, 14.25].forEach(x => { b.cyl(0.04, 0.04, 1.0, x, 0.5, z, rail, { cast: false }); });
    [10.2, 13.8].forEach(x => b.cyl(0.14, 0.14, 2.6, x, -1.4, z, M('#2a221c', { roughness: 1 }), { cast: false }));
  }
  [9.75, 14.25].forEach(x => b.box(0.06, 0.06, 40, x, 1.0, 27, rail, { cast: false }));
  for (let z = 12; z <= 44; z += 8) promLamp(b, 9.75, z, night, !o.mobile && z % 16 === 12);
  // köşk
  const kiosk = M('#e8e2d4', { roughness: 0.7 });
  b.box(8, 0.2, 8, 12, -0.1, 50, deck);
  b.solid(7.8, 8.2, 46, 54); b.solid(15.8, 16.2, 46, 54); b.solid(8, 16, 53.8, 54.2);
  b.box(4, 3, 4, 12, 1.5, 51, kiosk, { solid: true });
  b.sphere(2.4, 12, 3.0, 51, M('#2e4a46', { roughness: 0.4, metalness: 0.3 }), { sx: 1, sy: 0.8, sz: 1 });
  b.cyl(0.05, 0.05, 1.4, 12, 5.4, 51, M('#c8a040', { metalness: 0.8 }));
  b.box(2.6, 0.5, 0.06, 12, 2.4, 48.96, sign('WINTER GARDENS · CLOSED', 2.6, 0.5, '#2e4a46', '#e8dcc0'));
  // iskele girişi kemeri
  b.box(0.3, 4, 0.3, 9.7, 2, 6.7, kiosk, { solid: true }); b.box(0.3, 4, 0.3, 14.3, 2, 6.7, kiosk, { solid: true });
  b.box(5, 0.7, 0.2, 12, 4.2, 6.7, sign('NORTH PIER', 5, 0.7, '#e8e2d4', '#2e4a46'));
  // uzakta kafes kule (sisin içinde)
  const lattice = T.picture('lattice', 64, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#2a201a'; g.lineWidth = 3; g.strokeRect(1, 1, w - 2, h - 2); g.beginPath(); for (let y = 0; y < h; y += 16) { g.moveTo(0, y); g.lineTo(w, y + 16); g.moveTo(w, y); g.lineTo(0, y + 16); } g.stroke(); });
  lattice.repeat.set(4, 10);
  const tw = new THREE.MeshStandardMaterial({ map: lattice, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 1, color: '#ffffff' });
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 6, 48, 4, 1, true), tw); tower.position.set(-70, 24, -60); tower.rotation.y = Math.PI / 4; b.add(tower);
  b.box(6, 2, 6, -70, 49, -60, M('#2a201a')); b.cyl(0.4, 1.6, 7, -70, 53, -60, M('#2a201a'), { seg: 4 }); b.cyl(0.08, 0.08, 4, -70, 58, -60, M('#2a201a'));
  b.box(30, 10, 14, -66, 5, -60, M('#5a4a40'), { cast: false });
  // KUZEY: pansiyonlar, muayenehane, sigorta, kütüphane, karakol
  const doors = {};
  const ZF = -6.2;
  doors.house = bayHouse(b, -21.5, ZF, 8, 9.2, '#a8b4a0', { lit: true, sign: 'CROFT · BOARD RESIDENCE', signOff: -1.8, number: '16', card: 'VACANCIES' });
  doors.surgery = bayHouse(b, -13.5, ZF, 8, 9.2, '#d0c8b4', { lit: night, door: '#2a1a12', number: '20' });
  b.box(0.6, 0.4, 0.04, doors.surgery.doorX + 0.9, 1.6, ZF + 0.07, sign('DR. BELL', 0.6, 0.4, '#b89040', '#1a1a1a'));
  bayHouse(b, -5.75, ZF, 6.5, 10, '#9cb0b4', { lit: night, card: 'APARTMENTS', number: '22' });
  doors.insurance = bayHouse(b, 1.5, ZF, 8, 9.2, '#b8b0a0', { lit: night, sign: 'NORTHERN LIFE ASSURANCE', signW: 3.4, signOff: 1.75, door: '#3a2a1a', doorOff: 2.9 });
  // kütüphane: taş, sütunlu
  const lib = M('#ffffff', { map: T.brick('#8a8478', [5, 3]), roughness: 1 });
  b.box(10, 8, 9, 11, 4, ZF - 4.5, lib, { solid: true });
  [7.4, 9.2, 12.8, 14.6].forEach(px => b.cyl(0.3, 0.34, 5.2, px, 2.6, ZF + 0.6, M('#c8c0b0')));
  b.box(8.6, 0.8, 1.4, 11, 5.6, ZF + 0.5, M('#c8c0b0'));
  b.box(5, 0.5, 0.08, 11, 5.6, ZF + 1.22, sign('PUBLIC LIBRARY', 5, 0.5, '#c8c0b0', '#2a2a2a'));
  b.box(8, 0.3, 1.8, 11, 0.15, ZF + 0.7, M('#8a8680'));
  b.box(1.3, 2.8, 0.08, 11, 1.4, ZF + 0.03, M('#ffffff', { map: T.wood('#2a1a10') }));
  for (const wx of [7.2, 8.6, 13.4, 14.8]) b.box(0.8, 2.0, 0.05, wx, 6.8, ZF + 0.03, M(night ? '#ffc070' : '#14161a', night ? { emissive: '#ff9a30', emissiveIntensity: 0.6 } : {}), { cast: false });
  doors.archive = { doorX: 11, doorZ: ZF + 0.6, dir: 1 };
  // karakol: kırmızı tuğla
  const pol = M('#ffffff', { map: T.brick('#6a3428', [5, 3]) });
  b.box(12, 7.5, 8, 24, 3.75, ZF - 4, pol, { solid: true });
  b.box(12.4, 0.3, 8.4, 24, 7.6, ZF - 4, M('#2a2622'));
  for (let wx = 19; wx <= 29; wx += 2) if (Math.abs(wx - 21) > 0.8 && Math.abs(wx - 27) > 0.8) (wx === 23 || wx === 25 ? [4.8] : [1.8, 4.8]).forEach(y => b.box(0.8, 1.3, 0.05, wx, y, ZF + 0.03, M(night && Math.random() < 0.5 ? '#ffc070' : '#12141a', night ? { emissive: '#ff9a30', emissiveIntensity: 0.7 } : {}), { cast: false }));
  b.box(4, 0.5, 0.06, 22.5, 3.2, ZF + 0.06, sign('POLICE STATION', 4, 0.5, '#1a1a22', '#e8e0c8'));
  b.box(1.1, 2.3, 0.08, 21, 1.15, ZF + 0.03, M('#ffffff', { map: T.wood('#1a1a22') }));
  b.box(0.05, 0.05, 0.4, 20.05, 3.02, ZF + 0.2, M('#1a1a1a'), { cast: false });
  b.box(0.3, 0.4, 0.3, 20.05, 2.8, ZF + 0.35, M('#4a7aff', { emissive: '#3060ff', emissiveIntensity: night ? 2 : 0.5, transparent: true, opacity: 0.9 }), { cast: false });
  if (night) b.lamp(21, 2.6, ZF + 0.8, '#6090ff', 3, 5);
  doors.police = { doorX: 21, doorZ: ZF + 0.6, dir: 1 };
  b.box(1.0, 2.2, 0.08, 27, 1.1, ZF + 0.03, M('#ffffff', { map: T.wood('#2a2a2a') }));
  b.box(1.4, 0.35, 0.05, 27, 2.45, ZF + 0.06, sign('ADLİ TIP', 1.4, 0.35, '#2a2a2a', '#d8e8e0'));
  doors.lab = { doorX: 27, doorZ: ZF + 0.6, dir: 1 };
  // uçlar
  b.solid(-33.5, -33, -12, 7); b.solid(33, 33.5, -12, 7); b.solid(-33, 33, ZF - 0.4, ZF - 0.2);
  // yol fırtına yüzünden kapalı: uçlarda bariyer, ötesi siste kaybolan evler
  [-33.3, 33.3].forEach(x => {
    b.box(0.12, 0.12, 12, x, 0.9, -0.5, M('#c8b8a0')); b.box(0.12, 0.12, 12, x, 0.5, -0.5, M('#8a2a1a'));
    [-6, -2, 2, 5.5].forEach(z => b.box(0.15, 1.0, 0.15, x, 0.5, z, M('#4a3a2a')));
    b.box(0.05, 0.5, 1.6, x + (x < 0 ? -0.1 : 0.1), 1.3, 1, sign('ROAD CLOSED', 1.6, 0.5, '#e8e0c8', '#7a1a1a'), { ry: x < 0 ? Math.PI / 2 : -Math.PI / 2 });
  });
  bayHouse(b, -37, ZF, 7, 9.0, '#9a9488', {}); bayHouse(b, -44, ZF, 7, 9.4, '#a89c8c', {});
  bayHouse(b, 37.5, ZF, 7, 9.2, '#a8a090', {}); bayHouse(b, 44.5, ZF, 7, 8.8, '#948c80', {});

  // gezinti yolu: camlı sığınak, banklar, afişler, lambalar
  const shelter = (x) => {
    const iron = M('#2e4a46', { metalness: 0.4, roughness: 0.5 });
    [-1.6, 1.6].forEach(dx => [3.6, 5.8].forEach(z => b.cyl(0.05, 0.05, 2.6, x + dx, 1.3, z, iron)));
    b.box(3.8, 0.12, 2.8, x, 2.65, 4.7, iron);
    const g = b.box(3.2, 1.6, 0.04, x, 1.6, 5.8, M('#a8c0c8', { transparent: true, opacity: 0.25, roughness: 0.1 }), { cast: false });
    b.box(3.0, 0.08, 0.5, x, 0.5, 5.4, M('#ffffff', { map: T.wood('#5a4030') })); b.solid(x - 1.6, x + 1.6, 5.1, 5.9);
    return g;
  };
  shelter(-16); shelter(22);
  const bench = (x, z) => { b.box(1.8, 0.07, 0.5, x, 0.48, z, M('#ffffff', { map: T.wood('#5a4030') })); b.box(1.8, 0.4, 0.06, x, 0.75, z + 0.24, M('#ffffff', { map: T.wood('#5a4030') })); b.solid(x - 0.9, x + 0.9, z - 0.25, z + 0.3); };
  bench(-8, 5.6); bench(2, 5.6); bench(22, 5.6); bench(-26, 5.6);
  const poster = T.picture('posterSea', 128, 180, (g, w, h) => { g.fillStyle = '#d8c8a0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a1a1a'; g.font = 'bold 18px serif'; g.fillText('BATHING', 20, 30); g.fillText('TONIC', 30, 52); g.fillStyle = '#2a2a2a'; g.font = '11px serif'; g.fillText('Sea air cures', 26, 80); g.fillText('the nerves', 32, 96); g.fillStyle = '#2e4a46'; g.fillRect(14, 110, 100, 54); });
  b.cyl(0.35, 0.35, 2.8, -11, 1.4, -4.4, M('#2e4a46'), { solid: true });
  b.cyl(0.36, 0.36, 1.2, -11, 1.6, -4.4, M('#ffffff', { map: poster }));
  b.sphere(0.36, -11, 2.85, -4.4, M('#2e4a46'), { sy: 0.5 });
  [[-28, 4.2], [-20, -4.6], [-10, 4.2], [-2, -4.6], [6, 4.2], [17, -4.6], [26, 4.2], [30, -4.6]].forEach(([x, z], i) => promLamp(b, x, z, night, !o.mobile || i % 2 === 0));

  // tramvay (eve dönüş)
  const tram = new THREE.Group(); tram.position.set(-29.3, 0, 0.27);   // haritanın batı ucunda, evlerin önünü kapatmaz
  const cream = M('#e8dcc0', { roughness: 0.6 }), green = M('#2e4a46', { roughness: 0.5 });
  b.box(7, 1.2, 2.2, 0, 0.95, 0, green, { parent: tram }); b.box(7, 1.0, 2.2, 0, 2.05, 0, cream, { parent: tram });
  b.box(7.2, 0.12, 2.3, 0, 2.6, 0, M('#3a3a3a'), { parent: tram }); b.box(5, 0.9, 2.0, 0, 3.1, 0, cream, { parent: tram });
  for (let i = -3; i <= 3; i++) [1.11, -1.11].forEach(z => b.box(0.7, 0.7, 0.03, i * 0.9, 2.05, z, M(night ? '#ffd080' : '#2a3036', night ? { emissive: '#ffa040', emissiveIntensity: 0.8 } : { roughness: 0.1 }), { parent: tram, cast: false }));
  b.box(3, 0.35, 0.03, 0, 1.0, 1.12, sign('PROMENADE', 3, 0.35, '#2e4a46', '#e8dcc0'), { parent: tram });
  b.cyl(0.03, 0.03, 2.4, 0, 4.4, 0, M('#222'), { parent: tram, rz: 0.5 });
  b.add(tram); b.solid(-32.9, -25.7, -0.9, 1.4);

  // martılar
  const gullM = M('#e8e8e8', { roughness: 0.8, side: THREE.DoubleSide });
  const gulls = [];
  for (let i = 0; i < (night ? 0 : 6); i++) {
    const g = new THREE.Group();
    const wl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.14), gullM), wr = wl.clone();
    wl.position.x = -0.25; wr.position.x = 0.25; g.add(wl, wr);
    g.userData = { r: rnd(6, 14), cx: rnd(-20, 30), cz: rnd(10, 26), y: rnd(5, 9), s: rnd(0.2, 0.4), p: rnd(0, 6), wl, wr };
    b.add(g); gulls.push(g);
  }
  b.anim.push(dt => { const t = performance.now() / 1000; gulls.forEach(g => { const u = g.userData, a = t * u.s + u.p; g.position.set(u.cx + Math.cos(a) * u.r, u.y + Math.sin(t * 0.7 + u.p) * 0.4, u.cz + Math.sin(a) * u.r); g.rotation.y = -a; const f = Math.sin(t * 6 + u.p) * 0.5; u.wl.rotation.z = f; u.wr.rotation.z = -f; }); });

  // yağmur, rüzgârla yatay savrulan sis
  const rn = rain([{ x0: -40, x1: 40, z0: -6, z1: 18 }], o.mobile ? 500 : 1400);
  b.add(rn.obj); b.anim.push(rn.update);
  const mistM = new THREE.MeshBasicMaterial({ color: night ? '#4a5260' : '#c8ced2', transparent: true, opacity: night ? 0.06 : 0.04, depthWrite: false });
  const mists = [];
  for (let i = 0; i < 8; i++) mists.push(b.plane(rnd(12, 20), rnd(4, 7), rnd(-40, 40), 0.4 + i * 0.12, rnd(-2, 14), mistM, { rx: -Math.PI / 2, recv: false }));
  b.anim.push(dt => mists.forEach((m, i) => { m.position.x -= dt * (0.6 + i * 0.05); if (m.position.x < -44) m.position.x = 44; }));

  const L = (id, label, d, extra) => b.item(Object.assign({ id, kind: 'place', label, pos: new THREE.Vector3(d.doorX, 1.2, d.doorZ - d.dir * 0.3), r: 0.7, reach: 2.6 }, extra));
  const post = x => ({ sign: { x, y: 1.75, z: ZF + 1.55, ry: 0, post: 1, w: 1.1, h: 0.48 } });   // duvarda cumba ve pencere var: kapının yanında direkli
  L('lodging', 'Croft Pansiyonu\'na gir (16 numara)', doors.house);
  L('surgery', 'Dr. Bell\'in muayenehanesine gir', doors.surgery, post(-15));
  L('insurance', 'Sigorta şirketine gir', doors.insurance, post(3));
  L('archive', 'Kütüphaneye gir (okuma salonu)', doors.archive);
  L('police', 'Karakola gir', doors.police);
  L('lab', 'Karakolun arka odasına gir (küvetler)', doors.lab);
  b.item({ id: 'acc', kind: 'acc', label: 'Müfettiş Neale\'e raporu sun', pos: new THREE.Vector3(24, 1.35, ZF + 0.12), r: 0.3, reach: 2.6, sign: { x: 24, y: 1.95, z: ZF + 0.08, ry: 0, mount: 1, w: 1.4, h: 0.6, click: 1 } });
  b.item({ id: 'home', kind: 'goHome', label: 'Tramvaya bin, eve dön', pos: new THREE.Vector3(-29.3, 1.3, 0.27), r: 1.4, reach: 3 });

  scene.add(b.g);
  const at = d => ({ x: d.doorX, z: d.doorZ + 1.4, yaw: Math.PI });
  const spawnAt = { lodging: at(doors.house), surgery: at(doors.surgery), insurance: at(doors.insurance), archive: at(doors.archive), police: at(doors.police), lab: at(doors.lab) };
  return Object.assign(b, { api: {}, dark: night, spawn: { x: -23.5, z: 2.6, yaw: -Math.PI / 2 }, spawnAt, exit: () => false });
}

/* ---------------- ortak iç mekan ışığı ---------------- */
function inside(b, scene, o, fill) {
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false, fill });
  seaSky(b, o.hour < 7 || o.hour >= 19);
  const dark = sky.night || o.hour >= 17 || o.hour < 8;
  scene.fog = new THREE.Fog(dark ? '#0a0b10' : '#5a5e62', 8, 26);
  return dark;
}
function seaWindow(b, axis, fixed, a, c, y0, y1) {
  // pencereden görünen gri deniz
  const g = b.window(axis, fixed, a, c, y0, y1, M('#e8e2d4'));
  const back = axis === 'x' ? b.plane(c - a + 1, y1 - y0 + 1, (a + c) / 2, (y0 + y1) / 2, fixed - 0.6, M('#5a646a', { emissive: '#3a444a', emissiveIntensity: 0.25 }), { recv: false })
    : b.plane(c - a + 1, y1 - y0 + 1, fixed - 0.6, (y0 + y1) / 2, (a + c) / 2, M('#5a646a', { emissive: '#3a444a', emissiveIntensity: 0.25 }), { ry: Math.PI / 2, recv: false });
  return g;
}

/* ======================================================================
   CROFT PANSİYONU: salon (org, şömine), üst kat: banyo ve Shaw'ların odası
   ====================================================================== */
export function buildLodging(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 3]]);
  const H = 3.0;
  const paperW = M('#ffffff', { map: T.wallpaper('#4a3a40', '#54424a', [3, 1]) });
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6, h: H, door: 7.6, wall: paperW, holesW: [{ a: 2, b: 4, y0: 0.9, y1: 2.4 }], floor: M('#ffffff', { map: T.fabric('#5a2a2a', [3, 2]) }) });
  seaWindow(b, 'z', 0, 2, 4, 0.9, 2.4);
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // org
  const organ = b.box(1.4, 1.1, 0.6, 5.4, 0.55, 0.42, dw, { solid: true });
  b.box(1.4, 0.7, 0.3, 5.4, 1.45, 0.28, dw); b.box(1.2, 0.05, 0.25, 5.4, 1.12, 0.78, M('#efe6d6'));
  for (let i = 0; i < 9; i++) b.cyl(0.03, 0.03, 0.5, 4.85 + i * 0.14, 2.0, 0.2, M('#c8a040', { metalness: 0.7 }));
  b.plane(0.4, 0.3, 5.4, 1.5, 0.45, paper('hymn', 8, 'Nearer, my God'), { rx: -0.3 });
  b.box(0.5, 0.45, 0.35, 5.4, 0.23, 1.15, dw);
  // şömine, koltuklar
  b.box(1.6, 1.2, 0.4, 8.75, 0.6, 3, M('#2a2a2a'), { ry: Math.PI / 2, solid: true });
  const fire = b.lamp(8.2, 0.6, 3, '#ff8a3a', 1.3, 3.5);
  b.sphere(0.18, 8.6, 0.3, 3, M('#ff7a2a', { emissive: '#ff5a10', emissiveIntensity: 2 }), { cast: false, sy: 0.6 });
  let ft = 0; b.anim.push(dt => { ft += dt; fire.intensity = 1.2 + Math.sin(ft * 9) * 0.25 + Math.sin(ft * 23) * 0.1; });
  b.box(1.7, 0.5, 0.8, 6.8, 0.25, 4.6, M('#ffffff', { map: T.fabric('#3a4a3a') }), { solid: true });
  b.box(1.7, 0.6, 0.2, 6.8, 0.75, 5.0, M('#ffffff', { map: T.fabric('#3a4a3a') }));
  b.box(1.0, 0.06, 0.6, 2.8, 0.55, 4.2, dw, { solid: true }); b.cyl(0.05, 0.05, 0.5, 2.8, 0.27, 4.2, dw);
  b.cyl(0.1, 0.12, 0.25, 2.8, 0.7, 4.2, M('#efe6d6', { roughness: 0.3 }));
  // merdiven (doğu duvarı boyunca), yukarı çıkış
  const steps = []; for (let i = 0; i < 9; i++) steps.push(b.box(1.0, 0.18, 0.28, 0.7, 0.09 + i * 0.32, 5.6 - i * 0.28, dw, { cast: false }));
  b.solid(0.1, 1.2, 3.2, 5.9);
  lampHang(b, 4, H - 0.6, 3, dark, false, 5);
  const npcs = {};
  npcs.croft = npc(b, 4.4, 3.4, Math.PI * 0.85, o.P.croft);
  b.solid(4.15, 4.65, 3.15, 3.65);
  b.item({ id: 'b2', kind: 'hs', label: 'Salondaki org', mesh: organ, reach: 2.2 });
  stairItem(b, steps, { id: 'up', label: 'Merdivenden yukarı çık', to: STAIR_TOP(18) }, [0.7, 0.09, 5.6], [0.7, 2.65, 3.36]);

  // ÜST KAT (x 18..27): koridor, banyo (kuzey batı), Shaw'ların odası (doğu)
  const UX = 18;
  b.box(9.4, 0.1, 6.4, UX + 4.5, 2.65, 3, M('#ffffff', { map: T.plaster('#6e685e', [2, 2]) }));
  const pw2 = M('#ffffff', { map: T.wallpaper('#3a4440', '#44504a', [3, 1]) });
  b.wall('x', 6, UX - 0.1, UX + 9.1, 2.7, 0.2, pw2); b.wall('x', 0, UX - 0.1, UX + 9.1, 2.7, 0.2, pw2);
  b.wall('z', UX, 0, 6, 2.7, 0.2, pw2); b.wall('z', UX + 9, 0, 6, 2.7, 0.2, pw2, [{ a: 1, b: 2.2, y0: 1.0, y1: 2.2 }]);
  floorWithStairs(b, UX, 9, T.wood('#3a2a1c', [3, 2]), pw2, { x: 1.7, z: 4.4, yaw: -Math.PI / 2 });
  // banyo bölmesi: x 18..22, z 0..3; kapı z=3, x 20..21 (kilitsiz)
  const tileW = M('#ffffff', { map: T.tiles('#dcd8cc', '#cfcabe', [6, 3]), roughness: 0.75 });
  b.wall('x', 3, UX, UX + 4, 2.7, 0.12, tileW, [{ a: UX + 1.8, b: UX + 2.8, y0: 0, y1: 2.1 }]);
  b.wall('z', UX + 4, 0, 3, 2.7, 0.12, tileW);
  b.box(3.8, 0.02, 2.9, UX + 2, 0.01, 1.5, M('#ffffff', { map: T.tiles('#2a2a2a', '#e8e4dc', [8, 6]), roughness: 0.75 }), { cast: false });
  const bdoor = b.box(1.0, 2.1, 0.05, UX + 3.3, 1.05, 3.45, M('#ffffff', { map: T.wood('#e0d8c8') })); bdoor.rotation.y = -1.2; bdoor.position.x = UX + 3.0;
  // küvet
  const enamel = M('#f2efe8', { roughness: 0.2 });
  const tub = b.box(1.5, 0.5, 0.7, UX + 1.0, 0.45, 0.6, enamel, { solid: true });
  b.box(1.36, 0.06, 0.56, UX + 1.0, 0.62, 0.6, M('#9ab0b8', { roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.7 }), { cast: false });
  [[-0.65, -0.25], [0.65, -0.25], [-0.65, 0.25], [0.65, 0.25]].forEach(([dx, dz]) => b.sphere(0.06, UX + 1.0 + dx, 0.12, 0.6 + dz, M('#8a7a5a', { metalness: 0.6 })));
  b.cyl(0.03, 0.03, 0.4, UX + 0.32, 0.9, 0.6, M('#b89040', { metalness: 0.8 }));
  const buckets = b.cyl(0.18, 0.15, 0.35, UX + 3.4, 0.18, 0.5, M('#7a7a78', { metalness: 0.6, roughness: 0.4 }));
  b.cyl(0.18, 0.15, 0.35, UX + 3.0, 0.18, 0.4, M('#7a7a78', { metalness: 0.6, roughness: 0.4 }));
  b.box(0.5, 0.8, 0.05, UX + 2.4, 1.6, 0.08, M('#c8d0d4', { roughness: 0.05, metalness: 0.6 }));
  b.lamp(UX + 2, 2.2, 1.5, '#ffe6b0', dark ? 3 : 1.5, 5);
  // Shaw'ların odası (doğu): yatak, valiz
  b.box(1.5, 0.45, 2.0, UX + 7.6, 0.3, 1.4, M('#ffffff', { map: T.fabric('#d8d0c0') }), { solid: true });
  b.box(1.5, 0.9, 0.08, UX + 7.6, 0.6, 0.38, dw);
  const valise = b.box(0.7, 0.22, 0.45, UX + 6.6, 0.12, 1.5, M('#5a3a22', { roughness: 0.6 }));
  // gardırop: iki kapaklı, pirinç kulplu, taç ve ayaklı
  b.box(0.55, 1.85, 1.1, UX + 8.62, 1.0, 4.6, dw, { solid: true });
  b.box(0.62, 0.12, 1.2, UX + 8.6, 1.98, 4.6, M('#ffffff', { map: T.wood('#2a1a10') }));
  b.box(0.02, 1.6, 0.02, UX + 8.34, 1.0, 4.6, M('#1a100a'));
  [4.52, 4.68].forEach(z => b.sphere(0.035, UX + 8.32, 1.05, z, M('#c9a060', { metalness: 0.8, roughness: 0.3 })));
  [[4.1], [5.1]].forEach(([z]) => b.box(0.08, 0.08, 0.08, UX + 8.4, 0.04, z, dw));
  // doğu penceresi: duvarda açıklık, dışarıda gri deniz/gök
  b.window('z', UX + 9, 1, 2.2, 1.0, 2.2, M('#e8e2d4'));
  b.plane(2.2, 2.2, UX + 9.6, 1.6, 1.6, M('#5a646a', { emissive: '#3a444a', emissiveIntensity: 0.25 }), { ry: -Math.PI / 2, recv: false });
  lampHang(b, UX + 6.5, 2.1, 3.5, dark, false, 3);
  b.item({ id: 'b0', kind: 'hs', label: 'Küvet', mesh: tub, reach: 2.0 });
  b.item({ id: 'b1', kind: 'hs', label: 'Banyo kapısı', mesh: bdoor, reach: 2.0 });
  b.item({ id: 'b4', kind: 'hs', label: 'Su kovaları', mesh: buckets, reach: 1.8 });
  b.item({ id: 'b3', kind: 'hs', label: 'Yatağın altındaki valiz', mesh: valise, reach: 1.8, hidden: true });
  talkItem(b, 'croft', npcs.croft, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 7.6, z: 5.2, yaw: 0 }, exit: p => p.z > 6.25 && p.x < 10 });
}

/* ======================================================================
   DR. BELL'İN MUAYENEHANESİ
   ====================================================================== */
export function buildSurgery(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2, 3]]);
  const H = 3.0;
  room(b, { x0: 0, x1: 8, z0: 0, z1: 6, h: H, door: 4, wall: M('#ffffff', { map: T.wallpaper('#3a4a48', '#42524e', [3, 1]) }), holesE: [{ a: 2, b: 3.6, y0: 1, y1: 2.4 }] });
  seaWindow(b, 'z', 8, 2, 3.6, 1, 2.4);
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  b.box(1.8, 0.07, 0.9, 3, 0.78, 1.5, dw, { solid: true }); b.box(1.7, 0.74, 0.8, 3, 0.37, 1.5, dw);
  const book = b.box(0.45, 0.06, 0.34, 3.2, 0.84, 1.6, M('#4a1a1a', { roughness: 0.6 }));
  b.plane(0.4, 0.3, 3.2, 0.875, 1.6, paper('reg', 12, 'Register'), { rx: -Math.PI / 2 });
  // muayene sedirİ, ilaç dolabı, iskelet
  b.box(1.9, 0.6, 0.7, 6.6, 0.3, 4.6, M('#ffffff', { map: T.fabric('#3a2a22') }), { solid: true });
  b.box(1.2, 1.9, 0.4, 0.3, 0.95, 3.6, dw, { ry: Math.PI / 2, solid: true });
  for (let s = 0; s < 4; s++) for (let i = 0; i < 5; i++) b.cyl(0.035, 0.035, 0.14, 0.4, 0.5 + s * 0.42, 3.1 + i * 0.22, M(['#5a2a1a', '#2a4a2a', '#e8e0d0', '#3a3a6a'][(i + s) % 4], { roughness: 0.3 }), { cast: false });
  const bone = M('#e8e0cc', { roughness: 0.6 });
  b.cyl(0.02, 0.02, 1.8, 7.4, 0.9, 1.0, M('#333')); b.sphere(0.12, 7.4, 1.72, 1.0, bone);
  for (let i = 0; i < 6; i++) b.box(0.3 - Math.abs(i - 2.5) * 0.03, 0.025, 0.18, 7.4, 1.45 - i * 0.07, 1.0, bone, { cast: false });
  b.box(0.35, 0.2, 0.15, 7.4, 0.95, 1.0, bone);
  b.box(0.8, 1.1, 0.04, 2.0, 1.9, 0.11, M('#ffffff', { map: T.picture('anat', 96, 132, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a2a1a'; g.lineWidth = 2; g.beginPath(); g.arc(48, 24, 12, 0, 7); g.moveTo(48, 36); g.lineTo(48, 90); g.moveTo(24, 50); g.lineTo(72, 50); g.moveTo(48, 90); g.lineTo(32, 126); g.moveTo(48, 90); g.lineTo(64, 126); g.stroke(); }) }));
  lampHang(b, 3.2, H - 0.6, 2.4, dark, false, 5);
  b.lamp(3, 1.2, 1.3, '#ffd890', dark ? 1.6 : 0.5, 3);
  const npcs = {};
  npcs.bell = npc(b, 3, 0.6, 0, o.P.bell, { sit: true }); b.solid(2.7, 3.3, 0.3, 0.9);
  b.item({ id: 'd0', kind: 'hs', label: 'Hasta kayıt defteri', mesh: book, reach: 2.0 });
  talkItem(b, 'bell', npcs.bell, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4, z: 5.2, yaw: 0 }, exit: p => p.z > 6.25 });
}

/* ======================================================================
   SİGORTA ŞİRKETİ: tezgâh, defterler, kasa
   ====================================================================== */
export function buildInsurance(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4.5, 3, 4.8]]);
  const H = 3.4;
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6.5, h: H, door: 6, wall: M('#ffffff', { map: T.wood('#3a2c20', [3, 1]) }), holesW: [{ a: 2, b: 4, y0: 1, y1: 2.6 }] });
  seaWindow(b, 'z', 0, 2, 4, 1, 2.6);
  const dw = M('#ffffff', { map: T.wood('#2a1a10') });
  // tezgâh ve ızgaralar
  b.box(7, 1.1, 0.6, 4.5, 0.55, 3, dw, { solid: true });
  b.box(7, 0.06, 0.7, 4.5, 1.12, 3, M('#5a3a22', { roughness: 0.3 }));
  for (let x = 1.4; x <= 7.6; x += 0.12) b.cyl(0.01, 0.01, 0.9, x, 1.6, 2.75, M('#a8843a', { metalness: 0.5, roughness: 0.6 }), { cast: false });
  b.box(7, 0.05, 0.05, 4.5, 2.05, 2.75, M('#c8a040', { metalness: 0.8 }));
  // arka: raflar dolusu defter, kasa
  for (let s = 0; s < 5; s++) {
    b.box(3.4, 0.05, 0.4, 2.4, 0.5 + s * 0.5, 0.25, dw, { cast: false });
    for (let i = 0; i < 14; i++) b.box(0.18, 0.4, 0.3, 0.9 + i * 0.22, 0.72 + s * 0.5, 0.25, M(['#3a1a1a', '#1a2a3a', '#2a2a1a', '#4a3a2a'][(i * 3 + s) % 4], { roughness: 0.7 }), { cast: false });
  }
  b.box(1.1, 1.4, 0.9, 7.6, 0.7, 0.7, M('#2a2e2a', { metalness: 0.6, roughness: 0.4 }), { solid: true });
  b.cyl(0.14, 0.14, 0.05, 7.6, 0.85, 1.17, M('#c8a040', { metalness: 0.9 }), { rx: Math.PI / 2 });
  const file = b.box(0.36, 0.05, 0.48, 4.6, 1.17, 3.0, M('#c8b890'));
  b.box(3.2, 0.6, 0.05, 4.5, 2.8, 0.12, sign('NORTHERN LIFE ASSURANCE CO.', 3.2, 0.6, '#1a1a1a', '#c8a040'));
  // bekleme bankı, saat
  b.box(2.4, 0.08, 0.5, 2.5, 0.48, 5.8, dw); b.solid(1.3, 3.7, 5.5, 6.1);
  b.cyl(0.28, 0.28, 0.06, 8.86, 2.5, 4.5, M('#efe6d6'), { rz: Math.PI / 2 });
  lampHang(b, 3, H - 0.6, 2.2, dark, false, 4); lampHang(b, 6.5, H - 0.6, 2.2, dark, false, 4);
  const npcs = {};
  npcs.prior = npc(b, 4.6, 2.2, 0, o.P.prior); b.solid(4.35, 4.85, 1.95, 2.45);
  b.item({ id: 's0', kind: 'hs', label: 'Poliçe dosyası', mesh: file, reach: 2.0 });
  talkItem(b, 'prior', npcs.prior, o.P, 2.8);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 6, z: 5.6, yaw: 0 }, exit: p => p.z > 6.75 });
}

/* ======================================================================
   KÜTÜPHANE OKUMA SALONU: uzun masalar, gazete rafları, arşiv dolabı
   ====================================================================== */
export function buildArchive(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[5, 2.5, 3]]);
  const H = 4.2;
  room(b, { x0: 0, x1: 11, z0: 0, z1: 8, h: H, door: 5.5, wall: M('#ffffff', { map: T.plaster('#6a6050', [3, 2]) }), holesN: [{ a: 2, b: 3.6, y0: 1.4, y1: 3.6 }, { a: 7.4, b: 9, y0: 1.4, y1: 3.6 }] });
  b.window('x', 0, 2, 3.6, 1.4, 3.6, M('#2a1a12')); b.window('x', 0, 7.4, 9, 1.4, 3.6, M('#2a1a12'));
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // kitap duvarları
  [[0.25, 'z'], [10.75, 'z']].forEach(([x]) => {
    for (let s = 0; s < 7; s++) {
      b.box(0.4, 0.05, 7, x, 0.4 + s * 0.5, 4, dw, { cast: false });
      for (let i = 0; i < 26; i++) b.box(0.3, 0.38 + Math.random() * 0.06, 0.15, x, 0.62 + s * 0.5, 0.8 + i * 0.26, M(['#3a1a1a', '#1a2a3a', '#2a2a1a', '#4a3a2a', '#5a4a3a'][(i + s * 3) % 5], { roughness: 0.8 }), { cast: false });
    }
  });
  b.solid(0, 0.5, 0, 8); b.solid(10.5, 11, 0, 8);
  // uzun masalar, yeşil abajurlar
  const tables = [[4, 3], [7, 3], [4, 5.6]];
  tables.forEach(([x, z]) => {
    b.box(2.4, 0.07, 1.0, x, 0.78, z, dw, { solid: true });
    [-1.1, 1.1].forEach(dx => [-0.4, 0.4].forEach(dz => b.box(0.07, 0.76, 0.07, x + dx, 0.38, z + dz, dw)));
    const lx = z > 5 ? x + 0.75 : x;   // Maud'un masasında lamba yana çekik, yüzünü kapatmasın
    b.cyl(0.02, 0.02, 0.3, lx, 0.95, z, M('#c8a040', { metalness: 0.8 }));
    b.cyl(0.08, 0.18, 0.12, lx, 1.1, z, M('#2a6a3a', { emissive: '#1a4a2a', emissiveIntensity: dark ? 0.8 : 0.2 }));
    b.lamp(lx, 1.0, z, '#ffe6a0', dark ? 1.6 : 0.5, 2.6);
  });
  // gazete rafı (çubuklara asılı gazeteler)
  const rackX = 8.6;
  const papers = b.box(1.4, 1.5, 0.4, rackX, 0.75, 6.8, dw, { solid: true });
  for (let i = 0; i < 5; i++) b.plane(0.5, 0.7, rackX - 0.5 + i * 0.25, 1.0, 6.58, paper('np' + i, 14, 'DAILY'), { recv: false });
  // eski kayıt dolabı
  const cab = b.box(1.4, 2.0, 0.6, 2.0, 1.0, 0.5, M('#ffffff', { map: T.wood('#4a3424') }), { solid: true });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) b.box(0.55, 0.38, 0.03, 1.7 + c * 0.6, 0.4 + r * 0.45, 0.81, M('#5a4030'), { cast: false });
  b.box(2.4, 0.4, 0.04, 5.5, 3.8, 0.12, sign('SILENCE', 2.4, 0.4, '#2a2018', '#e8dcc0'));
  lampHang(b, 5.5, H - 1.2, 4, dark, false, 5);
  const npcs = {};
  npcs.maud = npc(b, 4, 5.0, 0, o.P.maud, { sit: true }); b.box(0.45, 0.45, 0.45, 4, 0.23, 4.95, dw);
  b.item({ id: 'a0', kind: 'hs', label: 'Gazete rafı', mesh: papers, reach: 2.2 });
  b.item({ id: 'a1', kind: 'hs', label: 'Eski kayıt dolabı', mesh: cab, reach: 2.0, hidden: true });
  talkItem(b, 'maud', npcs.maud, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 5.5, z: 7.2, yaw: 0 }, exit: p => p.z > 8.25 });
}

/* ======================================================================
   KARAKOL: Neale'in odası, nezarethane, arka odada üç küvet
   ====================================================================== */
export function buildPolice(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[2.5, 3, 4.5]]);
  const H = 3.2;
  room(b, { x0: 0, x1: 12, z0: 0, z1: 7, h: H, door: 3, wall: M('#ffffff', { map: T.plaster('#5a6058', [3, 1]) }) });
  const dw = M('#ffffff', { map: T.wood('#2a1a10') });
  // Neale'in masası
  b.box(2.0, 0.07, 1.0, 2.6, 0.78, 1.6, dw, { solid: true }); b.box(1.9, 0.74, 0.9, 2.6, 0.37, 1.6, dw);
  const file = b.box(0.32, 0.04, 0.42, 2.0, 0.84, 1.8, M('#c8b890'));
  const reg = b.box(0.4, 0.06, 0.3, 3.2, 0.85, 1.7, M('#2a2a4a', { roughness: 0.6 }));
  b.box(0.5, 0.05, 0.5, 2.6, 0.48, 0.7, dw); b.box(0.5, 0.9, 0.06, 2.6, 0.95, 0.46, dw);
  b.box(1.4, 1.0, 0.04, 1.4, 2.0, 0.11, M('#ffffff', { map: T.picture('map1915', 128, 96, (g, w, h) => { g.fillStyle = '#e0d4b0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a5a7a'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 70); g.bezierCurveTo(40, 60, 80, 80, 128, 66); g.stroke(); g.fillStyle = '#7a1a1a'; [[30, 40], [70, 30], [100, 50]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }); }) }));
  // bekleme bankı (Burnley)
  b.box(2.2, 0.08, 0.5, 5.6, 0.48, 6.4, dw); b.solid(4.5, 6.7, 6.1, 6.7);
  // nezarethane: parmaklıklar (x 8..12, z 0..3.4)
  const bar = M('#2a2a2a', { metalness: 0.7, roughness: 0.4 });
  for (let x = 8.1; x <= 12; x += 0.18) b.cyl(0.018, 0.018, H, x, H / 2, 3.4, bar, { cast: false }).userData.see = 1;
  for (let z = 0.1; z <= 3.4; z += 0.18) b.cyl(0.018, 0.018, H, 8.0, H / 2, z, bar, { cast: false }).userData.see = 1;
  b.box(4, 0.05, 0.05, 10, 2.1, 3.4, bar); b.solid(7.9, 12, 3.3, 3.5); b.solid(7.9, 8.1, 0, 3.4);
  b.box(1.8, 0.4, 0.7, 10.6, 0.2, 1.0, M('#ffffff', { map: T.fabric('#4a4a3a') }));
  b.lamp(10, 2.6, 1.6, '#ffe2a0', dark ? 1.2 : 0.4, 4);
  // arka oda kapısı ve içinde üç küvet (kapı aralık)
  b.box(1.0, 2.2, 0.06, 0.2, 1.1, 5.0, M('#ffffff', { map: T.wood('#3a3a3a') }), { ry: Math.PI / 2 });
  lampHang(b, 3, H - 0.6, 2.4, dark, false, 5); lampHang(b, 6.6, H - 0.6, 4.6, dark, false, 3);
  // küvetler: arka odayı temsilen nezarethanenin karşısında, perdeyle ayrılmış köşe
  const enamel = M('#f2efe8', { roughness: 0.25 });
  [[5.6, 1.0], [7.0, 1.0]].forEach(([x, z], i) => { b.box(1.4, 0.5, 0.66, x, 0.4, z + i * 0.05, enamel, { solid: true }); b.box(0.04, 0.04, 0.6, x - 0.72, 0.7, z, M('#8a7a5a', { metalness: 0.6 })); });
  b.box(1.4, 0.5, 0.66, 6.3, 0.4, 2.1, enamel, { solid: true });
  b.box(0.04, 2.4, 3, 4.6, 1.25, 1.6, M('#ffffff', { map: T.fabric('#9a9282'), roughness: 1, side: THREE.DoubleSide }), { cast: false });   // perde: kumaş, ışıkta parlamasın
  b.cyl(0.02, 0.02, 3.1, 4.6, 2.48, 1.6, M('#5a5040', { metalness: 0.5 }), { rx: Math.PI / 2 });
  const npcs = {};
  npcs.neale = npc(b, 2.6, 0.75, 0, o.P.neale, { sit: true }); b.solid(2.3, 2.9, 0.45, 1.05);
  npcs.burnley = npc(b, 5.6, 6.35, Math.PI, o.P.burnley, { sit: true });
  npcs.shaw = npc(b, 10.2, 2.4, Math.PI, o.P.shaw);
  b.solid(9.95, 10.45, 2.15, 2.65);
  b.item({ id: 'k0', kind: 'hs', label: 'Soruşturma dosyası', mesh: file, reach: 2.0 });
  b.item({ id: 'k1', kind: 'hs', label: 'Nikâh defteri kopyası', mesh: reg, reach: 2.0 });
  talkItem(b, 'neale', npcs.neale, o.P); talkItem(b, 'burnley', npcs.burnley, o.P);
  talkItem(b, 'shaw', npcs.shaw, o.P, 3.2);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3, z: 6.2, yaw: 0 }, exit: p => p.z > 7.25 });
}
