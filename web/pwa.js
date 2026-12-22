// github.io sitesini telefonun ana ekranına ekleme ve internetsiz oynama. Yalnız web sürümünde çalışır (.exe ve .apk'de kapalı).
(() => {
  if (!/^https?:$/.test(location.protocol) || window.Capacitor || !('serviceWorker' in navigator)) return;
  const kurulu = () => ['fullscreen', 'standalone'].some(m => matchMedia(`(display-mode: ${m})`).matches && !document.fullscreenElement) || navigator.standalone === true;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let istem = null;
  const goster = () => document.body && document.body.classList.toggle('pwaekle', !kurulu());
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); istem = e; goster(); });
  window.addEventListener('appinstalled', () => { istem = null; document.body.classList.remove('pwaekle'); });

  function anlat() {
    const adim = ios
      ? ['Alttaki (iPad\'de üstteki) <b>Paylaş</b> düğmesine dokun.', 'Listeyi kaydırıp <b>Ana Ekrana Ekle</b>\'yi seç.', 'Sağ üstten <b>Ekle</b>\'ye dokun.']
      : ['Bu sayfayı <b>Chrome</b>\'da aç. WhatsApp ya da Instagram içinden açtıysan önce <b>Tarayıcıda aç</b> de.', 'Sağ üstteki <b>⋮</b> menüsüne dokun.', '<b>Ana ekrana ekle</b> (ya da <b>Uygulamayı yükle</b>) seç ve onayla.'];
    const d = document.createElement('div'); d.className = 'modal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Ana ekrana ekle');
    d.innerHTML = `<div class="box"><h3>Ana ekrana ekle</h3><ol>${adim.map(a => `<li>${a}</li>`).join('')}</ol><p class="mut small">Oyun tam ekran açılır, tek başına oynarken internet istemez.</p><button class="pri" type="button">Tamam</button></div>`;
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('button')) d.remove(); });
    document.body.appendChild(d);
  }
  document.addEventListener('click', async e => {
    if (!e.target.closest('[data-pwa]')) return;
    if (!istem) return anlat();
    const p = istem; istem = null; p.prompt();
    if ((await p.userChoice).outcome === 'accepted') document.body.classList.remove('pwaekle');
  });

  // ana ekrandan açılınca karakter sesleri, sonra 3D karakter modelleri arka planda iner; web'de gezen birine onlarca MB indirtilmez
  async function sesler() {
    const v = window.KAYIP_VOICES; if (!v || !navigator.onLine || (navigator.connection && navigator.connection.saveData)) return;
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    const c = await caches.open('ki-ses'), url = k => new URL('voice/' + k + '.mp3', document.baseURI).href;
    const gerek = new Set(Object.keys(v).map(url)), var_ = new Set();
    for (const r of await c.keys()) if (gerek.has(r.url)) var_.add(r.url); else c.delete(r);   // artık kullanılmayan sesler
    const sira = [...gerek].filter(u => !var_.has(u)); let hata = 0;
    const isci = async () => { while (sira.length && hata < 8) { const u = sira.shift(); try { const r = await fetch(u); if (r.status === 200) await c.put(u, r); else hata++; } catch (e) { hata++; } } };
    await Promise.all([isci(), isci(), isci()]);
  }
  window.addEventListener('load', async () => {
    goster();
    const eskiVar = !!navigator.serviceWorker.controller; let yenile = false;
    // yeni sürüm indiyse ana menüdeyken kendiliğinden geçilir, oyun ortasında asla sayfa yenilenmez
    const dene = () => { if (yenile && document.querySelector('.hero')) location.reload(); };
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (eskiVar) { yenile = true; dene(); } });
    setInterval(dene, 3000);
    try { await navigator.serviceWorker.register('service-worker.js', { updateViaCache: 'none' }); await navigator.serviceWorker.ready; if (kurulu()) { await sesler(); if (navigator.onLine && !(navigator.connection && navigator.connection.saveData)) navigator.serviceWorker.controller?.postMessage('modeller'); } } catch (e) { /* çevrimdışı kopya olmadan da oynanır */ }
  });
})();
