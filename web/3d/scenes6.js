// Vaka 5 (Lancaster ve İskoçya, 1935): sonbaharda taş Gürcü evleriyle çevrili bir meydan, belediye ve saat kulesi;
// İskoçya'da sisli bir dere vadisi ve taş köprü; Rook'un evi (merdiven, üst kat banyo, arka bahçe), gündelikçinin evi,
// belediye, karakol, kanal kenarındaki ev, Grange pansiyonu, Edinburgh'da anatomi bodrumu.
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T, rain } from './kit.js';
import { environment } from './scenes.js';
import { sign, paper, room, lampHang } from './scenes3.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const talkItem = (b, k, g, P, reach = 2.4) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, npc: g, reach });

function autumnSky(b, night) {
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#07070b' : '#5a5650'); o.material.uniforms.bot.value.set(night ? '#1c1a1e' : '#b0a696'); }
    if (o.isDirectionalLight) o.intensity *= night ? 0.6 : 0.6;
  });
}
const sand = (c, rep) => M('#ffffff', { map: T.brick(c, rep), roughness: 1 });
function leaves(b, area, n) {
  const cols = ['#8a4a1a', '#a0601e', '#6a3a14', '#b07a2a', '#5a3018'];
  const geo = new THREE.PlaneGeometry(0.14, 0.1);
  for (let i = 0; i < n; i++) {
    const l = new THREE.Mesh(geo, M(cols[i % cols.length], { side: THREE.DoubleSide, roughness: 1 }));
    l.rotation.set(-Math.PI / 2, 0, rnd(0, 6)); l.position.set(rnd(area.x0, area.x1), 0.012, rnd(area.z0, area.z1)); b.add(l);
  }
}
function autumnTree(b, x, z, s = 1) {
  const bark = M('#2a2420', { roughness: 1 });
  b.cyl(0.14 * s, 0.25 * s, 4 * s, x, 2 * s, z, bark, { solid: true });
  const cols = ['#7a4a1a', '#8a5a20', '#5a3a1a'];
  for (let i = 0; i < 5; i++) b.sphere(rnd(0.9, 1.4) * s, x + rnd(-1, 1) * s, (4 + rnd(-0.3, 1)) * s, z + rnd(-1, 1) * s, M(cols[i % 3], { roughness: 1, transparent: true, opacity: 0.92 }), { seg: 7 });
}

/* Gürcü tarzı taş ev: ön yüz dir yönüne bakar (dir=+1: +z, dir=-1: -z) */
function georgian(b, x, zf, w, h, dir, o = {}) {
  const d = 8, cz = zf - dir * d / 2;
  const stone = sand(o.stone || '#8a7a64', [w / 2.4, h / 2.4]);
  b.box(w, h, d, x, h / 2, cz, stone, { solid: true });
  const trim = M('#b8ac98', { roughness: 0.9 });
  b.box(w + 0.2, 0.35, 0.3, x, h - 0.2, zf + dir * 0.12, trim);
  b.box(w + 0.1, 0.12, 0.14, x, 1.0 + 0.0, zf + dir * 0.06, trim, { cast: false });
  // çatı, bacalar
  const slate = M('#2a2c30', { roughness: 0.6 });
  const rf = b.box(w + 0.1, 0.12, 4.8, x, h + 0.9, zf - dir * 1.9, slate); rf.rotation.x = dir * 0.55;
  [-w / 2 + 0.5, w / 2 - 0.5].forEach(cx => { b.box(0.6, 1.6, 1.2, x + cx, h + 1.2, cz, stone); for (let k = 0; k < 2; k++) b.cyl(0.08, 0.1, 0.35, x + cx, h + 2.1, cz - 0.3 + k * 0.6, M('#7a4a34')); });
  // kapı + yelpaze pencere
  const doorX = x + (o.doorOff || 0);
  b.box(1.1, 2.3, 0.08, doorX, 1.15 + 0.4, zf + dir * 0.03, M('#ffffff', { map: T.wood(o.door || '#1a1a1a') }));
  const fan = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16, 0, Math.PI), M(o.lit ? '#ffc070' : '#222830', o.lit ? { emissive: '#ff9a30', emissiveIntensity: 0.8 } : { roughness: 0.1 }));
  fan.position.set(doorX, 2.75, zf + dir * 0.04); if (dir < 0) fan.rotation.y = Math.PI; b.add(fan);
  b.box(1.5, 0.1, 0.2, doorX, 2.72, zf + dir * 0.08, trim);
  [-0.65, 0.65].forEach(px => b.box(0.14, 2.7, 0.14, doorX + px, 1.75, zf + dir * 0.08, trim));
  for (let i = 0; i < 3; i++) b.box(1.4, 0.15, 0.35 + i * 0.3, doorX, 0.07 + (2 - i) * 0.15, zf + dir * (0.2 + i * 0.15), M('#7a7468'));
  b.sphere(0.04, doorX + 0.38, 1.5, zf + dir * 0.09, M('#b89040', { metalness: 0.8, roughness: 0.3 }));
  if (o.number) b.box(0.3, 0.22, 0.02, doorX, 3.4, zf + dir * 0.06, sign(o.number, 0.3, 0.22, '#e8e0c8', '#1a1a1a'));
  if (o.plate) b.box(0.5, 0.32, 0.03, doorX + 0.95, 1.7, zf + dir * 0.06, sign(o.plate, 0.5, 0.32, '#b89040', '#1a1a1a'));
  if (o.sign) b.box(o.signW || 2.4, 0.42, 0.06, doorX, 3.55, zf + dir * 0.06, sign(o.sign, o.signW || 2.4, 0.42, o.signBg || '#1a1a22', o.signFg || '#e8e0c8'));
  // pencereler: üç kat
  for (let wx = -w / 2 + 1.1; wx <= w / 2 - 1.0; wx += 1.7) {
    for (let fl = 0; fl < 3; fl++) {
      if (fl === 0 && Math.abs(x + wx - doorX) < 1.2) continue;
      const y = 1.9 + fl * 2.9, hh = fl === 1 ? 1.9 : 1.5;
      if (y + hh / 2 > h - 0.4) continue;
      const on = o.lit && Math.random() < 0.5;
      b.box(0.95, hh, 0.05, x + wx, y, zf + dir * 0.03, M(on ? '#ffc070' : '#14161a', on ? { emissive: '#ff9a30', emissiveIntensity: 0.9 } : { roughness: 0.1, metalness: 0.3 }), { cast: false });
      b.box(0.95, 0.05, 0.07, x + wx, y, zf + dir * 0.06, trim, { cast: false }); b.box(0.05, hh, 0.07, x + wx, y, zf + dir * 0.06, trim, { cast: false });
      b.box(1.15, 0.1, 0.2, x + wx, y - hh / 2 - 0.05, zf + dir * 0.1, trim, { cast: false });
    }
  }
  // demir korkuluk (bodrum boşluğu)
  const iron = M('#141414', { metalness: 0.5, roughness: 0.5 });
  const rz = zf + dir * 1.3;
  b.box(w, 0.04, 0.04, x, 0.95, rz, iron, { cast: false });
  for (let px = -w / 2; px <= w / 2; px += 0.25) if (Math.abs(x + px - doorX) > 0.8) b.cyl(0.012, 0.012, 1.0, x + px, 0.5, rz, iron, { cast: false, seg: 4 });
  b.box(w, 0.02, 1.2, x, -0.4, zf + dir * 0.65, M('#2a2622'), { cast: false });
  if (dir > 0) { b.solid(x - w / 2, doorX - 0.75, zf, rz + 0.05); b.solid(doorX + 0.75, x + w / 2, zf, rz + 0.05); }
  else { b.solid(x - w / 2, doorX - 0.75, rz - 0.05, zf); b.solid(doorX + 0.75, x + w / 2, rz - 0.05, zf); }
  return { doorX, doorZ: zf + dir * 0.9, dir };
}

/* ======================================================================
   LANCASTER: DALTON MEYDANI (harita yerine)
   ====================================================================== */
export function buildLancaster(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: -10, sunZ: 20, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 18 || o.hour < 7;
  autumnSky(b, night);
  scene.fog = new THREE.Fog(night ? '#0c0b0e' : '#9a9286', 6, night ? 36 : 55);
  // taş döşeli yollar
  b.plane(80, 40, 0, -0.01, 0, M('#ffffff', { map: T.tiles('#4a4844', '#42403c', [80, 40]), roughness: 0.75, metalness: 0.1 }), { rx: -Math.PI / 2 });
  // meydanın bahçesi: çimen, alçak demir parmaklık, heykel
  b.plane(18, 9, 0, 0.004, 0, M('#ffffff', { map: T.dirt('#3e4a2e', [10, 5]), roughness: 1 }), { rx: -Math.PI / 2 });
  b.plane(1.6, 9, 0, 0.008, 0, M('#ffffff', { map: T.dirt('#6a5e4a', [1, 5]) }), { rx: -Math.PI / 2 });
  b.plane(18, 1.6, 0, 0.009, 0, M('#ffffff', { map: T.dirt('#6a5e4a', [10, 1]) }), { rx: -Math.PI / 2 });
  const iron = M('#141414', { metalness: 0.5, roughness: 0.5 });
  const fence = (x0, x1, z0, z1) => { const along = x1 - x0 > z1 - z0; const len = along ? x1 - x0 : z1 - z0; b.box(along ? len : 0.04, 0.04, along ? 0.04 : len, (x0 + x1) / 2, 0.75, (z0 + z1) / 2, iron, { cast: false }); for (let t = 0; t <= len; t += 0.2) b.cyl(0.01, 0.01, 0.8, along ? x0 + t : x0, 0.4, along ? z0 : z0 + t, iron, { cast: false, seg: 4 }); b.solid(Math.min(x0, x1) - 0.05, Math.max(x0, x1) + 0.05, Math.min(z0, z1) - 0.05, Math.max(z0, z1) + 0.05); };
  fence(-9, -0.8, -4.5, -4.5); fence(0.8, 9, -4.5, -4.5); fence(-9, -0.8, 4.5, 4.5); fence(0.8, 9, 4.5, 4.5);
  fence(-9, -9, -4.5, -0.8); fence(-9, -9, 0.8, 4.5); fence(9, 9, -4.5, -0.8); fence(9, 9, 0.8, 4.5);
  const plinth = sand('#7a7468', [1, 1]);
  b.box(1.6, 1.6, 1.6, 0, 0.8, 0, plinth, { solid: true }); b.box(2, 0.3, 2, 0, 0.15, 0, plinth);
  const bronze = M('#3a4a3a', { metalness: 0.6, roughness: 0.5 });
  b.cyl(0.35, 0.55, 1.6, 0, 2.4, 0, bronze); b.sphere(0.2, 0, 3.4, 0, bronze); b.cyl(0.24, 0.26, 0.14, 0, 3.6, 0, bronze);
  const arm = b.cyl(0.06, 0.06, 0.8, 0.3, 2.9, 0.2, bronze); arm.rotation.z = -0.8;
  [[-6, -2.6], [6, -2.6], [-6, 2.6], [6, 2.6]].forEach(([x, z]) => autumnTree(b, x, z, 1.1));
  leaves(b, { x0: -12, x1: 12, z0: -7, z1: 7 }, o.mobile ? 120 : 360);
  // banklar
  [[-3.5, -3.6], [3.5, 3.6]].forEach(([x, z]) => { b.box(1.6, 0.07, 0.45, x, 0.47, z, M('#ffffff', { map: T.wood('#4a3424') })); b.solid(x - 0.8, x + 0.8, z - 0.25, z + 0.25); });

  // KUZEY sıra: Rook'un evi; GÜNEY sıra: karakol, gündelikçinin sokağı
  const doors = {};
  doors.house = georgian(b, -5, -9, 7, 10, 1, { number: '2', plate: 'DR. A. ROOK', lit: true, door: '#2a1a12' });
  georgian(b, -12.5, -9, 8, 10, 1, { lit: night, stone: '#7e705c' });
  georgian(b, 3, -9, 9, 10.5, 1, { lit: night, stone: '#86785e', number: '4' });
  georgian(b, 11, -9, 7, 10, 1, { lit: night, stone: '#7a6e5a' });
  doors.police = georgian(b, -9, 9, 9, 9.5, -1, { lit: night, sign: 'COUNTY POLICE', stone: '#6a6050', door: '#14141c' });
  b.box(0.3, 0.4, 0.3, doors.police.doorX, 3.1, 8.6, M('#4a7aff', { emissive: '#3060ff', emissiveIntensity: night ? 2 : 0.5, transparent: true, opacity: 0.9 }), { cast: false });
  if (night) b.lamp(doors.police.doorX, 3, 8, '#6090ff', 3, 5);
  georgian(b, 0, 9, 8, 10, -1, { lit: night, stone: '#8a7c66', number: '11' });
  // arka sokağa giden dar geçit (gündelikçi)
  georgian(b, 9.5, 9, 7, 9, -1, { lit: night, stone: '#7a6e5a' });
  b.box(1.6, 3.2, 0.2, 5.0, 1.6, 9.2, M('#141210'));
  b.box(2.2, 0.4, 0.3, 5.0, 3.4, 9.0, sand('#7a6e5a', [1, 1]));
  b.box(1.8, 0.35, 0.05, 5.0, 3.9, 8.85, sign('CHAPEL STREET ›', 1.8, 0.35, '#1a1a1a', '#e8e0c8'));
  doors.hale = { doorX: 5.0, doorZ: 8.4, dir: -1 };
  b.solid(4.1, 5.9, 9, 9.4);

  // DOĞU: belediye, sütunlu cephe, saat kulesi
  const hallS = sand('#9a8e78', [6, 4]);
  b.box(10, 11, 26, 20, 5.5, 0, hallS, { solid: true });
  b.box(2.4, 1.2, 12, 14.4, 0.6, 0, M('#8a8478'), { cast: false });
  for (let z = -5; z <= 5; z += 2) { b.cyl(0.4, 0.45, 7.5, 14.2, 4.95, z, M('#c8bca4')); b.box(1.0, 0.3, 1.0, 14.2, 8.85, z, M('#c8bca4')); }
  b.box(1.4, 1.0, 12.6, 14.2, 9.4, 0, M('#c8bca4'));
  const tri = new THREE.Shape(); tri.moveTo(-6.3, 0); tri.lineTo(6.3, 0); tri.lineTo(0, 2.2); tri.lineTo(-6.3, 0);
  const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 1.2, bevelEnabled: false }), M('#c8bca4')); ped.rotation.y = Math.PI / 2; ped.position.set(13.6, 9.9, 0); b.add(ped);
  b.box(4, 6, 4, 19, 14, 0, hallS); b.box(3, 3, 3, 19, 18.5, 0, M('#c8bca4'));
  b.cyl(0.4, 1.7, 3, 19, 21.4, 0, M('#3a4a44', { metalness: 0.4, roughness: 0.5 }), { seg: 8 });
  const clk = T.picture('clock35', 128, 128, (g, w, h) => { g.fillStyle = '#efe6d0'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 4; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(64 + Math.sin(a) * 50 - 2, 64 - Math.cos(a) * 50 - 2, 4, 4); } g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 24); g.moveTo(64, 64); g.lineTo(92, 74); g.stroke(); });
  const face = b.plane(2.2, 2.2, 16.95, 14.4, 0, M('#ffffff', { map: clk, emissive: night ? '#ffd890' : '#000', emissiveIntensity: night ? 0.6 : 0 }), { ry: -Math.PI / 2 });
  b.box(1.4, 2.8, 0.08, 15.25, 1.4 + 1.2, 0, M('#ffffff', { map: T.wood('#2a1a10') }), { ry: Math.PI / 2 });
  b.box(4.2, 0.7, 0.06, 13.47, 9.4, 0, sign('TOWN HALL', 4.2, 0.7, '#c8bca4', '#2a2a2a'), { ry: -Math.PI / 2 });   // sütunların üstündeki alınlıkta
  doors.townhall = { doorX: 14.0, doorZ: 0, dir: 0 };

  // BATI: yol kasabadan çıkıyor. Araba (Moffat), otobüs durağı (Grange), istasyon tabelası (Edinburgh), kanal yolu
  const car = new THREE.Group(); car.position.set(-20.2, 0, -4); car.rotation.y = Math.PI / 2;   // batı duvarı boyunca park etmiş, tabelaların önünü kesmez
  const black = M('#0e0e10', { roughness: 0.25, metalness: 0.5 }), chrome = M('#c8ccd0', { metalness: 0.9, roughness: 0.2 });
  b.box(4.2, 0.6, 1.7, 0, 0.75, 0, black, { parent: car }); b.box(2.4, 0.8, 1.6, -0.4, 1.45, 0, black, { parent: car });
  b.box(1.5, 0.55, 1.5, 1.6, 1.25, 0, black, { parent: car });
  [[-1.4, 0.85], [1.4, 0.85], [-1.4, -0.85], [1.4, -0.85]].forEach(([x, z]) => { const w = b.cyl(0.38, 0.38, 0.22, x, 0.38, z, M('#141414'), { parent: car }); w.rotation.x = Math.PI / 2; });
  [[-1.4, 0.95], [1.4, 0.95], [-1.4, -0.95], [1.4, -0.95]].forEach(([x, z]) => { const m = b.box(0.9, 0.06, 0.25, x, 0.82, z, black, { parent: car }); m.rotation.z = x < 0 ? -0.3 : 0.3; });
  b.box(0.1, 0.5, 1.2, 2.36, 1.0, 0, chrome, { parent: car });
  [0.5, -0.5].forEach(z => b.sphere(0.13, 2.4, 1.25, z, M('#fff4d0', { emissive: night ? '#ffd890' : '#000', emissiveIntensity: night ? 1.2 : 0 }), { parent: car }));
  b.box(2.3, 0.55, 0.02, -0.4, 1.5, 0.81, M('#2a3036', { roughness: 0.1, metalness: 0.3 }), { parent: car }); b.box(2.3, 0.55, 0.02, -0.4, 1.5, -0.81, M('#2a3036', { roughness: 0.1, metalness: 0.3 }), { parent: car });
  b.add(car); b.solid(-21.1, -19.3, -6.2, -1.8);
  // kırmızı telefon kulübesi
  const red = M('#a8201a', { roughness: 0.5 });
  b.box(1.0, 2.5, 1.0, -13, 1.25, 6.2, red, { solid: true }); b.box(1.1, 0.25, 1.1, -13, 2.6, 6.2, red);
  b.box(0.7, 0.18, 0.02, -13, 2.35, 5.69, sign('TELEPHONE', 0.7, 0.18, '#efe6d0', '#1a1a1a'));
  // otobüs durağı: direk, kırmızı yuvarlak, küçük saçak ve bank (Grange otobüsü)
  b.cyl(0.04, 0.05, 2.6, -16.4, 1.3, 5.0, M('#1a1a1a'), { solid: true }); b.cyl(0.3, 0.3, 0.05, -16.4, 2.6, 5.0, M('#c8201a'), { rz: Math.PI / 2 });
  b.box(0.5, 0.15, 0.02, -16.36, 2.62, 5.0, sign('BUS STOP', 0.5, 0.15, '#efe6d0', '#1a1a1a'), { ry: Math.PI / 2 });
  const shel = M('#2a3a34', { roughness: 0.6 });
  b.box(1.3, 0.06, 2.2, -17.4, 2.3, 5.0, shel); [[-18.0, 3.95], [-18.0, 6.05]].forEach(([x, z]) => b.cyl(0.035, 0.035, 2.3, x, 1.15, z, shel));
  b.box(0.04, 1.6, 2.1, -18.0, 1.4, 5.0, M('#8a9a94', { transparent: true, opacity: 0.25, roughness: 0.1 }));
  b.box(0.4, 0.06, 1.6, -17.7, 0.45, 5.0, M('#ffffff', { map: T.wood('#4a3424') }), { solid: true });
  // istasyon tabelası: direkte, kasabaya dönük
  b.cyl(0.05, 0.05, 2.7, -19.66, 1.35, -0.6, M('#2a2a2a'), { solid: true });
  b.box(1.7, 0.36, 0.05, -19.62, 2.5, -0.6, sign('CASTLE STATION', 1.7, 0.36, '#1a2a4a', '#e8e0c8'), { ry: Math.PI / 2 });
  // kanal yolu (Rogers): batı duvarındaki kapıdan geçen çakıllı patika
  b.plane(4.4, 1.5, -19.6, 0.012, 2.2, M('#ffffff', { map: T.dirt('#5a5244', [3, 1]) }), { rx: -Math.PI / 2 });
  const gw = M('#ffffff', { map: T.wood('#2a1c12') });
  [1.35, 3.05].forEach(z => b.box(0.18, 2.5, 0.18, -21.6, 1.25, z, gw, { solid: true }));
  b.box(0.2, 0.18, 1.9, -21.6, 2.55, 2.2, gw);
  const gateM = M('#1a1a1a', { roughness: 0.5, metalness: 0.5 });
  for (let i = 0; i < 7; i++) b.box(0.03, 1.3, 0.03, -21.75, 0.65, 1.5 + i * 0.12, gateM, { ry: 0 });
  b.box(0.03, 0.05, 0.8, -21.75, 1.25, 1.85, gateM); b.box(0.03, 0.05, 0.8, -21.75, 0.15, 1.85, gateM);
  b.plane(1.6, 2.3, -21.9, 1.15, 2.2, M('#3a4038', { emissive: '#1a201c', emissiveIntensity: 0.3 }), { ry: Math.PI / 2, recv: false });   // kapının ardı: patika ve kanal kıyısı
  // uçlar ve sokak lambaları (elektrikli, 1935)
  b.solid(-22, -21.5, -10, 10); b.solid(22.5, 23, -14, 14);
  b.box(0.5, 6, 20, -24, 3, 0, sand('#6a6050', [6, 2]));
  const lamp = (x, z, light) => { b.cyl(0.06, 0.1, 4.2, x, 2.1, z, iron, { solid: true }); b.box(0.04, 0.04, 0.7, x, 4.15, z, iron); b.cyl(0.1, 0.25, 0.25, x, 4.0, z + 0.3, iron); b.sphere(0.12, x, 3.85, z + 0.3, M('#fff0d0', { emissive: night ? '#ffd090' : '#000', emissiveIntensity: night ? 2 : 0 }), { cast: false }); if (night && light) b.lamp(x, 3.7, z + 0.3, '#ffd29a', 9, 12); };
  [[-10, -6.4], [4, -6.4], [-3, 6.4], [10, 6.4], [-21.1, 0.7], [12.4, -5.6]].forEach(([x, z], i) => lamp(x, z, !o.mobile || i % 2 === 0));
  // ince yağmur, yere yakın sis
  const rn = rain([{ x0: -22, x1: 22, z0: -10, z1: 10 }], o.mobile ? 300 : 800);
  b.add(rn.obj); b.anim.push(rn.update);
  const mistM = new THREE.MeshBasicMaterial({ color: night ? '#4a4850' : '#c8c0b4', transparent: true, opacity: 0.05, depthWrite: false });
  const mists = []; for (let i = 0; i < 6; i++) mists.push(b.plane(rnd(10, 16), rnd(4, 6), rnd(-20, 20), 0.35 + i * 0.1, rnd(-6, 6), mistM, { rx: -Math.PI / 2, recv: false }));
  b.anim.push(dt => mists.forEach((m, i) => { m.position.x += dt * (0.2 + i * 0.04); if (m.position.x > 24) m.position.x = -24; }));

  const L = (id, label, pos, r = 0.7, reach = 2.6) => b.item({ id, kind: 'place', label, pos: new THREE.Vector3(pos[0], 1.2, pos[1]), r, reach });
  L('house', 'Dalton Meydanı 2\'ye gir (Dr. Rook)', [doors.house.doorX, -8.4]);
  L('police', 'Karakola gir', [doors.police.doorX, 8.4]);
  L('hale', 'Dar geçitten Chapel Street\'e git (Mrs. Hale)', [5.0, 8.6]);
  L('townhall', 'Belediye binasına gir', [14.9, 0], 0.9, 3.2).sign = { x: 12.7, y: 1.3, z: 1.7, ry: -Math.PI / 2, post: 1, click: 1 };   // basamakların önünde, sütunlara sıkışmasın
  const S = (id, label, pos, sg, r = 0.7, reach = 2.6) => Object.assign(L(id, label, pos, r, reach), { sign: sg });
  S('ravine', 'Arabaya bin: İskoçya, Moffat (dere)', [-20.2, -4], { x: -18.6, y: 1.25, z: -4, ry: Math.PI / 2, post: 1, title: 'Araba: Moffat deresi' }, 1.3, 3);
  S('grange', 'Otobüsle Grange\'a git (Mrs. Holt)', [-16.6, 5.0], { x: -16.34, y: 1.75, z: 5.0, ry: Math.PI / 2, mount: 1, w: 1.2, h: 0.5, title: 'Otobüs: Grange' }, 0.7, 2.6);
  S('lab', 'Trenle Edinburgh\'a git (anatomi bölümü)', [-19.66, -0.6], { x: -19.59, y: 1.7, z: -0.6, ry: Math.PI / 2, mount: 1, w: 1.2, h: 0.5, title: 'Tren: Edinburgh' });
  S('rogers', 'Kanal yolundan Rogers\'ların evine yürü', [-21.2, 2.2], { x: -21.45, y: 2.1, z: 2.2, ry: Math.PI / 2, hang: 2.46, w: 1.3, h: 0.5, title: 'Kanal yolu: Rogers evi' }, 0.9, 2.8);
  b.item({ id: 'acc', kind: 'acc', label: 'Komiser Vance\'e raporu sun', pos: new THREE.Vector3(doors.police.doorX + 1.9, 1.2, 6.9), r: 0.4, sign: { x: doors.police.doorX + 1.9, y: 1.75, z: 6.9, ry: Math.PI, post: 1, click: 1 } });   // kaldırımda direkli ilan tahtası
  b.item({ id: 'home', kind: 'goHome', label: 'Taksiye bin, eve dön', pos: new THREE.Vector3(-13, 1.3, 6.2), r: 0.7, reach: 2.4 });

  scene.add(b.g);
  const spawnAt = {
    house: { x: doors.house.doorX, z: -6.4, yaw: Math.PI }, police: { x: doors.police.doorX, z: 6.4, yaw: 0 }, hale: { x: 5, z: 6.6, yaw: 0 },
    townhall: { x: 12.4, z: 0, yaw: Math.PI / 2 }, ravine: { x: -17.4, z: -3.2, yaw: -Math.PI / 2 }, grange: { x: -14.8, z: 5.0, yaw: -Math.PI / 2 },
    lab: { x: -18, z: -0.6, yaw: -Math.PI / 2 }, rogers: { x: -19.2, z: 2.2, yaw: -Math.PI / 2 }
  };
  return Object.assign(b, { api: {}, dark: night, spawn: { x: -12.5, z: 0, yaw: -Math.PI / 2 }, spawnAt, exit: () => false });
}

/* ======================================================================
   İSKOÇYA: MOFFAT YAKININDA DERE VADİSİ, TAŞ KÖPRÜ
   ====================================================================== */
export function buildRavine(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 10, sunZ: -10, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 17 || o.hour < 8;
  autumnSky(b, night);
  scene.fog = new THREE.Fog(night ? '#080a0c' : '#8a9088', 3, night ? 22 : 34);
  const mud = M('#ffffff', { map: T.dirt('#4a4234', [10, 20]), roughness: 1 });
  b.plane(16, 60, 0, 0, 0, mud, { rx: -Math.PI / 2 });
  // dere: x -3..-0.6 arası, akan su
  const waterGeo = new THREE.PlaneGeometry(2.6, 60, 12, 120); waterGeo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(waterGeo, M('#2a3a36', { roughness: 0.1, metalness: 0.4, flatShading: true })); water.position.set(-1.8, -0.25, 0); b.add(water);
  const wv = waterGeo.attributes.position, wb = Float32Array.from(wv.array);
  let wt = 0; b.anim.push(dt => { wt += dt; for (let i = 0; i < wv.count; i++) wv.array[i * 3 + 1] = Math.sin(wb[i * 3 + 2] * 1.7 + wt * 4) * 0.04 + Math.sin(wb[i * 3] * 5 + wt * 3) * 0.02; wv.needsUpdate = true; waterGeo.computeVertexNormals(); });
  b.solid(-3.2, -0.6, -30, 30);
  // vadi duvarları: kayalık yamaçlar
  const rock = M('#ffffff', { map: T.plaster('#4a4a44', [2, 2]), roughness: 1, flatShading: true });
  for (let z = -28; z <= 28; z += 2.2) {
    const r1 = new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(1.6, 2.6), 0), rock); r1.position.set(rnd(-6.5, -5), rnd(0.5, 2.5), z); r1.rotation.set(rnd(0, 3), rnd(0, 3), 0); r1.castShadow = true; b.add(r1);
    const r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(1.6, 2.6), 0), rock); r2.position.set(z > 11 ? rnd(7.0, 7.6) : rnd(5.2, 6.5), rnd(0.5, 2.5), z);   // çıkıştaki tabelanın yanı açık kalsın r2.rotation.set(rnd(0, 3), rnd(0, 3), 0); r2.castShadow = true; b.add(r2);
  }
  b.box(4, 12, 64, -9, 5, 0, rock); b.box(4, 12, 64, 9, 5, 0, rock);
  b.solid(-6, -3.2, -30, 30); b.solid(4.8, 8, -30, 30); b.solid(-8, 8, -18.5, -18); b.solid(-8, 8, 18.5, 19);
  // eğreltiotları, yosunlu taşlar, eğri ağaçlar
  const fern = M('#3a4a24', { roughness: 1, side: THREE.DoubleSide });
  for (let i = 0; i < (o.mobile ? 40 : 110); i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(rnd(0.2, 0.45), rnd(0.4, 0.8), 5), fern); const left = Math.random() < 0.5; f.position.set(left ? rnd(-5.4, -3.4) : rnd(3.2, 5.2), 0.2, rnd(-18, 18)); b.add(f); }
  for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(rnd(0.2, 0.5), 0), M('#3e4a36', { roughness: 1, flatShading: true })); s.position.set(rnd(-3, -0.8), -0.1, rnd(-17, 17)); b.add(s); }
  const pine = (x, z, s) => { b.cyl(0.12 * s, 0.2 * s, 3 * s, x, 1.5 * s + 3, z, M('#2a2018')); for (let k = 0; k < 3; k++) b.cyl(0, (1.4 - k * 0.35) * s, 1.6 * s, x, (3.2 + k * 1.1) * s + 3, z, M('#1e2a1e', { roughness: 1 }), { seg: 7 }); };
  [[-7, -10], [-7.5, 4], [7, -6], [7.4, 10], [-7, 14], [7, 16]].forEach(([x, z]) => pine(x, z, rnd(0.9, 1.3)));
  // taş köprü
  const bridgeS = M('#ffffff', { map: T.brick('#5a5650', [6, 2]), roughness: 1 });
  b.box(16, 1.6, 4, 0, 8.6, -8, bridgeS);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.5, 6, 16, Math.PI), bridgeS); arch.position.set(0, 3.4, -8); arch.scale.set(1, 1, 3.6); b.add(arch);
  b.box(16, 0.8, 0.3, 0, 9.8, -9.85, bridgeS); b.box(16, 0.8, 0.3, 0, 9.8, -6.15, bridgeS);
  // polis kordonu, fener, kazık
  const post = M('#5a4a3a'), rope = M('#c8b890');
  [[1, -4], [3.5, -4], [3.5, 6], [1, 6]].forEach(([x, z]) => b.cyl(0.05, 0.05, 1.1, x, 0.55, z, post));
  b.box(2.5, 0.03, 0.03, 2.25, 1.0, -4, rope); b.box(2.5, 0.03, 0.03, 2.25, 1.0, 6, rope); b.box(0.03, 0.03, 10, 3.5, 1.0, 1, rope);
  const lantern = b.box(0.2, 0.3, 0.2, 3.4, 0.15, -3.6, M('#ffcf80', { emissive: '#ff9a30', emissiveIntensity: 1.2 }), { cast: false });
  b.lamp(3.4, 0.5, -3.6, '#ffb860', night ? 4 : 1, 6);
  // gazete sarılı paketler
  const npaper = M('#ffffff', { map: T.picture('graphic35', 128, 128, (g, w, h) => { g.fillStyle = '#d8d0b8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2a2a'; g.font = 'bold 14px serif'; g.fillText('SUNDAY', 8, 18); g.fillText('GRAPHIC', 8, 34); g.font = '9px serif'; g.fillText('No. 1067', 80, 120); for (let i = 0; i < 9; i++) g.fillRect(8, 44 + i * 8, 60 + Math.random() * 50, 2); g.fillStyle = '#6a5a4a'; g.fillRect(70, 40, 50, 40); }), roughness: 1 });
  const pk1 = b.box(0.7, 0.35, 0.5, 2.0, 0.17, -2, npaper); pk1.rotation.y = 0.4;
  b.box(0.5, 0.3, 0.45, 2.6, 0.15, -1.2, npaper).rotation.y = -0.3;
  const romper = b.box(0.45, 0.25, 0.4, 1.4, 0.13, 1.2, M('#ffffff', { map: T.fabric('#c8b0a0') }));
  const larv = b.box(0.6, 0.3, 0.5, 2.2, 0.15, 2.4, npaper); larv.rotation.y = 0.9;
  const blouse = b.box(0.4, 0.05, 0.3, -0.75, -0.05, 4.2, M('#ffffff', { map: T.fabric('#b8c0c8') })); blouse.rotation.y = 0.5;
  const hand = b.box(0.18, 0.06, 0.1, -0.6, 0.05, -5.0, M('#a89888', { roughness: 0.8 }));
  const npcs = {};
  npcs.glaston = npc(b, 3.0, 0.2, -Math.PI / 2 + 0.3, o.P.glaston); b.solid(2.75, 3.25, -0.05, 0.45);
  b.item({ id: 'm0', kind: 'hs', label: 'Gazeteye sarılı paket', mesh: pk1, reach: 2.0 });
  b.item({ id: 'm1', kind: 'hs', label: 'Yün tulum', mesh: romper, reach: 2.0 });
  b.item({ id: 'm2', kind: 'hs', label: 'Kayalara sıkışmış kumaş', mesh: blouse, reach: 2.4, hidden: true });
  b.item({ id: 'm3', kind: 'hs', label: 'Larvalar', mesh: larv, reach: 1.8 });
  b.item({ id: 'm4', kind: 'hs', label: 'Suyun kenarında bir şey', mesh: hand, reach: 2.2, hidden: true });
  talkItem(b, 'glaston', npcs.glaston, o.P);
  // yağmur, alçak sis
  const rn = rain([{ x0: -6, x1: 6, z0: -18, z1: 18 }], o.mobile ? 300 : 700);
  b.add(rn.obj); b.anim.push(rn.update);
  const mistM = new THREE.MeshBasicMaterial({ color: night ? '#3a4040' : '#b8c0b8', transparent: true, opacity: 0.08, depthWrite: false });
  const mists = []; for (let i = 0; i < 6; i++) mists.push(b.plane(8, 6, rnd(-3, 3), 0.3 + i * 0.25, rnd(-16, 16), mistM, { rx: -Math.PI / 2, recv: false }));
  b.anim.push(dt => mists.forEach((m, i) => { m.position.z -= dt * (0.3 + i * 0.05); if (m.position.z < -18) m.position.z = 18; }));
  b.cyl(0.05, 0.05, 1.9, 3.6, 0.95, 16.2, M('#4a3a2a'), { solid: true }); b.box(1.5, 0.34, 0.05, 3.6, 1.75, 16.15, sign('ARABA · LANCASTER ↑', 1.5, 0.34, '#2a2a22', '#e8e0c8'), { ry: Math.PI });
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: night, npcs, spawn: { x: 2.5, z: 14, yaw: 0 }, exit: p => p.z > 17.5 });
}

/* ---------------- iç mekan ışığı ---------------- */
function inside(b, scene, o, fill, fog = '#4a4640') {
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false, fill });
  autumnSky(b, o.hour < 7 || o.hour >= 19);
  const dark = sky.night || o.hour >= 17 || o.hour < 8;
  scene.fog = new THREE.Fog(dark ? '#0a0a0c' : fog, 8, 26);
  return dark;
}

/* ======================================================================
   ROOK'UN EVİ: hol ve merdiven, muayenehane; üst kat (banyo, kilitli oda); arka bahçe
   ====================================================================== */
export function buildRookHouse(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2, 3]]);
  const H = 3.3;
  const wp = M('#ffffff', { map: T.wallpaper('#4a3e32', '#54463a', [3, 1]) });
  room(b, { x0: 0, x1: 10, z0: 0, z1: 6, h: H, door: 5, wall: wp, holesN: [{ a: 1.2, b: 2.4, y0: 0, y1: 2.2 }] });
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // merdiven: halısız, çivi izleri, lekeli korkuluk
  const steps = [];
  for (let i = 0; i < 10; i++) {
    const st = b.box(1.1, 0.2, 0.3, 8.9, 0.1 + i * 0.3, 5.5 - i * 0.3, M('#ffffff', { map: T.wood('#6a5038') }), { cast: false }); if (i > 0) steps.push(st);
    for (let k = 0; k < 4; k++) b.box(0.02, 0.01, 0.02, 8.45 + k * 0.3, 0.21 + i * 0.3, 5.4 - i * 0.3, M('#1a1a1a'), { cast: false });
  }
  const rail = b.box(0.08, 0.08, 3.4, 8.3, 2.0, 4.0, dw); rail.rotation.x = 0.78; steps.push(rail);
  for (let i = 0; i < 9; i++) steps.push(b.cyl(0.02, 0.02, 0.9, 8.3, 0.55 + i * 0.3, 5.4 - i * 0.3, dw, { cast: false }));
  [0, 1, 2].forEach(i => b.box(0.05, 0.12, 0.08, 8.27, 0.35 + i * 0.3, 5.3 - i * 0.3, M('#4a2a1a', { roughness: 1 }), { cast: false }));
  b.solid(8.3, 9.6, 2.6, 5.9);
  const stair = b.box(1.1, 0.2, 0.3, 8.9, 0.1, 5.5, M('#ffffff', { map: T.wood('#6a5038') }), { cast: false });
  // muayenehane köşesi: masa, randevu defteri, ilaç dolabı, muayene sedyesi
  b.box(1.6, 0.07, 0.8, 2.5, 0.78, 3.6, dw, { solid: true }); b.box(1.5, 0.74, 0.7, 2.5, 0.37, 3.6, dw);
  const book = b.box(0.42, 0.06, 0.32, 2.4, 0.84, 3.6, M('#2a3a2a', { roughness: 0.6 }));
  b.plane(0.38, 0.28, 2.4, 0.875, 3.6, paper('appt', 12, 'Appointments'), { rx: -Math.PI / 2 });
  b.box(1.2, 2.0, 0.4, 4.2, 1.0, 0.3, dw, { solid: true });
  for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) b.cyl(0.035, 0.035, 0.14, 3.75 + i * 0.18, 0.5 + s * 0.42, 0.5, M(['#5a2a1a', '#2a4a2a', '#e8e0d0'][(i + s) % 3], { roughness: 0.3 }), { cast: false });
  b.box(1.9, 0.6, 0.7, 6.0, 0.3, 0.6, M('#ffffff', { map: T.fabric('#3a2a22') }), { solid: true });
  // arka kapı
  b.box(1.0, 2.1, 0.06, 1.8, 1.05, 0.05, M('#ffffff', { map: T.wood('#2a2018') }));
  lampHang(b, 5, H - 0.6, 3, dark, false, 5);
  const npcs = {};
  npcs.rook = npc(b, 6.2, 3.6, Math.PI * 0.8, o.P.rook); b.solid(5.95, 6.45, 3.35, 3.85);
  b.item({ id: 'r0', kind: 'hs', label: 'Merdiven', mesh: stair, reach: 2.2 });
  b.item({ id: 'r3', kind: 'hs', label: 'Randevu defteri', mesh: book, reach: 2.0 });
  const upIt = b.item({ id: 'up', kind: 'tp', label: 'Merdivenden yukarı çık', pos: new THREE.Vector3(8.9, 1.2, 3.4), r: 0.5, reach: 2.6, to: { x: 20.3, z: 4.6, yaw: -Math.PI / 2 } });
  steps.forEach(m => { m.userData.item = upIt; });   // ilk basamak dışında bütün merdiven (basamaklar, korkuluk) tıklanır
  b.item({ id: 'yard', kind: 'tp', label: 'Arka bahçeye çık', pos: new THREE.Vector3(1.8, 1.1, 0.2), r: 0.5, reach: 2.0, to: { x: -6, z: 1.2, yaw: Math.PI } });

  // ÜST KAT (x 18..28): koridor, banyo (batı), kilitli oda (doğu)
  const UX = 18;
  b.box(10, 0.1, 6, UX + 5, -0.05, 3, M('#ffffff', { map: T.wood('#3a2a1c', [3, 2]) }), { cast: false });
  b.box(10.4, 0.1, 6.4, UX + 5, 2.75, 3, M('#ffffff', { map: T.plaster('#6e685e', [2, 2]) }));
  const wp2 = M('#ffffff', { map: T.wallpaper('#3a3a44', '#44444e', [3, 1]) });
  b.wall('x', 6, UX - 0.1, UX + 10.1, 2.8, 0.2, wp2); b.wall('x', 0, UX - 0.1, UX + 10.1, 2.8, 0.2, wp2);
  b.wall('z', UX, 0, 6, 2.8, 0.2, wp2); b.wall('z', UX + 10, 0, 6, 2.8, 0.2, wp2);
  const tile = M('#ffffff', { map: T.tiles('#e0dccc', '#d4cebe', [6, 3]), roughness: 0.75 });
  b.wall('x', 3, UX, UX + 4.5, 2.8, 0.12, tile, [{ a: UX + 2.2, b: UX + 3.2, y0: 0, y1: 2.1 }]);
  b.wall('z', UX + 4.5, 0, 3, 2.8, 0.12, tile);
  b.box(4.3, 0.02, 2.9, UX + 2.25, 0.01, 1.5, M('#ffffff', { map: T.tiles('#1a1a1a', '#e8e4dc', [8, 6]), roughness: 0.75 }), { cast: false });
  const tub = b.box(1.7, 0.55, 0.75, UX + 1.2, 0.42, 0.6, M('#f4f2ec', { roughness: 0.15 }), { solid: true });
  b.box(1.4, 0.02, 0.55, UX + 1.2, 0.71, 0.6, M('#b8a080', { roughness: 0.6 }), { cast: false });
  b.box(0.55, 0.85, 0.05, UX + 3.0, 1.6, 0.08, M('#c8d0d4', { roughness: 0.05, metalness: 0.6 }));
  b.lamp(UX + 2.2, 2.3, 1.5, '#ffe6b0', dark ? 3 : 1.5, 5);
  // kilitli oda kapısı ve içi (x 24..28, z 0..3)
  b.wall('x', 3, UX + 6, UX + 10, 2.8, 0.12, wp2, [{ a: UX + 7.5, b: UX + 8.5, y0: 0, y1: 2.1 }]);
  b.wall('z', UX + 6, 0, 3, 2.8, 0.12, wp2);
  const ldoor = b.box(1.0, 2.1, 0.06, UX + 8, 1.05, 3.06, M('#ffffff', { map: T.wood('#3a2a1c') }));
  b.box(1.4, 0.5, 1.9, UX + 9.2, 0.25, 1.2, M('#ffffff', { map: T.fabric('#c8c0b0') }));
  b.box(0.6, 0.8, 0.4, UX + 6.5, 0.4, 0.4, dw); b.box(0.45, 0.55, 0.03, UX + 6.5, 1.3, 0.22, M('#c8d0d4', { roughness: 0.05, metalness: 0.6 }));
  lampHang(b, UX + 5, 2.2, 4.5, dark, false, 3);
  b.item({ id: 'r1', kind: 'hs', label: 'Banyo küveti', mesh: tub, reach: 2.0, hidden: true });
  b.item({ id: 'r4', kind: 'hs', label: 'Kilitli kapı', mesh: ldoor, reach: 2.0 });
  // merdiven boşluğu: koridorun batı ucunda aşağı inen basamaklar, üç yanı korkuluklu
  const well = new THREE.Group(); b.add(well);
  const wd2 = M('#ffffff', { map: T.wood('#5a3a24') });
  const addW = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; well.add(m); return m; };
  addW(new THREE.BoxGeometry(1.2, 0.02, 2.6), M('#0a0806', { roughness: 1 }), UX + 0.7, 0.006, 4.6);   // boşluğun karanlığı
  for (let i = 0; i < 5; i++) addW(new THREE.BoxGeometry(1.1, 0.04, 0.3), M('#ffffff', { map: T.wood('#6a5038') }), UX + 0.7, 0.03 - i * 0.002, 3.5 + i * 0.32).scale.y = 1;
  for (let i = 0; i < 5; i++) addW(new THREE.BoxGeometry(1.1, 0.012, 0.04), M('#1a1410'), UX + 0.7, 0.05, 3.66 + i * 0.32);   // basamak kenarlarının gölgesi
  addW(new THREE.BoxGeometry(0.07, 0.07, 2.7), wd2, UX + 1.36, 0.95, 4.6);   // korkuluk
  addW(new THREE.BoxGeometry(1.3, 0.07, 0.07), wd2, UX + 0.7, 0.95, 3.26);
  for (let i = 0; i < 9; i++) addW(new THREE.BoxGeometry(0.035, 0.92, 0.035), wd2, UX + 1.36, 0.46, 3.35 + i * 0.32);
  for (let i = 0; i < 4; i++) addW(new THREE.BoxGeometry(0.035, 0.92, 0.035), wd2, UX + 0.15 + i * 0.32, 0.46, 3.26);
  addW(new THREE.BoxGeometry(0.12, 1.1, 0.12), wd2, UX + 1.36, 0.55, 3.26); addW(new THREE.SphereGeometry(0.08, 10, 8), wd2, UX + 1.36, 1.15, 3.26);
  b.solid(UX, UX + 1.4, 3.2, 5.9);
  const downIt = b.item({ id: 'down', kind: 'tp', label: 'Merdivenden aşağı in', mesh: well, reach: 2.6, to: { x: 8.0, z: 4.6, yaw: Math.PI / 2 } });

  // ARKA BAHÇE (x -10..-2, z -6..2): duvarla çevrili, ateş çukuru
  const yw = sand('#6a6050', [3, 1]);
  b.plane(8, 8, -6, 0, -2, M('#ffffff', { map: T.dirt('#3a3428', [4, 4]) }), { rx: -Math.PI / 2 });
  b.box(8, 2.2, 0.3, -6, 1.1, -6, yw, { solid: true }); b.box(0.3, 2.2, 8, -10, 1.1, -2, yw, { solid: true }); b.box(0.3, 2.2, 8, -2, 1.1, -2, yw, { solid: true });
  b.box(8, 4, 0.3, -6, 2, 2.1, sand('#7a6c58', [3, 2]), { solid: true });
  b.box(1.0, 2.1, 0.06, -6, 1.05, 1.92, M('#ffffff', { map: T.wood('#2a2018') }));
  const pit = b.cyl(0.8, 0.9, 0.15, -7.5, 0.04, -3.5, M('#1a1410', { roughness: 1 }));
  for (let i = 0; i < 8; i++) b.box(rnd(0.1, 0.3), 0.02, rnd(0.1, 0.25), -7.5 + rnd(-0.6, 0.6), 0.13, -3.5 + rnd(-0.6, 0.6), M(['#3a2a22', '#c8b8a0', '#5a1a14'][i % 3]), { cast: false });
  b.cyl(0.25, 0.25, 0.7, -3, 0.35, -5.2, M('#5a5a58', { metalness: 0.5 }));
  b.item({ id: 'r2', kind: 'hs', label: 'Ateş çukuru', mesh: pit, reach: 2.2 });
  b.item({ id: 'in', kind: 'tp', label: 'Eve gir', pos: new THREE.Vector3(-6, 1.1, 1.7), r: 0.5, reach: 2.0, to: { x: 1.8, z: 1.2, yaw: Math.PI } });
  talkItem(b, 'rook', npcs.rook, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 5, z: 5.2, yaw: 0 }, exit: p => p.z > 6.25 && p.x > 0 && p.x < 11 });
}

/* ======================================================================
   MRS. HALE'İN EVİ: küçük mutfak-oturma odası, avluda ipe asılı halılar
   ====================================================================== */
export function buildHaleHouse(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 2]]);
  const H = 2.6;
  room(b, { x0: 0, x1: 6, z0: 0, z1: 5, h: H, door: 4.5, wall: M('#ffffff', { map: T.plaster('#7a6e5c', [2, 1]) }), holesN: [{ a: 1.4, b: 2.6, y0: 0, y1: 2.1 }] });
  const dw = M('#ffffff', { map: T.wood('#4a3424') });
  b.box(1.4, 0.06, 0.8, 3.2, 0.74, 2.4, dw, { solid: true }); b.cyl(0.06, 0.06, 0.7, 3.2, 0.35, 2.4, dw);
  b.box(1.2, 0.9, 0.6, 5.5, 0.45, 0.4, M('#1a1a1a', { metalness: 0.4 }), { solid: true });
  b.cyl(0.12, 0.14, 0.2, 5.4, 1.0, 0.4, M('#6a6a68', { metalness: 0.6 }));
  b.box(0.8, 0.6, 0.4, 0.5, 0.3, 4.5, M('#8a7a6a'), { solid: true });
  // içeri açık kapı kanadı; iç yüzünde askıda koyu takım elbise (ceketin önünde kurumuş leke)
  const leaf = b.box(0.05, 2.05, 0.9, 5.15, 1.03, 4.55, M('#ffffff', { map: T.wood('#3a2618') })); leaf.rotation.y = 2.79; b.solid(5.0, 5.32, 4.12, 4.95);
  [-1, 1].forEach(k => { b.sphere(0.03, k * 0.055, -0.03, 0.38, M('#b89a50', { metalness: 0.8, roughness: 0.3 }), { parent: leaf }); });   // iki yüzde kapı topuzu
  const suit = new THREE.Group(); suit.position.set(0.125, -1.03, -0.02); suit.rotation.y = Math.PI / 2;   // kanadın odaya bakan yüzünde
  const sf = M('#ffffff', { map: T.fabric('#26262c'), roughness: 0.95 }), metal = M('#8a8a88', { metalness: 0.8, roughness: 0.35 });
  const P = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; suit.add(m); return m; };
  P(new THREE.TorusGeometry(0.03, 0.006, 6, 12, Math.PI * 1.4), metal, 0, 1.86, -0.07, 0, 0, -0.2);   // kanca
  P(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 6), metal, 0, 1.8, -0.07);
  const hg = P(new THREE.TorusGeometry(0.2, 0.012, 6, 20, Math.PI * 0.62), M('#5a3a22', { roughness: 0.6 }), 0, 1.58, -0.07, 0, 0, Math.PI * 0.19);   // ahşap askı
  P(new THREE.CylinderGeometry(0.008, 0.008, 0.36, 6), metal, 0, 1.6, -0.07, 0, 0, Math.PI / 2);
  // pantolon askının çubuğuna katlanmış
  P(new THREE.BoxGeometry(0.3, 0.42, 0.035), sf, 0, 1.39, -0.075);
  // ceket: omuzlardan aşağı genişleyen gövde, iki kol, yakalar, düğmeler
  const jk = P(new THREE.CylinderGeometry(0.17, 0.2, 0.72, 16, 1, false), sf, 0, 1.28, -0.02); jk.scale.z = 0.32;
  P(new THREE.SphereGeometry(0.17, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), sf, 0, 1.63, -0.02).scale.set(1.05, 0.25, 0.34);
  [-1, 1].forEach(k => {
    P(new THREE.CapsuleGeometry(0.045, 0.5, 4, 8), sf, k * 0.2, 1.33, -0.03, 0, 0, k * 0.06);
    P(new THREE.BoxGeometry(0.045, 0.3, 0.008), M('#1c1c22', { roughness: 0.7 }), k * 0.05, 1.5, 0.042, 0, 0, k * 0.3);   // yaka
  });
  [1.36, 1.24, 1.12].forEach(y => P(new THREE.SphereGeometry(0.011, 6, 5), M('#0e0e10'), 0.0, y, 0.045));
  P(new THREE.BoxGeometry(0.1, 0.012, 0.006), M('#e8e0d0'), -0.1, 1.44, 0.044, 0, 0, 0.05);   // göğüs cebi mendil
  P(new THREE.CircleGeometry(0.075, 14), M('#3a1410', { roughness: 1 }), 0.07, 1.2, 0.044).scale.set(1, 1.4, 1);   // kurumuş leke
  P(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8), metal, 0, 1.885, -0.06, Math.PI / 2);   // kanattaki çivi
  leaf.add(suit);
  b.lamp(3, 2.0, 2.4, '#ffd890', dark ? 2.2 : 0.6, 4);
  // avlu (kuzey kapıdan): ipe asılı halılar
  b.plane(6, 4, 2, 0, -2.2, M('#ffffff', { map: T.tiles('#4a4640', '#42403a', [6, 4]) }), { rx: -Math.PI / 2 });
  b.box(6, 2.4, 0.2, 2, 1.2, -4.2, sand('#5a5244', [3, 1]), { solid: true }); b.box(0.2, 2.4, 4.2, -1, 1.2, -2.1, sand('#5a5244', [2, 1]), { solid: true }); b.box(0.2, 2.4, 4.2, 5, 1.2, -2.1, sand('#5a5244', [2, 1]), { solid: true });
  b.box(5.6, 0.02, 0.02, 2, 2.0, -2.4, M('#c8c0b0'), { cast: false });
  const rug = b.box(1.6, 1.6, 0.04, 1.2, 1.2, -2.4, M('#ffffff', { map: T.fabric('#5a3a2a') }));
  b.box(1.4, 1.5, 0.04, 3.0, 1.25, -2.4, M('#ffffff', { map: T.fabric('#4a3022') }));
  b.box(0.8, 0.5, 0.05, 1.2, 0.7, -2.38, M('#3a1410', { roughness: 1 }), { cast: false });
  b.cyl(0.35, 0.3, 0.5, 4.2, 0.25, -3.4, M('#7a7a78', { metalness: 0.5 }));
  const npcs = {};
  npcs.hale = npc(b, 2.4, 3.4, Math.PI * 0.9, o.P.hale); b.solid(2.15, 2.65, 3.15, 3.65);
  b.item({ id: 'h0', kind: 'hs', label: 'İpe asılı halılar', mesh: rug, reach: 2.4 });
  b.item({ id: 'h1', kind: 'hs', label: 'Kapıda asılı takım elbise', mesh: suit, reach: 2.0, hidden: true });
  talkItem(b, 'hale', npcs.hale, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4.5, z: 4.4, yaw: 0.3 }, exit: p => p.z > 5.25 });
}

/* ======================================================================
   BELEDİYE: Edwards'ın odası
   ====================================================================== */
export function buildTownHall(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2.5, 3]]);
  const H = 3.8;
  room(b, { x0: 0, x1: 8, z0: 0, z1: 6, h: H, door: 6, wall: M('#ffffff', { map: T.wood('#4a3a28', [3, 1]) }), holesN: [{ a: 1.4, b: 2.8, y0: 1.0, y1: 3.2 }, { a: 4.2, b: 5.6, y0: 1.0, y1: 3.2 }] });
  b.window('x', 0, 1.4, 2.8, 1.0, 3.2, M('#2a1a12')); b.window('x', 0, 4.2, 5.6, 1.0, 3.2, M('#2a1a12'));
  const dw = M('#ffffff', { map: T.wood('#2a1a10') });
  b.box(2.0, 0.07, 1.0, 3.5, 0.78, 2.2, dw, { solid: true }); b.box(1.9, 0.74, 0.9, 3.5, 0.37, 2.2, dw);
  for (let i = 0; i < 5; i++) b.box(0.32, 0.05, 0.42, 2.9 + (i % 2) * 0.1, 0.84 + i * 0.05, 2.0, M(['#c8b890', '#b8a880', '#d0c098'][i % 3]));
  b.box(0.18, 0.2, 0.14, 4.2, 0.92, 2.0, M('#1a1a1a', { metalness: 0.5 })); b.cyl(0.02, 0.02, 0.22, 4.2, 1.1, 2.0, M('#1a1a1a'));
  for (let i = 0; i < 3; i++) b.box(0.6, 1.4, 0.5, 6.0 + i * 0.65, 0.7, 0.3, M('#3a3a34', { metalness: 0.4 }), { solid: true });
  const poster = b.plane(0.7, 1.0, 0.11, 1.7, 4.6, M('#ffffff', { map: T.picture('dance35', 96, 136, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a1a1a'; g.font = 'bold 14px serif'; g.fillText('AUTUMN', 18, 24); g.fillText('DANCE', 22, 42); g.fillStyle = '#2a2a2a'; g.font = '10px serif'; g.fillText('Sat. 14 Sept.', 16, 64); g.fillText('Town Hall', 22, 80); g.fillText('R. Edwards', 20, 120); }) }), { ry: Math.PI / 2 });
  b.box(1.2, 0.5, 0.04, 4, 3.2, 0.12, sign('BOROUGH OF LANCASTER', 1.2, 0.5, '#2a1a10', '#c8a040'));
  lampHang(b, 3.5, H - 0.8, 2.4, dark, false, 5);
  const npcs = {};
  npcs.edwards = npc(b, 3.5, 1.3, 0, o.P.edwards, { sit: true }); b.solid(3.2, 3.8, 1.0, 1.6);
  b.item({ id: 'e0', kind: 'hs', label: 'Duvardaki afiş', mesh: poster, reach: 2.2 });
  talkItem(b, 'edwards', npcs.edwards, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 6, z: 5.3, yaw: 0.3 }, exit: p => p.z > 6.25 });
}

/* ======================================================================
   KARAKOL (1935): telefon, dosya dolapları, harita
   ====================================================================== */
export function buildCountyPolice(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2, 3]]);
  const H = 3.2;
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6, h: H, door: 2, wall: M('#ffffff', { map: T.plaster('#6a6a5a', [3, 1]) }), holesE: [{ a: 2, b: 3.6, y0: 1.1, y1: 2.5 }] });
  b.window('z', 9, 2, 3.6, 1.1, 2.5, M('#2a2a2a'));
  const dw = M('#ffffff', { map: T.wood('#2a1a10') });
  b.box(2.0, 0.07, 1.0, 4.5, 0.78, 1.5, dw, { solid: true }); b.box(1.9, 0.74, 0.9, 4.5, 0.37, 1.5, dw);
  const report = b.box(0.32, 0.04, 0.42, 4.0, 0.84, 1.7, M('#c8b890'));
  const ledger = b.box(0.45, 0.06, 0.34, 5.1, 0.85, 1.6, M('#3a2a1a'));
  b.box(0.18, 0.2, 0.14, 5.3, 0.92, 1.2, M('#1a1a1a', { metalness: 0.5 })); b.cyl(0.02, 0.02, 0.22, 5.3, 1.1, 1.2, M('#1a1a1a'));
  for (let i = 0; i < 4; i++) b.box(0.6, 1.4, 0.5, 0.5, 0.7, 1 + i * 0.65, M('#4a4a40', { metalness: 0.4 }), { solid: true });
  b.box(1.8, 1.2, 0.04, 4.5, 2.0, 0.11, M('#ffffff', { map: T.picture('northmap', 128, 96, (g, w, h) => { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a5a7a'; g.lineWidth = 2; g.beginPath(); g.moveTo(20, 96); g.bezierCurveTo(30, 60, 50, 40, 60, 0); g.stroke(); g.fillStyle = '#7a1a1a'; g.beginPath(); g.arc(56, 18, 4, 0, 7); g.fill(); g.beginPath(); g.arc(34, 78, 4, 0, 7); g.fill(); g.strokeStyle = '#7a1a1a'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(34, 78); g.lineTo(56, 18); g.stroke(); g.fillStyle = '#2a2a2a'; g.font = '9px serif'; g.fillText('MOFFAT', 62, 20); g.fillText('LANCASTER', 40, 82); }) }));
  b.box(2.2, 0.08, 0.5, 6.5, 0.48, 5.5, dw); b.solid(5.4, 7.6, 5.2, 5.8);
  lampHang(b, 4.5, H - 0.6, 2.4, dark, false, 5);
  const npcs = {};
  npcs.vance = npc(b, 4.5, 0.65, 0, o.P.vance, { sit: true }); b.solid(4.2, 4.8, 0.35, 0.95);
  b.item({ id: 'p0', kind: 'hs', label: 'Kayıp ihbarı', mesh: report, reach: 2.0 });
  b.item({ id: 'p1', kind: 'hs', label: 'Gazete dağıtım kaydı', mesh: ledger, reach: 2.0 });
  talkItem(b, 'vance', npcs.vance, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 2, z: 5.3, yaw: -0.3 }, exit: p => p.z > 6.25 });
}

/* ======================================================================
   ROGERS'LARIN EVİ: kanal kenarında küçük oturma odası
   ====================================================================== */
export function buildRogersHouse(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 3]]);
  const H = 2.6;
  room(b, { x0: 0, x1: 6, z0: 0, z1: 5, h: H, door: 1.2, wall: M('#ffffff', { map: T.wallpaper('#5a4a3a', '#62523e', [2, 1]) }), holesW: [{ a: 1.6, b: 3.2, y0: 0.9, y1: 2.1 }] });
  b.window('z', 0, 1.6, 3.2, 0.9, 2.1, M('#2a1a12'));
  b.plane(4, 3, -1.2, 1.2, 2.4, M('#3a4a40', { emissive: '#1a2a24', emissiveIntensity: 0.4 }), { ry: Math.PI / 2, recv: false });
  // şömine ve kartpostallar
  b.box(1.4, 1.1, 0.4, 3.5, 0.55, 0.2, M('#3a3430'), { solid: true });
  b.box(1.7, 0.08, 0.5, 3.5, 1.14, 0.25, M('#ffffff', { map: T.wood('#3a2418') }));
  const cards = [];
  for (let i = 0; i < 6; i++) { const c = b.plane(0.14, 0.1, 2.9 + i * 0.22, 1.24, 0.3, M(['#d8c8a0', '#c8d0d8', '#e8dcc0'][i % 3]), { rx: -0.2 }); cards.push(c); }
  const fire = b.lamp(3.5, 0.4, 0.6, '#ff8a3a', 1.2, 3.5);
  b.sphere(0.15, 3.5, 0.25, 0.25, M('#ff7a2a', { emissive: '#ff5a10', emissiveIntensity: 2 }), { cast: false, sy: 0.6 });
  let ft = 0; b.anim.push(dt => { ft += dt; fire.intensity = 1.1 + Math.sin(ft * 9) * 0.25; });
  // koltuk: kapının önünü kapatmasın diye batı duvarına, şömineye dönük
  b.box(0.8, 0.5, 1.0, 0.75, 0.25, 2.2, M('#ffffff', { map: T.fabric('#4a3a3a') }), { solid: true });
  b.box(0.18, 0.55, 1.0, 0.35, 0.75, 2.2, M('#ffffff', { map: T.fabric('#4a3a3a') }));
  b.box(1.0, 0.06, 0.6, 4.4, 0.6, 3.2, M('#ffffff', { map: T.wood('#4a3424') }), { solid: true });
  b.lamp(1.4, 2.2, 1.4, '#ffd890', dark ? 1.6 : 0.4, 4);
  const npcs = {};
  npcs.rogers = npc(b, 3.2, 2.6, Math.PI * 1.1, o.P.rogers); b.solid(2.95, 3.45, 2.35, 2.85);
  b.item({ id: 'f0', kind: 'hs', label: 'Şöminenin üstündeki kartpostallar', mesh: cards[2], reach: 2.2 });
  talkItem(b, 'rogers', npcs.rogers, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 1.2, z: 4.4, yaw: -0.4 }, exit: p => p.z > 5.25 });
}

/* ======================================================================
   GRANGE: Mrs. Holt'un pansiyon salonu (körfeze bakan)
   ====================================================================== */
export function buildGrange(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[2, 2, 3]], '#6a706e');
  const H = 2.9;
  room(b, { x0: 0, x1: 7, z0: 0, z1: 5.5, h: H, door: 5.8, wall: M('#ffffff', { map: T.wallpaper('#5a6a5a', '#647464', [3, 1]) }), holesN: [{ a: 1.5, b: 4.5, y0: 0.7, y1: 2.4 }], floor: M('#ffffff', { map: T.fabric('#4a3a2a', [3, 2]) }) });
  b.window('x', 0, 1.5, 4.5, 0.7, 2.4, M('#e8e2d4'));
  b.plane(8, 4, 3, 1.4, -1.5, M('#8a949a', { emissive: '#6a747a', emissiveIntensity: 0.4 }), { recv: false });
  const dw = M('#ffffff', { map: T.wood('#4a3424') });
  b.cyl(0.6, 0.6, 0.06, 3, 0.72, 2.6, dw, { solid: true }); b.cyl(0.08, 0.1, 0.7, 3, 0.36, 2.6, dw);
  const album = b.box(0.36, 0.06, 0.28, 3.1, 0.78, 2.6, M('#5a1a1a', { roughness: 0.6 }));
  b.cyl(0.08, 0.06, 0.1, 2.7, 0.8, 2.4, M('#efe6d6'));
  b.box(1.0, 0.5, 0.8, 1.6, 0.25, 3.6, M('#ffffff', { map: T.fabric('#6a4a3a') }), { solid: true });
  b.box(1.2, 1.8, 0.4, 6.5, 0.9, 2.4, dw, { ry: Math.PI / 2, solid: true });
  lampHang(b, 3.2, H - 0.6, 2.6, dark, false, 4);
  const npcs = {};
  npcs.holt = npc(b, 1.6, 3.5, Math.PI, o.P.holt, { sit: true });
  b.item({ id: 'g0', kind: 'hs', label: 'Fotoğraf albümü', mesh: album, reach: 2.0 });
  talkItem(b, 'holt', npcs.holt, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 5.8, z: 4.8, yaw: 0.4 }, exit: p => p.z > 5.75 });
}

/* ======================================================================
   EDİNBURGH: anatomi bodrumu (laboratuvar paneli bunun üstünde açılır)
   ====================================================================== */
export function buildAnatomy(scene, o) {
  const b = new Builder();
  inside(b, scene, o, [], '#2a2c2e');
  scene.fog = new THREE.Fog('#0a0b0c', 8, 24);
  const H = 3.4;
  room(b, { x0: 0, x1: 10, z0: 0, z1: 7, h: H, door: 5, wall: M('#ffffff', { map: T.tiles('#c8c4b8', '#bcb8ac', [8, 3]), roughness: 0.75 }), floor: M('#ffffff', { map: T.tiles('#5a5a56', '#4e4e4a', [8, 6]), roughness: 0.6 }) });
  const marble = M('#e8e6e0', { roughness: 0.25 }), sheet = M('#d8d8d0', { roughness: 1 });
  [[2.5, 2.5], [5, 2.5], [7.5, 2.5]].forEach(([x, z], i) => {
    b.box(2.2, 0.1, 0.9, x, 0.9, z, marble, { solid: true }); b.cyl(0.12, 0.16, 0.85, x, 0.43, z, M('#6a6a68', { metalness: 0.5 }));
    const s = b.box(1.8, 0.2, 0.7, x, 1.05, z, sheet); s.scale.y = 0.8 + i * 0.2;
  });
  // fotoğraf makinesi ve ışık kutusu (çakıştırma)
  b.cyl(0.02, 0.02, 1.4, 8.5, 0.7, 5.6, M('#1a1a1a')); b.box(0.35, 0.3, 0.45, 8.5, 1.5, 5.6, M('#1a1a1a', { metalness: 0.4 }));
  b.cyl(0.08, 0.08, 0.2, 8.5, 1.5, 5.3, M('#2a2a2a', { metalness: 0.6 }), { rx: Math.PI / 2 });
  b.box(1.2, 0.9, 0.1, 6.4, 1.6, 6.85, M('#f4f0e0', { emissive: '#f0e8d0', emissiveIntensity: 0.8 }), { cast: false });
  b.plane(0.5, 0.65, 6.1, 1.6, 6.79, M('#ffffff', { map: T.picture('skullneg', 64, 84, (g, w, h) => { g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#d8d8d0'; g.beginPath(); g.ellipse(32, 36, 20, 26, 0, 0, 7); g.fill(); g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(24, 34, 5, 0, 7); g.arc(40, 34, 5, 0, 7); g.fill(); }), transparent: true, opacity: 0.85 }), { ry: Math.PI });
  b.plane(0.5, 0.65, 6.7, 1.6, 6.79, M('#ffffff', { map: T.picture('portneg', 64, 84, (g, w, h) => { g.fillStyle = '#6a5a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8b8a0'; g.beginPath(); g.ellipse(32, 38, 18, 24, 0, 0, 7); g.fill(); g.fillStyle = '#2a1a10'; g.fillRect(14, 10, 36, 14); }), transparent: true, opacity: 0.85 }), { ry: Math.PI });
  for (let i = 0; i < 3; i++) { b.cyl(0.06, 0.08, 0.3, 1 + i * 0.3, 1.05, 6.5, M('#2a2a2a', { metalness: 0.6 })); }
  b.box(2.4, 0.07, 0.6, 1.4, 0.9, 6.5, M('#4a3a2a'), { solid: true });
  for (let i = 0; i < 6; i++) b.cyl(0.05, 0.05, 0.16, 2.2 + i * 0.14, 1.02, 6.6, M('#d8eaf0', { transparent: true, opacity: 0.6 }));
  [[2.5, 2.5], [7.5, 2.5]].forEach(([x, z]) => { b.cyl(0.25, 0.4, 0.3, x, 2.9, z, M('#2a2a2a', { metalness: 0.5 })); b.lamp(x, 2.7, z, '#e8f0ff', 2.5, 7); });
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, spawn: { x: 5, z: 6.2, yaw: 0 }, exit: p => p.z > 7.25 });
}
