# `b02` — chiusa a Σ0 (25/08/2026)

Sorgente kit: `kit_posteit_current/pages/posteit/scheda-concept-b02-elenco-np.shtml`.
Frame Figma: `b02 · Concept B (Elenco, no prezzo)` nelle quattro bande.

## Esito

| banda | kit | Figma | Δ |
|---|---:|---:|---:|
| xs | 2209 | 2209 | 0 |
| sm | 1757 | 1757 | 0 |
| md | 1979,1875 | 1979,1875 | 0 |
| lg | 2034 | 2034 | 0 |

Il dump completo successivo alla scrittura restituisce **200/200 frame**, **50 pagine**,
zero pagine monche e zero sbordi. La somma delle altezze Figma è `564713,47`.

## Le due cause geometriche

1. A xs e sm mancavano i 16 px di `mb-3` fra la lista e la CTA. Il `gap` verticale delle
   varianti `elenco-np` di `.building-blocks/abstract-advantage` è ora 16.
2. A md e lg Figma allargava la lista a tutta riga quando il prezzo era assente. Il kit
   mantiene invece `col-xs-12 col-md-8`: la terza voce torna così a capo e recupera i 24 px
   mancanti.

La seconda regola non poteva essere globale: `a02` usa lo stesso `template=elenco-np`, ma
nel suo sorgente la lista è davvero a larghezza piena. È stata quindi aggiunta la property
booleana `list-col-md-8`, predefinita a `false` e attivata solo sui consumer md/lg di `b02`.
La variante contiene una cella vuota legata allo stesso token di larghezza del prezzo; con
la property spenta resta invisibile. Dopo la correzione `a02` è invariata a
`2475 / 2125 / 2451,1875 / 2412`.

Il Code Connect di `abstract-advantage` legge la nuova property e rende la stessa ricetta
Bootstrap del kit. Parse, TypeScript e i tre controlli sulle property/template sono puliti.

## Cancello visivo

Confronto a scala 1 eseguito a `414 / 768 / 1024 / 1334` px. Struttura, riflusso, tema
dark, gradiente `custom-01`, testo dell'hero e CTA bianca `Spedisci online` corrispondono.

Residui dichiarati, non difetti della schermata:

- Figma mostra per le bolle il fotogramma documentato a `t = 12,5 s`; lo scatto browser
  live le coglie in un altro istante. La posa dichiarata era già stata verificata su 200
  forme con errore massimo sotto 0,5 px.
- il marchio di sostenibilità nel piede è il segnaposto noto dell'asset remoto;
- il pulsante fisso “torna su” è iniettato a runtime nel kit;
- restano le normali differenze di rasterizzazione e antialiasing del testo.
