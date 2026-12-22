// web/ klasöründen dist/ üretir: oyuna sunucusuz çok oyunculu katmanı ekler.
// Oyun dosyası (web/index.html) claude.ai artifact'inden olduğu gibi kopyalanabilir.
import { cpSync, readFileSync, writeFileSync, rmSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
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
    'Oyun bu cihazda kaydedilir. Oda kodunu paylaşarak birlikte oynayabilirsiniz; odaya katılmak için kayıt sahibinin oyunda açık olması gerekir.')
  .replace('Bulut kaydına bağlanılıyor… Bağlanamazsa oyun bu cihazda kaydedilir.', 'Hazırlanıyor…')
  .replace('Bulut kaydı başarısız, bu cihazda saklandı.', 'Ortağına ulaşılamadı, bu cihazda saklandı.');
writeFileSync('dist/index.html', html);

rmSync('dist/models/rig.json', { force: true });   // 3d.js'in içine paketlendi
// 3D karakter modelleri: file:// ile de açılsın diye .glb yerine base64 taşıyan .js
for (const f of readdirSync('dist/models').filter(f => f.endsWith('.glb'))) {
  const id = f.slice(0, -4);
  writeFileSync(`dist/models/${id}.js`, `(window.KAYIP_MODEL=window.KAYIP_MODEL||{}).${id}="${readFileSync('dist/models/' + f).toString('base64')}";\n`);
  rmSync('dist/models/' + f);
}

// çevrimdışı kopya: sesler hariç bütün dosyalar listelenir, sürüm içerikten türetilir
const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter(d => d.isFile())
  .map(d => `${d.parentPath}/${d.name}`.replace(/\\/g, '/').replace(/^dist\//, ''))
  .filter(f => !f.endsWith('.mp3') && !f.endsWith('.txt') && f !== 'service-worker.js').sort();
// karakter modelleri büyüktür: ayrı listelenir, her biri kendi içeriği değişince yenilenir
const models = files.filter(f => f.startsWith('models/')), rest = files.filter(f => !f.startsWith('models/'));
const mark = f => createHash('sha256').update(readFileSync('dist/' + f)).digest('hex').slice(0, 10);
const list = JSON.stringify(Object.fromEntries(models.map(f => [f, mark(f)])));
const sw = readFileSync('web/service-worker.js', 'utf8'), hash = createHash('sha256').update(sw).update(list);
for (const f of rest) hash.update(f).update(readFileSync('dist/' + f));
writeFileSync('dist/service-worker.js', sw.replace('__SURUM__', hash.digest('hex').slice(0, 12)).replace('/*__DOSYALAR__*/', rest.map(f => JSON.stringify(f)).join(', ')).replace('{/*__MODELLER__*/}', list));
console.log('dist/ hazır');
