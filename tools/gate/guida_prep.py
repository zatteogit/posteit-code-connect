#!/usr/bin/env python3
"""Controlla le specifiche delle guide e prepara il codice per `use_figma`.

    python3 tools/gate/guida_prep.py Buttons "Button groups"  > <scratchpad>/guida_run.js

Per ogni page legge scratchpad/guide/<Page>.json, verifica contro scratchpad/uso/famiglie.json che ogni
set esista e che ogni valore sia una property del set con un valore ammesso (VARIANT fra le opzioni,
BOOLEAN vero/falso), che il blocco anatomia esista nella page, e sostituisce __SPECS__ in
tools/gate/guida.js. Solleva al primo problema: una guida con un nome sbagliato non parte.
"""
import json, os, sys

R = os.path.join(os.path.dirname(__file__), '..', '..')
fam = json.load(open(os.path.join(R, 'scratchpad/uso/famiglie.json')))
SETS, BLOCCHI, SEZIONI = {}, {}, {}
for page, sezioni in fam.items():
    for s in sezioni:
        SEZIONI.setdefault(page, set()).add(s['sezione'])
        for b in s['blocchi']:
            BLOCCHI.setdefault(page, set()).add(b['nome'])
            if b['set']:
                SETS.setdefault(b['set']['nome'], b['set']['property'])

errori = []


def valori_ok(dove, nome, valori):
    if nome not in SETS:
        # set fuori cartiglio (non in famiglie.json): lo verifica guida.js in Figma
        print('  ⚠ %s: set %s non censito in famiglie.json (verifica in Figma)' % (dove, nome), file=sys.stderr)
        return
    props = SETS[nome]
    for k, v in (valori or {}).items():
        if k not in props:
            errori.append('%s: %s non ha la property %r (ha: %s)' % (dove, nome, k, ', '.join(props)))
            continue
        p = props[k]
        if p['tipo'] == 'VARIANT' and str(v) not in (p['valori'] or []):
            errori.append('%s: %s.%s=%r non ammesso (%s)' % (dove, nome, k, v, p['valori']))
        if p['tipo'] == 'BOOLEAN' and not isinstance(v, bool):
            errori.append('%s: %s.%s deve essere true/false' % (dove, nome, k))


specs = []
for page in sys.argv[1:]:
  L = json.load(open(os.path.join(R, 'scratchpad/guide/%s.json' % page)))
  for S in (L if isinstance(L, list) else [L]):
      if S['page'] != page:
          errori.append('%s: campo page = %r' % (page, S['page']))
      for sn in S['set']:
          valori_ok(page + ' set', sn, {})
      a = S.get('anatomia') or {}
      for bl in (a.get('blocchi') or ([a['blocco']] if a.get('blocco') else [])):
          if bl not in BLOCCHI.get(page, set()):
              errori.append('%s: blocco anatomia %r non è nella page' % (page, bl))
      # «famiglia»: la sezione è un frame di famiglia DENTRO una SECTION (Card › Default), che famiglie.json non elenca
      if S.get('sezione') and not S.get('famiglia') and S['sezione'] not in SEZIONI.get(page, set()):
          errori.append('%s: sezione %r non è nella page' % (page, S['sezione']))
      for v in S['configurazioni']['voci']:
          valori_ok(page + ' · ' + v['nome'], v['set'], v.get('valori'))
      for c in S['da_fare']['coppie']:
          for lato in ('fare', 'evitare'):
              e = c[lato].get('esempio')
              if e:
                  valori_ok(page + ' · ' + lato, e['set'], e.get('valori'))
      specs.append(S)

if errori:
    print('\n'.join(errori), file=sys.stderr)
    sys.exit(1)
codice = open(os.path.join(R, 'tools/gate/guida.js')).read()
codice = '\n'.join(r for r in codice.split('\n') if not r.startswith('//'))  # i commenti di testa non viaggiano
print(codice.replace('const SPECS = __SPECS__', 'const SPECS = ' + json.dumps(specs, ensure_ascii=False)))
