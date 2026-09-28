#!/usr/bin/env python3
"""Controlla le specifiche delle guide e prepara il codice per `use_figma`.

    python3 tools/gate/guida_prep.py Buttons "Button groups"  > <scratchpad>/guida_run.js

Per ogni page legge scratchpad/guide/<Page>.json, verifica contro scratchpad/uso/famiglie.json che ogni
set esista e che ogni valore sia una property del set con un valore ammesso (VARIANT fra le opzioni,
BOOLEAN vero/falso), che il blocco anatomia esista nella page, e sostituisce __SPECS__ in
tools/gate/guida.js. Solleva al primo problema: una guida con un nome sbagliato non parte.

    python3 tools/gate/guida_prep.py --carica            > <scratchpad>/guida_lib.js   (una volta, e dopo ogni modifica di guida.js)
    python3 tools/gate/guida_prep.py --corto Buttons     > <scratchpad>/guida_run.js
    python3 tools/gate/guida_prep.py --dafare Buttons    > <scratchpad>/guida_run.js   (solo il capitolo Da fare, da evitare)

Con --carica il corpo di guida.js si salva nei dati condivisi della guida modello (posteit/guida_js, con l'hash in
posteit/guida_hash); con --corto la chiamata porta solo le specifiche e ESEGUE quel corpo, e solleva se l'hash
salvato non è quello del guida.js di adesso. Una chiamata passa da ~40 kb a ~15.
"""
import hashlib, json, os, sys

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


CAMPI = {'set', 'valori', 'modo', 'riempi', 'testi', 'nascondi', 'mostra', 'tinte', 'larghezza', 'altezza',
         'pezzi', 'direzione', 'gap', 'allinea', 'acapo', 'centra', 'finestra', 'scosta', 'annidati', 'segnaposto', 'titolo', 'stile', 'colore'}


def esempio_ok(dove, e):
    """Un esempio è un'istanza (set + valori + override), una composizione (pezzi) o un segnaposto/titolo."""
    extra = set(e) - CAMPI
    if extra:
        errori.append('%s: campi sconosciuti %s' % (dove, sorted(extra)))
    if 'pezzi' in e:
        for p in e['pezzi']:
            esempio_ok(dove + ' › pezzo', p)
    elif 'set' in e:
        valori_ok(dove, e['set'], e.get('valori'))
    elif 'segnaposto' not in e and 'titolo' not in e:
        errori.append('%s: esempio senza set, pezzi, segnaposto o titolo' % dove)


CARICA, CORTO, DAFARE = '--carica' in sys.argv, '--corto' in sys.argv or '--dafare' in sys.argv, '--dafare' in sys.argv
specs = []
for page in [a for a in sys.argv[1:] if not a.startswith('--')]:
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
                  esempio_ok(page + ' · ' + lato, e)
      specs.append({'page': S['page'], 'guida': S['guida'], 'solo': 'da_fare', 'da_fare': S['da_fare']} if DAFARE else S)

if errori:
    print('\n'.join(errori), file=sys.stderr)
    sys.exit(1)
codice = open(os.path.join(R, 'tools/gate/guida.js')).read()
codice = '\n'.join(r for r in codice.split('\n') if not r.startswith('//'))  # i commenti di testa non viaggiano
corpo = codice.replace('const SPECS = __SPECS__\n', '')
firma = hashlib.sha1(corpo.encode()).hexdigest()[:12]
MOD = "await figma.getNodeByIdAsync('23869:4014')"
if CARICA:
    # il corpo viaggia come CODICE, non come stringa: toString() lo restituisce identico, e nessun apice va scappato
    print("async function LIB(SPECS) {\n%s\n}\nconst g0 = %s\ng0.setSharedPluginData('posteit', 'guida_js', LIB.toString())\ng0.setSharedPluginData('posteit', 'guida_hash', '%s')\nreturn '%s ' + g0.getSharedPluginData('posteit', 'guida_js').length" % (corpo, MOD, firma, firma))
elif CORTO:
    print("const SPECS = %s\nconst g0 = %s\nif (g0.getSharedPluginData('posteit', 'guida_hash') !== '%s') throw new Error('libreria guida stantia: rilancia guida_prep.py --carica')\nreturn await eval('(' + g0.getSharedPluginData('posteit', 'guida_js') + ')')(SPECS)" % (json.dumps(specs, ensure_ascii=False), MOD, firma))
else:
    print(codice.replace('const SPECS = __SPECS__', 'const SPECS = ' + json.dumps(specs, ensure_ascii=False)))
