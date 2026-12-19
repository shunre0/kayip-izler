// web/ klasöründen dist/ üretir: oyuna sunucusuz çok oyunculu katmanı ekler.
// Oyun dosyası (web/index.html) claude.ai artifact'inden olduğu gibi kopyalanabilir.
import { cpSync, readFileSync, writeFileSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { buildSync } from 'esbuild';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('web', 'dist', { recursive: true, filter: src => !src.replace(/\\/g, '/').includes('web/3d') });
// 3D katmanı: Three.js ile tek dosyaya paketlenir (file:// ve uygulamalarda da çalışsın diye modül değil)
buildSync({ entryPoints: ['web/3d/main.js'], bundle: true, format: 'iife', minify: true, target: 'es2020', outfile: 'dist/3d.js', legalComments: 'none' });

let html = readFileSync('web/index.html', 'utf8');
const tag = '<script src="peerjs.min.js"></script>\n<script src="net.js"></script>\n' + (existsSync('web/voice/manifest.js') ? '<script src="voice/manifest.js"></script>\n' : '');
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
