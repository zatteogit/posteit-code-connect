# Schermata `assistenza-chiamaci` — chiusa a Σ 0 (23/08)

## Esito

La schermata partiva da **Σ 1665** (`−609 · −346 · −350 · −360`). Il giro ha
ricostruito il contenuto mancante dell'accordion, corretto la tipografia e la
geometria di `Card/call/default`, assegnato gli asset editoriali del kit e
ripristinato il comportamento mobile del media object.

| banda | kit | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 3726 | 3726 | 0 |
| sm | 2935 | 2935 | 0 |
| md | 3183 | 3183 | 0 |
| lg | 3199 | 3199 | 0 |

Il dump globale trova **200/200 frame**, **50 pagine**, zero monche, zero
geometrie stantie e zero sbordamenti. Nessuna schermata già chiusa è stata
riaperta. Diff a blocchi 8×8: **6,73 / 6,16 / 8,35 / 7,36 %**.

## Diagnosi per blocco

- Le quattro card usavano titoli, sottotitoli e corpo con portatori tipografici
  non corrispondenti al kit; il secondo contatto perdeva 8 px da sm in su e la
  pila xs usava spaziature desktop.
- Il primo asset era un'illustrazione assicurativa non pertinente; il secondo
  usava lo stesso swap. Il kit richiede `ico-cloud-assistenza-01` e
  `ico-cloud-online`.
- Il primo pannello dell'accordion era alto 106 px e conteneva il placeholder
  «Contenuto espandibile dell’accordion.» invece del corpo reale.
- A xs il media object restava in due colonne da 166 px: nel kit le colonne
  Bootstrap collassano verticalmente a larghezza piena, con gap 16.
- Sempre a xs, la griglia card usava gap 24 invece del token responsive
  16/24/24/24; l'abstract perdeva gli 8 px finali del sottotitolo.

## Interventi di design system

### `Card/call/default`

- Titolo su `heading/medium`, sottotitolo su `heading/h4`.
- Nuovo style `component/card/call/body`, legato alle variabili responsive
  `component/card/call/body/{font-size,line-height}`: 16/24 fino a md, 18/26 a
  lg.
- La BOOLEAN esistente `has second contact` resta il discriminante: il padding
  inferiore di 8 è sul ramo opzionale, non sulla pagina.
- La pila xs usa gap 8 e conserva il target interattivo del numero telefonico;
  le altezze naturali diventano esattamente **246/414 · 194/318 · 194/318 ·
  204/334**.
- Il carrier editoriale md/lg è standardizzato a 200×128 con fill `FIT`: rende
  `ico-cloud-assistenza-01` a 181×128 e `ico-cloud-online` a 200×120, come il
  DOM.

### Accordion

Creato `.building-blocks/accordion/rich-body` (`15595:5262`): due paragrafi e
due istanze vive di `.building-blocks/list/item` famiglia `check`, gap 8. Il
componente entra nello SLOT `Content` già presente sulle varianti aperte di
`.building-blocks/accordion/item`; nessun duplicato del pannello e nessun
clamp di pagina.

Le istanze misurano **488 · 272 · 272 · 224**; i pannelli aperti **562 · 346 ·
346 · 298** e i gruppi accordion **832 · 616 · 616 · 568**, identici al kit.
`Scopri di più` usa `heading/medium`; il margine CSS finale di 20 px del
`panel-group` è rappresentato dal wrapper auto-layout.

### Asset e consumer responsive

La page `Asset` contiene ora `ico-cloud-assistenza-01` (`15600:46`), 181×128,
con percorso e SHA-256 della PNG del kit nella description. L'asset online
riusa `ico-cloud-online` (`14743:115287`).

Il consumer xs lega la griglia card alla variabile esistente
`component/main/card-grid/row-gap` (16/24/24/24), impila verticalmente le due
colonne del media object con gap 16 e porta entrambe a `FILL`. Il risultato è
83 + 16 + 96 = **195** nel contenuto, **229** nel pill. `Chiama` è centrato solo
a xs, come `.content-heading` nel CSS.

## Cancello visivo e commenti

Gli affiancamenti a scala 1 mostrano la stessa struttura, gli stessi testi e
gli stessi asset su tutte le bande. Restano le normali differenze di
antialiasing fra Chromium e Figma; non emergono elementi mancanti, ritagli o
sovrapposizioni.

I tre commenti noti — due su `list/item > Label` e uno su
`h2.content-heading` — sono coperti dalle correzioni: le label hanno larghezza
piena nel ramo xs e l'heading usa portatore/allineamento corretti. I thread
restano aperti nel file perché non sono disponibili né gli id REST dei commenti
né un token Figma per risolverli in modo verificabile.

