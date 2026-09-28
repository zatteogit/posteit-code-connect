# Anatomie nuove per i blocchi che non l'hanno (28/09 notte)

Decisione dell'utente: **ogni blocco della libreria ha la sua anatomia a sinistra** (componenti, content,
building block, structure e atom). Sugli atom semplici basta un'anatomia corta: 1–3 richiami, legenda di 2–3 voci.
Esclusi `.doc-callout` e `.doc-prop` (sono gli strumenti della documentazione).

## Dove sta
Nelle page di libreria ogni famiglia è una colonna; ogni blocco sta in una coppia `pair · <nome>`: a sinistra
una cella `note` (il commento del blocco), a destra il blocco `block — <TIER> · <key>`. `build()` di
`tools/gate/anatomia.js` inserisce l'anatomia nella coppia e **toglie la `note`**: niente altro da spostare.

## Il flusso, per ogni lotto di 4–6 blocchi
1. **Leggi i componenti** (use_figma in sola lettura): id del COMPONENT_SET/COMPONENT dentro il blocco, nomi
   delle varianti, property (TEXT, BOOLEAN, INSTANCE_SWAP, VARIANT), nomi dei nodi interni da usare come
   bersagli, misure (altezze, padding, gap, raggi, tipografia) lette dalle main, che sono allineate al kit.
2. **Scrivi la specifica** nel formato di `scratchpad/anatomie/spec/tutte.json` (vedi un esempio lì):
   `{key, before: <id del COMPONENT_SET o COMPONENT dentro il blocco>, desc, gap?, mode?, specimens:[{set, vname, props?, text?:[[nodo, testo]]} | {v: id, ...}], callouts:[{s?, t, dir, n, fx?, fy?}], parts:[[titolo, testo], ...]}`.
   - `key` = il nome del blocco dopo il tier (es. `card-bg-stretch`, `.ripple`).
   - Esemplari con **testi reali** (mai «Button», «Label», Lorem ipsum): usa `props` per le property TEXT o
     `text` per i nodi. 1–2 esemplari, larghezza totale ≤ 1142.
   - Callout: `t` = nome di un nodo visibile dentro l'esemplare (`nome@indice` per l'n-esimo), `null` = l'intero
     esemplare. `dir` = verso in cui punta il filo (right = pallino a sinistra; down = pallino sopra).
     Opzioni del riposizionatore: `tra: true` (lo spazio fra due voci, per uno slot Items), `fisso: true`
     (tieni il lato scelto), `via: true` (property non visibile: niente callout, voce in legenda).
   - Testi: seguono `scratchpad/guide/STILE.md` (italiano, per designer, nomi del sistema invariati, niente CSS
     né esadecimali, xs/sm/md/lg). `desc` = una frase: che cos'è e a che breakpoint è mostrato. Titolo parte
     1–2 parole in italiano (Container, Label, Icona, Slot Body…); testo parte ≤ 20 parole, con la property o
     lo slot che la controlla.
3. **Genera**: una use_figma con `code` = contenuto di `tools/gate/anatomia.js` + `\nconst SPECS = [...]\nconst ids = []\nfor (const s of SPECS) ids.push(await build(s))\nreturn ids`. Resta sotto 50 000 caratteri.
4. **Rifila**: `python3 tools/gate/anatomia_rifila_prep.py <id> <id> ...` stampa il codice da incollare
   (larghezza sul contenuto, legenda 14 su 1–3 colonne).
5. **Richiami**: codice = `tools/gate/anatomia_callout.js` con `__SPEC__` sostituito da `{"<id blocco>": [callouts]}`
   (filo fino all'inchiostro, lato più vicino, niente fili che barrano il testo).
6. **Verifica a vista**: `cd <scratchpad> && python3 render.py 1 viz/nuove/a <id> ...` (usa il token in
   `.figma_token` della scratchpad della sessione, già presente) e guarda ogni PNG: fili che arrivano al
   bersaglio, nessun pallino dentro l'esemplare, testi reali, legenda leggibile. Correggi e rigenera il singolo
   blocco (build lo rimpiazza: toglie il vecchio con lo stesso nome).
7. **Salva** le specifiche in `scratchpad/anatomie/spec/nuove-<gruppo>.json` (oggetto `{key: spec}` con in più
   `"id": <id del blocco>`), anche man mano.

## Regole
- Scrivi solo sulle page del tuo gruppo. Non lanciare `impagina.js`, `testate.js`, `indice.js`: li lancia chi coordina.
- Dopo un errore o un timeout di use_figma **rileggi lo stato** prima di rieseguire: può aver applicato tutto.
- Le chiamate use_figma sono transazionali: una riga sbagliata annulla il lotto.
- Non committare. Alla fine riporta: blocchi fatti (key → id), blocchi saltati e perché, dubbi.
