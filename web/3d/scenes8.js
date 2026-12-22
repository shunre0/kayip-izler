// Vaka 7 (Londra, 1892): Lambeth, Thames'in güney yakası. Granit rıhtım, kara nehir, Westminster Köprüsü,
// karşıda Parlamento ve ışıklı saat kulesi; isli sıra evler, meyhane, müzikhol, fayton. İç mekanlar:
// Stamford Sokağı'ndaki oda, Matilda'nın pansiyonu, Crane'in odası, sahne arkası, meyhane, eczane,
// Harley Sokağı muayenehanesi, Lambeth karakolu, bakanlık laboratuvarı.
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T, person, rain } from './kit.js';
import { environment } from './scenes.js';
import { sign, paper, room, lampHang } from './scenes3.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const talkItem = (b, k, g, P, reach = 2.4) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, npc: g, reach });

function sootSky(b, night) {
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#05050a' : '#4a4640'); o.material.uniforms.bot.value.set(night ? '#1e1a1c' : '#8a8274'); }
    if (o.isDirectionalLight) o.intensity *= night ? 0.5 : 0.4;
  });
}
export function gasLamp(b, x, z, night, light) {
  const iron = M('#0e0f10', { metalness: 0.6, roughness: 0.5 });
  b.cyl(0.05, 0.09, 3.2, x, 1.6, z, iron, { solid: true });
  b.box(0.3, 0.45, 0.3, x, 3.45, z, M('#ffe2a0', { emissive: night ? '#ffb850' : '#000', emissiveIntensity: night ? 2 : 0, transparent: true, opacity: 0.8 }), { cast: false });
  b.cyl(0.02, 0.22, 0.2, x, 3.78, z, iron);
  if (night && light) b.lamp(x, 3.3, z, '#ffb860', 8, 10);
}
/* isli sıra ev, altta dükkân cephesi (ön yüz +z, bina z<zf) */
export function sootRow(b, x, zf, w, h, o = {}) {
  const d = 7, cz = zf - d / 2;
  const brick = M('#ffffff', { map: T.brick(o.brick || '#3a2c26', [w / 2.2, h / 2.2]), roughness: 1 });
  b.box(w, h, d, x, h / 2, cz, brick, { solid: true });
  b.box(w + 0.3, 0.3, 0.4, x, h, zf + 0.05, M('#2a2622'));
  for (let k = 0; k < 3; k++) b.box(0.7, 1.4 + k * 0.2, 0.6, x - w / 2 + 0.6 + k * (w - 1.2) / 2, h + 0.7, cz, brick);
  const doorX = x + (o.doorOff || 0);
  // dükkân cephesi
  if (o.shop) {
    const sx = x + (o.shopOff || 0);
    b.box(3.2, 2.4, 0.1, sx, 1.2, zf + 0.05, M('#2a1a12'));
    b.box(2.8, 1.6, 0.05, sx, 1.35, zf + 0.1, M(o.lit ? '#ffcf80' : '#1a1c20', o.lit ? { emissive: '#ff9a30', emissiveIntensity: 0.7 } : { roughness: 0.1 }), { cast: false });
    b.box(3.4, 0.5, 0.15, sx, 2.6, zf + 0.12, sign(o.shop, 3.4, 0.5, o.shopBg || '#1a2a1a', o.shopFg || '#e8d8a0'));
  }
  const doorMesh = b.box(1.0, 2.2, 0.08, doorX, 1.1, zf + 0.03, M('#ffffff', { map: T.wood(o.door || '#141210') }));
  b.box(1.3, 0.12, 0.25, doorX, 2.3, zf + 0.12, M('#5a5248'));
  if (o.number) b.box(0.3, 0.2, 0.02, doorX, 2.55, zf + 0.06, sign(o.number, 0.3, 0.2, '#d8d0b8', '#1a1a1a'));
  for (let wx = -w / 2 + 0.9; wx <= w / 2 - 0.8; wx += 1.6) for (let fl = 1; fl < 3; fl++) {
    const y = 1.6 + fl * 2.6; if (y > h - 0.8) continue;
    if (o.clearDoor && fl === 1 && Math.abs(x + wx - doorX) < 1.3) continue;   // kapı üstündeki levhaya yer aç
    const on = o.lit && Math.random() < 0.45;
    b.box(0.8, 1.3, 0.05, x + wx, y, zf + 0.03, M(on ? '#ffc070' : '#101216', on ? { emissive: '#ff9a30', emissiveIntensity: 0.9 } : { roughness: 0.2 }), { cast: false });
    b.box(0.95, 0.1, 0.18, x + wx, y - 0.7, zf + 0.08, M('#4a4640'), { cast: false });
  }
  if (o.sign) b.box(o.signW || 2.4, 0.42, 0.06, doorX, 3.0, zf + 0.06, sign(o.sign, o.signW || 2.4, 0.42, o.signBg || '#1a1a1a', o.signFg || '#e8d8b0'));
  return { doorX, doorZ: zf + 0.6, doorMesh };
}

/* ======================================================================
   LAMBETH RIHTIMI (harita yerine)
   ====================================================================== */
export function buildLambeth(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: -10, sunZ: 30, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 17 || o.hour < 8;
  sootSky(b, night);
  scene.fog = new THREE.Fog(night ? '#1a1820' : '#6e685e', night ? 6 : 4, night ? 34 : 44);
  // ıslak arnavut kaldırımı, rıhtım kaldırımı
  b.plane(110, 30, 0, -0.01, -4, M('#ffffff', { map: T.tiles('#2e2c2a', '#282624', [90, 25]), roughness: 0.25, metalness: 0.2 }), { rx: -Math.PI / 2 });
  b.plane(110, 4, 0, 0.0, 6.5, M('#ffffff', { map: T.tiles('#5a5650', '#524e48', [55, 2]), roughness: 0.6 }), { rx: -Math.PI / 2 });
  // granit rıhtım duvarı ve nehir
  const granite = M('#ffffff', { map: T.brick('#5e5c58', [30, 1]), roughness: 0.9 });
  b.box(110, 1.0, 0.6, 0, 0.5, 8.8, granite, { cast: false }); b.solid(-55, 55, 8.5, 9.1);
  b.box(110, 6, 0.6, 0, -3, 9.2, granite, { cast: false });
  const riverGeo = new THREE.PlaneGeometry(200, 60, 70, 24); riverGeo.rotateX(-Math.PI / 2);
  const river = new THREE.Mesh(riverGeo, M(night ? '#06080a' : '#15181a', { roughness: 0.3, metalness: 0.25, flatShading: true })); river.position.set(0, -2.6, 38); b.add(river);
  const rv = riverGeo.attributes.position, rb = Float32Array.from(rv.array);
  let rt = 0; b.anim.push(dt => { rt += dt; for (let i = 0; i < rv.count; i++) rv.array[i * 3 + 1] = Math.sin(rb[i * 3] * 0.2 - rt * 0.9) * 0.12 + Math.sin(rb[i * 3 + 2] * 0.35 + rt * 1.2) * 0.1; rv.needsUpdate = true; riverGeo.computeVertexNormals(); });
  // nehirde ışık yansımaları
  if (night) for (let i = 0; i < 14; i++) b.plane(rnd(0.1, 0.25), rnd(2, 6), rnd(-40, 40), -2.45, rnd(14, 40), new THREE.MeshBasicMaterial({ color: '#ffb860', transparent: true, opacity: 0.25, depthWrite: false }), { rx: -Math.PI / 2, recv: false });
  // Westminster Köprüsü (batı): kemerli, lambalı
  const bridgeS = M('#ffffff', { map: T.brick('#4a4844', [8, 1]), roughness: 0.9 });
  b.box(10, 1.2, 60, -30, 0.2, 40, bridgeS, { cast: false });
  for (let z = 14; z <= 66; z += 9) { const a = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.5, 6, 14, Math.PI), M('#3a3836')); a.position.set(-30, -2.6, z); a.rotation.y = Math.PI / 2; a.scale.set(1, 0.7, 1); b.add(a); }
  [-34.6, -25.4].forEach(x => { b.box(0.5, 1.0, 60, x, 1.2, 40, M('#2a3a32', { metalness: 0.3 })); for (let z = 12; z <= 68; z += 8) gasLamp(b, x, z, night, false); });
  // karşı yaka: Parlamento ve saat kulesi silüeti
  const parl = M('#3a3428', { roughness: 1 });
  b.box(70, 14, 8, -10, 7, 74, parl, { cast: false });
  for (let x = -44; x <= 24; x += 4) b.box(0.8, 4, 0.8, x, 16, 70, parl, { cast: false });
  b.box(6, 40, 6, -36, 20, 72, parl, { cast: false }); b.cyl(0.1, 4.2, 9, -36, 44.5, 72, parl, { seg: 4, cast: false });
  const clk = T.picture('bigclk', 128, 128, (g, w, h) => { g.fillStyle = '#f0e2b0'; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.strokeStyle = '#2a1a10'; g.lineWidth = 5; g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 22); g.moveTo(64, 64); g.lineTo(88, 88); g.stroke(); });
  b.plane(4.6, 4.6, -36, 34, 68.9, M('#ffffff', { map: clk, emissive: night ? '#ffd890' : '#000', emissiveIntensity: night ? 0.9 : 0 }), { recv: false, ry: Math.PI });
  b.box(30, 22, 8, 30, 11, 76, parl, { cast: false });
  for (let i = 0; i < 26; i++) b.box(0.6, 0.9, 0.05, rnd(-44, 40), rnd(3, 13), 69.9, M('#ffc070', { emissive: '#ff9a30', emissiveIntensity: night ? 1.2 : 0.2 }), { cast: false });

  // GÜNEY: isli sıra evler, dükkânlar, müzikhol, meyhane
  const doors = {};
  const ZF = -11;
  doors.stamford = sootRow(b, -18, ZF, 7, 9, { number: '118', lit: night });
  doors.clover = sootRow(b, -10.5, ZF, 7, 8.5, { number: '27', lit: night, brick: '#42332c', shop: 'PAWNBROKER', shopOff: 1.6, doorOff: -2.4 });
  doors.lodging = sootRow(b, -3, ZF, 7, 9.5, { number: '103', lit: true, brick: '#3a302a', door: '#2a1a12' });
  // müzikhol: süslü cephe, ampul dizisi
  const mh = M('#ffffff', { map: T.plaster('#6a4a3a', [4, 3]) });
  b.box(11, 11, 8, 7, 5.5, ZF - 4, mh, { solid: true });
  b.box(11.4, 1.0, 0.6, 7, 11.2, ZF + 0.1, M('#c8a060', { metalness: 0.4 }));
  b.box(8, 1.0, 0.1, 7, 6.2, ZF + 0.08, sign('CANTERBURY MUSIC HALL', 8, 1.0, '#3a1018', '#f0d080'));
  b.box(9, 0.15, 2.4, 7, 3.6, ZF + 1.2, M('#1a1a1a', { metalness: 0.4 }));
  const bulbs = [];
  for (let i = 0; i < 22; i++) bulbs.push(b.sphere(0.07, 2.7 + i * 0.41, 3.5, ZF + 2.38, M('#ffe0a0', { emissive: '#ffc060', emissiveIntensity: 2 }), { cast: false }));
  let bt = 0; b.anim.push(dt => { bt += dt; bulbs.forEach((m, i) => { m.material.emissiveIntensity = (Math.floor(bt * 3) + i) % 3 === 0 ? 0.3 : 2; }); });
  b.lamp(7, 3, ZF + 2, '#ffc070', night ? 9 : 2, 9);
  b.box(2.2, 2.8, 0.08, 7, 1.4, ZF + 0.03, M('#3a1018'));
  for (let i = 0; i < 3; i++) b.box(1.0, 1.4, 0.04, 3.5 + i * 3.5 * (i === 1 ? 0 : 1), 1.3, ZF + 0.07, M('#ffffff', { map: T.picture('mhp' + i, 64, 96, (g, w, h) => { g.fillStyle = ['#d8c090', '#c8a0a0', '#a0b0c0'][i]; g.fillRect(0, 0, w, h); g.fillStyle = '#4a1a1a'; g.font = 'bold 11px serif'; g.fillText('TONIGHT', 8, 18); g.font = '9px serif'; g.fillText(['Miss Lou', 'The Great', 'Comic'][i], 8, 40); g.fillText(['Harper', 'Vance', 'Songs'][i], 10, 54); }) }), { cast: false });
  doors.musichall = { doorX: 7, doorZ: ZF + 0.8 };
  doors.pub = sootRow(b, 17, ZF, 7, 8.5, { lit: true, brick: '#3a2a22', shop: 'THE HOOP & GRAPES', shopOff: -1.3, doorOff: 2.0, shopBg: '#3a1a10', shopFg: '#f0d080', door: '#5a2414' });
  // meyhane kapısı: pirinç tokmak, üstte fener
  b.box(0.08, 0.08, 0.06, doors.pub.doorX + 0.35, 1.1, ZF + 0.1, M('#c8a040', { metalness: 0.8, roughness: 0.3 }));
  b.box(0.22, 0.3, 0.22, doors.pub.doorX - 0.85, 2.3, ZF + 0.25, M('#ffd890', { emissive: '#ffb050', emissiveIntensity: 1.2 }), { cast: false });
  doors.police = sootRow(b, 25, ZF, 7, 9, { lit: night, brick: '#4a3a30', sign: 'POLICE', signW: 1.4, door: '#14141c', clearDoor: 1 });
  [-1.15, 1.15].forEach(k => {   // mavi lambalar kapının iki yanında, yazıyı kesmesin
    b.box(0.05, 0.05, 0.35, doors.police.doorX + k, 2.55, ZF + 0.18, M('#1a1a1a'));
    b.box(0.26, 0.34, 0.26, doors.police.doorX + k, 2.55, ZF + 0.4, M('#4a7aff', { emissive: '#3060ff', emissiveIntensity: night ? 2 : 0.5, transparent: true, opacity: 0.9 }), { cast: false });
  });
  sootRow(b, -26, ZF, 7, 8.5, { lit: night, brick: '#3e3028', shop: 'GIN', shopBg: '#2a2a10' });
  sootRow(b, 33, ZF, 8, 9, { lit: night, brick: '#40322a' });
  b.solid(-55, 55, ZF - 0.5, ZF - 0.2);
  // uçlar: batıda köprüye çıkış, doğuda karanlık ara sokak
  b.solid(-26, -25, ZF, 8.5); b.solid(38, 38.5, ZF, 8.5);
  b.box(0.5, 4, 20, 38.5, 2, -2, M('#1a1816'));
  // fayton (Harley Sokağı) ve köprü üzerinden geçiş
  const cab = new THREE.Group(); cab.position.set(-20, 0, 0);
  const black = M('#141414', { roughness: 0.4 });
  b.box(1.4, 1.5, 1.2, 0, 1.4, 0, black, { parent: cab }); b.box(1.5, 0.1, 1.3, 0, 2.2, 0, black, { parent: cab });
  [0.7, -0.7].forEach(z => { const w = b.cyl(0.8, 0.8, 0.06, 0, 0.8, z, M('#2a1a12'), { parent: cab }); w.rotation.x = Math.PI / 2; });
  b.box(1.4, 0.6, 0.5, 2.4, 1.25, 0, M('#2a2018', { roughness: 0.8 }), { parent: cab });
  [[2.0, 0.15], [2.0, -0.15], [2.8, 0.15], [2.8, -0.15]].forEach(([x, z]) => b.box(0.12, 0.95, 0.12, x, 0.48, z, M('#2a2018'), { parent: cab }));
  b.add(cab); b.solid(-21, -17, -0.8, 0.8);
  gasLamp(b, -14, 7.5, night, true); gasLamp(b, -4, -8.4, night, !o.mobile); gasLamp(b, 4, 7.5, night, true); gasLamp(b, 14, -8.4, night, !o.mobile); gasLamp(b, 24, 7.5, night, true); gasLamp(b, 33, -8.4, night, !o.mobile);
  // köprü başı: iki direkli tek pano, köprünün iki durağı altında ayrı levhalar
  const bx = -24.6, bz = 5.2;
  [bz - 1.75, bz + 1.75].forEach(z => b.box(0.14, 3.0, 0.14, bx, 1.5, z, M('#2a2a2a', { metalness: 0.4 }), { solid: true }));
  b.box(0.06, 1.9, 3.5, bx - 0.04, 1.75, bz, M('#1a2a22'));
  b.box(3.3, 0.5, 0.05, bx + 0.01, 2.4, bz, sign('WESTMINSTER KÖPRÜSÜ →', 3.3, 0.5, '#1a2a22', '#e8e0c8'), { ry: Math.PI / 2 });
  // sis ve çiseleyen yağmur
  const rn = rain([{ x0: -26, x1: 38, z0: -10, z1: 9 }], o.mobile ? 300 : 800);
  b.add(rn.obj); b.anim.push(rn.update);
  const mistM = new THREE.MeshBasicMaterial({ color: night ? '#3a3638' : '#a8a296', transparent: true, opacity: 0.08, depthWrite: false });
  const mists = []; for (let i = 0; i < 10; i++) mists.push(b.plane(rnd(14, 22), rnd(5, 8), rnd(-26, 38), 0.08 + i * 0.03, rnd(-8, 20), mistM, { rx: -Math.PI / 2, recv: false }));
  b.anim.push(dt => mists.forEach((m, i) => { m.position.x -= dt * (0.25 + i * 0.03); if (m.position.x < -30) m.position.x = 40; }));

  const L = (id, label, pos, r = 0.7, reach = 2.6) => b.item({ id, kind: 'place', label, pos: new THREE.Vector3(pos[0], 1.2, pos[1]), r, reach });
  const overDoor = d => ({ x: d.doorX, y: 3.05, z: ZF + 0.08, ry: 0, mount: 1, w: 1.9, h: 0.5, click: 1 });   // kapının tam üstünde, numaranın üstü
  L('stamford', 'Stamford Sokağı 118\'e gir', [doors.stamford.doorX, ZF + 0.3]).sign = overDoor(doors.stamford);
  L('clover', 'Lambeth Yolu 27\'ye gir (Matilda\'nın pansiyonu)', [doors.clover.doorX, ZF + 0.3]).sign = overDoor(doors.clover);
  L('lodging', 'Lambeth Palace Yolu 103\'e gir (Crane)', [doors.lodging.doorX, ZF + 0.3]).sign = overDoor(doors.lodging);
  L('musichall', 'Müzikholün sahne kapısından gir', [7, ZF + 0.3], 0.9);
  b.item({ id: 'pub', kind: 'place', label: 'Meyhaneye gir', pos: new THREE.Vector3(doors.pub.doorX, 1.2, ZF + 0.3), mesh: doors.pub.doorMesh, reach: 2.6, sign: { x: doors.pub.doorX, y: 3.0, z: ZF + 0.08, ry: 0, mount: 1, w: 1.7, h: 0.48, click: 1 } });   // kapının kendisi tıklanır
  L('police', 'Karakola gir', [doors.police.doorX, ZF + 0.3]).sign = { x: doors.police.doorX, y: 3.55, z: ZF + 0.08, ry: 0, mount: 1, w: 1.8, h: 0.5, click: 1 };   // POLICE yazısının hemen üstünde, aynı bina
  // panonun altında yan yana iki levha (doğudan gelene göre: sol eczane, sağ laboratuvar)
  L('pharmacy', 'Köprüden karşıya geç: Parliament Sokağı eczanesi', [bx + 0.1, bz + 0.85], 0.6).sign = { x: bx + 0.03, y: 1.45, z: bz + 0.85, ry: Math.PI / 2, mount: 1, w: 1.55, h: 0.62, click: 1 };
  L('lab', 'Köprüden karşıya geç: bakanlık laboratuvarı', [bx + 0.1, bz - 0.85], 0.6).sign = { x: bx + 0.03, y: 1.45, z: bz - 0.85, ry: Math.PI / 2, mount: 1, w: 1.55, h: 0.62, click: 1 };
  // fayton kuzeyde, atın önünde kendi direkli levhası
  L('surgery', 'Faytona bin: Harley Sokağı (Dr. Broadwood)', [-20, 0], 1.0, 3).sign = { x: -16.1, y: 1.4, z: 0.9, ry: Math.PI / 2, post: 1, click: 1 };
  b.item({ id: 'acc', kind: 'acc', label: 'Müfettiş Tolley\'e raporu sun', pos: new THREE.Vector3(doors.police.doorX + 2.0, 1.35, ZF + 0.12), r: 0.3, reach: 2.6, sign: { x: doors.police.doorX + 2.0, y: 1.95, z: ZF + 0.08, ry: 0, mount: 1, w: 1.5, h: 0.6, click: 1 } });   // duvara çakılı ilan levhası, tıklanınca rapor
  b.item({ id: 'home', kind: 'goHome', label: 'Kiralık arabaya bin, eve dön', pos: new THREE.Vector3(35, 1.2, 5), r: 0.6, reach: 2.6 });
  b.box(1.4, 0.35, 0.05, 35, 2.1, 5.5, sign('CAB STAND', 1.4, 0.35, '#1a1a1a', '#e8e0c8')); b.cyl(0.05, 0.05, 2.0, 35, 1.0, 5.5, M('#2a2a2a'));
  scene.add(b.g);
  const at = d => ({ x: d.doorX, z: ZF + 2.2, yaw: Math.PI });
  const bridge = { x: -21.5, z: 5, yaw: -Math.PI / 2 };
  const spawnAt = { stamford: at(doors.stamford), clover: at(doors.clover), lodging: at(doors.lodging), musichall: at(doors.musichall), pub: at(doors.pub), police: at(doors.police), pharmacy: bridge, lab: bridge, surgery: { x: -15.2, z: 2.2, yaw: -Math.PI / 2 - 0.3 } };
  return Object.assign(b, { api: {}, dark: night, spawn: { x: -16, z: 5, yaw: -Math.PI / 2 }, spawnAt, exit: () => false });
}

/* ---------------- iç mekanlar ---------------- */
function inside(b, scene, o, fill, fog = '#3a3632') {
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false, fill });
  sootSky(b, o.hour < 8 || o.hour >= 17);
  const dark = sky.night || o.hour >= 17 || o.hour < 8;
  scene.fog = new THREE.Fog(dark ? '#0a0908' : fog, 8, 24);
  return dark;
}
const wood = c => M('#ffffff', { map: T.wood(c) });

export function buildStamford(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 2]]);
  room(b, { x0: 0, x1: 6, z0: 0, z1: 5, h: 2.6, door: 5, wall: M('#ffffff', { map: T.wallpaper('#4a3a3a', '#523e3e', [2, 1]) }), holesW: [{ a: 1.5, b: 2.8, y0: 0.9, y1: 2.1 }] });
  b.window('z', 0, 1.5, 2.8, 0.9, 2.1, M('#2a1a12'));
  [[1.6, 0.9], [4.0, 0.9]].forEach(([x, z], i) => { b.box(0.9, 0.45, 1.8, x, 0.3, z + 0.2, M('#ffffff', { map: T.fabric(i ? '#b8a898' : '#c8b8a8') }), { solid: true }); b.box(0.9, 0.8, 0.06, x, 0.6, z - 0.7, wood('#3a2418')); });
  b.box(0.5, 0.6, 0.4, 2.8, 0.3, 0.3, wood('#3a2418'), { solid: true });
  const bed = b.box(0.8, 0.05, 1.6, 1.6, 0.56, 1.1, M('#d8c8b8', { roughness: 1 }));
  [2.7, 2.9].forEach(x => b.cyl(0.035, 0.03, 0.1, x, 0.65, 0.3, M('#d8eaf0', { transparent: true, opacity: 0.6 })));
  const caps = b.box(0.04, 0.02, 0.03, 3.2, 0.02, 2.5, M('#c8b870', { roughness: 0.3 }));
  b.lamp(3, 2.0, 2.5, '#ffd890', dark ? 1.4 : 0.3, 4);
  const npcs = {};
  npcs.comber = npc(b, 5.4, 2.4, -Math.PI * 0.6, o.P.comber); b.solid(5.15, 5.65, 2.15, 2.65);
  b.item({ id: 't0', kind: 'hs', label: 'İki yatak', mesh: bed, reach: 2.2 });
  b.item({ id: 't1', kind: 'hs', label: 'Yatağın altındaki parlak şey', mesh: caps, reach: 1.8, hidden: true });
  talkItem(b, 'comber', npcs.comber, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4.6, z: 4.5, yaw: 0.35 }, exit: p => p.z > 5.25 });
}

export function buildCloverRoom(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3.8, 2.6, 1.4]]);
  room(b, { x0: 0, x1: 6.5, z0: 0, z1: 5, h: 2.7, door: 1.2, wall: M('#ffffff', { map: T.wallpaper('#3a4038', '#42483e', [2, 1]) }) });
  b.box(1.4, 1.0, 0.4, 3.5, 0.5, 0.2, M('#2a2622'), { solid: true }); b.box(1.6, 0.07, 0.5, 3.5, 1.04, 0.25, wood('#3a2418'));
  const cert = b.box(0.3, 0.4, 0.02, 3.5, 1.3, 0.12, M('#e8dcc0'));
  b.box(1.0, 0.45, 1.9, 5.6, 0.3, 2.2, M('#ffffff', { map: T.fabric('#8a6a5a') }), { solid: true });
  const trunk = b.box(0.9, 0.5, 0.55, 1.3, 0.25, 0.5, M('#4a3020', { roughness: 0.7 }), { solid: true });
  b.box(0.92, 0.04, 0.57, 1.3, 0.5, 0.5, M('#8a6a3a', { metalness: 0.5 }));
  b.lamp(3, 2.0, 2.5, '#ffd890', dark ? 1.6 : 0.4, 4);
  const npcs = {};
  npcs.phelps = npc(b, 2.6, 3.0, Math.PI * 0.9, o.P.phelps); b.solid(2.35, 2.85, 2.75, 3.25);
  b.item({ id: 'c0', kind: 'hs', label: 'Şöminenin üstündeki belge', mesh: cert, reach: 2.0 });
  b.item({ id: 'c1', kind: 'hs', label: 'Matilda\'nın sandığı', mesh: trunk, reach: 2.0, hidden: true });
  talkItem(b, 'phelps', npcs.phelps, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 1.2, z: 4.5, yaw: -0.5 }, exit: p => p.z > 5.25 });
}

export function buildCraneRoom(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3.4, 2.2, 3.8]]);   // dolgu ışığı tavanda, Crane'in yüzünün dibinde değil
  room(b, { x0: 0, x1: 6, z0: 0, z1: 5, h: 2.8, door: 5, wall: M('#ffffff', { map: T.wallpaper('#2a3040', '#323848', [2, 1]) }), holesN: [{ a: 1.4, b: 2.8, y0: 0.9, y1: 2.3 }] });
  b.window('x', 0, 1.4, 2.8, 0.9, 2.3, M('#2a1a12'));
  b.box(1.4, 0.07, 0.7, 1.4, 0.76, 3.6, wood('#2a1a10'), { solid: true }); b.box(1.3, 0.72, 0.6, 1.4, 0.36, 3.6, wood('#2a1a10'));
  const book = b.box(0.18, 0.04, 0.24, 1.2, 0.81, 3.6, M('#3a1a10', { roughness: 0.6 }));
  for (let i = 0; i < 4; i++) b.box(0.2, 0.02, 0.28, 1.6 + (i % 2) * 0.05, 0.8 + i * 0.02, 3.5, M('#e8dcc0'));
  const ward = b.box(1.2, 2.0, 0.5, 5.6, 1.0, 1.0, wood('#2a1a10'), { solid: true, ry: Math.PI / 2 });
  b.box(0.9, 0.45, 1.9, 5.45, 0.3, 2.75, M('#ffffff', { map: T.fabric('#3a3a4a') }), { solid: true });   // yatak doğu duvarında, oda ortası açık
  b.cyl(0.12, 0.13, 0.2, 1.95, 0.92, 3.8, M('#121212')); b.cyl(0.22, 0.22, 0.02, 1.95, 0.81, 3.8, M('#121212'));   // silindir şapka masanın üstünde
  b.lamp(1.4, 1.2, 3.6, '#ffd890', dark ? 1.8 : 0.5, 4);
  const npcs = {};
  npcs.crane = npc(b, 3.2, 2.2, Math.PI * 0.75, o.P.crane); b.solid(2.95, 3.45, 1.95, 2.45);
  b.item({ id: 'l0', kind: 'hs', label: 'Dolabın içi', mesh: ward, reach: 2.2 });
  b.item({ id: 'l1', kind: 'hs', label: 'Masadaki not defteri', mesh: book, reach: 1.8, hidden: true });
  talkItem(b, 'crane', npcs.crane, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 5, z: 4.5, yaw: 0.5 }, exit: p => p.z > 5.25 });
}

export function buildBackstage(scene, o) {
  const b = new Builder();
  inside(b, scene, o, []);
  scene.fog = new THREE.Fog('#0a0608', 8, 22);
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6, h: 4, door: 7.5, wall: M('#ffffff', { map: T.wood('#3a2420', [3, 1]) }) });
  // sahne perdesi ve ışıkları (kuzey)
  b.box(6, 3.6, 0.1, 3.5, 1.8, 0.2, M('#7a1020', { roughness: 0.9 }));
  for (let i = 0; i < 12; i++) b.box(0.08, 3.6, 0.14, 0.7 + i * 0.5, 1.8, 0.28, M('#5a0a18', { roughness: 1 }), { cast: false });
  b.lamp(3.5, 3, 1.2, '#ffd080', 4, 7);
  // makyaj aynası, ampuller
  b.box(1.4, 0.06, 0.5, 7.6, 0.8, 1.0, wood('#4a3020'), { solid: true });
  b.box(1.0, 0.8, 0.04, 7.6, 1.6, 0.78, M('#8a9094', { roughness: 0.45, metalness: 0.2 }));
  for (let i = 0; i < 6; i++) b.sphere(0.04, 7.1 + i * 0.2, 2.05, 0.8, M('#e8d0a8', { emissive: '#ffc880', emissiveIntensity: 0.45 }), { cast: false });
  b.lamp(7.6, 3.3, 2.6, '#ffe0b0', 0.7, 4);   // tavanda, kısık: yüze ve arkadan göz kamaştırmasın
  // kostüm askısı
  b.box(0.05, 0.05, 2.4, 0.6, 1.8, 3.5, M('#2a2a2a'));
  ['#6a2a3a', '#2a3a6a', '#c8a040', '#3a5a3a', '#8a2a2a'].forEach((c, i) => b.box(0.06, 1.0, 0.4, 0.6, 1.25, 2.5 + i * 0.45, M(c, { roughness: 1 })));
  // kapının yanında gösteri afişi
  const poster = b.box(0.04, 1.2, 0.8, 8.96, 1.5, 4.4, M('#ffffff', { map: T.picture('mhp0', 64, 96, (g, w, h) => { g.fillStyle = '#d8c090'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a1a1a'; g.font = 'bold 11px serif'; g.fillText('TONIGHT', 8, 18); g.font = '9px serif'; g.fillText('Miss Lou', 8, 40); g.fillText('Harper', 10, 54); }) }), { cast: false });
  b.item({ id: 'm0', kind: 'hs', label: 'Kapıdaki afiş', mesh: poster, reach: 2.2 });
  const npcs = {};
  npcs.lou = npc(b, 7.4, 1.8, 0, o.P.lou); b.solid(7.15, 7.65, 1.55, 2.05);
  talkItem(b, 'lou', npcs.lou, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, npcs, spawn: { x: 7.5, z: 5.4, yaw: 0.2 }, exit: p => p.z > 6.25 });
}

export function buildPub(scene, o) {
  const b = new Builder();
  inside(b, scene, o, []);
  scene.fog = new THREE.Fog('#100a06', 8, 22);
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6, h: 3, door: 2, wall: M('#ffffff', { map: T.wood('#3a2416', [3, 1]) }), floor: M('#ffffff', { map: T.dirt('#6a5a40', [4, 3]) }) });
  b.box(6, 1.1, 0.7, 5, 0.55, 1.2, wood('#2a1a10'), { solid: true }); b.box(6, 0.06, 0.8, 5, 1.12, 1.2, M('#4a2a18', { roughness: 0.3 }));
  for (let i = 0; i < 4; i++) { b.cyl(0.04, 0.04, 0.4, 3.5 + i * 0.6, 1.35, 1.0, M('#c8a040', { metalness: 0.8 })); }
  for (let s = 0; s < 3; s++) for (let i = 0; i < 12; i++) b.cyl(0.04, 0.04, 0.25, 2.4 + i * 0.45, 1.6 + s * 0.4, 0.2, M(['#2a4a2a', '#5a3a1a', '#8a2a1a', '#c8c0a0'][(i + s) % 4], { roughness: 0.2, transparent: true, opacity: 0.85 }), { cast: false });
  [[2, 4], [5, 4.4], [7.6, 4]].forEach(([x, z]) => { b.cyl(0.5, 0.5, 0.05, x, 0.74, z, wood('#3a2418'), { solid: true }); b.cyl(0.06, 0.08, 0.72, x, 0.36, z, wood('#2a1a10')); b.cyl(0.05, 0.04, 0.14, x + 0.15, 0.84, z, M('#c8a040', { transparent: true, opacity: 0.8 })); });
  [[2, 3], [5, 3], [7.6, 3]].forEach(([x, z]) => b.lamp(x, 2.4, z, '#ffb860', 2.5, 5));
  person(b, 5, 0.45, 0, { skin: '#d8a888', hair: '#2a1a10', cloth: '#ececec', mous: 1 });
  const npcs = {};
  npcs.haines = npc(b, 7.6, 4.8, Math.PI, o.P.haines, { sit: true });
  talkItem(b, 'haines', npcs.haines, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, npcs, spawn: { x: 2, z: 5.4, yaw: -0.6 }, exit: p => p.z > 6.25 });
}

export function buildChemist(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 4]]);
  room(b, { x0: 0, x1: 7, z0: 0, z1: 6, h: 3.2, door: 3.5, wall: M('#ffffff', { map: T.wood('#3a2a1c', [3, 1]) }) });
  for (let s = 0; s < 6; s++) for (let i = 0; i < 14; i++) b.cyl(0.07, 0.07, 0.22, 0.6 + i * 0.42, 0.5 + s * 0.45, 0.25, M(['#e8e0d0', '#2a4a6a', '#5a2a1a', '#c8c0a0'][(i + s) % 4], { roughness: 0.2 }), { cast: false });
  b.box(6.6, 0.05, 0.4, 3.5, 2.9, 0.25, wood('#2a1a10')); b.solid(0, 7, 0, 0.5);
  b.box(5, 1.0, 0.7, 3.5, 0.5, 2.3, wood('#2a1a10'), { solid: true }); b.box(5, 0.05, 0.8, 3.5, 1.02, 2.3, M('#d8d0c0', { roughness: 0.3 }));
  const poison = b.box(0.45, 0.06, 0.34, 2.6, 1.08, 2.3, M('#6a1a1a', { roughness: 0.6 }));
  const rx = b.box(0.35, 0.1, 0.25, 4.4, 1.1, 2.3, M('#c8b890'));
  b.box(0.3, 0.2, 0.2, 3.5, 1.15, 2.3, M('#c8a040', { metalness: 0.7 }));
  [[1.0, '#8a1a2a'], [6.0, '#1a5a3a']].forEach(([x, c]) => { b.sphere(0.35, x, 1.6, 5.6, M(c, { transparent: true, opacity: 0.7, emissive: c, emissiveIntensity: 0.4 }), { cast: false }); b.cyl(0.08, 0.15, 0.3, x, 2.05, 5.6, M(c, { transparent: true, opacity: 0.7 })); });
  b.lamp(3.5, 2.4, 2.8, '#ffd890', dark ? 2.2 : 0.8, 6);
  const npcs = {};
  npcs.price = npc(b, 3.5, 1.5, 0, o.P.price); b.solid(3.25, 3.75, 1.25, 1.75);
  b.item({ id: 'e0', kind: 'hs', label: 'Zehir defteri', mesh: poison, reach: 2.0 });
  b.item({ id: 'e1', kind: 'hs', label: 'Reçete dosyası', mesh: rx, reach: 2.0, hidden: true });
  talkItem(b, 'price', npcs.price, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3.5, z: 5.3, yaw: 0 }, exit: p => p.z > 6.25 });
}

export function buildHarley(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 3]]);
  room(b, { x0: 0, x1: 7, z0: 0, z1: 6, h: 3.4, door: 5.8, wall: M('#ffffff', { map: T.wallpaper('#4a2a2a', '#542e2e', [3, 1]) }), holesN: [{ a: 1.5, b: 3.2, y0: 1.0, y1: 2.8 }], floor: M('#ffffff', { map: T.fabric('#3a2a3a', [3, 2]) }) });
  b.window('x', 0, 1.5, 3.2, 1.0, 2.8, M('#e8e2d4'));
  b.box(2.0, 0.07, 1.0, 3.5, 0.78, 2.4, wood('#3a1a10'), { solid: true }); b.box(1.9, 0.74, 0.9, 3.5, 0.37, 2.4, wood('#3a1a10'));
  b.box(0.25, 0.02, 0.35, 3.3, 0.82, 2.6, M('#e8dcc0'));
  b.box(1.8, 2.2, 0.4, 6.6, 1.1, 2.4, wood('#3a1a10'), { ry: Math.PI / 2, solid: true });
  for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) b.box(0.15, 0.36, 0.25, 6.6, 0.5 + s * 0.5, 1.7 + i * 0.25, M(['#4a1a1a', '#1a2a4a', '#2a3a1a'][(i + s) % 3]), { cast: false });
  b.box(0.8, 1.0, 0.04, 1.2, 2.0, 0.12, M('#ffffff', { map: T.picture('royal', 64, 80, (g, w, h) => { g.fillStyle = '#2a1a10'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8b090'; g.beginPath(); g.ellipse(32, 36, 16, 22, 0, 0, 7); g.fill(); }) }));
  b.lamp(3.5, 1.4, 2.2, '#ffe0a0', dark ? 2 : 0.6, 5);
  const npcs = {};
  npcs.broadwood = npc(b, 3.5, 1.5, 0, o.P.broadwood); b.solid(3.25, 3.75, 1.25, 1.75);
  talkItem(b, 'broadwood', npcs.broadwood, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 5.8, z: 5.3, yaw: 0.4 }, exit: p => p.z > 6.25 });
}

export function buildLambethPolice(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 3]]);
  room(b, { x0: 0, x1: 8, z0: 0, z1: 6, h: 3, door: 4, wall: M('#ffffff', { map: T.plaster('#5a5448', [3, 1]) }) });
  b.box(2.2, 0.07, 1.0, 4, 0.78, 1.5, wood('#2a1a10'), { solid: true }); b.box(2.1, 0.74, 0.9, 4, 0.37, 1.5, wood('#2a1a10'));
  ['#c8b890', '#b8a880', '#d0c098'].forEach((c, i) => b.box(0.32, 0.05, 0.42, 3.3 + i * 0.6, 0.84, 1.7, M(c)));
  const tel = b.box(0.25, 0.03, 0.18, 4.8, 0.83, 1.3, M('#e8dcc0'));
  b.box(2.4, 1.6, 0.04, 4, 2.0, 0.11, M('#ffffff', { map: T.picture('lambmap', 128, 96, (g, w, h) => { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a7a9a'; g.fillRect(0, 40, w, 14); g.fillStyle = '#7a1a1a'; [[30, 70], [50, 76], [80, 68], [60, 84]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }); g.fillStyle = '#2a2a2a'; g.font = '9px serif'; g.fillText('THAMES', 50, 50); g.fillText('LAMBETH', 40, 94); }) }));
  for (let i = 0; i < 3; i++) b.box(0.6, 1.4, 0.5, 0.5, 0.7, 2 + i * 0.65, M('#3a3a34', { metalness: 0.3 }), { solid: true });
  lampHang(b, 4, 2.4, 2.5, dark, false, 4);
  const npcs = {};
  npcs.tolley = npc(b, 4, 0.65, 0, o.P.tolley, { sit: true }); b.solid(3.7, 4.3, 0.35, 0.95);
  b.item({ id: 'p0', kind: 'hs', label: 'Amerika\'dan gelen telgraf', mesh: tel, reach: 2.0 });
  talkItem(b, 'tolley', npcs.tolley, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4, z: 5.3, yaw: 0 }, exit: p => p.z > 6.25 });
}

export function buildHomeOfficeLab(scene, o) {
  const b = new Builder();
  inside(b, scene, o, []);
  scene.fog = new THREE.Fog('#0a0a0c', 8, 22);
  room(b, { x0: 0, x1: 8, z0: 0, z1: 6, h: 3.2, door: 4, wall: M('#ffffff', { map: T.tiles('#d8d4c8', '#ccc8bc', [6, 3]), roughness: 0.4 }) });
  b.box(6, 0.08, 1.0, 4, 0.9, 1.0, M('#2a2a2a', { roughness: 0.4 }), { solid: true }); b.box(5.9, 0.86, 0.9, 4, 0.43, 1.0, wood('#3a2a1a'));
  const glass = M('#d8eaf0', { transparent: true, opacity: 0.45, roughness: 0.05 });
  for (let i = 0; i < 8; i++) b.cyl(0.05, 0.05, 0.3, 1.5 + i * 0.6, 1.1, 0.8, glass);
  b.sphere(0.2, 3.2, 1.2, 1.1, glass); b.cyl(0.02, 0.02, 0.8, 3.6, 1.4, 1.1, glass, { rz: Math.PI / 3 });
  const fl = b.sphere(0.04, 3.2, 0.98, 1.1, M('#80b0ff', { emissive: '#4080ff', emissiveIntensity: 2 }), { cast: false, sy: 2 });
  b.lamp(3.2, 1.1, 1.1, '#6090ff', 1.2, 3); let t = 0; b.anim.push(dt => { t += dt; fl.scale.y = 2 + Math.sin(t * 12) * 0.3; });
  b.box(1.6, 0.06, 0.8, 6.6, 0.9, 4.2, M('#e8e6e0'), { solid: true });
  b.box(1.2, 0.15, 0.5, 6.6, 1.0, 4.2, M('#c8c0b0', { roughness: 1 }));
  b.cyl(0.12, 0.1, 0.4, 1.2, 1.1, 4, M('#1a1a1a', { metalness: 0.5 })); b.cyl(0.05, 0.05, 0.3, 1.25, 1.4, 4, M('#2a2a2a'));
  b.box(1.8, 0.07, 0.7, 1.4, 0.85, 4.0, wood('#3a2a1a'), { solid: true });
  [[2.5, 2.5], [6, 2.5]].forEach(([x, z]) => { b.cyl(0.02, 0.02, 0.6, x, 2.9, z, M('#222')); b.sphere(0.15, x, 2.55, z, M('#fff0d0', { emissive: '#ffd090', emissiveIntensity: 1 }), { cast: false }); b.lamp(x, 2.4, z, '#ffe8c0', 4, 7); });
  person(b, 4, 0.4, 0, { skin: '#e0bc9c', hair: '#c8c0b8', cloth: '#e8e6e0', glasses: 1, mous: 1 });
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, spawn: { x: 4, z: 5.3, yaw: 0 }, exit: p => p.z > 6.25 });
}
