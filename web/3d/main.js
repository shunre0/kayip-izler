// Kayıp İzler 3D katmanı: oyunun ev ve olay yeri ekranlarını 1. şahıs 3D sahneye çevirir.
// Oyun mantığı (saat, ipuçları, kayıt, oda kodu) index.html'de kalır; bu katman
// oyunun kendi düğmelerine tıklayarak onunla konuşur.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { buildHome, buildRosaHouse } from './scenes.js';
import { buildTown, buildStation, buildSquare } from './scenes2.js';
import { buildLondon, buildCollinsHouse, buildOffice, buildGuild, buildPharmacy, buildYard } from './scenes3.js';
import { buildVillage, buildChateau, buildMill, buildVillagePharmacy, buildCourt, buildCemetery } from './scenes4.js';
import { buildSeaside, buildLodging, buildSurgery, buildInsurance, buildArchive, buildPolice } from './scenes5.js';
import { buildLancaster, buildRavine, buildRookHouse, buildHaleHouse, buildTownHall, buildCountyPolice, buildRogersHouse, buildGrange, buildAnatomy } from './scenes6.js';
import { buildCrumbles, buildBungalow, buildTent, buildWaterloo, buildMalloryHome, buildKennington, buildIronmonger, buildEthelRoom, buildTypistOffice } from './scenes7.js';
import { buildLambeth, buildStamford, buildCloverRoom, buildCraneRoom, buildBackstage, buildPub, buildChemist, buildHarley, buildLambethPolice, buildHomeOfficeLab } from './scenes8.js';
import { buildEnglewood, buildCallowhill, buildFidelity, buildCarrieRoom, buildMoyamensing, buildTorontoCellar, buildCastleShop, buildCastleUpstairs, buildCastleBasement, buildMorgue } from './scenes9.js';
import { initMenu, menuOpen, openMenu, guardEsc } from './menu.js';
import { lifeSync, lifeTick } from './life.js';
import { person, glassMat } from './kit.js';
import { detective, preloadDetective, useModels } from './detective.js';
import { breath, creak, settings, nowSpeaking } from './audio.js';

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
  #w3dMsg .hint{margin-top:8px;font-size:12px;color:#9a8c80;text-align:right}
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
  #w3dClues{position:absolute;left:12px;top:12px;display:none;background:rgba(10,4,6,.78);border:1px solid #6b5426;border-radius:10px;padding:6px 12px;color:#f2e8dc;font:600 14px Inter,system-ui,sans-serif;pointer-events:none}
  #w3dClues b{color:#e8c27a;font-family:"Special Elite",monospace;font-weight:400;font-size:16px;margin-left:6px}
  #w3dClues.all b{color:#8fe3a0}
  body.w3dclues #w3dHelp{top:52px}
  #w3dSprint{position:absolute;left:158px;bottom:62px;width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.25);color:#f2e8dc;font:700 12px Inter,system-ui,sans-serif;display:none;padding:0}
  #w3dSprint.on{background:rgba(232,194,122,.55);border-color:#e8c27a;color:#1a0e04}
  body.w3d.mobil #w3dSprint{display:block}
  body.w3dtalk #w3dSprint, body.w3dpanel #w3dSprint, body.w3dtalk #w3dClues, body.w3dpanel #w3dClues{display:none!important}
  /* mobilde sağ alttaki Defter/Menü düğmeleri son seçeneklerin üstüne binmesin */
  body.mobil.w3dtalk #app>.wrap, body.mobil.w3dpanel #app>.wrap{padding-bottom:84px}
  body.w3dtalk #app>.wrap, body.w3dpanel #app>.wrap{display:block!important}
  body.w3dtalk #app>.wrap{position:fixed;left:0;right:0;bottom:0;z-index:6;max-height:60vh;overflow:auto;padding:36px 16px 16px;background:linear-gradient(rgba(5,2,3,0),rgba(5,2,3,.92) 44px);max-width:none;margin:0}
  body.w3dpanel #app .stage{display:none}
  body.w3dtalk .talk{display:block!important}
  body.w3dtalk .talk .face{display:none!important}
  body.w3dtalk .talk .col{max-width:860px;margin:0 auto}
  body.w3dtalk .talk .list{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
  body.w3dpanel #app>.wrap{position:fixed;top:var(--w3top,72px);left:50%;transform:translateX(-50%);width:min(980px,100%);bottom:0;z-index:6;overflow:auto;background:rgba(14,6,8,.94);border:1px solid #4a2730;border-radius:14px 14px 0 0;margin:0}
  body.w3dtalk #w3dJoy, body.w3dtalk #w3dAct, body.w3dpanel #w3dJoy, body.w3dpanel #w3dAct, body.w3dtalk #w3dCross, body.w3dpanel #w3dCross, body.w3dtalk #w3dClick, body.w3dpanel #w3dClick, body.w3dtalk #w3dHelp{display:none!important}
  body.w3dpanel #app>.wrap>.phead{position:sticky;top:0;z-index:2;margin:0 -16px 8px;padding:12px 16px;background:#14080a}
  body.w3dpanel #app>.wrap{padding-top:0}
  #w3dEnd{position:absolute;right:12px;top:12px;display:none;z-index:7}
  body.w3dtalk #w3dEnd{display:block}
  /* telefonda oyun bütün ekranı kaplar: üst çubuk saydam, düğmeler küçük simge, hepsi kenarlarda */
  body.w3d.mobil{--st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px);--sr:env(safe-area-inset-right,0px)}
  body.w3d.mobil .topbar{position:fixed;left:0;right:0;top:0;height:auto;flex-wrap:nowrap;gap:8px;padding:calc(6px + var(--st)) calc(150px + var(--sr)) 6px calc(10px + var(--sl));background:none;border:0;pointer-events:none}
  body.w3d.mobil .topbar>*{pointer-events:auto;text-shadow:0 1px 4px #000,0 0 2px #000}
  body.w3d.mobil .topbar .t, body.w3d.mobil .topbar .code, body.w3d.mobil .topbar .peer.me{display:none}
  body.w3d.mobil .topbar .peers{flex-wrap:nowrap;overflow:hidden;min-width:0}
  body.w3d.mobil .topbar .peer{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px;padding:2px 8px;opacity:.85}
  body.w3d.mobil .topbar>button:first-child, body.w3d.mobil .fab button, body.w3d.mobil #chatBtn{width:40px;height:40px;min-height:0;padding:0;flex:none;border-radius:50%;font-size:0;border:1px solid rgba(255,255,255,.22);background:rgba(14,6,8,.55) center/20px no-repeat;box-shadow:none}
  body.w3d.mobil .topbar>button:first-child{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f2e8dc' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 5l-7 7 7 7'/%3E%3C/svg%3E")}
  body.w3d.mobil #fabNb{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f2e8dc' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 3h12v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 3v18M11 8h4M11 12h4'/%3E%3C/svg%3E")}
  body.w3d.mobil #fabMenu{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f2e8dc' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 7h16M4 12h16M4 17h16'/%3E%3C/svg%3E")}
  body.w3d.mobil #chatBtn{position:fixed;z-index:20;top:calc(6px + var(--st));right:calc(102px + var(--sr));background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f2e8dc' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 5h16v11H10l-5 4v-4H4z'/%3E%3C/svg%3E")}
  body.w3d.mobil #chatBtn b{position:absolute;right:-3px;top:-3px;margin:0;font-size:10px}
  body.w3d.mobil .fab{top:calc(6px + var(--st));right:calc(10px + var(--sr));bottom:auto;gap:6px}
  body.w3d.mobil #w3dClues{left:calc(10px + var(--sl));top:calc(52px + var(--st));padding:3px 10px;font-size:12px;border-color:rgba(232,194,122,.35);background:rgba(10,4,6,.5)}
  body.w3d.mobil #w3dClues b{font-size:13px}
  body.w3d.mobil #w3dMsg{top:calc(54px + var(--st));max-height:44%;padding:10px 13px;font-size:15px}
  body.w3d.mobil #w3dJoy{left:calc(16px + var(--sl));bottom:calc(16px + var(--sb));width:108px;height:108px;background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.16)}
  body.w3d.mobil #w3dJoy i{width:46px;height:46px;margin:-23px 0 0 -23px;background:rgba(232,194,122,.3);border-color:rgba(232,194,122,.6)}
  body.w3d.mobil #w3dSprint{left:calc(130px + var(--sl));bottom:calc(16px + var(--sb));width:46px;height:46px;min-height:0;font-size:11px}
  body.w3d.mobil #w3dAct{right:calc(20px + var(--sr));bottom:calc(26px + var(--sb));width:78px;height:78px}
  body.w3d.mobil #w3dAct[disabled]{opacity:.22}
  body.w3d.mobil #w3dEnd{top:calc(54px + var(--st));right:calc(10px + var(--sr));padding:6px 12px;min-height:0;font-size:13px}
  body.mobil.w3dpanel #app>.wrap{top:calc(52px + var(--st));padding-bottom:calc(16px + var(--sb))}
  body.mobil.w3dtalk #app>.wrap{padding:26px 12px calc(12px + var(--sb));max-height:58%;font-size:15px}
  body.mobil.w3dtalk .talk .list button{padding:9px 12px;min-height:0;font-size:15px}
  /* yan tutulan telefonda sorgu sağ yarıda durur, karakter solda görünür kalır */
  @media (orientation:landscape) and (max-height:520px){
    body.mobil.w3dtalk #app>.wrap{left:46%;top:0;bottom:0;max-height:none;padding:54px calc(12px + var(--sr)) 12px 40px;background:linear-gradient(90deg,rgba(5,2,3,0),rgba(5,2,3,.9) 40px);font-size:14px}
    body.mobil.w3dtalk .talk .list{grid-template-columns:1fr;gap:6px}
    body.mobil.w3dtalk .talk .list button{padding:7px 11px;font-size:14px}
    body.w3d.mobil #w3dEnd{right:auto;left:calc(10px + var(--sl))}
  }
  `;
  document.head.appendChild(css);

  const root = document.createElement('div');
  root.id = 'w3d';
  root.innerHTML = `<div id="w3dCross"></div><div id="w3dPrompt"></div><div id="w3dClick">Bakmak için tıkla</div>
  <div id="w3dClues"></div><button id="w3dSprint" type="button" aria-pressed="false">KOŞ</button><div id="w3dHelp"><b>WASD</b> yürü · <b>Fare</b> bak · <b>E</b> / tık incele · <b>Shift</b> koş · <b>N</b> defter · <b>T</b> sohbet · <b>Esc</b> fareyi bırak</div>
  <div id="w3dMsg" role="status"></div><div id="w3dBio"></div>
  <div id="w3dJoy"><i></i></div><button id="w3dAct" disabled>İncele</button><button id="w3dEnd">Konuşmayı bitir ✕</button>`;
  document.body.appendChild(root);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  root.prepend(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 400);

  /* ---------------- görüntü efektleri: ışık parlaması, kenar kararması, film greni ---------------- */
  const FilmShader = {
    uniforms: { tDiffuse: { value: null }, time: { value: 0 }, vig: { value: 1.0 }, grain: { value: 0.05 }, sat: { value: 0.82 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float time, vig, grain, sat; varying vec2 vUv;
      float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time) * 43758.5453); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        float l = dot(c.rgb, vec3(0.299,0.587,0.114));
        c.rgb = mix(vec3(l), c.rgb, sat);
        c.rgb *= vec3(1.02, 1.0, 0.96);
        vec2 d = vUv - 0.5; float v = smoothstep(0.95, 0.3, length(d * vec2(1.1, 1.0)) * 1.25);
        c.rgb *= mix(1.0, v, vig);
        c.rgb += (rnd(vUv * 900.0) - 0.5) * grain;
        gl_FragColor = c;
      }`
  };
  let composer = null, renderPass = null, bloom = null, film = null;
  function setupFx() {
    composer = new EffectComposer(renderer);
    renderPass = new RenderPass(new THREE.Scene(), camera);
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.45, 0.45, 0.93);
    film = new ShaderPass(FilmShader);
    composer.addPass(renderPass); composer.addPass(bloom); composer.addPass(new OutputPass()); composer.addPass(film);
  }
  const fxOn = () => !isMobile() && settings.fx !== false;
  // Işık uzaklıkla yavaş azalsın: hızlı azalınca lambanın dibindeki tavan, masa ve kağıtlar bembeyaz patlıyor, odanın gerisi karanlık kalıyordu
  const SOFT_DECAY = 0.7;
  const lantern = new THREE.PointLight('#ffd9a0', 0, 7, 0.35);
  lantern.position.set(0.25, -0.15, 0);
  camera.add(lantern);

  let scene = null, world = null, mode = null, sceneKey = '';
  const P = { x: 0, y: 1.62, z: 0, yaw: 0, pitch: 0 };
  const EYE = 1.62;
  let lying = 0;            // 1 = yatakta yatıyor, 0 = ayakta (geçiş animasyonu)
  let lastDay = null, lastBio = false, lastMsg = '', msgAt = null, focus = null;
  let lastRoomSync = 0, busy = false, uiNow = null, lastPlace = null, talkTarget = null;

  function resize() {
    const tb = document.querySelector('#app .topbar');
    const top = tb && !isMobile() ? Math.round(tb.getBoundingClientRect().bottom) : 0;   // telefonda sahne üst çubuğun altından da geçer
    root.style.top = top + 'px'; document.documentElement.style.setProperty('--w3top', top + 'px');
    const w = window.innerWidth, h = window.innerHeight - top;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile() ? 1.25 : 1.75));
    renderer.setSize(w, h, false);
    if (fxOn()) { if (!composer) setupFx(); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
    camera.aspect = w / h; camera.fov = w < h ? 84 : 72;
    // telefonda sorgu paneli ekranın bir kısmını kaplar: konuşulan kişi kalan yerin ortasında dursun
    if (isMobile() && uiNow === 'talk') { if (w > h) camera.setViewOffset(w, h, Math.round(w * 0.25), 0, w, h); else camera.setViewOffset(w, h, 0, Math.round(h * 0.2), w, h); }
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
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
  // sahne: home | town | house | station | square... ui: null | 'talk' | 'panel'
  // her vakanın kendi haritası (sokak) ve mekanları
  const CASE3D = {
    rojas: { town: buildTown, scenes: { house: buildRosaHouse, station: buildStation, square: buildSquare },
      place: { house: 'house', station: 'station', square: 'square', well: 'town', inesev: 'town', lab: 'station' } },
    crippen: { town: buildLondon, scenes: { house: buildCollinsHouse, office: buildOffice, guild: buildGuild, pharmacy: buildPharmacy, yard: buildYard },
      place: { house: 'house', office: 'office', guild: 'guild', pharmacy: 'pharmacy', yard: 'yard', lab: 'yard' } },
    lafarge: { town: buildVillage, scenes: { house: buildChateau, mill: buildMill, pharmacy: buildVillagePharmacy, court: buildCourt, cemetery: buildCemetery },
      place: { chateau: 'house', mill: 'mill', pharmacy: 'pharmacy', court: 'court', cemetery: 'cemetery', lab: 'court' } },
    smith: { town: buildSeaside, scenes: { lodging: buildLodging, surgery: buildSurgery, insurance: buildInsurance, archive: buildArchive, police: buildPolice },
      place: { lodging: 'lodging', surgery: 'surgery', insurance: 'insurance', archive: 'archive', police: 'police', lab: 'police' } },
    ruxton: { town: buildLancaster, scenes: { house: buildRookHouse, ravine: buildRavine, hale: buildHaleHouse, townhall: buildTownHall, police: buildCountyPolice, rogers: buildRogersHouse, grange: buildGrange, lab: buildAnatomy },
      place: { house: 'house', ravine: 'ravine', hale: 'hale', townhall: 'townhall', police: 'police', rogers: 'rogers', grange: 'grange', lab: 'lab' } },
    mahon: { town: buildCrumbles, scenes: { bungalow: buildBungalow, tent: buildTent, station: buildWaterloo, mhome: buildMalloryHome, police: buildKennington, shop: buildIronmonger, ethel: buildEthelRoom, office: buildTypistOffice },
      place: { bungalow: 'bungalow', lab: 'tent', station: 'station', home: 'mhome', police: 'police', shop: 'shop', ethel: 'ethel', office: 'office' } },
    cream: { town: buildLambeth, scenes: { stamford: buildStamford, clover: buildCloverRoom, lodging: buildCraneRoom, musichall: buildBackstage, pub: buildPub, pharmacy: buildChemist, surgery: buildHarley, police: buildLambethPolice, lab: buildHomeOfficeLab },
      place: { stamford: 'stamford', clover: 'clover', lodging: 'lodging', musichall: 'musichall', pub: 'pub', pharmacy: 'pharmacy', surgery: 'surgery', police: 'police', lab: 'lab' } },
    final: { town: buildEnglewood, scenes: { callowhill: buildCallowhill, insurance: buildFidelity, carrie: buildCarrieRoom, police: buildMoyamensing, toronto: buildTorontoCellar, castle: buildCastleShop, upstairs: buildCastleUpstairs, basement: buildCastleBasement, lab: buildMorgue },
      place: { callowhill: 'callowhill', insurance: 'insurance', carrie: 'carrie', police: 'police', toronto: 'toronto', castle: 'castle', upstairs: 'upstairs', basement: 'basement', lab: 'lab' } }
  };
  let caseNow = null;
  function wantedMode(st) {
    if (st.view !== 'game' || !st.S || !st.S.cs) return null;
    const c = st.S.cs;
    if (st.loc === 'home') return 'home';
    const def = CASE3D[c.id];
    if (!def || c.scene === 'solved' || c.scene === 'failed') return null;
    if (c.scene === 'accuse') return 'town';
    if (c.place) return def.place[c.place] || null;
    return 'town';
  }
  function uiMode(st) {
    if (!st.S || !st.S.cs || st.loc === 'home') return null;
    const c = st.S.cs;
    if (c.talk) return 'talk';
    if (c.scene === 'accuse' || c.place === 'lab') return 'panel';
    return null;
  }
  function skyBucket(h) { return h < 6 || h >= 21 ? 'n' : h < 8 ? 'd' : h < 17 ? 'g' : h < 19 ? 'a' : 'e'; }

  function build(m, st) {
    if (world) {
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      if (world.mirror) world.mirror.dispose();
    }
    scene = new THREE.Scene();
    scene.add(camera);
    const opts = { hour: st.hour, shadows: !isMobile(), mobile: isMobile() };
    renderer.shadowMap.enabled = opts.shadows;
    opts.P = KI.P;
    if (m === 'home') {
      world = buildHome(scene, Object.assign(opts, { ch: homeLook(st.ch), chId: st.ch }));
      if (KI.CH[st.ch]) { const me = detectiveBody(st.ch, P.x, P.z, 0); me.visible = false; scene.add(me); world.mirror.userData.self = me; }
    }
    else {
      const def = CASE3D[st.S.cs.id] || CASE3D.rojas;
      useModels(Object.keys(KI.P));
      world = m === 'town' ? def.town(scene, opts) : def.scenes[m](scene, opts);
    }
    lantern.intensity = (m !== 'home' && world.dark) ? 1.1 : 0;   // oyuncunun el feneri: ipucuna eğilince kağıdı yakmayacak kadar
    lantern.distance = 9;
    renderer.toneMappingExposure = (m !== 'home' && world.dark) ? 2.0 : 1.25;
    // bir NPC'nin yüzünün dibindeki noktasal ışık yüzü bembeyaz yakar: yakınlığa göre kıs
    if (world.npcs) {
      scene.updateMatrixWorld(true);
      const heads = Object.values(world.npcs).map(n => n && n.userData && n.userData.head).filter(Boolean).map(h => h.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.15, 0)));
      if (heads.length) scene.traverse(l => {
        if (!l.isPointLight || l === lantern) return;
        const lp = l.getWorldPosition(new THREE.Vector3());
        const d = Math.min(...heads.map(h => h.distanceTo(lp)));
        if (d < 1.5) l.intensity *= world.dark ? Math.max(0.5, d / 1.5) : Math.max(0.2, (d / 1.5) * (d / 1.5));
      });
    }   // gece göz alışır: daha seçilebilir
    const dark = m !== 'home' && world.dark;
    tameGlow(dark);
    if (dark) {   // gece: lambalar odayı eşit aydınlatsın, sis simsiyah olmasın
      (world.lights && world.lights.lamps || []).forEach(l => {
        l.distance = l.distance ? l.distance * 1.6 : 0;
        if (!l.userData.soft) { l.decay = SOFT_DECAY; l.intensity = 1.7 * Math.pow(l.intensity, 0.55); }   // güçlü lamba kısılır, zayıf lamba kaybolmaz
      });
      if (scene.fog) { const c = scene.fog.color, hsl = {}; c.getHSL(hsl); if (hsl.l < 0.09) c.lerp(new THREE.Color('#26242e'), 0.55); }
    }
  }

  // Gece parlayan yüzeyler (ampul, vitrin, pencere) kendi renginde yansın, beyaza dönmesin. Malzemeler sahneler arasında ortak: asıl değer saklanır.
  const GLOW_MAX = 0.65;
  function tameGlow(dark) {
    world.g.traverse(o => (Array.isArray(o.material) ? o.material : [o.material]).forEach(mt => {
      if (!mt || !mt.emissive) return;
      if (mt.userData.glow == null) mt.userData.glow = mt.emissiveIntensity;
      mt.emissiveIntensity = dark ? Math.min(mt.userData.glow, GLOW_MAX) : mt.userData.glow;
    }));
  }

  function place(sp) { P.x = sp.x; P.z = sp.z; P.yaw = sp.yaw || 0; P.pitch = sp.pitch || 0; }

  /* ---------------- oyunla eşitleme (her render'dan sonra) ---------------- */
  function sync() {
    const st = KI.st();
    if (window.KAYIP_DEBUG) console.log('[3d] sync', st.view, st.loc, st.S && st.S.cs && st.S.cs.place, mode);
    const m = st.cine ? mode : wantedMode(st);
    const ui = m ? uiMode(st) : null;
    document.body.classList.toggle('w3d', !!m);
    document.body.classList.toggle('w3dtalk', ui === 'talk');
    document.body.classList.toggle('w3dpanel', ui === 'panel');
    uiNow = ui;
    talkTarget = null; // sadece sorgu sırasında, o sahnedeki kişiye bakılır
    if (!m) { mode = null; talkTarget = null; releaseLock(); lifeSync(null); return; }
    resize();
    const key = m + '|' + (m === 'home' ? '' : st.S.cs.id) + '|' + st.ch + '|' + skyBucket(st.hour);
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
    } else {
      if (entering) {
        const from = lastPlace; 
        if (m === 'town' && from && world.spawnAt[from]) place(world.spawnAt[from]);
        else place(world.spawn);
        lying = 0;
      }
      // sokağın parçası olan yer (bahçe): kapıdan yürüyerek girilir; başka yoldan gelindiyse içine, çıkıldıysa kapının önüne konur
      const yard = world.yards && world.yards[c.place];
      if (yard && (entering || !(yard.inside(P) || Math.hypot(P.x - yard.gate.x, P.z - yard.gate.z) < 3.5))) { place(yard.spawn); yard.been = true; }
      else if (!yard && world.yards) for (const [id, y] of Object.entries(world.yards)) if (id === lastPlace && !y.near && y.inside(P)) place(world.spawnAt[id]);
      if (c.place) lastPlace = c.place;
      else if (m === 'town' && !entering) lastPlace = null;
      refreshItems(st); updateMarkers(st);
      if (world.update) world.update(st);
      // konuşulan kişiye dön
      talkTarget = ui === 'talk' && world.npcs ? world.npcs[c.talk] : null;
    }
    lastDay = c.day;
    updateClueHud(st);
    // ekrandaki mesajı 3D kutuya taşı
    const say = ui ? null : [...document.querySelectorAll('#app .wrap .say')].pop();
    const html = say ? say.innerHTML : '';
    if (html && html !== lastMsg) showMsg(say);
    if (!html) hideMsg();
    if (!ui) lastMsg = html;   // sorgudan çıkınca önceki ipucunun yazısı yeniden açılıp sıradaki tıklamayı yemesin
    releaseLock();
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
      box.appendChild(d);   // seçilecek düğme var: fare serbest (needsCursor)
    } else if (!isMobile()) { const h = document.createElement('div'); h.className = 'hint'; h.textContent = 'E ya da tıkla: kapat'; box.appendChild(h); }
    box.querySelector('.x').onclick = hideMsg;
    box.style.display = 'block';
    msgAt = { x: P.x, z: P.z };
  }
  function hideMsg() { $('#w3dMsg').style.display = 'none'; msgAt = null; }
  function msgOpen() { return $('#w3dMsg').style.display === 'block'; }

  /* ---------------- etkileşim noktaları ---------------- */
  // bir mekandaki ipuçları: ipucu ya da bayrak veren inceleme noktaları; ortağın bulduğu da sayılır
  function placeClues(st, id) {
    const c = st.S.cs, pl = KI.PLACES[id]; if (!pl) return { n: 0, f: 0 };
    let n = 0, f = 0;
    (pl.hs || []).forEach(h => { if (!h.c && !h.flag) return; n++; if (c.seen[h.id] || (h.c && c.clues.includes(h.c)) || (h.flag && c.flags[h.flag])) f++;
      (h.more || []).forEach(x => { n++; if (c.clues.includes(x)) f++; });   // tek incelemede birden çok ipucu veren yer
    });
    return { n, f };
  }
  function updateClueHud(st) {
    const el = $('#w3dClues'), c = st.S && st.S.cs;
    const pl = c && c.place && mode !== 'home' && KI.PLACES[c.place];
    const k = pl && !pl.lab ? placeClues(st, c.place) : null;
    const on = !!(k && k.n);
    el.style.display = on ? 'block' : 'none'; document.body.classList.toggle('w3dclues', on);
    if (on) { el.innerHTML = 'İpuçları<b>' + k.f + ' / ' + k.n + '</b>'; el.classList.toggle('all', k.f >= k.n); }
  }
  // sokakta gidilebilecek yerlerin kapısının yanında, duvardan sokağa uzanan ahşap tabela (iki yüzü de okunur)
  const markTex = new Map();
  function markTexture(txt, sub, kind) {
    const key = txt + '|' + sub + '|' + kind; if (markTex.has(key)) return markTex.get(key);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 220; const g = cv.getContext('2d');
    // ahşap zemin
    g.fillStyle = '#3a2414'; g.fillRect(0, 0, 512, 220);
    for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(${i % 2 ? '20,10,4' : '90,60,30'},.35)`; g.lineWidth = 1 + (i % 3); g.beginPath(); const y = 8 + i * 8.2 + Math.sin(i) * 3; g.moveTo(0, y); g.bezierCurveTo(170, y + 4, 340, y - 4, 512, y + 2); g.stroke(); }
    const col = kind.startsWith('lock') ? '#9a8c7c' : '#e8c27a';
    g.strokeStyle = col; g.lineWidth = 5; g.strokeRect(14, 14, 484, 192);
    g.fillStyle = col; g.textAlign = 'center';
    let fs = 46; g.font = 'bold ' + fs + 'px Georgia, "Times New Roman", serif';
    while (g.measureText(txt).width > 460 && fs > 30) { fs -= 2; g.font = 'bold ' + fs + 'px Georgia, "Times New Roman", serif'; }   // önce yazıyı küçült, sığmazsa kısalt
    let t = txt; while (g.measureText(t).width > 460 && t.length > 4) t = t.slice(0, -2) + '…';
    g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowOffsetY = 2;
    const crime = kind.endsWith('!'); if (crime) kind = kind.slice(0, -1);
    g.fillText(t, 256, crime ? 74 : sub ? 96 : 125);
    if (crime) { g.font = 'bold 30px Georgia, "Times New Roman", serif'; g.fillStyle = '#e8564f'; g.fillText('CİNAYET MAHALLİ', 256, 122); }
    if (sub) { g.font = '28px Georgia, "Times New Roman", serif'; g.fillStyle = kind === 'done' ? '#a8e8a0' : '#e8dcc4'; g.fillText(sub, 256, crime ? 172 : 160); }
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; markTex.set(key, tx); return tx;
  }
  const signWood = new THREE.MeshStandardMaterial({ color: '#2a1a0e', roughness: 0.9 });
  const signIron = new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.5, metalness: 0.6 });
  // duvara, kapının yanına (yer yoksa üstüne) düz çakılmış levha. Pencereye, başka tabelaya binmeyen düz bir duvar parçası aranır.
  const signRay = new THREE.Raycaster(); let placedSigns = [];
  let lastWallObj = null; const tmpS = new THREE.Vector3();
  function wallDepth(x, y, z, nx, nz) {
    signRay.set(new THREE.Vector3(x + nx * 1.6, y, z + nz * 1.6), new THREE.Vector3(-nx, 0, -nz)); signRay.far = 4.4;
    const h = signRay.intersectObjects(world.g.children, true).find(q => !q.object.isLine && !q.object.isPoints && shown(q.object) && !ghost(q.object) && !q.object.userData.item);
    lastWallObj = h ? h.object : null;
    return h ? h.distance : null;
  }
  // kemerden / kapının üst kirişinden zincirle sarkan tabela (sahne it.sign ile yerini verir)
  // item.sign: tabelanın yeri sahnede elle verilir. hang: üstten zincirle sarkar; post: kendi direği; mount: var olan direğe/kapıya çakılı
  function makeHangSign(it) {
    const o = it.sign, g = new THREE.Group(); g.position.set(o.x, o.y, o.z); g.rotation.y = o.ry || 0;
    const W = o.w || 1.6, H = o.h || 0.62, top = (o.hang || o.y + 0.8) - o.y;
    const faceM = new THREE.MeshStandardMaterial({ roughness: 0.85 }), faceM2 = new THREE.MeshStandardMaterial({ roughness: 0.85 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.05), [signWood, signWood, signWood, signWood, faceM, faceM2]); board.castShadow = true; g.add(board);
    if (o.post || o.mount) {
      if (o.post) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, o.y + H / 2 + 0.15, 8), signWood); post.position.set(0, (H / 2 + 0.15 - o.y) / 2, -0.06); post.castShadow = true; g.add(post);
        world.cols.push({ x0: o.x - 0.1, x1: o.x + 0.1, z0: o.z - 0.1, z1: o.z + 0.1 });
      }
      [-1, 1].forEach(k => { const band = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.14), signIron); band.position.set(0, k * H * 0.3, -0.05); g.add(band); });
      board.position.z = 0.01;
      g.traverse(q => { if (o.click) q.userData.item = it; else q.raycast = () => {}; });   // click: tabelaya tıklamak da mekana götürür
      if (it.kind === 'acc') {   // rapor noktası her vakada aynı: levhanın altında pirinç düğmeli zil kutusu
        const bell = new THREE.Group(); bell.position.set(0, -H / 2 - 0.3, 0.0); g.add(bell);
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.07), new THREE.MeshStandardMaterial({ color: '#8a6a3a', roughness: 0.6 })); bell.add(plate);
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), new THREE.MeshStandardMaterial({ color: '#d8b060', metalness: 0.85, roughness: 0.25, emissive: '#3a2a08' })); knob.position.set(0, 0.02, 0.06); bell.add(knob);
        bell.traverse(q => { q.userData.item = it; q.castShadow = true; });
      }
      world.g.add(g);
      return { g, faceM, faceM2 };
    }
    [-W / 2 + 0.12, W / 2 - 0.12].forEach(x => {
      const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, top - H / 2, 5), signIron); ch.position.set(x, H / 2 + (top - H / 2) / 2, 0); g.add(ch);
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 4, 8), signIron); hook.position.set(x, top - 0.02, 0); g.add(hook);
    });
    g.traverse(q => { q.raycast = () => {}; });
    world.g.add(g);
    let t = Math.random() * 6; world.anim.push(dt => { t += dt; g.rotation.z = Math.sin(t * 1.3) * 0.025; });   // rüzgârda hafifçe sallanır
    return { g, faceM, faceM2 };
  }
  function makeSign(it) {
    if (it.sign) return makeHangSign(it);
    world.g.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(it.mesh), ctr = box.getCenter(new THREE.Vector3());
    if (!placedSigns.length || placedSigns[0].w !== world) {   // yeri elle verilmiş levhalar (rapor levhasında altındaki zille) baştan dolu sayılır
      placedSigns = [{ x: 1e6, y: 0, z: 1e6, w: world }];
      world.items.filter(i => i.sign).forEach(i => { const o = i.sign, H = o.h || 0.62, bell = i.kind === 'acc' ? 0.5 : 0; placedSigns.push({ x: o.x, y: o.y - bell / 2, z: o.z, w: world, W: o.w || 1.6, H: H + bell }); });
    }
    world.g.updateMatrixWorld(true);   // sahne henüz hiç çizilmediyse ışınlar duvarları bulamaz
    // kapının hangi yanı sokak: yürünebilen ve geriye bakınca duvar gören taraf
    let nx = 0, nz = 0, best = -1;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let free = 0; for (const r of [0.6, 1.0, 1.6, 2.2]) if (!blocked(ctr.x + dx * r, ctr.z + dz * r)) free++;
      const wd = wallDepth(ctr.x, 1.6, ctr.z, dx, dz); if (wd != null && wd > 0.9 && wd < 2.9) free += 3;   // hemen arkada duvar var: bu yön sokak
      if (free > best) { best = free; nx = dx; nz = dz; }
    }
    const sx = -nz, sz = nx;
    const half = Math.min(0.75, Math.max(0.45, Math.abs(sx) * (box.max.x - box.min.x) / 2 + Math.abs(sz) * (box.max.z - box.min.z) / 2));
    const top = Math.max(box.max.y, 2.0);
    const W = 1.1, H = 0.48;
    const cands = [[half + 0.75, 1.75], [-(half + 0.75), 1.75], [0, top + 0.38], [half + 1.25, 1.75], [-(half + 1.25), 1.75], [half + 0.75, 2.35], [-(half + 0.75), 2.35], [0, top + 0.95],
      [half + 1.7, 1.75], [-(half + 1.7), 1.75], [half + 0.75, 1.2], [-(half + 0.75), 1.2], [half + 1.25, 2.35], [-(half + 1.25), 2.35], [0.9, top + 0.4], [-0.9, top + 0.4], [half + 2.2, 1.75], [-(half + 2.2), 1.75]];
    let pick = null;
    for (const [a, y] of cands) {
      const cx = ctr.x + sx * a, cz = ctr.z + sz * a;
      if (placedSigns.some(q => Math.hypot(q.x - cx, q.z - cz) < (W + (q.W || W)) / 2 + 0.15 && Math.abs(q.y - y) < (H + (q.H || H)) / 2 + 0.1)) continue;
      const grid = []; for (const u of [-0.55, -0.27, 0, 0.27, 0.55]) for (const v of [-0.28, 0, 0.28]) grid.push([u, v]);
      const objs = [];
      const ds = grid.map(([u, v]) => { const d = wallDepth(cx + sx * u, y + v, cz + sz * u, nx, nz); objs.push(lastWallObj); return d; });
      if (ds.some(d => d == null)) continue;
      // levhanın arkası büyük bir duvar parçası olmalı: cam, pencere kasası, kapı, tokmak, lamba gibi küçük parçalar olmaz
      if (objs.some(o2 => { const gm = o2.geometry; if (!gm) return true; if (!gm.boundingSphere) gm.computeBoundingSphere(); const sc = o2.getWorldScale(tmpS); return gm.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) < 1.3; })) continue;
      const mn = Math.min(...ds), mx = Math.max(...ds);
      if (mx - mn > 0.02) continue;    // pencere, kapı kasası ya da çıkıntı var
      pick = { x: cx, y, z: cz, d: mn }; break;
    }
    if (!pick) return wallDepth(ctr.x + sx * (half + 0.75), 1.75, ctr.z + sz * (half + 0.75), nx, nz) == null ? makePostSign(it, ctr, nx, nz) : makePostSign(it, ctr, nx, nz, sx, sz, half);   // temiz duvar yoksa (ya da açık yerse) kapının önünde direkli tabela
    placedSigns.push({ x: pick.x, y: pick.y, z: pick.z, w: world });
    const g = new THREE.Group();
    const off = 1.6 - pick.d + 0.025;   // duvar yüzeyinin hemen önü
    g.position.set(pick.x + nx * off, pick.y, pick.z + nz * off); g.rotation.y = Math.atan2(nx, nz);
    const faceM = new THREE.MeshStandardMaterial({ roughness: 0.85 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.04), [signWood, signWood, signWood, signWood, faceM, signWood]);
    g.add(board);
    // köşelerde çivi
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => { const n = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), signIron); n.position.set(u * (W / 2 - 0.05), v * (H / 2 - 0.05), 0.022); g.add(n); });
    g.traverse(o => { o.raycast = () => {}; });
    world.g.add(g);
    return { g, faceM, faceM2: faceM };
  }
  // açık alanda: yerin önüne dikilmiş direkli tabela, yüzü yaklaşan oyuncuya (sokağın girişine) dönük
  function makePostSign(it, ctr, nx, nz, sx, sz, half) {
    let px, pz, face;
    if (sx != null) {
      // duvarlı kapı ama temiz duvar yok: kapının yanında, kaldırımda, yüzü sokağa dönük
      const cand = [[half + 0.7, 0.9], [-(half + 0.7), 0.9], [half + 0.7, 1.4], [-(half + 0.7), 1.4], [0, 2.0]];
      const c = cand.find(([a, f]) => !blocked(ctr.x + sx * a + nx * f, ctr.z + sz * a + nz * f) && !placedSigns.some(q => Math.hypot(q.x - (ctr.x + sx * a + nx * f), q.z - (ctr.z + sz * a + nz * f)) < 1.3)) || cand[0];
      px = ctr.x + sx * c[0] + nx * c[1]; pz = ctr.z + sz * c[0] + nz * c[1]; face = Math.atan2(nx, nz);
      placedSigns.push({ x: px, y: 1.75, z: pz, w: world });
    } else {
      px = ctr.x + nx * 1.4; pz = ctr.z + nz * 1.4;
      if (blocked(px, pz)) { px = ctr.x + nx * 2.0; pz = ctr.z + nz * 2.0; }
      const sp = world.spawn || { x: px + nx, z: pz + nz };
      face = Math.atan2(sp.x - px, sp.z - pz);
    }
    const g = new THREE.Group(); g.position.set(px, 0, pz); g.rotation.y = face;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.9, 8), signWood); post.position.y = 0.95; post.castShadow = true; g.add(post);
    const faceM = new THREE.MeshStandardMaterial({ roughness: 0.85 }), faceM2 = new THREE.MeshStandardMaterial({ roughness: 0.85 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.48, 0.05), [signWood, signWood, signWood, signWood, faceM, faceM2]);
    board.position.set(0, 1.75, 0.04); board.castShadow = true; g.add(board);
    world.cols.push({ x0: px - 0.08, x1: px + 0.08, z0: pz - 0.08, z1: pz + 0.08 });
    g.traverse(o => { o.raycast = () => {}; });
    world.g.add(g);
    return { g, faceM, faceM2 };
  }
  function updateMarkers(st) {
    if (!world || mode !== 'town') return;
    world.items.forEach(it => {
      if (it.kind !== 'place' && it.kind !== 'acc') return;
      const P2 = KI.PLACES[it.id];
      if (it.kind === 'place' && !P2) return;
      if (!it.marker) it.marker = makeSign(it);
      let kind = 'open', sub = '', name = (it.sign && it.sign.title) || (P2 && P2.t) || it.label;
      if (it.kind === 'acc') { name = (KI.CD && KI.CD.chief) || 'Komiser'; sub = 'rapor ve suçlama'; }
      else if (it.enabled === false && st.S.cs.place !== it.id) { it.marker.g.visible = false; return; }
      else if (it.locked && world.yards && world.yards[it.id]) sub = '';   // girilir ama aranacak şey henüz bilinmiyor
      else if (it.locked) { kind = 'lock'; sub = 'kapalı'; }
      else {
        const k = placeClues(st, it.id), talks = (P2.talk || []).length;
        const parts = []; if (k.n) parts.push('ipucu ' + k.f + '/' + k.n); if (talks) parts.push(talks + ' kişi');
        if (P2.lab || it.id === 'lab') parts.push('laboratuvar');
        sub = parts.join(' · '); if (k.n && k.f >= k.n) kind = 'done';
      }
      const tx = markTexture(name, sub, kind + (P2 && P2.crime ? '!' : ''));
      it.marker.g.visible = true;
      for (const m of [it.marker.faceM, it.marker.faceM2]) if (m.map !== tx) { m.map = tx; m.needsUpdate = true; }
    });
  }
  function refreshItems(st) {
    const c = st.S.cs, has = x => c.clues.includes(x) || !!c.flags[x];
    const pl = c.place && KI.PLACES[c.place];
    world.items.forEach(it => {
      if (it.kind === 'hs') {
        const h = pl && (pl.hs || []).find(x => x.id === it.id);
        it.enabled = (!!h && (!h.need || has(h.need))) || (!!it.at && !c.place);   // it.at: sokağın içindeki yerin eşyası, oraya girmeden de seçilir
        it.revealed = !h || !h.hidden || !!c.seen['rv_' + h.id];
        it.done = !!c.seen[it.id];
      } else if (it.kind === 'place') {
        const P2 = KI.PLACES[it.id];
        it.locked = !!(P2 && P2.need && !has(P2.need));
        it.enabled = !(P2 && P2.secret && it.locked) && c.place !== it.id || !!(world.yards && world.yards[it.id] && !world.yards[it.id].near);   // gizli yer (kuyu gibi), bilinene kadar sıradan görünür
      } else if (it.kind === 'talk') {
        it.enabled = !!(pl && (pl.talk || []).includes(it.id)) || (!!it.at && !c.place);
      }
    });
  }
  const ray = new THREE.Raycaster();
  const center = new THREE.Vector2(0, 0);
  // ince eşyalar (kürek, kâğıt, kapsül) tam ortaya denk gelmese de seçilebilsin. Merkez ışını bütün sahneye,
  // çevredeki ek ışınlar sadece eşyaların kendisine atılır (her karede bütün sahneyi 9 kez taramak oyunu takıyordu).
  const OFFS = [[0.03, 0], [-0.03, 0], [0, 0.045], [0, -0.045], [0.05, 0.05], [-0.05, -0.05], [0.05, -0.05], [-0.05, 0.05]];
  let pickWall = Infinity;
  // sis, ışık huzmesi gibi saydam efektler ve görünmez kutular nişanı kesmez (cam keser)
  const ghost = (o, m = o.material) => !!o.userData.see || (!!m && !Array.isArray(m) && (m.visible === false || (m.transparent && m.depthWrite === false && m !== glassMat && m.opacity < 0.35)));
  const shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  function pick() {
    if (!world) return null;
    center.set(0, 0);
    const it = pick1(); if (it) return it;
    const metas = world.items.filter(i => i.enabled !== false && i.mesh).map(i => i.mesh);
    if (!metas.length) return null;
    const wall = pickWall;
    for (const [ox, oy] of OFFS) {
      center.set(ox, oy); ray.setFromCamera(center, camera); ray.far = 3.2;
      const h = ray.intersectObjects(metas, true).find(x => shown(x.object));
      if (!h || h.distance > wall + 0.15) continue;
      const i2 = h.object.userData.item; if (!i2 || i2.enabled === false) continue;
      const reach = i2.hidden && !i2.revealed ? Math.min(i2.reach, 1.4) : i2.reach;
      const hd = Math.hypot(h.point.x - camera.position.x, h.point.z - camera.position.z);
      if (Math.min(h.distance, hd + 0.3) <= reach) { center.set(0, 0); return i2; }
    }
    center.set(0, 0);
    return null;
  }
  function pick1() {
    ray.setFromCamera(center, camera);
    ray.far = 3.2;
    const hits = ray.intersectObjects(world.g.children, true);
    let wall = Infinity; pickWall = Infinity;
    for (const h of hits) {
      if (h.object.isLine || h.object.isLineSegments || h.object.isPoints) continue;
      if (!shown(h.object)) continue;
      const it = h.object.userData.item;
      if (!it && ghost(h.object)) continue;
      if (!it) { if (wall === Infinity) { wall = h.distance; pickWall = wall; } if (h.distance > wall + 0.15) break; continue; }
      if (it.enabled === false) continue;
      if (h.distance > wall + 0.15) break;
      const reach = it.hidden && !it.revealed ? Math.min(it.reach, 1.4) : it.reach;
      // erişim yataydaki uzaklığa göre: yerdeki küçük şeyler (tuğla, kapsül) eğilip bakınca da seçilebilsin
      const hd = Math.hypot(h.point.x - camera.position.x, h.point.z - camera.position.z);
      return Math.min(h.distance, hd + 0.3) <= reach ? it : null;
    }
    return null;
  }
  function labelOf(it) {
    const yd = it.kind === 'place' && world.yards && world.yards[it.id];
    if (yd && !yd.near) return yd.inside(P) ? 'Sokağa çık' : it.label;
    if (it.kind === 'place' && it.locked) return it.label + ' · henüz bir sebep yok';
    if (it.kind === 'hs') {
      if (it.hidden && !it.revealed) return 'Bir şey dikkatini çekiyor';
      return it.label + (it.done ? ' · incelendi' : '');
    }
    return it.label;
  }

  function toast3d(t) { const d = document.createElement('div'); d.textContent = t; const tw = document.querySelector('#toast'); if (tw) { tw.appendChild(d); setTimeout(() => d.remove(), 3600); } }
  function click(sel) { const b = document.querySelector(sel); if (b && !b.disabled) { b.click(); return true; } return false; }

  function activate(it) {
    if (!it || busy) return;
    const st = KI.st(); if (st.cine) return;
    busy = true; setTimeout(() => { busy = false; }, 250);
    if (it.kind === 'home' || it.kind === 'hs') lastMsg = '';   // aynı şeye ikinci kez bakınca yazısı yine açılsın
    if (it.kind === 'home') {
      const inBed = ['bed', 'win', 'item', 'pet'].includes(it.id);
      if (st.homeRoom !== (inBed ? 'bed' : 'salon') && it.id !== 'front') click(`[data-home="${inBed ? 'toBed' : 'toSalon'}"]`);
      if (it.id === 'front' && st.homeRoom === 'door') { click('#backIn'); return; }
      if (it.id === 'front' && st.homeRoom === 'bed') click('[data-home="toSalon"]');
      click(`[data-home="${it.id}"]`);
      return;
    }
    // sokağın içindeki yerin eşyası ya da kişisi: önce o yere girilmiş sayılır
    if (it.at && st.S.cs.place !== it.at && !click(`[data-place="${it.at}"]`)) { if (it.early) toast3d(it.early); return; }
    if (it.kind === 'hs') {
      const c = st.S.cs;
      if (it.hidden && !c.seen['rv_' + it.id]) { KI.reveal(it.id); KI.render(); }
      click(`[data-hs="${it.id}"]`);
      return;
    }
    if (it.kind === 'place') {
      const yd = world.yards && world.yards[it.id], here = world.yards && world.yards[st.S.cs.place];
      if (yd && !yd.near) {   // bahçe: kapı açık, E de içeri ya da dışarı geçirir
        if (yd.inside(P)) { if (st.S.cs.place === it.id) click('#gBack'); place(world.spawnAt[it.id]); }
        else { if (here && here.near) click('#gBack'); if (!it.locked) click(`[data-place="${it.id}"]`); place(yd.spawn); }
        return;
      }
      if (here && here.near && st.S.cs.place !== it.id) click('#gBack');
      if (it.locked) { toast3d('Buraya gitmek için henüz bir sebebin yok.'); return; }
      if (!click(`[data-place="${it.id}"]`)) toast3d('Şu an buraya gidemezsin.');
      else if (it.talk) click(`[data-talk="${it.talk}"]`);
      return;
    }
    if (it.kind === 'talk') { click(`[data-talk="${it.id}"]`); return; }
    if (it.kind === 'tp') { place(it.to); creak(); hideMsg(); return; }
    if (it.kind === 'goHome') { click('#goHome'); return; }
    if (it.kind === 'acc') {
      if (!click('#goAcc')) toast3d((KI.CD && KI.CD.chief || 'Komiser') + ' seni dinlemeye hazır değil. Daha fazla ipucu gerekiyor.');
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
  /* ---------------- fare kilidi ----------------
     Tek kural: ekranda tıklanacak bir şey varsa imleç serbest, yoksa fare bakışa kilitli. Kilidi buradan başka
     hiçbir yer alıp bırakmaz; her karede kural yeniden uygulanır, geç gelen kilit de böylece hemen bırakılır. */
  let locked = false, byUs = false, asking = false, askT = 0, nextAsk = 0, askUntil = 0, wanted = false, wantedAt = 0;
  const isOn = sel => { const el = $(sel); return !!el && el.classList.contains('on'); };
  const msgHasButtons = () => msgOpen() && !!$('#w3dMsg .acts');
  // oyunun üstünü kaplayan yan pencereler: defter, sohbet, kurucu notu
  const sideOpen = () => isOn('#nb') || isOn('#chatBox') || isOn('#bldBox');
  function needsCursor() {
    return !!uiNow || KI.st().cine || menuOpen() || sideOpen() || msgHasButtons() || $('#w3dBio').style.display === 'block' || !!document.querySelector('.modal');
  }
  const wantLock = () => !!(mode && world) && !isMobile() && !lying && !needsCursor();
  function releaseLock() {
    if (document.pointerLockElement && !wantLock()) { byUs = true; document.exitPointerLock(); }
  }
  function askLock() {
    const el = renderer.domElement, now = performance.now();
    if (!el.requestPointerLock || document.pointerLockElement || (asking && now - askT < 1500)) return;
    asking = true; askT = now; nextAsk = now + 250;
    const done = () => { asking = false; };
    try { const q = el.requestPointerLock(); if (q && q.then) q.then(done, done); } catch (e) { done(); }
  }
  // tarayıcı, Esc'den sonra yaklaşık bir saniye kilidi reddeder: birkaç saniye boyunca yeniden denenir
  function lockTick() {
    const want = wantLock(), now = performance.now();
    if (want && !wanted) { wantedAt = now; askUntil = now + 3000; }
    wanted = want;
    if (!want) releaseLock();
    else if (!locked && now < askUntil && now >= nextAsk) askLock();
    const hint = want && !locked && now - wantedAt > 700 ? 'block' : 'none', el = $('#w3dClick');
    if (el.style.display !== hint) el.style.display = hint;
  }
  function retryLock() { if (!wantLock()) return; askUntil = performance.now() + 3000; nextAsk = 0; lockTick(); }
  document.addEventListener('pointerlockerror', () => { asking = false; });
  document.addEventListener('pointerlockchange', () => {
    const was = locked, ours = byUs;
    locked = document.pointerLockElement === renderer.domElement;
    asking = false; byUs = false; lastMove = 0;
    if (locked) { const a = document.activeElement; if (a && a !== document.body && a.blur) a.blur(); releaseLock(); return; }   // odak düğmede kalırsa Boşluk/Enter ona basar
    if (was && !ours && wantLock()) {   // kilidi oyuncu Esc ile bıraktı
      guardEsc();
      if (msgOpen()) { hideMsg(); askUntil = performance.now() + 3000; } else openMenu();   // yazı açıkken Esc sadece yazıyı kapatır
    }
  });
  initMenu({ onChange() { lockTick(); } });
  renderer.domElement.addEventListener('mousedown', e => {
    if (isMobile()) return;
    if (!locked) {
      // sahneye tıklamak yan pencereyi ve düğmeli yazıyı kapatıp oyuna döndürür; sorgu ve panel açıkken hiçbir şey yapmaz
      if (!uiNow && !menuOpen()) { if (isOn('#nb')) KI.toggleNb(); if (isOn('#chatBox')) $('#chatBtn').click(); if (msgHasButtons()) hideMsg(); }
      retryLock(); return;
    }
    if (e.button === 0) { if (msgOpen()) { hideMsg(); return; } activate(focus); }   // açık yazı tıkla/E ile kapanır, Esc gerekmez
  });
  // kilitliyken imleç yazının üstüne gidemez: uzun yazı tekerlekle kayar
  document.addEventListener('wheel', e => { if (locked && msgOpen()) $('#w3dMsg').scrollTop += e.deltaY; }, { passive: true });
  let lastMove = 0;
  document.addEventListener('mousemove', e => {
    if (!locked || !mode || lying || needsCursor()) return;
    // Windows'ta Chrome ara sıra tek olayda yüzlerce piksellik sahte sıçrama gönderir: bakış savrulmasın
    const mag = Math.hypot(e.movementX, e.movementY), jump = mag > 250 && mag > lastMove * 4 + 100; lastMove = mag;
    if (jump) return;
    const k = 0.0022 * settings.sens;
    P.yaw -= e.movementX * k;
    P.pitch = Math.max(-1.35, Math.min(1.35, P.pitch - e.movementY * k));
  });
  // 3D açıkken oyunun rakam kısayolları gizli listeye tıklamasın
  document.addEventListener('keydown', e => {
    if (!mode || e.target.matches('input,textarea')) return;
    if (/^[0-9]$/.test(e.key) && !uiNow) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    const k = e.key.toLowerCase();
    keys[k] = true; keys[e.code] = true;
    if (!locked && /^(w|a|s|d|e|shift|arrow\w+)$/.test(k)) retryLock();   // yürümeye başlayınca da fare kilitlenir
    if (k === 'e' || (k === 'enter' && !KI.st().cine && !document.querySelector('.modal'))) { if (msgOpen()) hideMsg(); else activate(focus); e.preventDefault(); }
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
  // mobil koşma: bir kez dokun aç, bir daha dokun kapat (basılı tutmak gerekmez)
  let sprintOn = false;
  $('#w3dSprint').addEventListener('click', e => { sprintOn = !sprintOn; e.currentTarget.classList.toggle('on', sprintOn); e.currentTarget.setAttribute('aria-pressed', sprintOn); });
  $('#w3dAct').addEventListener('click', () => activate(focus));
  $('#w3dEnd').addEventListener('click', () => click('#gBack'));

  /* ---------------- ortak oyun: ortağın bedeni ----------------
     Aynı sahnedeki öteki dedektif, kendi kıyafetiyle orada durur ve yürür: kimin nerede olduğu görünsün. */
  function detectiveBody(ch, x, z, ry) {
    const f = KI.CH[ch].face;
    const look = { skin: f.skin, hair: f.hair, cloth: f.cloth, legs: '#1e1a18', female: !!f.female, hat: ch === 'kemal' ? '#2a2420' : null, mous: !!f.mous };
    // model inmezse (bağlantı koptuysa) eski sade beden görünür
    return detective(ch, x, z, ry, g0 => g0.add(person({ add() {} }, 0, 0, 0, look)));
  }
  // aynadaki kendin: oyuncunun yerinde durur, baktığı yere bakar
  function updateSelf(dt) {
    const g = world.mirror && world.mirror.userData.self; if (!g) return;
    const d = Math.hypot(P.x - g.position.x, P.z - g.position.z);
    g.position.set(P.x, lying > 0 ? -9 : 0, P.z); g.rotation.y = P.yaw + Math.PI;
    g.userData.head.rotation.x = Math.max(-0.5, Math.min(0.5, -P.pitch * 0.7));
    g.userData.walk(dt > 0 ? Math.min(5, d / dt) : 0, dt);
  }
  const mateObjs = new Map();
  function updateMates(st, sc, dt) {
    const seen = new Set();
    for (const p of st.peers || []) {
      const pr = p.presence;
      if (!p.sameTab && pr && pr.ch && sc) preloadDetective(pr.ch);
      if (p.sameTab || !pr || !sc || pr.sc !== sc || pr.x == null || !KI.CH[pr.ch] || pr.ch === st.ch) continue;
      seen.add(p.id);
      let o = mateObjs.get(p.id);
      if (o && (o.scene !== scene || o.ch !== pr.ch)) { o.g.parent && o.g.parent.remove(o.g); o = null; }
      if (!o) {
        const g = detectiveBody(pr.ch, pr.x, pr.z, (pr.ry || 0) + Math.PI);
        scene.add(g);
        o = { g, scene, ch: pr.ch }; mateObjs.set(p.id, o);
      }
      const k = Math.min(1, dt * 6), g = o.g;
      const mx = (pr.x - g.position.x) * k, mz = (pr.z - g.position.z) * k;
      g.position.x += mx; g.position.z += mz;
      g.userData.walk(dt > 0 ? Math.hypot(mx, mz) / dt : 0, dt);
      let dy = (pr.ry || 0) + Math.PI - g.rotation.y; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
      g.rotation.y += dy * k;
    }
    for (const [id, o] of mateObjs) if (!seen.has(id)) { o.g.parent && o.g.parent.remove(o.g); mateObjs.delete(id); }
  }

  /* ---------------- ana döngü ---------------- */
  const clock = new THREE.Clock();
  window.KI3 = { P, get mode() { return mode; }, get lying() { return lying; }, get standing() { return !!standTarget; }, activate: () => activate(focus), get focus() { return focus && focus.id; }, get focusLabel() { return focus && focus.label; } };
  if (window.KAYIP_DEBUG) Object.defineProperty(window.KI3, "world", { get: () => world }), Object.assign(window.KI3, { wallDepth, signs: () => world.items.filter(i => i.kind === "place").map(i => { const b = new THREE.Box3().setFromObject(i.mesh), c = b.getCenter(new THREE.Vector3()); return [i.id, +c.x.toFixed(2), +c.y.toFixed(2), +c.z.toFixed(2), [1, -1].map(s => [wallDepth(c.x, 1.75, c.z, s, 0), wallDepth(c.x, 1.75, c.z, 0, s)])]; }), probe, aim(x, z, t) { camera.position.set(x, EYE, z); const dx = t[0] - x, dz = t[2] - z; camera.rotation.set(0, 0, 0); camera.rotation.order = "YXZ"; camera.rotation.y = Math.atan2(-dx, -dz); camera.rotation.x = Math.atan2(t[1] - EYE, Math.hypot(dx, dz)); camera.updateMatrixWorld(true); const r = pick(); ray.setFromCamera(center, camera); ray.far = 3.2; return { r: r && r.id, hits: ray.intersectObjects(world.g.children, true).slice(0, 5).map(h => [h.object.userData.item ? h.object.userData.item.id + JSON.stringify([h.object.userData.item.enabled, h.object.userData.item.reach, h.object.userData.item.hidden, h.object.userData.item.revealed, shown(h.object)]) : h.object.type, +h.distance.toFixed(2)]) }; } });
  // test aracı: her etkileşim noktasına yürünebilen yerlerden bakılınca seçilebiliyor mu?
  function probe(kinds) {
    if (!world) return null;
    kinds = kinds || ['hs'];
    const S = 0.2, sp = world.spawn || P;
    let x0 = sp.x, x1 = sp.x, z0 = sp.z, z1 = sp.z;
    [sp].concat(Object.values(world.spawnAt || {})).forEach(c => { x0 = Math.min(x0, c.x); x1 = Math.max(x1, c.x); z0 = Math.min(z0, c.z); z1 = Math.max(z1, c.z); });
    world.cols.forEach(c => { x0 = Math.min(x0, c.x0); x1 = Math.max(x1, c.x1); z0 = Math.min(z0, c.z0); z1 = Math.max(z1, c.z1); });
    x0 -= 2; z0 -= 2; x1 += 2; z1 += 2;
    const W = Math.ceil((x1 - x0) / S), H = Math.ceil((z1 - z0) / S), seen = new Uint8Array(W * H);
    const cell = (x, z) => [Math.round((x - x0) / S), Math.round((z - z0) / S)];
    const seeds = [sp].concat(Object.values(world.spawnAt || {}), Object.values(world.yards || {}).map(y => y.spawn), world.items.filter(i => i.kind === 'tp' && i.to).map(i => i.to)), q = [];
    seeds.forEach(s => { for (const [ox, oz] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) { const [i, j] = cell(s.x + ox, s.z + oz); if (i >= 0 && j >= 0 && i < W && j < H && !seen[j * W + i] && !blocked(x0 + i * S, z0 + j * S)) { seen[j * W + i] = 1; q.push([i, j]); } } });
    while (q.length) {
      const [i, j] = q.pop();
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= W || b >= H || seen[b * W + a]) continue;
        if (blocked(x0 + a * S, z0 + b * S)) { seen[b * W + a] = 2; continue; }
        seen[b * W + a] = 1; q.push([a, b]);
      }
    }
    const ok = (x, z) => { const [i, j] = cell(x, z); return i >= 0 && j >= 0 && i < W && j < H && seen[j * W + i] === 1; };
    const box = new THREE.Box3(), tgt = new THREE.Vector3(), out = [];
    const sv = { x: camera.position.x, y: camera.position.y, z: camera.position.z, ry: camera.rotation.y, rx: camera.rotation.x };
    world.items.filter(it => kinds.includes(it.kind) && it.enabled !== false).forEach(it => {
      it.mesh.updateMatrixWorld(true); box.setFromObject(it.mesh); box.getCenter(tgt);
      const lx = (box.max.x - box.min.x) * 0.3, lz = (box.max.z - box.min.z) * 0.3, ty = box.max.y - 0.02;
      const aims = [tgt.clone(), new THREE.Vector3(tgt.x, ty, tgt.z), new THREE.Vector3(tgt.x + lx, ty, tgt.z), new THREE.Vector3(tgt.x - lx, ty, tgt.z), new THREE.Vector3(tgt.x, ty, tgt.z + lz), new THREE.Vector3(tgt.x, ty, tgt.z - lz)];
      let good = 0, tried = 0, best = null; it._why = null;
      for (const d of [0.5, 0.8, 1.1, 1.4, 1.8]) for (let k = 0; k < 16; k++) {
        const a = k / 16 * Math.PI * 2, x = tgt.x + Math.cos(a) * d, z = tgt.z + Math.sin(a) * d;
        if (!ok(x, z)) continue;
        tried++;
        let hit = false;
        for (const t of aims) {
          camera.position.set(x, EYE, z);
          const dx = t.x - x, dz = t.z - z, dist = Math.hypot(dx, dz);
          camera.rotation.set(0, 0, 0); camera.rotation.order = 'YXZ';
          camera.rotation.y = Math.atan2(-dx, -dz); camera.rotation.x = Math.max(-1.35, Math.atan2(t.y - EYE, dist));
          camera.updateMatrixWorld(true);
          const r = pick(); if (r === it) { hit = true; break; }
        }
        if (hit) { good++; if (!best) best = { x: +x.toFixed(2), z: +z.toFixed(2) }; }
        else if (!it._why && d >= 0.8) {
          ray.setFromCamera(center, camera); ray.far = 3.2;
          it._why = { from: [+x.toFixed(2), +z.toFixed(2)], hits: ray.intersectObjects(world.g.children, true).slice(0, 4).map(h => [h.object.userData.item ? h.object.userData.item.id : (h.object.type + ':' + (h.object.material && h.object.material.color ? h.object.material.color.getHexString() : '') + (shown(h.object) ? '' : ':gizli')), +h.distance.toFixed(2)]) };
        }
      }
      out.push({ id: it.id, label: it.label, hidden: !!it.hidden, tried, good, best, why: good < 4 ? it._why : undefined, at: [+tgt.x.toFixed(2), +tgt.y.toFixed(2), +tgt.z.toFixed(2)] });
    });
    camera.position.set(sv.x, sv.y, sv.z); camera.rotation.y = sv.ry; camera.rotation.x = sv.rx; camera.updateMatrixWorld(true);
    return out;
  }
  let bob = 0, helpShown = 0, runTime = 0, breathT = 0, npcT = 0;
  const tmpV = new THREE.Vector3();
  const noticed = new Set();
  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const paused = menuOpen();
    if (!mode || !world) { lockTick(); lifeTick({ paused, pos: null }); return; }
    lockTick();
    const st = KI.st();
    const frozen = paused || !!uiNow || st.cine || !!document.querySelector('.modal') || $('#w3dBio').style.display === 'block' || (!isMobile() && sideOpen());

    // yataktan kalkma geçişi
    if (standTarget && $('#w3dBio').style.display !== 'block') {
      if (!standTarget.from) standTarget.from = { x: P.x, z: P.z, yaw: P.yaw, pitch: P.pitch, t: 0 };
      const f = standTarget.from; f.t = Math.min(1, f.t + dt / 1.4);
      const k = f.t * f.t * (3 - 2 * f.t);
      P.x = f.x + (standTarget.x - f.x) * k; P.z = f.z + (standTarget.z - f.z) * k;
      P.yaw = f.yaw + (standTarget.yaw - f.yaw) * k; P.pitch = f.pitch * (1 - k);
      lying = 1 - k;
      if (f.t >= 1) { lying = 0; standTarget = null; }
    }

    let fx = 0, fz = 0;
    if (!frozen && !lying) {
      if (keys.w || keys.arrowup) fz += 1; if (keys.s || keys.arrowdown) fz -= 1;
      if (keys.a || keys.arrowleft) fx -= 1; if (keys.d || keys.arrowright) fx += 1;
      if (joy.id != null) { fx += joy.x; fz -= joy.y; }
    }
    const len = Math.hypot(fx, fz);
    if (len > 0.05) {
      const sp = (keys.shift || keys.ShiftLeft || sprintOn ? 4.0 : 2.3) * Math.min(1, len) * dt / Math.max(1, len);
      const sin = Math.sin(P.yaw), cos = Math.cos(P.yaw);
      move((-sin * fz + cos * fx) * sp, (-cos * fz - sin * fx) * sp);
      const run = keys.shift || keys.ShiftLeft || sprintOn;
      const prev = Math.floor(bob / Math.PI);
      bob += dt * (run ? 12 : 9);
      // ayak sesi yok (Fleryo kaldırılmasını istedi)
      runTime = run ? runTime + dt : Math.max(0, runTime - dt * 0.5);
    } else runTime = Math.max(0, runTime - dt * 0.5);
    breathT -= dt;
    if (runTime > 2.5 && breathT <= 0) { breath(true); breathT = 2.1; }
    const eyeY = lying > 0 ? (world.spawnBed ? world.spawnBed.y + (EYE - world.spawnBed.y) * (1 - lying) : EYE) : EYE + Math.sin(bob) * 0.025;
    // konuşurken kişiye dön
    if (talkTarget && uiNow === 'talk' && talkTarget.userData.head && talkTarget.parent) {
      talkTarget.userData.head.getWorldPosition(tmpV); tmpV.y += 0.2;
      const dx = tmpV.x - P.x, dz = tmpV.z - P.z, dist = Math.hypot(dx, dz);
      const wantYaw = Math.atan2(-dx, -dz), wantPitch = Math.atan2(tmpV.y - eyeY, dist) - 0.12;
      let dy = wantYaw - P.yaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
      const k = Math.min(1, dt * 4); P.yaw += dy * k; P.pitch += (wantPitch - P.pitch) * k;
    }
    // karakterler oyuncuya bakar, konuşan ağzını oynatır
    if (world.npcs) {
      const who = nowSpeaking(); npcT += dt;
      for (const [id, g] of Object.entries(world.npcs)) {
        const h = g.userData.head; if (!h) continue;
        const dx = P.x - g.position.x, dz = P.z - g.position.z, d = Math.hypot(dx, dz);
        let a = d < 5 ? Math.atan2(dx, dz) - g.rotation.y : 0;
        while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2;
        a = Math.max(-1.1, Math.min(1.1, a));
        h.rotation.y += (a - h.rotation.y) * Math.min(1, dt * 3);
        const m = g.userData.mouth;
        if (g.userData.ready) h.rotation.x = who === id ? Math.sin(npcT * 7) * 0.025 + Math.sin(npcT * 2.3) * 0.03 : h.rotation.x * 0.9;   // hazır modelin ağzı oynamaz, başı kıpırdar
        if (m) m.scale.y = who === id ? 1 + Math.abs(Math.sin(npcT * 17)) * 3.5 : 1;
        g.scale.y = 1 + Math.sin(npcT * 1.6 + g.position.x) * 0.006;
      }
    }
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
    // yürüyerek geçilen geçitler (item.walk): bölgeye girince E'ye basmadan gidilir; bölgeden bir kez çıkmadan tekrar tetiklenmez
    if (mode !== 'home' && !frozen && !uiNow) for (const it of world.items) {
      const w = it.walk; if (!w || it.enabled === false) continue;
      const inside = P.x > w.x0 && P.x < w.x1 && P.z > w.z0 && P.z < w.z1;
      if (!inside) it.walkArm = true;
      else if (it.walkArm) { it.walkArm = false; activate(it); }
    }
    // bahçe: kapıdan yürüyünce girilmiş, sokağa çıkınca ya da uzaklaşınca çıkılmış sayılır
    const yard = mode === 'town' && !frozen && world.yards && st.S.cs.place && world.yards[st.S.cs.place];
    if (yard) {
      if (yard.inside(P)) yard.been = true;
      else if (yard.outside(P) && (yard.been || Math.hypot(P.x - yard.gate.x, P.z - yard.gate.z) > 3.5)) { yard.been = false; click('#gBack'); }
    } else if (mode === 'town' && !frozen && !uiNow && world.yards && !st.S.cs.place) for (const it of world.items) {
      const y = it.kind === 'place' && !it.locked && world.yards[it.id];
      if (y && y.deep && y.inside(P) && y.deep(P)) { y.been = true; click(`[data-place="${it.id}"]`); break; }
    }
    if (mode !== 'home' && !frozen && world.exit && world.exit(P)) { const sp = world.spawn; P.x = sp.x; P.z = sp.z; click('#gBack'); }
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
    const sc = mode !== 'home' && st.S && st.S.cs ? mode + '|' + st.S.cs.id : null;
    lifeTick({ paused, notice, pos: sc ? { sc, x: P.x, z: P.z, yaw: P.yaw } : null });
    updateMates(st, sc, dt); updateSelf(dt);
    if (!helpShown && locked) { helpShown = performance.now(); }
    if (helpShown && performance.now() - helpShown > 12000) $('#w3dHelp').style.opacity = '0';

    if (fxOn()) {
      if (!composer) { setupFx(); resize(); }
      renderPass.scene = scene;
      film.uniforms.time.value = (performance.now() % 10000) / 1000;
      // gece daha karanlık köşeler
      film.uniforms.vig.value = world.dark ? 0.85 : 0.75;
      bloom.strength = world.dark && mode !== 'home' ? 0.2 : 0.45;   // gece ışık haleleri göz almasın
      composer.render(dt);
    } else renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  // ilk yüklemede oyun zaten çizilmiş olabilir
  sync();
})();
