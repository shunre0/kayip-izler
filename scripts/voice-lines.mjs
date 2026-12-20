// Oyundaki bütün konuşma satırlarını çıkarır: voice/lines.json
// Her satır: { key, who, text }. Ses dosyaları scripts/tts.py ile üretilir.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { voiceKey, spoken } from '../web/3d/voicekey.js';
import { SELF, SELF_CASE, DUO } from '../web/3d/lines.js';

// vaka dosyaları (web/cases/*.js) tarayıcı betiği: window.CASEDATA'yı doldurur
const window = {};
for (const f of readdirSync('web/cases').filter(f => f.endsWith('.js')).sort()) {
  new Function('window', 'CASEDATA', readFileSync('web/cases/' + f, 'utf8'))(window, (window.CASEDATA = window.CASEDATA || {}));
}
const out = new Map();
const add = (who, text) => { text = String(text || '').trim(); if (!text) return; const key = voiceKey(who, text); out.set(key, { key, who, text }); };
for (const cd of Object.values(window.CASEDATA)) for (const [w, t] of Object.entries(cd.TALK)) {
  if (t.intro) add(w, spoken(t.intro));
  (t.q || []).forEach(q => { add(w, spoken(q.a)); add('asli', q.q); add('kemal', q.q); });
  Object.values(t.cf || {}).forEach(r => add(w, spoken(r.a)));
}
for (const [ch, kinds] of Object.entries(SELF)) for (const arr of Object.values(kinds)) arr.forEach(l => add(ch, l));
const walk = v => Array.isArray(v) ? (Array.isArray(v[0]) && typeof v[0][0] === 'string' && typeof v[0][1] === 'string' ? v.forEach(([w, l]) => add(w === 'a' ? 'asli' : 'kemal', l)) : v.forEach(walk)) : Object.values(v).forEach(walk);
walk(DUO);
for (const per of Object.values(SELF_CASE)) for (const [ch, kinds] of Object.entries(per)) for (const arr of Object.values(kinds)) arr.forEach(l => add(ch, l));
mkdirSync('voice', { recursive: true });
writeFileSync('voice/lines.json', JSON.stringify([...out.values()], null, 1));
console.log(out.size + ' satır');
