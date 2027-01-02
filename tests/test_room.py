# 多人連線：老師頁＋學生頁，用同一個假資料庫（python3 tests/test_room.py）
import json, os, sys, threading, functools, http.server
import common
from common import *

FS = r'''
const KEY='fakefs';
const load=()=>JSON.parse(localStorage.getItem(KEY)||'{}'), save=d=>localStorage.setItem(KEY,JSON.stringify(d));
const ts=ms=>({__ts:ms,toMillis(){return this.__ts}});
const revive=o=>o&&JSON.parse(JSON.stringify(o),(k,v)=>v&&typeof v.__ts==='number'?ts(v.__ts):v);
const clean=d=>JSON.parse(JSON.stringify(d,(k,v)=>v&&v.__server?{__ts:Date.now()}:v));
export const getFirestore=()=>({});
export const doc=(db,...p)=>({path:p.join('/')}), collection=(db,...p)=>({path:p.join('/'),col:true});
export const serverTimestamp=()=>({__server:1});
export const Timestamp={fromMillis:ts};
const snapDoc=r=>{const d=load()[r.path];return {exists:()=>!!d,data:()=>revive(d)}};
const snapCol=r=>{const all=load(),ks=Object.keys(all).filter(k=>k.startsWith(r.path+'/')&&!k.slice(r.path.length+1).includes('/'));return {forEach:f=>ks.forEach(k=>f({id:k.split('/').pop(),data:()=>revive(all[k])}))}};
const check=()=>{if(localStorage.getItem('fakefail'))throw new Error('permission-denied')};
export async function setDoc(r,d){check();const a=load();a[r.path]=clean(d);save(a);(window.__writes=window.__writes||[]).push({path:r.path,d:a[r.path]})}
export async function addDoc(c,d){return {id:'x'}}
export async function updateDoc(){}
export async function getDoc(r){check();return snapDoc(r)}
export async function getDocs(r){check();return snapCol(r)}
export async function deleteDoc(r){const a=load();delete a[r.path];save(a)}
export function onSnapshot(r,cb){let last=null;const t=()=>{const a=load(),now=JSON.stringify(r.col?Object.entries(a).filter(([k])=>k.startsWith(r.path+'/')):a[r.path]||null);if(now!==last){last=now;cb(r.col?snapCol(r):snapDoc(r))}};const i=setInterval(t,40);setTimeout(t,0);return()=>clearInterval(i)}
'''
AUTH = r'''const uid=()=>window.__uid||(new URLSearchParams(location.search).get('uid'))||sessionStorage.getItem('uid')||'HOST';
const a={currentUser:null,authStateReady:async()=>{}};
export const getAuth=()=>a;
export const signInAnonymously=async()=>{a.currentUser={uid:uid()};return {user:a.currentUser}};'''

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=os.path.join(os.path.dirname(__file__), '..')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = 'http://127.0.0.1:%d/' % srv.server_address[1]

def route(r):
    u = r.request.url
    if u.startswith(BASE): return r.continue_()
    if 'gstatic.com/firebasejs' in u:
        body = "export const initializeApp=()=>({}),getApp=()=>({})" if 'firebase-app' in u else FS if 'firestore' in u else AUTH
        return r.fulfill(status=200, content_type='application/javascript', body=body)
    r.abort()

R = Runner(); errs = []
txt = lambda pg, s: pg.inner_text(s)
SHOTS = os.environ.get('SHOTS')
def shot(pg, name):
    if SHOTS: pg.screenshot(path=os.path.join(SHOTS, name + '.png'))
def wait(pg, js): 
    try: pg.wait_for_function(js, timeout=3000); return True
    except Exception: return False

def new(ctx, query='', w=390, h=780):
    pg = ctx.new_page(); pg.set_viewport_size({'width': w, 'height': h})
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.goto(BASE + 'index.html' + query); pg.wait_for_timeout(300)
    return pg
def student(ctx, code, uid, name):
    pg = new(ctx, '?room=%s&uid=%s' % (code, uid))
    pg.fill('#jname', name); pg.click('#join'); pg.wait_for_timeout(300)
    return pg
def press(pg, s):
    for ch in s: pg.click('[data-k="%s"]' % ch)
    pg.click('#send')

with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    ctx = b.new_context(); ctx.add_init_script(FAKE_SPEECH); ctx.route('**/*', route)

    print('開房與加入')
    host = new(ctx, w=1280, h=720)
    host.click('[data-play=multi]')
    R.check(host.locator('#plus').count() == 0 and txt(host, '#start').startswith('開房間'), '多人模式：沒有人數設定、按鈕是開房間')
    host.click('[data-mode=teacher]'); host.click('[data-tplays="1"]')
    R.check(host.is_disabled('[data-mode=teacher]') and 'on' in host.get_attribute('[data-mode=random]', 'class'), '老師下場玩 → 固定電腦隨機')
    host.click('[data-tplays="0"]'); host.click('[data-mode=teacher]'); shot(host, '1-setup')
    host.click('#start'); host.wait_for_selector('#roomCode')
    code = txt(host, '#roomCode')
    R.check(txt(host, '#home').startswith('← 回上一頁'), '大廳有回上一頁')
    R.check(host.evaluate('innerHeight - document.querySelector(".copy").getBoundingClientRect().bottom < 20'), '版權在畫面最下方')
    host.click('#home')
    R.check(host.locator('#start').count() == 1, '沒人加入：按一下就回設定頁')
    host.click('#start'); host.wait_for_selector('#roomCode'); code = txt(host, '#roomCode')
    R.check(len(code) == 4 and host.locator('.qr svg').count() == 1 and txt(host, '#joinUrl').endswith('?room=' + code), '代碼、QR、網址')
    host.fill('#secret', '73'); host.click('#begin')
    R.check(txt(host, '#err').startswith('至少要 2'), '不到 2 人不能開始')
    a = student(ctx, code, 'U1', 'Ana')
    R.check(txt(a, '#wait').startswith('等老師開始'), '學生加入後等老師')
    bb = student(ctx, code, 'U2', '<i>Beto</i>')
    host.wait_for_timeout(300)
    R.check(txt(host, '#joinedCount') == '2/10' and '<i>Beto</i>' in txt(host, '.chips'), '老師看到兩人，名字不當網頁碼')
    host.fill('#localName', 'Caro'); host.click('#addLocal')
    R.check(txt(host, '#joinedCount') == '3/10', '加沒手機的人')
    R.check(host.input_value('#secret') == '73', '有人加入、重畫後密碼還在')
    shot(host, '2-lobby')
    host.click('#home'); R.check('再按一次' in txt(host, '#home') and host.locator('#roomCode').count() == 1, '有人加入：回上一頁要按兩下')
    host.click('#begin'); host.wait_for_selector('#guess')

    print('輪流與中文輸入')
    R.check(wait(a, 'document.querySelector("#turn")?.textContent.includes("換你了")'), 'Ana 先')
    R.check(bb.locator('[data-k]').count() == 0 and '輪到 Ana' in txt(bb, '#turn'), '沒輪到的人不能輸入')
    R.check(txt(a, '#lo') == '1' and txt(a, '#hi') == '100' and txt(a, '#cn') == '一 到 一百', '學生看到數字和中文')
    press(a, '兩'); R.check('不是正確' in txt(a, '#err'), '只打「兩」不收')
    for _ in range(3): a.click('#delKey')
    press(a, '一百'); R.check(txt(a, '#err') != '' and txt(host, '#hi') == '100', '範圍外不送')
    for _ in range(4): a.click('#delKey')
    shot(a, '3-student-turn')
    for w, h in ((393, 671), (375, 548)):
        a.set_viewport_size({'width': w, 'height': h})
        R.check(a.evaluate('document.querySelector("#send").getBoundingClientRect().bottom <= innerHeight'), '手機 %dx%d 不用捲就看得到「輸入」' % (w, h))
    a.set_viewport_size({'width': 390, 'height': 780})
    press(a, '三十')
    R.check(wait(host, 'document.querySelector("#lo").textContent==="30"'), '按鈕輸入 三十')
    R.check(host.evaluate('__spoken.at(-1).text') == '三十到一百', '老師電腦念範圍')
    R.check(wait(bb, 'document.querySelector("#turn").textContent.includes("換你了")'), '換 Beto')
    secretLeak = host.evaluate('(window.__writes||[]).some(w=>{const d={...w.d};delete d.createdAt;delete d.expireAt;delete d.hostUid;delete d.code;return d.answer>0||Object.values(d).includes(73)||"secret" in d})')
    R.check(not secretLeak, '房間資料裡沒有密碼')
    shot(host, '4-host-play')

    print('鍵盤模式')
    host.click('#home'); R.check('再按一次' in txt(host, '#home') and host.locator('#guess').count() == 1, '結束房間要按兩下')
    host.wait_for_timeout(3200); R.check(txt(host, '#home').startswith('結束房間'), '3 秒後復原')
    host.evaluate('localStorage.setItem("numeroSecreto.setup", JSON.stringify(Object.assign(JSON.parse(localStorage.getItem("numeroSecreto.setup")), {input:"keyboard"})))')
    host.reload(); host.wait_for_selector('#guess')
    R.check(txt(host, '#lo') == '30' and '<i>Beto' in txt(host, '.p.on'), '老師重新整理接回同一局')
    host.fill('#guess', '31'); host.press('#guess', 'Enter')   # 老師幫忙輸入（順便把新的輸入方式寫到房間）
    R.check(wait(host, 'document.querySelector(".p.on").textContent.startsWith("Caro")'), '老師幫忙輸入')
    host.click('#skip'); R.check(txt(host, '.p.on').startswith('Ana'), '跳過')
    a.wait_for_selector('#cnin')
    for bad, msg in (('73', '不能打數字'), ('７３', '不能打數字'), ('七三', '不是正確'), ('一百五', '不是正確'), ('兩十', '不是正確'), ('二十', '中間')):
        a.fill('#cnin', bad); a.click('#send'); R.check(msg in txt(a, '#err'), '鍵盤擋掉「%s」' % bad)
    a.fill('#cnin', '四十'); a.press('#cnin', 'Enter')
    R.check(wait(host, 'document.querySelector("#lo").textContent==="40"'), '鍵盤輸入 四十')
    host.click('#undo'); R.check(txt(host, '#lo') == '31', '上一步')
    R.check(wait(a, 'document.querySelector("#turn").textContent.includes("換你了") && !!document.querySelector("#cnin")'), '上一步後學生可以重打')

    print('爆炸與再玩')
    a.fill('#cnin', '七十三'); a.click('#send')
    R.check(wait(host, 'document.querySelector("#answer")?.textContent==="73"'), '猜中爆炸')
    R.check(wait(a, 'document.querySelector("#loser")?.textContent.startsWith("Ana")') and txt(a, '#answer') == '73', '學生手機也爆炸')
    shot(a, '5-student-boom')
    host.click('#again'); host.wait_for_selector('#begin')
    R.check(wait(a, '!!document.querySelector("#wait")'), '老師輸入模式：回大廳')
    host.click('[data-kick=U2]')
    R.check(wait(bb, '!!document.querySelector("#join")'), '移除學生')
    host.fill('#secret', '5'); host.click('#begin'); host.wait_for_selector('#guess')
    late = student(ctx, code, 'U3', 'Dani')
    R.check(late.locator('#waitNext').count() == 1, '中途加入：下一局才玩')
    R.check(not errs, '沒有錯誤 %s' % errs)
    host.click('#home'); host.click('#home')
    R.check(wait(a, 'document.body.textContent.includes("老師結束了房間")'), '結束房間，學生看到通知')
    host.reload(); host.wait_for_timeout(500)
    R.check(host.locator('#start').count() == 1, '結束後重開是設定頁')

    print('老師下場、簡體、二百兩百、滿房')
    host.click('[data-play=multi]'); host.click('[data-tplays="1"]'); host.fill('#tname', 'Ben'); host.click('[data-input=buttons]')
    host.click('[data-preset="1-1000"]'); host.evaluate('window.__r=Math.random; Math.random=()=>0.5')
    host.click('#start'); host.wait_for_selector('#roomCode'); code = txt(host, '#roomCode')
    for i in range(9): host.fill('#localName', 'L%d' % i); host.click('#addLocal')
    R.check(txt(host, '#joinedCount') == '10/10' and host.is_disabled('#addLocal'), '最多 10 人（含老師）')
    x = student(ctx, code, 'U9', 'Extra'); host.wait_for_timeout(300)
    R.check('Extra' not in txt(host, '.chips'), '第 11 個排不進去')
    host.click('#begin'); host.wait_for_selector('#guess')
    R.check(wait(x, 'document.querySelector("#waitNext")?.textContent.includes("房間滿了")'), '學生看到房間滿了')
    host.click('#home'); host.click('#home'); host.click('#start'); host.wait_for_selector('#roomCode'); code = txt(host, '#roomCode')
    host.fill('#localName', 'L8'); host.click('#addLocal')
    R.check(host.locator('.chip').count() == 2, '代碼重複使用時，舊學生名單清掉了')
    x = student(ctx, code, 'U9', 'Extra')
    host.wait_for_timeout(300); host.click('#begin'); host.wait_for_selector('#guess')
    R.check(txt(host, '.p.on').startswith('Ben'), '老師是第一位')
    host.fill('#guess', '100'); host.press('#guess', 'Enter'); host.click('#skip')
    x.evaluate('localStorage.setItem("hanziGames.settings", JSON.stringify({v:1,script:"simp",lang:"es",phon:"off",rate:"normal"}))')
    x.reload(); R.check(wait(x, 'document.querySelector("#turn")?.textContent.includes("换你了")'), '學生重新整理自動回房間（簡體）')
    press(x, '二百'); R.check(wait(host, 'document.querySelector("#lo").textContent==="200"'), '二百算對')
    host.evaluate('Math.random=window.__r')
    host.click('#skip'); host.click('#skip')
    x.wait_for_selector('[data-k]'); press(x, '兩百'); R.check('中間' in txt(x, '#err') or '中间' in txt(x, '#err'), '兩百讀得懂（已超出範圍下限）')
    R.check(not errs, '沒有錯誤 %s' % errs)
    host.click('#home'); host.click('#home')

    print('連不上與加入頁')
    host.evaluate('localStorage.setItem("fakefail","1")'); host.click('#start'); host.wait_for_timeout(500)
    R.check(host.locator('#start').count() == 1 and '連不上' in txt(host, '#err'), '開房失敗有訊息')
    host.evaluate('localStorage.removeItem("fakefail")')
    n = new(ctx, '?room&uid=U7'); n.fill('#jcode', '0000'); n.fill('#jname', 'Z'); n.click('#join'); n.wait_for_timeout(300)
    R.check('找不到' in txt(n, '#err'), '代碼錯')
    R.check(n.locator('#start').count() == 0, '加入頁不能開房')
    host.click('[data-play=solo]'); host.click('#asStudent')
    R.check(host.locator('#jcode').count() == 1, '首頁的學生加入鈕')
    b.close()

print('失敗', R.fails); sys.exit(1 if R.fails else 0)
