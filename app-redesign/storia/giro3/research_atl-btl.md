# Ricerca — la comunicazione ATL/BTL di Poste Italiane 2021–2026 (tipografia, formati, colore)

Serve al settimo stile, «Ponte ATL/BTL». Le sezioni 1–4 contengono solo **FATTI**, ognuno con la sua fonte. Le **INTERPRETAZIONI** stanno tutte nella sezione 5. Dove una fonte non dice qualcosa, lo scrivo, senza colmare il vuoto. Il materiale locale sta in `atl/` e `btl/` (immagini e pagine salvate nell'indagine precedente) e le misure le ho prese io.

---

## 1. Il carattere tipografico

| # | Fatto | Fonte |
|---|---|---|
| F1 | L'**Annual Report 2025** di Poste Italiane (PDF creato con InDesign 21.3 il 22/04/2026) incorpora **Helvetica Neue LT Std** in cinque tagli: Light, Bold, Roman, Medium e Black. Nelle prime 41 pagine le occorrenze sono Light 73, Bold 60, Roman 9, Medium 7, Black 3. Arial (4) e Avenir Next (4) sono marginali. Il corpo testo è Light 9 pt `#3C3C3B`, i titoli sono Light da 20 a 60 pt e Bold da 12 a 22 pt in `#0051A0`, e ci sono titoli in maiuscolo Light da 26–28 pt in bianco. | Poste Italiane, 2026 — https://www.posteitaliane.it/files/1476647337966/Annual-Report-2025.pdf (font estratti con PyMuPDF, `btl/AR2025.pdf`) |
| F2 | I documenti operativi BTL sono composti in **Arial**. La *Guida al confezionamento* (ed. agosto 2022 ed ed. novembre 2025, InDesign) ha titoli in **maiuscolo Arial Regular 24 pt `#0047BB`**, il titolo di copertina in maiuscolo 40 pt giallo (`#F4E600` nel 2022, `#F1E400` nel 2025) su grigio `#706F6F`, il logo **dentro un rettangolo giallo** e l'intestazione delle tabelle gialla con testo blu. | Poste Italiane — https://www.media.poste.it/38490fab-e9e5-4a5c-9d1d-257043b5b70d/web/poste-delivery-web-guida-spedizione (2022) e https://www.media.poste.it/977c1e69-ec3f-4a38-a3a4-ba94aaa306d6/web/poste-delivery-web-guida-spedizione (2025) |
| F3 | Anche i fogli informativi usano Arial: quello della Carta Postepay Green (InDesign, 17/06/2026) è in ArialMT 8 pt `#3C3C3B`, quello del conto BancoPosta (Word, 02/07/2026) in Arial e Calibri. Il vecchio *Manuale Simply* (2011) aggiunge Arial Black. | PDF in `btl/` (`FI_PG.pdf`, `FI_CBP_CONSNEW_START.pdf`, `manuale_simply.pdf`). L'URL di download **non è stato registrato** dall'indagine precedente. |
| F4 | Per gli indirizzi della posta massiva Poste indica come caratteri preferiti Arial, Lucida Console, Helvetica e OCR2. È una norma tecnica di leggibilità automatica, non una norma di marca. | Poste Italiane Business, *Standard di prodotto Posta Massiva* — https://business.poste.it/business/files/1473806047654/postamassiva-standard-prodotto.pdf |
| F5 | Il marchio del 2000 (studio Fragile) è una scritta blu in una fascia gialla, composta in **Univers**. | Museo del Marchio Italiano — https://www.museodelmarchioitaliano.it/en/poste-italiane-2/ (già in `research.adv`) |
| F6 | Il kit web di poste.it usa **Inter** (`core.css`). «Helvetica Neue» vi compare solo nello stack predefinito di Bootstrap, cioè come ripiego e non come scelta. | `kit_posteit_current/assets-da/core/css/core.css` (grep locale) |
| F7 | **Helvetica Neue non è su Google Fonts** (è di Linotype/Monotype). I sostituti gratuiti più vicini sono TeX Gyre Heros e Nimbus Sans, che però non sono su Google. Su Google Fonts ci sono Inter, Arimo, Archivo, Work Sans, IBM Plex Sans e Roboto; la fonte considera Archivo «underused modern option». | Erik D. Kennedy, *LearnUI*, 14/06/2024 — https://www.learnui.design/blog/helvetica-similar-fonts.html |
| F8 | Nessuna fonte pubblica dichiara un carattere **proprietario** di Poste Italiane. Il dato di Brandfetch («custom + Helvetica Neue») non è verificabile, perché la pagina risponde 403. | ricerca web, 25/09/2026 |

**Identificazione.** Il carattere della comunicazione 2025–2026 è **Helvetica Neue**. Il dato *dichiarato* è F1, cioè il documento corporate ufficiale del 2026. A questo si aggiunge un *riscontro visivo*, che resta un'interpretazione perché nessuna agenzia lo dichiara: nel titolo del key visual App P, a 1:1 (`atl/sh/z_non.png`, `z_sempre.png`), si vedono la R di Helvetica con la gamba curva e quasi verticale, i terminali orizzontali di C, S ed E e le proporzioni del Light 45. Il BTL «di sportello» invece è composto in **Arial** (F2, F3).

---

## 2. Le campagne ATL e i loro formati

| # | Campagna, anno, firma | Formati documentati | Tratti grafici osservati (immagini in `atl/`) | Fonte |
|---|---|---|---|---|
| F9 | **App P «Notte prima degli esami»**, mag. 2026, SuperHumans · Groenlandia · regia Simone Godano | spot 60" e 20", pagine stampa e digital su quotidiani, «pillole»; vetture, device e vetrine degli Uffici Postali; versioni con audiodescrizione e sottotitoli | **Key visual**: una mano con un ufficio postale in miniatura (tetto giallo con la «P» blu) su un fondo quasi nero (`#12141E`, misurato). Sopra, in **maiuscolo Light giallo**, «NON È SOLO UN'APP, È AVERE UN UFFICIO POSTALE SEMPRE CON TE.». Segue il corpo in tondo bianco, che chiude con il claim in **grassetto giallo** «Tutto quello di cui hai bisogno.». Poi il **logo in un rettangolo giallo** (`#F0E412` in stampa) e una **barra degli otto settori** in maiuscolo giallo, separati da filetti verticali gialli (SPEDIZIONI E LOGISTICA · CONTI E PAGAMENTI · … · SERVIZI DIGITALI in grassetto · LUCE E GAS). In fondo il legale in corpo minimo, che inizia con «Messaggio pubblicitario con finalità promozionale.». In alto a sinistra le icone social e poste.it; sulla stampa anche il QR con «Scaricala ora.». Il soggetto è declinato in pagina stampa, vetrofania, affissione 10×3 e carosello social (nel social il titolo è in maiuscolo **Bold**). | brand-news.it, 04/05/2026 — https://brand-news.it/brand/servizi/utility/la-nuova-pubblicita-di-poste-italiane-evoca-una-notte-prima-degli-esami-firma-superhumans/ · SuperHumans, 21/05/2026 — https://superhumans.it/work/notte-prima-degli-esami-poste-italiane/ («a key visual that simply conveyed the feeling of always having a post office within reach. Across print, digital, and the entire Poste vehicle fleet») |
| F10 | **Format «Storie italiane / Storie di Poste»**: Poste Energia «Come mai» (set. 2025, SuperHumans, Akita, Ago Panini), App P (2026), Milano Cortina «Ci vuole un fisico bestiale» (feb. 2026) | spot 60" e 30", stampa, digital; declinazione in Uffici Postali e autovetture | **Cartello del titolo come al cinema**: «POSTE ITALIANE» in maiuscolo Bold piccolo con «PRESENTA» spaziato sotto; poi il **titolo** (la prima metà del verso della canzone) in **maiuscolo Bold giallo a tutta larghezza** («NOTTE PRIMA», «CI VUOLE UN FISICO», «E POI ALL'IMPROVVISO»); infine la seconda metà **in corsivo manoscritto giallo con sottolineatura a mano** («degli esami», «bestiale», «sei arrivata tu»). Il giallo del cartello misura ≈ `#EAD800`. La fotografia è cinematografica e calda, con persone comuni in luoghi italiani (aula, balcone, furgone sulla neve). | ADC Group, 15/09/2025 (`atl/ac4603cc.html`, `adc_energia.jpg`) · SuperHumans (`atl/sh/cartello_titolo_60_16x9.jpg`, pagina Milano Cortina) |
| F11 | **Posizionamento «Tutto quello di cui hai bisogno»**, giu. 2021, Saatchi & Saatchi · Filmmaster | TV (Euro 2020) | Roberto Mancini con un **alter ego vestito di giallo** che incarna la vicinanza. Il claim chiude ancora la stampa del 2026 (F9). | ADC Group, 11/06/2021 — https://www.adcgroup.it/adv-express/creative-portfolio/advertising/poste-italiane-e-sempre-al-tuo-fianco-con-tutto-quello-di-cui-hai-bisogno-firma-saatchi-saatchi.html |
| F12 | **Logistica «L'anno che verrà»**, 2025, Saatchi & Saatchi, regia Ago Panini | TV, stampa, digital, OOH; 1.200 mezzi, 500 vetrine, 1.400 uffici; formati accessibili | n.d. (non visionato) | ADC Group 2025 (`btl/adc.html`) |
| F13 | **Poste Delivery Business**, SuperHumans | campagna B2B | Illustrazione piatta a campiture (furgone giallo, città, mappa d'Italia gialla). Il **cartiglio** è un rettangolo giallo con testo blu, con il numero in Bold e il resto in maiuscolo tondo: «**12.000** UFFICI POSTALI». | https://superhumans.it/work/poste-delivery-business-poste-italiane/ (`atl/sh/superhumans_…_03.jpg`) |
| F14 | **Antifrode «Un truffatore non può fare nulla senza di te»**, giu. 2026, interna | 23.000 display in oltre 12.000 Uffici Postali, 9.000 ATM, sito, App, social | Il servizio TG Poste la titola con una **fascia gialla** e un testo in maiuscolo Bold scuro accanto al box del logo TG Poste. Il visual della campagna non è documentato. | Il Giornale d'Italia, 11/06/2026 — https://www.ilgiornaleditalia.it/news/mondo-imprese/790276/… · Adnkronos, 11/06/2026 · Arena Digitale, 11/06/2026 (`atl/ak.html`, `ad.html`, `antifrode_ak.jpg`) |

## 3. BTL: ufficio postale, totem, packaging

| # | Fatto | Fonte |
|---|---|---|
| F15 | Nel progetto **Polis** (2022–2023, circa 7.000 uffici nei comuni sotto i 15.000 abitanti) «the yellow band running along the inside perimeter» è «the element representing the Polis visual identity». Ci sono anche insegne luminose a bandiera, percorsi tattili e banconi ribassati. | AMDL Circle — https://amdlcircle.com/en/projects/polis-post-offices/ · stampa locale 2026 (tp24.it, 12/09/2026) |
| F16 | Nelle foto degli uffici rinnovati (`btl/img/polis-*.jpg`, provenienza non registrata) ogni sportello ha il **numero blu in un quadrato giallo**, sopra i banconi corrono fasce gialle a soffitto e i leggii sono gialli con locandine. Gli ambienti sono bianchi, grigi e in legno chiaro. | osservazione diretta |
| F17 | Il **Gestore delle Attese** è un totem touch con schermo riepilogativo in sala, attivo in oltre 250 uffici nel 2020; il ticket si prenota anche dall'app. Nelle foto il totem ha il corpo giallo, uno schermo bianco a raggio arrotondato con testata blu («Ritira il biglietto ed attendi il tuo turno») e la scritta «Posteitaliane» in verticale. | TG Poste, 05/11/2020 — https://tgposte.poste.it/2020/11/05/negli-uffici-postali-arriva-il-nuovo-gestore-delle-attese-light/ (`btl/img/img-nuovo_gestore_attese.jpg`) |
| F18 | **Packaging**: buste e scatole in edizione limitata Milano Cortina, plastic free e riciclabili, in 4.000 uffici. | TG Poste, 23/12/2025 — https://tgposte.poste.it/2025/12/23/milano-cortina-2026-in-4000-uffici-postali-le-scatole-olimpiche-per-spedizioni-green/ |
| F19 | **Flotta**: vetture bianche con la fascia gialla orizzontale e il logo, e una pellicola con la creatività della campagna («HAI BISOGNO DI INVIARE DOCUMENTI IN MODO SEMPLICE?», in maiuscolo) sul vetro posteriore. | foto `btl/img/` (provenienza non registrata) |

## 4. Colore: chi sta sopra

- **ATL 2026 (F9, F10)**: il giallo è **testo e firma su un fondo scuro o fotografico**, cioè titolo giallo, claim giallo, box del logo e filetti gialli. È l'opposto della regola dell'app («blu su giallo»).
- **Marchio, BTL e documenti (F2, F13, F15, F16)**: il giallo è **campo** (fascia, box, quadrato dello sportello, intestazione di tabella) e il blu ci sta sopra. Nella Guida il blu `#0047BB` fa anche da colore dei titoli in maiuscolo su bianco.
- Nessuna fonte documenta **giallo su blu `#0047BB`**: i fondi scuri ATL sono quasi neri (`#12141E`) o fotografici. Questo conferma quanto già scritto in `research.adv`.

---

## 5. INTERPRETAZIONI (mie, non delle fonti)

1. **Due registri, un solo genere.** Helvetica Neue è la voce «alta», cioè annual report, stampa e affissione; Arial è la voce «di sportello», cioè documenti, fogli informativi e guide. Tutti e due sono grotteschi svizzeri, parenti dell'Univers del marchio (F5). La distanza dall'app (Inter) **non sta nel genere del carattere, ma nel modo di usarlo**:
   - maiuscolo;
   - tagli Light nei titoli;
   - interlinea stretta;
   - grassetto riservato al claim;
   - niente contenitori, con immagine a tutto campo e testo sopra.

   Un ponte fatto solo cambiando font non si vedrebbe: lo stesso LearnUI indica Inter come alternativa più vicina a Helvetica.
2. **La grammatica ricorrente di un annuncio Poste 2026** (F9, F10, F13), dall'alto:
   - titolo in maiuscolo Light a sinistra;
   - immagine o packshot al centro (oggetto 3D in scala «eroica» o persona vera);
   - corpo breve in seconda persona;
   - claim in grassetto a fine corpo;
   - **firma**: logo nel box giallo, in basso a sinistra;
   - barra dei settori con filetti verticali;
   - legale.

   Il cinema aggiunge il **cartello del titolo** con il **corsivo manoscritto** che completa il verso. Sono sei pezzi riconoscibili e tutti disegnabili in vettoriale.
3. **Il BTL porta la segnaletica**: fascia gialla perimetrale (Polis), numero dello sportello nel quadrato giallo, schermo bianco arrotondato del totem, ticket. È orientamento, non persuasione.
4. **Fotografia**: calda, cinematografica, in luoghi italiani quotidiani, con persone comuni e canzoni d'autore (vedi `research.adv`, punto 3). Il giallo sta **negli oggetti** (tetto dell'ufficio, giacca del portalettere, furgone), non in velature.
5. **Tono**: emotivo nel film, piano e utilitario nel tattico («Usa l'App… e hai tutto a portata di mano»). Non c'è mai ironia sul denaro.
6. **Per l'app**, le cose che reggono ai 14–16 px sono corpo, importi ed etichette in Roman o Bold, mai in Light. Il maiuscolo Light regge dai 28 px in su. Il corsivo manoscritto regge solo come completamento decorativo di una frase già leggibile, non come unico portatore di informazione.

## 6. Sostituto in Figma (scelta)

- **Primario**: Helvetica Neue, tagli 45 Light, 55 Roman, 65 Medium, 75 Bold. È installato su macOS, quindi in Figma desktop compare tra i font locali. Chi apre il file senza averlo vede «font mancante».
- **Sostituto dichiarato**: **Archivo**, Google Fonts, pesi 100–900. È un grottesco neo-svizzero, ha il Light vero e le cifre allineate, e non è Inter (che resta la voce dell'app e degli altri sei stili). Da verificare in Figma: le cifre tabulari `tnum` per gli importi. Arimo, metrico con Arial, è scartato perché non ha il Light.
- **Corsivo manoscritto**: è un lettering disegnato a mano e **non è identificato**. Come segnaposto si usa **«Nothing You Could Do»** (Google Fonts, corsivo monolineare inclinato), con la sottolineatura disegnata a parte. Il lettering definitivo va segnato **DA PRODURRE**, all'agenzia.

## Fonti (elenco)

1. Poste Italiane, Annual Report 2025: https://www.posteitaliane.it/files/1476647337966/Annual-Report-2025.pdf
2. Poste Italiane, Guida al confezionamento:
   - ed. 2022: https://www.media.poste.it/38490fab-e9e5-4a5c-9d1d-257043b5b70d/web/poste-delivery-web-guida-spedizione
   - ed. 2025: https://www.media.poste.it/977c1e69-ec3f-4a38-a3a4-ba94aaa306d6/web/poste-delivery-web-guida-spedizione
3. Poste Italiane Business, Posta Massiva: https://business.poste.it/business/files/1473806047654/postamassiva-standard-prodotto.pdf
4. brand-news.it, 04/05/2026: https://brand-news.it/brand/servizi/utility/la-nuova-pubblicita-di-poste-italiane-evoca-una-notte-prima-degli-esami-firma-superhumans/
5. SuperHumans, lavori per Poste:
   - https://superhumans.it/work/notte-prima-degli-esami-poste-italiane/
   - http://superhumans.it/work/ci-vuole-un-fisico-bestiale-poste-italiane-e-milano-cortina-2026/
   - https://superhumans.it/work/poste-delivery-business-poste-italiane/
6. youmark.it, 04/05/2026: https://youmark.it/poste-italiane-super-app-campagna-storie-italiane-servizi-digitali/
7. ADC Group:
   - Poste Energia, 15/09/2025 (pagina salvata in `atl/ac4603cc.html`, URL non registrato)
   - Logistica 2025 (`btl/adc.html`)
   - 11/06/2021: https://www.adcgroup.it/adv-express/creative-portfolio/advertising/poste-italiane-e-sempre-al-tuo-fianco-con-tutto-quello-di-cui-hai-bisogno-firma-saatchi-saatchi.html
8. Campagna antifrode, 11/06/2026:
   - Il Giornale d'Italia: https://www.ilgiornaleditalia.it/news/mondo-imprese/790276/poste-italiane-lancia-la-campagna-antifrode-coinvolti-23-000-display-oltre-12-000-uffici-postali-e-9-000-atm.html
   - Adnkronos: https://www.adnkronos.com/Archivio/economia/poste-italiane-lancia-la-nuova-campagna-antifrode-un-truffatore-non-puo-fare-nulla-senza-di-te_byUJlX96CWYRk5dGNpY12
   - Arena Digitale: https://arenadigitale.it/2026/06/11/poste-italiane-lancia-la-nuova-campagna-antifrode-un-truffatore-non-puo-fare-nulla-senza-di-te/
9. AMDL Circle, Polis: https://amdlcircle.com/en/projects/polis-post-offices/
10. TG Poste:
    - 05/11/2020: https://tgposte.poste.it/2020/11/05/negli-uffici-postali-arriva-il-nuovo-gestore-delle-attese-light/
    - 23/12/2025: https://tgposte.poste.it/2025/12/23/milano-cortina-2026-in-4000-uffici-postali-le-scatole-olimpiche-per-spedizioni-green/
11. LearnUI (E. D. Kennedy), 2024: https://www.learnui.design/blog/helvetica-similar-fonts.html
12. Museo del Marchio Italiano: https://www.museodelmarchioitaliano.it/en/poste-italiane-2/
