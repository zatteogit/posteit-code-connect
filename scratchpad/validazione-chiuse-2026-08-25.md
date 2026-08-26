# Rivalidazione delle schermate storicamente chiuse — 25/08/2026

## Metodo

- Riferimento: screenshot del kit già presenti e invariati.
- Oggetto: nuova fotografia live delle 46 schermate storicamente chiuse.
- Bande: `xs`, `sm`, `md`, `lg`; per le pagine speciali la banda `lg` usa il
  riferimento dedicato a 1200 px.
- Cancello numerico: `python3 tools/gate/classifica.py --grappolo`.
- Cancello visivo: kit sopra, Figma sotto, lettura delle otto regioni residue più
  significative per ogni pagina e banda.
- Residui ammessi: antialiasing del testo, placeholder di libreria dichiarati,
  geometria interna di vettori remoti. Contenuti, CTA, asset semantici, colori,
  pesi e comportamento responsive diversi riaprono la schermata.

## Esito

Le 46 chiuse storiche si dividono così:

- **17 riaperte dal cancello numerico**: `myposte-index`,
  `assistenza-chiamaci`, `form-privacy`, `gamma`, `documentale`,
  `cerca-risultati`, `profilo`, `serv-online-pagamenti`,
  `cerca-mappa-risultati`, `bacheca`, `brand`, `assistenza-home`,
  `scheda-default`, `glossario`, `landing`, `premium`,
  `serv-online-spedizioni`.
- **7 confermate chiuse dal cancello visivo**: `approfondimento`, `banner`,
  `form-02`, `form-esito-01`, `hub-indice`, `cerca-mappa`, `login`.
- **22 riaperte dal cancello visivo**: `a01`, `a02`, `a03`, `a05`,
  `assistenza-recupero-credenziali`, `posteid`, `cerca`,
  `cerca-risultati-luoghi`, `cerca-spedizioni`, `appuntamenti-home`, `b01`,
  `b02`, `b03`, `b04`, `b05`, `bacheca-messaggio`, `carte`, `conti`,
  `form-01`, `home`, `hub-scheda`, `vol-01`.

Stato della fotografia iniziale delle 50 schermate: **7 chiuse verificate, 43
riaperte, 0 in attesa di gate visivo**.

Stato operativo dopo la prima ondata: **7 chiuse verificate, 8 in corso, 35 da
fare**. La tavola Figma e la sorgente locale riportano gli stessi conteggi.

## Prima ondata di correzione

L'ordine e' stato ricalcolato per dipendenze: prima il mozzo condiviso
`scheda-default`, in parallelo i cluster indipendenti `form`, `carte/conti` e
`posteid`. Le pagine concettuali che consumano i mozzi verranno rimisurate dopo
ogni ondata, anziche' essere corrette contro una fotografia gia' superata.

- `scheda-default`: Sigma **350,05 → 0,06**. Le 28 card di pagina usano ora la
  CTA `xs`, senza la CTA testuale non presente nel kit; il footer contestuale e
  il portatore interno dello stroke rispettano le quattro bande. Ripristinate
  anche **28/28** CTA di contenuto, corrette **28/28** CTA delle card reattive
  (`Prosegui` / `Button label`, senza icona `+`) e riallineata la CTA hero
  `Spedisci online` su tutte le bande. I tre frame hero vuoti sm/md/lg sono stati
  sostituiti con leaf canoniche connesse clonate da analoghi sani. Due letture
  consecutive delle quattro tavole sono identiche. Il gate visivo resta aperto
  per i residui non appartenenti alle CTA.
- `form-privacy`: Sigma **48 → 0**. I due rack xs obsoleti sono tornati `fill`
  sul corpo e sul titolo, senza ricreare frame; due letture e i render naturali
  non mostrano clipping. Il gate visivo resta aperto.
- `form-01`: eliminate **12/12** shell vuote e inserite **12/12** istanze Button
  canoniche (`Conferma i tuoi dati`, `Indietro`, `Salva e continua dopo`). Le
  altezze delle tavole non cambiano; bounding box e render bounds coincidono e
  i quattro render non mostrano clipping.
- `posteid`: corretti colore e peso dei 20 valori di `Card/posteid-data`, senza
  alterare label, primitive condivise o geometria. Il fondino desktop del logo
  SPID e' stato riallineato di 1 px sul solo carrier md/lg proprietario dello
  stroke; xs/sm restano intenzionalmente senza fondino.
- `carte` / `conti`: la freccia dei 32 `box-message/rack/payment-card` e' ora
  legata al token semantico locale blu; geometria e vettore sono invariati. Il
  gate runtime conferma slide 0 su entrambe le pagine e tutte le bande; gli 8
  carrier vuoti di `Vedi tutti` contengono ora istanze canoniche connesse.
- `landing` / `premium`: corretti in parallelo i due blocchi che spiegavano
  interamente i delta: 24 CTA reattive portate a `xs` con CTA testuale nascosta,
  e 72 gruppi CTA FAQ nascosti come contenitori completi. Il delta residuo e'
  uniforme: **+8,0469 / +8 / +8 / +8** su entrambe le pagine; due letture,
  bounding box/render bounds e clipping sono stabili.

Per i contenitori Auto Layout e' stata adottata la lettura Flexbox della
[guida ufficiale Figma](https://help.figma.com/hc/en-us/articles/42031586813719-Use-auto-layout-with-CSS-Flexbox-in-mind):
padding sempre rispettato, stroke conteggiato solo sul frame proprietario e
`fill container` trattato come distribuzione border-box. La versione di layout
non e' esposta dall'API usata qui; per evitare ricalcoli fra alberi legacy e
aggiornati le nuove leaf di `form-01` sono state clonate da analoghi sani nello
stesso albero, anziche' ricreate dai main. La stessa regola e' stata applicata
ai CTA hero di `scheda-default`; le istanze non possono comunque sovrascrivere
la versione di layout del componente.

## Motivi delle riaperture visive

| Schermata | Evidenza determinante |
|---|---|
| `a01` | CTA `Spedisci online` / `Acquista online` non coincidente |
| `a02` | numero e composizione delle card, crop e CTA diversi |
| `a03` | CTA e testi servizio sensibilmente più piccoli e leggeri in Figma |
| `a05` | testo di attivazione, prezzi, chip piano e back-to-top non allineati |
| `assistenza-recupero-credenziali` | `Prosegui` sostituito da placeholder di bottone |
| `posteid` | email e date con colore/peso tipografico diversi |
| `cerca` | back-to-top mancante nelle bande interessate |
| `cerca-risultati-luoghi` | quattro CTA `Dettaglio` mancanti in Figma |
| `cerca-spedizioni` | illustrazioni semanticamente diverse e CTA mancanti |
| `appuntamenti-home` | avatar diversi e label reali sostituite da `Card simple icon` |
| `b01` | hero/crop non allineato e link persi come link visivi |
| `b02` | hero decorativo e link non allineati |
| `b03` | hero, fondo, scala e trattamento delle CTA divergenti |
| `b04` | palette e valori commerciali differenti |
| `b05` | immagine hero semanticamente diversa |
| `bacheca-messaggio` | sequenza, contenuti, asset e allegati non coincidenti |
| `carte` | carte e icone operative semanticamente diverse |
| `conti` | ordine/contenuto delle operazioni rapide e icone non allineati |
| `form-01` | CTA primarie e `Salva e continua dopo` mancanti in Figma |
| `home` | testi troncati con ellissi e comportamento responsive diverso |
| `hub-scheda` | video/placeholder e struttura dei contenuti non coincidenti |
| `vol-01` | CTA `Prosegui` e `Avanti` assenti in Figma |

## Artefatti

- Fotografia Figma: `scratchpad/fotografia-chiuse-2026-08-25/figma/`
  (184 PNG).
- Tavole delle regioni: `scratchpad/validazione-chiuse-2026-08-25/regioni/`
  (116 PNG).
- Statistiche dei blocchi: `scratchpad/validazione-chiuse-2026-08-25/confronto.json`
  e `scratchpad/validazione-chiuse-2026-08-25/confronto.tsv`.
- Output grezzo delle regioni:
  `scratchpad/validazione-chiuse-2026-08-25/regioni-output.json`.
- Screenshot della tavola stato finale:
  `scratchpad/validazione-chiuse-2026-08-25/tavola-stato.png`.
- Fonte dello stato: `tools/gate/tavola_stato.py`.

## Tavola stato

La tavola Figma `STATO — ciclo per schermata` e' stata risincronizzata dopo la
prima ondata e verificata in una chiamata separata e con screenshot naturale:

- 52 righe in ciascuna delle quattro colonne;
- 7 `✅`, 37 `⬜`, 0 `✅⚠`, 6 `🔄`;
- `Delta.textAutoResize = WIDTH_AND_HEIGHT`;
- margini della sezione: `[80, 80, 80, 80]`;
- sezione: `1050 × 2032` px.
