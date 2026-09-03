# Sezione: Homepage
Riquadri esaminati: 41 su 41

## Header e footer (difetti comuni a tutte le pagine)
- **ASSET** — Nel footer, il logo/badge **«Crescere sostenibili»** (accanto al copyright «© Poste Italiane 2025 - Partita iva») è **rotto**: al posto dell'immagine compare l'icona segnaposto ⊗ (immagine non caricata). Presente su **ogni** pagina e ogni banda esaminata (banner, home, menu — xs/sm/md/lg). Il resto del footer (colonne link, icone social, testo copyright, «Preferenze Cookie») corrisponde al kit, colori compresi (fascia gialla del footer corretta a tutte le bande).
- **Corretto**: header (top bar «Privati/Business/Premium/Chi siamo», bottone TG Poste, Assistenza/Area personale, navbar gialla con Menu/logo/ricerca) corrisponde al kit a tutte e quattro le bande, logo e larghezze comprese.

## banner
Bande esaminate: xs, sm, md, lg
| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ASSET | xs, sm, md, lg | footer — logo «Crescere sostenibili» | logo presente | ⊗ segnaposto (vedi «Header e footer») |

Corretti: banner hero del carosello (titolo, chip informativi, prezzo, bottone «Acquista online», foto, pallini di paginazione, frecce prev/next) a tutte le bande — nel confronto compare talvolta uno slide diverso fra kit e figma, ma è la normale rotazione del carosello, non una differenza di struttura.

## home
Bande esaminate: xs, sm, md, lg

**Sintesi**: sotto il banner hero, il corpo della homepage in Figma **non è la homepage del kit**: quasi tutti i blocchi di contenuto reale sono sostituiti da varianti generiche dei componenti con testo segnaposto («Lorem ipsum…», «Card Picture…», «+Button»/«Button»), ripetute molte più volte che nel kit. Il fenomeno è identico alle quattro bande (cambia solo il numero di colonne), per questo le righe sotto sono riportate una sola volta con banda «xs, sm, md, lg».

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA + CONTENUTO | xs, sm, md, lg | Ricerca sotto l'hero | due riquadri: «Cerca spedizioni» (campo di ricerca) + «Cerca un ufficio e prenota» (2 link + illustrazione) | un solo riquadro generico: titolo «Cosa stai cercando?» + campo «Cerca in Poste Italiane» |
| STRUTTURA + CONTENUTO | xs, sm, md, lg | «Servizi in evidenza» | riga/carosello di 7-8 icone circolari con etichetta (Bollo auto, Bonifico SEPA, Bollette e pagamenti, Ricariche telefoniche, Ricarica Postepay, F24…) + bottone «Vedi tutti» | 2 card grandi «Card Bg config default» con testo segnaposto «Lorem ipsum» ×2 e badge «PT» — componente diverso da quello del kit |
| STRUTTURA + CONTENUTO | xs, sm, md, lg | «In primo piano» | carosello paginato (pallini «○●») di 3 card con contenuto reale: «Poste Delivery Standard» (immagine paesaggio) + 2× «Creami EXTRA WOW 50» (conto BancoPosta) | griglia statica, senza paginazione, di 8+ card «Card Picture mosaic / mosaic stretch / stretch», tutte con la stessa foto di due bambine con palloncini/carte e testo lorem ipsum ripetuto, bottoni etichettati genericamente «Button» |
| STRUTTURA | lg (e riscontrabile anche a md/sm) | Intestazione «In primo piano» | compare una sola volta | compare **due volte** (sezione ripetuta, con altre 4 card «Card Picture» fra le due occorrenze) |
| STRUTTURA + CONTENUTO | xs, sm, md, lg | Griglia «Nuovo conto BancoPosta» (4 card 2×2, foto donna + link «Lorem ipsum eius») | presente | **assente**: al suo posto proseguono le card generiche «Card Picture…» già segnalate sopra |
| ASSET + CONTENUTO | xs, sm, md, lg | Banner campagna «Poste Guidare Sicuri» | immagine reale «RC AUTO» (persone + auto) | immagine segnaposto con scritta **«YELLOW CAMPAIGN»** al posto della creatività; bottoni etichettati **«+Lorem»** e **«Link href»** invece di «Scopri l'offerta» |
| STRUTTURA | xs, sm, md, lg | Banner «Poste Delivery Web» (full width, blu) e coppia «Poste Delivery Web» / «Nuova Postepay Digital» | presenti | **assenti** |
| CONTENUTO | xs, sm, md, lg | Sezione fashion «Card Trendy singola» (foto modella, scritta «TRENDY» in filigrana) ×2 | non presente in nessun riquadro kit catturato | presente, con testo lorem ipsum |
| STRUTTURA + CONTENUTO | xs, sm, md, lg | «Notizie» | 3 card con data reale «17 Ottobre 2022» e testo reale («Poste Italiane aderisce al mese dell'Educazione Finanziaria…») | 6+ card «Card news lorem ipsum dolor sit amet…» tutte identiche, datate «12 ottobre 2025» (segnaposto) |

Corretti: hero banner del carosello (stessa struttura del banner standalone); box «Cliente Business??» (il doppio punto interrogativo è verbatim del kit ed è riprodotto correttamente in figma, non è un errore); footer accordion a sm/xs con le stesse 5 voci («Lorem ipsum», «Area personale», «Assistenza», «Altri siti», «L'azienda» — l'etichetta «Lorem ipsum» è già così nel kit, quindi coerente); riquadro vuoto «…» prima del footer, presente in entrambi nella stessa posizione.

## menu
Bande esaminate: xs, sm, md, lg

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA | xs, sm, md, lg | Flyout «Menu» (hamburger) | aperto: colonne «Area personale / Conti e invio denaro / Operazioni» (o, in profondità, la lista «Operazioni» con link «Bonifico SEPA, Postagiro, Bollette e pagamenti…» e freccia indietro «Tutti i prodotti e servizi»), in overlay su pagina scurita sotto | **assente**: il pannello flyout non compare affatto; si vede solo la pagina sottostante «Poste Delivery Standard» come se il menu fosse chiuso |

Corretti: la pagina sottostante «Poste Delivery Standard» (hero con breadcrumb, titolo, elenco vantaggi, prezzo, bottoni «Acquista online»/«Scopri di più», sezioni «L'offerta / Convenienza e velocità / Anche online / Restituzione gratuita e Monitoraggio») corrisponde al kit punto per punto, a tutte le bande.

## Da verificare misurando
- Il blocco «Risparmia tempo! Accedi ora con le tue credenziali di Poste.it» (icona valigetta gialla) compare in figma dopo le card «Trendy» a tutte le bande, ma non è presente in nessun riquadro kit catturato in questa sequenza: non è chiaro se sia un componente reale del kit non incluso nelle catture o un blocco aggiunto solo in figma.
- Il numero esatto di card ripetute in ciascuna sezione placeholder di figma (servizi, «In primo piano», «Notizie») non è stato contato con precisione riquadro per riquadro: la tabella riporta l'ordine di grandezza («8+», «6+»), da confermare con un conteggio puntuale se serve per il dimensionamento del lavoro di correzione.
