# Brief giro 3 — proposte ESTROSE per l'app Poste Italiane

Cliente interno: design lead senior di Poste Italiane (COM · Digital Media). Destinatario finale delle proposte:
il **Direttore della Comunicazione**, tradizionalista, per cui l'identità Poste deve restare riconoscibile e classica.

## Che cosa è cambiato (feedback del design lead sul giro 2)

1. **«Mi aspettavo delle proposte molto estrose.»** Il giro 2 (vedi `giro2a_home_attuali.png`) ha sei stili che sono
   **lo stesso impianto ricolorato**: fascia gialla in alto, card bianche, liste, tab bar flottante. Sono state costruite
   con un unico builder, e si vede. Il giro 3 deve rompere il template: ogni stile ha una **propria composizione**, una
   propria gerarchia, una propria scala tipografica, un proprio linguaggio di forme e di movimento. Chi guarda le sei
   Home affiancate deve vedere sei idee, non sei temi.
2. **«Il cosiddetto giallo paglierino secondo me non funziona»** e poi **«al limite gradiente, ma fatto bene»**.
   Il «paglierino» sono i gialli slavati: tinte verso il bianco come #FFF47E / #FFF4B0 / #FFF9D6, giallo a opacità
   ridotta, velature, cerchi e chip giallo pallido, gradienti giallo→bianco. **Vietati.** Il giallo è **#EEDC00 pieno**;
   in alternativa, **al massimo un gradiente fatto bene**, che resta nella gamma satura dell'icona dell'app Poste
   (#FAE700 → #EEDC00 → #E4CF0C: tutte le tappe a saturazione alta e luminosità ≤ 55 %, opacità 100 %), usato come
   luce del campo e non come effetto. Dove serve un tono più leggero si usa il bianco, dove serve più scuro l'inchiostro.
3. **«Il mondo Poste "non a griglia" lo farei solo nella versione con zoom dell'interfaccia (prova accessibile).»**
   In tutte le versioni Il mondo Poste è **a griglia** (o a tessere): Conti, Carte, Libretti, Risparmio, Telefonia, Posta
   e pacchi. Diventa **elenco** solo in una quinta Home per stile, **«Home · Zoom accessibile»** (la versione Poste con
   testo ingrandito tipo Dimensione testo iOS al 200 %: corpo 16 → 32, titoli e importi scalati, righe a tutta larghezza,
   aree di tocco ≥ 56), che serve a dimostrare che lo stile regge l'accessibilità.
4. **«Nelle animazioni userei quelle più fluide degli ultimi iOS, e un po' di easing allo scroll.»** Transizioni con
   **molle continue** alla iOS (SwiftUI `.smooth`/`.snappy`: rimbalzo 0–0,15, niente ease lineari), non curve a gradini;
   entrate e uscite 0,45–0,6 s; elementi piccoli con un filo di rimbalzo (0,15–0,25). **Scroll con la decelerazione
   iOS**: spinta rapida e frenata lunga (curva tipo cubic-bezier 0.16, 1, 0.3, 1 su 1,2–1,8 s), rimbalzo elastico leggero
   quando si torna in cima; swipe dei caroselli con aggancio a molla. Il dito (pallino del gesto) fa un «flick» breve
   (0,3–0,4 s) e il contenuto continua da solo a decelerare.

## Regole che restano (non negoziabili)

- **Il giallo #EEDC00 è il fondo predominante e il blu sta SOPRA** (logo, numeri, CTA, icone, forme). **Mai giallo su
  blu** nelle versioni Poste, Premium e Junior: «diventa Ikea, non è più Poste». L'inversione è ammessa solo in alcune
  creatività (le promo esistenti, image 47 e image 50) e, se dichiarata, in una personalizzata.
- Blu d'azione **#0047BB** (CTA a pillola, link, icone, numeri grandi sul giallo: 5,68:1, ok per testo grande ≥ 24 px o
  bold ≥ 18,66 px). Inchiostro **#1A1C1E** per il testo corrente. **#03338F** SOLO nello stile Modern Minimal e solo sui
  titoli di sezione. Premium: navy **#002E5D** (o gradiente navy dell'hero Premium #013080→#24598F), testo bianco,
  **zero giallo sopra il navy** (la fascia gialla col logo sta sopra, affiancata e non sovrapposta).
- Font solo **Inter** (tutti i pesi, anche tagli display molto grandi, condensazione solo via letter-spacing negativo).
  Icone: un solo set per proposta (Material Symbols Rounded o Material Icons Round, dichiarato).
- **Contenuti: SOLO quelli esistenti** (`../v2/content.json`: Home A1, Premium, Junior, pre-login della libreria template,
  «Le tue attività» della home in produzione, movimenti reali della Bacheca, schermate significative). Si può cambiare
  la composizione, la gerarchia, l'ordine (Premium e Junior sì, Poste con giudizio), non le parole. Etichette nuove della
  Junior = «IPOTESI · » nel nome del livello. Saluto piccolo «Ciao, Antonella» 16/24, **senza puntino**, niente nome gigante.
- Quattro versioni per stile (più la quinta «Home · Zoom accessibile», vedi punto 3): **Poste** (la più vicina all'identità Poste, ma dentro lo stile e con coraggio),
  **Personalizzata** (la scelta dell'utente: qui l'estro è massimo; si dichiara quale scelta mostra), **Premium**
  (utente attento alle finanze: patrimonio e consulente in primo piano), **Junior** (Postepay Green in primo piano, i
  prodotti che non interessano a un ragazzo retrocessi o tolti).
- **Pre-login**: la schermata più ricca e personalizzabile, con sfondo animato o ricco (l'utente sceglie). Dentro, meno
  elementi — ma **meno elementi non vuol dire timidezza**: l'estro sta in scala, composizione, immagine e movimento.
- Accessibilità: testo ≥ 4,5:1 (grande ≥ 3:1), aree di tocco ≥ 44, pausa per ogni animazione d'ambiente > 5 s,
  «riduci movimento». Tab bar con le 5 voci di oggi (MyPoste, Operazioni, Pwallet, Mappe, Menu) — la FORMA può cambiare.
- Schermate 402 × 874 pt (iPhone 17 Pro). Saranno anche messe in scocca iPhone con demo animate in Figma Motion
  (scroll, swipe, transizioni, animazioni d'ambiente): **pensate il movimento fin dal concept**.

## Dove può stare l'estro, restando Poste

L'identità che il direttore riconosce è: **blu su giallo pieno**, il logo, il pittogramma PT (marchio storico dal 2022),
l'eredità postale (francobollo dentellato, timbro/annullo, busta, etichetta di spedizione, codice a barre, cartolina),
le persone vere delle «Storie italiane», il tono affidabile. Esempi di leve estrose che NON tradiscono il marchio:
- numeri enormi blu sul campo giallo (come il logo: blu su giallo), tipografia display a tutta larghezza;
- il campo giallo che occupa lo schermo intero e le card che «galleggiano» o si impilano come buste/francobolli;
- forme della tradizione postale ridisegnate (dentellatura, timbri circolari, bande di spedizione) come grammatica UI;
- 3D del file usato in scala eroica; oggetti che escono dalle card; composizioni asimmetriche;
- navigazione ripensata (tab bar a pillola unica, dock, ruota, pulsante centrale), gesture e carte impilabili;
- movimento come firma (timbro che «batte», busta che si apre, tessere che si ricompongono, numeri che scorrono).

## Asset disponibili nel file Figma (riusabili per hash d'immagine; i nuovi asset si segnano «DA PRODURRE»)

- Promo/creatività: `payWin` (card Postepay Pay&Win, fondo blu con carte 3D), `bannerScopri` («Hai ancora molto da
  scoprire», blu con forme gialle), `consegne` (persona con telefono, «Personalizza le consegne»), `patrimonio`
  (grafico 3D a monete trasparente), `patrimonioChiaro`, `payDream` (Postepay Pay&Dream, arcobaleno e carta gialla).
- 3D del file (fondo trasparente): `ufficio` (ufficio postale), `bustaBlu`, `bolletta` (busta con bolletta), `euro`,
  `calendario`.
- Foto: `donnaPacchi` (donna con pacchi), `famiglia`.
- Loghi (componenti vettoriali): Poste Italiane blu, poste premium blu, poste premium bianco, carta Postepay Green
  (SEGNAPOSTO).
- Tutto il resto si disegna in vettoriale (forme, testi, icone da font). Niente immagini generate.

## Materiale di riferimento locale

- `giro2a_home_attuali.png` — le Home del giro 2 (quello che NON basta).
- `../v2/content.json` — contenuti. `../v2/spec_common.json` — regole, ancore di brand e palette verificate.
- `../v2/style_<id>.json` — le schede del giro 2 (trend, esemplari del Benchmark): da superare, non da ricopiare.
- `../v2/research.json` — ricerca su marchio, campagne, app, Benchmark (con fonti).
- `../../bench/*.png` — ritagli delle app del Benchmark (Revolut, Duolingo, Gemini, Glovo, Uber, IO, Hype…).

## Il movimento è parte della proposta (design lead: «anche le animazioni sono importanti. Certo, senza esagerare»)

Ogni stile ha una **firma di movimento** propria, pensata insieme alla grafica e mostrata nelle demo in scocca iPhone
(Figma Motion): è uno dei criteri con cui il direttore giudicherà la proposta. Ma è **misurata**:
- **Uno** gesto firma per stile (es. il timbro che batte sull'esito, la busta che si apre nella transizione Accedi → Home,
  le tessere che si ricompongono, il numero che «rotola» nel contatore), non dieci effetti diversi.
- Il movimento **spiega**: gerarchia d'ingresso (prima il titolo, poi il dato, poi le azioni, sfalsati di 40–60 ms),
  continuità fra schermate (l'elemento toccato diventa la schermata successiva), conferma di un'azione.
- Durate: risposta 0,2–0,35 s; ingressi e transizioni 0,45–0,6 s con molle iOS (rimbalzo 0–0,15; 0,2–0,28 solo su
  elementi piccoli come badge e icone di esito); scroll 1,2–1,8 s con decelerazione iOS.
- Ambiente (solo pre-login): un solo livello lento (≥ 6 s per ciclo), ampiezze piccole, mai sotto al testo in modo da
  disturbarlo; pulsante di pausa e comportamento con «riduci movimento» (dissolvenze al posto dei movimenti) dichiarati.
- Vietati: parallasse multipli, rotazioni ampie, rimbalzi vistosi, loop dentro l'app, oggetti che si muovono mentre si
  legge un importo, animazioni che ritardano l'accesso ai dati (tutto leggibile entro 0,8 s).
- Nella specifica, per ogni schermata: che cosa si muove, quando (secondi), con quale molla o curva, e come sarà la demo
  (sequenza di gesti del pallino: tap, flick, swipe).

## Indicazioni del deck del team (design lead: «segui le indicazioni del ppt») — valgono per TUTTE le proposte

Dal deck «Interventi di aggiornamento stile grafico App Poste Italiane» (COM · Digital Media, settembre 2026):
- **Da preservare (punti di forza, p.9):** struttura solida e coerente, navigazione stabile e layout riconoscibile;
  struttura modulare (liste, card, icone); accesso rapido alle funzionalità; Menu e Impostazioni chiari; barra di
  navigazione coerente col brand; **azioni principali sempre visibili (Operazioni, Ricariche, Bonifici)**.
  → L'estro sta nella forma, non nello smontare l'architettura: le 5 voci della tab bar e l'ordine logico della Home
  restano riconoscibili.
- **Da migliorare (p.9):** ridurre il carico visivo; **usare i colori d'accento con più misura**; semplificare le card;
  **rendere più dinamiche le informazioni in pagina**; razionalizzare/limitare le icone; **migliorare i comportamenti
  (animazione allo scroll) e l'ingombro della testata**.
- **Focus d'intervento (p.10):** un solo stile di icone, più semplice; più spazio fra gli elementi; meno ripetizioni;
  liste più leggibili e leggere; revisione di header e barra di navigazione; **giallo Poste usato con misura, senza
  perdere la riconoscibilità del brand** (compatibile con la regola del campo giallo: il giallo è il campo del marchio
  — testata, pre-login, una superficie protagonista — non un colore sparso su chip, cerchi e bordi ovunque).
- **Cosa prendere dai trend (p.4–7):** Gmail — il colore distingue categorie, icone e stati; Uber — essenziale,
  leggibile, arricchito da 3D; IO — sobrio, gerarchie chiare, affidabilità istituzionale; Revolut — sfondi sfumati con
  colori vivaci e accenti luminosi; Prime Video — contenuti in primo piano, scorrimento laterale, tab bar a effetto
  vetro; Roblox — spazio alle immagini; Duolingo — personaggi e piccoli elementi visivi; Evolve — badge, traguardi e
  premi; Glovo — illustrazioni amichevoli che guidano la navigazione (categorie); Meta AI — elementi modulari che
  cambiano col contenuto; Gemini — chiaro e arioso, forme arrotondate, sfumature morbide che reagiscono alle
  interazioni; Merlin — scuro, denso, tecnico.
- **Personalizzazione (p.20–21):** l'utente sceglie il proprio tema/sfondo; la grafica si adatta di default al profilo
  (Junior più giocosa, Premium più elegante e pulita); nella Junior si tolgono i prodotti non in target e si valuta
  un'altra grafica «in ottica tema».
- **Domanda aperta del deck (p.22):** continuità o innovazione? Le proposte estrose sono il lato «innovazione»: devono
  però mostrare che i punti di forza sopra restano.

### Comportamento allo scroll: la testata si compatta (firma comune a tutti gli stili, declinata da ciascuno)
Ogni Home (e ogni schermata lunga) ha una **testata grande** (logo, saluto piccolo, azioni) che scorre via col contenuto,
e una **«testata compatta»** (alta 44 + status bar: logo ridotto o titolo della schermata, icone notifiche/cerca/aiuto)
che compare quando si scorre, con una molla iOS in 0,25–0,35 s — come i titoli grandi di iOS. Nel file ogni schermata
lunga contiene un frame NASCOSTO chiamato esattamente **«testata compatta»** (larghezza 402, in alto, `visible=false`):
l'helper delle demo lo stacca, lo fissa in cima e lo fa comparire allo scroll. Ogni stile disegna la propria testata
compatta (vetro, giallo pieno, bianco, navy per la Premium…), sempre coerente con le regole del giallo.

## Settimo stile: «Ponte ATL/BTL» (design lead: «mettiamo anche una versione ponte con la comunicazione ATL/BTL di Poste,
## che ha una tipografia e un feeling diverso da app e sito»)

Una versione che porta nell'app la voce della comunicazione pubblicitaria di Poste — spot, stampa, affissioni (ATL) e
materiali negli uffici postali, volantini, totem, vetrofanie (BTL): la loro tipografia, i loro formati (headline +
immagine + packshot + chiusura col logo), il loro modo di usare giallo e blu, le persone vere. **Unica eccezione alla
regola «solo Inter»**: qui si usa la tipografia della comunicazione (se non è disponibile in Figma, un sostituto
dichiarato nel nome del livello e nella scheda). Tutte le altre regole restano (giallo pieno, mai giallo su blu fuori
dalle creatività, contenuti invariati, saluto piccolo, accessibilità, movimento misurato, testata compatta allo scroll).
Materiale: research_atl-btl.md (ricerca dedicata).
Gli altri sei stili devono restare distinti da questo.
