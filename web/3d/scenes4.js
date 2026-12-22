// Vaka 3 (Corrèze, Ocak 1840): karlı köy, Glandier şatosu, dökümhane ve değirmen, eczane, adliye, mezarlık.
import { npc } from './detective.js';
import * as THREE from 'three';
import { Builder, M, T } from './kit.js';
import { environment } from './scenes.js';
import { sign, paper, room, lampHang, stairItem } from './scenes3.js';

const rnd = (a, b) => a + Math.random() * (b - a);

function winterSky(b, night) {
  b.g.traverse(o => {
    if (o.material && o.material.uniforms && o.material.uniforms.top) { o.material.uniforms.top.value.set(night ? '#06070c' : '#8a929c'); o.material.uniforms.bot.value.set(night ? '#1a1c24' : '#c8ccd0'); }
    if (o.isDirectionalLight) { o.intensity *= night ? 0.7 : 0.55; o.color.set(night ? '#8090c0' : '#e8eef8'); }
  });
}
const snowTex = rep => T.dirt('#d4d8de', rep);
function snowfall(b, area, count) {
  const pos = new Float32Array(count * 3), sp = [];
  for (let i = 0; i < count; i++) { pos[i * 3] = rnd(area.x0, area.x1); pos[i * 3 + 1] = rnd(0, 12); pos[i * 3 + 2] = rnd(area.z0, area.z1); sp.push(rnd(0.5, 1.1)); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.07, transparent: true, opacity: 0.85, depthWrite: false }));
  pts.frustumCulled = false; b.add(pts);
  let t = 0;
  b.anim.push(dt => {
    t += dt;
    for (let i = 0; i < count; i++) {
      let y = pos[i * 3 + 1] - sp[i] * dt; pos[i * 3] += Math.sin(t * 0.7 + i) * dt * 0.25;
      if (y < 0) { y = 12; pos[i * 3] = rnd(area.x0, area.x1); pos[i * 3 + 2] = rnd(area.z0, area.z1); }
      pos[i * 3 + 1] = y;
    }
    geo.attributes.position.needsUpdate = true;
  });
}
function bareTree(b, x, z, s = 1) {
  const bark = M('#2a2420', { roughness: 1 });
  b.cyl(0.12 * s, 0.22 * s, 3.4 * s, x, 1.7 * s, z, bark, { solid: true });
  for (let i = 0; i < 6; i++) {
    const br = b.cyl(0.03 * s, 0.07 * s, rnd(1.2, 2.2) * s, x, rnd(2.2, 3.6) * s, z, bark);
    br.rotation.z = rnd(-1.0, 1.0); br.rotation.x = rnd(-0.8, 0.8); br.position.x += Math.sin(br.rotation.z) * -0.5 * s; br.position.z += Math.sin(br.rotation.x) * 0.5 * s;
  }
}
/* taş ev: dir=+1 ön yüz +z, dir=-1 ön yüz -z. Dik arduvaz çatı, üstünde kar. */
function stoneHouse(b, x, zf, w, h, dir, o = {}) {
  const d = o.d || 6, cz = zf - dir * d / 2;
  const stone = M('#ffffff', { map: T.brick(o.stone || '#6a645a', [w / 2.6, h / 2.2]), roughness: 1 });
  b.box(w, h, d, x, h / 2, cz, stone, { solid: true });
  const slate = M('#2a2c32', { roughness: 0.6 }), snow = M('#e8ecf0', { roughness: 0.9 });
  const pitch = 0.75, half = d / 2 / Math.cos(pitch) + 0.3;
  [-1, 1].forEach(sd => {
    const ry = h + Math.sin(pitch) * (half - 0.3) / 2, rz = cz + sd * Math.cos(pitch) * (half - 0.3) / 2;
    const r = b.box(w + 0.4, 0.14, half, x, ry, rz, slate); r.rotation.x = sd * pitch;
    const sn = b.box(w + 0.42, 0.06, half * 0.85, x, ry + 0.09, rz, snow); sn.rotation.x = sd * pitch;
  });
  const tri = new THREE.Shape(); const rh = Math.tan(pitch) * d / 2;
  tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, rh); tri.lineTo(-d / 2, 0);
  [-1, 1].forEach(sx => { const gm = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.2, bevelEnabled: false }), stone); gm.rotation.y = Math.PI / 2; gm.position.set(x + sx * (w / 2 - 0.1) - 0.1, h, cz); gm.castShadow = true; b.add(gm); });
  b.box(0.7, 1.6, 0.7, x + w / 3, h + rh * 0.7, cz, stone);
  const doorX = x + (o.doorOff || 0);
  b.box(1.0, 2.1, 0.08, doorX, 1.05, zf + dir * 0.03, M('#ffffff', { map: T.wood(o.door || '#3a2818') }));
  b.box(1.3, 0.25, 0.2, doorX, 2.25, zf + dir * 0.08, M('#8a8478'));
  for (let wx = -w / 2 + 1; wx <= w / 2 - 0.9; wx += 1.8) {
    if (Math.abs(wx - (o.doorOff || 0)) < 0.9) continue;
    if ((o.skipWin || []).some(sx => Math.abs(x + wx - sx) < 1.0)) continue;   // başka kapı/levha olan yere pencere koyma
    const on = o.lit && Math.random() < 0.6;
    b.box(0.7, 0.9, 0.05, x + wx, 1.5, zf + dir * 0.03, M(on ? '#ffc070' : '#14161a', on ? { emissive: '#ff9a30', emissiveIntensity: 1.0 } : {}), { cast: false });
    b.box(0.85, 0.08, 0.08, x + wx, 1.5, zf + dir * 0.06, M('#4a3a2a'), { cast: false });
    b.box(0.9, 0.12, 0.25, x + wx, 1.0, zf + dir * 0.1, M('#8a8478'), { cast: false });
    b.box(0.08, 0.95, 0.06, x + wx - 0.44, 1.5, zf + dir * 0.06, M('#3a4a3a'), { cast: false }); b.box(0.08, 0.95, 0.06, x + wx + 0.44, 1.5, zf + dir * 0.06, M('#3a4a3a'), { cast: false });
  }
  if (o.sign) b.box(o.signW || 2.2, 0.42, 0.06, doorX, 2.7, zf + dir * 0.06, sign(o.sign, o.signW || 2.2, 0.42, o.signBg || '#2a2018', o.signFg || '#e8dcc0'));
  return { doorX, doorZ: zf + dir * 0.4, dir };
}
const talkItem = (b, k, g, P, reach = 2.4) => b.item({ id: k, kind: 'talk', label: 'Konuş: ' + P[k].name, mesh: g, npc: g, reach });
function stoneFloor(rep) { return M('#ffffff', { map: T.tiles('#5a5650', '#4e4a44', rep), roughness: 0.9 }); }
function stoneWall(rep) { return M('#ffffff', { map: T.brick('#6a645a', rep), roughness: 1 }); }

/* Mezarlık yolu: adliyeyle yanındaki evin arasından kuzeye giden patika, sonunda demir kapılı mezarlık duvarı. */
function cemeteryPath(b, night) {
  const x = -3.8, gz = -21;
  const wallS = stoneWall([4, 1]), snow = M('#e8ecf0', { roughness: 0.9 });
  // hafif kıvrılan çiğnenmiş toprak
  const geo = new THREE.PlaneGeometry(1.9, 17, 2, 24); geo.rotateX(-Math.PI / 2);
  const ps = geo.attributes.position;
  for (let i = 0; i < ps.count; i++) { const z = ps.getZ(i); ps.setX(i, ps.getX(i) * (0.9 + 0.16 * Math.sin(z * 1.7)) + Math.sin(z * 0.55 + 0.6) * 0.32); }
  const trail = new THREE.Mesh(geo, M('#ffffff', { map: T.dirt('#75695a', [1, 7]), roughness: 1 })); trail.position.set(x, 0.004, gz + 8.4); trail.receiveShadow = true; b.add(trail);
  // iki yanda alçak taş duvar, üstünde kar
  const wall = (cx, cz, w, h, d) => { b.box(w, h, d, cx, h / 2, cz, wallS, { solid: true }); b.box(w + 0.08, 0.07, d + 0.08, cx, h + 0.03, cz, snow, { cast: false }); };
  wall(-6.4, -17.6, 0.4, 0.85, 7); wall(-1.1, -18, 0.4, 0.85, 6.2);
  // mezarlık duvarı ve kapısı
  wall(-10.2, gz, 10.2, 1.5, 0.45); wall(2.7, gz, 10.2, 1.5, 0.45);
  [-1, 1].forEach(s => { b.box(0.6, 2.5, 0.6, x + s * 1.35, 1.25, gz, wallS, { solid: true }); b.box(0.74, 0.12, 0.74, x + s * 1.35, 2.56, gz, snow, { cast: false }); });
  const iron = M('#141414', { metalness: 0.6, roughness: 0.5 });
  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.045, 6, 20, Math.PI), iron); arch.position.set(x, 2.5, gz); arch.scale.y = 0.75; b.add(arch);
  b.box(2.2, 0.3, 0.04, x, 2.62, gz, sign('CIMETIÈRE', 2.2, 0.3, '#1a1a1a', '#d8d0bc'), { cast: false });
  b.box(0.07, 0.6, 0.05, x, 3.6, gz, iron); b.box(0.36, 0.07, 0.05, x, 3.7, gz, iron);
  const leaves = [-1, 1].map(s => {
    const g = new THREE.Group(); g.position.set(x + s * 1.03, 0, gz); b.add(g);
    for (let i = 0; i <= 6; i++) b.box(0.03, 1.75, 0.03, -s * (0.04 + i * 0.155), 0.95, 0, iron, { parent: g, cast: false });
    [0.25, 1.65].forEach(y => b.box(1.0, 0.05, 0.04, -s * 0.5, y, 0, iron, { parent: g, cast: false }));
    return [g, s];
  });
  const col = { x0: x - 1.1, x1: x + 1.1, z0: gz - 0.15, z1: gz + 0.15 }; b.cols.push(col);
  // arkada, sisin içinde mezarlar; oyuncu kapıdan geçince mezarlık sahnesine gider
  b.solid(-16, 9, gz - 2.2, gz - 1.6);
  const cross = M('#4a4640', { roughness: 1 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    const cx = -11 + c * 2.7 + rnd(-0.3, 0.3), cz = gz - 2.2 - r * 2 + rnd(-0.3, 0.3); if (Math.abs(cx - x) < 0.9) continue;
    if (Math.random() < 0.6) { b.box(0.12, 1.15, 0.09, cx, 0.57, cz, cross); b.box(0.58, 0.11, 0.09, cx, 0.85, cz, cross); } else b.box(0.65, 0.85, 0.14, cx, 0.42, cz, cross).rotation.z = rnd(-0.1, 0.1);
  }
  bareTree(b, -9, gz - 3.4, 1.3); bareTree(b, 2.6, gz - 5, 1.2);
  // kapı feneri
  b.box(0.2, 0.3, 0.2, x + 1.35, 2.78, gz, M('#e8b070', { emissive: night ? '#ffa040' : '#000', emissiveIntensity: night ? 0.8 : 0 }), { cast: false });
  if (night) b.lamp(x + 0.9, 2.5, gz + 1.2, '#ffb060', 2.4, 8);
  return { x, gz, setOpen(o) { leaves.forEach(([g, s]) => { g.rotation.y = o ? -s * 1.35 : 0; }); const i = b.cols.indexOf(col); if (o && i >= 0) b.cols.splice(i, 1); else if (!o && i < 0) b.cols.push(col); } };
}

/* ======================================================================
   KÖY (harita yerine): karlı tek sokak, meydan, nehir ve köprü
   ====================================================================== */
export function buildVillage(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 0, sunZ: 25, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 18 || o.hour < 8;
  winterSky(b, night);
  scene.fog = new THREE.Fog(night ? '#0c0e14' : '#b4bac2', 4, night ? 34 : 44);
  b.plane(200, 200, 0, -0.02, 0, M('#ffffff', { map: snowTex([60, 60]), roughness: 0.95 }), { rx: -Math.PI / 2 });
  // çamurlu karlı yol
  b.plane(90, 5, 0, -0.01, 0, M('#ffffff', { map: T.dirt('#6a6458', [40, 3]), roughness: 0.8 }), { rx: -Math.PI / 2 });
  b.plane(14, 12, 2, -0.008, -2, M('#ffffff', { map: T.tiles('#7a766e', '#6e6a62', [7, 6]), roughness: 0.9 }), { rx: -Math.PI / 2 });
  b.solid(-42, 42, 9, 10); b.solid(-42, -6.6, -16, -15); b.solid(-0.9, 42, -16, -15); b.solid(-43, -42, -16, 10); b.solid(42, 43, -16, 10);
  snowfall(b, { x0: -36, x1: 36, z0: -24, z1: 10 }, o.mobile ? 600 : 1900);
  const doors = {};
  // meydan: adliye (kuzey), eczane (güney), çeşme
  doors.court = stoneHouse(b, 4, -8, 10, 4.6, 1, { lit: true, sign: 'MAIRIE · JUSTICE', signW: 3.2, stone: '#8a8274', d: 7, skipWin: [1.8, 7.6] });
  b.box(1.0, 2.1, 0.08, 7.6, 1.05, -7.96, M('#ffffff', { map: T.wood('#2a2a2a') }));
  b.box(1.5, 0.35, 0.05, 7.6, 2.4, -7.93, sign('LABORATUVAR', 1.5, 0.35, '#2a2a2a', '#d8e8e0'));
  doors.lab = { doorX: 7.6, doorZ: -7.6, dir: 1 };
  // üç renkli bayrak
  b.cyl(0.04, 0.05, 6, 4, 6.6, -7.6, M('#ddd'));
  const fl = new THREE.Group(); fl.position.set(4.5, 8.8, -7.6);
  [['#1a3a8a', 0], ['#f0f0f0', 0.4], ['#c82a2a', 0.8]].forEach(([c, ox]) => b.box(0.4, 0.7, 0.02, ox, 0, 0, M(c, { side: THREE.DoubleSide }), { parent: fl }));
  b.add(fl); let ft = 0; b.anim.push(dt => { ft += dt; fl.rotation.y = Math.sin(ft * 1.8) * 0.2; });
  doors.pharmacy = stoneHouse(b, -4, 6, 8, 4.2, -1, { lit: night, sign: 'PHARMACIE', signBg: '#1a3a2a', signFg: '#e8e0b0' });
  b.cyl(0.08, 0.08, 0.8, -4 + 2.4, 2.9, 5.7, M('#2a2a2a'));
  b.sphere(0.22, -4 + 2.4, 2.4, 5.7, M('#40a060', { emissive: '#208040', emissiveIntensity: night ? 1.4 : 0.4, transparent: true, opacity: 0.9 }));
  // çeşme
  b.cyl(1.2, 1.3, 0.6, 2, 0.3, -2, M('#ffffff', { map: T.brick('#7a746a', [3, 1]) }), { solid: true });
  b.cyl(1.1, 1.1, 0.04, 2, 0.58, -2, M('#c8d8e4', { roughness: 0.05, metalness: 0.3 }));
  b.cyl(0.12, 0.15, 1.6, 2, 1.1, -2, M('#7a746a'));
  // diğer evler
  stoneHouse(b, -10, -8, 7, 4.2, 1, { lit: night }); stoneHouse(b, 16, -8, 7, 4.4, 1, { lit: night, stone: '#5e584e' });
  stoneHouse(b, -15, 6, 8, 4.0, -1, { lit: night, stone: '#726a5e' }); stoneHouse(b, 7, 6, 8, 4.4, -1, { lit: night });
  // kilise (kuzey batı)
  const chS = stoneWall([4, 3]);
  b.box(7, 6.5, 12, -20, 3.25, -15, chS, { solid: true });
  [-1, 1].forEach(sd => { const r = b.box(7.6, 0.2, 7.2, -20 + sd * 1.9, 7.6, -15, M('#2a2c32'), { ry: Math.PI / 2 }); r.rotation.z = sd * 0.9; });
  b.box(3, 12, 3, -20, 6, -8.6, chS, { solid: true });
  b.cyl(0.01, 2.2, 3.2, -20, 13.6, -8.6, M('#2a2c32'), { seg: 4 });
  b.box(0.1, 1.0, 0.1, -20, 15.6, -8.6, M('#111')); b.box(0.6, 0.1, 0.1, -20, 15.8, -8.6, M('#111'));
  b.box(1.1, 2.4, 0.08, -20, 1.2, -7.08, M('#ffffff', { map: T.wood('#2a1a10') }));
  const yol = cemeteryPath(b, night);
  // şato kapısı (batı ucu): yıkık manastır duvarları
  const mon = stoneWall([8, 3]);
  b.box(0.8, 5, 18, -38, 2.5, -2, mon, { solid: true });
  b.box(6, 4.2, 0.8, -36, 2.1, -6.5, mon, { solid: true }); b.box(6, 4.2, 0.8, -36, 2.1, 4.5, mon, { solid: true });
  [[-34.4, -1.6], [-34.4, 1.6]].forEach(([x, z]) => b.cyl(0.7, 0.8, 5.5, x, 2.75, z, mon, { solid: true }));
  b.box(0.6, 0.8, 3.8, -34.4, 5.0, 0, mon);
  b.box(2.4, 0.45, 0.06, -34.1, 4.4, 0, sign('LE GLANDIER', 2.4, 0.45, '#2a2018', '#d8c8a0'), {}).rotation.y = Math.PI / 2;
  doors.chateau = { doorX: -35.4, doorZ: 0, side: true };
  // uzaktaki şato kuleleri
  b.cyl(1.6, 1.8, 11, -46, 5.5, -6, mon); b.cyl(0.01, 2.2, 3, -46, 12.5, -6, M('#2a2c32'), { seg: 8 });
  b.box(10, 8, 8, -48, 4, 2, mon);
  // doğu ucu: köy burada biter (karlı taş duvar); dökümhane/değirmen sokağın güneyinde, posta arabasının yanında
  const endW = stoneWall([6, 1]);
  b.box(0.6, 1.5, 12, 27, 0.75, -0.5, endW, { solid: true });
  [[27, -6.6], [27, 5.6]].forEach(([x, z]) => b.box(0.8, 1.9, 0.8, x, 0.95, z, endW, { solid: true }));
  b.solid(27, 43, -16, 10);
  doors.mill = stoneHouse(b, 16.4, 6, 8, 4.6, -1, { lit: night, sign: 'FORGES FERRAND', signW: 2.8, stone: '#5a544a', door: '#2a2018' });
  // değirmen arkı ve su çarkı (binanın doğu yanında)
  const water = M('#3a4a58', { roughness: 0.08, metalness: 0.3 });
  b.box(1.6, 0.5, 7, 21.6, 0.25, 9.4, stoneWall([2, 1]), { solid: true }); b.plane(1.2, 6.8, 21.6, 0.52, 9.4, water, { rx: -Math.PI / 2 });
  const wheel = new THREE.Group(); wheel.position.set(21.6, 1.8, 8.6); wheel.rotation.y = Math.PI / 2;
  const ww = M('#ffffff', { map: T.wood('#3a2a1c') });
  b.cyl(1.4, 1.4, 0.3, 0, 0, 0, ww, { parent: wheel, rx: Math.PI / 2 });
  for (let i = 0; i < 12; i++) { const pd = b.box(0.45, 0.08, 0.55, 0, 0, 0, ww, { parent: new THREE.Group() }); pd.position.x = 1.5; pd.parent.rotation.z = i / 12 * Math.PI * 2; wheel.add(pd.parent); }
  b.add(wheel); b.anim.push(dt => { wheel.rotation.x += dt * 0.4; });
  // ağaçlar
  [[-28, -12], [-25, 8], [-8.6, -17], [12, 9], [20, -13], [38, 6], [32, 9], [-30, 9], [1.5, -18.5], [40, -12]].forEach(([x, z]) => bareTree(b, x, z, rnd(0.9, 1.4)));
  // fenerler
  const lamp = (x, z) => { b.cyl(0.05, 0.06, 2.8, x, 1.4, z, M('#141414'), { solid: true }); b.box(0.26, 0.36, 0.26, x, 2.95, z, M('#ffe0a0', { emissive: night ? '#ffa040' : '#000', emissiveIntensity: night ? 1.6 : 0, transparent: true, opacity: 0.85 }), { cast: false }); if (night && (!o.mobile || x < 0)) b.lamp(x, 2.8, z, '#ffb060', 7, 10); };
  lamp(-12, 3.2); lamp(-2, -3.2); lamp(9, 3.2); lamp(-28, -3.2); lamp(20, -3.2);
  // posta arabası (eve dönüş)
  const coach = new THREE.Group(); coach.position.set(23.2, 0, -1.2);   // yolun sonunda, değirmen kapısının önünü kapatmaz
  const cw = M('#ffffff', { map: T.wood('#3a2418') });
  b.box(2.6, 1.5, 1.5, 0, 1.5, 0, M('#4a2a20'), { parent: coach }); b.box(2.8, 0.1, 1.7, 0, 2.3, 0, cw, { parent: coach });
  b.box(1.4, 0.4, 1.4, 0, 2.55, 0, M('#2a2420'), { parent: coach });
  [[-0.9, 0.8], [0.9, 0.8], [-0.9, -0.8], [0.9, -0.8]].forEach(([x, z]) => { const wh = b.cyl(0.55, 0.55, 0.06, x, 0.55, z, cw, { parent: coach }); wh.rotation.x = Math.PI / 2; });
  b.add(coach); b.solid(21.8, 24.6, -2.0, -0.4);
  // odun yığınları, el arabası
  const logM = M('#4a3424');
  [[-16.5, 5.6], [10.5, -7.6]].forEach(([x, z]) => { for (let i = 0; i < 6; i++) b.cyl(0.12, 0.12, 1.4, x + (i % 3) * 0.26, 0.12 + Math.floor(i / 3) * 0.22, z, logM, { rz: Math.PI / 2 }); b.solid(x - 0.3, x + 0.9, z - 0.4, z + 0.4); });

  const L = (id, label, d, extra) => b.item(Object.assign({ id, kind: 'place', label, pos: d.side ? new THREE.Vector3(d.doorX, 1.2, d.doorZ) : new THREE.Vector3(d.doorX, 1.2, d.doorZ - d.dir * 0.3), r: d.side ? 1.6 : 0.7, reach: 2.8 }, extra));
  L('chateau', 'Glandier Şatosu\'na gir', doors.chateau).sign = { x: -34.08, y: 5.05, z: 0, ry: Math.PI / 2, mount: 1, w: 1.5, h: 0.52, click: 1 };   // LE GLANDIER'in hemen üstünde, kemer taşında
  b.items[b.items.length - 1].walk = { x0: -37.6, x1: -34.6, z0: -1.4, z1: 1.4 };   // kemerin altından yürüyünce de girilir
  L('mill', 'Dökümhaneye gir', doors.mill);
  L('pharmacy', 'Eczaneye gir', doors.pharmacy);
  L('court', 'Adliyeye gir', doors.court).sign = { x: 4, y: 3.4, z: -7.93, ry: 0, mount: 1, w: 1.7, h: 0.55, click: 1 };   // MAIRIE · JUSTICE levhasının üstünde
  L('lab', 'Marsh aygıtının odasına gir', doors.lab);
  Object.assign(L('cemetery', 'Mezarlığa gir', { doorX: yol.x, doorZ: yol.gz + 0.3, dir: 1 }), {
    walk: { x0: yol.x - 1.3, x1: yol.x + 1.3, z0: yol.gz - 1.5, z1: yol.gz + 0.7 },   // patikanın sonunda kapıdan yürüyünce geçilir
    sign: { x: yol.x - 1.75, y: 1.75, z: -7.1, ry: 0, post: 1, w: 1.3, h: 0.52 }        // patikanın başında, kendi direğinde
  });
  b.item({ id: 'acc', kind: 'acc', label: 'Yargıç Moreau\'ya raporu sun', pos: new THREE.Vector3(1.8, 1.4, -7.85), r: 0.3, reach: 2.6, sign: { x: 1.8, y: 2.0, z: -7.93, ry: 0, mount: 1, w: 1.5, h: 0.6, click: 1 } });   // pencere yerine duvarda levha
  b.item({ id: 'home', kind: 'goHome', label: 'Posta arabasına bin, eve dön', pos: new THREE.Vector3(23.2, 1.4, -1.2), r: 1.2, reach: 3 });

  scene.add(b.g);
  const at = d => d.side ? { x: d.doorX + 1.8, z: d.doorZ, yaw: -Math.PI / 2 } : { x: d.doorX, z: d.doorZ + d.dir * 1.6, yaw: d.dir > 0 ? Math.PI : 0 };
  const spawnAt = Object.fromEntries(Object.entries(doors).map(([k, d]) => [k, at(d)]));
  spawnAt.cemetery = { x: yol.x, z: yol.gz + 2.4, yaw: Math.PI };
  return Object.assign(b, { api: {}, dark: night, update: st => yol.setOpen(st.S.cs.clues.includes('izin') || !!st.S.cs.flags.izin), spawn: { x: 10, z: 1, yaw: Math.PI / 2 }, spawnAt, exit: () => false });
}

/* ======================================================================
   GLANDIER ŞATOSU: salon x0..8, Charles'ın odası x8..13, Marianne'ın odası x13..18 (z0..8); mahzen x30..34
   ====================================================================== */
export function buildChateau(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 8, cz: 4, shadows: false });
  winterSky(b, sky.night);
  scene.fog = new THREE.Fog('#0a0a0e', 9, 30);
  const H = 3.6;
  room(b, { x0: 0, x1: 18, z0: 0, z1: 8, h: H, door: 4, floor: stoneFloor([9, 4]), wall: stoneWall([6, 1.4]), ceil: M('#ffffff', { map: T.wood('#2a2018', [6, 3]) }),
    holesN: [{ a: 2, b: 3.2, y0: 1.2, y1: 2.8 }, { a: 15, b: 16.2, y0: 1.2, y1: 2.8 }] });
  b.window('x', 0, 2, 3.2, 1.2, 2.8, M('#2a1a12')); b.window('x', 0, 15, 16.2, 1.2, 2.8, M('#2a1a12'));
  const wp = M('#ffffff', { map: T.wallpaper('#3a2a2a', '#423030', [2, 1]) });
  b.wall('z', 8, 0, 8, H, 0.2, stoneWall([3, 1.4]), [{ a: 5.6, b: 6.7, y0: 0, y1: 2.3 }], { uv: 1.4 });
  b.wall('z', 13, 0, 8, H, 0.16, wp, [{ a: 5.6, b: 6.7, y0: 0, y1: 2.3 }], { uv: 1.4 });
  // kirişler
  for (let x = 1; x < 18; x += 2) b.box(0.25, 0.3, 8, x, H - 0.15, 4, M('#ffffff', { map: T.wood('#2a1a10') }), { cast: false });
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  // salon: şömine, uzun masa, haç
  b.box(2.2, 1.8, 0.6, 4, 0.9, 0.3, stoneWall([1, 1]), { solid: true });
  b.box(1.2, 1.0, 0.1, 4, 0.6, 0.61, M('#060606'));
  const fire = b.lamp(4, 0.7, 1.2, '#ff8030', 4, 7);
  const em = b.box(0.8, 0.14, 0.3, 4, 0.2, 0.45, M('#ff6a20', { emissive: '#ff5010', emissiveIntensity: 1.8 }), { cast: false });
  let ft = 0; b.anim.push(dt => { ft += dt; fire.intensity = 3.4 + Math.sin(ft * 8) * 0.6 + Math.sin(ft * 19) * 0.3; em.material.emissiveIntensity = 1.5 + Math.sin(ft * 6) * 0.3; });
  b.box(3.6, 0.08, 1.1, 4, 0.8, 4.2, dw, { solid: true }); b.box(3.4, 0.76, 0.9, 4, 0.38, 4.2, dw);
  [2.8, 4, 5.2].forEach(x => b.cyl(0.03, 0.04, 0.25, x, 0.97, 4.2, M('#d8c8a0', { emissive: '#ffb060', emissiveIntensity: 0.4 })));
  b.box(0.06, 0.9, 0.06, 7.85, 2.3, 2, M('#2a1a10')); b.box(0.06, 0.06, 0.5, 7.85, 2.5, 2, M('#2a1a10'));
  // mutfak kapısı (salonun güney batısı, kapalı)
  b.box(0.06, 2.1, 0.95, 0.13, 1.05, 6.5, M('#ffffff', { map: T.wood('#2a1a10') }));
  // Charles'ın odası: ölüm döşeği
  b.box(1.6, 0.5, 2.1, 10.5, 0.32, 1.3, dw, { solid: true });
  b.box(1.5, 0.2, 2.0, 10.5, 0.66, 1.3, M('#d0c8b8'));
  b.box(1.6, 1.6, 0.1, 10.5, 1.0, 0.25, dw);
  [[9.75, 0.3], [11.25, 0.3], [9.75, 2.3], [11.25, 2.3]].forEach(([x, z]) => b.box(0.08, 2.4, 0.08, x, 1.2, z, dw));
  b.box(1.6, 0.06, 2.1, 10.5, 2.4, 1.3, M('#ffffff', { map: T.fabric('#3a1a1a') }));
  const bed = b.box(0.6, 0.12, 0.4, 10.5, 0.82, 0.55, M('#e8e0d4'));
  const night = b.box(0.5, 0.6, 0.45, 9.2, 0.3, 0.6, dw, { solid: true });
  [0, 1, 2].forEach(i => b.cyl(0.03, 0.035, 0.14, 9.05 + i * 0.12, 0.67, 0.6, M(['#6a3a2a', '#2a4a3a', '#e0d8c8'][i], { roughness: 0.2 })));
  const glass = b.cyl(0.035, 0.03, 0.1, 8.95, 0.05, 0.25, M('#d8e8f0', { transparent: true, opacity: 0.5, roughness: 0.1 }));
  const cab = b.box(1.2, 2.0, 0.5, 12.3, 1.0, 7.5, dw, { solid: true });
  const writeBox = b.box(0.5, 0.2, 0.35, 12.5, 0.85, 3.8, M('#4a2a1a'));
  b.box(0.8, 0.75, 0.6, 12.5, 0.38, 3.8, dw, { solid: true });
  // Marianne'ın odası
  b.box(1.4, 0.06, 0.7, 15.6, 0.78, 1.0, dw, { solid: true }); b.box(1.3, 0.74, 0.6, 15.6, 0.37, 1.0, dw);
  const letter = b.plane(0.22, 0.3, 15.4, 0.815, 1.0, paper('hotel', 9, 'Hôtel'), { rx: -Math.PI / 2 }); letter.rotation.z = 0.2;
  const drawer = b.box(0.4, 0.14, 0.04, 16.0, 0.6, 1.31, M('#ffffff', { map: T.wood('#4a3020') }));
  b.box(0.8, 0.9, 0.45, 17.5, 0.45, 4.5, dw, { solid: true });
  const jewel = b.box(0.3, 0.12, 0.2, 17.5, 0.96, 4.4, M('#2a1a3a', { roughness: 0.5 }));
  b.box(0.7, 0.9, 0.04, 17.75, 1.6, 4.5, M('#a8b4bc', { roughness: 0.05, metalness: 0.9 }));
  b.box(1.4, 0.45, 2.0, 16.5, 0.3, 6.8, dw, { solid: true }); b.box(1.3, 0.18, 1.9, 16.5, 0.6, 6.8, M('#e8e0d8'));
  // mahzen
  const cel = { x0: 30, x1: 34, z0: 0, z1: 4 };
  room(b, { x0: cel.x0, x1: cel.x1, z0: cel.z0, z1: cel.z1, h: 2.2, floor: stoneFloor([2, 2]), wall: stoneWall([2, 1]), ceil: M('#ffffff', { map: T.brick('#3a342c', [2, 2]) }) });
  const steps = []; for (let i = 0; i < 6; i++) steps.push(b.box(1.0, 0.18, 0.3, 30.7, 0.09 + i * 0.36, 2.25 + i * 0.28, dw, { cast: false }));   // duvara doğru yükselir
  b.solid(30.1, 31.3, 2.0, 4);
  const dish = M('#8a7a64');
  const bait = new THREE.Group();
  [[32.2, 0.4], [33.6, 1.2], [33.6, 3.2], [31.8, 1.6]].forEach(([x, z]) => { b.cyl(0.12, 0.1, 0.05, x, 0.03, z, dish, { parent: bait }); b.cyl(0.09, 0.09, 0.03, x, 0.06, z, M('#d8d0b8'), { parent: bait }); b.box(0.45, 0.2, 0.45, x, 0.1, z, new THREE.MeshBasicMaterial({ visible: false }), { parent: bait, cast: false }); });
  b.add(bait);
  // fareler (kıpırdayan)
  const rats = [];
  for (let i = 0; i < 3; i++) { const r = b.sphere(0.06, 32 + i * 0.5, 0.05, 2.2 + i * 0.3, M('#2a2420'), { sx: 1.8, sy: 0.8 }); rats.push(r); }
  let rt = 0; b.anim.push(dt => { rt += dt; rats.forEach((r, i) => { r.position.x = 32.5 + Math.sin(rt * (0.6 + i * 0.3) + i) * 1.1; r.position.z = 2 + Math.cos(rt * (0.5 + i * 0.2) + i * 2) * 1.2; }); });
  b.barrels = [[33.4, 3.4]].forEach(([x, z]) => b.cyl(0.35, 0.3, 0.9, x, 0.45, z, M('#ffffff', { map: T.wood('#4a3020') }), { solid: true }));
  const cl = b.lamp(32, 1.8, 2, '#ffa050', 1.2, 5);
  let ct = 0; b.anim.push(dt => { ct += dt; cl.intensity = 1.0 + Math.sin(ct * 10) * 0.15; });
  // mahzen kapağı (salonun köşesi)
  const hatch = b.box(1.0, 0.06, 1.0, 1.2, 0.03, 1.2, M('#ffffff', { map: T.wood('#2a1a10') }));
  lampHang(b, 4, H - 0.8, 4.2, true, false, 3); lampHang(b, 10.5, H - 0.8, 3.5, true, false, 2.2); lampHang(b, 15.5, H - 0.8, 3.5, true, false, 2.6);
  const npcs = {};
  npcs.marianne = npc(b, 16.8, 2.4, -Math.PI / 2 - 0.5, o.P.marianne, { sit: true }); b.box(0.5, 0.05, 0.5, 16.9, 0.46, 2.4, dw); b.solid(16.5, 17.2, 2.1, 2.7);
  npcs.madame = npc(b, 5.6, 1.6, -0.6, o.P.madame, { sit: true }); b.box(0.55, 0.05, 0.55, 5.6, 0.46, 1.5, dw); b.solid(5.3, 5.9, 1.3, 1.9);
  npcs.anne = npc(b, 1.0, 6.0, Math.PI / 2, o.P.anne); b.solid(0.75, 1.25, 5.75, 6.25);
  b.item({ id: 'l0', kind: 'hs', label: 'Charles\'ın yatağı', mesh: bed, reach: 2.2 });
  b.item({ id: 'l1', kind: 'hs', label: 'Komodinin arkası', mesh: glass, reach: 2.0, hidden: true });
  b.item({ id: 'l2', kind: 'hs', label: 'Marianne\'ın çalışma masası', mesh: letter, reach: 2.0 });
  b.item({ id: 'l3', kind: 'hs', label: 'Marianne\'ın çekmecesi', mesh: drawer, reach: 1.8, hidden: true });
  b.item({ id: 'l4', kind: 'hs', label: 'Mücevher kutusu', mesh: jewel, reach: 1.8, hidden: true });
  b.item({ id: 'l5', kind: 'hs', label: 'Yazı kutusu', mesh: writeBox, reach: 1.8, hidden: true });
  b.item({ id: 'l6', kind: 'hs', label: 'Mahzendeki fare yemi', mesh: bait, reach: 2.2 });
  b.item({ id: 'l7', kind: 'hs', label: 'Muhasebe dolabı', mesh: cab, reach: 2.2 });
  b.item({ id: 'down', kind: 'tp', label: 'Mahzene in', mesh: hatch, reach: 2.0, to: { x: 30.7, z: 1.6, yaw: -Math.PI / 2 - 0.5 } });
  stairItem(b, steps, { id: 'up', label: 'Merdivenden yukarı çık', to: { x: 1.2, z: 2.2, yaw: Math.PI } }, [30.7, 0.09, 2.25], [30.7, 1.89, 3.65]);
  talkItem(b, 'marianne', npcs.marianne, o.P); talkItem(b, 'madame', npcs.madame, o.P); talkItem(b, 'anne', npcs.anne, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, npcs, spawn: { x: 4, z: 7.2, yaw: 0 }, exit: p => p.z > 8.25 && p.x < 20 });
}

/* ======================================================================
   DÖKÜMHANE VE DEĞİRMEN (x0..10, z0..7)
   ====================================================================== */
export function buildMill(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 5, cz: 3.5, shadows: false, fill: [[5, 2, 3]] });
  const dark = sky.night || o.hour >= 18 || o.hour < 8;
  winterSky(b, dark);
  scene.fog = new THREE.Fog(dark ? '#0a0a0e' : '#5a5e64', 8, 26);
  const H = 4;
  room(b, { x0: 0, x1: 10, z0: 0, z1: 7, h: H, door: 5, floor: M('#ffffff', { map: T.wood('#3a2c20', [5, 4]) }), wall: stoneWall([4, 1.6]), ceil: M('#ffffff', { map: T.wood('#2a2018', [4, 3]) }),
    holesE: [{ a: 1.5, b: 4.5, y0: 0.8, y1: 3.2 }] });
  // açıklıktan dönen su çarkı
  const wheel = new THREE.Group(); wheel.position.set(11.2, 1.8, 3); wheel.rotation.y = Math.PI / 2;
  const ww = M('#ffffff', { map: T.wood('#3a2a1c') });
  b.cyl(1.6, 1.6, 0.3, 0, 0, 0, ww, { parent: wheel, rx: Math.PI / 2 });
  for (let i = 0; i < 12; i++) { const g = new THREE.Group(); g.rotation.z = i / 12 * Math.PI * 2; b.box(0.5, 0.08, 0.6, 1.7, 0, 0, ww, { parent: g }); wheel.add(g); }
  b.add(wheel); b.anim.push(dt => { wheel.rotation.x += dt * 0.5; });
  b.plane(4, 8, 12, -0.3, 3, M('#2a3a44', { roughness: 0.05, metalness: 0.3 }), { rx: -Math.PI / 2 });
  // değirmen taşları, örs, ocak
  b.cyl(0.9, 0.9, 0.3, 7.5, 0.15, 5.2, M('#7a746a'), { solid: true }); b.cyl(0.9, 0.9, 0.3, 7.5, 0.48, 5.2, M('#8a847a'));
  b.box(0.7, 0.5, 0.4, 3, 0.55, 5.5, M('#2a2a2e', { metalness: 0.7, roughness: 0.4 })); b.box(0.4, 0.3, 0.3, 3, 0.15, 5.5, M('#3a3a3e'), { solid: true });
  b.box(1.6, 1.2, 1.2, 1.0, 0.6, 5.8, stoneWall([1, 1]), { solid: true });
  const coal = b.box(1.0, 0.1, 0.6, 1.0, 1.22, 5.8, M('#ff5a10', { emissive: '#ff4010', emissiveIntensity: 1.2 }), { cast: false });
  const forge = b.lamp(1.0, 1.6, 5.4, '#ff7030', 3, 6);
  let t = 0; b.anim.push(dt => { t += dt; forge.intensity = 2.6 + Math.sin(t * 7) * 0.5; coal.material.emissiveIntensity = 1.0 + Math.sin(t * 5) * 0.3; });
  // Barral'ın masası
  const dw = M('#ffffff', { map: T.wood('#3a2418') });
  b.box(1.6, 0.06, 0.8, 4, 0.78, 1.2, dw, { solid: true }); b.box(1.5, 0.74, 0.7, 4, 0.37, 1.2, dw);
  const ledger = b.box(0.4, 0.05, 0.3, 4.3, 0.84, 1.3, M('#ffffff', { map: T.picture('ledger', 128, 96, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3028'; for (let i = 0; i < 8; i++) g.fillRect(6, 10 + i * 10, rnd(60, 116), 1.5); }) }));
  b.box(0.45, 0.05, 0.45, 4, 0.46, 0.5, dw);
  // ambar rafı, un çuvalları
  b.box(0.5, 2.2, 2.6, 9.6, 1.1, 1.8, dw, { solid: true });
  for (let i = 0; i < 5; i++) b.box(0.55, 0.5, 0.45, 8.8 - (i % 2) * 0.5, 0.25 + Math.floor(i / 3) * 0.48, 0.6 + (i % 3) * 0.5, M('#d8ccb0', { roughness: 1 }), { solid: i < 3 });
  const jar = b.cyl(0.08, 0.08, 0.2, 9.5, 1.45, 2.4, M('#c8d0c8', { transparent: true, opacity: 0.7, roughness: 0.1 }));
  b.cyl(0.085, 0.085, 0.03, 9.5, 1.56, 2.4, M('#8a2a2a'));
  lampHang(b, 4, H - 1.0, 1.5, dark, false, 3);
  const npcs = {};
  npcs.barral = npc(b, 4, 0.5, 0, o.P.barral, { sit: true }); b.solid(3.7, 4.3, 0.2, 0.8);
  b.item({ id: 'm0', kind: 'hs', label: 'Kâtibin masası', mesh: ledger, reach: 2.0 });
  b.item({ id: 'm1', kind: 'hs', label: 'Ambardaki raf', mesh: jar, reach: 2.2 });
  talkItem(b, 'barral', npcs.barral, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark: true, npcs, spawn: { x: 5, z: 6.2, yaw: 0 }, exit: p => p.z > 7.25 });
}

/* ======================================================================
   KÖY ECZANESİ (x0..6, z0..5): ahşap dolaplar, kurutulmuş otlar
   ====================================================================== */
export function buildVillagePharmacy(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 3, cz: 2.5, shadows: false, fill: [[3, 2, 3]] });
  const dark = sky.night || o.hour >= 18 || o.hour < 8;
  winterSky(b, dark);
  scene.fog = new THREE.Fog('#0a0a0e', 8, 24);
  const H = 2.8;
  room(b, { x0: 0, x1: 6, z0: 0, z1: 5, h: H, door: 3, floor: stoneFloor([3, 3]), wall: M('#ffffff', { map: T.plaster('#a89a80', [2, 1]) }), ceil: M('#ffffff', { map: T.wood('#2a2018', [3, 2]) }) });
  const dw = M('#ffffff', { map: T.wood('#4a3018') });
  b.box(5.6, 2.4, 0.5, 3, 1.2, 0.35, dw, { solid: true });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) b.box(0.42, 0.3, 0.04, 0.6 + c * 0.53, 0.5 + r * 0.52, 0.62, M('#ffffff', { map: T.wood('#5a3a22') }), { cast: false });
  for (let c = 0; c < 10; c++) b.cyl(0.07, 0.06, 0.2, 0.6 + c * 0.53, 2.55, 0.35, M(['#e8e0d0', '#2a4a6a', '#e8e0d0', '#6a2a2a'][c % 4], { roughness: 0.3 }));
  // kurutulmuş otlar
  for (let i = 0; i < 7; i++) { const g = b.box(0.1, 0.45, 0.1, 0.8 + i * 0.7, H - 0.35, 2.4, M(['#5a6a3a', '#7a6a3a', '#4a5a30'][i % 3], { roughness: 1 })); g.rotation.z = rnd(-0.1, 0.1); }
  b.box(4, 0.95, 0.7, 3, 0.48, 2.1, dw, { solid: true });
  const book = b.box(0.42, 0.05, 0.3, 3.7, 0.98, 2.2, M('#ffffff', { map: T.picture('poisonsFR', 128, 96, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a1a1a'; g.font = 'bold 10px serif'; g.fillText('POISONS 1839', 6, 12); g.fillStyle = '#3a3028'; for (let i = 0; i < 7; i++) g.fillRect(6, 20 + i * 10, 116, 1); }) }));
  const page2 = b.box(0.42, 0.05, 0.3, 4.2, 0.98, 2.0, M('#e8dcc4'));
  b.cyl(0.1, 0.07, 0.14, 2.2, 1.03, 2.1, M('#e8e4dc', { roughness: 0.3 }));
  lampHang(b, 3, H - 0.6, 2.2, dark, false, 4);
  const npcs = {};
  npcs.fayolle = npc(b, 2.8, 1.3, 0, o.P.fayolle); b.solid(2.55, 3.05, 1.05, 1.55);
  b.item({ id: 'p0', kind: 'hs', label: 'Zehir defteri', mesh: book, reach: 2.0 });
  b.item({ id: 'p1', kind: 'hs', label: 'Defterin sonraki sayfası', mesh: page2, reach: 2.0 });
  talkItem(b, 'fayolle', npcs.fayolle, o.P, 2.8);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3, z: 4.2, yaw: 0 }, exit: p => p.z > 5.25 });
}

/* ======================================================================
   ADLİYE: yargıcın odası ve Marsh aygıtı (x0..10, z0..7)
   ====================================================================== */
export function buildCourt(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 4, sunZ: 18, cx: 5, cz: 3.5, shadows: false, fill: [[3, 2, 3]] });
  const dark = sky.night || o.hour >= 18 || o.hour < 8;
  winterSky(b, dark);
  scene.fog = new THREE.Fog('#0a0a0e', 9, 26);
  const H = 3.4;
  room(b, { x0: 0, x1: 10, z0: 0, z1: 7, h: H, door: 3, wall: M('#ffffff', { map: T.wood('#3a2a1c', [3, 1]) }), holesN: [{ a: 4, b: 5.6, y0: 1.2, y1: 2.8 }] });
  b.window('x', 0, 4, 5.6, 1.2, 2.8, M('#2a1a12'));
  const dw = M('#ffffff', { map: T.wood('#2a1a10') });
  b.box(2.4, 0.08, 1.1, 3, 0.8, 1.8, dw, { solid: true }); b.box(2.3, 0.76, 1.0, 3, 0.38, 1.8, dw);
  const file = b.box(0.32, 0.04, 0.42, 2.4, 0.86, 2.0, M('#c8b890'));
  for (let i = 0; i < 4; i++) b.box(0.32, 0.06, 0.42, 3.8, 0.87 + i * 0.06, 1.7, M(['#c8b890', '#b8a880', '#d0c098', '#a89870'][i]));
  b.box(0.06, 0.9, 0.06, 3, 2.6, 0.12, M('#c8a040', { metalness: 0.7 })); b.box(0.5, 0.06, 0.06, 3, 2.8, 0.12, M('#c8a040', { metalness: 0.7 }));
  b.box(0.5, 0.05, 0.5, 3, 0.48, 0.9, dw); b.box(0.5, 1.0, 0.06, 3, 0.98, 0.64, dw);
  // Marsh aygıtı (doğu)
  b.box(2.4, 0.06, 1.0, 8.2, 0.9, 4.6, M('#d8d0c0', { roughness: 0.4 }), { solid: true }); b.box(2.3, 0.88, 0.9, 8.2, 0.44, 4.6, dw);
  const glassM = M('#d8eaf0', { transparent: true, opacity: 0.45, roughness: 0.05 });
  b.sphere(0.16, 7.5, 1.12, 4.5, glassM); b.cyl(0.02, 0.02, 0.6, 7.85, 1.25, 4.5, glassM, { rz: Math.PI / 2.5 });
  b.cyl(0.03, 0.03, 0.4, 8.3, 1.1, 4.5, glassM);
  const flame = b.sphere(0.04, 8.3, 1.33, 4.5, M('#80b0ff', { emissive: '#4080ff', emissiveIntensity: 2 }), { cast: false, sy: 2 });
  b.cyl(0.12, 0.12, 0.02, 8.6, 1.4, 4.5, M('#f8f6f0', { roughness: 0.2 }), { rz: Math.PI / 3 });
  const fl = b.lamp(8.3, 1.4, 4.5, '#6090ff', 1.2, 3);
  let t = 0; b.anim.push(dt => { t += dt; flame.scale.y = 2 + Math.sin(t * 13) * 0.3; fl.intensity = 1.1 + Math.sin(t * 11) * 0.2; });
  b.cyl(0.06, 0.08, 0.3, 9.0, 1.08, 4.4, M('#6a6a6a', { metalness: 0.6 }));
  lampHang(b, 3, H - 0.6, 2, dark, false, 4); lampHang(b, 8.2, H - 0.6, 4.6, true, false, 3);
  const npcs = {};
  npcs.moreau = npc(b, 3, 0.95, 0, o.P.moreau, { sit: true }); b.solid(2.7, 3.3, 0.65, 1.25);
  npcs.mazel = npc(b, 6.2, 2.4, -Math.PI / 2 - 0.3, o.P.mazel); b.solid(5.95, 6.45, 2.15, 2.65);
  b.item({ id: 'j0', kind: 'hs', label: 'Dosya: ilk otopsi raporu', mesh: file, reach: 2.2 });
  talkItem(b, 'moreau', npcs.moreau, o.P, 2.6); talkItem(b, 'mazel', npcs.mazel, o.P);
  scene.add(b.g);
  return Object.assign(b, { api: {}, dark, npcs, spawn: { x: 3, z: 6.2, yaw: 0 }, exit: p => p.z > 7.25 });
}

/* ======================================================================
   MEZARLIK: sisli, haçlar, Charles'ın mezarı
   ====================================================================== */
export function buildCemetery(scene, o) {
  const b = new Builder();
  const sky = environment(b, scene, o.hour, { sunX: 0, sunZ: 18, cx: 0, cz: 0, shadows: o.shadows });
  const night = sky.night || o.hour >= 17 || o.hour < 8;
  winterSky(b, night);
  scene.fog = new THREE.Fog(night ? '#07080c' : '#9aa0a8', 2, night ? 18 : 24);
  b.plane(80, 80, 0, -0.02, 0, M('#ffffff', { map: snowTex([24, 24]), roughness: 0.95 }), { rx: -Math.PI / 2 });
  snowfall(b, { x0: -10, x1: 10, z0: -10, z1: 8 }, o.mobile ? 300 : 900);
  const wallS = stoneWall([6, 1]);
  b.box(18, 1.5, 0.5, 0, 0.75, -8, wallS, { solid: true }); b.box(0.5, 1.5, 15, -9, 0.75, -0.5, wallS, { solid: true }); b.box(0.5, 1.5, 15, 9, 0.75, -0.5, wallS, { solid: true });
  b.box(7.5, 1.5, 0.5, -5, 0.75, 7, wallS, { solid: true }); b.box(7.5, 1.5, 0.5, 5, 0.75, 7, wallS, { solid: true });
  // kilisenin duvarı
  b.box(14, 9, 1, 0, 4.5, -10, stoneWall([6, 4]));
  b.box(1.2, 2.4, 0.1, 0, 3.5, -9.45, M('#ffcf80', { emissive: '#ff9a30', emissiveIntensity: night ? 0.7 : 0 }), { cast: false });
  // mezarlar
  const stoneM = M('#5a5650', { roughness: 1 }), cross = M('#3a3632', { roughness: 1 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    const x = -7 + c * 2.6 + rnd(-0.3, 0.3), z = -6 + r * 2.6 + rnd(-0.2, 0.2);
    if (Math.abs(x - 2.2) < 1.4 && Math.abs(z - -0.8) < 1.4) continue;
    if (Math.random() < 0.5) { const s = b.box(0.7, rnd(0.6, 1.0), 0.15, x, 0.4, z, stoneM); s.rotation.z = rnd(-0.12, 0.12); }
    else { b.box(0.1, 1.2, 0.1, x, 0.6, z, cross); b.box(0.6, 0.1, 0.1, x, 0.9, z, cross); }
    b.box(0.8, 0.12, 1.6, x, 0.06, z + 0.9, M('#e0e4e8'));
  }
  bareTree(b, -6.5, 3.5, 1.3); bareTree(b, 7, -5, 1.1);
  // Charles'ın mezarı
  const grave = new THREE.Group(); grave.position.set(2.2, 0, -0.8);
  b.box(0.12, 1.4, 0.12, 0, 0.7, -0.9, M('#2a1a10'), { parent: grave }); b.box(0.7, 0.12, 0.12, 0, 1.05, -0.9, M('#2a1a10'), { parent: grave });
  const mound = b.box(1.0, 0.35, 2.0, 0, 0.17, 0.3, M('#4a3e30', { roughness: 1 }), { parent: grave });
  const pit = new THREE.Group(); pit.visible = false; grave.add(pit);
  b.box(1.1, 0.02, 2.1, 0, 0.01, 0.3, M('#080604'), { parent: pit, cast: false });
  b.box(0.8, 0.25, 1.8, 0, 0.05, 0.3, M('#ffffff', { map: T.wood('#2a1a10') }), { parent: pit });
  b.box(1.4, 0.4, 0.8, 1.2, 0.2, 0.2, M('#4a3e30', { roughness: 1 }), { parent: pit });
  b.add(grave); b.solid(1.6, 2.8, -1.8, 1.2);
  // yerde fenerler
  [[0.8, 1.6], [3.8, -0.2]].forEach(([x, z]) => { b.box(0.2, 0.3, 0.2, x, 0.15, z, M('#ffd890', { emissive: '#ff9a30', emissiveIntensity: 1.4, transparent: true, opacity: 0.85 }), { cast: false }); b.lamp(x, 0.5, z, '#ffa040', night ? 3 : 1, 6); });
  b.item({ id: 'g0', kind: 'hs', label: 'Charles Ferrand\'ın mezarı', mesh: grave, reach: 2.4 });
  scene.add(b.g);
  return Object.assign(b, {
    api: {}, dark: night, spawn: { x: 0, z: 6.2, yaw: 0 }, exit: p => p.z > 7.3 && Math.abs(p.x) < 1.3,
    update(st) { const open = !!st.S.cs.flags.mide; pit.visible = open; mound.visible = !open; }
  });
}
