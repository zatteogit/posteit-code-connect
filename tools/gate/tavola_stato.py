#!/usr/bin/env python3
"""Le quattro colonne della tavola `STATO — ciclo per schermata` (page «Pagine di esempio»).

PERCHE' ESISTE. `PIANO-SCHERMATE.md` dice che la tabella si rigenera e che a mano si
scrive **solo lo stato**; la tavola Figma invece era compilata a mano, ed era ferma di
due giri (mostrava Sigma 160, 414, 749... di schermate nel frattempo chiuse). Una tavola
vecchia non lo dice: si apre, ha tutte le righe, e chi guarda il file crede a quella —
`PIANO-SCHERMATE.md` stesso stabilisce che **in caso di divergenza ha ragione la tavola**.

USO
    python3 tools/gate/tavola_stato.py
e si incollano le quattro stringhe nei quattro TEXT del frame `righe` (le righe sono
separate da `§`, che diventa `\\n` lato Figma).

⚠ DUE TRAPPOLE, tutte e due pagate il 14/08.

1. **Contare i `\\n` non e' una verifica.** La prima scrittura aveva 50 righe per colonna
   e la tavola era comunque sballata: i delta lunghi ANDAVANO A CAPO dentro una colonna
   larga 220, quindi le righe *rese* non erano piu' 50 e dalla riga `cerca-spedizioni` in
   giu' nomi, delta e Sigma appartenevano a schermate diverse. Il conteggio dei `\\n` e'
   la quantita' che la scrittura conserva per costruzione: non poteva fallire. La colonna
   Delta va tenuta a `textAutoResize = 'WIDTH_AND_HEIGHT'` (niente wrap) e l'intestazione
   allineata alla stessa larghezza. **La verifica e' lo screenshot.**
2. **La sezione non cresce da sola.** Dopo la scrittura il margine inferiore va rimesso a
   80 (gate di igiene: `[minY, w-maxX, h-maxY, minX]` tutti uguali a 80).
"""
import subprocess
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]

# ── l'unica cosa che si scrive a mano: lo stato, che e' un giudizio, non una misura ──
CHIUSE = {
    'a01', 'approfondimento', 'b04', 'b05', 'banner', 'cerca-risultati-luoghi',
    'form-02', 'form-esito-01', 'form-privacy', 'form-01', 'cerca-mappa',
    'glossario', 'documentale', 'login', 'vol-01', 'cerca', 'assistenza-home',
    'cerca-risultati', 'cerca-mappa-risultati', 'bacheca', 'cerca-spedizioni',
    'landing', 'premium', 'carte', 'conti', 'brand', 'scheda-default', 'home',
    'serv-online-pagamenti', 'serv-online-spedizioni', 'appuntamenti-home', 'profilo', 'bacheca-messaggio',
    'myposte-index', 'gamma', 'assistenza-chiamaci', 'a02', 'hub-scheda',
}
# 🔄 vuol dire «ci si sta lavorando adesso», non «e' stata toccata»: `b01`, `b02` e
# `b03` sono aperte (Σ 12, 80, 38) ma nessuno le sta lavorando, e marcarne tre rende
# il simbolo muto. Deve anche coincidere con la tavola sul canvas, che e' rigenerata
# con questo valore — PIANO-SCHERMATE dice che in caso di divergenza ha ragione la
# tavola, quindi il modo di non divergere e' non farle dire cose diverse.
IN_CORSO = set()
# ⚠ chiuse SUI NUMERI ma col cancello visivo EREDITATO dalla gemella invece che
# eseguito: `premium` si e' appoggiata al gate di `landing` (otto blocchi su dieci
# in comune) e `conti` a quello di `carte`. Ereditare un gate non e' eseguirlo —
# il gate trova proprio le cose che i numeri non vedono, e due pagine identiche
# nei numeri possono differire in una vernice. Marcate `✅⚠` finche' non lo
# passano, e vanno rimesse in coda alla lista dei lavori.
SENZA_GATE = {'premium', 'conti', 'myposte-index'}
# schermate temporaneamente fuori dalla page: la riga resta (altrimenti salta la guardia
# di classifica.py sulle 50 chiavi) ma va detto, altrimenti il numero sembra vivo
ASSENTI = {}   # `menu` e' rientrata nella page il 20/08: nessuna schermata assente

# ⚠ Le fasce NON si ri-elencano qui. `classifica.py` le deriva da
# `scratchpad/censimento-form.json` (una schermata e' «con form» se ha controlli o un
# `<form>`), e finche' questo file ne teneva una copia scritta a mano le due liste
# divergevano in silenzio: il 19/08 `landing` e `premium` comparivano SOTTO
# l'intestazione «— CON FORM —» (che viene da classifica.py) senza il marcatore `▸`
# (che veniva dalla copia locale), cioe' la tavola contraddiceva se stessa in due
# colonne adiacenti. Una lista duplicata a mano e' un secondo censimento che nessuno
# rifa'. Si legge la stessa fonte.


def _fasce():
    """(form, post-login) dalla stessa fonte di classifica.py."""
    import json as _json
    p = RADICE / 'scratchpad' / 'censimento-form.json'
    if not p.exists():
        raise SystemExit('manca scratchpad/censimento-form.json: le fasce non sono derivabili')
    d = [x for x in _json.loads(p.read_text()) if 'errore' not in x]
    f = {x['nome'] for x in d
         if x['controlli'] or x['form'] or x['nome'].startswith('form-') or x['nome'] == 'login'}
    pl = {x['nome'] for x in d if x.get('postLogin')}
    return f, pl


FORM, POST_LOGIN = _fasce()


def colonne():
    # `--grappolo` E' OBBLIGATORIO (direttiva 20/08, sostituisce `--form`): l'ordine
    # e' per grappolo di condivisione, dal mozzo. L'appartenenza alle tre fasce resta
    # STAMPATA (▸ / ●) perche' e' un'informazione, ma non ordina piu'.
    # ⚠ Il flag va passato SEMPRE: il 14/08 la tavola era stata rigenerata senza
    # `--form`, cioe' ordinata per Sigma globale, e contraddiceva la propria legenda.
    # Uno strumento con la priorita' dentro, invocato senza l'opzione che la accende,
    # non da' un ordine sbagliato: ne da' uno diverso che sembra quello giusto.
    out = subprocess.run([sys.executable, str(RADICE / 'tools/gate/classifica.py'), '--grappolo'],
                         capture_output=True, text=True, check=True).stdout
    st, no, de, si = [], [], [], []
    fasce = 0
    for r in out.strip().split('\n')[1:]:
        if not r.strip():
            continue
        if r.lstrip().startswith('—'):                 # intestazione di banda
            fasce += 1
            st.append('')
            no.append(r.strip().upper())
            de.append('')
            si.append('')
            continue
        # con `--grappolo` classifica.py antepone il marcatore di fascia al nome:
        # lo si toglie qui e lo si riscrive sotto, perche' la fonte del marcatore
        # deve restare UNA (il censimento), non due stringhe che possono divergere
        campi = r.replace('▸ ', '').replace('● ', '').split()
        # `classifica.py` stampa pagina · somma · delta · kit, tutti senza spazi interni
        if len(campi) != 4:
            raise SystemExit(f'riga non interpretabile ({len(campi)} campi): {r!r}')
        nome, sigma, delta, _kit = campi
        st.append('✅⚠' if nome in SENZA_GATE
                  else '✅' if nome in CHIUSE
                  else '🔄' if nome in IN_CORSO else '⬜')
        pre = '▸ ' if nome in FORM else ('● ' if nome in POST_LOGIN else '')
        suf = f'  ({ASSENTI[nome]})' if nome in ASSENTI else ''
        no.append(pre + nome + suf)
        de.append(delta.replace('/', ' / ').replace('.', ','))
        si.append(sigma.replace('.', ','))
    if fasce != 2:
        raise SystemExit(f'attese 2 bande (da fare / chiuse), trovate {fasce}: '
                         '`--grappolo` non ha prodotto le intestazioni')
    if not (len(st) == len(no) == len(de) == len(si)):
        raise SystemExit('colonne di lunghezza diversa')
    return st, no, de, si


if __name__ == '__main__':
    st, no, de, si = colonne()
    piu_lungo = max(de, key=len)
    print(f'# {len(st)} righe · chiuse {st.count("✅")} · in corso {st.count("🔄")} '
          f'· da fare {st.count("⬜")}')
    print(f'# delta piu\' lungo: {len(piu_lungo)} caratteri — «{piu_lungo}»')
    print('# ⚠ la colonna Delta NON deve andare a capo: verificare con uno screenshot,')
    print('#   e rimettere il margine inferiore della sezione a 80.')
    for nome, col in (('stato', st), ('nome', no), ('delta', de), ('sigma', si)):
        print(f'\n=== {nome}')
        print('§'.join(col))
