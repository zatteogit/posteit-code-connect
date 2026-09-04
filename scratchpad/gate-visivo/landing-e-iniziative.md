# Sezione — Landing e Iniziative

Cancello visivo su 4 pagine (`landing`, `premium`, `posteid`, `milano-cortina`), 4 bande
(xs/sm/md/lg), 69 riquadri esaminati integralmente.

## Header e footer

- **Header/topbar** (☰ Menu · logo Posteitaliane · 🔍): corretto su tutte le pagine e
  bande, incluse le varianti senza "Menu" testuale a sm/xs. `milano-cortina` ha un
  mega-menu diverso (Privati/Business/Premium/Chi siamo/TG Poste + Assistenza + Area
  personale): corretto, testo e struttura combaciano.
- **Footer "semplice+esteso"** (usato da `landing`, `premium`, `posteid`):
  | gravità | banda/e | blocco | kit | figma |
  |---|---|---|---|---|
  | alta | tutte | logo sostenibilità | logo "Crescere sostenibili." a sinistra della riga di copyright | **segnaposto ⊗**, nessun logo |
  | media | tutte | 3° icona social | LinkedIn ("in") | glifo non pertinente ("U!"), non è LinkedIn |
- **Footer "esteso" di `milano-cortina`** (colonne L'azienda/Area personale/Canali/…):
  | gravità | banda/e | blocco | kit | figma |
  |---|---|---|---|---|
  | alta | tutte | logo sostenibilità | logo presente | **assente, nemmeno il segnaposto ⊗** |
  | bassa | tutte | ordine icone social | Facebook, X, LinkedIn, YouTube, Instagram | Facebook, X, LinkedIn, **Instagram, YouTube** (ultime due invertite) |
  | bassa | tutte | copyright | "© Poste Italiane 2025" | "© Poste Italiane **2026**" |

## Difetti che valgono su più pagine (`landing` + `premium`, stessa famiglia di blocchi)

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | tutte | **Domande test** | pannello form completo: titolo "Lorem ipsum", paragrafo, campi Codice fiscale/Email/Telefono, bottoni Annulla/Conferma i tuoi dati | **riquadro bianco completamente vuoto**, nessun campo, nessun testo |
| alta | tutte | **Card Picture** (griglia "Lorem ipsum dolor", 10 card) | foto di una singola ragazza (felpa gialla), testo "Contenuto con picture cablata (con CROP dell'immagine).", **un solo** bottone "Button label" | foto **completamente diversa** (due ragazze in volo su fondo rosa), testo generico lorem diverso, **due** bottoni ("+ Button" e "→ Button") non presenti nel kit |
| alta | tutte | **Main pills Lead** | testo dentro un contenitore **a bolla arrotondata** (pill/speech bubble) su sfondo azzurro chiaro | testo **piano**, senza contenitore/sfondo |
| media | tutte | **Card Reactive basic** (3 card sotto Main pills Lead) | varietà di contenuto: 2 card con illustrazione "persone" + 1 bottone, 1 card centrale con **lista puntata a spunte** + link; icone diverse per ogni card | **3 card identiche**, generiche, icona lampadina uguale per tutte, **due bottoni per card** (kit ne ha uno solo); persa la variante a lista puntata |
| media | tutte | **Domande frequenti** (griglia "default-icon center", 11 card) | titolo testo piano "default-icon center", icona documento su sfondo azzurro | titolo diventa **link blu con freccia** "Card simple icon" (testo e stile diversi), **icona diversa** (telefono su sfondo viola anziché documento) — ripetuto su tutte le 11 card |
| media | xs | **Domande frequenti**, layout griglia | **1 colonna**, card a piena larghezza, sempre | la maggior parte delle card rende **2 per riga**, solo le ultime tornano a piena larghezza — griglia incoerente con il kit |
| bassa | tutte | Banner "Poste Guidare Sicuri" (carosello promo) | immagine "RC AUTO" (persone + lettere 3D gialle); bottone "Scopri l'offerta" | immagine **diversa** ("YELLOW CAMPAIGN", tag/etichetta gialla); bottoni con testo **segnaposto letterale** "+ Lorem" e "→ Link href" invece di un'etichetta reale |
| bassa | tutte | Pallini/paginazione hero carosello | riga di controlli (pausa + 5 pallini) **sotto** l'immagine hero, su sfondo bianco | riga di controlli **dentro** il pannello colorato dell'hero, in basso a sinistra |

## landing

Nessun difetto ulteriore oltre a quelli condivisi sopra: struttura, ordine dei blocchi e
conteggio (hero → Main pills Lead → 3 Card Reactive → 3 banner Poste Guidare Sicuri →
Domande frequenti 11 card → Domande test → Card Picture 10 card → Scopri di più → footer)
combaciano col kit a tutte le bande.

## premium

Stessa composizione di `landing` (hero PosteMobile), stessi difetti condivisi sopra,
nessuna differenza aggiuntiva propria della pagina. Verificato integralmente su tutte le
29 immagini della lista (lg 4, md 5, sm 8, xs 12).

## posteid

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | tutte | **"Le tue credenziali SPID"** | pannello presente: titolo, "3 credenziali attive", bottone "+" | **sezione assente**, non compare da nessuna parte |
| alta | tutte | **card "Dati dell'Operatore"** | card strutturata: badge "Stato attivo" con icona, 2 riquadri dati (Data Attivazione, email), link "Gestisci Dati identità Operatore personali" | sostituita da una card generica **"Card simple"** con testo lorem ipsum e due bottoni placeholder — perde tutto il contenuto reale |
| media | tutte | card "Dati dell'Organizzazione" | badge "Stato attivo" + 3 riquadri dati separati (Data Attivazione, 2× Nome utente) + link "Visualizza dati dell'Organizzazione" | ridotta a un'unica riga di testo piatto "Lorem ipsum Stato attivo · Data attivazione 22/10/2024" + due bottoni placeholder non nel kit; persi i riquadri dati e il link |
| media | tutte | logo PosteID nell'header | badge "Poste ID — NUOVO ABILITATO SPID" (logo di prodotto) | **pillola generica gialla/blu** senza testo, non il logo reale |

## milano-cortina

Header (mega-menu) e struttura generale corretti. Unici difetti sono quelli di footer
già elencati in "Header e footer" (logo sostenibilità assente, ordine icone, anno
copyright).

## Corretti

- Header/topbar su tutte le pagine e bande (landing, premium, posteid, milano-cortina).
- Mega-menu di `milano-cortina` (voci, ordine, badge TG Poste).
- Sezione "Scopri di più" (accordion Tempi/Prezzi/Formati/Rimborsi/Giacenze/
  Monitoraggio/Documenti): struttura, testi e stato espanso/collassato combaciano su
  `landing` e `premium`, tutte le bande.
- Contenuto testuale dei banner "Poste Guidare Sicuri" (titolo e corpo) — solo l'asset e
  i bottoni differiscono, il testo è identico al kit.
- Struttura generale della pagina `posteid` (header/title/footer) a parte i due blocchi
  segnalati sopra.
- Ordine e conteggio dei blocchi principali su `landing` e `premium` (nessun blocco
  mancante o duplicato, nessuna inversione d'ordine).

## Da verificare misurando

- Icona "U!" nel footer semplice: non è chiaro se sia un carattere/icona di un font
  diverso caricato per errore o un componente sbagliato — da aprire in Figma per
  identificarla.
- Comportamento esatto della griglia "Domande frequenti" a xs (perché le card tornano a
  1 colonna solo nelle ultime righe) — sospetto un auto-layout "wrap" configurato in modo
  incoerente col resto della griglia.
