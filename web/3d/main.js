// Kayıp İzler 3D katmanı: oyunun ev ve olay yeri ekranlarını 1. şahıs 3D sahneye çevirir.
// Oyun mantığı (saat, ipuçları, kayıt, oda kodu) index.html'de kalır; bu katman
// oyunun kendi düğmelerine tıklayarak onunla konuşur.
import * as THREE from 'three';
import { buildHome, buildRosaHouse } from './scenes.js';
import { initMenu, menuOpen, openMenu } from './menu.js';
import { lifeSync, lifeTick } from './life.js';
import { footstep, breath, creak, settings } from './audio.js';

(function () {
  const KI = window.KI;
  if (!KI) return;
  // WebGL yoksa 2D oyun aynen devam eder
  try { const c = document.createElement('canvas'); if (!(c.getContext('webgl2') || c.getContext('webgl'))) return; } catch (e) { return; }

  const $ = s => document.querySelector(s);
  const isMobile = () => (KI.st().device === 'mobil');

  /* ---------------- arayüz ---------------- */
  const css = document.createElement('style');
  css.textContent = `
  #w3d{position:fixed;inset:0;z-index:4;display:none;background:#000;touch-action:none;user-select:none;-webkit-user-select:none}
  body.w3d #w3d{display:block}
  body.w3d #app>.wrap{display:none}
  body.w3d{overflow:hidden}
  #w3d canvas{display:block;width:100%;height:100%}
  #w3dCross{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 0 0 2px rgba(0,0,0,.35);pointer-events:none;transition:transform .12s}
  #w3dCross.on{transform:scale(2.2);background:#e8c27a}
  #w3dPrompt{position:absolute;left:50%;top:calc(50% + 22px);transform:translateX(-50%);background:rgba(10,4,6,.82);border:1px solid #6b5426;color:#f2e8dc;padding:6px 14px;border-radius:8px;font:600 15px Inter,system-ui,sans-serif;white-space:nowrap;pointer-events:none;display:none}
  #w3dPrompt .k{font-family:"Special Elite",monospace;color:#e8c27a;margin-right:8px}
  #w3dMsg{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);width:min(680px,calc(100% - 24px));max-height:46%;overflow:auto;background:rgba(12,5,7,.9);border:1px solid #4a2730;border-radius:14px;padding:14px 16px;color:#f2e8dc;font:16px/1.5 Inter,system-ui,sans-serif;display:none}
  #w3dMsg .who{font-family:Cinzel,serif;color:#e8c27a;font-weight:800;margin-bottom:4px}
  #w3dMsg .clue{margin-top:10px;border-left:3px solid #5fd4c8;padding-left:10px}
  #w3dMsg .clue b{display:block;color:#5fd4c8}
  #w3dMsg .x{position:sticky;float:right;top:0;margin:-4px -6px 0 8px;min-height:32px;padding:4px 10px}
  #w3dMsg .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  #w3dBio{position:absolute;inset:0;z-index:6;display:none;background:linear-gradient(rgba(5,2,3,.25),rgba(5,2,3,.92) 45%);color:#f2e8dc;overflow:auto;padding:max(80px,12vh) max(18px,6vw) 30px;font-family:"Special Elite",monospace;font-size:clamp(15px,2vw,19px);line-height:1.55}
  #w3dBio .in{max-width:720px;margin:0 auto}
  #w3dBio h2{font-family:Cinzel,serif}
  #w3dHelp{position:absolute;left:12px;top:12px;background:rgba(10,4,6,.7);border:1px solid #4a2730;border-radius:10px;padding:8px 12px;color:#c4b2a4;font:13px/1.5 Inter,system-ui,sans-serif;pointer-events:none;transition:opacity .6s}
  #w3dHelp b{color:#f2e8dc;font-family:"Special Elite",monospace;font-weight:400}
  #w3dClick{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);background:rgba(10,4,6,.82);border:1px solid #6b5426;border-radius:12px;padding:12px 18px;color:#f2e8dc;font:600 16px Inter,system-ui,sans-serif;pointer-events:none;display:none}
  #w3dJoy{position:absolute;left:18px;bottom:22px;width:128px;height:128px;border-radius:50%;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.18);display:none}
  #w3dJoy i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(232,194,122,.45);border:2px solid rgba(232,194,122,.8)}
  #w3dAct{position:absolute;right:18px;bottom:96px;width:84px;height:84px;border-radius:50%;background:rgba(236,74,79,.85);border:2px solid #ff8a8d;color:#fff;font:700 14px Inter,system-ui,sans-serif;display:none}
  #w3dAct[disabled]{opacity:.35}
  body.w3d.mobil #w3dJoy, body.w3d.mobil #w3dAct{display:block}
  body.w3d.mobil #w3dMsg{bottom:auto;top:10px;max-height:38%}
  body.w3d.mobil #w3dHelp{display:none}
  `;
  document.head.appendChild(css);

  const root = document.createElement('div');
  root.id = 'w3d';
  root.innerHTML = `<div id="w3dCross"></div><div id="w3dPrompt"></div><div id="w3dClick">Bakmak için tıkla</div>
  <div id="w3dHelp"><b>WASD</b> yürü · <b>Fare</b> bak · <b>E</b> / tık incele · <b>Shift</b> koş · <b>N</b> defter · <b>Esc</b> fareyi bırak</div>
  <div id="w3dMsg" role="status"></div><div id="w3dBio"></div>
  <div id="w3dJoy"><i></i></div><button id="w3dAct" disabled>İncele</button>`;
  document.body.appendChild(root);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  root.prepend(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 400);
  const lantern = new THREE.PointLight('#ffd9a0', 0, 7, 1.5);
  lantern.position.set(0.25, -0.15, 0);
  camera.add(lantern);

  let scene = null, world = null, mode = null, sceneKey = '';
  const P = { x: 0, y: 1.62, z: 0, yaw: 0, pitch: 0 };
  const EYE = 1.62;
  let lying = 0;            // 1 = yatakta yatıyor, 0 = ayakta (geçiş animasyonu)
  let lastDay = null, lastBio = false, lastMsg = '', msgAt = null, focus = null;
  let lastRoomSync = 0, busy = false;

  function resize() {
    const tb = document.querySelector('#app .topbar');
    const top = tb ? Math.round(tb.getBoundingClientRect().bottom) : 0;
    root.style.top = top + 'px';
    const w = window.innerWidth, h = window.innerHeight - top;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w < h ? 84 : 72; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  /* ---------------- dedektife göre ev renkleri ---------------- */
  function homeLook(chId) {
    const ch = KI.CH[chId] || KI.CH.asli;
    const lift = (hex, f) => '#' + new THREE.Color(hex).multiplyScalar(f).getHexString();
    return Object.assign({}, ch, {
      wall: lift(ch.wall, 1.25), wallLine: lift(ch.wall, 1.4),
      wall2: lift(ch.wall, 1.1), wallLine2: lift(ch.wall, 1.22),
      floorWood: lift(ch.floor, 2.4), sofa: ch.accent
    });
  }

  /* ---------------- hangi sahne? ---------------- */
  function wantedMode(st) {
    if (st.view !== 'game' || !st.S || !st.S.cs) return null;
    const c = st.S.cs;
    if (st.loc === 'home') return 'home';
    if (c.place === 'house' && !c.talk && c.scene !== 'accuse' && c.scene !== 'solved' && c.scene !== 'failed' && c.id === 'rojas') return 'house';
    return null;
  }
  function skyBucket(h) { return h < 6 || h >= 21 ? 'n' : h < 8 ? 'd' : h < 17 ? 'g' : h < 19 ? 'a' : 'e'; }

  function build(m, st) {
    if (world) {
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    }
    scene = new THREE.Scene();
    scene.add(camera);
    const opts = { hour: st.hour, shadows: !isMobile(), mobile: isMobile() };
    renderer.shadowMap.enabled = opts.shadows;
    if (m === 'home') world = buildHome(scene, Object.assign(opts, { ch: homeLook(st.ch), chId: st.ch }));
    else world = buildRosaHouse(scene, opts);
    lantern.intensity = (m === 'house' && world.dark) ? 2.2 : 0;
  }

  function place(sp) { P.x = sp.x; P.z = sp.z; P.yaw = sp.yaw || 0; P.pitch = sp.pitch || 0; }

  /* ---------------- oyunla eşitleme (her render'dan sonra) ---------------- */
  function sync() {
    const st = KI.st();
    if (window.KAYIP_DEBUG) console.log('[3d] sync', st.view, st.loc, st.S && st.S.cs && st.S.cs.place, mode);
    const m = st.cine ? mode : wantedMode(st);
    document.body.classList.toggle('w3d', !!m);
    if (!m) { mode = null; exitLock(); lifeSync(null); return; }
    resize();
    const key = m + '|' + st.ch + '|' + skyBucket(st.hour);
    const entering = m !== mode;
    if (key !== sceneKey) { build(m, st); sceneKey = key; }
    mode = m;
    const c = st.S.cs;
    if (m === 'home') {
      const bio = $('#app .bio');
      if (entering) {
        if (bio) { place(world.spawnBed); lying = 1; }
        else if (st.homeRoom === 'salon' || st.homeRoom === 'door') { place(world.spawnSalon); lying = 0; }
        else { place(world.spawnStand); lying = 0; }
      } else if (lastDay != null && c.day !== lastDay) {
        // uyuyup uyandı: yataktan kalkma
        place(world.spawnBed); lying = 1; setTimeout(() => { standUp(); }, 900);
      }
      showBio(bio);
      const dOpen = st.homeRoom === 'door';
      if (dOpen !== world.api.doorOpen) creak();
      world.api.setDoor(dOpen);
    } else if (m === 'house') {
      if (entering) { place(world.spawn); lying = 0; }
      refreshItems(st);
    }
    lastDay = c.day;
    // ekrandaki mesajı 3D kutuya taşı
    const say = [...document.querySelectorAll('#app .wrap .say')].pop();
    const html = say ? say.innerHTML : '';
    if (html && html !== lastMsg) showMsg(say);
    if (!html) hideMsg();
    lastMsg = html;
    lifeSync(m);
  }
  window.KI_after = sync;

  function standUp() { if (!world || !world.spawnStand || standTarget) return; standTarget = Object.assign({}, world.spawnStand); }
  let standTarget = null;

  function showBio(bio) {
    const box = $('#w3dBio');
    if (bio) {
      const clone = bio.cloneNode(true);
      clone.querySelectorAll('button').forEach(b => b.remove());
      box.innerHTML = `<div class="in">${clone.innerHTML}<button class="pri" id="w3dBioOk">Yataktan kalk</button></div>`;
      box.style.display = 'block';
      exitLock();
      box.querySelector('#w3dBioOk').onclick = () => { const ok = $('#bioOk'); ok && ok.click(); standUp(); };
      lastBio = true;
    } else {
      box.style.display = 'none';
      if (lastBio) standUp();
      lastBio = false;
    }
  }

  function showMsg(say) {
    const box = $('#w3dMsg');
    box.innerHTML = `<button class="ghost x" aria-label="Kapat">✕</button>${say.innerHTML}`;
    // kapı ekranındaki düğmeleri de taşı
    const acts = document.querySelectorAll('#app .wrap #goOut, #app .wrap #backIn');
    if (acts.length) {
      const d = document.createElement('div'); d.className = 'acts';
      acts.forEach(a => { const b = document.createElement('button'); b.textContent = a.querySelector('b') ? a.querySelector('b').textContent : a.textContent.replace('←', '').trim(); b.disabled = a.disabled; if (a.id === 'goOut') b.className = 'pri'; b.onclick = () => a.click(); d.appendChild(b); });
      box.appendChild(d);
    }
    box.querySelector('.x').onclick = hideMsg;
    box.style.display = 'block';
    msgAt = { x: P.x, z: P.z };
  }
  function hideMsg() { $('#w3dMsg').style.display = 'none'; msgAt = null; }

  /* ---------------- etkileşim noktaları ---------------- */
  function hsDef(id) { const p = KI.PLACES.house; return (p.hs || []).find(h => h.id === id); }
  function refreshItems(st) {
    const c = st.S.cs, has = x => c.clues.includes(x) || !!c.flags[x];
    world.items.forEach(it => {
      if (it.kind !== 'hs') return;
      const h = hsDef(it.id);
      it.enabled = !!h && (!h.need || has(h.need));
      it.revealed = !h || !h.hidden || !!c.seen['rv_' + h.id];
      it.done = !!c.seen[it.id];
    });
  }
  const ray = new THREE.Raycaster();
  const center = new THREE.Vector2(0, 0);
  function pick() {
    if (!world) return null;
    ray.setFromCamera(center, camera);
    ray.far = 2.6;
    const hits = ray.intersectObjects(world.g.children, true);
    let wall = Infinity;
    for (const h of hits) {
      if (h.object.isLine || h.object.isLineSegments || h.object.isPoints) continue;
      const it = h.object.userData.item;
      if (!it) { if (wall === Infinity) wall = h.distance; if (h.distance > wall + 0.15) break; continue; }
      if (it.enabled === false) continue;
      if (h.distance > wall + 0.15) break;
      const reach = it.hidden && !it.revealed ? Math.min(it.reach, 1.4) : it.reach;
      return h.distance <= reach ? it : null;
    }
    return null;
  }
  function labelOf(it) {
    if (it.kind === 'hs') {
      if (it.hidden && !it.revealed) return 'Bir şey dikkatini çekiyor';
      return it.label + (it.done ? ' · incelendi' : '');
    }
    return it.label;
  }

  function click(sel) { const b = document.querySelector(sel); if (b && !b.disabled) { b.click(); return true; } return false; }

  function activate(it) {
    if (!it || busy) return;
    const st = KI.st(); if (st.cine) return;
    busy = true; setTimeout(() => { busy = false; }, 250);
    if (it.kind === 'home') {
      const inBed = ['bed', 'win', 'item', 'pet'].includes(it.id);
      if (st.homeRoom !== (inBed ? 'bed' : 'salon') && it.id !== 'front') click(`[data-home="${inBed ? 'toBed' : 'toSalon'}"]`);
      if (it.id === 'front' && st.homeRoom === 'door') { click('#backIn'); return; }
      if (it.id === 'front' && st.homeRoom === 'bed') click('[data-home="toSalon"]');
      click(`[data-home="${it.id}"]`);
      return;
    }
    if (it.kind === 'hs') {
      const c = st.S.cs;
      if (it.hidden && !c.seen['rv_' + it.id]) { KI.reveal(it.id); KI.render(); }
      click(`[data-hs="${it.id}"]`);
    }
  }

  /* ---------------- hareket ve çarpışma ---------------- */
  const R = 0.26;
  function blocked(x, z) {
    if (!world) return false;
    for (const c of world.cols) {
      if (c === (world.api && world.api.doorCol) && world.api.doorOpen) continue;
      if (x + R > c.x0 && x - R < c.x1 && z + R > c.z0 && z - R < c.z1) return true;
    }
    return false;
  }
  function move(dx, dz) {
    // bir eşyanın içinde kalındıysa dışarı çıkmaya izin ver (takılıp kalmasın)
    const stuck = blocked(P.x, P.z);
    if (stuck || !blocked(P.x + dx, P.z)) P.x += dx;
    if (stuck || !blocked(P.x, P.z + dz)) P.z += dz;
  }

  const keys = {};
  let locked = false;
  let quietUnlock = false;
  function exitLock() { if (document.pointerLockElement) { quietUnlock = true; document.exitPointerLock(); } }
  document.addEventListener('pointerlockchange', () => {
    const was = locked;
    locked = document.pointerLockElement === renderer.domElement;
    // Esc ile fare bırakıldıysa menüyü aç
    if (was && !locked && mode && !quietUnlock && !menuOpen()) openMenu();
    if (!locked) quietUnlock = false;
    updateClickHint();
  });
  initMenu({ onChange(open) {
    if (open) exitLock();
    else if (mode && !isMobile() && !lying && renderer.domElement.requestPointerLock) { try { renderer.domElement.requestPointerLock(); } catch (e) {} }
    updateClickHint();
  } });
  function updateClickHint() {
    $('#w3dClick').style.display = (!locked && mode && !isMobile() && !lying && !menuOpen() && $('#w3dBio').style.display !== 'block') ? 'block' : 'none';
  }
  renderer.domElement.addEventListener('mousedown', e => {
    if (isMobile()) return;
    if (!locked) { renderer.domElement.requestPointerLock && renderer.domElement.requestPointerLock(); return; }
    if (e.button === 0) activate(focus);
  });
  document.addEventListener('mousemove', e => {
    if (!locked || !mode || lying) return;
    const k = 0.0022 * settings.sens;
    P.yaw -= e.movementX * k;
    P.pitch = Math.max(-1.35, Math.min(1.35, P.pitch - e.movementY * k));
  });
  // 3D açıkken oyunun rakam kısayolları gizli listeye tıklamasın
  document.addEventListener('keydown', e => {
    if (!mode || e.target.matches('input,textarea')) return;
    if (/^[0-9]$/.test(e.key)) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    const k = e.key.toLowerCase();
    keys[k] = true; keys[e.code] = true;
    if (k === 'e' || (k === 'enter' && !KI.st().cine && !document.querySelector('.modal'))) { activate(focus); e.preventDefault(); }
  }, true);
  document.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; keys[e.code] = false; });
  window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

  /* dokunmatik: sol joystick, sağda sürükleyerek bakış */
  const joy = { id: null, x: 0, y: 0, cx: 0, cy: 0 };
  const look = { id: null, x: 0, y: 0 };
  const joyEl = $('#w3dJoy'), knob = joyEl.querySelector('i');
  joyEl.addEventListener('touchstart', e => {
    const t = e.changedTouches[0]; const r = joyEl.getBoundingClientRect();
    joy.id = t.identifier; joy.cx = r.left + r.width / 2; joy.cy = r.top + r.height / 2; joyMove(t); e.preventDefault();
  }, { passive: false });
  function joyMove(t) {
    let dx = t.clientX - joy.cx, dy = t.clientY - joy.cy; const L = Math.hypot(dx, dy), max = 52;
    if (L > max) { dx *= max / L; dy *= max / L; }
    joy.x = dx / max; joy.y = dy / max;
    knob.style.transform = `translate(${dx}px,${dy}px)`;
  }
  renderer.domElement.addEventListener('touchstart', e => {
    for (const t of e.changedTouches) if (look.id == null) { look.id = t.identifier; look.x = t.clientX; look.y = t.clientY; }
    e.preventDefault();
  }, { passive: false });
  window.addEventListener('touchmove', e => {
    for (const t of e.changedTouches) {
      if (t.identifier === joy.id) joyMove(t);
      else if (t.identifier === look.id && !lying) {
        const k = 0.0055 * settings.sens;
        P.yaw -= (t.clientX - look.x) * k; P.pitch = Math.max(-1.3, Math.min(1.3, P.pitch - (t.clientY - look.y) * k));
        look.x = t.clientX; look.y = t.clientY;
      }
    }
  }, { passive: true });
  window.addEventListener('touchend', e => {
    for (const t of e.changedTouches) {
      if (t.identifier === joy.id) { joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; }
      if (t.identifier === look.id) look.id = null;
    }
  });
  $('#w3dAct').addEventListener('click', () => activate(focus));

  /* ---------------- ana döngü ---------------- */
  const clock = new THREE.Clock();
  window.KI3 = { P, get mode() { return mode; }, get lying() { return lying; }, get standing() { return !!standTarget; }, activate: () => activate(focus), get focus() { return focus && focus.id; } };
  let bob = 0, helpShown = 0, runTime = 0, breathT = 0;
  const noticed = new Set();
  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const paused = menuOpen();
    if (!mode || !world) { lifeTick({ paused }); return; }
    const st = KI.st();
    const frozen = paused || st.cine || !!document.querySelector('.modal') || $('#w3dBio').style.display === 'block';

    // yataktan kalkma geçişi
    if (standTarget && $('#w3dBio').style.display !== 'block') {
      if (!standTarget.from) standTarget.from = { x: P.x, z: P.z, yaw: P.yaw, pitch: P.pitch, t: 0 };
      const f = standTarget.from; f.t = Math.min(1, f.t + dt / 1.4);
      const k = f.t * f.t * (3 - 2 * f.t);
      P.x = f.x + (standTarget.x - f.x) * k; P.z = f.z + (standTarget.z - f.z) * k;
      P.yaw = f.yaw + (standTarget.yaw - f.yaw) * k; P.pitch = f.pitch * (1 - k);
      lying = 1 - k;
      if (f.t >= 1) { lying = 0; standTarget = null; updateClickHint(); }
    }

    let fx = 0, fz = 0;
    if (!frozen && !lying) {
      if (keys.w || keys.arrowup) fz += 1; if (keys.s || keys.arrowdown) fz -= 1;
      if (keys.a || keys.arrowleft) fx -= 1; if (keys.d || keys.arrowright) fx += 1;
      if (joy.id != null) { fx += joy.x; fz -= joy.y; }
    }
    const len = Math.hypot(fx, fz);
    if (len > 0.05) {
      const sp = (keys.shift || keys.ShiftLeft ? 4.0 : 2.3) * Math.min(1, len) * dt / Math.max(1, len);
      const sin = Math.sin(P.yaw), cos = Math.cos(P.yaw);
      move((-sin * fz + cos * fx) * sp, (-cos * fz - sin * fx) * sp);
      const run = keys.shift || keys.ShiftLeft;
      const prev = Math.floor(bob / Math.PI);
      bob += dt * (run ? 12 : 9);
      if (Math.floor(bob / Math.PI) !== prev) footstep(mode === 'house' ? 'tile' : 'wood');
      runTime = run ? runTime + dt : Math.max(0, runTime - dt * 0.5);
    } else runTime = Math.max(0, runTime - dt * 0.5);
    breathT -= dt;
    if (runTime > 2.5 && breathT <= 0) { breath(true); breathT = 2.1; }
    const eyeY = lying > 0 ? (world.spawnBed ? world.spawnBed.y + (EYE - world.spawnBed.y) * (1 - lying) : EYE) : EYE + Math.sin(bob) * 0.025;
    camera.position.set(P.x, eyeY, P.z);
    camera.rotation.set(0, 0, 0); camera.rotation.order = 'YXZ';
    camera.rotation.y = P.yaw; camera.rotation.x = P.pitch;

    // ev: oda geçişleri, kapı, sokağa çıkış
    if (mode === 'home' && !frozen) {
      const t = performance.now();
      const room = P.x < 4 ? 'bed' : 'salon';
      if (st.homeRoom !== 'door' && st.homeRoom !== room && t - lastRoomSync > 400) {
        lastRoomSync = t; click(`[data-home="${room === 'bed' ? 'toBed' : 'toSalon'}"]`);
      }
      if (st.homeRoom === 'door') {
        const d = Math.hypot(P.x - world.doorway.x, P.z - world.doorway.z);
        if (P.x > world.outsideX) {
          const out = $('#goOut');
          if (out && !out.disabled) { P.x = world.outsideX - 0.3; out.click(); }
          else { P.x = world.outsideX - 0.05; }
        } else if (d > 3.2 && t - lastRoomSync > 400) { lastRoomSync = t; click('#backIn'); }
      }
    }
    // olay yeri: ön kapıdan çıkınca haritaya dön
    if (mode === 'house' && !frozen && P.z > world.exitZ) { P.z = world.exitZ - 0.4; P.yaw = 0; const ok = click('#gBack'); if (window.KAYIP_DEBUG) console.log('[3d] exit', ok, KI.st().S.cs.place); }
    // mesaj kutusu: uzaklaşınca kapansın
    if (msgAt && Math.hypot(P.x - msgAt.x, P.z - msgAt.z) > 2.2 && !$('#w3dMsg .acts')) hideMsg();

    world.anim.forEach(f => f(dt));

    // nişan
    focus = frozen || lying ? null : pick();
    const pr = $('#w3dPrompt'), act = $('#w3dAct');
    if (focus) {
      pr.innerHTML = (isMobile() ? '' : '<span class="k">E</span>') + labelOf(focus).replace(/[<>&]/g, '');
      pr.style.display = isMobile() ? 'none' : 'block';
      act.disabled = false; act.textContent = focus.hidden && !focus.revealed ? 'Bak' : 'İncele';
    } else { pr.style.display = 'none'; act.disabled = true; act.textContent = 'İncele'; }
    $('#w3dCross').classList.toggle('on', !!focus);
    let notice = false;
    if (focus && focus.hidden && !focus.revealed && !noticed.has(focus.id)) { noticed.add(focus.id); notice = true; }
    lifeTick({ paused, notice });
    if (!helpShown && locked) { helpShown = performance.now(); }
    if (helpShown && performance.now() - helpShown > 12000) $('#w3dHelp').style.opacity = '0';

    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  // ilk yüklemede oyun zaten çizilmiş olabilir
  sync();
})();
