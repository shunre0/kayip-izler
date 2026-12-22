// Oyunu canlandıran katman: müzik ve ortam sesleri, sorgu konuşmalarının seslendirilmesi,
// karakterin kendi kendine konuşması ve aynı yerdeki iki dedektifin sohbeti.
import { settings, unlock, setAmbience, startMusic, stopMusic, say, hush, busy, sting, setLineHook, sayRemote, hushRemote, remoteBusy } from './audio.js';
import { SELF, SELF_CASE, DUO, pick } from './lines.js';
import { spoken } from './voicekey.js';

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
function subtitle(who, text, inner, far) {
  const d = document.createElement('div');
  if (far != null) d.style.opacity = String(Math.max(0.45, Math.min(1, far * 1.4)));
  const name = who === 'me' ? '' : nameOf(who);
  d.innerHTML = inner ? `<i>${esc(text)}</i>` : `${name ? `<b>${esc(name)}:</b>` : ''}${esc(text)}`;
  subs.appendChild(d);
  while (subs.children.length > 2) subs.firstChild.remove();
  setTimeout(() => d.remove(), Math.max(3500, text.length * 75));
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
let last = { finds: null, strikes: null, clues: null, talkKey: '', day: null, msg: '', tired: false, view: '' };
let lastSelf = 0, nextIdle = performance.now() + 25000, lastLine = null;

function me() { return KI.st().ch; }
function selfTalk(kind, force) {
  return;   // Fleryo: dedektifin kendi kendine konuşması tamamen kapalı (ikili sohbet sürüyor)
  const ch = me(); if (!ch || !SELF[ch]) return;
  const now = performance.now();
  if (!force && now - lastSelf < 4000) return;
  if ((busy() || remoteBusy()) && !force) return;
  const cid = KI.st().S && KI.st().S.cs && KI.st().S.cs.id;
  const own = SELF_CASE[cid] && SELF_CASE[cid][ch] && SELF_CASE[cid][ch][kind];
  const line = pick(own || SELF[ch][kind], lastLine); if (!line) return;
  lastSelf = now; lastLine = line;
  say([[ch, line]], (w, t) => subtitle(w, t, true), null, true);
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
      say(lines, () => {}, null, true);
    }
  } else if (last.talkKey) { last.talkKey = ''; hush(); }

  // yeni ipucu, yanlış suçlama, yorgunluk, kilit, karanlık
  // sadece ipucunu bulan / yanlış suçlayan dedektif yorum yapar; ortağın bulduğu ipucu sessiz bir işaretle gelir
  const fresh = last.clueSet ? c.clues.filter(x => !last.clueSet.has(x)) : [];
  const talked = fresh.length && duoClue(s, fresh);
  if (last.finds != null && s.myFinds > last.finds) { sting(); if (!talked) setTimeout(() => selfTalk('clue'), 2200); }
  else if (last.clues != null && c.clues.length > last.clues) { sting(); if (!talked) partnerNote('Ortağın yeni bir ipucu buldu. Not defterine eklendi.'); }
  last.clueSet = new Set(c.clues);
  if (last.strikes != null && s.myStrikes > last.strikes) setTimeout(() => selfTalk('strike', true), 600);
  if (last.day != null && c.day > last.day) setTimeout(() => selfTalk('wake'), 4000 + (isFollower() ? 3500 : 0));
  last.finds = s.myFinds; last.clues = c.clues.length; last.strikes = s.myStrikes; last.day = c.day;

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
  const now = performance.now();
  share(s.view === 'game' ? info.pos : null, now);
  if (s.view !== 'game' || !s.S || !s.S.cs || s.cine || info.paused) return;
  if (now > nextIdle) {
    nextIdle = now + 45000 + Math.random() * 60000;
    if (!busy() && !s.S.cs.talk) {
      const late = s.hour >= 21 || s.hour < 5;
      const kind = late ? 'night' : (s.loc === 'home' ? 'home' : mode3d === 'house' ? 'scene' : 'map');
      selfTalk(kind);
    }
  }
  if (info.notice) selfTalk('notice');
  hearMates(s);
}

/* ---------------- ortak oyun: konum paylaşımı ve yakındaki sesler ---------------- */
let myPos = null, sentAt = 0, sentPos = null, spN = 0, spList = [];
const heardGen = {};            // ortak yeni soruya geçince (g değişir) eski cevabı burada da kesilir
const heard = {};               // ortağın kimliği -> en son duyulan konuşma numarası
const HEAR_FULL = 2.5, HEAR_MAX = 16;   // metre: bu kadar yakında tam, bu kadar uzakta hiç duyulmaz
function sendPres() {
  sentAt = performance.now(); sentPos = myPos && Object.assign({}, myPos);
  const p = myPos ? { sc: myPos.sc, x: +myPos.x.toFixed(2), z: +myPos.z.toFixed(2), ry: +myPos.yaw.toFixed(2) } : {};
  if (spList.length) p.sp = spList;
  KI.pres && KI.pres(p);
}
function share(pos, now) {
  myPos = pos || null;
  if (!KI.pres) return;
  const moved = !sentPos !== !myPos || (myPos && (sentPos.sc !== myPos.sc || Math.hypot(sentPos.x - myPos.x, sentPos.z - myPos.z) > 0.25 || Math.abs(sentPos.yaw - myPos.yaw) > 0.35));
  if ((moved && now - sentAt > 250) || now - sentAt > 3000) sendPres();
}
// kendi konuşmalarım: ortağın cihazı yakındaysa duysun
setLineHook((who, text, g) => {
  if (!myPos) return;
  spList = spList.concat([{ n: ++spN, w: who, t: text, g }]).slice(-4);
  sendPres();
});
function mates(s) { return (s.peers || []).filter(p => !p.sameTab && p.presence); }
export function mateMix(id) {
  return () => {
    const p = mates(KI.st()).find(m => m.id === id), pr = p && p.presence;
    if (!pr || !myPos || !pr.sc || pr.sc !== myPos.sc || pr.x == null) return { vol: 0, pan: 0, d: 99 };
    const dx = pr.x - myPos.x, dz = pr.z - myPos.z, d = Math.hypot(dx, dz);
    const k = Math.max(0, Math.min(1, (HEAR_MAX - d) / (HEAR_MAX - HEAR_FULL)));
    const rx = Math.cos(myPos.yaw), rz = -Math.sin(myPos.yaw);   // dinleyenin sağı
    const pan = d > 0.3 ? ((dx * rx + dz * rz) / d) * Math.min(1, d / 2) : 0;
    return { vol: d <= HEAR_FULL ? 1 : k * k, pan, d };
  };
}
function hearMates(s) {
  for (const m of mates(s)) {
    const sp = m.presence.sp || [];
    const top = sp.length ? sp[sp.length - 1].n : 0;
    if (heard[m.id] == null || top < heard[m.id]) { heard[m.id] = top; continue; }   // ilk görüş ya da ortak yeniden başladı
    const g = sp[sp.length - 1] && sp[sp.length - 1].g;
    const fresh = sp.filter(e => e.n > heard[m.id] && e.g === g);
    if (!fresh.length) continue;
    heard[m.id] = top;
    if (heardGen[m.id] !== g) { heardGen[m.id] = g; hushRemote(); }
    const mix = mateMix(m.id);
    if (mix().vol <= 0.02) continue;   // başka yerde: duyulmaz
    sayRemote(fresh.map(e => [e.w, e.t]), mix, (w, t, v) => { if (v > 0.2) subtitle(w, t, false, v); });
  }
}
function partnerNote(t) {
  const d = document.createElement('div'); d.innerHTML = `<i>${esc(t)}</i>`; subs.appendChild(d);
  while (subs.children.length > 2) subs.firstChild.remove();
  setTimeout(() => d.remove(), 4000);
}
// iki dedektif yan yanaysa: biri "önde" (kimliği küçük olan), öteki kısa bir gecikmeyle konuşur, aynı anda başlamasınlar
function isFollower() {
  const s = KI.st(), near = mates(s).filter(m => mateMix(m.id)().vol > 0.05);
  return near.some(m => String(m.id) < String(KI.cid || ''));
}

// Yan yana iki dedektif: biri yeni bir ipucu bulunca, sadece o ipucu hakkında kısa bir sohbet.
// İki cihaz da aynı ipucunu görür; her cihaz kendi dedektifinin satırını tam sesle, ortağınınkini uzaklığa göre çalar.
const duoDone = new Set();
function duoClue(s, fresh) {
  return false;   // Fleryo: ikili ipucu sohbeti de kapalı
  const mine = s.ch; if (!mine || !myPos) return false;
  const partner = mine === 'asli' ? 'kemal' : 'asli';
  const other = mates(s).find(p => p.presence.ch === partner && mateMix(p.id)().d < 9);
  if (!other) return false;
  const c = s.S.cs, own = DUO[c.id] || {};
  const id = fresh.find(x => own[x] && !duoDone.has(c.id + c.run + x)); if (!id) return false;
  duoDone.add(c.id + c.run + id);
  const mix = mateMix(other.id);
  const lines = own[id].map(([w, t]) => { const who = w === 'a' ? 'asli' : 'kemal'; return who === mine ? [who, t] : [who, t, mix]; });
  setTimeout(() => { if (!busy()) say(lines, (w, t) => subtitle(w, t, false)); }, 1800);
  return true;
}
