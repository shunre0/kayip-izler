// Final (Chicago, 1895): Englewood, 63. Cadde. Üstte yükseltilmiş tren hattı, karşıda boş arsa ve uzakta
// fuarın dönme dolabı; kar. Webb'in üç katlı "kalesi": eczane, labirent üst kat, kasa odası, bodrum.
// Trenle bağlı şehirler: Philadelphia (Callowhill, sigorta, cezaevi, morg), St. Louis (Carrie), Toronto (bodrum).
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T } from './kit.js';
import { environment } from './scenes.js';
import { sign, room, lampHang } from './scenes3.js';
import { sootRow, gasLamp } from './scenes8.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const talkItem = (b, k, g, P, reach = 2.4) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, npc: g, reach });
const wood = c => M('#ffffff', { map: T.wood(c) });
const steel = M('#1a1c1e', { metalness: 0.6, roughness: 0.5 });

function coldSky(b, night) {
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#04050a' : '#5a5e66'); o.material.uniforms.bot.value.set(night ? '#1a1820' : '#9a9ca2'); }
    if (o.isDirectionalLight) o.intensity *= night ? 0.45 : 0.45;
  });
}
function snowfall(b, area, count) {
  const pos = new Float32Array(count * 3), sp = [];
  for (let i = 0; i < count; i++) { pos[i * 3] = rnd(area.x0, area.x1); pos[i * 3 + 1] = rnd(0, 12); pos[i * 3 + 2] = rnd(area.z0, area.z1); sp.push(rnd(0.5, 1.1)); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.045, transparent: true, opacity: 0.8, depthWrite: false }));
  pts.frustumCulled = false; b.add(pts);
  let t = 0;
  b.anim.push(dt => {
    t += dt;
    for (let i = 0; i < count; i++) {
      let y = pos[i * 3 + 1] - sp[i] * dt; pos[i * 3] += Math.sin(t * 0.7 + i) * dt * 0.3;
      if (y < 0) { y = 12; pos[i * 3] = rnd(area.x0, area.x1); pos[i * 3 + 2] = rnd(area.z0, area.z1); }
      pos[i * 3 + 1] = y;
    }
    geo.attributes.position.needsUpdate = true;
  });
}

/* ======================================================================
   ENGLEWOOD, 63. CADDE (harita yerine)
   ====================================================================== */
export function buildEnglewood(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 10, sunZ: 30, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 17 || o.hour < 8;
  coldSky(b, night);
  scene.fog = new THREE.Fog(night ? '#0a0a10' : '#7a7c82', 4, night ? 32 : 46);
  // karla kaplı cadde, tahta kaldırımlar
  b.plane(120, 40, 0, -0.01, 0, M('#ffffff', { map: T.dirt('#8a8a8e', [40, 14]), roughness: 0.95 }), { rx: -Math.PI / 2 });
  [[-6.2, 2.6], [6.5, 2.4]].forEach(([z, w]) => b.plane(80, w, 0, 0.02, z, M('#ffffff', { map: T.wood('#3a3028', [60, 2]), roughness: 0.9 }), { rx: -Math.PI / 2 }));
  // tramvay rayları
  [-0.7, 0.7].forEach(z => b.box(80, 0.04, 0.08, 0, 0.02, z, M('#3a3a3c', { metalness: 0.7, roughness: 0.3 }), { cast: false }));
  // yükseltilmiş tren hattı: çelik kolonlar, kafes kirişler
  for (let x = -36; x <= 36; x += 8) [-3.4, 3.4].forEach(z => { b.box(0.35, 5.4, 0.35, x, 2.7, z, steel, { solid: true }); b.box(0.9, 0.2, 0.9, x, 0.1, z, steel, { cast: false }); });
  b.box(80, 0.5, 7.6, 0, 5.6, 0, steel, { cast: false });
  [-3.6, 3.6].forEach(z => { b.box(80, 1.0, 0.12, 0, 6.3, z, steel); for (let x = -40; x < 40; x += 1.2) b.box(0.06, 1.1, 0.06, x, 6.3, z, steel, { cast: false, ry: 0.6 }); });
  [-1.2, 1.2].forEach(z => b.box(80, 0.12, 0.1, 0, 5.92, z, M('#4a4a4c', { metalness: 0.8 }), { cast: false }));
  // geçen tren
  const train = new THREE.Group(); train.position.set(-90, 0, -1.2);
  for (let i = 0; i < 3; i++) {
    b.box(9, 2.4, 2.6, i * 9.4, 7.2, 0, M('#2a1a14', { roughness: 0.7 }), { parent: train, cast: false });
    b.box(9.2, 0.2, 2.8, i * 9.4, 8.5, 0, M('#1a1210'), { parent: train, cast: false });
    for (let k = -3; k <= 3; k++) [1.31, -1.31].forEach(zz => b.box(0.8, 0.7, 0.02, i * 9.4 + k * 1.15, 7.5, zz, M('#ffd890', { emissive: '#ffb050', emissiveIntensity: 1.4 }), { parent: train, cast: false }));
  }
  b.add(train);
  let tt = 0; b.anim.push(dt => { tt += dt; const ph = tt % 40; train.position.x = ph < 9 ? -90 + ph * 20 : 200; });
  // KUZEY: sıra binalar ve Webb'in binası
  const ZF = -8;
  const doors = {};
  sootRow(b, -30, ZF, 7, 8, { lit: night, brick: '#4a3a2c', shop: 'SALOON', shopBg: '#2a1a10' });
  sootRow(b, -22.5, ZF, 7, 9, { lit: night, brick: '#5a4434', shop: 'HARDWARE', shopBg: '#1a2a1a' });
  sootRow(b, -15, ZF, 7, 7.5, { lit: night, brick: '#463a30', sign: 'ROOMS TO LET', signW: 2.2 });
  sootRow(b, -7.5, ZF, 7, 9, { lit: night, brick: '#4e4034', shop: 'BAKERY', shopBg: '#3a2a10' });
  // kale: 20 m cephe, üç kat, köşe kuleleri, cumbalar
  const CX = 10, CW = 20, CH = 12.5;
  const cb = M('#ffffff', { map: T.brick('#5a4a3c', [CW / 2.2, CH / 2.2]), roughness: 1 });
  b.box(CW, CH, 10, CX, CH / 2, ZF - 5, cb, { solid: true });
  b.box(CW + 0.4, 0.5, 0.6, CX, CH, ZF + 0.1, M('#2a2420'));
  for (let x = CX - CW / 2 + 1; x <= CX + CW / 2 - 1; x += 2) b.box(0.9, 1.2, 0.5, x, CH + 0.7, ZF - 0.2, cb, { cast: false });
  [CX - CW / 2 + 1.3, CX + CW / 2 - 1.3].forEach(x => {
    b.cyl(1.3, 1.3, CH - 3.5, x, 3.5 + (CH - 3.5) / 2, ZF + 0.6, cb);
    b.cyl(0.05, 1.6, 3.2, x, CH + 1.6, ZF + 0.6, M('#1a1a1e', { roughness: 0.6 }), { seg: 8 });
    for (let fl = 0; fl < 3; fl++) b.box(0.7, 1.4, 0.05, x, 5 + fl * 2.7, ZF + 1.93, M(night && fl === 1 && x > CX ? '#ffb860' : '#0e1014', night && fl === 1 && x > CX ? { emissive: '#ff8a30', emissiveIntensity: 0.7 } : { roughness: 0.15 }), { cast: false });
  });
  // cumbalar (üst katlar)
  [CX - 4, CX + 4].forEach(x => { b.box(3, 5.2, 1.0, x, 7.6, ZF + 0.5, cb); for (let fl = 0; fl < 2; fl++) b.box(2.2, 1.6, 0.05, x, 6.4 + fl * 2.6, ZF + 1.03, M('#0e1014', { roughness: 0.1 }), { cast: false }); });
  for (let x = CX - 7.5; x <= CX + 7.5; x += 3) if (Math.abs(x - CX + 4) > 2 && Math.abs(x - CX - 4) > 2) for (let fl = 0; fl < 2; fl++) b.box(1.0, 1.6, 0.05, x, 6.4 + fl * 2.6, ZF + 0.03, M('#0e1014', { roughness: 0.15 }), { cast: false });
  // zemin kat: eczane vitrini, yan kapı (otel), bodrum kapağı
  b.box(6, 2.8, 0.1, CX - 5, 1.4, ZF + 0.05, M('#1e1410'));
  b.box(5.4, 2.0, 0.05, CX - 5, 1.5, ZF + 0.11, M('#ffd890', { emissive: '#ffa040', emissiveIntensity: night ? 0.9 : 0.3 }), { cast: false });
  b.box(6, 0.6, 0.15, CX - 5, 3.1, ZF + 0.14, sign('H. WEBB · DRUGS', 6, 0.6, '#1a2a1a', '#e8d8a0'));
  [CX - 7, CX - 3].forEach((x, i) => { b.sphere(0.28, x, 2.0, ZF + 0.3, M(i ? '#2a8a5a' : '#a02030', { emissive: i ? '#2a8a5a' : '#a02030', emissiveIntensity: 0.8, transparent: true, opacity: 0.8 }), { cast: false }); });
  b.box(1.1, 2.3, 0.08, CX - 1.2, 1.15, ZF + 0.04, M('#ffffff', { map: T.wood('#1a1210') }));
  b.box(1.1, 2.3, 0.08, CX + 3.5, 1.15, ZF + 0.04, M('#ffffff', { map: T.wood('#141010') }));
  b.box(1.6, 0.35, 0.06, CX + 3.5, 2.6, ZF + 0.08, sign('HOTEL', 1.6, 0.35, '#1a1a1a', '#d8c8a0'));
  for (let x = CX + 5.5; x <= CX + 6; x += 1.8) b.box(1.2, 1.6, 0.05, x, 1.5, ZF + 0.04, M('#0c0d10', { roughness: 0.1 }), { cast: false });
  const hatch = b.box(1.6, 0.12, 1.2, CX + 7.5, 0.06, ZF + 1.0, M('#ffffff', { map: T.wood('#2a2018') }), { cast: false });
  doors.castle = CX - 1.2; doors.upstairs = CX + 3.5;
  b.lamp(CX - 5, 2.4, ZF + 1.2, '#ffb060', night ? 5 : 1, 7);
  sootRow(b, 27.5, ZF, 7, 8, { lit: night, brick: '#4a3c30', shop: 'BARBER', shopBg: '#2a1a2a' });
  b.solid(-40, 40, ZF - 0.5, ZF - 0.2);
  // GÜNEY: tahta çit, boş arsa, telgraf direkleri; uzakta dönme dolap
  const fence = wood('#2a2420');
  for (let x = -34; x <= 34; x += 0.3) b.box(0.22, rnd(1.7, 2.0), 0.05, x, 0.9, 7.9, fence, { cast: false });
  b.solid(-40, 40, 7.8, 8.1);
  b.box(14, 3.2, 0.1, 18, 3.8, 7.95, M('#ffffff', { map: T.picture('fairbill', 256, 64, (g, w, h) => { g.fillStyle = '#c8b890'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a1a1a'; g.font = 'bold 22px serif'; g.fillText('WORLD\'S FAIR HOTEL', 14, 28); g.font = '14px serif'; g.fillStyle = '#2a2a2a'; g.fillText('Rooms by day or week · 63rd & Wallace', 18, 50); }) }));
  [16, 20].forEach(x => b.box(0.15, 3.6, 0.15, x, 1.8, 8.05, wood('#2a2018')));
  for (let x = -32; x <= 32; x += 12) { b.cyl(0.1, 0.14, 9, x, 4.5, 7.5, wood('#2a2018')); b.box(2.2, 0.1, 0.1, x, 8.6, 7.5, wood('#2a2018')); }
  for (let k = 0; k < 4; k++) b.box(70, 0.02, 0.02, 0, 8.4 - k * 0.15 - (k % 2) * 0.1, 7.5 + (k - 1.5) * 0.25, M('#111'), { cast: false });
  const far = (c, e) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: e }); m.fog = false; return m; };
  const wheel = new THREE.Group(); wheel.position.set(30, 26, 95); wheel.rotation.y = -0.25;
  const rimM = far('#1a1a22', 0.9);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(20, 0.35, 6, 48), rimM); wheel.add(rim);
  for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.15, 40, 0.15), rimM); s.rotation.z = i * Math.PI / 18; wheel.add(s); }
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; const l = new THREE.Mesh(new THREE.SphereGeometry(0.35, 6, 4), far('#ffd890', night ? 0.95 : 0.3)); l.position.set(Math.cos(a) * 20, Math.sin(a) * 20, 0); wheel.add(l); }
  b.add(wheel); let wt = 0; b.anim.push(dt => { wt += dt; wheel.children[0].parent.rotation.z = wt * 0.02; });
  [[-10, 26], [8, 22], [50, 30]].forEach(([x, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(12, h, 4), far('#141418', 0.8)); m.position.set(x, h / 2, 110); b.add(m); });
  // batı: istasyon merdiveni ve bilet gişesi (diğer şehirlere tren)
  b.box(2.2, 0.1, 6, -18, 2.7, 4.6, wood('#2a2018'), { rz: 0 });
  for (let i = 0; i < 12; i++) b.box(2.2, 0.12, 0.4, -18, 0.22 + i * 0.44, 7.4 - i * 0.3, wood('#3a2a20'), { cast: false });
  b.solid(-19.2, -16.8, 3.6, 7.6);
  // istasyon binası: çite dayalı, sütunların arasında; önü tamamen açık
  const DX = -8, DZ = 7.0, DF = 6.2;   // merkez x, merkez z, ön yüz z
  b.box(7.6, 3.2, 1.6, DX, 1.6, DZ, wood('#6a5038'), { solid: true });
  b.box(8.2, 0.18, 2.4, DX, 3.3, DZ - 0.4, wood('#1e1610'));   // saçak
  b.box(4.2, 0.5, 0.06, DX - 1.6, 2.75, DF - 0.04, sign('DEPARTURES · TRAINS EAST & NORTH', 4.2, 0.5, '#1a1a1a', '#e8d8a0'), { ry: Math.PI });
  b.box(4.4, 1.6, 0.04, DX - 1.6, 1.65, DF - 0.02, M('#1a1410'));   // seferlerin arka panosu
  b.box(1.0, 0.75, 0.05, DX + 3.0, 1.5, DF - 0.03, M('#ffd890', { emissive: '#ffa040', emissiveIntensity: night ? 1 : 0.3 }), { cast: false });   // bilet gişesi camı
  b.box(1.3, 0.34, 0.05, DX + 3.0, 2.25, DF - 0.04, sign('TICKETS', 1.3, 0.34, '#1a1a1a', '#e8d8a0'), { ry: Math.PI });
  b.box(1.2, 0.06, 0.3, DX + 3.0, 1.1, DF - 0.15, wood('#2a1a12'));
  b.lamp(DX, 3.0, DF - 1.0, '#ffc070', night ? 4 : 0.6, 7);
  gasLamp(b, -26, -5.4, night, true); gasLamp(b, -10, -5.4, night, !o.mobile); gasLamp(b, 2, 5.6, night, true); gasLamp(b, 22, -5.4, night, true); gasLamp(b, 32, 5.6, night, !o.mobile);
  // uçlar
  b.solid(-34.5, -34, -8, 8); b.solid(34, 34.5, -8, 8);
  b.box(0.3, 2, 16, -34.2, 1, 0, wood('#2a2018')); b.box(0.3, 2, 16, 34.2, 1, 0, wood('#2a2018'));
  snowfall(b, { x0: -34, x1: 34, z0: -8, z1: 8 }, o.mobile ? 400 : 1100);
  const L = (id, label, pos, r = 0.7, reach = 2.6) => b.item({ id, kind: 'place', label, pos: new THREE.Vector3(pos[0], 1.2, pos[1]), r, reach });
  L('castle', 'Eczaneye gir (Webb\'in binası)', [doors.castle, ZF + 0.3]).sign = { x: doors.castle, y: 2.72, z: ZF + 0.08, ry: 0, mount: 1, w: 1.4, h: 0.44, click: 1 };   // eczane kapısının üstünde
  L('upstairs', '"Hotel" kapısından üst kata çık', [doors.upstairs, ZF + 0.3]).sign = { x: doors.upstairs, y: 3.12, z: ZF + 0.08, ry: 0, mount: 1, w: 1.6, h: 0.44, click: 1 };   // HOTEL yazısının üstünde
  b.item({ id: 'basement', kind: 'place', label: 'Bodrum kapağını kaldır', mesh: hatch, reach: 2.4, sign: { x: CX + 7.5, y: 1.25, z: ZF + 0.08, ry: 0, mount: 1, w: 1.5, h: 0.55, click: 1 } });   // kapağın hemen arkasında, duvarda alçak
  // altı sefer: panoda 3x2 levha, her biri kendi treni; tıklanınca gidilir
  [['callowhill', 'Trene bin: Philadelphia, Callowhill Sokağı'], ['insurance', 'Trene bin: Philadelphia, sigorta şirketi'], ['police', 'Trene bin: Philadelphia, Moyamensing cezaevi'], ['lab', 'Trene bin: Philadelphia morgu'], ['carrie', 'Trene bin: St. Louis (Carrie Fessel)'], ['toronto', 'Trene bin: Toronto, St. Vincent Sokağı']].forEach(([id, label], i) => {
    const x = DX - 3.0 + (i % 3) * 1.4, y = i < 3 ? 2.05 : 1.3;
    L(id, label, [x, DF - 0.1], 0.35).sign = { x, y, z: DF - 0.05, ry: Math.PI, mount: 1, w: 1.3, h: 0.58, click: 1 };
  });
  b.item({ id: 'acc', kind: 'acc', label: 'Dedektif Gayle\'e telgraf çek: raporu sun', pos: new THREE.Vector3(DX + 1.55, 1.35, DF - 0.12), r: 0.3, reach: 2.6, sign: { x: DX + 1.55, y: 1.95, z: DF - 0.05, ry: Math.PI, mount: 1, w: 1.1, h: 0.6, click: 1 } });   // gişenin yanında telgraf levhası
  // bekleyen siyah kiralık araba (atlı), tıklanınca eve dönülür
  const cab = new THREE.Group(); cab.position.set(30.6, 0, 5.4);
  const black = M('#121212', { roughness: 0.35, metalness: 0.2 });
  b.box(1.5, 1.5, 1.3, 0, 1.4, 0, black, { parent: cab }); b.box(1.6, 0.1, 1.4, 0, 2.2, 0, black, { parent: cab });
  [0.66, -0.66].forEach(z => b.box(0.6, 0.5, 0.02, 0, 1.6, z * 1.01, M('#2a3038', { roughness: 0.1 }), { parent: cab, cast: false }));
  b.box(0.08, 0.6, 0.08, 0.8, 1.9, 0.5, M('#ffd890', { emissive: '#ffb050', emissiveIntensity: night ? 1.2 : 0.2 }), { parent: cab, cast: false });
  [0.72, -0.72].forEach(z => { const w = b.cyl(0.75, 0.75, 0.06, 0, 0.75, z, M('#1a1410'), { parent: cab }); w.rotation.x = Math.PI / 2; });
  b.box(0.06, 0.06, 1.0, 1.4, 1.0, 0, black, { parent: cab });
  b.box(1.4, 0.6, 0.5, 2.5, 1.25, 0, M('#1a1410', { roughness: 0.8 }), { parent: cab });
  b.box(0.35, 0.5, 0.3, 3.3, 1.6, 0, M('#1a1410', { roughness: 0.8 }), { parent: cab });
  [[2.1, 0.15], [2.1, -0.15], [2.9, 0.15], [2.9, -0.15]].forEach(([x, z]) => b.box(0.12, 0.95, 0.12, x, 0.48, z, M('#1a1410'), { parent: cab }));
  b.add(cab); b.solid(29.8, 33.8, 4.6, 6.2);
  b.item({ id: 'home', kind: 'goHome', label: 'Kiralık arabaya bin, eve dön', pos: new THREE.Vector3(30.6, 1.3, 5.4), mesh: cab, reach: 3 });
  b.box(1.4, 0.35, 0.05, 28.9, 2.1, 5.0, sign('CAB STAND', 1.4, 0.35, '#1a1a1a', '#e8e0c8')); b.cyl(0.05, 0.05, 2.0, 28.9, 1.0, 4.97, M('#2a2a2a'), { solid: true });
  scene.add(b.g);
  const at = x => ({ x, z: ZF + 2.4, yaw: Math.PI });
  const st = { x: DX, z: 3.6, yaw: Math.PI };
  const spawnAt = { castle: at(doors.castle), upstairs: at(doors.upstairs), basement: { x: CX + 7.5, z: ZF + 2.8, yaw: Math.PI }, callowhill: st, insurance: st, police: st, lab: st, carrie: st, toronto: st };
  return Object.assign(b, { api: {}, dark: night, spawn: { x: -6, z: 1.4, yaw: -Math.PI / 2 }, spawnAt, exit: () => false });   // sütunun önünde değil
}

/* ---------------- iç mekanlar ---------------- */
function inside(b, scene, o, fill, fog = '#34363a') {
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 4, cz: 3, shadows: false, fill });
  coldSky(b, o.hour < 8 || o.hour >= 17);
  const dark = sky.night || o.hour >= 17 || o.hour < 8;
  scene.fog = new THREE.Fog(dark ? '#08080a' : fog, 8, 24);
  return dark;
}
const flicker = (b, l, base) => { l.decay = 0.7; l.userData.soft = true; base *= 0.65; let t = 0; b.anim.push(dt => { t += dt; l.intensity = base * (0.8 + 0.2 * Math.sin(t * 13) * Math.sin(t * 3.1) + (Math.random() < 0.02 ? -0.5 : 0)); }); };

export function buildCallowhill(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[3, 2, 2]]);
  room(b, { x0: 0, x1: 6, z0: 0, z1: 5, h: 2.7, door: 5, wall: M('#ffffff', { map: T.wallpaper('#4a4434', '#544c3a', [2, 1]) }), holesN: [{ a: 1.2, b: 2.6, y0: 0.9, y1: 2.2 }] });
  b.window('x', 0, 1.2, 2.6, 0.9, 2.2, M('#2a1a12'));
  const chalk = T.picture('chalkbody', 128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#e8e4da'; g.lineWidth = 4; g.beginPath(); g.arc(64, 34, 20, 0, 7); g.moveTo(44, 60); g.lineTo(84, 60); g.lineTo(90, 150); g.lineTo(80, 240); g.lineTo(68, 240); g.lineTo(64, 160); g.lineTo(60, 240); g.lineTo(48, 240); g.lineTo(38, 150); g.closePath(); g.moveTo(44, 62); g.lineTo(30, 150); g.moveTo(84, 62); g.lineTo(98, 150); g.stroke(); });
  const body = b.plane(0.8, 1.7, 2.4, 0.02, 2.6, new THREE.MeshStandardMaterial({ map: chalk, transparent: true, roughness: 1 }), { rx: -Math.PI / 2 });
  const shards = new THREE.Group(); for (let i = 0; i < 7; i++) b.box(rnd(0.03, 0.08), 0.01, rnd(0.03, 0.07), 3.1 + rnd(-0.15, 0.15), 0.01, 2.2 + rnd(-0.15, 0.15), M('#c8dce0', { transparent: true, opacity: 0.6, roughness: 0.05 }), { parent: shards, ry: rnd(0, 3) });
  b.cyl(0.05, 0.05, 0.1, 3.15, 0.05, 2.25, M('#c8dce0', { transparent: true, opacity: 0.5 }), { parent: shards }); b.add(shards);
  b.box(1.8, 0.07, 0.9, 4.6, 0.78, 1.2, wood('#3a2418'), { solid: true });
  [[3.8, 0.8], [5.4, 0.8], [3.8, 1.6], [5.4, 1.6]].forEach(([x, z]) => b.box(0.06, 0.75, 0.06, x, 0.37, z, wood('#3a2418')));
  b.box(0.4, 0.02, 0.3, 4.4, 0.83, 1.2, M('#e8dcc0')); b.box(0.3, 0.12, 0.2, 5.0, 0.88, 1.1, M('#5a4a3a', { metalness: 0.4 }));
  const under = new THREE.Group();
  b.cyl(0.04, 0.05, 0.2, 4.5, 0.1, 1.3, M('#4a6a3a', { transparent: true, opacity: 0.7 }), { parent: under });
  b.box(0.12, 0.04, 0.05, 4.8, 0.02, 1.1, M('#3a2218'), { parent: under }); b.box(0.05, 0.005, 0.005, 4.7, 0.01, 1.4, M('#1a1a1a'), { parent: under }); b.add(under);
  b.box(2.2, 1.8, 0.35, 1.4, 0.9, 0.25, wood('#2a1a10'), { solid: true });
  for (let i = 0; i < 6; i++) b.box(rnd(0.15, 0.3), rnd(0.15, 0.3), 0.2, 0.6 + i * 0.32, 1.35, 0.25, M(['#8a6a3a', '#5a5a5a', '#c8a040'][i % 3], { metalness: 0.4 }));
  b.box(1.6, 0.45, 0.06, 1.4, 2.2, 0.12, sign('B. F. BARRY · PATENTS', 1.6, 0.45, '#2a1a10', '#d8c8a0'));
  lampHang(b, 3, 2.2, 2.5, dark, false, 4);
  const npcs = {};
  npcs.ezra = npc(b, 5.2, 3.4, -Math.PI * 0.65, o.P.ezra); b.solid(4.95, 5.45, 3.15, 3.65);
  b.item({ id: 'c0', kind: 'hs', label: 'Tebeşirle çizilmiş silüet', mesh: body, reach: 2.2 });
  b.item({ id: 'c1', kind: 'hs', label: 'Kırık şişe', mesh: shards, reach: 2.0 });
  b.item({ id: 'c2', kind: 'hs', label: 'Masanın altı', mesh: under, reach: 1.8, hidden: true });
  talkItem(b, 'ezra', npcs.ezra, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4.6, z: 4.5, yaw: 0.6 }, exit: p => p.z > 5.25 });
}

export function buildFidelity(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2, 3]], '#4a4a4c');
  room(b, { x0: 0, x1: 8, z0: 0, z1: 6, h: 3.6, door: 4, wall: M('#ffffff', { map: T.tiles('#c8c0b0', '#bcb4a4', [4, 2]), roughness: 0.75 }), floor: M('#ffffff', { map: T.tiles('#2a2826', '#e8e4dc', [8, 6]), roughness: 0.75 }) });
  [1, 7].forEach(x => b.cyl(0.25, 0.3, 3.6, x, 1.8, 1, M('#d8d0c4', { roughness: 0.3 }), { solid: true }));
  b.box(2.6, 0.08, 1.1, 4, 0.8, 1.6, wood('#3a1a10'), { solid: true }); b.box(2.5, 0.76, 1.0, 4, 0.38, 1.6, wood('#3a1a10'));
  const pol = b.box(0.35, 0.02, 0.45, 3.6, 0.85, 1.8, M('#efe6d2'));
  const drawer = b.box(0.6, 0.25, 0.05, 5.0, 0.55, 2.12, wood('#4a2418'));
  b.sphere(0.03, 5.0, 0.55, 2.16, M('#c8a040', { metalness: 0.8 }));
  for (let i = 0; i < 4; i++) b.box(0.7, 1.5, 0.6, 0.5, 0.75, 2.2 + i * 0.8, M('#2a2a26', { metalness: 0.3 }), { solid: true });
  b.box(1.2, 0.5, 0.06, 4, 2.9, 0.12, sign('FIDELITY MUTUAL', 1.2, 0.5, '#1a2a1a', '#d8c8a0'));
  b.box(0.04, 0.3, 0.04, 4.75, 0.95, 1.3, M('#c8a040', { metalness: 0.8 })); b.sphere(0.12, 4.75, 1.15, 1.3, M('#2a6a3a', { emissive: '#2a6a3a', emissiveIntensity: 0.6, transparent: true, opacity: 0.8 }));
  b.lamp(4, 1.2, 1.5, '#ffe0a0', dark ? 2.5 : 1, 6);
  [[2, 3.5], [6, 3.5]].forEach(([x, z]) => lampHang(b, x, 2.9, z, dark, false, 4));
  const npcs = {};
  npcs.garrett = npc(b, 4, 0.75, 0, o.P.garrett, { sit: true }); b.solid(3.7, 4.3, 0.45, 1.05);
  b.item({ id: 'i0', kind: 'hs', label: 'Fessel\'in poliçesi', mesh: pol, reach: 2.0 });
  b.item({ id: 'i1', kind: 'hs', label: 'Garrett\'ın çekmecesi', mesh: drawer, reach: 2.0, hidden: true });
  talkItem(b, 'garrett', npcs.garrett, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4, z: 5.3, yaw: 0 }, exit: p => p.z > 6.25 });
}

export function buildCarrieRoom(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[2.5, 2, 2]]);
  room(b, { x0: 0, x1: 5, z0: 0, z1: 5, h: 2.6, door: 4.2, wall: M('#ffffff', { map: T.wallpaper('#3a3a40', '#42424a', [2, 1]) }), holesN: [{ a: 2.6, b: 4.0, y0: 0.9, y1: 2.1 }] });
  b.window('x', 0, 2.6, 4.0, 0.9, 2.1, M('#2a1a12'));
  b.box(0.9, 0.45, 1.8, 0.6, 0.25, 3.6, M('#ffffff', { map: T.fabric('#6a5a4a') }), { solid: true });
  b.box(1.0, 0.07, 0.8, 2.4, 0.72, 2.4, wood('#3a2418'), { solid: true });
  [2.15, 2.4, 2.65].forEach(x => { b.cyl(0.05, 0.04, 0.07, x, 0.8, 2.4, M('#e8e4dc', { roughness: 0.3 })); });
  b.box(1.2, 0.9, 0.45, 0.8, 0.45, 0.3, wood('#2a1a10'), { solid: true });
  const frame = b.box(0.35, 0.28, 0.04, 0.8, 1.06, 0.35, M('#ffffff', { map: T.picture('kids3', 96, 72, (g, w, h) => { g.fillStyle = '#c8b898'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a2a20'; [[24, 30, 12], [50, 34, 10], [72, 40, 8]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillRect(x - r, y + r, r * 2, h); }); g.strokeStyle = '#5a3a20'; g.lineWidth = 6; g.strokeRect(0, 0, w, h); }) }));
  b.lamp(2.4, 1.2, 2.4, '#ffd890', dark ? 1.6 : 0.4, 4);
  const npcs = {};
  npcs.carrie = npc(b, 3.3, 0.9, Math.PI * 0.1, o.P.carrie); b.solid(3.05, 3.55, 0.65, 1.15);
  b.item({ id: 'f0', kind: 'hs', label: 'Çerçevedeki fotoğraf', mesh: frame, reach: 2.0 });
  talkItem(b, 'carrie', npcs.carrie, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 4.2, z: 4.5, yaw: 0.3 }, exit: p => p.z > 5.25 });
}

export function buildMoyamensing(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[5, 2, 3]]);
  scene.fog = new THREE.Fog('#0a0a0c', 6, 20);
  const stone = M('#ffffff', { map: T.brick('#4a4640', [4, 2]), roughness: 1 });
  room(b, { x0: 0, x1: 10, z0: 0, z1: 7, h: 3.4, door: 7, wall: stone, floor: M('#ffffff', { map: T.tiles('#3a3834', '#34322e', [8, 6]) }) });
  // hücreler (batı duvarı boyunca)
  for (let i = 0; i < 3; i++) {
    const z0 = 0.2 + i * 2.2;
    b.box(2.2, 3.4, 0.2, 1.1, 1.7, z0 + 2.1, stone, { solid: true });
    for (let k = 0; k < 9; k++) b.cyl(0.025, 0.025, 3.2, 2.3, 1.6, z0 + 0.1 + k * 0.22, steel).userData.see = 1;
    b.solid(2.2, 2.4, z0, z0 + 2.1);
    b.box(0.8, 0.35, 1.8, 0.5, 0.2, z0 + 1, M('#3a3a34'));
  }
  b.box(2.4, 0.07, 1.1, 6.5, 0.78, 2.0, wood('#2a1a10'), { solid: true }); b.box(2.3, 0.74, 1.0, 6.5, 0.37, 2.0, wood('#2a1a10'));
  const tin = b.box(0.4, 0.15, 0.28, 6.0, 0.9, 2.1, M('#6a6a6a', { metalness: 0.7, roughness: 0.4 }));
  const pocket = new THREE.Group(); b.cyl(0.06, 0.06, 0.02, 7.0, 0.83, 2.0, M('#c8a040', { metalness: 0.8 }), { parent: pocket }); [0, 1, 2].forEach(i => b.box(0.12, 0.005, 0.08, 7.3 + i * 0.05, 0.82 + i * 0.006, 2.2 - i * 0.04, M('#efe6d2'), { parent: pocket })); b.add(pocket);
  b.box(2.4, 1.6, 0.04, 6.5, 2.1, 0.11, M('#ffffff', { map: T.picture('usmap', 128, 80, (g, w, h) => { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a4a3a'; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#8a1a1a'; [[30, 40], [60, 44], [66, 30], [74, 26], [92, 22], [104, 40]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }); g.strokeStyle = '#8a1a1a'; g.beginPath(); g.moveTo(104, 40); g.lineTo(60, 44); g.lineTo(66, 30); g.lineTo(74, 26); g.lineTo(92, 22); g.stroke(); }) }));
  const l = b.lamp(5, 2.6, 3.5, '#ffd890', dark ? 3 : 1.5, 9); flicker(b, l, dark ? 3 : 1.5);
  b.sphere(0.12, 5, 2.8, 3.5, M('#fff0d0', { emissive: '#ffd090', emissiveIntensity: 1 }), { cast: false });
  const npcs = {};
  npcs.gayle = npc(b, 6.5, 1.15, 0, o.P.gayle, { sit: true }); b.solid(6.2, 6.8, 0.85, 1.45);
  npcs.webb = npc(b, 1.4, 3.5, Math.PI / 2, o.P.webb); b.solid(1.15, 1.65, 3.25, 3.75);
  npcs.hedley = npc(b, 1.4, 5.65, Math.PI / 2, o.P.hedley); b.solid(1.15, 1.65, 5.4, 5.9);   // kadavra planını anlatan tanık: o olmadan vaka çözülemez
  b.item({ id: 'p0', kind: 'hs', label: 'Webb\'in teneke kutusu', mesh: tin, reach: 2.0 });
  b.item({ id: 'p1', kind: 'hs', label: 'Webb\'in cebinden çıkanlar', mesh: pocket, reach: 2.0 });
  talkItem(b, 'gayle', npcs.gayle, o.P);
  talkItem(b, 'webb', npcs.webb, o.P, 2.8);
  talkItem(b, 'hedley', npcs.hedley, o.P, 2.8);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, npcs, spawn: { x: 7, z: 6.3, yaw: 0.3 }, exit: p => p.z > 7.25 });
}

export function buildTorontoCellar(scene, o) {
  const b = new Builder();
  inside(b, scene, o, []);
  scene.fog = new THREE.Fog('#060606', 4, 16);
  const stone = M('#ffffff', { map: T.brick('#3a3630', [3, 1]), roughness: 1 });
  room(b, { x0: 0, x1: 6, z0: 0, z1: 5, h: 2.3, door: 5, wall: stone, floor: M('#ffffff', { map: T.dirt('#3a3026', [4, 4]), roughness: 1 }), ceil: wood('#2a2018') });
  for (let x = 0.5; x < 6; x += 1.1) b.box(0.18, 0.2, 5, x, 2.2, 2.5, wood('#2a2018'), { cast: false });
  // yukarı merdiven
  for (let i = 0; i < 7; i++) b.box(1.0, 0.1, 0.3, 5.3, 0.15 + i * 0.3, 1.0 + i * 0.32, wood('#3a2a1c'), { cast: false });
  b.solid(4.8, 5.8, 0.9, 3.2);
  // kar ışığı sızan küçük pencere
  b.box(0.8, 0.35, 0.05, 2, 2.0, 0.1, M('#c8d0e0', { emissive: '#8a98b0', emissiveIntensity: 0.7 }), { cast: false });
  b.lamp(2, 1.8, 0.5, '#a8b8d8', 1.2, 4);
  const spade = new THREE.Group(); b.cyl(0.025, 0.025, 1.1, 4.3, 0.75, 4.6, wood('#5a4028'), { parent: spade, rz: 0.15 }); b.box(0.22, 0.28, 0.02, 4.38, 0.15, 4.6, M('#5a5a5a', { metalness: 0.6 }), { parent: spade }); b.add(spade);
  const patch = b.plane(1.2, 0.8, 1.4, 0.015, 3.6, M('#1e1812', { roughness: 1 }), { rx: -Math.PI / 2 });
  b.box(1.2, 0.08, 0.8, 1.4, 0.02, 3.6, M('#241c14', { roughness: 1 }), { cast: false });
  const trunk = b.box(1.2, 0.6, 0.7, 4.2, 0.3, 0.6, wood('#4a3020'), { solid: true });
  b.cyl(0.03, 0.03, 0.02, 4.2, 0.61, 0.6, M('#050505'));
  b.box(0.04, 0.04, 0.9, 3.4, 0.02, 1.2, M('#2a2420'), { ry: 0.6 });
  const lan = b.lamp(3, 1.0, 2.4, '#ffb060', 2.6, 6); flicker(b, lan, 2.6);
  b.cyl(0.08, 0.1, 0.2, 3, 0.1, 2.4, M('#3a2a1a', { metalness: 0.5 })); b.sphere(0.06, 3, 0.25, 2.4, M('#ffd890', { emissive: '#ffa040', emissiveIntensity: 1.5 }), { cast: false });
  b.item({ id: 't0', kind: 'hs', label: 'Komşunun küreği', mesh: spade, reach: 2.0 });
  b.item({ id: 't1', kind: 'hs', label: 'Bodrumun zemini', mesh: patch, reach: 2.0, hidden: true });
  b.item({ id: 't2', kind: 'hs', label: 'Büyük sandık', mesh: trunk, reach: 2.0, hidden: true });
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, spawn: { x: 4.2, z: 4.4, yaw: 0.6 }, exit: p => p.z > 5.25 });
}

export function buildCastleShop(scene, o) {
  const b = new Builder();
  const dark = inside(b, scene, o, [[4, 2, 3]]);
  room(b, { x0: 0, x1: 9, z0: 0, z1: 6, h: 3.2, door: 3.2, wall: M('#ffffff', { map: T.wood('#3a2818', [3, 1]) }), floor: M('#ffffff', { map: T.tiles('#2a2624', '#d8d0c0', [9, 6]) }) });
  for (let s = 0; s < 6; s++) for (let i = 0; i < 18; i++) b.cyl(0.07, 0.07, 0.22, 0.5 + i * 0.45, 0.5 + s * 0.45, 0.25, M(['#e8e0d0', '#2a4a6a', '#5a2a1a', '#3a5a2a'][(i * 3 + s) % 4], { roughness: 0.2 }), { cast: false });
  b.solid(0, 9, 0, 0.5);
  const shelves = b.box(8.6, 0.05, 0.4, 4.5, 2.9, 0.25, wood('#2a1a10'));
  b.box(6, 1.0, 0.7, 4.5, 0.5, 2.2, wood('#2a1a10'), { solid: true }); b.box(6, 0.05, 0.8, 4.5, 1.02, 2.2, M('#d8d0c0', { roughness: 0.3 }));
  const reg = b.box(0.5, 0.06, 0.38, 3.0, 1.08, 2.2, M('#3a1a14', { roughness: 0.6 }));
  b.box(0.48, 0.005, 0.36, 3.0, 1.115, 2.2, M('#efe6d2'));
  b.box(0.3, 0.22, 0.25, 5.5, 1.15, 2.2, M('#c8a040', { metalness: 0.7 }));
  // soda çeşmesi, merdiven (kapalı)
  b.box(1.2, 1.2, 0.6, 8.1, 0.6, 4.5, M('#d8d4cc', { roughness: 0.2 }), { solid: true }); [7.8, 8.4].forEach(x => b.cyl(0.03, 0.03, 0.4, x, 1.4, 4.4, M('#c8a040', { metalness: 0.8 })));
  for (let i = 0; i < 6; i++) b.box(1.0, 0.12, 0.3, 0.6, 0.2 + i * 0.4, 5.6 - i * 0.3, wood('#2a1a10'), { cast: false });
  b.solid(0, 1.1, 3.8, 6);
  b.box(0.06, 2.2, 1.0, 0.9, 1.1, 3.5, wood('#1a1210'));
  const ls = [[3, 3.5], [6.5, 3.5]].map(([x, z]) => { lampHang(b, x, 2.6, z, true, false, 3); return b.lights.lamps[b.lights.lamps.length - 1]; });
  ls.forEach(l => flicker(b, l, 3));
  const npcs = {};
  npcs.quill = npc(b, 6.0, 1.4, 0, o.P.quill); b.solid(5.75, 6.25, 1.15, 1.65);
  const broom = b.cyl(0.02, 0.02, 1.4, 6.5, 0.7, 1.5, wood('#6a5030'), { rz: 0.2 });
  b.item({ id: 'k0', kind: 'hs', label: 'Otel defteri', mesh: reg, reach: 2.0 });
  b.item({ id: 'k1', kind: 'hs', label: 'Eczanenin rafları', mesh: shelves, reach: 3.0, hidden: true });
  talkItem(b, 'quill', npcs.quill, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3.2, z: 5.3, yaw: 0 }, exit: p => p.z > 6.25 });
}

export function buildCastleUpstairs(scene, o) {
  const b = new Builder();
  inside(b, scene, o, []);
  scene.fog = new THREE.Fog('#050505', 3, 15);
  const wp = M('#ffffff', { map: T.wallpaper('#3a2a2a', '#422e2e', [3, 1]) });
  room(b, { x0: 0, x1: 12, z0: 0, z1: 7, h: 2.8, door: 10.5, wall: wp, floor: M('#ffffff', { map: T.wood('#2a1a12', [6, 4]) }) });
  // koridor bölmeleri: kuzey ve güney koridorları arasında odalar
  const door = (x, z, ry, open) => { const d = b.box(0.9, 2.1, 0.06, x, 1.05, z, M('#ffffff', { map: T.wood('#1a1210') }), { ry }); b.sphere(0.035, x + (ry ? 0 : 0.3), 1.05, z + (ry ? 0.3 : 0.05), M('#a08040', { metalness: 0.8 })); return d; };
  b.wall('x', 3.0, 0, 9, 2.8, 0.15, wp, [{ a: 7.2, b: 8.2, y0: 0, y1: 2.15 }]);
  b.wall('x', 4.6, 2, 12, 2.8, 0.15, wp, [{ a: 9.9, b: 11.1, y0: 0, y1: 2.15 }]);
  [1.0, 2.6, 4.2, 5.8].forEach((x, i) => door(x, 3.09, 0));
  [3.5, 5.2, 6.9, 8.6].forEach(x => door(x, 4.51, 0));
  // açılan kapı: arkasında tuğla duvar
  const brick = b.box(0.9, 2.1, 0.1, 6.3, 1.05, 2.85, M('#ffffff', { map: T.brick('#5a3a2a', [1, 1]) }));
  const openD = b.box(0.9, 2.1, 0.06, 5.85, 1.05, 3.3, M('#ffffff', { map: T.wood('#1a1210') }), { ry: Math.PI / 2 });
  // tavana çıkan merdiven
  for (let i = 0; i < 7; i++) b.box(0.8, 0.12, 0.3, 0.6, 0.2 + i * 0.36, 5.0 + i * 0.28, wood('#2a1a12'), { cast: false });
  b.solid(0.1, 1.1, 4.8, 7);
  // kuzey: Webb'in yatak odası köşesi ve dolap; kasa kapısı
  b.box(1.0, 2.2, 0.55, 9.8, 1.1, 0.45, wood('#2a1810'), { solid: true });
  const closet = b.box(0.9, 2.0, 0.04, 9.8, 1.05, 0.74, wood('#3a2418'));
  const vault = b.box(1.1, 2.1, 0.12, 11.2, 1.05, 0.12, M('#3a3c40', { metalness: 0.8, roughness: 0.35 }));
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 6, 16), M('#8a8a8a', { metalness: 0.9 })); wheel.position.set(11.2, 1.1, 0.22); b.add(wheel);
  b.box(1.6, 0.5, 1.9, 9.6, 0.25, 1.8, M('#ffffff', { map: T.fabric('#3a2a2a') }), { solid: true });
  // gaz boruları tavan boyunca
  for (let z of [0.3, 3.3, 4.8]) b.cyl(0.03, 0.03, 12, 6, 2.65, z, M('#4a4a4a', { metalness: 0.7 }), { rz: Math.PI / 2, cast: false });
  const l1 = b.lamp(8, 2.2, 5.8, '#ffc070', 2.2, 7); flicker(b, l1, 2.2);
  const l2 = b.lamp(4, 2.2, 1.5, '#ffb060', 1.4, 6); flicker(b, l2, 1.4);
  b.sphere(0.08, 8, 2.4, 5.8, M('#fff0d0', { emissive: '#ffd090', emissiveIntensity: 1 }), { cast: false });
  b.item({ id: 'u0', kind: 'hs', label: 'Koridorun sonundaki kapı', mesh: brick, reach: 2.4 });
  b.item({ id: 'u1', kind: 'hs', label: 'Webb\'in dolabı', mesh: closet, reach: 2.0, hidden: true });
  b.item({ id: 'u2', kind: 'hs', label: 'Çelik kapı', mesh: vault, reach: 2.2 });
  void openD;
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, spawn: { x: 10.5, z: 6.3, yaw: 0.2 }, exit: p => p.z > 7.25 });
}

export function buildCastleBasement(scene, o) {
  const b = new Builder();
  inside(b, scene, o, []);
  scene.fog = new THREE.Fog('#040404', 3, 14);
  const stone = M('#ffffff', { map: T.brick('#3a342c', [4, 1]), roughness: 1 });
  room(b, { x0: 0, x1: 10, z0: 0, z1: 7, h: 2.6, door: 8.5, wall: stone, floor: M('#ffffff', { map: T.dirt('#2e2822', [6, 4]), roughness: 1 }), ceil: wood('#1e1812') });
  for (let x = 0.5; x < 10; x += 1.2) b.box(0.2, 0.22, 7, x, 2.5, 3.5, wood('#1e1812'), { cast: false });
  // fırın
  const furnace = b.box(1.6, 1.9, 1.4, 2, 0.95, 0.9, M('#2a2622', { metalness: 0.4, roughness: 0.7 }), { solid: true });
  b.box(0.7, 0.6, 0.04, 2, 0.8, 1.62, M('#ff6a20', { emissive: '#ff4a10', emissiveIntensity: 1.6 }), { cast: false });
  b.cyl(0.18, 0.18, 1.2, 2, 2.4, 0.6, M('#2a2622', { metalness: 0.5 }));
  const fl = b.lamp(2, 0.9, 2.2, '#ff7a30', 3, 6); let t = 0; b.anim.push(dt => { t += dt; fl.intensity = 2.6 + Math.sin(t * 9) * 0.6 + Math.sin(t * 23) * 0.3; });
  // tahtalarla örtülü köşe
  const boards = new THREE.Group(); for (let i = 0; i < 5; i++) b.box(0.25, 0.04, 1.6, 8.0 + i * 0.3, 0.03, 1.2, wood('#3a2a1a'), { parent: boards, ry: rnd(-0.05, 0.05) }); b.add(boards);
  // kadavra masası ve kayışlar
  b.box(2.0, 0.1, 0.8, 5.5, 0.9, 1.0, M('#8a8680', { roughness: 0.6 }), { solid: true }); [[4.7, 0.7], [6.3, 0.7], [4.7, 1.3], [6.3, 1.3]].forEach(([x, z]) => b.box(0.1, 0.85, 0.1, x, 0.42, z, M('#4a4640')));
  [5.0, 6.0].forEach(x => b.box(0.06, 0.02, 0.85, x, 0.96, 1.0, M('#2a1a10')));
  for (let i = 0; i < 3; i++) b.cyl(0.35, 0.35, 0.9, 0.6, 0.45, 4 + i * 0.8, wood('#3a2a1a'), { solid: true });
  b.box(0.8, 0.8, 0.8, 9.3, 0.4, 5.2, wood('#3a2a1a'), { solid: true });
  const lan = b.lamp(6, 1.8, 4.5, '#ffb060', 1.0, 6); flicker(b, lan, 1.0);
  b.item({ id: 'b0', kind: 'hs', label: 'Büyük fırın', mesh: furnace, reach: 2.4 });
  b.item({ id: 'b1', kind: 'hs', label: 'Tahtalarla örtülü köşe', mesh: boards, reach: 2.0, hidden: true });
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, spawn: { x: 8.5, z: 6.3, yaw: 0.4 }, exit: p => p.z > 7.25 });
}

export function buildMorgue(scene, o) {
  const b = new Builder();
  inside(b, scene, o, []);
  scene.fog = new THREE.Fog('#0a0a0c', 8, 22);
  room(b, { x0: 0, x1: 8, z0: 0, z1: 6, h: 3.0, door: 4, wall: M('#ffffff', { map: T.tiles('#c8d0cc', '#bcc4c0', [6, 3]), roughness: 0.75 }), floor: M('#ffffff', { map: T.tiles('#4a4c4a', '#424442', [8, 6]) }) });
  [[2.5, 2.0], [5.5, 2.0]].forEach(([x, z], i) => {
    b.box(2.0, 0.12, 0.8, x, 0.9, z, M('#c8ccd0', { metalness: 0.5, roughness: 0.3 }), { solid: true });
    b.box(0.15, 0.85, 0.15, x, 0.42, z, M('#8a8e90', { metalness: 0.5 }));
    if (i === 0) { b.box(1.8, 0.25, 0.6, x, 1.08, z, M('#e8e6e0', { roughness: 1 })); b.sphere(0.14, x - 0.8, 1.15, z, M('#e8e6e0', { roughness: 1 })); }
  });
  for (let i = 0; i < 6; i++) b.box(0.7, 0.6, 0.05, 1 + i * 1.2, 1.2, 0.11, M('#a8acb0', { metalness: 0.6 }), { cast: false });
  b.box(1.6, 0.06, 0.6, 6.8, 0.9, 4.4, M('#e8e6e0'), { solid: true });
  const glass = M('#d8eaf0', { transparent: true, opacity: 0.45, roughness: 0.05 });
  for (let i = 0; i < 5; i++) b.cyl(0.05, 0.05, 0.25, 6.2 + i * 0.3, 1.05, 4.4, glass);
  [[2.5, 2.0], [5.5, 2.0]].forEach(([x, z]) => { b.cyl(0.02, 0.02, 0.6, x, 2.7, z, M('#222')); b.sphere(0.15, x, 2.35, z, M('#fff0d0', { emissive: '#ffe8c0', emissiveIntensity: 1 }), { cast: false }); b.lamp(x, 2.2, z, '#f0f0e0', 2, 7); });
  npc(b, 4, 2.9, 0, o.P.matthews);
  b.solid(3.75, 4.25, 2.65, 3.15);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, spawn: { x: 4, z: 5.3, yaw: 0 }, exit: p => p.z > 6.25 });
}
