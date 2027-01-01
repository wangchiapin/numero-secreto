# 組裝：src/ + game-kit 共用零件 → index.html
import os, re
K = '../game-kit/parts/'
r = lambda p: open(p, encoding='utf-8').read()
settings = r(K + 'settings.js')
plays = r(K + 'plays.js').replace('REPLACE_GAME_ID', 'numero_secreto')
parts = '<script>\n' + r(K + 'voicehint.js') + '</script>\n' + plays
out = r('src/main.html')
for k, v in (('SETTINGS', settings), ('ZY', r('src/zy.js')), ('SYL', r('src/syl.js')), ('CN', r('src/cn.js')), ('QR', r('src/qr.js')), ('ROOM', r('src/room.js')), ('GAME', r('src/game.js')), ('PARTS', parts)):
    out = out.replace('/*__%s__*/' % k, v)
open('index.html', 'w', encoding='utf-8').write(out)
