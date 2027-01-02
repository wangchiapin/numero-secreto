  /* 介面文字：[中文, 西文, 英文] */
  const T = {
    title:['終極密碼','Número secreto','Secret number'],
    secret:['密碼','Número secreto','Secret number'],
    random:['電腦隨機','Al azar','Random'], teacher:['老師輸入','Lo pone el profe','Teacher types it'],
    secretPh:['輸入密碼','Escribe el número secreto','Type the secret number'],
    range:['數字範圍','Rango de números','Number range'],
    players:['玩家','Jugadores','Players'], player:['玩家','Jugador','Player'],
    punish:['懲罰題','Castigo','Penalty'], on:['開啟','Sí','On'], off:['關閉','No','Off'],
    punishHint:['一行一題，可以自己改','Una pregunta por línea','One question per line'],
    start:['開始','Empezar','Start'], settings:['語言設定','Idioma','Language'],
    to:['到','a','to'],
    say:['▶ 念範圍','Escuchar','Listen'], danger:['危險度','Peligro','Danger'],
    turn:['換你了','Te toca','Your turn'], guessPh:['輸入數字，按 Enter','Escribe el número','Type the number'],
    fire:['輸入','Enviar','Send'], undo:['↶ 上一步','Deshacer','Undo'], home:['遊戲設定','Ajustes','Settings'], back:['← 回上一頁','Volver','Back'],
    bgm:['背景音','Música de fondo','Background music'],
    boom:['爆炸！','¡BOOM!','BOOM!'], was:['密碼是','El número era','The number was'],
    next:['換一題','Otra pregunta','Another one'], again:['再玩一次','Jugar de nuevo','Play again'],
    errRange:['範圍要是 0～99999 的整數，而且大的要比小的至少多 2','El rango no es válido','Invalid range'],
    errSecret:['密碼要在範圍中間，不能等於頭尾','El número secreto debe estar dentro del rango','The secret must be inside the range'],
    errGuess:['要輸入範圍中間的整數（不含頭尾）','Debe estar entre los dos números','It must be between the two numbers'],
    script:['字體','Caracteres','Characters'], lang:['語言','Idioma','Language'], phon:['拼音／注音','Pinyin / Zhuyin','Pinyin / Zhuyin'], rate:['語速','Velocidad','Voice speed'],
    trad:['繁體','Tradicional','Traditional'], simp:['簡體','Simplificado','Simplified'],
    es:['中＋西','Español','Spanish'], en:['中＋英','Inglés','English'], zh:['只有中文','Solo chino','Chinese only'],
    pinyin:['拼音','Pinyin','Pinyin'], zhuyin:['注音','Zhuyin','Zhuyin'], both:['兩者','Ambos','Both'], none:['關閉','Ninguno','Off'],
    mode:['玩法','Modo de juego','Mode'], solo:['單機','En una pantalla','One screen'], multi:['多人連線','En línea','Online'],
    tplays:['老師也下場玩','El profe también juega','Teacher plays too'], tname:['老師的名字','Nombre del profe','Teacher name'], teacherName:['老師','Profe','Teacher'],
    tplaysHint:['老師要玩的時候，密碼固定電腦隨機','Si el profe juega, el número es al azar','The number is random when the teacher plays'],
    inputMode:['學生怎麼輸入','Cómo escriben','How students type'], btns:['按字的按鈕','Botones','Buttons'], kbd:['手機中文鍵盤','Teclado chino','Chinese keyboard'],
    open:['開房間','Crear sala','Create room'], opening:['開房間中…','Creando sala…','Creating room…'],
    scan:['掃 QR code 加入','Escanea para entrar','Scan to join'], code:['房間代碼','Código de sala','Room code'],
    joined:['已加入','Ya entraron','Joined'], addName:['沒手機的人','Sin celular','No phone'], add:['加入','Añadir','Add'], remove:['移除','Quitar','Remove'],
    need2:['至少要 2 個玩家','Se necesitan 2 jugadores','Need at least 2 players'], close:['結束房間','Cerrar sala','Close room'], again2:['再按一次結束','Toca otra vez','Tap again'],
    skip:['跳過','Saltar','Skip'], studentJoin:['我是學生，加入房間','Soy alumno, entrar','I am a student, join'],
    yourName:['你的名字','Tu nombre','Your name'], join:['加入房間','Entrar','Join'],
    waitStart:['等老師開始','Espera al profe','Waiting for the teacher'], waitNext:['下一局就輪得到你','Juegas la próxima ronda','You play next round'],
    full:['房間滿了（10 人）','La sala está llena','The room is full'], noRoom:['找不到這個房間','No existe esa sala','Room not found'],
    closed:['老師結束了房間','El profe cerró la sala','The room was closed'], netErr:['連不上房間，請再試一次','Error de conexión','Connection error'],
    yourTurn:['換你了！','¡Te toca!','Your turn!'], turnOf:['輪到','Turno de','Turn:'], sent:['送出了…','Enviado…','Sent…'],
    useCn:['要用中文字，不能打數字','Escribe en chino, sin cifras','Use Chinese characters, not digits'],
    notNum:['這不是正確的中文數字','No es un número correcto','Not a correct number'], del:['刪除','Borrar','Delete'],
    slow:['慢','Lento','Slow'], normal:['普通','Normal','Normal'], fast:['快','Rápido','Fast'], done:['完成','Listo','Done']
  };
  /* 簡體：只換介面用到的字（台灣用字），老師自己打的字不動 */
  const T2S = {'終':'终','極':'极','碼':'码','電':'电','腦':'脑','機':'机','師':'师','輸':'输','數':'数','範':'范','圍':'围','懲':'惩','罰':'罚','題':'题','開':'开','啟':'启','關':'关','閉':'闭','個':'个','語':'语','設':'设','險':'险','換':'换','發':'发','會':'会','個':'个','這':'这','裡':'里','萬':'万','兩':'两','頭':'头','體':'体','簡':'简','聲':'声','為':'为','麼':'么','說':'说','寫':'写','對':'对','過':'过','還':'还','樣':'样','戲':'戏','單':'单','機':'机','連':'连','線':'线','鍵':'键','盤':'盘','掃':'扫','間':'间','沒':'没','邊':'边','結':'结','條':'条','裝':'装','滿':'满','網':'网','個':'个','確':'确','刪':'删','兩':'两','與':'与','當':'当','場':'场','應':'应','們':'们','歡':'欢','學':'学','從':'从','來':'来','點':'点','錯':'错','請':'请','問':'问','幾':'几','種':'种','時':'时','當':'当'};
  const Z = x => Settings.script === 'simp' ? String(x).replace(/./g, c => T2S[c] || c) : String(x);
  const sub = k => Settings.lang === 'zh' ? '' : T[k][Settings.lang === 'en' ? 2 : 1];
  const zh = k => Z(T[k][0]);
  const lab = k => esc(zh(k)) + (sub(k) ? '<small>' + esc(sub(k)) + '</small>' : '');
  const esc = x => String(x).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const $ = id => document.getElementById(id);

  const DEFAULT_Q = ['用「因為…所以…」造一個句子','用中文說你今天做了什麼','用中文說三種水果','問老師一個問題','用「比」造一個句子','用中文從十倒數到一'];
  const PRESETS = [[1,10],[1,100],[1,1000],[1,10000]];
  const KEY = 'numeroSecreto.setup';
  const cfg = { mode:'random', min:1, max:100, count:3, names:[], punish:false, bgm:true, play:'solo', teacherPlays:false, teacherName:'', input:'buttons', questions:DEFAULT_Q.join('\n') };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (s.mode === 'teacher') cfg.mode = 'teacher';
    if (validRange(s.min, s.max)) { cfg.min = s.min; cfg.max = s.max; }
    if (s.count >= 2 && s.count <= 10) cfg.count = Math.floor(s.count);
    if (Array.isArray(s.names)) cfg.names = s.names.slice(0, 10).map(x => String(x || '').slice(0, 20));
    cfg.punish = s.punish === true;
    cfg.bgm = s.bgm !== false;
    if (s.play === 'multi') cfg.play = 'multi';
    cfg.teacherPlays = s.teacherPlays === true;
    if (typeof s.teacherName === 'string') cfg.teacherName = s.teacherName.slice(0, 14);
    if (s.input === 'keyboard') cfg.input = 'keyboard';
    if (typeof s.questions === 'string') cfg.questions = s.questions.slice(0, 4000);
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (e) {} };

  let screen = 'setup', G = null, secretDraft = '';
  function validRange(a, b){ return Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b <= 99999 && b - a >= 2; }
  const toInt = v => /^\s*\d+\s*$/.test(v) ? Number(v) : NaN;
  const defName = i => (cfg.names[i] || '').trim() || (zh('player') + ' ' + (i + 1));
  const nameOf = i => G.order ? G.order[i].name : defName(i);
  const countOf = () => G.order ? G.order.length : cfg.count;
  const forcedRandom = () => cfg.play === 'multi' && cfg.teacherPlays;

  /* ---------- 聲音 ---------- */
  let ac = null;
  function audio(){ try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} return ac; }
  function tone(f, t, d, v){
    const a = audio(); if (!a) return;
    try { const o = a.createOscillator(), g = a.createGain(), s = a.currentTime + t; o.type = 'square'; o.frequency.setValueAtTime(f, s);
      g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g); g.connect(a.destination); o.start(s); o.stop(s + d); } catch (e) {}
  }
  function boomSound(){
    const a = audio(); if (!a) return;
    try { const n = a.createBuffer(1, a.sampleRate * 1.2, a.sampleRate), d = n.getChannelData(0); let h = 0;
      for (let i = 0; i < d.length; i++) { if (i % 14 === 0) h = Math.random() * 2 - 1; d[i] = h * Math.pow(1 - i / d.length, 2); }
      const s = a.createBufferSource(), g = a.createGain(); g.gain.value = .5; s.buffer = n; s.connect(g); g.connect(a.destination); s.start(); } catch (e) {}
    [220,165,110,70].forEach((f, i) => tone(f, i * .09, .2, .12));
  }
  /* 背景音：只在猜數字畫面播；心跳＋滴答，危險度越高越快；念數字時變小聲 */
  let beatAt = 0, beatNo = 0, duckUntil = 0;
  function note(type, f0, f1, at, dur, vol){
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + dur);
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.001, at + dur);
    o.connect(g); g.connect(ac.destination); o.start(at); o.stop(at + dur);
  }
  setInterval(() => {
    if (!cfg.bgm || screen !== 'play' || !ac || ac.state !== 'running' || document.hidden) { beatAt = 0; return; }
    const now = ac.currentTime; if (beatAt > now + .15) return;
    const at = Math.max(beatAt, now + .02), gap = .55 - dangerLevel() * .03, v = Date.now() < duckUntil ? .2 : 1;
    try {
      if (beatNo % 2 === 0) { note('triangle', 130, 50, at, .16, .22 * v); note('triangle', 110, 45, at + gap * .35, .14, .16 * v); }
      note('square', beatNo % 4 === 3 ? 1500 : 2000, 1200, at + gap * .7, .03, .025 * v);
    } catch (e) {}
    beatNo++; beatAt = at + gap;
  }, 60);
  function speak(text){
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text), vs = speechSynthesis.getVoices() || [];
    const ok = v => !/^(yue|zh[-_]hk)/i.test(v.lang);
    const v = vs.find(v => /^(zh|cmn)[-_]tw/i.test(v.lang)) || vs.find(v => /^(zh|cmn)/i.test(v.lang) && ok(v));
    u.lang = 'zh-TW'; if (v) u.voice = v; u.rate = RATE_VALUE[Settings.rate];
    duckUntil = Date.now() + 800 + text.length * 450; u.onend = () => duckUntil = 0;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  /* ---------- 像素畫面 ---------- */
  const painter = c => ({
    R(x, y, w, h, f){ c.fillStyle = f; c.fillRect(x, y, w, h); },
    D(x, y, r, f){ c.fillStyle = f; for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j)); c.fillRect(x - w, y + j, 2 * w + 1, 1); } }
  });
  (function drawBg(){
    const {R, D} = painter($('bg').getContext('2d'));
    R(0,0,320,180,'#171a36'); R(0,60,320,60,'#232450'); R(0,100,320,50,'#39305e');
    for (let i = 0; i < 60; i++) R((i*83)%320, (i*37)%90, 1, 1, i%4 ? '#8d93c9' : '#fff');
    D(285,38,11,'#f6e7b0'); D(281,35,11,'#171a36');
    for (let i = 0; i < 14; i++) { const x = i*24, h = 20+(i*29)%38; R(x,150-h,20,h,'#211b3d'); for (let a = 3; a < 17; a += 5) for (let b = 4; b < h-4; b += 7) if ((a*b+i)%3 === 0) R(x+a,150-h+b,2,2,'#e9b85a'); }
    R(0,150,320,30,'#4a3b35'); R(0,150,320,3,'#d9a05b');
    for (let x = 0; x < 320; x += 20) { R(x,156,18,10,'#6b5248'); R(x+10,168,18,10,'#6b5248'); R(x+2,158,2,2,'#d9a05b'); }
  })();
  const BOT = ["........o.......","........k.......","....kkkkkkkk....","...kyyyyyyyyk...","..kyyyyyyyyyyk..","..kykkkkkkkkyk..","..kykwwwtwwkyk..","..kykwwtttwkyk..","..kykkkkkkkkyk..","...kyyyyyyyyk...","....kkggggkk....","..kkyygggyyykk..","..kk.kyyyyk.kk..",".....kk..kk.....","....kkk..kkk...."];
  const PAL = {k:'#1a1423',y:'#f2a93b',w:'#e8f6f4',t:'#20b2a6',g:'#7d6b8f',o:'#ff5d5d'};
  let tick = 0;
  function drawBomb(){
    const cv = $('bomb'); if (!cv) return;
    const c = cv.getContext('2d'), {R, D} = painter(c); c.clearRect(0,0,cv.width,cv.height);
    D(34,52,24,'#08060d'); D(34,52,22,'#3a3550'); D(26,43,5,'#8f88ad'); R(42,23,12,9,'#8f88ad');
    /* 引信：危險度越高越短 */
    const fuse = [[50,21],[52,18],[55,16],[58,15],[61,16],[63,19],[65,22]];
    const len = Math.max(2, fuse.length - Math.floor(dangerLevel() / 2));
    fuse.slice(0, len).forEach(p => R(p[0],p[1],3,3,'#c98d55'));
    const [fx, fy] = fuse[len - 1], big = tick % 2;
    D(fx+2,fy-1,big?4:3,'#ff7a2a'); D(fx+2,fy-1,big?2:1,'#ffe98a');
    (big ? [[-7,0],[7,0],[0,-7],[5,5],[-5,-5],[5,-5]] : [[-5,-3],[5,3],[-2,6],[2,-6]]).forEach(p => R(fx+2+p[0],fy-1+p[1],2,2,'#ffd23f'));
  }
  setInterval(() => { tick++; drawBomb(); }, 220);

  /* ---------- 小機器人：在黑框裡隨機走（走在文字後面）；打字時停下來冒紅色驚嘆號 ---------- */
  /* x、y 是黑框可走範圍的比例 0～1，重畫畫面、改視窗大小都接得上 */
  const bot = { x:.62, y:.15, tx:.62, ty:.15, rest:0, face:1, step:0, last:0 };
  const LEGS = [".....gg..gg.....","....ggg..ggg...."], WALK = ["....gg....gg....","...ggg....ggg..."];
  function drawBot(cv, walking, alert){
    const c = cv.getContext('2d'), {R} = painter(c); c.clearRect(0,0,cv.width,cv.height);
    const rows = walking && bot.step % 2 ? BOT.slice(0, -2).concat(WALK) : BOT.slice(0, -2).concat(LEGS);
    rows.forEach((l, j) => [...l].forEach((ch, i) => { if (PAL[ch]) R((3 + (bot.face < 0 ? 15 - i : i))*2, (3+j)*2, 2, 2, PAL[ch]); }));
    if (alert) { R(37,2,6,12,'#ff2d2d'); R(37,18,6,6,'#ff2d2d'); } /* 頭右邊的紅色「！」 */
  }
  function moveBot(now){
    requestAnimationFrame(moveBot);
    const dt = Math.min(.05, (now - bot.last) / 1000 || 0); bot.last = now;
    const cv = $('robo'); if (!cv) return;
    const W = Math.max(0, cv.parentNode.clientWidth - cv.offsetWidth), H = Math.max(0, cv.parentNode.clientHeight - cv.offsetHeight);
    const alert = !!($('guess') && $('guess').value.trim());
    let walking = false;
    if (!alert) {
      if (bot.rest > 0) bot.rest -= dt;
      else {
        const dx = (bot.tx - bot.x) * W, dy = (bot.ty - bot.y) * H, dist = Math.hypot(dx, dy), go = 90 * dt;
        if (dist <= go) { bot.x = bot.tx; bot.y = bot.ty; bot.tx = Math.random(); bot.ty = Math.random(); bot.rest = Math.random() * 1.2; }
        else { bot.x += (bot.tx - bot.x) * go / dist; bot.y += (bot.ty - bot.y) * go / dist; if (Math.abs(dx) > 4) bot.face = dx < 0 ? -1 : 1; walking = true; }
      }
    }
    bot.step = walking ? Math.floor(now / 180) : 0;
    cv.style.transform = 'translate(' + Math.round(bot.x * W) + 'px,' + Math.round(bot.y * H) + 'px)';
    cv.dataset.alert = alert ? '1' : '0';
    drawBot(cv, walking, alert);
  }
  requestAnimationFrame(moveBot);

  /* ---------- 爆炸特效 ---------- */
  let raf = 0;
  function stopFx(){ cancelAnimationFrame(raf); $('fx').getContext('2d').clearRect(0,0,320,180); $('app').classList.remove('shake'); }
  function explode(){
    stopFx();
    const c = $('fx').getContext('2d'), {R, D} = painter(c);
    const bits = Array.from({length:150}, () => { const a = Math.random()*6.283, v = 1 + Math.random()*5;
      return { x:160, y:80, vx:Math.cos(a)*v, vy:Math.sin(a)*v*.75-1, s:2+(Math.random()*3|0), c:['#ffd23f','#ff7a2a','#fff1c4','#3a3550','#a8322f'][Math.random()*5|0] }; });
    let f = 0;
    (function step(){
      c.clearRect(0,0,320,180); f++;
      const r = Math.min(62, f*6), fade = Math.max(0, 1 - Math.max(0, f-22)/40);
      c.globalAlpha = fade * .92;
      [[1,'#a8322f',18],[.77,'#f2712b',15],[.52,'#ffb52e',12]].forEach(([k,col,n]) => { const rr = Math.round(r*k);
        for (let i = 0; i < n; i++) { const a = i/n*6.283 + f*.02; D(Math.round(160+Math.cos(a)*rr*1.6), Math.round(80+Math.sin(a)*rr*.85), Math.max(1,Math.round(rr*.34)), col); }
        D(160,80,rr,col); });
      c.globalAlpha = Math.max(0, 1 - f/100);
      bits.forEach(b => { b.x += b.vx; b.y += b.vy; b.vy += .09; b.vx *= .98; R(Math.round(b.x), Math.round(b.y), b.s, b.s, b.c); });
      c.globalAlpha = 1;
      if (f < 100) raf = requestAnimationFrame(step); else c.clearRect(0,0,320,180);
    })();
    const app = $('app'); void app.offsetWidth; app.classList.add('shake');
    boomSound();
  }

  /* ---------- 畫面 ---------- */
  const topBar = () => '<div class="top"><h1>' + esc(zh('title')) + (sub('title') ? '<small>' + esc(sub('title')) + '</small>' : '') + '</h1><button id="btnSet">⚙ ' + lab('settings') + '</button></div>';
  const opt = (id, on, k, extra) => '<button ' + id + ' class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + (extra || lab(k)) + '</button>';

  const COPY = '<div class="copy">© 2026 @cadadiaunosminutos_ben_chino ｜ 保留所有權利 / Todos los derechos reservados</div>';
  function viewSetup(){
    const multi = cfg.play === 'multi', typed = cfg.mode === 'teacher' && !forcedRandom();
    return '<div class="wrap">' + topBar() +
      '<div class="box sec modebox"><h2>' + lab('mode') + '</h2><div class="row">' + opt('data-play="solo"', !multi, 'solo') + opt('data-play="multi"', multi, 'multi') +
        (multi ? '' : '<button id="asStudent">' + lab('studentJoin') + '</button>') + '</div></div><div class="grid">' +
      '<div class="box sec"><h2>' + lab('secret') + '</h2><div class="row">' + opt('data-mode="random"', !typed, 'random') + opt('data-mode="teacher"' + (forcedRandom() ? ' disabled' : ''), typed, 'teacher') + '</div>' +
        (forcedRandom() ? '<small>' + esc(zh('tplaysHint') + (sub('tplaysHint') ? ' · ' + sub('tplaysHint') : '')) + '</small>' : '') +
        (typed && !multi ? '<div class="row" style="margin-top:8px">' + secretInput() + '</div>' : '') + '</div>' +
      '<div class="box sec"><h2>' + lab('range') + '</h2><div class="row">' + PRESETS.map(p => opt('data-preset="' + p.join('-') + '"', cfg.min===p[0] && cfg.max===p[1], '', p[0] + '–' + p[1])).join('') + '</div>' +
        '<div class="row" style="margin-top:8px"><input id="min" class="num" inputmode="numeric" value="' + cfg.min + '"><span>' + esc(zh('to')) + '</span><input id="max" class="num" inputmode="numeric" value="' + cfg.max + '"></div></div>' +
      (multi
        ? '<div class="box sec"><h2>' + lab('tplays') + '</h2><div class="row">' + opt('data-tplays="0"', !cfg.teacherPlays, 'off') + opt('data-tplays="1"', cfg.teacherPlays, 'on') + '</div>' +
            (cfg.teacherPlays ? '<div class="row" style="margin-top:8px"><input id="tname" maxlength="14" placeholder="' + esc(zh('tname')) + '" value="' + esc(cfg.teacherName) + '"></div>' : '') +
            '<h2 style="margin-top:10px">' + lab('inputMode') + '</h2><div class="row">' + opt('data-input="buttons"', cfg.input==='buttons', 'btns') + opt('data-input="keyboard"', cfg.input==='keyboard', 'kbd') + '</div></div>'
        : '<div class="box sec"><h2>' + lab('players') + '</h2><div class="row"><button id="minus"' + (cfg.count<=2?' disabled':'') + '>－</button><b id="count" style="font-size:26px">' + cfg.count + '</b><button id="plus"' + (cfg.count>=10?' disabled':'') + '>＋</button></div><div id="names">' +
            Array.from({length:cfg.count}, (_, i) => '<input data-name="' + i + '" maxlength="20" placeholder="' + esc(zh('player') + ' ' + (i+1)) + '" value="' + esc(cfg.names[i] || '') + '">').join('') + '</div></div>') +
      '<div class="box sec"><h2>' + lab('punish') + '</h2><div class="row">' + opt('data-punish="0"', !cfg.punish, 'off') + opt('data-punish="1"', cfg.punish, 'on') + '</div>' +
        (cfg.punish ? '<textarea id="questions" aria-label="' + esc(zh('punishHint')) + '">' + esc(cfg.questions) + '</textarea><small>' + esc(zh('punishHint') + (sub('punishHint') ? ' · ' + sub('punishHint') : '')) + '</small>' : '') + '</div></div>' +
      '<div class="err" id="err" role="alert"></div><div class="center"><button class="go" id="start">' + lab(multi ? 'open' : 'start') + '</button></div>' +
      COPY + '</div>';
  }
  const secretInput = () => '<input id="secret" class="mask" inputmode="numeric" autocomplete="off" placeholder="' + esc(zh('secretPh')) + '" value="' + esc(secretDraft) + '">';
  function bindSecret(enter){
    if (!$('secret')) return;
    if (!(window.CSS && CSS.supports('-webkit-text-security', 'disc'))) $('secret').type = 'password';
    $('secret').oninput = () => secretDraft = $('secret').value;
    $('secret').onkeydown = e => { if (e.key === 'Enter') enter(); };
  }

  function dangerLevel(){
    if (!G) return 0;
    const span = G.max - G.min - 2;
    return span <= 0 ? 10 : Math.max(0, Math.min(10, Math.round(10 * (1 - (G.hi - G.lo - 2) / span))));
  }
  const cnNum = n => Z(numberToChinese(n));
  const sylOf = n => numberToSyllables(n).join('');
  const zyOf = n => numberToSyllables(n).map(x => ZY.one(x)).join(' ');
  function phon(){
    let h = '';
    if (Settings.phon === 'pinyin' || Settings.phon === 'both') h += '<div class="py pinyin">' + sylOf(G.lo) + '　dào　' + sylOf(G.hi) + '</div>';
    if (Settings.phon === 'zhuyin' || Settings.phon === 'both') h += '<div class="py zhuyin">' + zyOf(G.lo) + '　ㄉㄠˋ　' + zyOf(G.hi) + '</div>';
    return h;
  }
  function viewPlay(){
    const d = dangerLevel();
    return '<div class="wrap">' + topBar() + '<div class="stage"><div class="left"><div id="players">' +
      Array.from({length:countOf()}, (_, i) => '<div class="p' + (i===G.turn?' on':'') + '">' + esc(nameOf(i)) + '<small>' + esc(zh('turn') + (sub('turn') ? ' ' + sub('turn') : '')) + '</small></div>').join('') + '</div><button id="say">' + lab('say') + '</button></div>' +
      '<div class="main"><div class="range box"><canvas id="robo" width="44" height="36" aria-hidden="true"></canvas><div class="side"><div id="danger">' + esc(zh('danger')) + ' ' + '▮'.repeat(d) + '<i>' + '▮'.repeat(10-d) + '</i></div><canvas id="bomb" width="80" height="80"></canvas></div>' +
      '<div class="nums"><b id="lo">' + G.lo + '</b><span>' + esc(zh('to')) + '</span><b id="hi">' + G.hi + '</b></div>' +
      phon() + '<div class="zh" id="cn">' + cnNum(G.lo) + ' ' + esc(zh('to')) + ' ' + cnNum(G.hi) + '</div></div>' +
      '<div class="row guess"><input id="guess" inputmode="numeric" autocomplete="off" placeholder="' + esc(zh('guessPh')) + '"><button class="go" id="fire">' + lab('fire') + '</button><button id="undo"' + (G.history.length ? '' : ' disabled') + '>' + lab('undo') + '</button>' + (G.order ? '<button id="skip">' + lab('skip') + '</button>' : '') + '<button id="home">' + lab(G.order ? 'close' : 'home') + '</button></div>' +
      '<div class="err" id="err" role="alert"></div></div></div>' + COPY + '</div>';
  }
  const speakRange = () => speak(numberToChinese(G.lo) + '到' + numberToChinese(G.hi));
  function viewBoom(){
    const line = (k, extra) => esc(zh(k) + (extra || '')) + (sub(k) ? '<small>' + esc(sub(k)) + '</small>' : '');
    return '<div class="wrap">' + topBar() + '<div class="wrap boom"><div class="title" id="loser">' + esc(nameOf(G.turn) + ' ' + zh('boom')) + '</div><div class="who">' + line('was') + '</div><div class="n" id="answer">' + G.secret + '</div>' +
      (cfg.punish && G.question ? '<div class="box" id="punish"><div style="color:#ffd23f">' + lab('punish') + '</div><div class="q" id="question">' + esc(G.question) + '</div><button id="nextQ">' + lab('next') + '</button></div>' : '') +
      '<div class="row" style="justify-content:center;text-shadow:none"><button class="go" id="again">' + lab('again') + '</button><button id="home">' + lab(G.order ? 'close' : 'home') + '</button></div></div></div>';
  }

  let shown = '';
  function render(){
    document.documentElement.lang = Settings.script === 'simp' ? 'zh-Hans' : 'zh-Hant';
    $('app').innerHTML = screen === 'setup' ? viewSetup() : screen === 'play' ? viewPlay() : screen === 'boom' ? viewBoom() : screen === 'lobby' ? viewLobby() : viewStudent();
    bind();
    if (shown !== screen) { shown = screen; $('app').scrollTop = 0; }
    drawBomb();
  }

  const on = (id, fn) => { const e = $(id); if (e) e.onclick = fn; };
  function bind(){
    on('btnSet', openSettings);
    if (screen === 'setup') {
      const set = (sel, fn) => document.querySelectorAll(sel).forEach(b => b.onclick = () => { fn(b.dataset); save(); render(); });
      set('[data-play]', d => cfg.play = d.play);
      set('[data-tplays]', d => cfg.teacherPlays = d.tplays === '1');
      set('[data-input]', d => cfg.input = d.input);
      set('[data-mode]', d => { cfg.mode = d.mode; secretDraft = ''; });
      set('[data-preset]', d => [cfg.min, cfg.max] = d.preset.split('-').map(Number));
      set('[data-punish]', d => cfg.punish = d.punish === '1');
      document.querySelectorAll('[data-name]').forEach(i => i.oninput = () => { cfg.names[+i.dataset.name] = i.value; save(); });
      ['min','max'].forEach(k => $(k).oninput = () => { const v = toInt($(k).value); if (!isNaN(v)) { cfg[k] = v; save(); } });
      if ($('tname')) $('tname').oninput = () => { cfg.teacherName = $('tname').value; save(); };
      bindSecret(start);
      if ($('questions')) $('questions').oninput = () => { cfg.questions = $('questions').value; save(); };
      on('minus', () => { cfg.count = Math.max(2, cfg.count-1); save(); render(); });
      on('plus', () => { cfg.count = Math.min(10, cfg.count+1); save(); render(); });
      on('asStudent', studentMode);
      on('start', start);
    } else if (screen === 'lobby') bindLobby();
    else if (screen === 'student') bindStudent();
    else {
      on('home', leave);
      on('undo', undo);
      if (screen === 'play') {
        on('say', speakRange);
        on('fire', fire);
        on('skip', skip);
        $('guess').onkeydown = e => { if (e.key === 'Enter' && !e.repeat && !e.isComposing) fire(); };
        $('guess').focus({preventScroll:true});
      } else {
        on('again', again);
        on('nextQ', () => { G.question = pickQuestion(G.question); $('question').textContent = G.question; publish(); });
      }
    }
  }
  /* 離開遊戲：單機直接回設定頁；連線要按兩下才結束房間 */
  function leave(){
    if (G && G.order) {
      const b = $('home');
      if (!b.dataset.sure) { b.dataset.sure = '1'; b.innerHTML = lab('again2'); setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.innerHTML = lab('close'); } }, 3000); return; }
      closeRoom();
    }
    stopFx(); screen = 'setup'; G = null; render();
  }

  const randomSecret = (min, max) => min + 1 + Math.floor(Math.random() * (max - min - 1));
  function start(){
    const min = $('min') ? toInt($('min').value) : cfg.min, max = $('max') ? toInt($('max').value) : cfg.max;
    if (!validRange(min, max)) { $('err').textContent = zh('errRange'); return; }
    cfg.min = min; cfg.max = max; save();
    if (cfg.play === 'multi') { openRoom(); return; }
    let secret;
    if (cfg.mode === 'teacher') {
      secret = toInt(secretDraft);
      if (!(secret > min && secret < max)) { $('err').textContent = zh('errSecret'); return; }
    } else secret = randomSecret(min, max);
    secretDraft = '';
    begin(secret, 0);
  }
  function begin(secret, turn, order){
    stopFx(); audio();
    G = { min:cfg.min, max:cfg.max, lo:cfg.min, hi:cfg.max, secret, turn, order:order || null, history:[], question:'', t0:Date.now(), logged:false };
    screen = 'play'; render(); publish();
    if (window.HGPlays) HGPlays.start(cfg.min + '-' + cfg.max);
  }
  /* 再玩一次：老師輸入模式要回設定頁（連線回大廳）重打密碼；隨機模式由中招的人先開始 */
  function again(){
    const typed = cfg.mode === 'teacher' && !forcedRandom();
    if (G.order) {
      const loser = G.order[G.turn].id;
      if (typed) { stopFx(); G = null; screen = 'lobby'; render(); publish(); return; }
      const order = buildOrder();
      if (order.length < 2) { stopFx(); G = null; screen = 'lobby'; render(); publish(); return; }
      begin(randomSecret(cfg.min, cfg.max), Math.max(0, order.findIndex(p => p.id === loser)), order);
      return;
    }
    if (typed) { stopFx(); screen = 'setup'; G = null; render(); return; }
    begin(randomSecret(cfg.min, cfg.max), G.turn);
  }
  function fire(){ submit(toInt($('guess').value)); }
  /* 猜一個數字（老師自己打，或學生手機送來的） */
  function submit(v){
    if (!(v > G.lo && v < G.hi)) { if ($('guess')) { $('err').textContent = zh('errGuess') + (sub('errGuess') ? ' · ' + sub('errGuess') : ''); $('guess').select(); } tone(140, 0, .2, .08); return; }
    G.history.push({lo:G.lo, hi:G.hi, turn:G.turn});
    if (v === G.secret) {
      screen = 'boom'; G.question = cfg.punish ? pickQuestion('') : ''; render(); publish(); explode();
      if (window.HGPlays && !G.logged) { G.logged = true; HGPlays.end({secs:(Date.now()-G.t0)/1000}); }
      return;
    }
    if (v < G.secret) G.lo = v; else G.hi = v;
    G.turn = (G.turn + 1) % countOf();
    tone(520, 0, .08, .08); tone(780, .08, .1, .08);
    render(); publish();
    speakRange();
  }
  function skip(){
    G.history.push({lo:G.lo, hi:G.hi, turn:G.turn});
    G.turn = (G.turn + 1) % countOf();
    render(); publish();
  }
  function undo(){
    const h = G && G.history.pop(); if (!h) return;
    stopFx(); Object.assign(G, h); screen = 'play'; render(); publish();
  }
  function pickQuestion(prev){
    const all = cfg.questions.split('\n').map(x => x.trim()).filter(Boolean);
    const pool = all.filter(x => x !== prev);
    const list = pool.length ? pool : all;
    return list.length ? list[Math.floor(Math.random() * list.length)] : '';
  }

  function openSettings(){
    const m = $('modal');
    const group = (key, vals, names) => '<div class="sec"><h2>' + lab(key) + '</h2><div class="row">' + vals.map((v, i) => opt('data-set="' + key + '" data-val="' + v + '"', Settings[key] === v, names[i])).join('') + '</div></div>';
    m.innerHTML = '<div class="box">' + group('script', SET_OPTS.script, ['trad','simp']) + group('lang', SET_OPTS.lang, ['es','en','zh']) + group('phon', SET_OPTS.phon, ['pinyin','zhuyin','both','none']) + group('rate', SET_OPTS.rate, ['slow','normal','fast']) +
      (screen === 'student' ? '' : '<div class="sec"><h2>' + lab('bgm') + '</h2><div class="row">' + opt('data-bgm="1"', cfg.bgm, 'on') + opt('data-bgm="0"', !cfg.bgm, 'off') + '</div></div>') + '<button class="go" id="done">' + lab('done') + '</button></div>';
    m.hidden = false;
    m.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { Settings[b.dataset.set] = b.dataset.val; writeSettings(Settings); render(); openSettings(); });
    m.querySelectorAll('[data-bgm]').forEach(b => b.onclick = () => { cfg.bgm = b.dataset.bgm === '1'; save(); audio(); openSettings(); });
    $('done').onclick = () => { m.hidden = true; if ($('guess')) $('guess').focus(); };
  }

  boot();
