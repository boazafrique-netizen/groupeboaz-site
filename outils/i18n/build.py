#!/usr/bin/env python3
"""Génère assets/i18n.js à partir de dict.json (à lancer depuis la racine du dépôt : python3 outils/i18n/build.py)."""
import json,os
here=os.path.dirname(os.path.abspath(__file__))
d=json.load(open(os.path.join(here,'dict.json'),encoding='utf-8'))
tpl=open(os.path.join(here,'i18n.tpl.js'),encoding='utf-8').read()
out=tpl.replace('/*DICT*/{}',json.dumps(d,ensure_ascii=False,separators=(',',':')))
dst=os.path.join(here,'..','..','assets','i18n.js')
open(dst,'w',encoding='utf-8').write(out)
print('assets/i18n.js',len(out),'octets,',len(d),'entrées')
