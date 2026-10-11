# Proposte del team, raffinate: piano

Richiesta del design lead: *«metti anche le versioni che avevamo proposto noi, ma raffinate»*.
Il principio è uno: **è la loro proposta. Si raffina, non si riprogetta.** Composizione, gerarchia, persona e
contenuti restano quelli del loro frame. Cambia quello che il deck (p.9–10), le annotazioni (p.11, 13, 21) e il brief
v3 chiedono di correggere. Ogni intervento qui sotto è una **misura** o un **valore**, non un aggettivo.

Fonti: deck renderizzato `deck/hi_p11…p21.png` (misure ricavate dai pixel, 534 px di render = 402 pt), `brief_v3.md`,
`../v2/content.json`, nodi WIP del file `S0ylugrYCEhHT8Y7YB0bu0` (page 1258:2) mappati dal coordinatore.

> **Limite delle misure.** Colori e contrasti sono campionati sul render del deck e calcolati in WCAG 2.x. I corpi
> tipografici sono stimati dall'altezza dell'inchiostro (±1 pt). Prima di scrivere, nella chiamata 1 si rilegge il
> valore vero sul nodo, e il piano va corretto dove non coincide.

---

## 0. Tabella riassuntiva

| # | Proposta | Nodo WIP di partenza (585 →402, ×0,6872) | Cosa si tiene | I tre interventi che si vedono | Rischio |
|---|---|---|---|---|---|
| 1 | **Quick Win** (p.11) | `1663:7507` «QUICKWIN» 585×2891 → 402×1987 | l'impianto dell'app di oggi, fascia gialla corta, icone Poste bicolori | titoli **#03338F** (annotazione p.11) · banner «Hai ancora molto da scoprire» da paglierino a **#EEDC00 pieno** · card Il mondo Poste da due strati a **uno** | basso |
| 2 | **Minimal chiaro** (p.13) | `1842:7576` (A1, fondo #EEDC00 pieno); **non** `1663:8983`, il cui fondo è il gradiente #FFF→#FFF→#EEDC00 | campo giallo protagonista, capsula strumenti che diventa gialla con «A» allo scroll, icone «wired» | saluto **16/24 senza pallino** (annotazione p.13) · via le 4 lineette gialle e il pallino di Patrimonio · frecce da 33 pt senza disco paglierino | basso |
| 3 | **Minimal scuro** (p.14) | `1929:7973` o `1798:7947` (fondo #000000, promemoria Maria Cristina Bianchi): verificare quale dei due è la p.14 | nero pieno, giallo come unico accento, tab a pillola gialla | saluto 16/24 **bianco** · il giallo scende da 12 usi a 4 ruoli · tab attiva corretta sulle schermate secondarie | basso |
| 4 | **Minimal Operazioni** (p.15) | `1432:7536` chiaro 585×2875 · `1606:7648` scuro #0E0E0E 585×1266: verificare che siano Minimal (testo «Cerca in operazioni») | griglia 2 colonne per gruppo, ricerca, «modifica» | maniglie di riordino **solo in modifica** (−5 accenti blu/gialli) · tab attiva = **Operazioni** (oggi è MyPoste) · tessera 64 pt di altezza fissa | basso |
| 5 | **Minimal Bacheca** (p.15) | `1446:1376` chiaro 585×2357 · `1608:7856` scuro #0E0E0E: da verificare («Bacheca (99+)») | lista a righe con separatore, chip «Eseguito» | metadati da **3,41:1 a 6,4:1** · pallino «non letto» non più tagliato dal bordo · corpo della riga da grassetto a regolare, graffetta senza disco | basso |
| 6 | **Glass chiaro** (p.16) | `1663:9203` «GLASS» 585×3069 → 402×2109 | vetro, icone piene blu, card morbide, Pay&Dream | campo da gradiente giallo→bianco (paglierino, bocciato) a **#FAE700→#EEDC00→#E4CF0C** con bordo netto · **vetro solo dove passa qualcosa sotto** (card/fondo oggi a 1,02:1) · icone in **un solo set a due stati** | medio |
| 7 | **Glass scuro** (p.17) | `1614:8498` (probabile: contiene «Francesca Romana» e «Marina», da verificare) | vetro scuro, onda del patrimonio, giallo come luce | fondo **#0D1721 (blu notte) → #0E0F11 neutro**, così il giallo sta su nero e non su blu · saluto 16/24 bianco · «valore totale» da 3,97:1 a 7:1 | **da decidere** (§ punti aperti) |
| 8 | **Glass Operazioni** (p.18) | da individuare per testo: **«Cerca fra le operazioni»** (è il testo Glass; il Minimal dice «Cerca in operazioni») | tessera con etichetta a sinistra e icona piena a destra, «Modifica» a pillola | via la velatura paglierina (#F6F5E3) della tessera «Novità» · scuro neutro · icone gialle solo sul nero | medio |
| 9 | **Glass Bacheca** (p.18) | da individuare per testo: «Bacheca» + chip «Filtri» | chip di filtro, righe dense con stato | «Eseguito» da **2,95:1 a 5,34:1** · via i due aloni gialli (Filtri, Pay&Dream) · chiaro e scuro con **la stessa** struttura (oggi divergono) | basso |
| 10 | **Tema a scelta** (p.20) | `1448:1213` (gradiente #27426B→#1A2550 + immagine) · `1448:1437` · `1454:1012` (fondo immagine): nel file il saluto è «CIAO, ANTONELLA_», nel deck i nomi sono quattro, da riconciliare | l'idea: l'utente sceglie lo sfondo e la UI si adatta | **regole di adattamento** per tema, non quattro schermate a mano · giallo su blu tolto dal tema navy · tema giallo senza vetro paglierino (#F6F19F) | **da decidere** |
| 11 | **Junior** (p.21) | `1991:8854` (frame; il `1991:8855` citato è il figlio) 585×1272 → 402×874 | giallo e bianco, 3D in Operazioni, mascotte, saluto con scarabocchio | **via i prodotti non in target** (annotazione p.21): Conti, Situazione finanziaria/Patrimonio, polizza · **Postepay Green in primo piano** · grafica «in ottica tema» = il preset Junior del Tema a scelta | medio (mascotte: origine da verificare) |
| 12 | **Premium** (p.21) | `1929:7711` fondo #00142A 585×3183 → 402×2187 | navy profondo, logo poste premium bianco, card #012D5E | **zero giallo sul navy**: saluto, chip, link, lineette, pallino, «nascondi», cerchi dell'header (oggi 11 usi) · saluto 16/24 · tolte le promo che `content.json` esclude | basso |

---

## 1. Regole trasversali (si applicano a tutte e 12, poi ogni scheda dice solo lo scarto)

**1.1 Scala.** `node.rescale(402/585)` (= 0,68718) sul **clone**. Il rescale porta testo, tratti, raggi ed effetti
insieme, ma lascia corpi frazionari (21 → 14,43). Subito dopo si fa lo **snap tipografico**: ogni `fontSize`
va al gradino più vicino della scala qui sotto, e ogni `lineHeight` al multiplo di 4 più vicino. Stessa cosa per
padding e gap, al multiplo di 4.

**1.2 Scala tipografica a 402 pt (Inter, tnum sugli importi).**

| ruolo | corpo/interlinea | peso | colore su chiaro | colore su scuro |
|---|---|---|---|---|
| saluto «Ciao, Nome» | **16/24**, una riga | «Ciao,» Regular · nome SemiBold | #1A1C1E | #FFFFFF |
| titolo di sezione | 20/28 | SemiBold | #1A1C1E (#03338F dove indicato) | #FFFFFF |
| titolo card | 16/24 | SemiBold | #1A1C1E | #FFFFFF |
| corpo | 14/20 | Regular | #1A1C1E | #E6E7EA |
| meta e didascalia | 12/16 | Medium | **#5C5F66** (6,4:1 su bianco, 5,97:1 su #F7F7F7) | **#A7A7AD** (7,1:1 su #1C1C1E) |
| importo | intero 28/34 SemiBold, decimali 17/22 Medium | | #1A1C1E | #FFFFFF |
| etichette tab | **11/13** Medium (oggi ≈ 10 pt) | | inattiva #5C5F66, attiva secondo lo stile | inattiva #A7A7AD |

**1.3 Spaziature a 402 pt.** Oggi i margini laterali misurano **17 pt** (Minimal, Glass) e i gap fra card
**11–13 pt**: il reticolo è il 16/24 di 585 scalato, e non è su nessuna griglia. Il target è margine **20**,
gutter **12**, fra un blocco e l'altro **32**, fra titolo di sezione e contenuto **12**, padding delle card **16**
(Glass **20**).

**1.4 Aree di tocco.** Le frecce dei caroselli misurano **18 pt** (Quick Win), **33 pt** (Minimal, Premium) e
**43 pt** (Glass). Il target è un disco visibile di 32 dentro un'area di tocco di **44×44**. Lo stato disabilitato
**non si fa con un disco pallido** (su Minimal è #E5E17C, cioè paglierino): si fa **senza fondo, con l'icona
all'opacità del 35%**.

**1.5 Giallo.** Si ammettono solo **#EEDC00 pieno** e il gradiente **#FAE700 → #EEDC00 → #E4CF0C** (opacità 100%).
Il predicato per scovare il paglierino nel clone è: paint SOLID o stop di gradiente con tinta 48–62°, e
luminosità > 0,85 **oppure** saturazione < 0,85 **oppure** opacità < 1. Ogni occorrenza si sostituisce o si toglie.
Sul blu il giallo non va mai: nella Premium, nel tema navy e, se si decide così, nel Glass scuro. Sul **nero**
invece è ammesso.

**1.6 Icone.** Un set per proposta: **Material Symbols Rounded**, peso 400, grade 0, **FILL 0 a riposo e FILL 1
quando è attivo**. I 3D del file (euro, bolletta, calendario, patrimonio) sono **illustrazione**, non icone, e si
usano al massimo in **un** modulo per schermata.

**1.7 Tab bar.** Cinque voci (MyPoste, Operazioni, Pwallet, Mappe, Menu), altezza 64, flottante con margine 16
dai lati e 8 sopra l'home indicator. Resta la forma di ogni proposta. La voce attiva deve essere **quella della
schermata**: oggi è sbagliata su 2 schermate (§4).

**1.8 Testata compatta.** Ogni schermata lunga riceve un frame nascosto che si chiama esattamente
**«testata compatta»**: 402×(62 di status bar + 44), `visible=false`, in cima. Il disegno cambia per proposta.

**1.9 Molle, in Figma e in SwiftUI.** Parametri Figma con massa 1:

| nome | uso | SwiftUI | rigidità (k) | smorzamento (c) |
|---|---|---|---|---|
| `smooth` | ingressi e transizioni, 0,5 s | `.smooth(duration:0.5)` | 158 | 25 |
| `snappy` | testata compatta, tab, card, 0,35 s | `.snappy(duration:0.35, extraBounce:0)` → rimbalzo 0,14 | 322 | 31 |
| `pop` | badge, icone d'esito, mascotte, 0,3 s | `.bouncy(duration:0.3, extraBounce:-0.1)` → rimbalzo 0,2 | 439 | 34 |
| scroll | flick | decelerazione iOS | `cubic-bezier(0.16, 1, 0.3, 1)` 1,4 s | — |

Ingressi sfalsati di **50 ms** (titolo → dato → azioni), tutto leggibile entro **0,8 s**. Niente si muove mentre si
legge un importo.

---

## 2. Quick Win (p.11) — `1663:7507`

**Si tiene.** È la home di oggi alleggerita: fascia gialla bassa con «Buongiorno, / Fabrizio» e tre azioni
etichettate (Bacheca, Cerca, Assistenza), tessere Operazioni, «Le tue attività» con l'Ufficio Postale preferito
Roma, Situazione finanziaria, griglia Il mondo Poste, banner, Potrebbe interessarti, «Personalizza e riordina», tab
bar bianca con indicatore blu in alto. Anche le icone Poste bicolori (contorno nero con riempimento giallo) restano:
sono il «minor carico visivo» dichiarato.

**Difetti misurati.**
- Titoli di sezione in **#000000**. L'annotazione del design lead chiede **«PROVARE FONT BLU STILE CORPORATE»**.
- Banner «Hai ancora molto da scoprire»: il fondo è un **pattern paglierino**, campionato **#F5EA6C / #F8F196**
  (1,17–1,32:1 sul bianco della pagina). È esattamente il giallo slavato che è stato bocciato.
- Card de Il mondo Poste a **due strati**: fascia titolo grigia più corpo bianco sovrapposto con il suo raggio. È la
  card «complicata» che il deck (p.9) chiede di semplificare.
- Frecce dei caroselli di **18 pt**, sotto il minimo di tocco di 44. Tre coppie in pagina ripetono lo stesso
  segnale.
- Fascia gialla con **un solo angolo arrotondato** (in basso a destra): si legge come un errore, non come una forma.
- Saluto su due righe (≈13 + 15 pt): è già piccolo, ma non segue la regola della riga unica 16/24.

**Raffinamento.**
- Titoli di sezione a 20/28 SemiBold **#03338F** (11,21:1 sul bianco). Lo stesso blu va sull'importo di Patrimonio;
  «Nascondi saldo» e i link restano **#0047BB**. Due blu con due ruoli: titoli contro azioni.
- Banner con fondo **#EEDC00 pieno** e pattern di icone tono su tono in **#E4CF0C** (1,12:1: si vede come trama, non
  si legge come colore). Titolo #1A1C1E (12,1:1) e «Tutto il mondo Poste →» #0047BB (5,68:1, 14 SemiBold ≥ 4,5).
- Card de Il mondo Poste su **un solo livello**: bianco, raggio 16, bordo 1 #E6E7EA, nessuna ombra. Dentro: titolo
  14/20 Medium #5C5F66, importo 24/30 SemiBold con decimali 15, didascalia 12/16.
- Frecce: disco 32, area 44. Oppure si tolgono e il carosello mostra 16 pt della tessera successiva. Il secondo è
  meglio (−6 elementi).
- Fascia gialla: raggio **24 su tutti e due** gli angoli in basso, altezza del contenuto 76 sotto la status bar.
  Saluto su una riga, «Buongiorno, **Fabrizio**» 16/24.
- Pagina: margine 20, blocchi a 32.

**Costruzione (2 chiamate).**
1. Si clona `1663:7507`, `rescale(0.68718)`, nome «TEAM · Quick Win · raffinata». Poi snap tipografico. Titoli:
   TEXT con `characters` in {«Operazioni», «Le tue attività», «Situazione finanziaria», «Il mondo Poste», «Potrebbe
   interessarti»} → fill #03338F. Saluto: TEXT «Buongiorno,» diventa «Buongiorno, Fabrizio» (range 12–20 SemiBold),
   poi si rimuove il TEXT «Fabrizio». Banner: il nodo che contiene il TEXT «Hai ancora molto» e porta un fill
   IMAGE/pattern → fill SOLID #EEDC00; se il pattern è un vettore, i suoi fill vanno a #E4CF0C. Card de Il mondo
   Poste: dentro ogni card con TEXT in {Conti, Risparmio, Carte Postepay, Posta e pacchi} si toglie il fill del
   sotto-frame grigio del titolo e si toglie il raggio del corpo interno. Fascia gialla: `bottomLeftRadius =
   bottomRightRadius = 24`.
2. Si aggiunge «testata compatta» (#EEDC00, logo Poste 18 h a sinistra, icone Bacheca/Cerca/Assistenza 24 #1A1C1E
   senza etichetta). Verifica: screenshot a scala 1 e tabella dei contrasti riletti sul nodo.

**Movimento (demo in scocca).** Il Quick Win è il più sobrio. La firma è **la fascia che si compatta**: col flick in
su (0,35 s, poi decelerazione 1,4 s) la fascia scorre via e la testata compatta entra dall'alto con la molla
`snappy`. Poi uno swipe su Operazioni con aggancio `snappy` e un tap su «Nascondi saldo»: gli importi passano a
«••••» con una dissolvenza incrociata di 0,25 s, senza scorrimento di cifre.

---

## 3. Minimal chiaro (p.13) — `1842:7576`

**Si tiene.** Il campo giallo come superficie protagonista fino a Situazione finanziaria, poi il bianco. La
**capsula bianca degli strumenti** (campanella, cerca, aiuto) che allo scroll **diventa gialla e prende l'avatar
«A»**: è già una testata compatta, ed è l'idea migliore della proposta. Poi le icone «wired», le card bianche
sul giallo, il 3D morbido di Patrimonio e il banner blu con le forme gialle (è la creatività `bannerScopri`).

**Difetti misurati.**
- Saluto «Ciao, / **Antonella.**»: il nome è alto ≈ 41 pt d'inchiostro (≈ 54 pt di corpo) e ha il pallino
  bianco. L'annotazione chiede **«FONT PIÙ PICCOLO, ELIMINARE PALLINO»**. Il blocco occupa ≈ 88 pt.
- Il nodo «MINIMAL» `1663:8983` ha il fondo a **gradiente #FFFFFF→#FFFFFF→#EEDC00**: giallo che sfuma nel bianco,
  cioè paglierino. Si parte da A1 `1842:7576`, a fondo pieno.
- Freccia «indietro» dei caroselli su un disco **#E5E17C** (1,03:1 sul campo): paglierino, e un disco quasi
  invisibile.
- Accenti gialli ridondanti: **4 lineette** gialle in cima alle tessere Operazioni (sul campo giallo non si
  staccano), **pallino giallo** accanto a «Patrimonio» (1,35:1 sul bianco), disco giallo dell'icona di Posta e
  pacchi, chip PostePlus. Sono cinque gialli sparsi sopra un campo che è già giallo.
- Margini **17 pt**, gap **11 pt** (misurati): la pagina è più stretta di quanto sembri.

**Raffinamento.**
- Saluto «Ciao, **Antonella**» 16/24 su una riga, senza pallino, 12 pt sotto la capsula. Si recuperano
  **≈ 64 pt**, e il titolo Operazioni sale sopra la piega (874).
- Campo **#EEDC00 pieno** fino a metà della card Patrimonio: la card scavalca il bordo, 56 pt sul giallo e il resto
  sul bianco. Bordo netto, nessuna sfumatura.
- Via le 4 lineette, il pallino di Patrimonio e il disco giallo di Posta e pacchi (l'icona resta, a contorno,
  #1A1C1E). Resta **un** giallo fuori dal campo: il chip PostePlus, che è un marchio di prodotto.
- Frecce: attiva su disco bianco 32 con icona #1A1C1E; disabilitata senza disco, icona al 35%. Area 44.
- Titoli di sezione **#03338F** 20/28: è la proposta «Minimal», cioè l'unico stile a cui il brief lo riserva (vedi
  punto aperto 3). Su giallo fa 7,94:1.
- Il mondo Poste: card bianche con bordo 1 #ECECEE, raggio 16, **senza ombra** (oggi hanno bordo e ombra insieme).
  Margine 20, gutter 12.
- Chip «Pagamento ricorrente»: resta giallo, perché sta su una card bianca e segnala la categoria (Gmail, p.4).
  L'icona della campanella va a 14.

**Costruzione (2 chiamate).**
1. Si clona `1842:7576`, poi rescale e snap. Saluto: TEXT «Ciao,» → «Ciao, Antonella» 16/24 (range 6–15
   SemiBold); si rimuovono il TEXT «Antonella» e l'ELLIPSE (lato ≤ 16) sua sorella. Lineette: RECTANGLE con fill
   #EEDC00 e altezza ≤ 4 dentro i frame che contengono «Inquadra», «Traccia», «Bonifico» → `remove()`. Pallino:
   ELLIPSE gialla sorella del TEXT «Patrimonio» → `remove()`. Disco: il frame o ELLIPSE con fill #E5E17C → fill
   `[]`, e l'icona figlia con `opacity 0.35`. Titoli: TEXT in {Operazioni, Situazione finanziaria, Il mondo Poste,
   Potrebbe interessarti} → #03338F. Fondo: se il frame radice ha un GRADIENT → SOLID #FFFFFF, e il rettangolo del
   campo a #EEDC00.
2. Testata compatta = **la loro capsula gialla con «A»** (esiste già nel frame 3 del deck): si stacca, larga 402
   con la status bar, `visible=false`. Poi verifica.

**Movimento.** La firma è **la capsula che si trasforma**. Col flick in su, la capsula bianca (larga ≈ 120) si allunga
fino a 370, diventa **#EEDC00** e l'avatar «A» entra da sinistra, tutto con `snappy` in 0,35 s. Il saluto
sfuma a 0 nei primi 24 pt di scroll. All'ingresso l'importo di Patrimonio **rotola** 0→87.867,22 in 0,6 s `smooth`
(una volta, prima che lo si legga). Demo: ingresso → flick → swipe Operazioni → tap sulla tab Operazioni
(transizione alla §5).

---

## 4. Minimal scuro (p.14) — `1929:7973` / `1798:7947`

**Si tiene.** Il nero pieno #000000 con le card #1A1A1C, il giallo come unico accento (giallo su nero ammesso:
14,87:1), la tab a pillola gialla con icona nera, il banner blu `bannerScopri` e la promo Pay&Win (creatività).

**Difetti misurati.**
- Saluto «Ciao, / **Antonella.**» giallo, ≈ 54 pt, col pallino: stesso difetto del chiaro.
- Il giallo compare **12 volte** in una schermata: saluto, pallino, chip Promemoria, «Gestisci», 3 lineette,
  «nascondi», «Scopri di più», pallino di Patrimonio, disco di Posta e pacchi, chip PostePlus, «mostra altro» e
  frecce. Il deck chiede un accento **con misura**.
- Disco della freccia disabilitata grigio #5E5E60 contro l'attiva bianca: due stati disegnati con due fondi
  diversi.
- Promemoria «Maria Cristina Bianchi… il giorno **5 luglio 2026**»: la data è passata (`content.json`: da spostare
  in avanti come IPOTESI).

**Raffinamento.**
- Saluto «Ciao, **Antonella**» 16/24 **#FFFFFF** senza pallino. Il giallo resta su **quattro ruoli**: tab attiva,
  link d'azione («Gestisci», «Scopri di più», «mostra altro»: 12,3:1 su #1A1A1C), chip Promemoria e le lineette
  delle tessere, ridotte a **3×24 pt**. Qui si tengono perché sul nero sono l'unico segno del marchio, mentre nel
  chiaro erano ridondanti. Via il pallino di Patrimonio e il disco di Posta e pacchi.
- Meta e didascalie a #A7A7AD (7,1:1; oggi #A0A0A2, 6,56:1, va già bene). Bordi card 1 #2A2A2D.
- Frecce: stesso trattamento della §1.4, icona bianca.
- Data del promemoria: «5 luglio 2026» → «**IPOTESI** · 5 novembre 2026», dichiarata nel nome del livello.

**Costruzione.** Come la §3: stessi predicati, colori invertiti. Il saluto passa a fill #FFFFFF. Le lineette non si
rimuovono: `resize(24, 3)` dopo il rescale. La testata compatta è la capsula **#EEDC00 su nero** con «A» #1A1C1E.

**Movimento.** Uguale al chiaro (la capsula che si trasforma). In più, **sulla tab la pillola gialla scivola** fra le
voci con `snappy`, quando nella demo si tocca Operazioni.

---

## 5. Minimal Operazioni (p.15) — `1432:7536` · `1606:7648`

**Si tiene.** Il titolo grande «Operazioni» con «modifica», il campo «Cerca in operazioni», i gruppi (Vieni in
Ufficio Postale, Ricarica, Invia denaro…) a griglia di due, la tessera con icona «wired» a sinistra ed etichetta a
due righe.

**Difetti misurati.**
- **Tab attiva sbagliata**: sulla schermata Operazioni scura la pillola gialla sta su **MyPoste**.
- Una maniglia di riordino «═» per sezione, **blu #0047BB** nel chiaro e **gialla** nello scuro: 5+ accenti
  ripetuti che servono solo in modifica.
- Tessere di altezza variabile (2 righe contro 3: «Bonifico detrazioni fiscali» è più alta delle sorelle) e ombra
  **più** bordo.
- Nel chiaro manca la status bar: il titolo comincia a 0.

**Raffinamento.**
- Tab attiva = **Operazioni**, sia nel chiaro sia nello scuro.
- Maniglie **nascoste a riposo**. Compaiono solo con «modifica», che diventa «Fine» (#0047BB / #EEDC00).
- Tessera ad **altezza fissa 64**, icona 24 a sinistra, etichetta 14/20 su al massimo 2 righe (la terza va in
  ellissi: «Bonifico detrazioni fiscali» sta in due righe a 139 pt di larghezza). Bordo 1 #ECECEE e **nessuna
  ombra** nel chiaro; #1A1A1C senza bordo nello scuro.
- Titoli di gruppo 16/24 SemiBold, 24 sopra e 12 sotto. Status bar di 62 in cima. Titolo «Operazioni» 28/34
  SemiBold, che nella testata compatta diventa 17/22 centrato.

**Costruzione (1 chiamata per tema).** Clone, rescale, snap. Nella tab bar si cerca il TEXT «Operazioni» e al suo
contenitore si dà lo stile attivo, togliendolo a «MyPoste»: si scambiano i fill della pillola e il FILL dell'icona.
Maniglie: i VECTOR o frame con 2 linee a destra dei TEXT di gruppo → `visible=false`. Tessere: `layoutSizingVertical
= 'FIXED'` e altezza 64, `maxLines 2` sul TEXT. «testata compatta»: titolo «Operazioni» 17/22 più il campo di
ricerca 36, su bianco (o #0E0E0E) al 92% con sfocatura 20.

**Movimento.** Tap su «modifica»: le maniglie entrano da destra (x +16 → 0, opacità 0 → 1, `snappy`, sfalsate di
40 ms), poi long press su «Ricarica Postepay», che si solleva (scala 1,03, ombra 0 8 24 al 12%, `pop`) e scende di
una riga. Scroll con il titolo grande che si compatta.

---

## 6. Minimal Bacheca (p.15) — `1446:1376` · `1608:7856`

**Si tiene.** «Bacheca (99+)» con «seleziona», la ricerca, la lista a righe con meta (orario • categoria), titolo,
testo, il chip «Eseguito» verde tenue, la graffetta, il pallino blu del non letto, i due pulsanti in alto (ordina,
aiuto).

**Difetti misurati.**
- Metadati «12.21 • Pagamenti» **#8B8B8B su bianco = 3,41:1** a ≈ 11 pt: fallisce il 4,5.
- Il **pallino «non letto» è tagliato** dal bordo sinistro del frame: il centro sta a x ≈ 0.
- Corpo della riga **tutto in grassetto** (≈ 11 pt Bold): è la lista «pesante» che il deck chiede di alleggerire.
- La graffetta sta in un **disco grigio** su ogni riga: 6 dischi ripetuti.
- Nello scuro i due pulsanti in alto sono **dischi gialli** con icona nera (ammesso sul nero, ma è un altro
  giallo).

**Raffinamento.**
- Meta 12/16 Medium **#5C5F66** (6,4:1). Titolo della riga 16/24 SemiBold. Testo **14/20 Regular**, 2 righe.
- Pallino non letto 8 pt a **x = 8**, testo della riga da x = 24. Righe non lette col titolo SemiBold, lette col
  titolo Medium: lo stato lo porta il peso, non il colore.
- Graffetta 16 pt **senza disco**, accanto all'orario. Chip «Eseguito» 12/16 con fondo #E7F4EC e testo **#0B7A55**
  (5,3:1).
- Scuro: i pulsanti in alto su disco #1A1A1C con icona bianca. Il giallo resta solo su «seleziona».

**Costruzione.** Clone, rescale, snap. Meta: TEXT che contengono « • » → #5C5F66 (#A7A7AD nello scuro), 12/16.
Corpo: TEXT che cominciano con «Eseguito pagamento» o «Il 11/05» → Regular. Pallino: ELLIPSE blu con `x < 4` →
`x = 8`. Graffetta: al frame che contiene il VECTOR della graffetta si toglie il fill.

**Movimento.** Tap su «seleziona»: le caselle entrano da sinistra (24 pt, `snappy`, sfalsate di 30 ms) e il testo si
sposta con la stessa molla. Tap su una riga non letta: il pallino si rimpicciolisce a 0 con `pop` e il titolo passa
a Medium. Tirando giù per aggiornare, rimbalzo elastico.

---

## 7. Glass chiaro (p.16) — `1663:9203`

**Si tiene.** La capsula vetro degli strumenti con la campanella piena blu, le card morbide e grandi (raggio ≈ 24),
le icone piene blu nelle tessere, l'onda del patrimonio, il banner fotografico «Hai ancora molto da scoprire», «Per
te» con Pay&Dream e «Fai un gesto d'amore», la tab bar vetro con la pillola gialla attiva.

**Difetti misurati.**
- **Paglierino, tre volte.** Il campo giallo **sfuma verso il bianco** sotto la card Apple Bill: ≈ 164 pt di
  gradiente #EEDC00 → giallini → #F7F7F7. C'è un **alone giallo** nella card Posta e Pacchi e ci sono **fili gialli
  pallidi** nell'onda del Patrimonio. Il design lead li ha bocciati per nome.
- **Il vetro non c'è.** Pagina #F5F5F3, card #F7F7F7: **1,02:1**. Le card esistono solo per l'ombra, e il vetro
  senza niente sotto è grigio su grigio.
- Didascalie «saldo disponibile», «linee fibra», «totale buoni» a **#919191 su #F7F7F7 = 2,94:1**: falliscono.
- Icone da **due** famiglie: piene bicolori nelle tessere, nella campanella e in Libretti; a contorno in cerca,
  aiuto e tab bar.
- Freccia «indietro» disabilitata su disco grigio vetro: stesso disco dell'attiva, diverso solo per il colore
  dell'icona.

**Raffinamento.**
- Campo in **gradiente saturo verticale #FAE700 (0%) → #EEDC00 (60%) → #E4CF0C (100%)**, alto 300, con **bordo
  netto** e raggio 32 in basso. La card Apple Bill lo scavalca di 56 pt. È il «gradiente fatto bene» che il design
  lead ammette: luce del campo, non effetto.
- **Vetro solo dove passa qualcosa sotto**: capsula degli strumenti, tab bar, testata compatta e la card Apple Bill
  sopra il bordo del campo. Lì il vetro è bianco al 72%, sfocatura 24, filo interno 1 #FFFFFF al 60%. Le altre card
  sono **bianche piene** su pagina **#F2F2F4** (1,12:1: una card che si vede senza ombra), con ombra 0 6 20
  rgba(26,28,30,0,06).
- Didascalie #5C5F66 (6,4:1).
- Icone: **Material Symbols Rounded**, FILL 1 **#0047BB** nelle tessere e sulla tab attiva, FILL 0 **#1A1C1E**
  nell'header e sulle tab inattive. È una famiglia sola con due stati, e il carattere «pieno» della proposta resta.
- Onda del Patrimonio: fili in **#0047BB al 24%** e **#EEDC00 pieno** su un solo filo, spessore 1,5. Via l'alone di
  Posta e Pacchi; PostePlus resta chip #EEDC00 pieno.
- Saluto: «Ciao, **Francesca Romana**» su una riga 16/24 (oggi «Ciao,» ≈ 14 pt più il nome ≈ 24 pt su due righe).

**Costruzione (2 chiamate).**
1. Clone di `1663:9203`, rescale, snap. Campo: il nodo con GRADIENT_LINEAR i cui stop comprendono #EEDC00 e un
   bianco/grigio → `fills = [GRADIENT_LINEAR #FAE700/0, #EEDC00/0.6, #E4CF0C/1]`, altezza 300,
   `bottomLeft/RightRadius 32`. Card: frame con `effects` BACKGROUND_BLUR fuori dalla lista {capsula, tab bar, card
   che contiene «Apple Bill»} → blur rimosso, fill #FFFFFF 100%. Radice → fill #F2F2F4. Didascalie: TEXT in
   {saldo disponibile, linee fibra, totale buoni, valore totale} → #5C5F66. Aloni: RECTANGLE/ELLIPSE con
   LAYER_BLUR e fill giallo → `remove()`.
2. Icone: dove sono glifi di font, si cambia la `fontName` in Material Symbols Rounded e si impostano gli assi. Dove
   sono vettori, si sostituiscono con istanze dello stesso set (lista delle 12 icone nel nome del livello). Poi
   «testata compatta» vetro bianco 72% / sfocatura 24 con «MyPoste» 17/22 e le tre icone. Verifica.

**Movimento.** La firma è **la lente**. La pillola della tab attiva (vetro giallo pieno) **scivola** fra le voci con
`snappy` e deforma per 0,1 s ciò che attraversa (scala orizzontale 1,08 → 1). Allo scroll la testata compatta
passa da sfocatura 0 a 24 in 0,3 s, man mano che il contenuto le scorre sotto. Onda del Patrimonio: il tratto si
disegna 0 → 100% in 0,6 s all'ingresso, poi resta ferma. Demo: ingresso → flick → tap Operazioni (la pillola
scivola e la schermata entra da destra, `smooth`).

---

## 8. Glass scuro (p.17) — `1614:8498` (da verificare)

**Si tiene.** Il vetro scuro, il nome e i link in giallo come «luce», la campanella gialla, l'onda del patrimonio,
il banner fotografico notturno, la card «Le tue attività» più chiara.

**Difetti misurati.**
- Il fondo è **#0D1721**, cioè blu notte (tinta 210°), non nero. Ci stanno sopra **nome giallo, link gialli,
  icone gialle**. Il contrasto è ottimo (12,8:1), ma **è giallo su blu**: su uno schermo reale il fondo si legge
  navy.
- «valore totale» **#79889E su #122B49 = 3,97:1**: fallisce.
- Card Posta e Pacchi con **velatura giallo-oliva** (#3C4324): è il paglierino dello scuro.
- La card «Le tue attività» è **#314959**, un blu-grigio che non appartiene a nessuna superficie della pagina.

**Raffinamento.**
- Fondo **#0E0F11** (neutro), card vetro bianco al 6% con filo 1 bianco al 10% e sfocatura 24. Il giallo resta
  **giallo su nero**, e la proposta non cambia faccia (vedi punto aperto 1).
- Saluto «Ciao, **Francesca Romana**» 16/24 **#FFFFFF**. Il giallo resta su campanella attiva, link d'azione, tab
  attiva, PostePlus e un filo dell'onda.
- Didascalie #A7A7AD (7:1 circa sul vetro scuro), «valore totale» compreso.
- Via la velatura di Posta e Pacchi. «Le tue attività» con la stessa superficie delle altre card.

**Costruzione.** Clone, rescale, snap. Radice e ogni fill con tinta 200–230° e luminosità < 20% → #0E0F11 / vetro.
TEXT «Francesca Romana» → #FFFFFF, poi unione col «Ciao,». Meta → #A7A7AD. Stessa sostituzione di icone del chiaro
(FILL 1 #EEDC00 sul nero al posto di #0047BB). «testata compatta»: vetro nero al 72% con sfocatura 24.

**Movimento.** Come il chiaro (la lente). La pillola attiva è gialla con icona #1A1C1E.

---

## 9. Glass Operazioni (p.18) — da individuare («Cerca fra le operazioni»)

**Si tiene.** Il titolo «Operazioni» con la pillola vetro «Modifica», la ricerca vetro, la tessera orizzontale con
etichetta a sinistra e icona piena a destra, il badge «Novità» e la tab con la pillola attiva.

**Difetti misurati.**
- Tessera «Richiesta passaporto» con **velatura paglierina #F6F5E3** accanto al chip «Novità».
- Nello scuro: fondo #0D1721 (blu) con **icone gialle piene** sopra (giallo su blu).
- Sei gruppi di punti «⠿» grigi (riordino) sempre visibili.
- Nel chiaro, la pillola attiva gialla sta su una tab bar vetro **giallina** (il giallo filtra attraverso il vetro):
  paglierino.

**Raffinamento.**
- Tessera «Novità» bianca come le sorelle. Chip «Novità» **#EEDC00 pieno** con testo #1A1C1E 11/13 SemiBold: è
  l'unico giallo della pagina, e quindi si nota.
- Scuro neutro #0E0F11. Icone FILL 1 #EEDC00 **solo sul nero**; nel chiaro FILL 1 #0047BB.
- Punti di riordino solo in modifica, come nel Minimal.
- Tab bar vetro **bianca** al 72% (o nera nello scuro). La pillola attiva è #EEDC00 pieno opaco, e sotto il vetro
  non passa giallo.

**Costruzione.** Si trova il frame: `page.findAll(n => n.type==='TEXT' && n.characters==='Cerca fra le
operazioni')`, poi si risale al frame di primo livello (sono due: chiaro e scuro). Clone, rescale, snap. Tessera: il
frame che contiene «Richiesta passaporto» → fill #FFFFFF. Punti: `visible=false`.

**Movimento.** Il tap sulla ricerca espande il campo a tutta larghezza e il titolo sale sotto la status bar
(`snappy`), poi le tessere si filtrano con un riflusso di layout di 0,35 s (`smooth`, senza rimbalzo).

---

## 10. Glass Bacheca (p.18) — da individuare («Bacheca» + «Filtri»)

**Si tiene.** I chip di filtro (Filtri, Pagamenti, Promemoria, Novità), le righe dense «Pagamenti • Bollettino •
Eseguito» con orario, la graffetta, il Pay&Dream in mezzo alla lista (è la creatività), il «⋯» e la «×».

**Difetti misurati.**
- «Eseguito» **#0FAB76 su bianco = 2,95:1** a ≈ 12 pt: fallisce.
- **Due aloni gialli**: sotto il chip «Filtri» e attorno alla promo Pay&Dream (campionato #F7DC70 fuori dalla card).
- Il **pulsante cerca flottante copre la riga** («…a favore di Danilo Gi»).
- Chiaro e scuro **divergono**: il chiaro ha chip senza ricerca e righe in card, lo scuro ha ricerca più chip e
  righe senza card.
- Nello scuro, di nuovo #0D1721.

**Raffinamento.**
- «Eseguito» **#0B7A55** (5,34:1) nel chiaro, **#3DDC97** (9,6:1) nello scuro.
- Aloni tolti. La promo ha un'ombra neutra 0 8 24 rgba(0,0,0,0,12).
- Una struttura sola per i due temi: **ricerca → chip → righe senza card, separate da 1 px** (#ECECEE / #232326).
  Liste più leggere, come chiede il deck (p.10). Il pulsante flottante sparisce, perché la ricerca c'è già.
- Chip «Filtri» #EEDC00 pieno. Gli altri su vetro bianco (nero nello scuro) con testo #1A1C1E.

**Costruzione.** Si trova il frame con TEXT «Bacheca» più un TEXT «Filtri» nello stesso frame. Clone, rescale,
snap. TEXT «Eseguito» → #0B7A55. Nodi con DROP_SHADOW o LAYER_BLUR di colore giallo → `effects=[]` e poi l'ombra
neutra. Nel chiaro si toglie il fill e il raggio delle card delle righe e si inserisce il campo di ricerca (clonato
dallo scuro). Il pulsante flottante → `remove()`.

**Movimento.** Il tap su «Pagamenti» fa scivolare la pillola di selezione (`snappy`) e la lista si ricompone
(uscita in dissolvenza 0,2 s, righe che salgono `smooth`). Swipe a sinistra su una riga: compare «Archivia» con
aggancio a molla.

---

## 11. Tema a scelta (p.20) — `1448:1213` · `1448:1437` · `1454:1012`

**Si tiene.** L'idea (l'utente sceglie lo sfondo) e i quattro temi: **aurora scuro** (Pierdavide), **giallo**
(Marina), **navy topografico** (Leonardo), **rosa pastello** (Francesca Romana). La UI resta il Glass.

**Difetti misurati.**
- **Navy (Leonardo)**: nome **giallo su #061944**, campanella gialla, pillola della tab gialla, chip giallo su vetro
  navy, fili gialli nel fondo. È giallo su blu, vietato fuori dalle creatività.
- **Giallo (Marina)**: card vetro **#F2E53F** su campo #F2E22D e tab bar **#F6F19F**: paglierino. Didascalie
  **#776F00 su #F2E53F = 3,96:1**.
- **Rosa**: una **fascia diagonale gialla pallida** attraversa la pagina (paglierino), più un nastro viola.
  Titoli #0047BB su rosa: 5,96:1, che va bene.
- **Aurora**: fondo #08182F (blu) più aurora verde; testo bianco (va bene). Il giallo non c'è: è il tema più
  pulito.
- Ogni tema è **una schermata disegnata a mano**. Il file ha quattro frame e il deck quattro nomi, mentre il file
  dice «CIAO, ANTONELLA_».

**Raffinamento: quattro regole di adattamento al posto di quattro disegni.**

| tema | fondo | superficie card | testo | accento (link, tab attiva) | giallo ammesso |
|---|---|---|---|---|---|
| Giallo | gradiente saturo #FAE700→#EEDC00→#E4CF0C | **#FFFFFF pieno** (niente vetro giallo) | #1A1C1E | #0047BB, pillola tab #0047BB con icona bianca | è il campo |
| Aurora | immagine scura + velo #000 al 40% | vetro nero 6% | #FFFFFF | #FFFFFF, pillola bianca con icona #1A1C1E | no (fondo blu) |
| Navy | immagine + velo #000 al 30% | vetro bianco 8% | #FFFFFF | **#FFFFFF** (nome, campanella, pillola) | **no** (salvo il punto aperto 2) |
| Rosa | rosa #F7DFF0 → #FBEFF5, **senza fascia gialla** | #FFFFFF 80% vetro | #1A1C1E, titoli #0047BB | #0047BB | solo chip PostePlus |

Didascalie a #5C5F66 sui temi chiari e #A7A7AD sugli scuri. Il saluto è sempre 16/24.

**Costruzione (2 chiamate).**
1. Si clona **una** Home Glass raffinata (§7) quattro volte, e a ciascun clone si cambiano **solo** il fondo e i
   quattro colori della tabella. Se le schermate usano variabili, la via giusta è una collection «Tema» con 4 modi
   e `setExplicitVariableModeForCollection` per clone. I nomi del deck (Pierdavide, Marina, Leonardo, Francesca
   Romana) vanno riconciliati col file («Antonella»): nel dubbio vince il file.
2. Si posano le immagini di fondo dai tre nodi `1448:*`/`1454:1012` (per hash), si aggiunge «testata compatta» per
   tema e si verificano i contrasti.

**Movimento.** Demo di presentazione, non una schermata dell'app: **swipe orizzontale fra i quattro temi** nella
stessa scocca. Il fondo fa una dissolvenza incrociata di 0,5 s `smooth`, card e testi cambiano colore con la stessa
molla, il layout **non si muove di un pixel**. È quello che dimostra che il tema è una pelle e non un'altra app.

---

## 12. Junior (p.21) — `1991:8854`

**Si tiene.** La testata gialla con «Ciao, Gianluca» e lo scarabocchio, i tre pulsanti etichettati (Bacheca, Cerca,
Assistenza), le Operazioni con i **3D** del file (euro, bolletta, calendario), la **mascotte** (scatola gialla col
regalo), le card bianche morbide, la tab con il disco giallo.

**Difetti misurati.**
- **Prodotti non in target** (annotazione p.21): Conti (un minore non ha un Conto BancoPosta), Situazione
  finanziaria/Patrimonio, la polizza vita «Fai un gesto d'amore» (`content.json`: rimossa). Libretti e Risparmio
  hanno la versione per minori (Libretto Minori, Buoni Minori).
- **Postepay Green non c'è**, e il brief la vuole in primo piano.
- Etichette inattive della tab **#A5A5A5 su bianco = 2,46:1**: falliscono.
- Scintille dello scarabocchio **bianche** su giallo (1,4:1): spariscono.
- La grafica è la stessa della home adulta: l'annotazione chiede di valutarne un'altra «in ottica tema».

**Raffinamento.**
- Ordine: testata → **card Postepay Green** (logo SEGNAPOSTO del file, «Carte Postepay» con l'importo esistente
  1.676,23 € come saldo della Green, IPOTESI dichiarata come da `content.json`, azioni «Invia denaro» / «Ricarica»
  #0047BB) → Operazioni (i tre 3D) → Il mondo Poste ridotto a **Libretti (→ Libretto Minori), Risparmio (→ Buoni
  Minori), Telefonia, Posta e pacchi** → «Hai ancora molto da scoprire» con la mascotte. Via Conti, Patrimonio e la
  polizza.
- «In ottica tema»: la Junior **è il preset «Giallo» del Tema a scelta** (§11), con due varianti di pelle: raggi
  card 24 (contro 16) e scintille e scarabocchio in **#0047BB**. Nessun nuovo colore. È la stessa macchina dei temi,
  applicata di default al profilo, come dice il deck (p.21).
- Etichette tab inattive #5C5F66 (6,4:1). Saluto «Ciao, **Gianluca**» 16/24 con lo scarabocchio blu sotto il nome.
- 3D **solo** in Operazioni e nella mascotte. Il resto con Material Symbols Rounded.

**Costruzione (2 chiamate).** Clone di `1991:8854`, rescale (esce 402×874: è già una schermata). Si rimuovono i
frame che contengono i TEXT «Conti», «Situazione finanziaria», «Patrimonio», «Fai un gesto d'amore». Si rinominano
Libretti e Risparmio con le etichette per minori, prefisso «IPOTESI · » nel nome del livello. Si inserisce la card
Green (istanza del logo SEGNAPOSTO) sotto la testata. Scintille: VECTOR bianchi vicini al TEXT «Gianluca» →
#0047BB. Chiamata 2: «testata compatta» #EEDC00 con «Gianluca» 17/22 e verifica. La mascotte va marcata **«DA
VERIFICARE · origine e diritti»** nel nome.

**Movimento.** La firma è **la mascotte che saluta una volta**: al primo ingresso fa un colpo (y −8 → 0, `pop`) e
una rotazione ±6° per 2 cicli in 0,6 s, poi resta ferma, senza loop. I 3D di Operazioni entrano sfalsati di 50 ms
con `pop`. La card Green gira mostrando il retro con l'IBAN mascherato (0,5 s `smooth`) al tap su «Mostra saldo».

---

## 13. Premium (p.21) — `1929:7711`

**Si tiene.** Il navy profondo **#00142A** con le card **#012D5E** (il navy di marca), il logo «poste premium»
bianco, il promemoria del consulente in cima («Maria Cristina Bianchi»), Operazioni, Situazione finanziaria con
Patrimonio, Il mondo Poste. È elegante e pulita: la direzione giusta.

**Difetti misurati.**
- **Giallo sul navy, 11 usi**: «Ciao, **Antonella.**» a 80 SemiBold #EEDC00 col pallino (nodi 7970/7971/7972), chip
  «Promemoria», «Gestisci», 3 lineette delle tessere, «nascondi», pallino di Patrimonio, «Scopri di più», i tre
  cerchi dell'header a contorno giallo, PostePlus e il disco di Posta e pacchi, la freccia attiva. È **giallo su
  blu**, vietato.
- Promo presenti che `content.json` esclude dalla Premium: «Hai ancora molto da scoprire», Pay&Win.
- 3D del Patrimonio con monete gialle sul navy.
- Data del promemoria passata (5 luglio 2026).
- Il deck mostra 87.867,22 € mentre il file porta **284.867,22 €**. Conti, Risparmio, Libretti e Carte fanno
  269.212,54 €: 15.654,68 € non hanno voce, e nessuna barra deve rappresentare il patrimonio.

**Raffinamento.**
- **Zero giallo sul navy.** Saluto «Ciao, **Antonella**» 16/24 #FFFFFF (18,5:1). Chip Promemoria vetro bianco 12% con
  testo bianco. Link d'azione **#FFFFFF SemiBold con freccia** (13,6:1 su #012D5E). Via lineette e pallino. Cerchi
  dell'header a contorno bianco al 40%. PostePlus a contorno bianco. Meta e didascalie **#C9D3E3** (9:1 su #012D5E).
- Il 3D del Patrimonio passa all'asset **`patrimonio`** (monete trasparenti) al posto della versione gialla
  (punto aperto 5).
- Tolte le due promo escluse. Resta «Potrebbe interessarti» con «Personalizza le consegne» (esistente).
- Importo di Patrimonio **34/40 SemiBold**: in Premium il dato è protagonista. Consulente sopra, patrimonio subito
  sotto, Operazioni dopo (la Premium può cambiare ordine).
- Data «IPOTESI · 5 novembre 2026».

**Costruzione (2 chiamate).** Clone di `1929:7711`, rescale, snap. Tutti i nodi con fill o stroke #EEDC00 (tolleranza
±8 per canale) dentro il frame → #FFFFFF, **tranne** le immagini. 7970 «Ciao,» → «Ciao, Antonella» 16/24;
`remove()` di 7971 e 7972. Si rimuovono i frame che contengono 7726 e 7771. Meta → #C9D3E3. Chiamata 2: scambio
dell'immagine del Patrimonio (hash dell'asset `patrimonio`), riordino dei blocchi, «testata compatta» **#002E5D**
con il logo premium bianco a 20 h, verifica.

**Movimento.** Il più calmo, **senza rimbalzo**. Firma: all'ingresso **il patrimonio si compone**: il numero sale di
8 pt e appare in 0,5 s `smooth`, poi i blocchi seguono sfalsati di 60 ms. Allo scroll la testata navy si compatta
con `smooth` (non `snappy`). Tap su «Gestisci» → la card del consulente si espande a pieno schermo (continuità
dell'elemento toccato, 0,5 s `smooth`).

---

## 14. Consegna in scocca

Ogni proposta raffinata va affiancata al frame del team, **originale a sinistra e raffinata a destra**, sotto il
titolo «Proposte del team · raffinate», con didascalia a tre righe: cosa si tiene, i tre interventi, la firma di
movimento. Le demo Motion hanno 402×874 di viewport, lo scroll interno al frame lungo, e la «testata compatta»
agganciata dall'helper delle demo. In ogni demo si rispetta la regola dello 0,8 s (tutto leggibile) e non c'è
nessuna animazione d'ambiente dentro l'app.

---

## 15. Punti da decidere col design lead

1. **Glass scuro e Glass Operazioni/Bacheca scuri: #0D1721 è «nero» o «blu»?** Contrasto a posto (12,8:1), ma il
   fondo è blu notte e ci sta sopra del giallo. **Default proposto: neutro #0E0F11.** In alternativa si tiene il blu
   notte e il giallo passa a bianco, ma la proposta perde il suo accento.
2. **Tema navy: giallo tolto (default) o inversione dichiarata?** Il brief la ammette solo in una personalizzata
   dichiarata, e il Tema a scelta è esattamente quello. Serve un sì o un no esplicito.
3. **#03338F sui titoli.** L'annotazione p.11 lo chiede sul Quick Win; il brief lo riserva al Minimal. Proposta:
   **Quick Win e Minimal (chiaro)**, non sugli altri. Va confermato che vale anche per il Minimal del team.
4. **Mascotte Junior**: da dove viene? Se è generata o non licenziata, va marcata DA PRODURRE e sostituita per la
   presentazione al Direttore.
5. **Premium, 3D del Patrimonio**: si passa all'asset `patrimonio` (trasparente) o si toglie l'illustrazione?
6. **Junior, perimetro dei prodotti**: restano Telefonia e Posta e pacchi? Libretto Minori e Buoni Minori sono
   IPOTESI finché qualcuno non conferma che sono in app per la Green.
7. **Tema rosa**: si tiene nella rosa dei temi? È l'unico senza nessun legame col marchio.
8. **Lineette gialle del Minimal**: tolte nel chiaro, tenute (3×24) nello scuro. Si accetta l'asimmetria?
9. **Frecce dei caroselli**: disco 32 con area 44, oppure via del tutto con la tessera successiva che affiora di
   16 pt (proposto per il Quick Win).
10. **Nomi e importi incoerenti fra deck e file** (Premium 87.867,22 € contro 284.867,22 €; Tema «Antonella»
    contro quattro nomi): **vince il file**, salvo indicazione contraria.
