# Specifiche iPhone Duo (dal kit Apple nella sezione 2338:18077, misurate)
Component set di riferimento da istanziare/studiare: «Examples/Tab Bars» 2338:18175, «Examples/Toolbars» 2338:18078, «Examples/Sheets (Modals)» 2338:18230, «Examples/Keyboard» 2338:18577.
Bezel ufficiali già usati: set «iPhone Duo» 2265:25982 (aperto 2265:25983/Star White 2265:25991; chiuso 2265:25989/Star White 2265:25997). createInstance funziona anche se le property danno errore.

APERTO = «Screen=Inner, Orientation=Landscape» 951×669 (piega verticale a x≈475; niente Dynamic Island).
 - BARRA VERTICALE a destra: frame x 867–951 (84 di larghezza), auto-layout verticale gap 8, padding 24 top / 24 right / 24 bottom / 12 left → colonna utile larga 48 a x 879.
   · in alto: status bar verticale 48×86 a y 24 (ora «9:41» + cerchio livelli con wifi/batteria), poi a y 122 un «Button Group» a pillola 48×164 (raggio 296, padding 10/6) con le azioni di pagina (per Poste: notifiche, assistenza, profilo);
   · in basso: «Tab Bar» verticale 48×210 a y 375 (pillola vetro, SOLO ICONE, voce attiva con bolla di selezione) e sotto il pulsante Cerca tondo 48×48 a y 597.
   · Poste ha 5 tab (MyPoste, Operazioni, Pwallet, Mappe, Menu): stanno nella pillola verticale solo icone (ogni voce ~44 alta), il Cerca resta il cerchio separato in fondo; se non entrano, regola la pillola alta ma mantieni i margini 24.
 - TOOLBAR in alto: fascia 84 (padding 24/24/12/20), titolo a sinistra a x 20 y 37 (22 alto); area riservata fotocamera a destra 883,24 44×48 (non metterci nulla).
 - Contenuto: x 0–867. Due pannelli ai lati della piega: sinistro 20–463, destro 487–851 circa. Nessun testo a cavallo della piega.
 - NIENTE home indicator orizzontale, niente tab bar in basso, niente rail a sinistra, niente pillola in alto al centro.
CHIUSO = «Screen=Outer, Orientation=Portrait» 466×678 (non 465×677: allinea le misure).
 - BARRA VERTICALE a destra x 382–466 (84), padding 24/24/24/12, colonna 48 a x 394: fotocamera (punchout 48×42 a y 24, lente Ø37 a 399,29 → zona intoccabile), status verticale 48×86 a y 74, Button Group 48×164 a y 172, Tab Bar verticale 48×210 a y 384, Cerca 48×48 a y 606.
 - TOOLBAR in alto 84: titolo a x 20 y 37, larghezza utile 366.
 - Contenuto: x 0–382 (margini 16–20). NIENTE tab bar in basso, niente home indicator.
Materiale delle barre: Liquid Glass (pillole bianche traslucide con ombra morbida), leggibili sul campo giallo; voce attiva in blu Poste #0047BB (o navy per Premium). Mai pillole gialle su giallo.
Studia le istanze del kit con uno screenshot (es. 2338:18176, 2338:18214) prima di disegnare.

## GRIGLIA A COLONNE (aggiunta 30/09, vincolante)
Fonti: Apple HIG «Designing for iPhone Duo» (2026); Material 3 window size classes; Microsoft Surface Duo dual-screen patterns.
APERTO 951×669 (regular width, landscape, barra a destra 867–951):
 - due pannelli divisi ESATTAMENTE sulla piega x 475 (split arrangement: primario a sinistra, secondario a destra);
 - margini: 24 dal bordo sinistro, 24 prima della barra (fino a 843), 12 per lato sulla piega → contenuto sinistro 24–463 (439), destro 487–843 (356), spaziatore 24 sulla piega;
 - griglia pari: 4 colonne per pannello (8 totali), gutter 16 → colonne 97,75 a sinistra, 77 a destra; la piega cade sempre nello spaziatore, mai dentro una colonna o una card;
 - allineamento orizzontale tra pannelli: titolo del pannello destro sulla stessa linea del saluto/titolo sinistro, prima card destra alla stessa quota della prima card sinistra;
 - i controlli che riguardano un solo pannello stanno in cima a quel pannello (non nella barra);
 - niente elemento che attraversa la piega (salvo fondali/immagini a tutta larghezza non interattivi).
CHIUSO 466×678 (compact width, barra a destra 382–466 con lente Ø37 a 399,29):
 - una colonna: margini 16 → contenuto 16–366 (350); griglia 4 colonne da 75,5, gutter 16;
 - CORRETTO il 30/09: il chiuso è il pannello DESTRO (trailing) dell'aperto, non il sinistro. All'apertura il contenuto che si stava guardando resta dov'è, a destra, alla stessa scala e con la barra verticale; il pannello sinistro (leading) accoglie il contenuto complementare/nuovo (lista, sidebar, secondo livello). Fonti: Apple Tech Talk 111463 («elements like alerts move to the trailing side… closer to where they'll appear as the device closes and the experience continues on the outer display»); video hero di apple.com misurato fotogramma per fotogramma; Android «Learn about foldables» (stesso contenuto + contenuto complementare); split view list-detail (lista a sinistra, dettaglio a destra);
 - stessi componenti dell'aperto ridimensionati alla colonna, niente tessere tagliate a destra.


## CONTINUITÀ APERTURA/CHIUSURA (30/09)
- Chiuso 466×678 = pannello destro 474×669 dell'aperto, allineato al pixel (schermo esterno a x 8 sull'anta, pannello destro con contenuto spostato di 8 e righe 5..674).
- Il pannello sinistro è il contenuto nuovo: parte spento (−34%) e sfocato (raggio 18), si mette a fuoco 0,3 s dopo l'assestamento: luce 0,42 s, raggio a zero in 0,33 s, curva morbida, lieve scala 1,06→1. Nessuna dissolvenza tra due immagini.
- Il contenuto non scorre a sinistra: resta fermo a destra; eventualmente è la scena (il telefono) a ricentrarsi, prima della messa a fuoco.
