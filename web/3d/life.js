// Oyunu canlandıran katman: müzik ve ortam sesleri, sorgu konuşmalarının seslendirilmesi,
// karakterin kendi kendine konuşması ve aynı yerdeki iki dedektifin sohbeti.
import { settings, unlock, setAmbience, startMusic, stopMusic, say, hush, busy, sting } from './audio.js';
import { SELF, DUO, pick } from './lines.js';

const KI = window.KI;
const $ = s => document.querySelector(s);

/* ---------------- altyazı ---------------- */
const st = document.createElement('style');
st.textContent = `#subs{position:fixed;left:50%;transform:translateX(-50%);bottom:150px;z-index:36;width:min(720px,calc(100% - 24px));display:grid;gap:6px;pointer-events:none;text-align:center}
#subs div{justify-self:center;background:rgba(8,3,5,.82);border-radius:10px;padding:6px 14px;color:#f2e8dc;font:16px/1.45 Inter,system-ui,sans-serif;animation:subIn .25s ease}
#subs b{color:#e8c27a;margin-right:6px}#subs i{color:#d8ccbc}
body.mobil #subs{bottom:auto;top:30%}
@keyframes subIn{from{opacity:0;transform:translateY(6px)}}`;
document.head.appendChild(st);
const subs = document.createElement('div'); subs.id = 'subs'; subs.setAttribute('aria-live', 'polite'); document.body.appendChild(subs);
function subtitle(who, text, inner) {
  const d = document.createElement('div');
  const name = who === 'me' ? '' : nameOf(who);
  d.innerHTML = inner ? `<i>${esc(text)}</i>` : `${name ? `<b>${esc(name)}:</b>` : ''}${esc(text)}`;
  subs.appendChild(d);
  while (subs.children.length > 2) subs.firstChild.remove();
  setTimeout(() => d.remove(), Math.max(3500, text.length * 75));
}
// Cevaplarda tırnak içindeki sözleri oku, anlatım cümlelerini ("Gözlerini kaçırıyor.") okuma
function spoken(t) {
  const q = [...String(t).matchAll(/["“]([^"”]+)["”]/g)].map(m => m[1].trim());
  return q.length ? q.join(' ') : t;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function nameOf(w) {
  if (w === 'asli' || w === 'a') return 'Aslı';
  if (w === 'kemal' || w === 'k') return 'Kemal';
  return (KI.P[w] && KI.P[w].name) || '';
}

/* ---------------- kullanıcı ilk dokunduğunda sesi aç ---------------- */
['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { unlock(); refreshAudio(); }, { passive: true }));

/* ---------------- durum takibi ---------------- */
let last = { clues: null, strikes: null, talkKey: '', day: null, msg: '', tired: false, view: '' };
let lastSelf = 0, nextIdle = performance.now() + 25000, lastLine = null;

function me() { return KI.st().ch; }
function selfTalk(kind, force) {
  if (!settings.selfTalk && !force) return;
  const ch = me(); if (!ch || !SELF[ch]) return;
  const now = performance.now();
  if (!force && now - lastSelf < 4000) return;
  if (busy() && !force) return;
  const line = pick(SELF[ch][kind], lastLine); if (!line) return;
  lastSelf = now; lastLine = line;
  say([[ch, line]], (w, t) => subtitle(w, t, true));
}

let mode3d = null;
export function lifeSync(mode) {
  const s = KI.st();
  mode3d = mode;
  refreshAudio();
  if (s.view !== 'game' || !s.S || !s.S.cs) { last.view = s.view; return; }
  const c = s.S.cs;

  // sorgu: soruyu ve cevabı seslendir
  if (c.talk && !s.cine) {
    const cur = c.seen['_t_' + c.talk];
    const key = c.talk + '|' + (cur ? JSON.stringify(cur) : 'intro');
    if (key !== last.talkKey) {
      last.talkKey = key;
      hush();
      const lines = [];
      if (cur && cur.you && !/^\(/.test(cur.you)) lines.push([me() || 'asli', cur.you]);
      const a = cur ? cur.a : (KI.TALK[c.talk] && KI.TALK[c.talk].intro);
      if (a) lines.push([c.talk, spoken(a)]);
      say(lines, () => {});
    }
  } else if (last.talkKey) { last.talkKey = ''; hush(); }

  // yeni ipucu, yanlış suçlama, yorgunluk, kilit, karanlık
  if (last.clues != null && c.clues.length > last.clues) { sting(); setTimeout(() => selfTalk('clue'), 2200); }
  if (last.strikes != null && c.strikes > last.strikes) setTimeout(() => selfTalk('strike', true), 600);
  if (last.day != null && c.day > last.day) setTimeout(() => selfTalk('wake'), 4000);
  last.clues = c.clues.length; last.strikes = c.strikes; last.day = c.day;

  const say3d = [...document.querySelectorAll('#app .wrap .say')].pop();
  const msg = say3d ? say3d.textContent : '';
  if (msg !== last.msg) {
    if (/kilitli/i.test(msg)) setTimeout(() => selfTalk('locked'), 900);
    else if (/ışığı yetmiyor|gün ışığında tekrar/i.test(msg)) setTimeout(() => selfTalk('dark'), 900);
    last.msg = msg;
  }
  last.view = s.view;
}

// oyunun "çok yoruldun" penceresini yakala
new MutationObserver(() => {
  const m = document.querySelector('.modal h3');
  const t = !!(m && /yoruldun/i.test(m.textContent));
  if (t && !last.tired) selfTalk('tired', true);
  last.tired = t;
}).observe(document.body, { childList: true });

function refreshAudio() {
  const s = KI.st();
  const inGame = s.view === 'game' && s.S && s.S.cs;
  const night = s.hour < 6 || s.hour >= 20;
  if (inGame) startMusic(); else stopMusic();
  if (!inGame) setAmbience(null);
  else if (mode3d === 'home') setAmbience('home', night);
  else if (mode3d === 'house') setAmbience('house', night);
  else if (s.loc !== 'home') setAmbience('town', night);
}

/* ---------------- her kare: boşta konuşma ve ikili sohbet ---------------- */
export function lifeTick(info) {
  const s = KI.st();
  if (s.view !== 'game' || !s.S || !s.S.cs || s.cine || info.paused) return;
  const now = performance.now();
  if (now > nextIdle) {
    nextIdle = now + 45000 + Math.random() * 60000;
    if (!busy() && !s.S.cs.talk) {
      const late = s.hour >= 21 || s.hour < 5;
      const kind = late ? 'night' : (s.loc === 'home' ? 'home' : mode3d === 'house' ? 'scene' : 'map');
      selfTalk(kind);
    }
  }
  if (info.notice) selfTalk('notice');
  duo(s, now);
}

// Aynı yerde iki dedektif varsa: her iki dakikada bir, iki cihazda da aynı anda aynı sohbet
let lastDuoSlot = -1;
function duo(s, now) {
  if (!settings.selfTalk || busy()) return;
  const mine = s.ch; if (!mine) return;
  const where = s.where;
  if (!where || where === 'evde' || where === 'dosyalar') return;
  const other = (s.peers || []).find(p => !p.sameTab && p.presence && p.presence.where === where && /^(Aslı|Kemal)$/.test(p.presence.nick || '') && p.presence.nick !== (mine === 'asli' ? 'Aslı' : 'Kemal'));
  if (!other) return;
  const slot = Math.floor(Date.now() / 120000);
  if (slot === lastDuoSlot) return;
  lastDuoSlot = slot;
  const c = s.S.cs;
  const key = c.place === 'house' ? 'house' : c.place === 'station' ? 'station' : c.place === 'square' ? 'square' : 'map';
  const set = DUO[key]; if (!set) return;
  const conv = set[slot % set.length];
  const lines = conv.map(([w, t]) => [w === 'a' ? 'asli' : 'kemal', t]);
  say(lines, (w, t) => subtitle(w, t, false));
}
