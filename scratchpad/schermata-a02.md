# Schermata `a02` — chiusa a Σ 0 (23/08)

## Esito

`a02 · Concept A (Elenco, no prezzo)` partiva da **Σ 1530**
(`−116 · −394 · −554 · −466`). Il consumer mostrava «L'offerta» al posto del
carosello «Scegli l'opzione»; la scatola errata aveva però un'altezza simile a
quella attesa, quindi il delta numerico sottostimava la gravità visiva.

| banda | kit | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 2475 | 2475 | 0 |
| sm | 2125 | 2125 | 0 |
| md | 2451,1875 | 2451,1875 | 0 |
| lg | 2412 | 2412 | 0 |

Il dump globale trova **200/200 frame**, **50 pagine**, zero monche, zero
geometrie stantie e zero sbordamenti; checksum **557.832,3888**.

## Diagnosi misurata

Il kit rende `#content-main` a **1022 · 1006 · 1094 · 1028** px e contiene:

- heading `Scegli l'opzione`;
- quattro include `cards-comparison-01.html`;
- viewport slick con 1/2/3 card visibili secondo banda;
- frecce e puntini (4 a xs, 2 da sm in su).

Figma aveva già il titolo corretto, ma il secondo `content-wrap` conteneva un
`main-pills` con «Convenienza e velocità», «Anche online» e «Restituzione
gratuita e Monitoraggio». Le altezze **962 · 652 · 596 · 618** spiegavano
perché la pagina apparisse solo moderatamente corta pur mancando l'intero
carosello.

## Intervento

È stata riusata la composizione `slick-h-scroll` già validata in
`scheda-default`, con:

- `Card/comparison/default`;
- `.atom/offer-box` precedente e corrente;
- `.atoms/carousel-arrows`;
- `.atoms/carousel-dots` e `.atom/carousel-dot`.

Il catalogo `scheda-default` contiene 11 card per mostrare la famiglia; il
consumer `a02` è stato ricondotto al markup reale: **4 card** e puntinazione
**4/2/2/2**. Non sono stati creati componenti, variabili o varianti nuove.

La main `Card/comparison/default` conserva ora la barratura su entrambe le
righe del prezzo precedente (`4€` e `al mese`), come il `<del>` del kit.

## Hero e spaziatura

Tre bande conservavano il placeholder «Scelta tra diversi formati» e la CTA
«Acquista online»; sm aveva già il contenuto reale. Sono stati ripristinati:

- la voce completa «Scelta tra diversi formati (5, 10, 20, 30, 40, 50 30,
  40, 50 e 100) Lettere di Vettura»;
- `Spedisci online` alle quattro bande;
- il margine 16 px fra lista e CTA a xs/sm (`mb-3 mb-md-0`).

Sul solo lg il carrier della prima voce era `FIXED 32` mentre il testo era già
alto 48: portato a 56 px, cioè 48 di testo + padding verticale 4+4.

Il blocco carosello riusato includeva nel proprio `paddingBottom` il margine
responsive `.content` **16/24/32/32**. In `a02` quel distacco era già
rappresentato dal contenuto successivo: mantenerlo avrebbe prodotto proprio
`+16/+24/+32/+32`. Il contributo è stato rimosso sulla sola istanza di pagina;
la main `layout/content` e gli altri consumatori sono rimasti fermi.

## Cancello visivo

Gli export server-side mostrano struttura, testi, asset, card, prezzi, CTA,
frecce e puntini corrispondenti al kit su tutte le bande. Il renderer locale
ha prodotto un falso negativo a xs/lg sulle istanze slot annidate; l'export
server-side e i `absoluteRenderBounds` confermano invece la presenza delle
card.

I diff a blocchi 8×8 sono **20,13 / 16,42 / 21,74 / 17,85 %**. La quota
residua è dominata da due stati runtime non sincronizzati nei PNG storici:
posizione/indice attivo del carosello e pulsante torna-su iniettato dal kit.
Non risultano sezioni mancanti, ritagli o contenuti statici divergenti.

## Seguito

La richiesta di verificare meccanismi di visibilità analoghi su
landing/iniziative resta una voce separata: `a02` non ha introdotto nuove
booleane. Il carosello usa composizione e cardinalità del consumer; gli stati
dinamici restano responsabilità dei componenti slick condivisi.
