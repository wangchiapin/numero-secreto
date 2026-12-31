# 組裝：src/ + game-kit 共用零件 → index.html
import os, re
K = '../game-kit/parts/'
r = lambda p: open(p, encoding='utf-8').read()
settings = r(K + 'settings.js')
mute = r(K + 'mute.js').replace('__GAME__', 'numero_secreto').replace('__POS__', 'left:10px;bottom:10px').replace('__MOUNT__', '#muteSlot')
plays = r(K + 'plays.js').replace('REPLACE_GAME_ID', 'numero_secreto')
parts = '<script>\n' + mute + '</script>\n<script>\n' + r(K + 'voicehint.js') + '</script>\n' + plays
out = r('src/main.html')
for k, v in (('SETTINGS', settings), ('ZY', r('src/zy.js')), ('SYL', r('src/syl.js')), ('CN', r('src/cn.js')), ('GAME', r('src/game.js')), ('PARTS', parts)):
    out = out.replace('/*__%s__*/' % k, v)
open('index.html', 'w', encoding='utf-8').write(out)
