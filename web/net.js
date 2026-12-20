/*
 * Kayıp İzler: sunucusuz çok oyunculu katman.
 *
 * Oyun kodu `window.claude.use('db' | 'room' | 'user')` çağırır. Bu dosya o
 * arayüzü PeerJS (WebRTC, eşler arası) ile sağlar; kendi sunucumuz yoktur.
 *
 * Her save'in oda kodu bir eş kimliğine dönüşür (kayipizler-v1-KOD). Save'i
 * ilk açan cihaz "ev sahibi" olur ve o kimliği alır; aynı kodu açan diğerleri
 * ona bağlanır. Ev sahibi çıkarsa, kalanlardan biri ev sahipliğini devralır.
 * Kayıtlar her cihazın kendi tarayıcı deposunda (localStorage) durur.
 */
(function () {
  'use strict';
  if (window.claude && window.claude.use) return; // claude.ai içinde zaten var

  var PREFIX = 'kayipizler-v1-';
  var LSK = 'dz_save_';
  var lsGet = function (k) { try { var v = localStorage.getItem(k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var clone = function (o) { return o == null ? o : JSON.parse(JSON.stringify(o)); };
  var newer = function (a, b) { return !b || ((a && a.updated) || 0) >= ((b && b.updated) || 0); };
  var hasPeer = function () { return typeof window.Peer === 'function'; };
  var myId = Math.random().toString(36).slice(2, 10);
  var dbg = function () { if (window.KAYIP_DEBUG) console.log.apply(console, ['[net]'].concat([].slice.call(arguments))); };
  var opts = function () { return Object.assign({ debug: 0 }, window.KAYIP_PEER_OPTS || {}); };

  /* ---------- bir oda kodu için bağlantı ---------- */
  var links = {};
  function link(code) { code = String(code).toUpperCase(); return links[code] || (links[code] = new Link(code)); }

  function Link(code) {
    this.code = code;
    this.doc = lsGet(LSK + code);
    this.role = 'none';            // none | host | client | offline
    this.peer = null; this.conn = null; this.conns = [];
    this.snaps = []; this.peerCbs = [];
    this.pres = {};                // id -> {nick, where}
    this.myPres = null;
    this.waiters = [];
    this.retry = 0; this.quick = 0; this.beat = null; this.timer = null; this.alive = true;
    this.connect();
  }
  Link.prototype.ready = function (ms) {
    var self = this;
    if (this.role === 'host' || this.role === 'client' || this.role === 'offline') return Promise.resolve();
    return new Promise(function (res) { self.waiters.push(res); setTimeout(res, ms || 8000); });
  };
  Link.prototype.settle = function (role) {
    if (window.KAYIP_DEBUG) console.log('[net]', this.code, role);
    this.role = role; var w = this.waiters; this.waiters = [];
    w.forEach(function (f) { f(); });
    this.emitPeers();
  };
  Link.prototype.later = function () {
    var self = this; clearTimeout(this.timer);
    if (!this.alive) return;
    var wait = Math.min(6000, 1500 * Math.pow(2, this.retry++));
    this.timer = setTimeout(function () { self.connect(); }, wait);
  };
  Link.prototype.kill = function () {
    clearInterval(this.beat); clearTimeout(this.watch);
    try { this.conn && this.conn.close(); } catch (e) {}
    this.conns.forEach(function (c) { try { c.close(); } catch (e) {} });
    var p = this.peer;
    // destroy() bazı sürümlerde sinyal soketini açık bırakıyor; kimlik sunucuda dolu kalıyordu
    if (p) { try { p.disconnect(); } catch (e) {} try { p.destroy(); } catch (e) {} try { p.socket && p.socket.close && p.socket.close(); } catch (e) {} }
    this.peer = null; this.conn = null; this.conns = [];
  };
  Link.prototype.connect = function () {
    var self = this;
    if (!hasPeer()) { this.settle('offline'); return; }
    this.kill();
    var p;
    try { p = new window.Peer(PREFIX + this.code, opts()); } catch (e) { this.settle('offline'); this.later(); return; }
    this.peer = p;
    p.on('open', function () { self.retry = 0; self.quick = 0; self.becomeHost(); });
    p.on('connection', function (c) { self.accept(c); });
    p.on('error', function (err) {
      dbg('host-peer error', err && err.type);
      if (err && err.type === 'unavailable-id') { try { p.disconnect(); p.destroy(); } catch (e) {} self.joinHost(); }
      else if (self.role !== 'host') { self.settle('offline'); self.later(); }
    });
    p.on('disconnected', function () {
      if (self.role !== 'host' || self.peer !== p) return;
      try { p.reconnect(); } catch (e) {}
      // sinyal sunucusuyla bağ koptu ve geri gelmediyse kimliği kaybetmiş olabiliriz:
      // sıfırdan bağlan (kimlik boşsa yine ev sahibi oluruz, başkası almışsa ona katılırız)
      clearTimeout(self.watch);
      self.watch = setTimeout(function () { if (self.alive && self.peer === p && p.disconnected) self.connect(); }, 6000);
    });
  };

  /* ---------- ev sahibi ---------- */
  Link.prototype.becomeHost = function () {
    var self = this;
    clearInterval(this.beat);
    var off = 0;
    this.beat = setInterval(function () {
      self.conns.forEach(function (c) { if (c.open) try { c.send({ t: 'ping' }); } catch (e) {} });
      var p = self.peer;
      if (p && (p.disconnected || p.destroyed)) { if (++off >= 4 && self.alive) { off = 0; self.connect(); } } else off = 0;
    }, 3000);
    var local = lsGet(LSK + this.code);
    if (local && newer(local, this.doc)) this.doc = local;
    this.pres = {};
    this.settle('host');
  };
  Link.prototype.accept = function (c) {
    var self = this;
    dbg('incoming', c.peer);
    c.on('open', function () {
      self.conns.push(c);
      c.send({ t: 'doc', doc: self.doc });
      self.sendPeers();
    });
    c.on('data', function (m) {
      if (!m || typeof m !== 'object') return;
      if (m.t === 'get') c.send({ t: 'doc', doc: self.doc });
      else if (m.t === 'set' && m.doc) self.apply(m.doc, c);
      else if (m.t === 'pres') { self.pres[c.peer] = { id: m.id || c.peer, p: m.p || {} }; self.sendPeers(); }
    });
    var drop = function () {
      self.conns = self.conns.filter(function (x) { return x !== c; });
      delete self.pres[c.peer]; self.sendPeers();
    };
    c.on('close', drop); c.on('error', drop);
  };
  Link.prototype.apply = function (doc, from) {
    if (!newer(doc, this.doc)) { from && from.send({ t: 'doc', doc: this.doc }); return; }
    this.doc = clone(doc);
    var self = this;
    this.conns.forEach(function (c) { if (c !== from && c.open) c.send({ t: 'doc', doc: self.doc }); });
    if (from) this.fire();
  };
  Link.prototype.peerList = function () {
    var list = [];
    if (this.myPres) list.push({ id: myId, kind: 'viewer', presence: this.myPres });
    for (var k in this.pres) list.push({ id: this.pres[k].id, kind: 'viewer', presence: this.pres[k].p });
    return list;
  };
  Link.prototype.sendPeers = function () {
    var list = this.peerList();
    this.conns.forEach(function (c) { if (c.open) c.send({ t: 'peers', list: list }); });
    this.emitPeers(list);
  };

  /* ---------- misafir ---------- */
  Link.prototype.joinHost = function () {
    var self = this;
    var p = new window.Peer(opts());
    this.peer = p;
    p.on('open', function () {
      var c = p.connect(PREFIX + self.code, { reliable: true, serialization: 'json' });
      self.conn = c;
      var opened = false;
      var t = setTimeout(function () { if (!opened) { self.settle('offline'); self.later(); } }, 9000);
      c.on('open', function () {
        opened = true; clearTimeout(t); self.retry = 0;
        self.settle('client');
        if (self.myPres) c.send({ t: 'pres', id: myId, p: self.myPres });
        if (self.doc) c.send({ t: 'set', doc: self.doc });
      });
      var seen = Date.now();
      clearInterval(self.beat);
      self.beat = setInterval(function () { if (opened && Date.now() - seen > 10000) lost(); }, 2000);
      c.on('data', function (m) {
        seen = Date.now();
        if (!m || typeof m !== 'object') return;
        if (m.t === 'doc' && m.doc) {
          if (newer(m.doc, self.doc)) { self.doc = clone(m.doc); self.fire(); }
          else c.send({ t: 'set', doc: self.doc });
        } else if (m.t === 'peers') self.emitPeers(m.list || []);
      });
      var lost = function () {
        if (self.conn !== c) return;
        self.conn = null;
        clearInterval(self.beat);
        try { c.close(); } catch (e) {} self.role = 'none'; self.emitPeers([]);
        // ev sahibi gitti: ev sahipliğini devralmayı dene
        setTimeout(function () { if (self.alive) self.connect(); }, 1500 + Math.random() * 2500);
      };
      c.on('close', lost); c.on('error', lost);
    });
    p.on('error', function (err) {
      dbg('client-peer error', err && err.type);
      if (self.role === 'client') return;
      // ev sahibi az önce çıkmış olabilir: kimliği hemen almayı dene
      if (err && err.type === 'peer-unavailable' && self.quick++ < 3) {
        setTimeout(function () { if (self.alive) self.connect(); }, 600);
        return;
      }
      self.settle('offline'); self.later();
    });
  };

  /* ---------- ortak ---------- */
  Link.prototype.fire = function () {
    var d = clone(this.doc), code = this.code;
    if (d) lsSet(LSK + code, d);
    this.snaps.forEach(function (s) { try { s(d); } catch (e) {} });
  };
  Link.prototype.emitPeers = function (list) {
    if (!list) list = this.role === 'host' ? this.peerList() : (this.myPres ? [{ id: myId, kind: 'viewer', presence: this.myPres }] : []);
    list = list.map(function (p) { return { id: p.id, kind: p.kind, presence: p.presence, sameTab: p.id === myId }; });
    this.peerCbs.forEach(function (f) { try { f({ peers: list }); } catch (e) {} });
  };
  Link.prototype.set = function (doc) {
    if (!newer(doc, this.doc)) return;
    this.doc = clone(doc);
    if (this.role === 'host') this.apply(this.doc, null);
    else if (this.role === 'client' && this.conn && this.conn.open) this.conn.send({ t: 'set', doc: this.doc });
  };
  Link.prototype.presence = function (p) {
    p = p || {};
    // oyuncunun adı, yeri; 3D'de sahnesi, konumu ve son konuşmaları (yakındakiler duysun diye)
    this.myPres = { nick: p.nick, where: p.where, ch: p.ch, sc: p.sc, x: p.x, z: p.z, ry: p.ry, sp: p.sp, chat: p.chat };
    if (this.role === 'host') this.sendPeers();
    else if (this.role === 'client' && this.conn && this.conn.open) this.conn.send({ t: 'pres', id: myId, p: this.myPres });
  };
  Link.prototype.leave = function () {
    this.alive = false; clearTimeout(this.timer); this.kill();
    delete links[this.code];
  };

  /* ---------- oyunun beklediği arayüz ---------- */
  function snapOf(d) { return { exists: !!d, data: function () { return clone(d); } }; }
  function roomCode(path) { var m = /^rooms\/([A-Za-z0-9]+)$/.exec(path); return m ? m[1].toUpperCase() : null; }

  var db = {
    doc: function (path) {
      var code = roomCode(path);
      return {
        set: function (v) {
          if (code) link(code).set(v); else lsSet('dz_doc_' + path, v);
          return Promise.resolve();
        },
        get: function () {
          if (!code) return Promise.resolve(snapOf(lsGet('dz_doc_' + path)));
          var l = link(code);
          return l.ready(8000).then(function () {
            if (l.role === 'client' && !l.doc) return new Promise(function (res) {
              var i = 0, t = setInterval(function () { if (l.doc || ++i > 20) { clearInterval(t); res(); } }, 150);
            });
          }).then(function () {
            var d = l.doc;
            // bulunamayan bir kod için boşuna ev sahipliği yapma
            if (!d && !l.snaps.length && !l.peerCbs.length) l.leave();
            return snapOf(d);
          });
        },
        onSnapshot: function (cb) {
          if (!code) return function () {};
          var l = link(code), f = function (d) { cb(snapOf(d)); };
          l.snaps.push(f);
          return function () { l.snaps = l.snaps.filter(function (x) { return x !== f; }); };
        }
      };
    },
    collection: function () { return { get: function () { return Promise.resolve({ docs: [] }); } }; }
  };

  var room = {
    join: function (name) {
      var code = String(name).replace(/^dz-/, '').toUpperCase();
      Object.keys(links).forEach(function (k) { if (k !== code) links[k].leave(); });
      var l = link(code);
      return Promise.resolve({
        presence: function (p) { l.presence(p); },
        onPeers: function (cb) { l.peerCbs.push(cb); l.emitPeers(); return function () { l.peerCbs = l.peerCbs.filter(function (x) { return x !== cb; }); }; },
        leave: function () { l.leave(); return Promise.resolve(); }
      });
    }
  };

  // uygulama kapanırken kimliği sunucuda hemen bırak (yoksa bir süre "dolu" görünür)
  window.addEventListener('pagehide', function () { Object.keys(links).forEach(function (k) { try { links[k].kill(); } catch (e) {} }); });
  if (window.KAYIP_DEBUG) window.__kayipLinks = links;

  window.claude = Object.assign(window.claude || {}, {
    use: function (name) {
      if (name === 'db') return Promise.resolve(db);
      if (name === 'room') return Promise.resolve(room);
      return Promise.resolve(null); // 'user': hesap yok, oyun cihaz kimliğini kullanır
    }
  });
})();
