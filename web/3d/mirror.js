// Boy aynası: odayı ve sadece aynada görünen kendi bedenini yansıtır.
// Yansıma, sahnenin ikinci kez çizilmesidir. Pahalı olmasın diye: ayna ekranda değilken hiç çizilmez, çizilirken yalnız aynanın
// ekranda kapladığı dikdörtgen boyanır, telefonda iki karede bir yenilenir.
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export function mirror(w, h, mobile) {
  const m = new Reflector(new THREE.PlaneGeometry(w, h), { color: 0x7b7f7e, clipBias: 0.002, textureWidth: 512, textureHeight: 512, multisample: mobile ? 0 : 4 });
  const draw = m.onBeforeRender, rt = m.getRenderTarget(), size = new THREE.Vector2(), v = new THREE.Vector3(), eye = new THREE.Vector3();
  let n = 0, drawn = false;
  m.userData.self = null;   // oyuncunun bedeni: normalde gizli, yalnız yansıma çizilirken görünür
  m.onBeforeRender = function (renderer, scene, camera) {
    if (mobile && drawn && n++ % 2) return;
    eye.setFromMatrixPosition(camera.matrixWorld); m.worldToLocal(eye); if (eye.z <= 0) return;
    renderer.getDrawingBufferSize(size);
    const k = Math.min(1, 2048 / Math.max(size.x, size.y)), W = Math.max(1, Math.round(size.x * k)), H = Math.max(1, Math.round(size.y * k));
    if (rt.width !== W || rt.height !== H) rt.setSize(W, H);
    // aynanın ekrandaki yeri; yansıma kamerası yatayda ters olduğundan x çevrilir. Köşe kameranın arkasındaysa tüm yüzey çizilir.
    let x0 = 1, x1 = -1, y0 = 1, y1 = -1;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      v.set(sx * w / 2, sy * h / 2, 0).applyMatrix4(m.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      if (v.z > -0.05) { x0 = y0 = -1; x1 = y1 = 1; break; }
      v.applyMatrix4(camera.projectionMatrix); x0 = Math.min(x0, -v.x); x1 = Math.max(x1, -v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
    }
    const px = (a, s) => Math.max(0, Math.min(s, Math.round((a + 1) / 2 * s))), X = Math.max(0, px(x0, W) - 3), Y = Math.max(0, px(y0, H) - 3);
    rt.scissorTest = true; rt.scissor.set(X, Y, Math.max(1, Math.min(W, px(x1, W) + 3) - X), Math.max(1, Math.min(H, px(y1, H) + 3) - Y));
    const self = m.userData.self; if (self) self.visible = true;
    draw.call(m, renderer, scene, camera);
    if (self) self.visible = false;
    drawn = true;
  };
  return m;
}
