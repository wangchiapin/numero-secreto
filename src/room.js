  /* ---------- 多人連線 ----------
     老師的電腦是主機：密碼只存在老師這台（記憶體＋本機 localStorage 供重新整理接回），永遠不寫進房間。
     numero_rooms/{代碼}：大家看得到的狀態；players/{uid}：每個學生只寫自己的名字和猜的數字（g，s＝回合序號）。 */
  const FB_CFG = { apiKey:'AIzaSyC_YSDn2OH6_GKKwCq0d8QFNl3fYXzTC60', authDomain:'memorma-24dab.firebaseapp.com', projectId:'memorma-24dab', appId:'1:806709458465:web:f0d12acb2f911f2f165560' };
  const CDN = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const HOST_KEY = 'numeroSecreto.room', ROOM_HOURS = 6, MAX = 10;
  let fb = null;
  async function connect(){
    if (fb) return fb;
    const A = await import(CDN + 'firebase-app.js'), Au = await import(CDN + 'firebase-auth.js'), F = await import(CDN + 'firebase-firestore.js');
    let app; try { app = A.initializeApp(FB_CFG, 'numeroRoom'); } catch (e) { app = A.getApp('numeroRoom'); }
    const auth = Au.getAuth(app);
    await auth.authStateReady();
    if (!auth.currentUser) await Au.signInAnonymously(auth);
    return fb = { F, db:F.getFirestore(app), uid:auth.currentUser.uid };
  }
  const roomRef = code => fb.F.doc(fb.db, 'numero_rooms', code);
  const playerRef = (code, uid) => fb.F.doc(fb.db, 'numero_rooms', code, 'players', uid);
  const esc2 = k => esc(zh(k) + (sub(k) ? ' · ' + sub(k) : ''));
  const showErr = k => { if ($('err')) $('err').textContent = zh(k) + (sub(k) ? ' · ' + sub(k) : ''); };

  /* ===== 老師（主機） ===== */
  let H = null; // {code, createdMs, expireMs, seq, phones:{uid:{name,at,g,s}}, locals:[{id,name}], unsub}
  const joinUrl = code => location.origin + location.pathname + '?room=' + code;
  function lobbyPlayers(){
    const list = cfg.teacherPlays ? [{id:'host', name:cfg.teacherName.trim() || zh('teacherName')}] : [];
    const others = Object.keys(H.phones).map(id => ({id, name:H.phones[id].name, at:H.phones[id].at})).concat(H.locals);
    return list.concat(others.sort((a, b) => a.at - b.at).map(p => ({id:p.id, name:p.name}))); // 照加入先後，超過 10 人的排不進去
  }
  const buildOrder = () => lobbyPlayers().slice(0, MAX);
  function saveHost(){
    if (!H) return;
    try { localStorage.setItem(HOST_KEY, JSON.stringify({ code:H.code, createdMs:H.createdMs, expireMs:H.expireMs, seq:H.seq, locals:H.locals, G })); } catch (e) {}
  }
  const forgetHost = () => { try { localStorage.removeItem(HOST_KEY); } catch (e) {} };
  function roomData(status){
    const boom = screen === 'boom';
    return { code:H.code, hostUid:fb.uid, status:status || (screen === 'lobby' ? 'waiting' : boom ? 'boom' : 'playing'),
      lo:G ? G.lo : cfg.min, hi:G ? G.hi : cfg.max, seq:H.seq, order:G ? G.order : [], turn:G ? G.turn : 0,
      answer:boom ? G.secret : -1, question:boom ? G.question.slice(0, 300) : '', input:cfg.input,
      createdAt:H.createdAt, expireAt:fb.F.Timestamp.fromMillis(H.expireMs) };
  }
  /* 每次畫面狀態改變就把公開的部分寫到房間 */
  function publish(status){
    if (!H) return;
    if (!status) H.seq++;
    saveHost();
    fb.F.setDoc(roomRef(H.code), roomData(status)).catch(() => showErr('netErr'));
  }
  async function openRoom(){
    const btn = $('start'); if (btn) { btn.disabled = true; btn.innerHTML = lab('opening'); }
    try {
      await connect();
      let ok = false;
      for (let i = 0; i < 6 && !ok; i++) {
        const now = Date.now();
        H = { code:String(1000 + Math.floor(Math.random() * 9000)), seq:0, phones:{}, locals:[], expireMs:now + ROOM_HOURS * 3600e3 };
        H.createdAt = fb.F.serverTimestamp();
        screen = 'lobby';
        try {
          await fb.F.setDoc(roomRef(H.code), roomData());
          const snap = await fb.F.getDoc(roomRef(H.code));
          H.createdAt = snap.data().createdAt; H.createdMs = now; ok = true;
        } catch (e) { screen = 'setup'; H = null; if (i === 5) throw e; }
      }
      /* 代碼是重複利用的：先清掉上一間房留下的學生名單 */
      try { const old = []; (await fb.F.getDocs(fb.F.collection(fb.db, 'numero_rooms', H.code, 'players'))).forEach(d => old.push(d.id));
        await Promise.all(old.map(id => fb.F.deleteDoc(playerRef(H.code, id)))); } catch (e) {}
      audio(); listenPlayers(); saveHost(); render();
    } catch (e) { H = null; screen = 'setup'; render(); showErr('netErr'); }
  }
  function listenPlayers(){
    H.unsub = fb.F.onSnapshot(fb.F.collection(fb.db, 'numero_rooms', H.code, 'players'), snap => {
      if (!H) return;
      const before = JSON.stringify(screen === 'lobby' ? lobbyPlayers() : 0);
      const phones = {};
      snap.forEach(d => { const x = d.data(); phones[d.id] = { name:String(x.name || '').slice(0, 14), at:x.joinedAt && x.joinedAt.toMillis ? x.joinedAt.toMillis() : Date.now(), g:x.g, s:x.s }; });
      H.phones = phones;
      if (screen === 'lobby') { if (JSON.stringify(lobbyPlayers()) !== before) render(); return; }
      if (screen !== 'play' || !G || !G.order) return;
      const p = phones[G.order[G.turn].id];
      if (p && p.s === H.seq) submit(p.g);
    }, () => showErr('netErr'));
  }
  function closeRoom(){
    if (!H) return;
    if (H.unsub) H.unsub();
    publish('closed'); forgetHost(); H = null;
  }
  function viewLobby(){
    const list = lobbyPlayers(), typed = cfg.mode === 'teacher' && !forcedRandom();
    const qr = qrcode(0, 'M'); qr.addData(joinUrl(H.code)); qr.make();
    return '<div class="wrap">' + topBar() + '<div class="lobby">' +
      '<div class="box sec"><h2>' + lab('scan') + '</h2><div class="qr">' + qr.createSvgTag({cellSize:4, margin:0, scalable:true}) + '</div><h2 style="margin:8px 0 0;text-align:center">' + lab('code') + '</h2><div class="bigcode" id="roomCode">' + H.code + '</div><div class="url" id="joinUrl">' + esc(joinUrl(H.code)) + '</div></div>' +
      '<div class="box sec"><h2>' + lab('joined') + '<span id="joinedCount">' + Math.min(list.length, MAX) + '/' + MAX + '</span></h2><div class="chips">' +
        list.slice(0, MAX).map(p => '<span class="chip">' + esc(p.name) + (p.id === 'host' ? '' : '<button data-kick="' + esc(p.id) + '" aria-label="' + esc(zh('remove') + ' ' + p.name) + '">✕</button>') + '</span>').join('') + '</div>' +
        '<h2>' + lab('addName') + '</h2><div class="row"><input id="localName" maxlength="14"><button id="addLocal"' + (list.length >= MAX ? ' disabled' : '') + '>' + lab('add') + '</button></div>' +
        '<h2 style="margin-top:10px">' + lab('inputMode') + '</h2><div class="row">' + opt('data-input="buttons"', cfg.input==='buttons', 'btns') + opt('data-input="keyboard"', cfg.input==='keyboard', 'kbd') + '</div>' +
        (typed ? '<h2 style="margin-top:10px">' + lab('secret') + '</h2><div class="row">' + secretInput() + '</div>' : '') +
        '<div class="err" id="err" role="alert"></div><div class="row"><button class="go" id="begin">' + lab('start') + '</button><button id="home">' + lab('back') + '</button></div></div></div>' + COPY + '</div>';
  }
  function bindLobby(){
    document.querySelectorAll('[data-input]').forEach(b => b.onclick = () => { cfg.input = b.dataset.input; save(); render(); publish(); });
    document.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => {
      const id = b.dataset.kick;
      if (H.phones[id]) { delete H.phones[id]; fb.F.deleteDoc(playerRef(H.code, id)).catch(() => showErr('netErr')); }
      H.locals = H.locals.filter(p => p.id !== id); saveHost(); render();
    });
    const add = () => {
      const name = $('localName').value.trim(); if (!name || lobbyPlayers().length >= MAX) return;
      H.locals.push({id:'local-' + Date.now() + '-' + H.locals.length, name, at:Date.now()}); saveHost(); render(); $('localName').focus();
    };
    on('addLocal', add);
    $('localName').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) add(); };
    bindSecret(beginRoom);
    on('begin', beginRoom);
    on('home', () => { const b = $('home'); if (!b.dataset.sure && lobbyPlayers().some(p => p.id !== 'host')) { b.dataset.sure = '1'; b.innerHTML = lab('again2'); return; } closeRoom(); screen = 'setup'; render(); });
  }
  function beginRoom(){
    const order = buildOrder();
    if (order.length < 2) { showErr('need2'); return; }
    let secret = randomSecret(cfg.min, cfg.max);
    if (cfg.mode === 'teacher' && !forcedRandom()) {
      secret = toInt(secretDraft);
      if (!(secret > cfg.min && secret < cfg.max)) { showErr('errSecret'); return; }
    }
    secretDraft = '';
    begin(secret, 0, order);
  }
  /* 老師重新整理：接回原本的房間 */
  async function resumeHost(){
    let s = null;
    try { s = JSON.parse(localStorage.getItem(HOST_KEY) || 'null'); } catch (e) {}
    if (!s || !(s.expireMs > Date.now())) return;
    try {
      await connect();
      const snap = await fb.F.getDoc(roomRef(s.code)), r = snap.exists() && snap.data();
      if (!r || r.hostUid !== fb.uid || r.status === 'closed') { forgetHost(); return; }
      if (screen !== 'setup' || H) return;
      H = { code:s.code, createdMs:s.createdMs, expireMs:s.expireMs, createdAt:r.createdAt, seq:Math.max(s.seq, r.seq), phones:{}, locals:s.locals || [] };
      G = s.G || null; cfg.play = 'multi';
      if (G) { cfg.min = G.min; cfg.max = G.max; }
      screen = !G ? 'lobby' : r.status === 'boom' ? 'boom' : 'play';
      listenPlayers(); render();
    } catch (e) {}
  }

  /* ===== 學生 ===== */
  let S = null; // {step:'form'|'in'|'closed', code, name, room, me, typed, sentSeq, unsubs}
  const NAME_KEY = 'numeroSecreto.student';
  function studentMode(){
    const code = (new URLSearchParams(location.search).get('room') || '').replace(/\D/g, '').slice(0, 4);
    let name = ''; try { name = localStorage.getItem(NAME_KEY) || ''; } catch (e) {}
    S = { step:'form', code, name, room:null, typed:'', sentSeq:-1, err:'', unsubs:[] };
    screen = 'student'; render();
    if (code.length === 4) rejoin();
  }
  /* 已經加入過（重新整理、手機睡著）就直接回到房間 */
  async function rejoin(){
    try {
      await connect();
      const p = await fb.F.getDoc(playerRef(S.code, fb.uid));
      const r = await fb.F.getDoc(roomRef(S.code));
      if (p.exists() && r.exists() && r.data().status !== 'closed' && S.step === 'form') { S.name = p.data().name; listenRoom(); }
    } catch (e) {}
  }
  async function join(){
    const code = $('jcode').value.replace(/\D/g, ''), name = $('jname').value.trim().slice(0, 14);
    S.code = code; S.name = name;
    if (!name) { $('jname').focus(); return; }
    try {
      await connect();
      const r = code.length === 4 && await fb.F.getDoc(roomRef(code));
      const room = r && r.exists() && r.data();
      if (!room || room.status === 'closed' || room.expireAt.toMillis() < Date.now()) { showErr('noRoom'); return; }
      try { localStorage.setItem(NAME_KEY, name); } catch (e) {}
      const mine = await fb.F.getDoc(playerRef(code, fb.uid));
      await fb.F.setDoc(playerRef(code, fb.uid), { name, joinedAt:mine.exists() ? mine.data().joinedAt : fb.F.serverTimestamp(), g:-1, s:-1 });
      listenRoom();
    } catch (e) { showErr('netErr'); }
  }
  function listenRoom(){
    S.step = 'in'; S.room = null;
    let boomed = false;
    S.unsubs.push(fb.F.onSnapshot(roomRef(S.code), snap => {
      const r = snap.exists() && snap.data();
      if (!r || r.status === 'closed') { endStudent('closed'); return; }
      const old = S.room;
      if (old && old.seq === r.seq && old.status === r.status && old.question === r.question && old.input === r.input) return;
      if (!old || old.seq !== r.seq) S.typed = '';
      S.room = r; render();
      if (r.status === 'boom' && !boomed) explode();
      if (r.status !== 'boom' && boomed) stopFx();
      boomed = r.status === 'boom';
    }, () => showErr('netErr')));
    let seen = false;
    S.unsubs.push(fb.F.onSnapshot(playerRef(S.code, fb.uid), snap => {
      if (snap.exists()) seen = true;
      else if (seen) endStudent('form'); // 被老師移除
    }, () => {}));
    render();
  }
  function endStudent(step){
    S.unsubs.forEach(u => u()); S.unsubs = []; S.room = null; S.step = step; stopFx(); render();
  }
  /* 中文數字 → 數字：只收寫法完全正確的（二百、兩百都可以；一百五這種省略不收） */
  let cnMap = null;
  function parseCn(text){
    const t = String(text).replace(/[\s，。,.]/g, '').replace(/两/g, '兩').replace(/万/g, '萬').replace(/〇/g, '零');
    if (/[0-9０-９]/.test(t)) return { err:'useCn' };
    if (/兩(?![百千萬])/.test(t)) return { err:'notNum' };
    if (!cnMap) { cnMap = new Map(); for (let n = 0; n <= 99999; n++) cnMap.set(numberToChinese(n).replace(/兩/g, '二'), n); }
    const n = cnMap.get(t.replace(/兩/g, '二'));
    return n === undefined ? { err:'notNum' } : { n };
  }
  const KEYS = ['一','二','三','四','五','六','七','八','九','零','十','百','千','萬','兩'];
  function viewStudent(){
    const head = '<div class="wrap">' + topBar() + '<div class="stu">';
    const tail = '</div>' + COPY + '</div>';
    if (S.step !== 'in') return head + '<div class="box sec">' + (S.step === 'closed' ? '<h2>' + lab('closed') + '</h2>' : '') +
      '<h2>' + lab('code') + '</h2><input id="jcode" inputmode="numeric" maxlength="4" value="' + esc(S.code) + '"><h2 style="margin-top:10px">' + lab('yourName') + '</h2><input id="jname" maxlength="14" value="' + esc(S.name) + '">' +
      '<div class="err" id="err" role="alert"></div><button class="go" id="join">' + lab('join') + '</button></div>' + tail;
    const r = S.room;
    const me = '<div>' + esc(S.name) + '　·　' + S.code + '</div>';
    if (!r) return head + me + '<div class="box">…</div>' + tail;
    const ids = r.order.map(p => p.id), inGame = ids.includes(fb.uid);
    if (r.status === 'waiting') return head + me + '<div class="box turn" id="wait">' + lab('waitStart') + '</div>' + tail;
    const who = r.order[r.turn], mine = who && who.id === fb.uid;
    const cn = n => esc(cnNum(n));
    const line = (cls, f) => '<div class="pyline">' + [r.lo, r.hi].map(n => '<span class="py ' + cls + '">' + f(n) + '</span>').join('<i>–</i>') + '</div>';
    const lines = (Settings.phon === 'pinyin' || Settings.phon === 'both' ? line('pinyin', sylOf) : '') + (Settings.phon === 'zhuyin' || Settings.phon === 'both' ? line('zhuyin', zyOf) : '');
    if (r.status === 'boom') return head + me + '<div class="boom"><div class="title" id="loser">' + esc(who.name + ' ' + zh('boom')) + '</div><div class="who">' + lab('was') + '</div><div class="n" id="answer">' + r.answer + '</div><div class="zh">' + cn(r.answer) + '</div></div>' +
      (r.question ? '<div class="box" id="punish"><div style="color:#ffd23f">' + lab('punish') + '</div><div class="q">' + esc(r.question) + '</div></div>' : '') + tail;
    const range = '<div class="box"><div class="nums"><b id="lo">' + r.lo + '</b><span>' + esc(zh('to')) + '</span><b id="hi">' + r.hi + '</b></div><div class="zh" id="cn">' + cn(r.lo) + ' ' + esc(zh('to')) + ' ' + cn(r.hi) + '</div>' +
      lines + '</div>';
    const turn = '<div class="turn' + (mine ? ' me' : '') + '" id="turn">' + (mine ? lab('yourTurn') : esc(zh('turnOf') + ' ' + who.name) + (sub('turnOf') ? '<small>' + esc(sub('turnOf') + ' ' + who.name) + '</small>' : '')) + '</div>';
    let pad = '';
    if (!inGame) pad = '<div class="box" id="waitNext">' + lab(r.order.length >= MAX ? 'full' : 'waitNext') + '</div>';
    else if (mine) pad = S.sentSeq === r.seq ? '<div class="box">' + lab('sent') + '</div>'
      : (r.input === 'keyboard'
          ? '<input id="cnin" autocomplete="off" lang="zh-Hant" value="' + esc(S.typed) + '">'
          : '<div class="typed" id="typed">' + esc(Z(S.typed)) + '</div><div class="keys">' + KEYS.map(k => '<button data-k="' + k + '">' + Z(k) + '</button>').join('') + '</div>') +
        '<div class="err" id="err" role="alert"></div><div class="row" style="justify-content:center">' + (r.input === 'keyboard' ? '' : '<button id="delKey">⌫ ' + lab('del') + '</button>') + '<button class="go" id="send">' + lab('fire') + '</button></div>';
    return head + me + turn + range + pad + tail;
  }
  function bindStudent(){
    if (S.step !== 'in') {
      on('join', join);
      ['jcode','jname'].forEach(id => { $(id).oninput = () => S[id === 'jcode' ? 'code' : 'name'] = $(id).value; $(id).onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) join(); }; });
      return;
    }
    document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (S.typed.length < 12) S.typed += b.dataset.k; $('typed').textContent = Z(S.typed); $('err').textContent = ''; });
    on('delKey', () => { S.typed = S.typed.slice(0, -1); $('typed').textContent = Z(S.typed); $('err').textContent = ''; });
    on('send', send);
    if ($('cnin')) {
      $('cnin').oninput = () => { S.typed = $('cnin').value; $('err').textContent = ''; };
      $('cnin').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) send(); };
    }
  }
  async function send(){
    const r = S.room, p = parseCn($('cnin') ? $('cnin').value : S.typed);
    if (p.err) { showErr(p.err); return; }
    if (!(p.n > r.lo && p.n < r.hi)) { showErr('errGuess'); return; }
    S.sentSeq = r.seq; render();
    try {
      const mine = await fb.F.getDoc(playerRef(S.code, fb.uid));
      await fb.F.setDoc(playerRef(S.code, fb.uid), { name:mine.data().name, joinedAt:mine.data().joinedAt, g:p.n, s:r.seq });
    } catch (e) { S.sentSeq = -1; render(); showErr('netErr'); }
  }

  function boot(){
    if (new URLSearchParams(location.search).has('room')) { studentMode(); return; }
    render(); resumeHost();
  }
