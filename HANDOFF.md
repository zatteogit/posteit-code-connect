# Passaggio di consegne — dal Code Connect al lavoro su Figma

Documento di raccordo fra la sessione che ha mappato la libreria e quella che dovrà
intervenire sul file Figma. **Una volta letto e assorbito, si può cancellare.**

## Dove siamo

Il repo contiene **274 template Code Connect** che mappano la libreria Figma
**UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`) sul kit HTML in
`kit_posteit_current/`.

| Page Figma | Componenti | Stato |
|---|---|---|
| Display | 51 | completa |
| Section | 47 | completa |
| Input | 23 | completa |
| Feedback | 19 | completa |
| Action | 14 | completa |
| Navigation | 12 | completa |
| Icone | 92 | completa |
| Pagine | 16 su 31 | **fermata per scelta** — vedi sotto |

Lavoro su branch `main-21h2rt`, PR #1 aperta verso `main`. Verifiche: `npx tsc --noEmit`
pulito, `npx figma connect parse` 274 componenti senza errori, nessun `id` né `node-id`
duplicato. Il repo non ha CI.

## I due documenti da leggere prima di toccare qualsiasi cosa

1. **`DIVERGENZE-FIGMA.md`** — è il lavoro vero di questa fase. 156 template su 274 hanno
   una sezione `DIVERGENZE FIGMA/CODICE`; il documento le raccoglie e le raggruppa per
   *tipo di intervento* invece che per componente:
   - **Parte A**, 16 categorie di cose da correggere in Figma
   - **Parte B**, 34 voci da correggere nel kit HTML/CSS (squadra diversa)
   - **Parte C**, l'ordine di lavorazione proposto
   - **Parte D**, la page Pagine

2. **`code-connect/pagine/README.md`** — lo scheletro di pagina e la tabella di
   composizione delle otto famiglie di pagina, più `page-shell.html` accanto.

## Decisioni già prese (da non rimettere in discussione)

- **Il kit è la source of truth.** Ogni template riproduce il markup di
  `kit_posteit_current/` così com'è, con riferimento a file e riga. Nessuna classe
  inventata. Le tre eccezioni — `card/codice-sicurezza`, `nav-PosteID` e in parte
  `header/PosteID`, per cui il kit non ha nulla da riprodurre — emettono una
  ricostruzione **marcata come non verificata** in testa al file.
- **Le pagine non sono componenti.** In Figma diventano **frame nello stesso file**, non
  componenti, e escono dal Code Connect. I sedici template scritti prima di questa
  decisione restano come materiale d'analisi; le istruzioni per rimuoverli sono in
  `code-connect/pagine/README.md`. Quello che va conservato è lo **scheletro**, che è la
  parte davvero riusabile e che oggi non è modellata in nessun componente.
- **Le divergenze si documentano, non si nascondono.** Dove una property Figma non ha
  controparte nel CSS, il template la espone comunque in `metadata.props` e spiega nel
  commento cosa andrebbe cambiato.

## Il vincolo tecnico che decide l'ordine di lavoro

**I template si legano a Figma tramite il `node-id`, non tramite il nome del componente.**
L'intestazione di ogni file è:

```
// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10712-139
```

Ne discendono tre conseguenze pratiche:

- **Rinominare un componente in Figma non rompe nulla.** Tutta la Parte A8 — refusi, spazi
  in coda, nomi automatici, numeri di versione, breakpoint nel nome — si può fare senza
  toccare una riga di questo repo. È il motivo per cui la Parte C la mette per prima.
- **Eliminare un componente rompe il suo template** (e, cosa più seria, le istanze nei file
  che consumano la libreria). Vale per le categorie A1, A2, A10.
- **Ricreare un componente da zero gli dà un `node-id` nuovo**, quindi va aggiornato il
  commento `url=` del template corrispondente. Preferire la modifica in loco.

## Cosa serve sapere sul lato Figma

- **MCP Figma autenticato** come `matteo.sgambato@posteitaliane.it`, seat Full sull'org
  enterprise `POSTE ITALIANE SPA` (`organization::1379771590074476790`).
- **Prima di ogni chiamata a `use_figma` va caricata la skill `/figma-use`** — è
  obbligatorio, non opzionale.
- **La libreria è pubblicata.** Ogni modifica si propaga a chi la consuma solo alla
  pubblicazione, che è una decisione umana: non pubblicare senza chiederlo.
- Molte voci della Parte A sono **decisioni di design, non operazioni meccaniche**:
  unificare quattro bottoni in uno, decidere se `card/codice-sicurezza` si implementa nel
  DLS o si rimuove, scegliere fra `link-lever` e chip per i filtri. Quelle vanno portate al
  team, non eseguite d'ufficio.

## Da dove partire, concretamente

La Parte C propone quindici passi. I primi cinque sono quelli che non richiedono decisioni
di design e sbloccano il resto:

1. Correggere le istanze icona che puntano all'asset sbagliato (A7) — errori oggettivi.
   Riallineare la numerazione delle social è prerequisito per il footer.
2. Rinominare i due `square-controls/sm` omonimi (A8) — oggi indistinguibili nell'elenco
   componenti.
3. Correggere refusi, spazi in coda, nomi automatici e numeri di versione (A8) — costo
   nullo, e i nomi malformati rendono i componenti non trovabili.
4. Aggiungere la property per `caption-bottom` a `.atom/table/figcaption` (A3.4) — è
   l'unico caso in cui un componente oggi **rende visibilmente sbagliato**.
5. Aggiungere la property per il lato dell'immagine a
   `.atom/pill-showcase/image/verticale` (A6) — la variante `right` del genitore è oggi
   incompleta per la stessa ragione.

## Le tre cose che meritano di arrivare al team prima delle altre

- **Il flusso di acquisto è modellato a metà.** La barra carrello (`#content-cart` con
  `navbar-content-carrello.html`) manca in tre punti diversi: `header/VOL-dispositive-preventivi`,
  `abstract/VOL` e `template-Form - VOL`.
- **Il toggle "Mostra dettaglio" dell'intestazione VOL è `visible-md visible-lg`.** Sotto
  md il dettaglio dell'offerta non è raggiungibile in nessun modo: chi compra da mobile non
  può vedere cosa sta comprando prima di procedere. È un buco di accessibilità in un flusso
  di acquisto.
- **Il "rinvia codice" accanto all'OTP non esiste.** Cercato su tutti gli `.html` e
  `.shtml` con sei formulazioni diverse: zero risultati. Senza, se il codice non arriva
  l'utente non ha via d'uscita.
