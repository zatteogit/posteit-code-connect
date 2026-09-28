# Esempi per «Da fare, da evitare» (28/09)

Rilievo dell'utente sulle guide: le card «da evitare» (e alcune «da fare») sono senza esempio, e si legge un «?».
Una card senza immagine non si capisce. Compito: per ogni lato (`fare` / `evitare`) delle coppie in
`scratchpad/guide/<Page>.json` → `da_fare.coppie[i]`, proporre un `esempio` che MOSTRI quello che il testo dice.

## Regole
- `esempio` = `{ "set": "<nome esatto del set>", "valori": { "<property>": <valore> } }`, come negli esempi che ci sono già.
  I nomi e i valori ammessi stanno in `scratchpad/uso/famiglie.json` (per ogni blocco: `set.nome`, `set.property`
  con `tipo`, `default`, `valori`). VARIANT → stringa fra i `valori`; BOOLEAN → true/false; TEXT → stringa.
  Un valore o un nome sbagliato blocca la generazione: controlla ogni chiave.
- Per un «da evitare» si mostra la configurazione SBAGLIATA che il testo descrive, se una combinazione di property
  basta a produrla (es. «Tutti i comandi su un elenco di due o tre pagine» → la paginazione con `has-first` e
  `has-last` accesi e pochi numeri). Il riquadro rosso del «da evitare» dice già che è sbagliato.
- Se il testo parla di un contesto che una property non sa rendere (posizione nella pagina, contenuto editoriale,
  ordine di lettura), scegli l'istanza che più si avvicina e scrivilo nel campo `nota` (per me, non va sulla tavola);
  se proprio non c'è niente di onesto da mostrare, `esempio: null` con `nota` che spiega perché.
- Controlla anche i `fare` che HANNO già un esempio: se l'esempio contraddice il testo (es. testo «accendi Prima e
  Ultima quando le pagine sono tante» ed esempio senza Prima e Ultima), correggilo.
- Testi: se per rendere l'esempio fedele serve cambiare una property TEXT (es. la label di un bottone), mettila in
  `valori`. Italiano vero nelle stringhe.

## Consegna
Un file `scratchpad/guide/esempi/<Page>.json` per ogni page che ti tocca:
`[{ "guida": "<campo guida>", "coppia": <indice 0-based>, "lato": "fare"|"evitare", "esempio": {…}|null, "nota": "…" }]`
Solo i lati che cambi. Non toccare altri file, non toccare Figma, non committare.
