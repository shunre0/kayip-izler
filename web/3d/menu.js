// Esc menüsü: devam, ayarlar (ses, fare), kontroller, dosyalara / ana menüye dönüş.
import { settings, saveSettings, canSpeak, unlock, voiceInfo } from './audio.js';

const KI = window.KI;
let el = null, open = false, page = 'main';
let onChange = () => {};

const css = `
#pause{position:fixed;inset:0;z-index:38;display:none;place-items:center;background:rgba(5,2,3,.78);backdrop-filter:blur(3px);padding:16px}
#pause.on{display:grid}
#pause .box{width:min(520px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#1c0c10;border:1px solid #4a2730;border-radius:16px;padding:22px;display:grid;gap:10px}
#pause h2{margin:0 0 6px;font-family:Cinzel,serif}
#pause .big{font-size:18px;padding:14px 18px;text-align:left}
.gset{display:grid;gap:10px}
.gset label.rng{display:grid;grid-template-columns:1fr 140px 44px;gap:10px;align-items:center}
.gset input[type=range]{width:100%;padding:0;accent-color:#ec4a4f}
.gset label.chk{display:flex;gap:10px;align-items:center}
.gset label.chk input{width:22px;height:22px}
#pause table{width:100%;border-collapse:collapse}
#pause td{padding:7px 4px;border-bottom:1px solid #4a2730;vertical-align:top}
#pause .kbd{font-family:"Special Elite",monospace;background:#0f0608;border:1px solid #4a2730;border-radius:6px;padding:1px 8px}
#pause .note,.gset .note{color:#c4b2a4;font-size:14px}
`;

export function initMenu(o) {
  onChange = o.onChange || onChange;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  el = document.createElement('div'); el.id = 'pause'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Oyun menüsü');
  document.body.appendChild(el);
  // ana menüdeki Ayarlar sayfası (index.html) aynı ayarları gösterir
  window.KI_settings = fillSettings;
  const box = document.querySelector('#gameSet'); if (box) fillSettings(box);
  el.addEventListener('click', e => { if (e.target === el) closeMenu(); });
  // Esc: oyunda her zaman bu menüyü aç/kapat
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (performance.now() < escGuard) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    const s = KI.st();
    if (open) { e.stopImmediatePropagation(); e.preventDefault(); if (page !== 'main') { page = 'main'; draw(); } else closeMenu(); return; }
    if (s.view !== 'game' || s.cine) return;
    if (document.querySelector('.modal')) return;                  // oyunun kendi pencereleri önce kapanır
    if (document.querySelector('#nb.on')) return;                  // defter açıksa önce o kapanır
    e.stopImmediatePropagation(); e.preventDefault();
    openMenu();
  }, true);
  // mobil "Menü" düğmesi de bu menüyü açsın
  const fm = document.querySelector('#fabMenu');
  if (fm) fm.onclick = () => { const s = KI.st(); if (s.view === 'game') openMenu(); else KI.go('cases'); };
}
// fare kilidini bırakan Esc bazı ortamlarda (.exe) tuş olarak da gelir: aynı basış menüyü açıp hemen kapatmasın
let escGuard = 0;
export function guardEsc() { escGuard = performance.now() + 250; }
export const menuOpen = () => open;
export function openMenu() { unlock(); open = true; page = 'main'; draw(); el.classList.add('on'); onChange(true); }
export function closeMenu() { open = false; el.classList.remove('on'); onChange(false); }

function voiceNote() {
  return canSpeak() ? '<p class="note">Her karakterin kendi sesi var.</p>' : '<p class="note">Bu sürümde ses dosyaları yok, konuşmalar altyazı olarak gösteriliyor.</p>';
}

// Ses, bakış ve görüntü ayarları: hem Esc menüsü hem ana menüdeki Ayarlar sayfası bunu kullanır
export function fillSettings(box) {
  const mobile = KI.st().device === 'mobil';
  const rng = (k, l) => `<label class="rng"><span>${l}</span><input type="range" min="0" max="1" step="0.05" value="${settings[k]}" data-k="${k}"><span data-v="${k}">${Math.round(settings[k] * 100)}</span></label>`;
  box.innerHTML = `${rng('music', 'Müzik')}${rng('sfx', 'Ortam ve efekt sesleri')}${rng('voice', 'Konuşmalar')}
    <label class="rng"><span>${mobile ? 'Bakış hassasiyeti' : 'Fare hassasiyeti'}</span><input type="range" min="0.3" max="2.5" step="0.1" value="${settings.sens}" data-k="sens"><span data-v="sens">${settings.sens.toFixed(1)}</span></label>
    <label class="chk"><input type="checkbox" data-c="tts" ${settings.tts ? 'checked' : ''}> Karakter seslerini çal</label>
    ${mobile ? '' : `<label class="chk"><input type="checkbox" data-c="fx" ${settings.fx !== false ? 'checked' : ''}> Görüntü efektleri (ışık parlaması, film greni). Yavaşsa kapat.</label>`}
    ${voiceNote()}`;
  box.querySelectorAll('input[type=range]').forEach(i => i.oninput = () => {
    const k = i.dataset.k; settings[k] = +i.value; box.querySelector(`[data-v="${k}"]`).textContent = k === 'sens' ? settings.sens.toFixed(1) : Math.round(settings[k] * 100); saveSettings();
  });
  box.querySelectorAll('input[type=checkbox]').forEach(i => i.onchange = () => { settings[i.dataset.c] = i.checked; saveSettings(); });
}

function draw() {
  const mobile = KI.st().device === 'mobil';
  if (page === 'main') {
    el.innerHTML = `<div class="box"><h2>Duraklatıldı</h2>
      <button class="pri big" data-a="resume">Devam et</button>
      <button class="big" data-a="settings">Ayarlar</button>
      <button class="big" data-a="controls">Kontroller</button>
      <button class="big" data-a="nb">Defter</button>
      <button class="big" data-a="files">Vaka dosyalarına dön</button>
      <button class="big ghost" data-a="menu">Ana menüye çık</button>
      <p class="note">${mobile && KI.st().S ? `Oda kodu: <b class="code">${KI.st().S.code}</b><br>` : ''}Oyun her adımda kendiliğinden kaydedilir.</p></div>`;
  } else if (page === 'settings') {
    el.innerHTML = `<div class="box"><h2>Ayarlar</h2>
      <div class="gset"></div>
      <button data-a="back">← Geri</button></div>`;
    fillSettings(el.querySelector('.gset'));
  } else if (page === 'controls') {
    el.innerHTML = `<div class="box"><h2>Kontroller</h2>
      <h3 style="margin:6px 0 0">Bilgisayar</h3><table>
      <tr><td><span class="kbd">Tıkla</span></td><td>Fareyle bakmayı başlat</td></tr>
      <tr><td><span class="kbd">W A S D</span> / oklar</td><td>Yürü</td></tr>
      <tr><td><span class="kbd">Shift</span></td><td>Koş</td></tr>
      <tr><td><span class="kbd">Fare</span></td><td>Etrafa bak</td></tr>
      <tr><td><span class="kbd">E</span> / sol tık</td><td>İncele, kapı aç, konuş</td></tr>
      <tr><td><span class="kbd">N</span></td><td>Defter</td></tr>
      <tr><td><span class="kbd">Esc</span></td><td>Bu menü</td></tr></table>
      <h3 style="margin:10px 0 0">Telefon / tablet</h3><table>
      <tr><td>Sol alttaki daire</td><td>Yürü (ne kadar iteresen o kadar hızlı)</td></tr>
      <tr><td>Ekranın geri kalanı</td><td>Parmağını sürükleyerek bak</td></tr>
      <tr><td>İncele düğmesi</td><td>Baktığın şeyi incele</td></tr>
      <tr><td>Menü düğmesi</td><td>Bu menü</td></tr></table>
      <button data-a="back">← Geri</button></div>`;
  }
  el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a));
  const first = el.querySelector('button'); first && first.focus();
}
function act(a) {
  if (a === 'resume') return closeMenu();
  if (a === 'back') { page = 'main'; return draw(); }
  if (a === 'settings' || a === 'controls') { page = a; return draw(); }
  if (a === 'nb') { closeMenu(); return KI.toggleNb(); }
  if (a === 'files') { closeMenu(); return KI.go('cases'); }
  if (a === 'menu') { closeMenu(); KI.leaveSave(); return KI.go('menu'); }
}
