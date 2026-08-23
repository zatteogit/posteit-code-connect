# Schermata `hub-scheda` — chiusa a Σ 0 (23/08)

## Esito

`hub-scheda` partiva da **Σ 1483,4688**
(`+72,5 · −497,5 · −350,9688 · −562,5`). Dopo la ricostruzione dell'hero e
la correzione dei consumer editoriali, Figma coincide con il kit alle quattro
bande.

| banda | kit | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 2984,5 | 2984,5 | 0 |
| sm | 3314,5 | 3314,5 | 0 |
| md | 3296,9688 | 3296,9688 | 0 |
| lg | 3508,5 | 3508,5 | 0 |

Il dump globale trova **200/200 frame**, **50 pagine**, zero monche, zero
geometrie stantie e zero sbordamenti; checksum **559.170,8576**.

## Diagnosi per blocco

Il difetto dominante era nominato nell'albero: il blocco hero era un
segnaposto senza famiglia Figma e misurava soltanto **116/124/132/132** px.
Il `carousel-hero-double` del kit misura invece
**412/724,75/415,5/415,5**, più il margine inferiore responsive
**32/32/40/40**.

Il resto del delta non apparteneva a un solo contenitore:

- a sm le colonne editoriali erano già ristrette come `col-md-10`, mentre il
  kit resta a tutta larghezza fino a md;
- i due `Embed/Video` avevano altezza fissa 360 invece del rapporto 16:9;
- il video base mostrava due item DLS invece del singolo link
  «Trascrizione del video»;
- la barra social era a sinistra, senza bordo superiore e con label xs non
  conforme;
- titoli e separazioni dell'editoriale non portavano la rampa responsive del
  markup.

## Hero riusabile

È stata creata la famiglia `hero/content-double` (`15631:5930`) perché nel
catalogo non esisteva alcun equivalente e il consumer era esplicitamente un
segnaposto. Le quattro varianti sono:

- xs `15631:5882`, 414×412;
- sm `15631:5893`, 768×724,75;
- md `15631:5906`, 1024×415,5;
- lg `15631:5918`, 1334×415,5.

La famiglia espone `Eyebrow`, `Heading`, `Body` e `breakpoint`, riusa le
frecce esistenti e documenta l'ancora kit `#carousel-hero-double` /
`content-hero-double-01.html`. L'immagine è un fotogramma rappresentativo del
GIF animato del kit: lo stato temporale resta una differenza runtime, non una
perdita di contenuto statico.

## Video e booleane

La main condivisa `Embed/Video` (`11302:10471`) è stata estesa con due BOOLEAN
retrocompatibili:

- `show-play`, default `true`;
- `show-controls`, default `false`.

Il video YouTube mantiene play visibile e controlli spenti. Il video base di
`hub-scheda` usa invece controlli visibili e play spento. Non è stata creata
una seconda famiglia: la variazione è una presenza/assenza ortogonale e il
portatore corretto è il ramo opzionale della main.

Le altezze 16:9 effettive sono **200,25 / 376,875 / 410,234375 / 504**. Il
valore md segue l'arrotondamento CSS misurato, non un clamp decorativo.

## Consumer e cancello visivo

Le colonne sm sono state riportate a 720 px; quelle md a 779,328125 px. La
barra social è ora allineata a destra, separata dal bordo superiore e usa
`Condividi :` a xs. Il video base ha il singolo link di trascrizione.

Gli export server-side mostrano hero, contenuti, CTA, card, video, social e
footer completi. Le differenze residue sono esclusivamente di runtime:

- il GIF del kit è animato, Figma conserva un fotogramma statico;
- l'iframe YouTube del kit non viene dipinto nel renderer del gate;
- i controlli nativi del browser possono cambiare vernice, mentre lo stato
  booleano e la geometria del consumer sono verificati.

La tavola `STATO — ciclo per schermata` è stata rigenerata dalla stessa fonte:
52 righe rese, colonna Delta senza wrap e margini della sezione 80 px su tutti
i lati. Lo screenshot finale conferma l'allineamento delle quattro colonne.

