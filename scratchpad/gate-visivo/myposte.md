# Sezione — area privata (myposte-index, profilo, bacheca, bacheca-messaggio, conti, carte)

62 riquadri esaminati, tutti i file dell'elenco `myposte.lista`.

## Header e footer

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ALTA | tutte, tutte le pagine | footer — badge "Crescere sostenibili" | fascia azzurra col logo bicolore + testo "Crescere sostenibili / Per un 2030 a zero emissioni" a sinistra | badge assente, sostituito da un'icona di immagine rotta (⊗) — su **tutti i 62 riquadri**, nessuna eccezione |
| MEDIA | tutte, tutte le pagine | breadcrumb | prima voce senza barra iniziale ("My Poste →" o "MyPoste →") | ogni breadcrumb Figma inizia con un carattere "/" spurio prima di "My Poste" (es. "/ My Poste → Bacheca") |

Header (fedbar/navbar, campanella, bollino utente "P"/"A") corretta ovunque; il nome utente cambia fra kit e Figma (Pierferdinando vs Anna Rita) ma è solo dato demo, non un difetto di resa.

## Difetti che valgono su più pagine

| gravità | pagine | blocco | kit | figma |
|---|---|---|---|---|
| ALTA | carte, conti, myposte-index | "Operazioni veloci" | icone e etichette distinte (Bollo auto, Bonifico SEPA, Bollette e pagamenti, Ricariche telefoniche, Ricarica Postepay, F24, …) | la **stessa** icona (lampadina) e la **stessa** etichetta "Preventivo Luce e Gas" ripetuta 8-9 volte |
| ALTA | carte, conti | "Elenco movimenti" | righe di movimento reali (Pagamento POS, Stipendio/pensione, Prelievo ATM, importi €) + toolbar "Numero movimenti: 243 / Scarica Excel / Scarica Pdf / Risultati per pagina" | la toolbar è assente; la lista mostra invece 5 righe identiche di un fondo d'investimento ("Denominazione fondo — BancoPosta MIX 3 - Classe A", stessi valori ripetuti) — contenuto della pagina sbagliato, non solo segnaposto |
| ALTA | carte, conti | pannello riepilogo (carta/conto) | riepilogo proprio della pagina: per Carte la card blu BancoPosta + saldo + "Carta di debito ****0392" + "Carta di credito"; per Conti l'IBAN, saldo disponibile/contabile, Condividi/Copia | sostituito in entrambe le pagine dallo **stesso** pannello "Nome utente / Password / Cellulare" con due box "Lorem ipsum dolor sit amet consectetur adipisicing elit." — un blocco di sicurezza/login riusato al posto del contenuto proprio |
| MEDIA | carte | nota sviluppo visibile | — | testo ".payment-card (myp.css:82-89): è un SVG statico senza CSS proprio nel kit, e no…" reso in chiaro sopra il pannello, al posto della card BancoPosta |
| BASSA | tutte le pagine con "Lorem ipsum"/segnaposto | testo | contenuti reali | segnaposto lorem ipsum diffusi (vedi tabelle per pagina) |

## myposte-index

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ALTA | lg, md, xs | "Il mondo Poste" | griglia di 10 card servizio (Conti, Carte Postepay, Servizi al cittadino, Telefonia, Risparmio postale, Posta e pacchi, Assicurazioni, Finanziamenti, Energia, Investimenti) con saldi reali | griglia assente; sostituita da una nota di sviluppo in chiaro: "10 × .dashboard-item > .panel.panel-cards.panel-cards-service.mode-ctaset.bg-yellow (myp.css:16-40): nessuna famiglia Figma corrispondente. Non disegnati…" — a **sm** invece la griglia è presente e corretta (incoerenza fra breakpoint) |
| MEDIA | lg, md, sm, xs | "Potrebbe interessarti" (carosello) | 3 card con foto e testi diversi (ragazza/uomo con occhiali/donna riccia) | le 3 card mostrano la stessa foto (ragazze su sfondo rosa) e lo stesso testo "Card Picture / Lorem ipsum…" ripetuto |
| BASSA | tutte | "In evidenza" | 2 card "Lorem Ipsum dolor amet" | 2 card "Card Picture mosaic stretch" — solo etichetta segnaposto diversa, struttura ok |

## profilo

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ALTA | lg, md, sm, xs | colonna testo accanto al cerchio percentuale | testo su larghezza piena ("Quid fieri et tue lorem ipsum dixit…") | testo incolonnato in una colonna larghissima ~40px: va a capo carattere per carattere ("Eius / tue / prolo/rum è / ic / level/lum / ROBU/R…") — contenitore troppo stretto |
| ALTA | lg, md, sm, xs | valore percentuale | cerchio "100%" | cerchio "25%" (la label accanto resta "100%" fra parentesi: dato incoerente) |
| ALTA | lg, md, sm, xs | "Datus personalorum et contactum" | card con E-mail, Cellulare, 2 indirizzi, link "Datus tuum gestorum" | card assente |
| ALTA | lg, md, sm, xs | 5 card di stato (Lorem ipsum sit + chip Completato/Attive/Non presente, "Il tuo Profilo e il tuo Contratto MiFID") | card con titoli e chip di stato distinti | sostituite da card generiche "Card simple" senza chip di stato né titoli distintivi |
| MEDIA | lg, md, sm, xs | banner "Risparmia tempo!" | assente nella pagina profilo (utente già loggato) | presente — blocco di login riusato a sproposito su una pagina per utente autenticato |

## bacheca

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| MEDIA | lg, md, sm, xs | campo ricerca | placeholder "Cerca nei messaggi" | placeholder letterale "placeholder-text" |
| MEDIA | lg, md, sm, xs | riga sopra la tabella | "Segna come letto" + "Elimina" + ordinamento "Dal più recente" accanto a "Seleziona tutti" | solo "Elimina" (a sm/xs) o nulla (a lg/md: solo "Seleziona tutti" + "Link"); "Segna come letto" e "Dal più recente" assenti a lg/md |
| BASSA | lg, md, sm, xs | riga messaggio | icona freccia "vai al dettaglio" + bottone "Ricevuta 2" per riga | icona spunta a doppio segno, nessun bottone "Ricevuta 2" |

## bacheca-messaggio

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ALTA | lg, md, sm, xs | intero corpo messaggio | card con titolo "Accedi ai nuovi servizi online riservati a te!", data, 3 icone azione, testo lungo, bottone "Scopri di più", disclaimer, sezione "Download" con 3 PDF | **intero blocco assente**: la pagina Figma mostra solo il banner "Risparmia tempo!" e poi va diretta al footer |

## conti

Vedi "Difetti che valgono su più pagine" (pannello riepilogo, elenco movimenti, operazioni veloci). Il messaggio di alert rosso in testa ("Messaggio lungo/Messaggio, con bottone…") è reso correttamente in entrambi, incluso il bottone "primary button" (segnaposto presente anche nel kit stesso, non un difetto Figma).

## carte

Vedi "Difetti che valgono su più pagine". I pulsanti selettore carta (4 pillole) sono corretti a tutte le bande.

## Corretti

- Header (fedbar, navbar, ricerca, campanella, bollino utente) su tutte le pagine e bande.
- Selettori a pillola (filtri bacheca, carte, conti) — testo e stato attivo coerenti col kit.
- Alert rosso in "Conti" (testo, bottone, icona).
- Struttura generale a due colonne di "Il tuo profilo" (intestazione + illustrazione) a lg/md.
- Icone social e copyright del footer (a parte il badge "Crescere sostenibili", vedi sopra).

## Da verificare misurando

- Percentuale "25%" vs "100%" in profilo: potrebbe essere un default di componente non impostato per variante, da controllare sul nodo Figma.
- Larghezza della colonna di testo accanto al cerchio percentuale in profilo: sospetto vincolo FIXED troppo stretto, da verificare con `absoluteRenderBounds`.
- Incoerenza di "Il mondo Poste" fra breakpoint (assente a lg/md/xs, presente a sm): da confermare se è un problema di modo/variante pinnato.
