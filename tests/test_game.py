# 終極密碼：每個選項都測（python3 tests/test_game.py）
import json, os, sys
from common import *

# 用本機網址開（跟正式網站一樣）；直接開檔案時，瀏覽器重整後偶爾會掉掉 localStorage
import threading, functools, http.server, common
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=os.path.join(os.path.dirname(__file__), '..')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = 'http://127.0.0.1:%d/' % srv.server_address[1]
file_route = common.route
common.route = lambda r: r.continue_() if r.request.url.startswith(BASE) else file_route(r)
common.HTML = BASE + 'index.html'

R = Runner()
txt = lambda pg, s: pg.inner_text(s)
def go(pg, n): pg.fill('#guess', str(n)); pg.press('#guess', 'Enter')
def teacher(pg, secret, lo=1, hi=100):
    pg.click('[data-mode=teacher]'); pg.fill('#min', str(lo)); pg.fill('#max', str(hi)); pg.fill('#secret', str(secret)); pg.click('#start')

with sync_playwright() as p:
    print('設定頁')
    b, pg, errs = open_page(p, width=1280, height=720)
    R.check(txt(pg, '#count') == '3' and pg.locator('#questions').count() == 0, '預設 3 人、懲罰題關閉')
    for lo, hi in ((1,10),(1,100),(1,1000),(1,10000)):
        pg.click('[data-preset="%d-%d"]' % (lo, hi))
        R.check(pg.input_value('#min') == str(lo) and pg.input_value('#max') == str(hi), '快選 %d–%d' % (lo, hi))
    for lo, hi in (('5','6'), ('9','3'), ('abc','50'), ('1','100000')):
        pg.fill('#min', lo); pg.fill('#max', hi); pg.click('#start')
        R.check(pg.locator('#guess').count() == 0 and txt(pg, '#err') != '', '擋掉錯的範圍 %s–%s' % (lo, hi))
    for _ in range(12):
        if pg.is_enabled('#plus'): pg.click('#plus')
    R.check(pg.locator('[data-name]').count() == 10, '最多 10 人')
    for _ in range(12):
        if pg.is_enabled('#minus'): pg.click('#minus')
    R.check(pg.locator('[data-name]').count() == 2, '最少 2 人')
    pg.fill('[data-name="0"]', 'Ana'); pg.fill('[data-name="1"]', '<b>小美</b>')
    pg.click('[data-mode=teacher]'); pg.fill('#min', '1'); pg.fill('#max', '100')
    R.check(pg.eval_on_selector('#secret', 'e=>getComputedStyle(e).webkitTextSecurity==="disc"||e.type==="password"'), '密碼有遮住')
    for bad in ('', '1', '100', '200', 'x'):
        pg.fill('#secret', bad); pg.click('#start')
        R.check(pg.locator('#guess').count() == 0, '擋掉錯的密碼「%s」' % bad)

    print('遊戲')
    pg.fill('#secret', '47'); pg.press('#secret', 'Enter')
    R.check(txt(pg, '#lo') == '1' and txt(pg, '#hi') == '100', '開始範圍 1 到 100')
    R.check('47' not in txt(pg, '#app'), '畫面上看不到密碼')
    for bad in ('', '1', '100', '999', 'abc', '3.5'):
        go(pg, bad)
        R.check(txt(pg, '.p.on').startswith('Ana') and txt(pg, '#err') != '', '無效輸入「%s」不換人' % bad)
    go(pg, 30)
    R.check(pg.evaluate('__spoken.at(-1).text') == '三十到一百', '輸入後自動念範圍')
    R.check(txt(pg, '#lo') == '30' and txt(pg, '.p.on').startswith('<b>小美</b>'), '猜 30 → 30 到 100，換下一位，名字不當成網頁碼')
    n = pg.evaluate('__spoken.length'); go(pg, 30); R.check(txt(pg, '#err') != '' and pg.evaluate('__spoken.length') == n, '再念 30 無效、不念')
    go(pg, 70)
    R.check(txt(pg, '#hi') == '70' and txt(pg, '.p.on').startswith('Ana'), '猜 70 → 30 到 70，輪回第一位')
    pg.click('#undo'); R.check(txt(pg, '#hi') == '100' and txt(pg, '.p.on').startswith('<b>'), '上一步')
    go(pg, 70)
    pg.click('#say'); R.check(pg.evaluate('__spoken.at(-1)') == {'text':'三十到七十','rate':0.65,'lang':'zh-TW'}, '念範圍')
    n = pg.evaluate('__spoken.length'); go(pg, 47)
    R.check(pg.evaluate('__spoken.length') == n, '爆炸時不念範圍')
    R.check(txt(pg, '#answer') == '47' and txt(pg, '#loser').startswith('Ana 爆炸！') and '中招' not in txt(pg, '#app') and pg.locator('#punish').count() == 0, '爆炸、中招的人、沒有懲罰題')
    R.check(pg.locator('#undo').count() == 0 and 'BOOM' not in txt(pg, '#loser'), '爆炸畫面沒有「打錯了」和 BOOM')
    pg.click("#again"); R.check(pg.locator('#secret').count() == 1, '老師模式再玩一次：回設定頁重打密碼')
    pg.click('[data-punish="1"]'); pg.fill('#questions', '題目甲\n\n題目乙'); teacher(pg, 5, 1, 10); go(pg, 5)
    q = txt(pg, '#question'); pg.click('#nextQ')
    R.check({q, txt(pg, '#question')} == {'題目甲','題目乙'}, '懲罰題：自訂題目、換一題')
    R.check(not errs, '沒有錯誤 %s' % errs)
    pg.wait_for_timeout(800); pg.reload(); pg.wait_for_timeout(600)
    R.check(pg.input_value('[data-name="0"]') == 'Ana' and pg.input_value('#max') == '10' and pg.locator('#questions').count() == 1, '重開保留設定')
    b.close()

    print('隨機模式')
    for i, rnd in enumerate((0, 0.999999)):
        b, pg, errs = open_page(p, extra_init='Math.random=()=>%s;' % rnd)
        pg.click('[data-preset="1-10"]'); pg.click('#start'); want = 2 if rnd == 0 else 9
        go(pg, want)
        R.check(txt(pg, '#answer') == str(want), '隨機密碼最%s是 %d（不含頭尾）' % ('小' if i == 0 else '大', want))
        pg.click('#again'); R.check(pg.locator('#guess').count() == 1, '再玩一次直接開始')
        b.close()

    print('語言設定')
    b, pg, errs = open_page(p, width=1280, height=720, extra_init='window.__osc=0;const co=AudioContext.prototype.createOscillator;AudioContext.prototype.createOscillator=function(){window.__osc++;return co.call(this)};')
    teacher(pg, 5000, 0, 99999); go(pg, 2000); go(pg, 10010)
    R.check(txt(pg, '#cn') == '兩千 到 一萬零一十', '兩千、一萬零一十')
    def pick(k, v): pg.click('#btnSet'); pg.click('[data-set=%s][data-val=%s]' % (k, v)); pg.click('#done')
    R.check('liǎngqiān' in txt(pg, '.pinyin') and 'yíwàn' in txt(pg, '.pinyin') and pg.locator('.zhuyin').count() == 0, '拼音（一萬 yíwàn）')
    pick('phon','zhuyin'); R.check(pg.locator('.pinyin').count() == 0 and 'ㄌㄧㄤˇ' in txt(pg, '.zhuyin'), '注音')
    pick('phon','both'); R.check(pg.locator('.py').count() == 2, '兩者')
    pick('phon','off'); R.check(pg.locator('.py').count() == 0, '標音關閉')
    R.check('Te toca' in txt(pg, '.p.on'), '西文'); pick('lang','en'); R.check('Your turn' in txt(pg, '.p.on'), '英文')
    pick('lang','zh'); R.check(pg.locator('h1 small').count() == 0 and 'Your' not in txt(pg, '#app'), '只有中文')
    pick('script','simp'); R.check(txt(pg, '#cn') == '两千 到 一万零一十' and '终极密码' in txt(pg, 'h1'), '簡體')
    for v, rate in (('slow',0.45),('fast',0.85),('normal',0.65)):
        pick('rate', v); pg.click('#say'); R.check(pg.evaluate('__spoken.at(-1).rate') == rate, '語速 ' + v)
    pick('script','trad'); R.check('兩千' in txt(pg, '#cn'), '切回繁體')
    R.check(pg.locator('#hgMute').count() == 0, '沒有喇叭鈕')
    beats = lambda: (pg.evaluate('__osc=0'), pg.wait_for_timeout(1500), pg.evaluate('__osc'))[2]
    R.check(beats() >= 3, '猜數字時有背景音')
    pg.click('#btnSet'); pg.click('[data-bgm="0"]'); pg.click('#done'); R.check(beats() == 0, '背景音可以關')
    R.check(pg.evaluate("JSON.parse(localStorage.getItem('numeroSecreto.setup')).bgm") is False, '背景音設定有記住')
    pg.click('#btnSet'); pg.click('[data-bgm="1"]'); pg.click('#done'); R.check(beats() >= 3, '背景音再打開')
    go(pg, 5000); pg.wait_for_timeout(2500); R.check(beats() == 0, '爆炸後背景音停止')
    R.check(not errs, '沒有錯誤 %s' % errs)
    b.close()

    print('小機器人')
    for w, h in ((390,700), (1280,720), (844,390)):
        b, pg, errs = open_page(p, width=w, height=h)
        pg.click('#start')
        pos = lambda: pg.evaluate('document.getElementById("robo").style.transform')
        inside = lambda: pg.evaluate('(()=>{const a=document.getElementById("robo").getBoundingClientRect(),b=document.querySelector(".range").getBoundingClientRect();return a.left>=b.left&&a.right<=b.right+1&&a.top>=b.top&&a.bottom<=b.bottom+1})()')
        alert = lambda: pg.get_attribute('#robo', 'data-alert')
        seen, ok = set(), True
        for _ in range(12):
            pg.wait_for_timeout(250); seen.add(pos()); ok = ok and inside()
        R.check(len(seen) > 3 and ok, '%dx%d 機器人會走，沒走出黑框' % (w, h))
        R.check(alert() == '0', '%dx%d 沒打字沒有驚嘆號' % (w, h))
        pg.fill('#guess', '5'); pg.wait_for_timeout(200); a = pos(); pg.wait_for_timeout(600)
        R.check(alert() == '1' and pos() == a, '%dx%d 打字時冒驚嘆號、停下來' % (w, h))
        pg.fill('#guess', ''); pg.wait_for_timeout(200)
        R.check(alert() == '0', '%dx%d 刪光後驚嘆號消失' % (w, h))
        R.check(not errs, '沒有錯誤 %s' % errs)
        b.close()

    print('遊玩紀錄與手機版面')
    for w, h in ((390,700), (1280,720), (844,390)):
        b, pg, errs = open_page(p, width=w, height=h)
        for _ in range(7): pg.click('#plus')
        pg.click('#start'); pg.wait_for_timeout(500)
        R.check(pg.evaluate('document.documentElement.scrollHeight<=innerHeight && document.documentElement.scrollWidth<=innerWidth && document.getElementById("app").scrollWidth<=innerWidth'), '%dx%d 整頁不捲、不超出' % (w, h))
        if w != 390:
            R.check(pg.evaluate('(()=>{const r=s=>document.querySelector(s).getBoundingClientRect();return r("#bomb").bottom<=r(".nums").top && r("#players").right<=r(".nums").left && r("#say").top>=r("#players").bottom && r("#say").bottom<=innerHeight && r("#guess").bottom<=innerHeight})()'), '%dx%d 炸彈在數字上、玩家在左、念範圍在玩家下' % (w, h))
        R.check(pg.locator('.copy').count() == 1 and txt(pg, '#fire').startswith('輸入') and txt(pg, '#home').startswith('遊戲設定'), '%dx%d 版權、按鈕文字' % (w, h))
        if w != 390:
            R.check(pg.evaluate('(()=>{const a=document.querySelector("h1").getBoundingClientRect(),b=document.querySelector("h1 small").getBoundingClientRect(),c=document.querySelector(".copy").getBoundingClientRect();return b.left>a.left+60 && b.top<a.bottom && c.bottom<=innerHeight+1})()'), '%dx%d 西文標題在右側、版權看得到' % (w, h))
        if w == 1280:
            R.check(pg.evaluate('[...document.querySelectorAll(".p")].at(-1).getBoundingClientRect().bottom<=innerHeight'), '投影畫面 10 人一頁看得完')
        if w == 390:
            pg.wait_for_timeout(2500)
            add = pg.evaluate('(window.__ops||[]).filter(o=>o.k==="add")')
            R.check(add and add[0]['d']['game'] == 'numero_secreto' and add[0]['d']['name'] == '', '遊玩紀錄（不送學生名字）')
        if w != 390:
            pg.click('#home'); pg.click('[data-punish="1"]'); pg.click('[data-mode=teacher]'); pg.fill('#secret', '47'); pg.click('#start'); go(pg, 47); pg.wait_for_timeout(900)
            if w == 1280: R.check(pg.evaluate('document.getElementById("again").getBoundingClientRect().bottom<=innerHeight'), '投影畫面爆炸＋懲罰題一頁看得完')
        else:
            R.check(pg.evaluate('document.getElementById("guess").getBoundingClientRect().width>250 && document.getElementById("app").scrollTop===0'), '手機輸入框夠寬、停在最上面')
        b.close()

print('失敗', R.fails); sys.exit(1 if R.fails else 0)
