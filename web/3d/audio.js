// Sesler: hepsi kodla üretilir (dosya yok). Müzik, ortam, adım, nefes, kapı.
// Konuşmalar cihazın Türkçe sesiyle (speechSynthesis) okunur.

export const settings = Object.assign(
  { music: 0.45, sfx: 0.8, voice: 1, sens: 1, selfTalk: true, tts: true, fx: true },
  (() => { try { return JSON.parse(localStorage.getItem('dz_settings') || '{}'); } catch (e) { return {}; } })()
);
export function saveSettings() {
  try { localStorage.setItem('dz_settings', JSON.stringify(settings)); } catch (e) {}
  applyVolumes();
}

let ctx = null, master, music, sfx, noiseBuf;
let amb = [];             // çalan ortam sesleri
let ambKey = '';
let musicOn = false, musicTimer = null;

export function unlock() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.connect(ctx.destination);
  music = ctx.createGain(); music.connect(master);
  sfx = ctx.createGain(); sfx.connect(master);
  applyVolumes();
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  if (pending) { const p = pending; pending = null; setAmbience(p.kind, p.night); }
}
function applyVolumes() {
  if (!ctx) return;
  music.gain.setTargetAtTime(settings.music * 0.5, ctx.currentTime, 0.3);
  sfx.gain.setTargetAtTime(settings.sfx, ctx.currentTime, 0.3);
}

function noise(loop = true) { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = loop; return s; }
function filt(type, f, q = 0.7) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; x.Q.value = q; return x; }
function gain(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
function chain(...n) { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; }

/* ---------------- ortam ---------------- */
let pending = null;
export function setAmbience(kind, night) {
  const key = kind + '|' + night;
  if (!ctx) { pending = { kind, night }; return; }
  if (key === ambKey) return;
  ambKey = key;
  const t = ctx.currentTime;
  amb.forEach(a => { try { a.g.gain.setTargetAtTime(0, t, 0.6); setTimeout(() => a.stop(), 3000); } catch (e) {} });
  amb = [];
  if (!kind) return;
  const add = (nodes, g, stop) => { amb.push({ g, stop }); g.gain.setValueAtTime(0, t); };
  if (kind === 'home') {
    // pencereye vuran yağmur
    const n = noise(), g = gain(0);
    chain(n, filt('highpass', 400), filt('lowpass', 1400), g, sfx); n.start();
    add([n], g, () => n.stop()); g.gain.setTargetAtTime(0.16, t, 1.5);
    // duvar saati
    const tick = gain(0); tick.connect(sfx); let on = true;
    const iv = setInterval(() => { if (!on) return; click(2600, 0.035, tick); }, 1000);
    amb.push({ g: tick, stop: () => { on = false; clearInterval(iv); } }); tick.gain.setTargetAtTime(1, t, 1);
  } else if (kind === 'house') {
    // ovada rüzgar
    const n = noise(), bp = filt('bandpass', 420, 0.9), g = gain(0);
    const lfo = ctx.createOscillator(), lg = gain(180); lfo.frequency.value = 0.09; chain(lfo, lg); lg.connect(bp.frequency); lfo.start();
    chain(n, bp, g, sfx); n.start();
    amb.push({ g, stop: () => { n.stop(); lfo.stop(); } }); g.gain.setTargetAtTime(night ? 0.12 : 0.18, t, 1.5);
    if (night) {
      // cırcır böcekleri
      const cg = gain(0); cg.connect(sfx); let on = true;
      const chirp = () => { if (!on) return; const o = ctx.createOscillator(), e = gain(0); o.frequency.value = 4300 + Math.random() * 400; chain(o, e, cg); const s = ctx.currentTime; for (let i = 0; i < 3; i++) { e.gain.setValueAtTime(0.0, s + i * 0.06); e.gain.linearRampToValueAtTime(0.05, s + i * 0.06 + 0.01); e.gain.linearRampToValueAtTime(0, s + i * 0.06 + 0.045); } o.start(s); o.stop(s + 0.25); setTimeout(chirp, 400 + Math.random() * 1400); };
      chirp(); amb.push({ g: cg, stop: () => { on = false; } }); cg.gain.setTargetAtTime(1, t, 1);
    }
  } else if (kind === 'town') {
    const n = noise(), g = gain(0);
    chain(n, filt('lowpass', 500), g, sfx); n.start();
    amb.push({ g, stop: () => n.stop() }); g.gain.setTargetAtTime(0.07, t, 1.5);
  }
}
function click(f, v, out) {
  const s = noise(false), e = gain(0), t = ctx.currentTime;
  chain(s, filt('bandpass', f, 6), e, out || sfx);
  e.gain.setValueAtTime(v, t); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
  s.start(t, Math.random()); s.stop(t + 0.05);
}

/* ---------------- tek seferlik sesler ---------------- */
export function footstep(surface) {
  if (!ctx) return;
  const s = noise(false), e = gain(0), t = ctx.currentTime;
  const f = surface === 'tile' ? 1500 : 700;
  chain(s, filt('lowpass', f * (0.85 + Math.random() * 0.3)), filt('highpass', 90), e, sfx);
  e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.22, t + 0.008); e.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
  s.start(t, Math.random()); s.stop(t + 0.14);
}
export function breath(strong) {
  if (!ctx) return;
  const t = ctx.currentTime, v = strong ? 0.09 : 0.045;
  [[0, 0.7, 900], [0.85, 0.9, 650]].forEach(([d, len, f]) => {
    const s = noise(false), e = gain(0);
    chain(s, filt('bandpass', f, 0.8), e, sfx);
    e.gain.setValueAtTime(0, t + d); e.gain.linearRampToValueAtTime(v, t + d + len * 0.35); e.gain.linearRampToValueAtTime(0, t + d + len);
    s.start(t + d, Math.random()); s.stop(t + d + len + 0.05);
  });
}
export function creak() {
  if (!ctx) return;
  const t = ctx.currentTime, o = ctx.createOscillator(), e = gain(0);
  o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t);
  for (let i = 1; i < 10; i++) o.frequency.linearRampToValueAtTime(120 + Math.random() * 90, t + i * 0.08);
  chain(o, filt('bandpass', 900, 4), e, sfx);
  e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.07, t + 0.1); e.gain.linearRampToValueAtTime(0, t + 0.85);
  o.start(t); o.stop(t + 0.9);
}
export function sting() {
  if (!ctx) return;
  const t = ctx.currentTime;
  [[440, 0], [659.3, 0.18]].forEach(([f, d]) => {
    const o = ctx.createOscillator(), e = gain(0); o.type = 'triangle'; o.frequency.value = f;
    chain(o, e, sfx); e.gain.setValueAtTime(0, t + d); e.gain.linearRampToValueAtTime(0.12, t + d + 0.02); e.gain.exponentialRampToValueAtTime(0.001, t + d + 1.2);
    o.start(t + d); o.stop(t + d + 1.3);
  });
}

/* ---------------- müzik: yavaş, karanlık bir dedektif teması ---------------- */
const CHORDS = [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]]; // Am F Dm E
const SCALE = [69, 72, 74, 76, 79, 81]; // A minör pentatonik
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
export function startMusic() {
  if (!ctx || musicOn) return; musicOn = true;
  let i = 0;
  const play = () => {
    if (!musicOn) return;
    const t = ctx.currentTime, ch = CHORDS[i++ % CHORDS.length], len = 7.5;
    const lp = filt('lowpass', 750); lp.connect(music);
    ch.concat([ch[0] - 12]).forEach(m => {
      const o = ctx.createOscillator(), e = gain(0); o.type = 'triangle'; o.frequency.value = hz(m); o.detune.value = (Math.random() - 0.5) * 8;
      chain(o, e, lp); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.05, t + 2.5); e.gain.linearRampToValueAtTime(0.04, t + len - 1.5); e.gain.linearRampToValueAtTime(0, t + len + 1.5);
      o.start(t); o.stop(t + len + 1.6);
    });
    // ara sıra tek tek piyano benzeri notalar
    for (let k = 0; k < 3; k++) if (Math.random() < 0.55) {
      const d = 1 + k * 2 + Math.random(), o = ctx.createOscillator(), e = gain(0);
      o.type = 'sine'; o.frequency.value = hz(SCALE[Math.floor(Math.random() * SCALE.length)]);
      chain(o, e, music); e.gain.setValueAtTime(0, t + d); e.gain.linearRampToValueAtTime(0.06, t + d + 0.01); e.gain.exponentialRampToValueAtTime(0.0005, t + d + 2.8);
      o.start(t + d); o.stop(t + d + 3);
    }
    musicTimer = setTimeout(play, len * 1000);
  };
  play();
}
export function stopMusic() { musicOn = false; clearTimeout(musicTimer); }

/* ---------------- konuşma: oyunla gelen ses dosyaları ----------------
   Her karakterin satırları derleme sırasında ayrı sesle mp3 olarak üretilir (scripts/tts.py).
   Dosyası olmayan satır sessiz kalır, sadece altyazı görünür: herkes aynı sesle konuşmasın. */
import { voiceKey } from './voicekey.js';
const hasVoice = k => !!(window.KAYIP_VOICES && window.KAYIP_VOICES[k]);
export const canSpeak = () => !!(window.KAYIP_VOICES && Object.keys(window.KAYIP_VOICES).length);
export const voiceInfo = () => ({ files: canSpeak() });
let speakingWho = null;
export const nowSpeaking = () => speakingWho;

const queue = [];
let speaking = false, cur = null;
let gen = 0;   // her susturmada artar: kesilen satırın geç gelen bitiş olayları yeni konuşmaya karışmasın
/** lines: [[kim, metin], ...]; onLine(kim, metin) altyazı için çağrılır */
let lineHook = null;
/** yerel her konuşma satırında çağrılır (ortak oyunda yakındaki ortağa duyurmak için) */
export function setLineHook(f) { lineHook = f; }
export function say(lines, onLine, onDone, share, mix) {
  queue.push({ lines: lines.slice(), onLine, onDone, share, mix });
  if (!speaking) next();
}
export function hush() {
  gen++; queue.length = 0; speaking = false; speakingWho = null;
  if (cur) { try { cur.pause(); } catch (e) {} cur = null; }
}
export const busy = () => speaking || queue.length > 0;
function next() {
  const job = queue[0];
  if (!job) { speaking = false; speakingWho = null; return; }
  const ln = job.lines.shift();
  if (!ln) { queue.shift(); job.onDone && job.onDone(); next(); return; }
  speaking = true;
  const [who, text] = ln;
  job.onLine && job.onLine(who, text);
  if (job.share && lineHook) { try { lineHook(who, text, gen); } catch (e) {} }
  const key = voiceKey(who, text);
  let done = false;
  const g0 = gen;
  const fin = () => { if (done || g0 !== gen) return; done = true; speakingWho = null; cur = null; setTimeout(() => { if (g0 === gen) next(); }, 280); };
  if (!settings.tts || settings.voice <= 0 || !hasVoice(key)) {
    // ses yok: altyazı okunacak kadar bekle
    setTimeout(fin, Math.max(1800, text.length * 60));
    return;
  }
  try {
    const a = new Audio('voice/' + key + '.mp3');
    const lmix = ln[2] || job.mix;   // satırı ortağın karakteri söylüyorsa uzaklığa göre
    a.volume = Math.min(1, settings.voice * (lmix ? lmix().vol : 1));
    if (lmix) { const iv = setInterval(() => { if (cur !== a) return clearInterval(iv); a.volume = Math.min(1, settings.voice * lmix().vol); }, 120); }
    cur = a; speakingWho = who;
    a.onended = fin; a.onerror = fin;
    setTimeout(fin, 4000 + text.length * 140);
    const p = a.play(); if (p && p.catch) p.catch(fin);
  } catch (e) { fin(); }
}

/* ---------------- ortağın sesi: uzaklığa göre ----------------
   Ortak oyunda öteki dedektifin (ve onun sorguladığı kişinin) konuşmaları ayrı bir kanaldan çalar.
   mix() her an { vol 0..1, pan -1..1 } döner: yaklaştıkça yükselir, uzaklaştıkça kısılır ve boğuklaşır,
   başka bir yerdeyse hiç duyulmaz. Kendi konuşman sürerken ortağınki kısılır, üst üste binmesin. */
const rq = [];
let rOn = false, rCur = null, rGen = 0;
export const remoteBusy = () => rOn;
export function sayRemote(lines, mix, onLine) {
  rq.push({ lines: lines.slice(), mix, onLine });
  if (!rOn) rNext();
}
export function hushRemote() { rGen++; rq.length = 0; rOn = false; if (rCur) { try { rCur.stop(); } catch (e) {} rCur = null; } }
const graphOk = () => !!ctx && location.protocol !== 'file:' && !!ctx.createStereoPanner;
function rNext() {
  const job = rq[0];
  if (!job) { rOn = false; return; }
  const ln = job.lines.shift();
  if (!ln) { rq.shift(); rNext(); return; }
  const [who, text] = ln;
  const m0 = job.mix();
  if (m0.vol <= 0.02) { rNext(); return; }   // duyulmayacak kadar uzakta
  rOn = true;
  job.onLine && job.onLine(who, text, m0.vol);
  const key = voiceKey(who, text);
  let done = false, iv = null;
  const g0 = rGen;
  const fin = () => { if (done) return; done = true; clearInterval(iv); if (g0 !== rGen) return; if (rCur) { try { rCur.stop(); } catch (e) {} } rCur = null; setTimeout(() => { if (g0 === rGen) rNext(); }, 250); };
  if (!settings.tts || settings.voice <= 0 || !hasVoice(key)) { setTimeout(fin, Math.max(1800, text.length * 60)); return; }
  try {
    const a = new Audio('voice/' + key + '.mp3');
    let g = null, lp = null, pn = null;
    if (graphOk()) {
      try {
        const src = ctx.createMediaElementSource(a);
        g = gain(0); lp = filt('lowpass', 9000); pn = ctx.createStereoPanner();
        chain(src, lp, pn, g, master);
      } catch (e) { g = null; }
    }
    const apply = () => {
      const m = job.mix(), duck = busy() ? 0.4 : 1;
      const v = Math.min(1, settings.voice * m.vol * duck);
      if (g) {
        const t = ctx.currentTime;
        g.gain.setTargetAtTime(v, t, 0.08);
        lp.frequency.setTargetAtTime(700 + 8300 * m.vol * m.vol, t, 0.1);   // uzakta boğuk
        pn.pan.setTargetAtTime(Math.max(-0.85, Math.min(0.85, m.pan || 0)), t, 0.1);
      } else a.volume = v;
    };
    apply(); iv = setInterval(apply, 100);
    rCur = { stop: () => { clearInterval(iv); try { a.pause(); } catch (e) {} } };
    a.onended = fin; a.onerror = fin;
    setTimeout(fin, 4000 + text.length * 140);
    const p = a.play(); if (p && p.catch) p.catch(fin);
  } catch (e) { fin(); }
}
