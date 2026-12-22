// Hazır modelli karakterler: Aslı, Kemal, Komiser Ruiz. Modeller (web/models/*.glb) parçalıdır: govde, kafa, yaka ve
// ekler (kafa-ek*: şapka, bıyık; ek*: düğme); içlerinde iskelet yoktur. Yüklenince gövdeye burada basit bir iskelet
// takılır (kollar, bacaklar), öteki parçalar kafaya ya da gövde kemiğine doğrudan bağlanır.
// Model birimi: boy yaklaşık 1, ayak tabanı y = 0, yüz +z'ye bakar. Koltuk altı çizgisi `arm`: [y, x], dışı koldur.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const RIG = {
  asli: { h: 1.67 / 1.019, sh: [0.092, 0.785], el: [0.132, 0.61], hip: 0.5, hipX: 0.05, knee: 0.27, kneeB: 0.035, split: 0.012, swing: 0.42,
    arm: [[0.8, 0.078], [0.74, 0.084], [0.66, 0.105], [0.58, 0.118], [0.5, 0.125], [0.3, 0.12]] },
  // paltonun eteği dizin altına iner: iki bacak arasında geniş yumuşak geçiş, diz daha aşağıda ve adım küçük
  kemal: { h: 1.79 / 1.01, sh: [0.11, 0.785], el: [0.15, 0.6], hip: 0.5, hipX: 0.06, knee: 0.215, kneeB: 0.025, split: 0.06, swing: 0.3,
    arm: [[0.8, 0.095], [0.74, 0.108], [0.66, 0.122], [0.58, 0.126], [0.5, 0.131], [0.3, 0.132]] }
};
RIG.ruiz = RIG.kemal;   // aynı bedenden türetildi
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerpT = (t, y) => { if (y >= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y >= t[i][0]) { const k = (y - t[i][0]) / (t[i - 1][0] - t[i][0]); return t[i][1] + (t[i - 1][1] - t[i][1]) * k; } return t[t.length - 1][1]; };

/* .glb, dist'te bir .js içinde base64 durur: file:// ile açılan .exe'de de yüklenebilsin diye */
const loads = {};
function load(id) {
  return loads[id] || (loads[id] = new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'models/' + id + '.js';
    s.onload = () => {
      const bin = atob(window.KAYIP_MODEL[id]), u8 = new Uint8Array(bin.length); delete window.KAYIP_MODEL[id];
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      new GLTFLoader().parse(u8.buffer, '', g => {
        const parts = []; g.scene.traverse(o => { if (o.isMesh) parts.push({ name: o.name, geometry: o.geometry, material: o.material }); });
        skin(parts.find(q => q.name === 'govde').geometry, RIG[id]); ok(parts);
      }, no);
    };
    s.onerror = no; document.head.appendChild(s);
  }).catch(e => { delete loads[id]; throw e; }));
}

// kemikler: 0 gövde, 1-2 üst kol, 3-4 ön kol, 5-6 uyluk, 7-8 baldır (tek sayı +x tarafı)
function skin(geo, R) {
  const p = geo.attributes.position, n = p.count, idx = new Uint16Array(n * 4), wt = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const x = p.getX(i), y = p.getY(i), ax = Math.abs(x), s = x >= 0 ? 0 : 1, w = [];
    const line = lerpT(R.arm, y), band = 0.004 + 0.02 * smooth(0.66, 0.78, y);
    const arm = y > 0.3 ? smooth(line - band, line + band, ax) * (1 - smooth(0.8, 0.845, y) * 0.6) : 0;
    const fore = smooth(R.el[1] + 0.03, R.el[1] - 0.03, y);
    w.push([1 + s, arm * (1 - fore)], [3 + s, arm * fore]);
    const leg = (1 - arm) * smooth(R.hip + 0.02, R.hip - 0.08, y), kn = smooth(R.knee + R.kneeB, R.knee - R.kneeB, y);
    const sp = y > R.knee - 0.02 ? R.split : 0.004, right = smooth(-sp, sp, x);
    w.push([5, leg * right * (1 - kn)], [6, leg * (1 - right) * (1 - kn)], [7, leg * right * kn], [8, leg * (1 - right) * kn], [0, (1 - arm) - leg]);
    w.sort((a, b) => b[1] - a[1]); const t = w[0][1] + w[1][1] + w[2][1] + w[3][1];
    for (let k = 0; k < 4; k++) { idx[i * 4 + k] = w[k][0]; wt[i * 4 + k] = Math.max(0, w[k][1]) / t; }
  }
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(idx, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(wt, 4));
}

/* ortak odaya girince önceden indir: yan yana gelindiğinde beden bekletmeden görünsün */
export const preloadDetective = id => { if (RIG[id] && !loads[id]) load(id).catch(() => {}); };

const SEAT = 0.58;   // oturanın kalça yüksekliği (m)
/* Dönen grup hemen kullanılabilir, model gelince içi dolar. userData.walk(hız m/sn, dt) her karede çağrılır.
   sit: sandalyede oturur, bir eli masanın üstünde, öteki dizindedir. */
export function detective(id, x, z, ry, fail, sit) {
  const R = RIG[id], g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry || 0;
  const lift = sit ? SEAT - R.hip * R.h : 0, head = new THREE.Group(); head.position.y = 0.86 * R.h + lift; g.add(head); g.userData.head = head;
  let B = null, phase = 0, amp = 0, t = Math.random() * 9;
  g.userData.walk = (v, dt) => {
    if (!B || sit) return;
    t += dt; amp += (Math.min(1, v / 1.6) - amp) * Math.min(1, dt * 8); phase += dt * Math.min(v, 5) * 3.6 / (0.8 + 0.2 * Math.max(1, v / 2));
    const s = Math.sin(phase), c = Math.cos(phase), a = amp * R.swing, br = Math.sin(t * 1.7) * 0.012;
    B[5].rotation.x = -s * a; B[6].rotation.x = s * a;
    B[7].rotation.x = Math.max(0, c) * a * 1.5; B[8].rotation.x = Math.max(0, -c) * a * 1.5;
    B[1].rotation.x = s * a * 0.8; B[2].rotation.x = -s * a * 0.8;
    B[1].rotation.z = -0.07 - br; B[2].rotation.z = 0.07 + br;
    B[3].rotation.x = -0.06 - amp * 0.14; B[4].rotation.x = -0.06 - amp * 0.14;
    B[0].position.y = -Math.abs(s) * amp * 0.012; B[0].rotation.y = s * amp * 0.05; B[0].rotation.x = amp * 0.03;
  };
  load(id).then(P => {
    const mk = (px, py, par) => { const b = new THREE.Bone(); b.userData.w = [px, py]; const o = par ? par.userData.w : [0, 0]; b.position.set(px - o[0], py - o[1], 0); if (par) par.add(b); return b; };
    const root = mk(0, 0), ua = [1, -1].map(s => mk(s * R.sh[0], R.sh[1], root)), fa = [1, -1].map((s, i) => mk(s * R.el[0], R.el[1], ua[i]));
    const th = [1, -1].map(s => mk(s * R.hipX, R.hip, root)), sn = [1, -1].map((s, i) => mk(s * R.hipX, R.knee, th[i]));
    B = [root, ...ua, ...fa, ...th, ...sn];
    const inner = new THREE.Group(); inner.scale.setScalar(R.h); g.add(inner);
    inner.position.y = lift;
    const gv = P.find(q => q.name === 'govde'), body = new THREE.SkinnedMesh(gv.geometry, gv.material); body.add(root); inner.add(body); inner.updateMatrixWorld(true);
    body.bind(new THREE.Skeleton(B)); body.frustumCulled = false;
    head.position.set(0, 0.86, 0); root.add(head);
    P.forEach(q => {
      if (q === gv) return;
      const m = new THREE.Mesh(q.geometry, q.material);
      if (q.name.startsWith('kafa')) { m.position.y = -0.86; head.add(m); } else root.add(m);
    });
    if (sit) {
      B[5].rotation.set(-1.45, 0.12, 0); B[6].rotation.set(-1.45, -0.12, 0); B[7].rotation.x = B[8].rotation.x = 1.45;
      B[1].rotation.set(-0.55, 0, -0.05); B[2].rotation.set(-0.55, 0, 0.05); B[3].rotation.set(-0.95, 0, -0.25); B[4].rotation.set(-0.95, 0, 0.25);
    }
    inner.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = o === body; o.raycast = () => {}; } });   // saçın yüze düşen sert gölgesi leke gibi duruyor
    g.userData.ready = true; g.userData.walk(0, 0);
  }).catch(e => { console.warn('model yüklenemedi', id, e); if (fail) fail(g); });
  return g;
}

/* Vakadaki kişi olarak: nişan ayrıntılı modele değil, görünmeyen sade bir gövdeye bakar (her karede binlerce üçgen taranmasın).
   Model inmezse eski sade beden (old) görünür. */
export function npcModel(b, id, x, z, ry, o, old) {
  const g = detective(id, x, z, ry, g0 => { const q = old(); q.position.set(0, 0, 0); q.rotation.y = 0; g0.add(q); q.traverse(m => { m.raycast = () => {}; }); g0.userData.head = q.userData.head; g0.userData.mouth = q.userData.mouth; }, o.sit);
  const top = (o.sit ? SEAT - RIG[id].hip * RIG[id].h : 0) + RIG[id].h, aim = new THREE.Mesh(new THREE.BoxGeometry(0.5, top - 0.45, 0.4), new THREE.MeshBasicMaterial({ visible: false }));
  aim.position.y = (top + 0.45) / 2; g.add(aim); b.add(g);
  return g;
}
