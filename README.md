# Kayıp İzler

Gerçek, çözülmüş cinayet vakalarından uyarlanmış dedektiflik oyunu. Tek başına ya da oda koduyla bir ortakla aynı anda oynanır.

- **Tarayıcıda oyna:** https://shunre0.github.io/kayip-izler/
- **İndir (Windows / Android):** https://shunre0.github.io/kayip-izler/indir.html

## Nasıl çalışıyor

- `web/index.html` oyunun kendisi. claude.ai'deki "Kayıp İzler" artifact'inin kodu olduğu gibi buraya kopyalanabilir.
- `web/net.js` oda kodu ile ortak oynamayı sağlar. Kendi sunucumuz yok: cihazlar PeerJS (WebRTC) ile birbirine doğrudan bağlanır. Save'i ilk açan cihaz "ev sahibi" olur, ev sahibi çıkarsa odada kalan biri devralır. Kayıtlar her cihazın kendi deposunda durur. Bir odaya katılmak için o odadan en az bir kişinin oyunda açık olması gerekir.
- `web/3d/` 3D katmanı (Three.js): evi ve olay yerini 1. şahıs, yürünebilir sahnelere çevirir. Oyun mantığı index.html içinde kalır; 3D katman oyunun düğmelerine tıklayarak çalışır.
- `web/models/` Aslı, Kemal ve vakalardaki kişilerin 3D modelleri (hepsi Aslı ile Kemal'in modelinden türetildi). [Tripo AI](https://www.tripo3d.ai) ücretsiz planıyla üretildi, ticari kullanıma kapalı. Üçgen ve dokuları azaltılmıştır; iskeleti `web/3d/detective.js` takar, vücut ölçüleri `rig.json` içindedir. Modeli olmayan kişi kodla çizilen sade bedenle görünür.
- `scripts/build-web.mjs` `web/` klasöründen `dist/` üretir (3D katmanını paketler, net.js'i ekler).
- Her push'ta GitHub Actions şunları yapar: web sürümünü GitHub Pages'e koyar, Windows için `KayipIzler.exe` (Electron) ve Android için `KayipIzler.apk` (Capacitor) üretir ve bunları "Releases" sayfasına yükler.

## Yerelde çalıştırma

```
npm install
npm start          # masaüstü penceresinde açar
```
