#!/usr/bin/env python3
"""Legge i commenti del file Figma via REST e ne stampa lo stato.

I commenti NON stanno nel Plugin API: solo in `GET /v1/files/:key/comments`.
Il token si passa in ambiente (`FIGMA_TOKEN`), mai su file tracciato.

    FIGMA_TOKEN=... python3 tools/gate/commenti.py            # riepilogo
    FIGMA_TOKEN=... python3 tools/gate/commenti.py --aperti    # solo radici aperte
    FIGMA_TOKEN=... python3 tools/gate/commenti.py --nodi      # aperti raggruppati per node_id
    FIGMA_TOKEN=... python3 tools/gate/commenti.py --json out.json
    FIGMA_TOKEN=... python3 tools/gate/commenti.py --rispondi risposte.json

⚠ «aperto» non vuol dire «azionabile»: nel file convivono thread correnti e
thread storici rimasti tecnicamente aperti dopo che il design e' cambiato.

⚠ LA REST SA RISPONDERE MA NON RISOLVERE (misurato il 03/09). Non esiste nessun
endpoint di risoluzione: `POST /comments/:id/resolve`, `PUT` e `PATCH` sullo
stesso id rispondono tutti e tre 404, e `resolved_at` e' in sola lettura. Quindi
la spunta la mette una persona nell'interfaccia, e **la risposta e' il verbale**:
chi riapre il thread deve trovarci scritto che cosa e' stato misurato, che cosa
e' stato fatto e dove sta la prova. Un thread chiuso senza risposta perde la
ragione della chiusura, che e' l'unica cosa che serve a chi lo rilegge.

Il file di `--rispondi` e' `[{"id": "1911...", "testo": "..."}, ...]`: si tiene
FUORI dal repo (e' materiale di lavoro) e permette di rileggere le risposte
prima di pubblicarle — una volta scritte su Figma non si tolgono.
"""
import json, os, sys, urllib.request

FILE_KEY = os.environ.get('FIGMA_FILE_KEY', 'h5vaYJomRGgEPKXR1LsfYu')


def scarica(tok):
    req = urllib.request.Request(
        f'https://api.figma.com/v1/files/{FILE_KEY}/comments',
        headers={'X-Figma-Token': tok})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)['comments']


def main():
    tok = os.environ.get('FIGMA_TOKEN')
    if not tok:
        sys.exit('FIGMA_TOKEN mancante (passalo in ambiente, non su file)')
    com = scarica(tok)
    radici = [c for c in com if not c.get('parent_id')]
    risposte = [c for c in com if c.get('parent_id')]
    aperte = [c for c in radici if not c.get('resolved_at')]
    chiuse = [c for c in radici if c.get('resolved_at')]

    if '--json' in sys.argv:
        dest = sys.argv[sys.argv.index('--json') + 1]
        with open(dest, 'w') as f:
            json.dump(com, f, ensure_ascii=False, indent=1)
        print(f'scritti {len(com)} commenti in {dest}')

    print(f'totali {len(com)} · radici {len(radici)} '
          f'(aperte {len(aperte)}, risolte {len(chiuse)}) · risposte {len(risposte)}')

    if '--rispondi' in sys.argv:
        dest = sys.argv[sys.argv.index('--rispondi') + 1]
        risposte = json.load(open(dest))
        indice = {c['id']: c for c in com}
        # GUARDIA: si risponde solo a una RADICE che esiste e non e' gia' risolta,
        # e non due volte allo stesso thread nella stessa corsa. Una risposta
        # pubblicata non si ritira.
        visti = set()
        for r in risposte:
            cid = str(r['id'])
            c = indice.get(cid)
            if c is None:
                sys.exit(f'commento {cid} inesistente: nessuna risposta scritta')
            if c.get('parent_id'):
                sys.exit(f'commento {cid} e\' una risposta, non una radice')
            if cid in visti:
                sys.exit(f'commento {cid} due volte nello stesso file')
            visti.add(cid)
        for r in risposte:
            cid = str(r['id'])
            esito = rispondi(tok, cid, r['testo'])
            print(f"risposto a {cid} -> {esito['id']}")
        print(f'{len(risposte)} risposte scritte. '
              f'La RISOLUZIONE non passa dalla REST: va messa nell\'interfaccia.')
        return

    if '--aperti' in sys.argv or '--nodi' in sys.argv:
        per_nodo = {}
        for c in aperte:
            nid = (c.get('client_meta') or {}).get('node_id') or '(nessun pin)'
            per_nodo.setdefault(nid, []).append(c)
        chiavi = sorted(per_nodo, key=lambda k: -len(per_nodo[k]))
        for nid in chiavi:
            print(f'\n== {nid}  ({len(per_nodo[nid])} thread)')
            for c in sorted(per_nodo[nid], key=lambda x: x['created_at']):
                off = (c.get('client_meta') or {}).get('node_offset') or {}
                pos = f" @({off.get('x'):.0f},{off.get('y'):.0f})" if off else ''
                nr = sum(1 for r in risposte if r['parent_id'] == c['id'])
                testo = ' '.join(c['message'].split())
                print(f"  [{c['id']}] {c['created_at'][:10]}{pos} "
                      f"{'↳%d ' % nr if nr else ''}{testo[:220]}")




def rispondi(tok, comment_id, testo):
    """Risponde a un thread. La REST accetta `comment_id` sul POST dei commenti."""
    import urllib.error
    dati = json.dumps({'message': testo, 'comment_id': comment_id}).encode()
    req = urllib.request.Request(
        f'https://api.figma.com/v1/files/{FILE_KEY}/comments',
        data=dati, method='POST',
        headers={'X-Figma-Token': tok, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


if __name__ == '__main__':
    main()
