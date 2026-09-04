# Scheda prodotto e supporto

Confronto kit (sinistra, verità) ⇄ Figma (destra, ricostruzione) sui 65 riquadri elencati in
`scheda-prodotto-e-supporto.lista`, quattro pagine: `approfondimento`, `documentale`,
`glossario`, `scheda-default`.

## Header e footer

Header (fedbar + navbar + menu) risulta fedele su tutte le pagine e tutte le bande — nessun
difetto trovato. Il footer (footer) ha due difetti costanti, identici su ogni pagina e ogni banda:

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| ASSET | tutte | footer, angolo basso-sinistra | logo "Crescere sostenibili. Per un 2030 a zero emissioni" | segnaposto ⊗ (immagine assente) |
| ASSET | tutte | footer, riga social (terza icona) | icona LinkedIn ("in") | icona diversa, non riconoscibile come LinkedIn (si legge "UI"/"UI!" invece di "in") |

## approfondimento

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| CONTENUTO | xs/sm/md/lg | tabelle "Condizioni economiche per tutti i paesi" e "…in Europa" | intestazioni e righe reali (`Importo da trasferire (in euro)` / `Commissione MoneyGram (in euro)`, valori 9,00 / 14,00 / 18,90 …) | intestazioni e righe rimaste al segnaposto del componente: `Etichetta` / `Valore` ripetuto su tutte le righe, in entrambe le tabelle |

Per il resto (testo intro, breadcrumb, "...", struttura generale) la pagina corrisponde a tutte
le bande.

## documentale

Nessun difetto trovato. Struttura, tab (Persona/Previdenza/Beni e animali), card documento
(icona pdf + titolo + link), "Mostra altri risultati" e i due accordion in coda corrispondono al
kit a tutte le bande. Il contenuto è "lorem ipsum" **anche nel kit stesso**, quindi il testo
identico nei due lati è corretto, non un segnaposto dimenticato.

## glossario

Nessun difetto trovato. Griglia 2 colonne (sm/md/lg) e 1 colonna (xs), lettere dell'indice,
card dei lemmi con titolo e definizione, "Mostra altri" corrispondono al kit a tutte le bande.

## scheda-default

Pagina nota per i segnaposto: qui la ricostruzione Figma è sistematicamente un "campionario di
componenti" (Card Reactive, Card Picture, Card comparison, Card wizard, Pill showcase) con testo
Lorem-ipsum, mentre il kit mostra il contenuto reale della pagina "Poste Delivery Standard". A
tutte e quattro le bande la board Figma è alta solo il 70-75% del kit (xs: 10236 vs 16254; sm:
8043 vs 11084; md: 8063 vs 10612; lg: 7836 vs 10558) e si interrompe sempre nello stesso punto,
prima della fine della pagina kit.

### Struttura (blocchi kit assenti in Figma, tutte le bande)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| STRUTTURA | xs/sm/md/lg | "Come sottoscrivere" | presente: 3 blocchi icona+testo (Prendi un appuntamento, Cosa portare, Informati) | assente |
| STRUTTURA | xs/sm/md/lg | "Aliquam hendrerit ipsum" (promo app Postepay) | presente: screenshot telefono + testo + bottone | assente |
| STRUTTURA | xs/sm/md/lg | "Aenean fermentum nisi" (testo + foto uomo) | presente | assente |
| STRUTTURA | xs/sm/md/lg | "Aiutaci a migliorare" + "Parla con un consulente" | presenti, in fondo pagina | assenti (la board Figma finisce prima di arrivarci) |
| STRUTTURA | xs/sm/md/lg | Vantaggi (3 card sotto "Descrizione") | card con icona cerchio giallo + titolo + testo + bottone "Prosegui" | sostituite da "Card Reactive" (card fotografica), tipo di componente diverso da quello che il kit usa in questo punto |
| STRUTTURA grave | xs | griglie a 4 card ("Vantaggi"→Card Reactive, "Dolor amet mea"→Card Reactive, "Lorem ipsum"→Card Picture) | tutte le griglie equivalenti (es. "Cards Reactive basic") impilano **a 1 colonna piena larghezza** | restano **a 4 colonne strette (~95px)**: il testo va a capo carattere per carattere e persino il titolo si spezza a metà parola ("Card React" / "ive"). Difetto responsive sistematico, ripetuto 3 volte sulla pagina |
| ASSET | xs/sm/md/lg | banner "Poste Guidare Sicuri" ripetuto più volte nella pagina | alterna due immagini diverse: tag "Yellow Campaign" e lettere gonfiabili "RC AUTO" | mostra sempre e solo "Yellow Campaign"; l'immagine "RC AUTO" non è mai comparsa in nessuna delle istanze osservate |

### Contenuto (segnaposto rimasti, per blocco)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| CONTENUTO | xs/sm/md/lg | breadcrumb in cima | `Home privati / Pacchi / PosteDelivery Standard` | `Home privati / Livello / Foglia` (segnaposto letterale) |
| CONTENUTO | xs/sm/md/lg | banner informativo sotto l'hero | "Nuove condizioni economiche di alcuni servizi postali universali in vigore dal 27 giugno 2022 e dall'8 agosto 2022." | testo di istruzione per lo sviluppatore rimasto in chiaro: "Messaggio, con bottone, utilizzando col-xs-12, col-sm-8, col-md-9 in questa porzione." |
| CONTENUTO | xs/sm/md/lg | prezzo nell'hero | "A partire da 250mila€ / 8,99€ / fino al 31/12/2016" | "Advantage / 7,00€ / 8,99€ / Lorem ipsum dolet" — etichetta e testo non sostituiti |
| CONTENUTO | xs/sm/md/lg | card "Descrizione" | testo completo: bullet list "La semplicità di un'offerta completa", sezione "Tentativi di recapito giacenza gratuita", sezione "Restituzione gratuita e Monitoraggio" (compare due volte, quirk del kit stesso) e logo/testo "cdp" | solo un paragrafo generico; bullet list, le due sezioni con titolo e il blocco cdp sono assenti |
| CONTENUTO | xs/sm/md/lg | "Link utili" | 8 link reali (Simula il costo del fido, Trasparenza bancaria, Promozioni e sconti, Modulo chiusura conto, …) | 3 link col segnaposto letterale "Voce elenco" ripetuto |
| CONTENUTO | xs/sm/md/lg | accordion "Scopri di più" | 7 voci reali (Tempi, Prezzi, Formati, Rimborsi, Giacenze, Monitoraggio, Documenti), "Tempi" aperta con testo | 3 voci col segnaposto letterale "Titolo accordion", una aperta con "Contenuto espandibile dell'accordion." |
| CONTENUTO | xs/sm/md/lg | carosello "Scegli l'opzione" | card brandizzate "Poste Delivery Standard" con elenco reale (Carta di debito per il 1° intestatario, Home banking e APP, Report uscite ed entrate, Sconti BancoPosta, Un Carnet di assegni all'anno) | card generiche "Card comparison" con bullet segnaposto "Lorem ipsum dolet sicut amet sint simplicitur"; la struttura (carosello di card prezzo) è invece corretta |
| CONTENUTO | xs/sm/md/lg | intestazioni delle griglie foto ("Dolor amet mea") | titolo reale "Dolor amet mea" sopra le card "Cards Reactive basic" con testo descrittivo reale | titolo lasciato "Lorem ipsum" sopra le card "Card Reactive"/"Card Picture", con testo e foto stock generiche non pertinenti (donne coi capelli afro, uomo con impermeabile giallo) al posto delle immagini a tema Poste (RC Auto, Postepay, Poste Guidare Sicuri) |

## Corretti

- **documentale** — tutte le bande, corrisponde interamente al kit.
- **glossario** — tutte le bande, corrisponde interamente al kit.
- **approfondimento** — struttura, breadcrumb, testi introduttivi e header/footer corrispondono; unico difetto le due tabelle (vedi sopra).
- **scheda-default** — hero (titolo, sottotitolo, bullet list, immagine, CTA), header e footer del componente, e la parte iniziale della sezione "I vantaggi"/"Link utili" impaginano correttamente; è il contenuto e l'estensione della pagina a mancare.

## Da verificare misurando

- Icona sociale "LinkedIn" nel footer: a bassa risoluzione il glifo non è leggibile con certezza al 100%; sembra un'icona diversa da "in" ma andrebbe controllato a piena risoluzione.
- Un cerchio blu "torna su" del kit (approfondimento, banda lg) appare a cavallo del confine fra le due metà dello screenshot: non è chiaro se sia un vero elemento fisso del kit assente in Figma o solo un artefatto del croppino a due colonne.
- "Come attivarla": a xs il kit trasforma la lista dei canali in un menu a tendina (`<select>`); nelle poche battute di Figma osservate prima che la board finisse, la lista compariva ancora come elenco di link semplice, senza intestazione "Come attivarla" né trattamento a tendina — andrebbe confermato con un confronto più mirato su questo singolo blocco.
