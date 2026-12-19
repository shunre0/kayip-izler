// web/ klasöründen dist/ üretir: oyuna sunucusuz çok oyunculu katmanı ekler.
// Oyun dosyası (web/index.html) claude.ai artifact'inden olduğu gibi kopyalanabilir.
import { cpSync, readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('web', 'dist', { recursive: true });

let html = readFileSync('web/index.html', 'utf8');
const tag = '<script src="peerjs.min.js"></script>\n<script src="net.js"></script>\n';
if (!html.includes('src="net.js"')) {
  const i = html.indexOf('</head>');
  if (i < 0) throw new Error('index.html içinde </head> yok');
  html = html.slice(0, i) + tag + html.slice(i);
}
// claude.ai'ye özgü yazıları uygulamaya uyarla
html = html
  .replace('Bulut kaydı açık. Oda kodunu paylaşarak birlikte oynayabilirsiniz.',
    'Oyun bu cihazda kaydedilir. Oda kodunu paylaşarak birlikte oynayabilirsiniz; odaya katılmak için save sahibinin oyunda açık olması gerekir.')
  .replace('Bulut kaydına bağlanılıyor… Bağlanamazsa oyun bu cihazda kaydedilir.', 'Hazırlanıyor…')
  .replace('Bulut kaydı başarısız, bu cihazda saklandı.', 'Ortağına ulaşılamadı, bu cihazda saklandı.');
writeFileSync('dist/index.html', html);
console.log('dist/ hazır');
