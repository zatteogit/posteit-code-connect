# Demo animate in scocca — SPEC v2 (07/10, sostituisce le parti «linguaggio di movimento» di brief.md)

## Feedback dell'utente sulla v1
«un po' hai esagerato, un po' non sono coerenti… studiati bene le transizioni Liquid Glass su qualche reference».

Problemi concreti visti nei fotogrammi dei due piloti:
- La Home entra con gli elementi sfalsati: per mezzo secondo lo schermo è vuoto.
- Il cambio tab fa una dissolvenza incrociata lunga: due schermate sovrapposte e illeggibili.
- La zoom transition mostra Home e Patrimonio sovrapposti in trasparenza.
- Troppi effetti tutti insieme: anello del tocco, card che si schiacciano, goccia, sheen, rubber band, stretch.
- Ogni transizione ha una curva diversa.
- Dati incoerenti fra schermate: 26.786 € nella Home e 100.000 € nella pagina Patrimonio.

## Cosa dicono i riferimenti ufficiali
Fonti: Apple WWDC25 «Meet Liquid Glass» (session 219); «Build a SwiftUI/UIKit app with the new design» (323/284); Apple HIG Materials; Material 3 Expressive motion.
- **Il vetro sta SOLO sul livello di navigazione** (tab bar, toolbar, bottone indietro, controlli flottanti). Il contenuto (card, liste) non è vetro e non fa effetti da vetro: niente card che si gonfiano, niente sheen sulle card.
- **Stato a riposo quieto**: il vetro «si accende» solo al tocco. «Liquid Glass responds to interaction by instantly flexing and energizing with light»: l'elemento si gonfia appena (≈1.05–1.08) e si illumina dal punto toccato, poi torna. Lo fa solo il CONTROLLO di vetro toccato.
- **I controlli cambiano forma, non compaiono e scompaiono**: fra uno stato e l'altro il vetro si trasforma nel controllo successivo (la pillola scorre, la tab bar si compatta, il bottone indietro nasce dalla barra). Gli oggetti di vetro entrano ed escono modulando la lente (in Figma: scala 0.85→1 più opacità in 0.2 s, senza dissolvenze lunghe).
- **Menu e fogli nascono dal bottone** («the bubble simply pops open»), con la zoom transition dalla sorgente.
- **Scroll edge effect**: il contenuto si dissolve sotto le barre, quindi le barre restano leggibili.
- **Tab bar minimize on scroll down**: si compatta scorrendo verso il basso e torna piena scorrendo verso l'alto.
- **Cambio di tab: il contenuto cambia SUBITO** (in iOS non c'è transizione fra tab). Si anima solo la pillola.
- **Navigazione gerarchica = push standard iOS**: la nuova pagina entra da destra, la vecchia va a −30% e si scurisce di circa il 10%, ombra sul bordo. Il pop fa l'inverso.
- **Android, Material 3 Expressive**, per le versioni Minimal:
  - tab di primo livello = fade through, cioè uscita breve, poi entrata con scala da 0,92 a 1;
  - gerarchia = shared axis X (slittamento di 30 dp più dissolvenza);
  - card → dettaglio = container transform;
  - indietro = predictive back.
  
  Molle a due famiglie, coi token di Material 3: «spatial» con un po' di rimbalzo per posizione e misure, «effects» senza rimbalzo per colore e opacità. Ripple tenue: velo al 10%.

## Le regole v2 (valgono per tutte le versioni, così le 11 demo sono coerenti)
1. **Due sole curve, sempre le stesse**:
   - Transizioni di pagina (push, pop, zoom): `CUSTOM_SPRING` bounce 0, durata 0,50 s.
   - Controlli di vetro (pillola, tab bar che si compatta, bottone che si accende): `CUSTOM_SPRING` bounce 0,15, durata 0,35 s.
   - Opacità e colori: `EASE_OUT`, 0,20 s.
   - Android usa le stesse durate. Le molle spaziali hanno bounce 0,2, quelle sugli effetti bounce 0.
2. **Un gesto alla volta**: gesto → transizione → **pausa di lettura 1,2–1,5 s** su ogni schermata. Nessuna sovrapposizione fra due transizioni.
3. **Niente ingressi sfalsati e niente dissolvenze incrociate lunghe.** Le schermate sono opache: quella che arriva copre quella che parte. Uniche dissolvenze ammesse:
   - Prelogin → Home: 0,30 s, con la Home a 1,02 → 1;
   - fade through su Android: 0,09 s in uscita e 0,21 s in entrata.
4. **Tocco**: pallino discreto, 36 px, bianco al 35% sui fondi scuri e nero al 15% sui chiari, senza anello. Compare in 0,08 s, resta 0,15 s, svanisce in 0,15 s.
   - Se si tocca vetro: il controllo si gonfia a 1,06 e si schiarisce un po', poi torna.
   - Se si tocca una card o una riga: solo un velo di evidenziazione del 6% per 0,15 s, nessuna scala.
   - Android: ripple al 10% dentro i bordi dell'elemento toccato. Il cambio di forma solo sul bottone principale (Accedi).
5. **Pillola della tab**: scorre con la curva dei controlli; durante il tragitto si allunga al massimo a 1,10 in orizzontale, non di più. L'icona di arrivo prende il colore attivo quando la pillola arriva. Il contenuto della tab cambia nello stesso istante del tocco.
6. **Scroll**: flick realistici, cioè trascinamento breve e lineare, poi decelerazione `CUSTOM_CUBIC_BEZIER {0.15,0.85,0.3,1}` di 0,8–1,0 s.
   - Velocità da lettura: non più di 500 px per flick.
   - Rubber band SOLO in fondo all'ultimo flick, di 20 px al massimo. Su Android lo stretch è al massimo 1,02.
   - Barra di scorrimento sottile solo durante lo scroll.
7. **Tab bar minimize**: solo nella demo «Home · scroll».
   - Scorrendo giù la barra si compatta: le etichette scompaiono, la barra si abbassa e si restringe intorno alla voce attiva.
   - Scorrendo su torna piena, con la curva dei controlli.
8. **Zoom transition**: una sola per demo (card Patrimonio → pagina Patrimonio), e deve essere PULITA.
   - La pagina Patrimonio completa, opaca, parte esattamente dalla scatola della card e scala fino a schermo pieno (SCALE_XY e TRANSLATION sul gruppo pagina). Il raggio passa da quello della card a quello dello schermo.
   - La card sorgente si nasconde nello stesso istante. La Home sotto resta ferma e si scurisce del 15%.
   - Nessuna doppia esposizione: l'opacità della pagina passa da 0 a 1 nei primi 0,12 s, mentre è ancora grande quanto la card.
   - Il ritorno è l'inverso esatto.
   - Se in Figma non viene pulita, usa un push standard: meglio un push pulito che uno zoom sporco.
9. **Bottone indietro di vetro**: nasce con scala 0,85 → 1 e opacità in 0,2 s, in sincronia col push. Il titolo della pagina entra con la pagina, non a parte.
10. **Sfondo vivo** (richiesta dell'utente), ma lento e sotto la soglia di attenzione:
    - derive ≤ 20 px e scale ≤ 1,04 su cicli di 8–12 s, sfasati;
    - niente sheen ricorrenti;
    - l'Aurora può essere più ricca: le cortine ondeggiano lente, l'intensità respira e qualche stella brilla. Mai lampi e mai movimenti più veloci della UI.
    
    I cicli devono dividere la durata della timeline, così il loop non scatta.
11. **Coerenza fra versioni**: stessa coreografia, stessi tempi, stesse curve per tutte le versioni iOS; lo stesso vale per tutte le Android. Cambiano solo le schermate e lo sfondo vivo.

## Coreografie fisse
**Home · scroll (10 s, iOS e Android)**
1. Pausa iniziale di 0,8 s.
2. Flick sulle prime sezioni, pausa.
3. Flick: la tab bar si compatta (solo iOS), pausa.
4. Flick fino in fondo con piccolo rubber band, pausa.
5. Ritorno in cima: tap sulla status bar su iOS (EASE_IN_AND_OUT 0,6 s), flick verso l'alto su Android. La tab bar torna piena.
6. Pausa finale di 0,8 s, che coincide con lo stato iniziale.

**Navigazione (16–18 s)**
| t (s) | momento |
|---|---|
| 0,0–1,4 | Prelogin ferma |
| 1,4 | tocco Accedi |
| 1,6 | dissolvenza alla Home (0,30 s) |
| 3,0 | flick breve |
| 4,4 | tocco sulla card Patrimonio → zoom (Android: container transform) |
| 6,2 | indietro (iOS: bottone di vetro; Android: predictive back) |
| 7,6 | tab Operazioni (pillola; Android: fade through + indicatore) |
| 9,0 | tab Home |
| 10,2 | campanella → push Bacheca (Android: shared axis X) |
| 11,8 | indietro (iOS: swipe dal bordo, col dito che trascina) |
| 13,0 | tessera Carte Postepay → push Carte |
| 14,8 | indietro |
| 16,0 | flick in cima, poi pausa |
| fine | dissolvenza alla Prelogin (0,30 s) per chiudere il loop |

## Dati coerenti (prerequisito)
I numeri devono essere identici fra Home, pagina Patrimonio, Carte e Duo della stessa versione. Le versioni premium (Notte, Nazionale) hanno patrimoni sopra i 100.000 €; le Junior/Teen hanno la Postepay al centro. Un agente li sta allineando: prima di clonare le schermate nelle demo, rileggile.
