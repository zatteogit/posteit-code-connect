# Ricetta vetro (bordi Liquid Glass) — dalle istanze Apple ufficiali presenti nel file (08/10 sera, set 04/05/06)

Decisione utente 6: «niente filo nero; il bordo è una luce chiara del vetro, come nei file ufficiali Apple».

## Fonte: componenti remoti del kit Apple iOS 26 usati nelle nostre schermate
Letti via REST (`GET /v1/files/S0ylugrYCEhHT8Y7YB0bu0/nodes?ids=<sezione>`, mappa `components`) e, per i parametri GLASS
che la REST non espone, con una sola lettura Plugin API:
- `Liquid Glass - Regular - Small` · Mode=Light (comp 1273:89, key 459ef751e6…) e Mode=Dark (1273:87, key 6b60826b8a…)
- `Tab Bar - iPhone` (1279:224, key 9384b9e503…), sfondo `BG` = sottolivello 8404:2102
- esempi di istanze: tab bar 04 `2886:59777`, bottone 04 `2905:12077`, frecce Operazioni 05 `I2884:1166;5566:7888`.

Ogni elemento Apple è fatto di due livelli fratelli, stessa forma e raggio:

| livello | Light | Dark |
|---|---|---|
| `Fill + Shadow` · fill | bianco 20% (tab bar 65%) NORMAL + `#DDDDDD` 100% COLOR_BURN + `#F7F7F7` 100% DARKEN | `#0E0F11` 30% NORMAL + `#999999` 17% LUMINOSITY |
| `Fill + Shadow` · ombra morbida | DROP_SHADOW `#000` 12%, y 8, blur 40 | DROP_SHADOW `#000` 4%, y 8, blur 15 |
| `Fill + Shadow` · «filo» | (Small: nessuno; Medium: `#E8E8E8` spread 0,5 + `#D0D0D0` x±1,25 spread −0,75, tutti LINEAR_BURN, blur 0) | `#A6A6A6` spread 0,5 + `#A6A6A6` x±1,25 spread −0,75, LINEAR_BURN, blur 0 |
| `Glass Effect` | GLASS: refraction 0,7 · depth 30 · dispersion 0,2 · splay 0,2 · lightIntensity 0,25 · lightAngle 0 · frost 6 | stesso GLASS + INNER_SHADOW `#E6E6E6` LINEAR_BURN (y 40, blur 30, spread −40) + 2× INNER_SHADOW `#1A1A1A` LINEAR_DODGE (y ±40, blur 10, spread −40) |

## Perché esce il filo nero
I tre DROP_SHADOW a blur 0 in LINEAR_BURN sono un bordo che **scurisce**: su un fondo chiaro danno una linea grigia, su
fondo scuro (`a + b − 1 < 0`) danno un contorno **nero**. Sulle versioni scure (Glass scura, Aurora, Notte, Nazionale…)
è esattamente il «bordo nero» segnalato (commenti su 2884:8717 e 3303:33142). La luce del bordo nel kit Apple viene invece
dal GLASS (lightIntensity) e, in dark, dagli INNER_SHADOW in LINEAR_DODGE.

## Ricetta da applicare (tutte le Glass, iOS e Android)
1. **Spegnere** (visible=false, non cancellare) ogni DROP_SHADOW con `radius 0` e `blendMode LINEAR_BURN` sul livello
   `Fill + Shadow` — anche dentro le istanze Apple (override degli effetti ammesso). Restano l’ombra morbida e il GLASS.
2. **Filo di luce** al posto del filo scuro: stroke 1 px INSIDE, bianco — **14%** sulle versioni scure, **60%** sulle
   chiare — sullo stesso nodo `Fill + Shadow` (solo se non ha già uno stroke visibile).
3. GLASS con i parametri Apple sopra (refraction 0,7 · depth 30 · dispersion 0,2 · splay 0,2 · light 0,25 @ 0° · frost 6);
   nelle versioni scure tenere gli INNER_SHADOW Apple (LINEAR_DODGE) dove ci sono.
4. Card nuove nello stesso linguaggio (es. card dei messaggi in Bacheca, come Notte 2885:22806 / Rosa 2884:3208): raggio
   16, padding 12, fill della versione al 72–75% (scure: `#1C1C1E` Glass scura, `#132233` Aurora, `#0B1323` Notte),
   stroke bianco 16% (scure) / 65% (chiare) INSIDE 1 px, effetto GLASS Apple. Sulla Glass **chiara** a superficie piena
   (04) le card seguono le card della versione: bianco pieno + DROP_SHADOW `#000` 12% y 8 blur 40, nessun GLASS.
5. Pile (Wallet): solo la card davanti è vetro (regola già in SPEC).

Script di riferimento (idempotenti): `rollout/sera456/js/callA_*.js` (punto 1) e `callB_*.js` (punto 2).
Conteggi sui set 04/05/06: fili spenti 6 / 168 / 158 nodi; fili di luce aggiunti 7 / 136 / 153.

## Revisione 08/10 notte — vetro «meno evidente», riferimento Apple Music (richiesta utente)
Parametri GLASS (solo effetti Apple standard, refraction ≥ 0,6; Peanuts r0,35 lasciato com'era):
refraction 0,7 → **0,5** · depth ×0,8 · dispersion 0,2 → **0,08** · splay 0,2 → **0,12** · lightIntensity 0,25 → **0,16** · frost (radius) ×1,25.
Filo di luce bianco (stroke SOLID bianco < 90%): opacità ×0,7 → scure ~10%, chiare ~42%.
Android (BACKGROUND_BLUR): blur invariato, solo filo di luce ×0,7.
Applicato una volta (la passata sui fili NON è idempotente): iOS 1 341 GLASS + 1 088 nodi con filo · Android 20 GLASS + 1 101 nodi.
Pilota: Home 05 (2884:1147) e Home 08 (2884:2861).

## ⚠ Revisione 08/10 notte ANNULLATA — regola di fattibilità (decisione utente)
«Solo ciò che è realizzabile con i parametri esposti agli sviluppatori, senza rigidità sulle guideline, dando carattere
senza sacrificare bellezza e chiarezza.»
- **iOS**: ogni GLASS = `.glassEffect(.regular)` → parametri del kit Apple Regular (refraction 0,7 · depth 30 · dispersion 0,2 ·
  splay 0,2 · light 0,25; frost 6 piccoli / 16 card, scalati solo dalla scala della schermata). Niente valori su misura.
  Ripristinati 1 196 GLASS (anche tab bar, pulsanti e vetro di sistema), Peanuts r0,35 → Regular (17 messaggi Bacheca).
  Ammessi sopra il vetro: tint, ombra, bordo (strokeBorder anche a gradiente), materiali standard, blur di layer.
  **Non ammessi**: stroke custom su componenti di sistema (tab bar, `_Buttons - Top`, Liquid Glass Small) → 71 fili spenti (07–10).
  Vetro sulle card di contenuto: tenuto (si fa con `.glassEffect(.regular, in: RoundedRectangle)`), fuori dall'HIG ma realizzabile.
- **Banner Pay&Dream** (11 set): GLASS a refraction 0 (non esprimibile) → tolto; il bordo di luce è un `strokeBorder` a
  gradiente bianco 75 % → 8 % → 35 %, 1 px; alone (`.blur(20)` su immagine) 30 % sui chiari, 16 % sugli scuri.
- **Android** (Haze, Android 12+, ripiego semitrasparente sotto): solo BACKGROUND_BLUR + tinta + bordo + ombra.
  Gli ultimi 118 GLASS (pulsanti Apple rimasti su 07–09) → BACKGROUND_BLUR 10. Nessun GLASS sulla page Android.
- Il filo di luce ridotto ×0,7 sulle card custom resta (è un'opacità di bordo: realizzabile).

## Stato finale 08/10 notte (dopo le prove)
- Card di contenuto: **vetro `.regular`** (non materiale): le prove con `.regularMaterial` e `.ultraThinMaterial` sono state
  scartate dall'utente («plasticoso e pesante»). Sezione «Prova HIG» rimossa.
- Il blu scuro delle card sulle versioni scure è il livello «Riempimento e ombra» `#0B1A3A` 20 % sotto il vetro → in codice
  `.glassEffect(.regular.tint(...))`: lecito.
- Tinte di tema sul vetro custom (= `.tint()`, iOS; tinta Haze su Android): 04 `#EEDC00` 6 % · 05 `#FFD84D` 6 % ·
  06 Aurora **neutra (nessuna tinta)** · 07 `#3B6FE0` 10 % · 08 `#FF6BAD` 6 % · 09 bianco 10 % · 10 `#2F7BEA` 10 % · 11 `#4FB3F6` 7 %.
- Nessuna tinta su vetro di sistema (tab bar, pulsanti Apple). Fili di luce custom a ×0,7.
- Aggiornamento: 05 Glass scura **neutra** (tolto il giallo `#FFD84D`, iOS 186 + Android 145 nodi): resta il grigio del vetro Apple dark.
- Consegna sviluppo — tinta del vetro delle card, una per tema (`Glass.regular.tint(colore.opacity(α))`):
  05 neutra (vetro dark di sistema) · 06 Aurora `#0B1A3A` 20 % · 07 Notte `#0B1A3A` 20 % + `#3B6FE0` 10 % (si fonde in un'unica tinta) ·
  10 Nazionale `#0B1A3A` 20 % + `#2F7BEA` 10 %. In Figma il navy sta nel livello «Riempimento e ombra» sotto il vetro: resa equivalente.

## Ritorno al vetro del team · 08/10 notte (approvato: «bellissima»)
- **Frost = quello di sistema**: nel kit Apple `.regular` ha frost 7 su ogni componente (pulsante, tab bar). Card custom → 7 (× scala della schermata). 744 card iOS.
- **Luci interne del kit Apple** (INNER #E6E6E6 + 2× #282828, come la card Apple Bill del team) sulle card di 05/06/07.
- **Sfondi**:
  - 05 Glass scura: blu-notte del team **senza aurora** (gradiente #101B28 → #0B121B) + tinta card `#7CACC0` 7 % (= `.tint()`).
  - 06 Aurora: aurora viva del team (2382:45703 «Fondale aurora · animato»), base #061944, ripetuta specchiata fino in fondo — **solo sul Prelogin** (iOS e Android; scambiato con la Home su richiesta). Le altre schermate (Home, Operazioni, Bacheca, Patrimonio, Carte, Duo) restano sull'aurora scura di prima (#0D1721): l'aurora piena ovunque diventava pesante (utente).
  - 07 Notte: fondo del team (`#08182F` + motivo al 60 %), card con fondo nero 28 % (al posto del navy 20 % e della tinta blu).
- **Luce della pillola** (pillola gialla che illumina la card), sui badge «Pagamento ricorrente» e «PostePlus» dei set Glass (04–11) iOS e Android:
  1. pillola: `.shadow(color: giallo 55 %, radius 7)` (Figma: drop shadow r14, spread 0);
  2. superficie: livello «Luce del badge» sopra il vetro, `RadialGradient` giallo 28 % → 11 % → 0 centrato sulla pillola;
  3. bordo: `strokeBorder` 1,2 px a gradiente radiale giallo 90 % → 45 % → 0.
  PostePlus / Pagamento ricorrente portati a pillola gialla dove erano bianchi (Aurora, Notte, Rosa, Giallo, Nazionale).
  Quick Win e Minimal esclusi: lì le etichette sono testo, non pillole (stile piatto).
- Scartate: luce dietro il vetro (Circle + blur rifratto) → «chiazza gialla sotto».

## Spaziature della base Glass (09/10, verifica visiva)

Regola unica, da propagare alle altre Glass insieme a tipografia e icone:
- margine laterale 16 su tutte le schermate (Prelogin chiara era 12, Carte 20, copertina Prelogin 32);
- titoli di sezione allineati al bordo card (niente rientro 8);
- 32 fra sezioni, 12 fra titolo e contenuto, misurati sull'inchiostro e non sui frame;
- inset interno 16 in ogni card e tile (via i wrapper 0/4/0/4 e i padding 12/18/20/28);
- tessere compatte con icona centrata: 105x110, padding 12, testo centrato;
- righe-titolo con frecce: riga alta quanto il titolo (26), frecce 36 in ABSOLUTE centrate sul titolo, glifo 18;
- caroselli HUG senza aria sopra/sotto (erano FIXED 120 con tessere 110);
- pile: la carta coperta scende 24 sotto quella davanti e ha gli angoli inferiori a 0;
- icone barra in alto e tab bar 24 ovunque;
- spazio non separabile prima di «€».
Trappole trovate: wrapper FIXED con figlio ABSOLUTE più alto (Apple Bill chiara, -24 px sul gap);
carte da 378 dentro colonne da 370; riga SPACE_BETWEEN che centra il titolo quando i bottoni passano ABSOLUTE.

## Tipografia, colori, controlli e copy della base Glass (09/10)

Ruoli → stile (uguali in chiaro e scuro):
- Titolo pagina · Titolo sezione · Titolo card (card a tutta larghezza, anche categorie e importi delle righe di Patrimonio) ·
  Titolo tessera (tessere a mezza larghezza) · Valore tessera.
- Testo = corpo di card, promo, messaggi, movimenti, indirizzi (iniziale maiuscola per parola, non maiuscolo).
- Testo forte = valori e date chiave (data della prenotazione, importi di riga, «Nascondi saldo», righe di navigazione).
- Didascalia = etichette sotto i valori (colore secondario). Messaggio · data in secondario.
- Link = accento, freccia sempre icona separata (arrow_forward 18), mai «→» nel testo.
- Bottone (pieno, 17) e Bottone compatto (15). Nei bottoni pieni niente freccia generica.
- Saluto (Home e Prelogin): «Ciao,» Regular 20/26 + nome Bold 28/34.
Colori: chiaro primario #1A1C1E · secondario #46474A · accento #0047BB · verde #00805A;
scuro primario #FFFFFF · secondario #A7A7AD · accento #EEDC00 · verde #3DDC97. Il testo su superfici di colore
(tessere fedeltà, promo, bottoni pieni) tiene il contrasto della superficie.
Icone: nav/header primario 24; dentro tessere accento (24 griglia, 28 carosello); chevron di riga secondario 18;
info e «+» accento 20; allegato secondario 18; ricerca nel campo secondario 20.
Controllo carosello (secondario): capsula di vetro 72×28, chevron 18, disabilitato al 30%, due aree di tocco 44×44
affiancate; centrato sul titolo e allineato al bordo destro della card.
Maniglia di trascinamento: drag_indicator 20 secondario senza contenitore, solo dove l'ordinamento è diretto
(Pwallet); in Operazioni l'ordinamento passa da «Personalizza», quindi niente maniglie.
Area di tocco minima 44×44 (HIG; WCAG 2.5.8 AA chiede 24), senza sovrapposizioni: «+» e maniglia a 44 fra i centri.
Copy: prenotazione «MA400 · 08 Ott 2026, 15:30 · Roma 16 / Via Di San Giovanni In Laterano 96 · Vai al dettaglio»;
importi sempre «12.987,89 €» con spazio non separabile.
Pillola o titolo: la pillola classifica (tipo o stato di un oggetto con un nome proprio: Pagamento ricorrente → Apple
Bill, Prenotazione → MA400, Concorso → Pay&Dream, attributo PostePlus); il titolo nomina. Se la card parla di una
funzione senza istanza (Il tuo cashback, Postepass, Liquidità) c'è solo il titolo. Una pillola per card al massimo;
nelle righe di lista (Bacheca) la categoria resta testo.

## Gerarchia genitore/figlie (10/10)
- Una sezione che contiene sezioni (es. «Il tuo Pwallet» → A portata di mano, Carte di pagamento, Documenti personali, Carte fedeltà) tiene il titolo **Titolo sezione** in accent; le figlie usano **Base Glass/Titolo sottosezione** (Semi Bold 17/22, colore primario, mai accent).
- Spaziatura: 32 fra sezioni di primo livello, **24 fra figlie** dello stesso genitore, 12 titolo→contenuto a entrambi i livelli.
- Le figlie conservano i propri controlli (riordina, aggiungi): si riordinano dentro il genitore.
- Saluto: «Ciao,» + nome sempre con gli stessi range di colore su tutte le schermate e i Duo (dark: nome in accent giallo).
- Etichette tessere operazione: niente a capo forzati, va a capo il testo da sé (eccezione: le bicolori «operazione / nome»).

## Barra azioni in alto (10/10, Minimal chiara/scura)
- Capsula alta 44, raggio 22, slot 44×44 per icona (centri a 44), glifo Material Symbols Rounded 24/24 per tutte le icone (niente 22–30 «a occhio»).
- Bordo 1 INSIDE, ombra unica r4 y1; colori della superficie invariati per tema.
- Posizione: bordo destro a 16 dal margine, y 72; indietro = cerchio 44 a x16 y72. Bacheca usa la stessa capsula (riordina + help), non due cerchi separati.
- Distanza barra→contenuto: 24 su Home/Prelogin, 16 sulle pagine interne.

## Pile di carte e promo in Bacheca (10/10)
- In una pila di carte vetro l'ombra a terra (r40) va SOLO sull'ultima carta: sulle altre si somma attraverso il vetro. Le carte intermedie tengono solo l'ombrina di separazione verso l'alto (r16, y −4).
- Promo in Bacheca (Quick Win, Minimal): riga in lista come Zenit — fondo tenue (chiara #FFF8D1, scura #1C1B1F), raggio 16, categoria «Promozione» + data, anteprima, link «Partecipa al concorso →» in accent, immagine a destra 120 px ritagliata da un cerchio Ø300.

## Estensione ai temi (10/10)
- 04/05 = copie della base (originali in «Archivio · 04–11 prima della Base Glass»).
- 06–10 = clone della base (scura per Aurora/Notte/Nazionale, chiara per Rosa/Giallo) + strato tema: riempimento frame e figli di «Fondale» dall'originale, loghi del tema (premium, Nazionale), cifre premium (07, 10), titoli neri su Giallo.
- Sui temi scuri il vetro della base NON va bene: «Riempimento e ombra» #999@0.17 LUMINOSITY desatura il fondale e l'inner glow bianco r30 di «Effetto vetro» fa da alone. Si usa la tinta del tema (es. Nazionale #0B1A3A@0.20 + vetro #2F7BEA@0.10) e si toglie l'alone bianco.
- Nazionale: copertina gialla fino a 28 px sotto Accedi, filo tricolore sul bordo; testata con capsula chiara e lockup ≤140; nei Duo la fascia gialla solo dietro il saluto (chiuso), assente nell'aperto.

## Fondo header (10/10)
- Barra vetro 402×118 dietro la testata della Bacheca, sopra «Contenuto» e sotto titolo/azioni.
- A riposo: opacità del nodo 12% (praticamente impercettibile); durante lo scroll 100%. Il nome del nodo lo dichiara.
- Chiare: vetro chiaro della base. Scure e temi: tinta del vetro del tema, senza ombra né glow interni (altrimenti a riposo si vede il bordo a 118).
