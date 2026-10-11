# Set 04 · Glass chiara (SECTION 2883:31) — stato al 08/10 (quota Figma MCP esaurita)

Script in `rollout/js56/` (tutti idempotenti). File `S0ylugrYCEhHT8Y7YB0bu0`, page 2883:30.

## FATTO
- **Home 2886:59584 · Duo chiuso 2887:30141 · Duo aperto 2887:32185**: card «Abilita il tuo Conto o la tua Carta» già corretta
  da un giro precedente (badge 3339:9695/3347:9687/3348:9679 nascosti; titolo grande 3339:9698/3347:9690/3348:9682;
  descrizione 3351:9663/9664/9665; CTA «Abilita ora»). Verificato, nessuna scrittura.
- **Bacheca 2886:59867**: tab «Messaggi / Documenti e contratti», «Cerca in posta in arrivo», «Seleziona» già presenti
  (giro precedente); flottante 2886:60193 e campo 2886:60196 nascosti. Verificato.
- **Prelogin 2884:30** (riconosciuto): Pwallet PIENO costruito, blocco 3364:28872 (AL verticale, y 542): titolo + info ·
  card «Il tuo cashback» 3369:9631 (prima, come produzione) · A portata di mano (pila Raccomandata / Prenotazione MA400) ·
  Carte di pagamento (pila carte Green+Evolution clonate da Carte 2885:22531/22532, saldo ****8241 «***,** €», pill
  «Inquadra QR Code per pagare») · Documenti personali (pila 5 documenti, Codice fiscale in primo piano, Postepass, pill
  «Inquadra QR Code per identificarti») · Carte fedeltà 2×2 (Equì, Esselunga, OVS, Tigotà). Card «Scopri il Pwallet» 2884:68
  e titolo vecchio 3335:29450 nascosti. Frame 874 → **2404**, Home Indicator 2884:80 in fondo. Operazioni (4 tessere) erano
  già presenti. Screenshot: 04fix/after_prelogin.png (prima dell'aggiunta cashback).
- **Tab bar «Mappa» → «Mappe»** (decisione utente): Home, Operazioni, Patrimonio, Carte, Duo portrait (5 label).
- **Promo Pay&Dream → Pay&Win** (titolo «Postepay Pay&Win», testo produzione, badge «Concorso» nascosto, card resa visibile):
  Home 2886:59705, Duo chiuso 2887:30381, Duo aperto 2887:32486.
- Bacheca: promo Pay&Dream (2886:59915) LASCIATA NASCOSTA — Zenit Bacheca non ha promo, produzione non mostra la Bacheca.

## RESTA
1. **Icona Pwallet Zenit** (Home, Operazioni, Patrimonio, Carte, Duo chiuso/aperto/portrait) + «linee fibra» → «Linee Fibra»:
   lanciare `js56/icon_fibra.js` (copre 04, 05, 06 in una chiamata). Poi controllo visivo del peso (tratto 0,3–0,5 px se serve).
2. **«Le tue attività» → appuntamento UP** (Home, Duo chiuso, Duo aperto): card «Il tuo Ufficio Postale preferito» →
   «Prenotazione» · «MB601» · «08 Ott 2026, 15:30» (semibold) · «VIA RENZO DE FELICE SNC 2» · «Vai al dettaglio →».
   Prima lanciare `js56/inspect_promo.js` (sola lettura) per avere gli id dei testi della card; date/indirizzo si aggiungono
   clonando il testo descrizione della card Abilita sorella.
3. **Promo online in «Potrebbe interessarti»** (Home, Duo chiuso/aperto): ordine «Hai un Conto o una Evolution?» ·
   «Spedisci da casa in un attimo» · «Postepay Pay&Win» · «Poste Vita» · «PEC Postecertifica»; la card Pay&Win resta quella
   con l'immagine Pay&Dream; il modulo «Poste Delivery Web» della Home → «Spedisci da casa in un attimo» · «Poste Delivery Web:
   prepara la spedizione e programma il ritiro del tuo pacco» · «Scopri di più». Struttura card: titolo + descrizione
   (spesso nascosta, da rendere visibile) in «Text Container», CTA solo freccia. `inspect_promo.js` dà gli id.
4. Screenshot dopo e controllo (Home, Duo), ricollocazione SECTION: prelogin finisce a y 188+2404=2592, riga Duo a 3012 → ok.

## Terza ripartenza (08/10 pomeriggio) — FATTO (script in rollout/js_r3/, letture/verifiche REST in rollout/r3/)
- Icona Pwallet Zenit (istanza remota outline s, 24px, tratto 0,4 px stesso colore) su Home, Operazioni, Patrimonio, Carte, Duo
  chiuso/aperto/portrait (istanze 3385:9732…9744); glifo SF del Tab 3 lasciato visibile a opacità 0 (nasconderlo faceva salire
  l'etichetta). «linee fibra» → «Linee Fibra».
- CANONE: Liquidità Home/Duo/portrait 14.664,12 €; promo carosello = 5 online nell'ordine (HC=ex Buoni, SP=clone di PosteMobile,
  PW, PV=ex Perfetta, PEC=ex PosteMobile); descrizione visibile su PW/SP/PEC, nascosta sulle card con foto (HC, PV) come la card
  Perfetta originale; modulo hero «promo · Poste Delivery Web» nascosto (Home, Duo chiuso, Duo aperto).
- «Le tue attività»: card appuntamento (Prenotazione · MB601 · 08 Ott 2026, 15:30 semibold · VIA RENZO DE FELICE SNC 2 · Vai al
  dettaglio) su Home 2886:59690, Duo chiuso 2887:30366, Duo aperto 2887:32471.
- Prelogin: pallini «••••,•• €», «•••• 1234», documenti «•••••••••». Carte: «•••• 1234».
- Bacheca 2886:59867: «Seleziona» in testata accanto ai bottoni, tab segmentati sotto, riga ricerca 3356:9598 e chip 2886:59870
  nascosti; barra flottante 2886:60193 (bottone tondo Filtra 48 + capsula «Cerca in posta in arrivo» 2886:60194/60196) a y=H−82;
  «• Eseguito» tolto dalle righe meta; frame 2091 → 2009.
- Fondale esteso (x −60, +120): rect «fondale esteso…» sotto il contenuto su prelogin, Home, Operazioni, Bacheca, Patrimonio, Carte,
  portrait; fondali Duo 2887:30463 / 2887:32360 allargati; Home 2886:59584 ora clipsContent.
## RESTA
- Nessun punto aperto sui contenuti. Demo navigazione 2884:43563: ancora «DA COSTRUIRE».

## Correzioni coordinatore (08/10 sera)
- Promo «Potrebbe interessarti»: titolo + descrizione + CTA visibili su tutte e cinque le card (Home, Duo chiuso/aperto, demo 05).
  Carosello allungato a un'altezza comune (telefono 290 → 356/357, Duo 276 → 339/340, demo 05 → 362); le foto (Hai un Conto,
  Poste Vita) restano a misura e scendono sotto il testo (imageTransform CROP ricalcolato); gli sfondi a grafico tagliati senza
  deformare; frecce CTA quasi invisibili portate al colore del titolo.

## Commenti utente, secondo giro (08/10 sera)
- Bacheca: righe messaggio piatte come WIP 1394:2667 (chiara) / 1394:2063 (scura): niente card né vetro (fondi/BG/Glass nascosti,
  raggio 0, padding laterali 0 con variabili sganciate, paddingBottom 16, gap 16), filetto in basso 1 px (nero 9% sul 04, bianco
  20% su 05/06). 17 righe, barra flottante ricollocata (04 H 2009, 05/06 H 1684).
- Prelogin, pile del Pwallet: sul 04 le card sono già superficie piena (niente GLASS). Su 05/06, in «A portata di mano» e «Documenti
  personali» le card dietro hanno Glass Effect nascosto, superficie piena 94% (05 #2A2A2C, 06 #16263A) e filo di luce in alto
  (bianco 18%, 1 px); vetro solo sulla card davanti. Carte di pagamento: immagini, nessun vetro. Offset della pila invariati (canone 04).
- Pallini dei documenti su una riga (textAutoResize WIDTH_AND_HEIGHT) in 04/05/06.
- Controllati senza modifiche: nome nei prelogin (sta su una riga in 04/05/06), header Home (capsula intera, nessun avatar),
  «Personalizza» in Operazioni (pillola senza icona, nessuna sovrapposizione).

## Giro di coerenza (08/10 sera) — contenuti + vetro + struttura (script in rollout/sera456/js, render in sera456/pre|post)
Contenuti (decisioni utente della sera):
- Home, Duo chiuso, Duo aperto: card «Abilita il tuo Conto o la tua Carta» nascosta e poi cancellata; «Le tue attività» = sola Prenotazione MB601.
- «Potrebbe interessarti»: Pay&Dream (Concorso) · «Fai un gesto d’amore · Acquista online la tua polizza vita.» (la card master che diceva
  «La perfetta soluzione assicurativa» su 05/06 è stata riscritta) · poi le 5 promo online nell’ordine del canone, riportate visibili e
  alla misura delle card master (204×290 telefono, 194×276 Duo: GPT aveva ridotto le card a 290 su richiesta dell’utente e nascosto le 5 online).
- Bacheca: card sotto ogni messaggio (05 `#1C1C1E` 72% · 06 `#132233` 72% · stroke bianco 16% · GLASS Apple; 04 come le card della
  Glass chiara: bianco pieno + ombra 12% y8 blur40), raggio 16, padding 12, righe in HUG (tolti minHeight/altezze fisse); banner compatto
  «Postepay Pay&Dream · Partecipa al concorso» clonato dalla WIP (1394:2927 chiara / 1394:2063 scura) dopo il 4° messaggio.
  Header invariato (già come Notte/Rosa). Altezza 2007 su tutti e tre.
- Prelogin (Pwallet pieno): cashback «••••,•• €» con decimali al 70%; illustrazione 3D in Prenotazione MA400 (asset F1 «3D trasparente ·
  calendario», 96×96, FIT); CTA «Inquadra il QR Code →» dentro la card Postepass (stile link della versione); carte di pagamento in
  design app (SVG delle carte Zenit 2821:6419 Postepay gialla / 2821:6444 Evolution nera, «•••• 1234», saldo «••••,•• €» dentro la carta
  davanti; foto Green/Evolution e saldo esterno rimossi).
- Carte Postepay: carosello con le stesse carte design app (Evolution davanti, Postepay gialla a destra) al posto delle foto.
- Tessere Operazioni: tutte con icona (controllato su prelogin, Home, Duo, Carte).
Vetro (RICETTA_VETRO.md): filo LINEAR_BURN spento sui livelli «Riempimento e ombra» (04: 6 · 05: 168 · 06: 158 nodi, istanze Apple comprese),
filo di luce bianco INSIDE 1 px (scure 14%, chiara 60%) dove mancava uno stroke (7 · 136 · 153).
Struttura (STRUTTURA.md): su 9 schermate per set — livelli nascosti cancellati (elenco in `cancellati.json`), decorazioni di fondo in
un frame `Fondale` bloccato, wrapper inutili fusi (Main Section > Inner Section → `Contenuto`/`Moduli`), prelogin con `Saluto`,
`Operazioni` e `Contenuto` in auto-layout, nomi in italiano (moduli coi nomi canonici, `Messaggio · <categoria> · <tipo>`,
`Lista messaggi`, `Barra flottante`, `Tab bar`, `Pannello sinistro/destro`, `Rail`), schermate rinominate `NN · Versione · Schermata`,
tab bar/barra flottante ancorate in basso. Render REST prima/dopo: 0,000% di pixel diversi su tutte le schermate (salvo la Bacheca
04, dove il cambio è voluto: minHeight tolto).
SECTION: riga Duo a 120 px sotto la schermata più alta, SECTION allungata, nessuna sovrapposizione (sul 05 il prelogin toccava il titolo).
## RESTA
- Home 04/06: il frame interno «Home» è stato fuso nella schermata (primo livello: Fondale · Saluto · Contenuto · Status bar · Tab bar ·
  Header, render identico). Struttura non del tutto canonica altrove: i Duo aperto non sono in auto-layout al primo livello (pannelli posizionati), l’ordine dei figli di primo livello non è stato
  cambiato (avrebbe alterato lo z-order); gruppi (GROUP) interni lasciati come sono.
- Demo navigazione / Demo Home / tenda / laptop non toccati.

## Chiarimenti del coordinatore (08/10 notte) — FATTO
- Prenotazione MA400 (prelogin): illustrazione = asset «Ticket prenotazione · 3D» (F · Asset 3490:46, stessa immagine per chiara e scure), 91×96 FIT.
- Postepass: resta solo la CTA «Inquadra il QR Code →» dentro la card; link esterno «Inquadra QR Code per identificarti» cancellato.
- «Hai un Conto o una Evolution?» (Home, Duo chiuso, Duo aperto): foto spostata in basso, 12 px sotto la freccia della CTA.
- Carte Postepay: «•••• 1234» solo sulla carta (riga sotto cancellata). Nota: il numero sulle carte design app è stato cancellato per
  errore e subito ricreato (nuovi nodi «Numero carta», stessa posizione e corpo). Verifica REST fatta.

## Giro notte 08/10 — commenti utente 16:44–17:27 + carte ufficiali Zenit — FATTO
Script e render in `rollout/u1008/` (lib `js/lib.js`, render prima `before/`, dopo `a1/`; diff dei cancellati `canc/diff.json`).
- **Carte = istanze della libreria Zenit · Asset App** (import per key, niente detach). Pwallet del prelogin: `Carta · Postepay` (overview postepay-standard, dietro) + `Carta · Postepay Evolution` (overview, davanti): ogni carta è un frame con l'istanza + `Saldo · mascherato` («Saldo disponibile» + «••••,•• €» Inter Semi Bold 24/17 in scala, colore originale); l'istanza annidata `.amount-*` resta a opacità 0; numero del componente «****1234». Pagina Carte: Evolution detail + Postepay standard detail con `.postepay-*` su `variant=data-hidden` e ultime cifre 1234. Carte SVG/disegnate cancellate (elenco in `cancellati.json`, chiave `giro_08_10_notte_carte_zenit`).
- **«Le tue attività» = card Prenotazione** con l'illustrazione `Illustrazione · Ticket prenotazione 3D` (immagine dell'asset 3490:46, 82×116 o in scala all'altezza della card, a destra, centrata) in Home e Duo chiuso/aperto (il portrait non ha la card). Ticket del prelogin aggiornato all’immagine attuale dell’asset.
- **Patrimonio** 2885:22323: 38.438,00 €, 4 archi e 4 categorie (1098→1348).
- **Icone**: una famiglia e un peso per set — Material Symbols Rounded **Regular**: 43 glifi Material Icons/Icons Round → Symbols Regular e **157 glifi SF Symbols** (header, tessere, liste Operazioni, tab bar, Bacheca) mappati sul glifo Material equivalente (mappa per etichetta allineata alle Operazioni del 05). Restano SF solo status bar ed etichette testuali; il «Pwallet» della tab bar è l’icona remota Zenit; griglia 9 puntini di GPT invariata.
