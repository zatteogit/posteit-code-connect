# Commenti aperti su UI Library - Poste.it

Letti dalla REST (`GET /v1/files/:key/comments`) il 06/08.
**195 commenti · 159 radici · 104 risolte · 55 aperte.**

> La REST **non espone** un endpoint per risolvere un commento (cinque forme provate, tutte 404)
> e il Plugin API non ha `figma.comments`. Risolvere resta un'azione da interfaccia.

## 9 su un nodo che esiste ancora — lavorabili

| data | autore | page | il pin sta su | commento |
|---|---|---|---|---|
| 2026-08-06 | Matteo | Containment | INSTANCE:.building-blocks/advantage-detail-spec/contenitore | questo border non c'è su sm |
| 2025-11-12 | Matteo | Containment | COMPONENT:mode=center | +illu |
| 2025-11-10 | Matteo | Action | COMPONENT_SET:button/text/on-light | sistemare aspetto hover e pressed (segnalare a HTML) |
| 2025-11-09 | Matteo | Action | COMPONENT_SET:button/text/on-light | segnalare a HTML difformità dimensioni rispetto a button xs con label |
| 2025-11-05 | Matteo | Action | FRAME:button-text | segnalare ad HTML comportamento difforme dell'hover |
| 2025-11-05 | Matteo | Action | (nessun nodo sotto il pin) | segnalare ad HTML comportamento difforme su hover |
| 2025-10-26 | Matteo | Containment | FRAME:bg | controllare su kit: rispetto a versione no bg il separator rimane disallineato |
| 2024-06-21 | Matteo | Input | INSTANCE:.atom/input/OTP | segnalare a HTML che il supporting text dell'OTP dovrebbe essere italic, come gli altri |
| 2024-04-13 | Matteo | Containment | (nessun nodo sotto il pin) | si può togliere testo giustificato da HTML? |

## 46 il cui nodo non esiste più nel file

Il pin punta a un id che **non risolve**: materiale cancellato. Verificato in una call separata
su un campione di sei (`2882:34954`, `3447:60586`, `107:375`, `2120:1416`, `896:4899`,
`2583:5021`) con contro-prova su un id vivo, che risolve anche da un'altra page — quindi
«assente» e' una misura, non un limite del metodo. Uno solo, `6650:2723`, e' la **page**
`.backup`, che l'utente ha dichiarato inesistente. Nessuno di questi descrive piu' qualcosa
di visibile.

| data | autore | nodo del pin | commento |
|---|---|---|---|
| 2025-10-17 | Matteo | 6650:2723 → page `.backup` | @Gianluca Vicini |
| 2025-07-30 | Matteo | 2583:5021 | rinominato in 25 |
| 2025-07-30 | Matteo | 2583:5021 | verificare e aggiornare |
| 2025-07-30 | Matteo | 2583:5021 | rinominato da 40 a 50. MOLTO simile a quello in app. |
| 2025-05-21 | marina | 4049:127742 | @Matteo Sgambato la dimensione del font è errato |
| 2025-02-14 | Matteo | 2625:23339 | rivedere max-widths |
| 2025-02-06 | Matteo | 3417:18619 | check disattivi |
| 2025-01-30 | marina | 3056:34972 | @Matteo Sgambato frecce sono strane :-) |
| 2024-12-20 | Matteo | 2924:30718 | queto spazio non è eccessivo? |
| 2024-12-19 | Matteo | 2926:34515 | check spaziatura kit (perché 1?) |
| 2024-12-19 | Matteo | 2926:34515 | check spaziatura kit (perché 25?) |
| 2024-12-12 | marina | 2882:34954 | spazio errato |
| 2024-12-12 | marina | 2882:34954 | spazio errato |
| 2024-12-12 | marina | 2882:34954 | l'onda non è corretta |
| 2024-12-12 | marina | 2882:34954 | l'immagine è troppo piccolo |
| 2024-12-12 | marina | 2882:34954 | non torna il margine |
| 2024-12-12 | marina | 2882:34954 | dimensione errato |
| 2024-12-12 | marina | 2882:34954 | spazio errato |
| 2024-12-12 | marina | 2882:34954 | spazio errato |
| 2024-12-12 | marina | 2882:34954 | spazio è errato |
| 2024-12-12 | marina | 2882:34954 | margine a sinistra e destra è errato |
| 2024-12-03 | marina | 3447:60586 | footer sbagliato |
| 2024-12-03 | marina | 3447:60586 | frecce grandi |
| 2024-12-03 | marina | 3447:60586 | troppo padding |
| 2024-12-03 | marina | 3447:60586 | è sbagliata l'onda |
| 2024-12-03 | marina | 3447:60586 | mancano tutte le card gialle |
| 2024-12-03 | marina | 3447:60586 | font troppo piccolo |
| 2024-12-03 | marina | 3447:60586 | font troppo piccolo |
| 2024-12-03 | marina | 3447:60586 | font troppo piccolo |
| 2024-12-03 | marina | 3447:60586 | font troppo piccolo |
| 2024-12-03 | marina | 3447:60586 | titolo troppo grande |
| 2024-11-26 | Matteo | 896:4899 | OTP può avere stesa altezza degli altri campi? segnalare HTML |
| 2024-06-24 | Matteo | 2120:1416 | segnalare ad HTML cambio colore a disabled-90 |
| 2024-06-22 | Matteo | 2041:6398 | segnalare ad HTML colore diverso della virgola |
| 2024-06-21 | Matteo | 3665:27852 | segnalare cambio grafica e interazione a HTML |
| 2024-06-21 | Matteo | 2120:1416 | segnalare a HTML colore bordo |
| 2024-06-21 | Matteo | 2041:6398 | Segnalare a HTML che i testi non possono essere arancioni |
| 2024-06-18 | Matteo | 2015:3270 | importare card large mode |
| 2024-06-17 | Matteo | 749:42463 | form vecchi |
| 2024-06-17 | Matteo | 263:36386 | dalla 1.9 su xs il cerchio è centrato |
| 2024-06-17 | Matteo | 884:7513 | Segnalare a HTML: portare a 8 corner radius |
| 2024-06-13 | Matteo | 107:375 | color di feedback chiari aggiornati come da richiesta di Luigi |
| 2024-04-21 | Matteo | 2626:5970 | segnalare cambio colore icona |
| 2024-04-04 | Matteo | 7:1649 | segnalare a HTML: cambio colore icona button su hover e pressed |
| 2024-04-03 | Matteo | 107:375 | uniformare a evidence 60? |
| 2024-04-03 | Matteo | 107:375 | correggere: 90 |

**Raggruppati per pin morto** (i due grossi sono board intere sparite): `2882:34954` ×10, `3447:60586` ×10, `2583:5021` ×3, `107:375` ×3, `2926:34515` ×2, `2120:1416` ×2, `2041:6398` ×2, `6650:2723` ×1, `4049:127742` ×1, `2625:23339` ×1, `3417:18619` ×1, `3056:34972` ×1, `2924:30718` ×1, `896:4899` ×1, `3665:27852` ×1, `2015:3270` ×1, `749:42463` ×1, `263:36386` ×1, `884:7513` ×1, `2626:5970` ×1, `7:1649` ×1
