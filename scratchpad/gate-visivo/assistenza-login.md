# Sezioni: Assistenza · Login

Riquadri esaminati: 39 (33 di `assistenza.lista` + 6 di `login.lista`), tutti aperti in ordine.
Pagine coperte: `assistenza-chiamaci` (lg/md/sm/xs), `assistenza-home` (lg/md/sm/xs), `assistenza-recupero-credenziali` (lg/md/sm/xs), `login` (lg/md/sm/xs).

## Header e footer

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | lg/md/sm/xs, tutte le pagine | footer — badge sostenibilità | logo "Crescere sostenibili." + "Per un 2030 a zero emissioni" nell'angolo del footer | placeholder "⊗" al posto del logo, su ogni pagina e ogni banda esaminata |

Header: nessun difetto rilevato — logo, menu "Privati/Business/Premium", icone aiuto/area personale, barra gialla di ricerca corrispondono su tutte le pagine e bande.
Resto del footer (colonne link, social, copyright): corrisponde al kit, inclusa l'etichetta "Lorem ipsum" letterale come voce d'accordion a sm/xs — è testo del kit stesso, non un'invenzione di Figma.

## assistenza-chiamaci

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| media | lg/md/sm/xs | accordion "Scopri di più" → "Tempi" | paragrafo lorem ipsum esteso + 2 voci con segno di spunta + secondo paragrafo | una sola riga placeholder "Contenuto espandibile dell'accordion.", checklist assente |
| media | xs | titolo sezione "Chiama" | centrato, come "Chiamaci" e il sottotitolo sopra | allineato a sinistra |

Corretti: le 4 card "Poste Assicura"/"Pacchi e Corrispondenza" (con relative illustrazioni colorate) sono duplicate identicamente in kit e figma a tutte le bande; il blocco "Cliente Business??" (comprese le tre voci e l'icona) corrisponde; l'elenco link del footer corrisponde riga per riga.

## assistenza-home

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | lg/md/sm/xs | bottone CTA sotto il testo intro | "Chatta con l'assistente digitale" | "Acquista online" (testo di un altro contesto, e-commerce) |
| alta | lg/md/sm/xs | 4 card "Contatta l'assistenza" | 4 icone/colori distinti (telefono viola, fumetto verde, matita arancio, pin blu) | stessa icona telefono su sfondo viola ripetuta su tutte e 4 le card |
| alta | xs | sezione "Domande frequenti" (pillole FAQ) | nascosta interamente a xs (assente dal DOM visibile) | resta visibile: le pillole eccedono la larghezza del viewport e il testo è tagliato a bordo pagina |
| alta | xs | 4 card "Contatta l'assistenza" | impilate a colonna singola, testo normale | restano affiancate su 4 colonne strette: il testo va a capo carattere per carattere ("Lore/m/ipsum/dolor/sit/…"), illeggibile |
| alta | xs | 2 card "Lorem ipsum" (fondo azzurro, fine pagina) | impilate a colonna singola | restano affiancate: la seconda card è tagliata fuori dal bordo destro del viewport |
| media | sm | 4 card "Contatta l'assistenza" / 5 card "Sicurezza online n" | il kit passa a 2 colonne (2×2 e 2+2+1) | resta a 4 e 3 colonne come a md, solo più stretto — manca la variante sm |

Corretti: la griglia "Sicurezza online n" (3+2 card a lg/md) e la lista "Link utili" (con le sue voci duplicate, comprese in kit) corrispondono; le pillole FAQ a lg/md/sm sono identiche nel testo e nel numero.

## assistenza-recupero-credenziali

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| media | lg/md/sm/xs | illustrazione riquadro "Sei un utente business?" | figura singola piccola (persona seduta con cronometro, toni blu/arancio) | illustrazione diversa e più grande (due figure gialla/verde con megafono e orologio) |
| media | lg/md/sm/xs | icona nelle 2 card "Lorem ipsum" (scelta credenziale) | cerchio pieno giallo, nessuna icona visibile | icona lampadina (bulbo giallo, filo blu) dentro il cerchio |

Corretti: struttura a 2 colonne (1 colonna a xs) delle card "Lorem ipsum"/"Prosegui", testi e riquadro "Sei un utente business?" corrispondono nel contenuto.

## login

| gravità | banda/e | blocco | kit | figma |
|---|---|---|---|---|
| alta | lg/md/sm/xs | icone app "BP"/"pp" nel riquadro "Accedi più velocemente" | due icone gialle con lettere (Bancoposta, PostePay) | due placeholder "⊗" |
| alta | lg/md/sm/xs (dove visibile) | immagine QR code | QR reale renderizzato | grande cerchio "⊗" al posto del QR |
| alta | lg/md/sm/xs | logo "Accedi con PosteID" | badge "PosteID NUOVO SPID" (blu/giallo) | placeholder "⊗" ellittico |
| alta | xs | riquadro "Accedi più velocemente" (QR + app) | assente: il kit lo nasconde del tutto a xs | resta visibile con tutti i placeholder, aggiungendo un blocco che nel kit non c'è a questa banda |
| — dichiarato | lg/md/sm/xs | icona prima di "Ipsum Business? Lorem qui" | icona valigetta | placeholder "⊗" — coincide con `business-account.svg`, gap noto e registrato (non è un difetto nuovo); l'area occupata è coerente con quella del kit |

Corretti: i testi placeholder latini ("Sed adescevit ut MyPoste…", "Inserisci ut asescit credescentiam") sono demo-content del kit stesso e compaiono identici in figma, non un'invenzione; struttura del form (campi, checkbox, bottone "Accedi") corrisponde a tutte le bande.

## Corretti

- Header/menu su tutte le pagine e bande.
- Struttura e testi delle card "Poste Assicura"/"Pacchi e Corrispondenza" (assistenza-chiamaci).
- Griglia "Sicurezza online n" e "Link utili" a lg/md (assistenza-home).
- Layout responsive (2 col → 1 col a xs) delle card "Lorem ipsum"/"Prosegui" (assistenza-recupero-credenziali).
- Form di login (campi, checkbox, bottone) a tutte le bande.
- Footer: colonne link, social, copyright (a parte il badge sostenibilità).

## Da verificare misurando

- Icona social "LinkedIn" nel footer: nelle viste a lg/md il terzo pittogramma sembra leggermente diverso da quello a sm/xs, ma alla risoluzione disponibile non è leggibile con certezza — va confrontato a piena risoluzione.
- Dimensione esatta dei placeholder "⊗" di login rispetto agli asset reali del kit (BP, pp, QR, PosteID): visivamente occupano uno spazio comparabile, ma un confronto pixel andrebbe fatto prima di dichiarare il gate chiuso.
