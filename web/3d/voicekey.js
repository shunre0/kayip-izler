// Ses dosyası anahtarı: hem derleme betiği hem oyun aynı anahtarı üretir.
export function voiceKey(who, text) {
  const s = who + '|' + String(text).trim();
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
// Cevaplarda sadece tırnak içindeki sözler okunur ("Gözlerini kaçırıyor." gibi anlatım okunmaz)
export function spoken(t) {
  const q = [...String(t).matchAll(/["“]([^"”]+)["”]/g)].map(m => m[1].trim());
  return (q.length ? q.join(' ') : String(t)).trim();
}
