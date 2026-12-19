// Oyundaki bütün konuşma satırlarını çıkarır: voice/lines.json
// Her satır: { key, who, text }. Ses dosyaları scripts/tts.py ile üretilir.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { voiceKey, spoken } from '../web/3d/voicekey.js';
import { SELF, DUO } from '../web/3d/lines.js';

const html = readFileSync('web/index.html', 'utf8');
function grab(name, next) {
  const a = html.indexOf(`const ${name}=`), b = html.indexOf(`const ${next}=`, a);
  if (a < 0 || b < 0) throw new Error(name + ' bulunamadı');
  const src = html.slice(a + `const ${name}=`.length, b).trim().replace(/;\s*(\/\*[\s\S]*?\*\/\s*)*$/, '');
  return new Function('return (' + src + ')')();
}
const TALK = grab('TALK', 'ACCUSE');
const out = new Map();
const add = (who, text) => { text = String(text || '').trim(); if (!text) return; const key = voiceKey(who, text); out.set(key, { key, who, text }); };
for (const [w, t] of Object.entries(TALK)) {
  if (t.intro) add(w, spoken(t.intro));
  (t.q || []).forEach(q => { add(w, spoken(q.a)); add('asli', q.q); add('kemal', q.q); });
  Object.values(t.cf || {}).forEach(r => add(w, spoken(r.a)));
}
for (const [ch, kinds] of Object.entries(SELF)) for (const arr of Object.values(kinds)) arr.forEach(l => add(ch, l));
for (const convs of Object.values(DUO)) convs.forEach(c => c.forEach(([w, l]) => add(w === 'a' ? 'asli' : 'kemal', l)));
mkdirSync('voice', { recursive: true });
writeFileSync('voice/lines.json', JSON.stringify([...out.values()], null, 1));
console.log(out.size + ' satır');
