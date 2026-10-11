# Gialli audaci: i marchi che vivono sul giallo e come lo portano nel digitale

Ricerca per il giro 3 delle proposte per l'app Poste Italiane. Scritta il 24/09/2026. Fonti consultate lo stesso giorno.

**Come si legge.** Ogni affermazione porta una di queste tre etichette:

- **FATTO**: verificato su una fonte leggibile, con ente o autore, anno e URL. Le citazioni sono testuali, nella lingua originale.
- **INTERPRETAZIONE**: la mia lettura, cioè che cosa ne ricavo per Poste. Può essere sbagliata e va discussa.
- **NON TROVATO**: l'ho cercato e non ho una fonte che regga. Non l'ho riempito a memoria.

I rapporti di contrasto sono **calcolati** da me con la formula WCAG 2.x (luminanza relativa). Sono fatti aritmetici, ma valgono solo se è giusto il codice esadecimale di partenza. Per ogni codice indico se viene da una fonte ufficiale o da una secondaria.

---

## 0. In breve

1. **FATTO**: nel 2025-26 **DHL ha tolto il gradiente dal suo giallo** e lo ha sostituito con un giallo pieno. Nel suo Brand Hub lo presenta come «the most visible update». È la mossa più vicina alla nota del design lead sul «giallo paglierino»: un grande marchio giallo ha giudicato la sfumatura più debole del colore pieno, e l'ha tolta.
2. **FATTO**: due marchi hanno reso **il giallo stesso un marchio registrato**: Swiss Post nel 2002, Snapchat per le app mobili. Per loro il campo giallo è il marchio, non uno sfondo.
3. **FATTO**: le poste gialle più rinnovate (Österreichische Post 2019, Correos 2019) hanno ricavato **tutta la grafica dalla forma storica**. In Austria è la «Fineline» presa dal corno, in Spagna il sistema «la etiqueta» preso dall'etichetta di spedizione.
4. **FATTO**: nel marzo 2025 **Mercado Pago**, app finanziaria latinoamericana, è passata **dal fondo blu al fondo giallo** e ha tenuto il medaglione del logo in blu. È un caso fintech con **blu sopra giallo nell'interfaccia**, che è la gerarchia di Poste.
5. **FATTO (calcolo)**: blu su giallo e giallo su blu hanno **lo stesso contrasto** (5,68:1 con i colori Poste). La regola «mai giallo su blu» quindi non riguarda la leggibilità. Riguarda **chi possiede la superficie**, ed è esattamente la differenza con IKEA (§2).
6. **FATTO (calcolo)**: i gialli pallidi sul bianco stanno fra **1,06 e 1,14:1**. `#FFF47E` sul giallo pieno sta a **1,24:1**. Il paglierino non si legge né come colore né come forma: a occhio è «quasi bianco». È una spiegazione misurabile del perché «non funziona».
7. **INTERPRETAZIONE**: il coraggio di questi marchi non viene da tante tinte. Viene da **un campo pieno, un solo inchiostro sopra, una forma storica fatta diventare sistema, e il movimento come firma**. Le proposte estrose per Poste possono prendere questa strada senza uscire dal brief (§5 e §6).

---

## 1. Perché il «giallo paglierino» non funziona: la misura

**FATTO (calcolo WCAG).** Il giallo Poste `#EEDC00` e i tre colori sopra vengono dal brief interno (`brief_v3.md`, `spec_common.json`). Non li ho verificati su una fonte pubblica di Poste.

| coppia | contrasto | che cosa vuol dire |
|---|---:|---|
| `#0047BB` blu Poste su `#EEDC00` | **5,68:1** | va bene per il testo |
| `#1A1C1E` inchiostro su `#EEDC00` | **12,10:1** | va bene per qualunque testo |
| `#002E5D` navy su `#EEDC00` | 9,60:1 | va bene per qualunque testo |
| `#EEDC00` giallo pieno su `#FFFFFF` | 1,41:1 | come forma si distingue appena; come testo non funziona |
| `#FFF47E` su bianco | **1,14:1** | quasi invisibile |
| `#FFF4B0` su bianco | **1,12:1** | quasi invisibile |
| `#FFF9D6` su bianco | **1,06:1** | di fatto bianco |
| `#FFF47E` su `#EEDC00` | **1,24:1** | il «tono su tono» non si vede |
| `#DAC900` su `#EEDC00` | **1,21:1** | idem, verso lo scuro |
| `#EEDC00` giallo su `#0047BB` blu | **5,68:1** | identico al blu su giallo |

**INTERPRETAZIONE.** Il paglierino fallisce in due modi insieme. Sul bianco è troppo vicino al bianco (≤1,14:1) e non disegna niente. Sul giallo pieno è troppo vicino al giallo (1,24:1) e non separa niente. Il risultato è un'interfaccia che sembra **sbiadita**, non «delicata». Il giallo pieno invece fa il suo lavoro solo quando è un **campo** con sopra un inchiostro scuro. Tutti i marchi di questa ricerca lo usano così.

**FATTO, da segnalare al design lead.** Secondo il brief, 5,68:1 è «ok per testo grande ≥ 24 px o bold ≥ 18,66 px». Le soglie WCAG 2.2 dicono un'altra cosa: **4,5:1 basta per il testo normale al livello AA**. La soglia «solo testo grande» vale per il livello AAA, che per il testo normale chiede 7:1 (W3C, WCAG 2.2, criteri 1.4.3 e 1.4.6, https://www.w3.org/TR/WCAG22/). Se la regola del brief è una prudenza voluta, va scritta come «target AAA». Se non lo è, il blu su giallo può reggere anche il testo corrente.

---

## 2. Poste contro IKEA: stessi due colori, figura e fondo invertiti

**FATTO.** IKEA Museum descrive così il logo: «IKEA written in blue capital letters on yellow oval against a blue background». E aggiunge: «From 1991, only blue stores with the yellow IKEA wordmark on the facade were built». Fonte: IKEA Museum (Inter IKEA), *History of the IKEA logotype*, https://ikeamuseum.com/en/explore/the-story-of-ikea/history-of-the-logotype/

**FATTO (calcolo).** Giallo su blu e blu su giallo danno lo stesso rapporto: 5,68:1 con i colori Poste. Il contrasto è simmetrico per definizione.

**INTERPRETAZIONE: perché Poste è l'inverso.**

- In IKEA **il blu possiede la superficie**: la facciata del negozio e il rettangolo esterno del logo. Il giallo è una **figura** dentro il blu (l'ovale, la scritta sulla facciata). Chi vede una grande massa blu con un segno giallo pensa a IKEA, e prima ancora alla bandiera svedese.
- In Poste **il giallo possiede la superficie** e il blu è la figura: le lettere del logo, i numeri, le CTA.
- Siccome il contrasto è identico, la regola «mai giallo su blu» non si può difendere con l'accessibilità. **Si difende con l'area**: conta quale colore occupa più schermo. Da qui un criterio operativo per le proposte: **in ogni schermata Poste il giallo pieno deve occupare più area del blu**. Un blocco blu pieno grande con dentro scritte gialle è IKEA anche se il logo è Poste.

**FATTO, cautela: togliere il giallo rende generici.** Nel febbraio 2018 Lufthansa ha cambiato la sua identità: «Dark blue becomes the leading brand color – yellow accentuates». Al giallo ha dato «a specific function to serve as a means of orientation and differentiation», per esempio «on every boarding pass and at every Lufthansa counter at the airport». Fonte: Lufthansa Group Newsroom, 07/02/2018, https://newsroom.lufthansagroup.com/en/heritage-meets-the-future-lufthansa-presents-a-new-brand-design/. La critica di design ha reagito male. Dezeen (05/02/2018) riporta il designer Clemens Weisshaar («a design belly flop of epic dimensions») e il giornalista Daniel Golling: la scelta toglieva «one of its most distinguishing features». https://www.dezeen.com/2018/02/05/lufthansa-airline-updates-yellow-100-year-old-logo-livery-redesign/

**INTERPRETAZIONE.** Per un Direttore della Comunicazione tradizionalista, Lufthansa è l'argomento più forte: il giallo ridotto ad «accento» viene letto come perdita d'identità. Mercado Pago (§3.8) è il caso opposto e più recente: un'app finanziaria che ha **tolto** il campo blu per dare la superficie al giallo.

---

## 3. I casi

Ordine: prima le poste gialle, poi fintech e app di consumo, poi editoria e media, poi i contro-esempi. In fondo i marchi che ho verificato e scartato perché non pertinenti.

### 3.1 DHL: il gradiente tolto, il giallo diventato pieno

**FATTI** (DHL Group, *DHL Brand Hub*, FAQ e guida *Colors*, identità «Our Next Level Branding», transizione «until the end of 2026»):

- Colori: **Postyellow `#FFCC00`** e **DHL Red `#D40511`** (https://www.brandhub.dhl/en/guide/basics/colors).
- Il cambiamento principale: «The most visible update is the replacement of the Postyellow gradient with a solid Postyellow background, which can be used flexibly to highlight content» (https://www.brandhub.dhl/en/faq).
- Nell'interfaccia delle app: «The most noticeable change in our user interface (UI) design is the replacement of the Postyellow gradient with a solid Postyellow background. Postyellow is now used selectively to highlight content. White and gray remain the primary UI background colors. DHL Red remains the main call-to-action color […]. All UI elements are also available in variants for use on yellow or gray backgrounds, typically rendered in black.»
- Il testo sul giallo: «For layouts with a standard Postyellow background, we generally use black text to ensure better accessibility». Il rosso sul giallo è ammesso solo grande: «When placed on a Postyellow background, ensure the text size is at least 19 px».
- Quanto giallo usare dipende dallo scopo: «A functional context might call for a more minimalist approach […]. An inspiring context, on the other hand, can come alive with a high proportion of Postyellow and DHL Red».
- Tipografia: «Across almost all typographic hierarchies, Delivery Bold is used in sentence case and black». Per pochi elementi grafici: «Delivery Condensed Black and Condensed Light […] limit it to just a few words».
- Forme e movimento: i «Dynamic elements […] include bold shapes and big typography» e «can also serve as backgrounds». Le micro-animazioni sono fatte di «abstract shapes or icons combined with text».
- Illustrazione: «flat, mainly outline-free drawings». Sul giallo: «Backgrounds in Postyellow are preferred»; per elementi gialli su fondo giallo: «Add light edges to clearly distinguish the illustration from the background». Nuovi angoli: «significantly larger corner radius».

**Calcolo**: nero su `#FFCC00` = 13,89:1. Rosso `#D40511` su `#FFCC00` = **3,63:1**, quindi va bene solo per il testo grande. È la ragione del minimo di 19 px.

**INTERPRETAZIONE per Poste.** DHL conferma la nota del design lead dal lato più autorevole possibile: **il giallo sfumato è stato giudicato peggiore del giallo pieno** e rimosso. Ci sono però due differenze da tenere presenti. Primo, nell'app DHL il giallo è un **evidenziatore** e i fondi principali restano bianco e grigio; il brief Poste chiede il contrario, cioè il giallo come campo predominante. Secondo, DHL scrive in nero sul giallo e tiene il rosso per le cose grandi. Il blu Poste è più forte del rosso DHL (5,68 contro 3,63), quindi può fare anche il lavoro del testo.

### 3.2 Deutsche Post: giallo e corno come sistema

**FATTI** (HORIZONT, 28/09/2021, sul refresh firmato da Strichpunkt, https://www.horizont.net/marketing/nachrichten/strichpunkt-das-ist-der-neue-markenauftritt-der-deutschen-post-194704):

- «Das ikonische Postgelb und das Posthorn spielen weiter eine ganz entscheidende und differenzierende Rolle.»
- La tipografia lega Deutsche Post al gruppo: «Die Headline-Schrift Delivery Bold [soll] den visuellen Bezug zu den Designs der DPDHL Group und DHL schaffen».
- Il layout: «Das dynamische Layout-Prinzip macht die wesentlichen markenprägenden Elemente dabei reduziert und flexibel auf alle Formate und Medien anwendbar».
- Novità: illustrazioni e pittogrammi, più un **colore d'accento menta** per infografiche e illustrazioni. C'è un Brand Hub con template e librerie UI.
- Il Brand Hub DHL dice che per Deutsche Post restano valide le linee guida esistenti fino al Q4 2026 (https://www.brandhub.dhl/en/faq).

**INTERPRETAZIONE.** Il colore d'accento **non è una tinta del giallo**: è un altro colore (menta), riservato ai dati. Per Poste la strada analoga è far portare grafici e infografiche al bianco e all'inchiostro, non a gialli più chiari.

### 3.3 Swiss Post / La Poste Suisse: il giallo è il marchio, e si muove

**FATTI:**

- Il colore è protetto come marchio: «In 2002 Swiss Post obtains trademark protection for the colour yellow as an identifier for its core business» (Swiss Post, *The Swiss Post brand*, https://site.post.ch/en/about-us/company/the-brand-swiss-post).
- Dal 2014 lo slogan è «Yellow in motion», scelto «to underline its intent to create real added value through innovative services» (stessa fonte).
- Il logo 2023-24: croce svizzera rossa e **una «P» nera** su giallo. Sostituisce le scritte nelle diverse lingue e riduce **15 varianti a una**. «Swiss Post yellow is still the dominant colour element of both the logo and the entire Swiss Post brand». Il passaggio dura cinque anni e parte dai canali digitali (International Post Corporation, 24/04/2023, https://www.ipc.be/news-portal/general-news/2023/04/24/07/35/swiss-post-to-modernize-its-logo-on-its-175th-anniversary).
- Il design system pubblico (GitHub `swisspost/design-system`) ha il token `$yellow // #FFCC00` e una «palette-brand» per le sezioni gialle. Con la PR #4523, chiusa il 27/01/2025, il team ha tolto il fondo giallo dall'intera pagina: «Got rid of the page wide yellow background as it can cause yellow flashing between page loads» (https://github.com/swisspost/design-system/pull/4523).

**Calcolo**: nero su `#FFCC00` = 13,89:1.

**INTERPRETAZIONE per Poste.** Due lezioni.

1. **Un solo segno scuro sul giallo** (la «P» nera) basta a rendere il marchio riconoscibile. Il logo ha perso le scritte ed è diventato più forte. Vale per le composizioni estrose: sul campo giallo pieno serve **meno**, non di più.
2. **Avvertenza tecnica concreta.** Se tutta l'app è gialla, ogni passaggio da una schermata all'altra rischia un **lampo** (bianco → giallo o giallo → bianco). Swiss Post ha tolto il giallo dall'intera pagina web proprio per questo. Nell'app Poste il giallo va messo come **strato di fondo persistente**: fondo della finestra `#EEDC00`, con le schermate che scorrono sopra. Il lampo è anche un problema di accessibilità, legato alla preferenza «riduci movimento».

### 3.4 Österreichische Post: tutta la grafica viene dal corno

**FATTI** (comunicato APA-OTS, 31/01/2019, https://www.ots.at/presseaussendung/OTS_20190131_OTS0122/post-praesentiert-neuen-look):

- Il giallo come eredità: «Das POSTGELB gab es bereits bei den Uniformen der Postillione aus dem 15. Jahrhundert und ist mittlerweile Teil der DNA Österreichs.»
- Il marchio: «das POSTHORN – als stärkste Bildmarke Österreichs mit einer ungestützten Wiedererkennung von 99 Prozent».
- La grammatica: «Wie alle optischen Elemente, wurde aus der Formensprache des Horns auch die FINELINE abgeleitet – ein grafisches Element, das Struktur und Orientierung schafft.»
- Il carattere su misura: «POST SANS».
- Design Tagebuch (04/02/2019) conferma che con il refresh la scritta è uscita dal logo e il corno è rimasto dominante (https://www.designtagebuch.de/oesterreichische-post-modifiziert-markenidentitaet/).

**INTERPRETAZIONE.** È il modello più utile per il Direttore: **la forma storica diventa la grammatica dell'interfaccia**, cioè una linea che dà struttura e orientamento. Per Poste la forma può essere il pittogramma PT, la dentellatura del francobollo o il cerchio dell'annullo. Esempio: un filo blu che nasce dal pittogramma e diventa separatore, barra di avanzamento e indicatore di scorrimento. Non c'è niente di nuovo da inventare nell'identità, e l'effetto è molto diverso dal giro 2.

### 3.5 Correos (Spagna): l'etichetta gialla come sistema

**FATTI:**

- Il redesign è di **Summa**, presentato il 04/06/2019. Crea «un nuevo sistema visual compuesto por elementos geométricos en amarillo y azul oscuro —extraídos de la propia forma de la corneta y la corona» e un carattere su misura, **Cartero**, in tre pesi (Gràffica, 04/06/2019, https://graffica.info/correos-presenta-su-nueva-identidad-corporativa-disenada-por-summa/).
- Pablo Amade, direttore creativo di Summa: «Teníamos que ser fieles al legado de Cruz Novillo» e «Se ha potenciado el color amarillo característico de Correos» (Gràffica, 04/06/2019, https://graffica.info/pablo-amade-summa-rebranding-de-correos/).
- Marca por hombro, 06/06/2019 (https://marcaporhombro.com/rebranding-correos/):
  - «se renuncia a la wordmark. Solo el símbolo y el color amarillo ya transmiten de sobra»;
  - il sistema si chiama **«la etiqueta»**: «servirá de estructura común a todos los elementos de comunicación»;
  - «La etiqueta amarilla será pieza clave en los anuncios y elementos de la marca»;
  - la «trama» è fatta di «recursos geométricos extraídos del símbolo»;
  - il simbolo è stato ritoccato per funzionare «pixel perfect» nei «tamaños reducidos de entornos digitales».
- **NON TROVATO** su fonte primaria: una regola scritta su quale colore stia sopra l'altro. Le fonti parlano di «elementos en amarillo y azul oscuro».

**INTERPRETAZIONE.** Correos è il parente più stretto di Poste: posta di Stato, eredità storica, **giallo e blu scuro**. E ha fatto esattamente ciò che il brief suggerisce: ha preso l'**etichetta di spedizione** e l'ha resa la struttura di tutta la comunicazione. Per l'app Poste l'etichetta può diventare la card delle spedizioni e dei movimenti: banda con codice a barre, campi con le intestazioni, il PT in testa come «corona».

### 3.6 La Poste (Francia): l'uccello blu dentro il giallo

**FATTI:**

- Creads descrive il logo così: «l'ovoïde jaune est à peine épuré, enserrant l'oiseau bleu». L'uccello nasce negli anni Sessanta dall'affichiste **Guy Georget**, ed è «spontanément associé à La Poste par 82% des Français» (Creads, *Histoire du logo La Poste*, https://www.creads.com/blog/actualite/logos/histoire-logo-la-poste/). Il blog non è datato e non cita la fonte del dato 82%.
- Il 09/11/2021 il gruppo diventa «La Poste Groupe». Il logo è di **Carré Noir** (Publicis), che scrive: «L'oiseau, bien ancré dans l'esprit du public, est modernisé par un design plus adapté aux plateformes digitales» (Graphiline, 09/11/2021, https://www.graphiline.com/article/38398/le-groupe-la-poste-devient-la-poste-groupe-et-change-de-logo).
- **NON TROVATO**: una guida pubblica di La Poste sull'uso del giallo nell'app o sui codici colore ufficiali.

**INTERPRETAZIONE.** La Poste ha la stessa gerarchia di Poste Italiane: **figura blu dentro un campo giallo**. Ha modernizzato il simbolo per il digitale senza cambiarlo. Per un Direttore tradizionalista è l'esempio giusto di coraggio sul disegno e rispetto sul colore.

### 3.7 Correios (Brasile): il contro-esempio, bianco prima e gradiente

**FATTI** (Correios, *Manual de Identidade Visual*, Brasília, maggio 2019, https://www.correios.com.br/acesso-a-informacao/institucional/arquivos/manual-da-marca-correios):

- «Priorize sempre a versão preferencial da marca e sua aplicação em fundo branco»: la priorità è la versione «Cor com gradiente».
- Sui colori istituzionali: «Não é permitido o uso das versões da marca em cores com gradiente e sem gradiente sobre fundos de cor institucional (amarelo e azul Correios)». Le versioni duo-color per quei fondi hanno «uso […] extremamente restrito».

**INTERPRETAZIONE.** Correios ha giallo e blu come Poste ma ha scelto **il bianco come campo e un logo sfumato**. È la strada che il brief esclude, ed è utile mostrarla: con gli stessi due colori si ottiene un marchio meno riconoscibile. Il giallo diventa un dettaglio del logo invece di un luogo.

### 3.8 Mercado Pago / Mercado Libre: un'app finanziaria che passa al giallo

**FATTI:**

- Il 18/03/2025 Mercado Pago passa dal fondo blu al **fondo giallo** di Mercado Libre. L'identità visiva è di **Porto Rocha**, il posizionamento di **GUT**. L'interfaccia dell'app diventa gialla (Expansión, 18/03/2025, https://expansion.mx/mercadotecnia/2025/03/18/mercado-pago-ahora-tiene-fondo-amarillo).
- Il medaglione del logo con le due mani strette resta **blu**, e resta il carattere Proxima Nova Bold. Tom Ulrich (marketing Mercado Pago México) dice che il cambio «Representa la evolución y la unión entre dos grandes marcas de un mismo ecosistema». Sugli utenti: «La diferencia es que verán la interfaz de color amarillo» (Fast Company México, ripreso da Yahoo Finanzas, 18/03/2025, https://es-us.finanzas.yahoo.com/noticias/ciclo-imagen-estrategia-mercado-pago-210405384.html).
- **NON VERIFICATO** su fonte primaria: lo scambio temporaneo di colori fra le due marche nell'aprile 2023. È riportato solo da sintesi di stampa secondarie.
- **NON TROVATO**: il codice esadecimale ufficiale del giallo Mercado Libre, e il case study di Porto Rocha, la cui pagina risponde 404.

**INTERPRETAZIONE.** È il precedente fintech più forte per il brief. Un'app di **pagamenti e conto** ha scelto di **abbandonare il campo blu** per il giallo e di tenere il blu **sopra**, nel logo. Risponde al timore implicito che «il giallo non è serio per i soldi». Per le versioni Poste e Premium è un argomento da mettere sul tavolo del Direttore.

### 3.9 CommBank (Commonwealth Bank of Australia): la banca che toglie il nero

**FATTI:**

- 12/10/2020: la banca rinnova il suo «iconic diamond» e lo rende «lighter, brighter and more dynamic», con M&C Saatchi e Re. La CMO Monique Macleod lo definisce «A symbol of optimism fit for the future» (CommBank Newsroom, https://www.commbank.com.au/articles/newsroom/2020/10/cba-unveils-new-brand-identity.html).
- B&T, 12/10/2020: la banca ha «ditched the black in favour of an all-yellow design» (https://www.bandt.com.au/commbank-ditches-the-black-in-first-logo-refresh-in-30-years/).
- Re, agenzia del progetto, nel case study del 2021: «Light as a material» come momento-firma. Il diamante è animato nei prodotti digitali (https://www.re.design/work/commbank).
- Fonte secondaria, il portfolio di una lead UI designer del progetto (anno non indicato): un concept dell'app voleva «bringing the visual language back to our core brand of yellow and black», con sfondi scelti dall'utente «to make the experience delightful and uplifting» (https://www.jessie-co.com/portfolio-commbank-app).
- **NON VERIFICATO**: il diamante in «due toni di giallo». Lo dicono sintesi di stampa, non le fonti primarie che ho letto.

**INTERPRETAZIONE.** Due spunti per Poste. Il primo è **«la luce come materiale»**: un'animazione d'ambiente fatta di luce bianca che scorre sul giallo pieno, non di aloni gialli pallidi. Il secondo sono gli **sfondi scelti dall'utente**, cioè la versione Personalizzata. Con una cautela: se il diamante CommBank è davvero in due gialli, è un «tono su tono» che il brief Poste esclude, e non va copiato.

### 3.10 Mailchimp (Intuit): giallo protagonista, illustrazione in bianco e nero

**FATTI:**

- Pagina ufficiale: «Cavendish Yellow is Mailchimp's hero color. We use Peppercorn for accents» (Mailchimp, *Brand Assets*, https://mailchimp.com/about/brand-assets/).
- Il redesign del 2018 è di **Collins** insieme al team interno (Brand New/UnderConsideration, 27/09/2018, https://www.underconsideration.com/brandnew/archives/new_logo_and_identity_for_mailchimp_by_collins_and_in_house.php).
- It's Nice That (Josh Baines, 27/09/2018): la direzione è «purposeful, playful surrealism»; carattere Cooper Light; «a new, chunky, slightly off-kilter wordmark» (https://www.itsnicethat.com/news/mailchimp-collins-brand-system-graphic-design-270918).
- Web Designer Depot (Ben Moss, 27/09/2018): «The black and white illustrations with a strategic touch of brand yellow are sourced from illustrators around the world», e «Yellow is tough to design with, but it's by far the most satisfying color when it's got right» (https://www.webdesignerdepot.com/2018/09/mailchimp-unveils-quirky-rebrand/).
- Il carattere **Means** (Commercial Type, 17/12/2020, di Greg Gazdowicz) parte da Cooper Oldstyle. È variabile, pensato «from display mobile applications to billboards», e ha debuttato su sito e app (https://commercialtype.com/news/means_for_mailchimp).
- Da fonti secondarie **non ufficiali**: Cavendish `#FFE01B` e Peppercorn `#241C15`. Con questi valori il contrasto è 12,72:1.
- **NON VERIFICATO** in questa ricerca: la data dell'acquisizione Intuit. **NON TROVATO**: una guida ufficiale sull'uso del giallo nel prodotto; la pagina `ux.mailchimp.com` ha risposto 503.

**INTERPRETAZIONE.** L'estro di Mailchimp non sta nelle tinte. Sta in **un giallo pieno enorme, un inchiostro quasi nero sopra, e illustrazioni monocromatiche con un solo tocco di giallo**. Per Poste l'equivalente è l'illustrazione a **tratto blu `#0047BB`** su card bianca, o direttamente sul campo giallo: estrosa, e comunque «blu su giallo».

### 3.11 Snapchat: il giallo come marchio per le app mobili

**FATTI** (Snap Inc., *Snapchat Brand Guidelines*, settembre 2025, PDF: https://assets.ctfassets.net/dwtpq5hdcqjg/6qV4VoAY1SjD6hxk61vzSz/78a428cbee68f4087c43f8626a7caa52/Snapchat_Web-Brand-Guidelines_September-2025.pdf):

- Il colore è un marchio registrato: «Yellow — The mark consists of the color yellow used in connection with mobile applications.»
- La palette ha solo quattro colori: **Snap Yellow `#FFFC00`**, nero, bianco, grigio `#d9d9d9`. «Our primary palette keeps things simple, leveraging Snap Yellow for instant brand recognition.»
- Sui fondi chiari: «our wordmark is Black, and the Ghost is filled with White».
- I titoli si compongono in «Program Narrow · Medium · All-caps · Leading 85% · Tracking -1%»; il testo corrente in Ghost Sans.
- Il fantasma si usa «within the Snapchat app».
- Fra i divieti: «Copy the Snapchat look and feel, including imitation of the Snapchat user interface».
- **NON TROVATO**: una regola ufficiale su come il giallo entra nell'interfaccia dell'app, oltre all'uso del fantasma. Le notizie sul redesign «Simple Snapchat» (Snap Newsroom, settembre 2024) parlano di navigazione, non di colore.

**Calcolo**: nero su `#FFFC00` = 19,18:1; bianco su `#FFFC00` = 1,10:1. Il fantasma bianco si legge solo grazie al **contorno nero**.

**INTERPRETAZIONE.** Snapchat mostra quanto poco serve: **quattro colori, un giallo**. Mostra anche una tipografia display **stretta**, con interlinea 85% e spaziatura negativa. Poste può ottenere lo stesso effetto con **Inter a spaziatura negativa e interlinea stretta**, in sentence case come chiede lo spec. Il divieto di imitare la UI Snapchat va rispettato alla lettera: l'ispirazione vale per la tipografia e la palette, non per il layout a fotocamera.

### 3.12 Bumble: giallo e nero in tutta l'app

**FATTI:**

- Creative Boom (Tom May, 30/04/2024): refresh fatto dallo studio interno, con logo nuovo, «bolder fonts», colori e illustrazioni rinnovati nell'app. «The distinctive and self-explanatory black-and-yellow colour scheme follows through all these multifarious assets» (https://www.creativeboom.com/news/female-first-dating-app-bumble-unveils-bold-new-look-and-useful-new-feature/).
- Da fonti secondarie **non ufficiali**: giallo `#FFC629`. Nero sopra = 13,36:1.
- **NON TROVATO**: linee guida ufficiali Bumble su colore e movimento.

**INTERPRETAZIONE.** Pertinenza media. Conferma che **giallo pieno e un solo inchiostro scuro** reggono un'app di consumo intera. Il tono però è da app di incontri, lontano dal registro istituzionale.

### 3.13 National Geographic: il giallo come cornice che si muove

**FATTI:**

- Bizcommunity, 31/10/2016: il rebrand globale «Further» è di **Gretel NY**. «embodies the ethos and spirit that has defined the brand for over 128 years». Comprende «a new distinctive on-air look, brand IDs, brand animations» (https://www.bizcommunity.com/Article/196/82/153045.html).
- Gretel, case study sul linguaggio del movimento: «Mapping […] gave us an inherent motion language, in which images can reveal themselves by softly tiling into place», e «We only move forward along the X-axis and we never stop, we only slow down» (https://gretelny.com/national-geographic).
- **NON TROVATO**: una guida ufficiale su come la cornice gialla entra nell'app.

**INTERPRETAZIONE.** Qui il giallo non è il campo: è una **cornice**, un portale sulle fotografie. Per Poste serve nelle **Storie italiane** e nel **pre-login**: una grande forma gialla piena che inquadra una persona vera. Le immagini entrano a tessere e il movimento va **sempre in avanti, senza fermarsi, solo rallentando**, con la pausa richiesta dall'accessibilità.

### 3.14 Verificati e scartati come non pertinenti

- **bpost** (Belgio): il marchio è **rosso**. Nel dicembre 2025 bpostgroup ha annunciato il nome societario **«bnode»** (CEP Research, 09/12/2025, https://www.cep-research.com/2025/12/09/bpostgroup-rebrands-as-bnode-in-strategic-shift/). Non è un marchio giallo.
- **Posti** (Finlandia): il marchio è **arancione**; identità di N2 Nolla, 2014 (Brand New, 17/12/2014, https://www.underconsideration.com/brandnew/archives/new_logo_and_identity_for_posti_by_n2_nolla.php). Non è giallo.
- **Ferrari, Giallo Modena**: il giallo sta dietro il cavallino ed è «the colour of the city of Modena», secondo la frase attribuita a Enzo Ferrari (Wikipedia, *Prancing Horse*, https://en.wikipedia.org/wiki/Prancing_Horse, fonte secondaria). Il colore del marchio però è il rosso, e il giallo resta dentro lo scudo. Serve come nota culturale italiana, non come caso di «giallo come campo nel digitale».
- **Hertz**: giallo e nero storici. L'articolo Brand New del 2009 sul logo di Landor è a pagamento, quindi non l'ho letto. **NON TROVATO**: materiale sul giallo nel digitale. Resta marginale.
- **Glovo**: nel 2015 ha introdotto «Green Glovo» (Pantone 7473 C) e «Tiger Yellow» (Pantone 1225 C) (Marketing Directo, 05/11/2015, https://www.marketingdirecto.com/anunciantes-general/la-app-mensajeria-recaderia-expres-glovo-estrena-nueva-identidad-corporativa). **NON TROVATO**: una fonte sull'identità attuale. È già nel Benchmark locale.

---

## 4. Che cosa mettono SOPRA il giallo

| marchio | giallo (fonte del codice) | sopra il giallo | contrasto | testo sul giallo | note |
|---|---|---|---:|---|---|
| **Poste** (brief) | `#EEDC00` (interno) | blu `#0047BB`, inchiostro `#1A1C1E` | 5,68 / 12,10 | inchiostro; blu per titoli, numeri, CTA | mai giallo su blu |
| DHL | `#FFCC00` (ufficiale) | nero; rosso solo ≥19 px | 13,89 / 3,63 | nero, Delivery Bold, sentence case | il gradiente è stato tolto |
| Deutsche Post | Postgelb (NON TROVATO il codice) | nero, corno | — | Delivery Bold | menta solo per i dati |
| Swiss Post | `#FFCC00` (design system) | nero («P»), croce rossa | 13,89 | nero | giallo registrato come marchio dal 2002 |
| Österreichische Post | Postgelb (NON TROVATO) | corno, Fineline | — | Post Sans | tutto deriva dal corno |
| Correos | NON TROVATO | blu scuro, simbolo | — | Cartero | «la etiqueta» |
| La Poste | NON TROVATO | uccello blu | — | NON TROVATO | ovale giallo intorno all'uccello blu |
| Mercado Pago | NON TROVATO | medaglione blu | — | Proxima Nova Bold | l'app diventa gialla (2025) |
| Mailchimp | `#FFE01B` (secondaria) | Peppercorn quasi nero | 12,72 | Means / Graphik | illustrazione in bianco e nero |
| Snapchat | `#FFFC00` (ufficiale) | nero, fantasma bianco con contorno nero | 19,18 | Program Narrow, maiuscolo | quattro colori in tutto |
| Bumble | `#FFC629` (secondaria) | nero | 13,36 | NON TROVATO | — |

**INTERPRETAZIONE.** In **ogni** marchio che usa il giallo come campo, sopra c'è **un inchiostro scuro solo**: nero, blu scuro o blu. Nessuno mette tinte di giallo sopra il giallo. L'unico caso di giallo più chiaro è il diamante CommBank, ed è un'informazione non verificata. Poste ha un vantaggio: il suo inchiostro di marca, il blu, **è anche leggibile**. DHL non può dirlo del suo rosso.

---

## 5. Schemi ricorrenti: le leve dei gialli audaci

Tutte **INTERPRETAZIONI**, ciascuna legata ai fatti da cui nasce.

1. **Giallo pieno o niente.** DHL ha tolto il gradiente (§3.1); Swiss Post e Snapchat trattano il giallo come marchio (§3.3, §3.11). Nessuno usa il giallo chiaro come «versione gentile». Dove serve leggerezza si usa il bianco, ed è già la regola del brief.
2. **Un solo inchiostro sopra.** La «P» nera, il fantasma nero e bianco, il blu scuro di Correos, il medaglione blu di Mercado Pago. Per Poste: **blu `#0047BB` per i gesti grandi** (numeri, titoli display, CTA, forme) e **inchiostro `#1A1C1E` per il testo corrente**. Nient'altro sul giallo.
3. **La forma storica diventa grammatica.** La Fineline dal corno, la trama e l'etichetta dal simbolo e dalla spedizione (§3.4, §3.5). Per Poste: il pittogramma PT, la dentellatura, l'annullo circolare, l'etichetta con codice a barre, la busta. Sono componenti di interfaccia, non decorazione.
4. **Meno segni, più grandi.** Swiss Post da 15 loghi a uno; Correos senza la scritta; Snapchat con quattro colori. Il campo giallo pieno regge **pochi segni molto grandi**: un numero, un'etichetta, una persona.
5. **Tipografia stretta e grossa.** Snapchat compone i titoli con interlinea 85% e spaziatura −1%; DHL usa il Condensed Black «per poche parole». Per Poste, che usa solo Inter: tagli pesanti (700) ad alto corpo, spaziatura da −2% a −4%, interlinea da 0,9 a 1,0, sentence case, **per poche parole** per schermata.
6. **Il giallo come cornice per le persone.** La cornice di National Geographic; i fondi gialli preferiti per le illustrazioni DHL. Per le Storie italiane: foto vere dentro una grande forma gialla piena, non velate.
7. **Il movimento come firma, con regole.** «Yellow in motion» di Swiss Post; le micro-animazioni DHL; il «only move forward along the X-axis» di National Geographic; la «light as a material» di CommBank. Per Poste: timbro che batte, etichetta che si stampa, numeri che scorrono, tessere che entrano da destra. Ogni ciclo d'ambiente sopra i 5 secondi ha pausa e opzione «riduci movimento».
8. **Il giallo è uno strato, non uno sfondo per schermata.** È la lezione del lampo di Swiss Post (§3.3): il campo giallo deve restare fermo mentre le schermate scorrono sopra.

---

## 6. Spunti estrosi per le proposte, nelle regole del brief

Tutte **INTERPRETAZIONI**, da discutere col design lead. Ogni spunto indica il caso che lo legittima e la versione in cui rende di più. Nessuno usa gialli pallidi, giallo su blu o tinte nuove.

| # | spunto | da dove viene | dove rende | movimento |
|---|---|---|---|---|
| 1 | **«Campo e cifra»**: schermo tutto `#EEDC00`, il saldo come unica cifra blu gigante in Inter 700 con spaziatura negativa, a tutta larghezza; le liste solo in card bianche sotto la piega | DHL (giallo pieno), Snapchat (tipografia stretta), Swiss Post (un segno solo) | Poste | la cifra che scorre al primo accesso; nessun ambiente continuo |
| 2 | **«L'etichetta»**: ogni spedizione e ogni movimento è un'etichetta bianca con banda a codice a barre e il PT in testa, impilate come su un pacco | Correos «la etiqueta» | Poste, Junior | l'etichetta che «si stampa» dall'alto; swipe per sfogliare le etichette |
| 3 | **«Il filo»**: un filo blu nasce dal pittogramma PT e attraversa la Home come separatore, avanzamento e indicatore di scorrimento | Österreichische Post, Fineline | Poste, Premium (sulla fascia gialla) | il filo che si disegna mentre si scorre |
| 4 | **«Il portale»**: nel pre-login una grande forma gialla piena inquadra una persona delle Storie italiane; le immagini entrano a tessere | National Geographic | Pre-login, Personalizzata | solo in avanti sull'asse X, rallentando senza mai fermarsi, con pausa |
| 5 | **«Annullo»**: le conferme (pagamento eseguito, spedizione presa in carico) come timbro circolare blu che batte sul campo giallo | forma storica (brief), micro-animazioni DHL | tutte le versioni | il colpo del timbro con un piccolo rimbalzo; statico con «riduci movimento» |
| 6 | **«Tratto blu»**: illustrazioni a linea blu su bianco o sul giallo, con un solo oggetto 3D del file in scala eroica | Mailchimp (monocromo più un tocco di colore), fondi gialli per le illustrazioni DHL | Junior, Personalizzata | oggetti che «escono» dalla card |
| 7 | **«Luce»**: nella Personalizzata l'animazione d'ambiente è fatta di forme **bianche** piene che scorrono sul giallo pieno. Niente aloni e niente gradienti | CommBank «light as a material» | Personalizzata, Pre-login | ciclo lento con pausa |
| 8 | **«Un'app, un giallo»**: nella Premium la fascia gialla col logo resta sopra, affiancata al navy, come il medaglione blu di Mercado Pago tenuto intatto su un'interfaccia nuova | Mercado Pago (blu sopra il giallo nell'app finanziaria) | Premium | il navy che sale sotto la fascia gialla, senza sovrapporla |

**Avvertenze pratiche** (INTERPRETAZIONI legate ai fatti):

- **Fondo della finestra `#EEDC00`** in tutte le proposte Poste e Junior, per evitare il lampo fra schermate (§3.3).
- **Area**: in ogni schermata il giallo pieno occupa più superficie del blu pieno (§2). Un pannello blu grande con dentro una scritta gialla è IKEA.
- **Illustrazioni gialle sul fondo giallo**: DHL chiede «light edges». Per Poste il bordo va fatto **bianco o blu, mai in giallo più chiaro**.
- **Testo sul giallo**: il blu `#0047BB` è AA anche per il testo normale (§1). Se il brief vuole AAA per il testo piccolo, il testo corrente sul giallo va in inchiostro `#1A1C1E`.

---

## 7. Limiti di questa ricerca

- **NON TROVATO**: guide ufficiali sull'uso del giallo **dentro le app** per Snapchat, La Poste, Correos, Österreichische Post, National Geographic e Bumble. Per le app ho fonti ufficiali solo per DHL (UI design), Swiss Post (design system), Mercado Pago (interfaccia gialla, da stampa) e Mailchimp (carattere su sito e app).
- **Non ho screenshot verificati delle app**. Le osservazioni visive che non hanno una fonte le ho tolte invece di scriverle.
- Alcuni codici esadecimali sono di **fonti secondarie** (Mailchimp, Bumble) e sono segnati così. I relativi contrasti valgono solo se quei codici sono giusti.
- Articoli di Deadline, Design Week, Creative Review, Fast Company (sito USA), Brand New su Hertz e della pagina Porto Rocha su Mercado Pago: non accessibili (paywall, 403 o 404). Dove possibile ho usato fonti alternative, citate.
- Il `#EEDC00` di Poste viene dal brief interno: non l'ho verificato su una fonte pubblica.

---

## 8. Fonti

| ente o autore | titolo | anno | URL |
|---|---|---|---|
| W3C | Web Content Accessibility Guidelines 2.2 (1.4.3, 1.4.6) | 2023 | https://www.w3.org/TR/WCAG22/ |
| Inter IKEA / IKEA Museum | History of the IKEA logotype | — | https://ikeamuseum.com/en/explore/the-story-of-ikea/history-of-the-logotype/ |
| Lufthansa Group | Heritage meets the future. Lufthansa presents a new brand design | 2018 | https://newsroom.lufthansagroup.com/en/heritage-meets-the-future-lufthansa-presents-a-new-brand-design/ |
| Dezeen | Lufthansa updates world's oldest airline logo… | 2018 | https://www.dezeen.com/2018/02/05/lufthansa-airline-updates-yellow-100-year-old-logo-livery-redesign/ |
| DHL Group | DHL Brand Hub, FAQ (Our Next Level Branding) | 2025-26 | https://www.brandhub.dhl/en/faq |
| DHL Group | DHL Brand Hub, Colors | 2025-26 | https://www.brandhub.dhl/en/guide/basics/colors |
| HORIZONT | Strichpunkt: Das ist der neue Markenauftritt der Deutschen Post | 2021 | https://www.horizont.net/marketing/nachrichten/strichpunkt-das-ist-der-neue-markenauftritt-der-deutschen-post-194704 |
| Swiss Post | The Swiss Post brand | — | https://site.post.ch/en/about-us/company/the-brand-swiss-post |
| International Post Corporation | Swiss Post to modernize its logo on its 175th anniversary | 2023 | https://www.ipc.be/news-portal/general-news/2023/04/24/07/35/swiss-post-to-modernize-its-logo-on-its-175th-anniversary |
| Swiss Post (GitHub) | design-system, PR #4523 «fix: remove yellow background on html» | 2025 | https://github.com/swisspost/design-system/pull/4523 |
| APA-OTS / Österreichische Post | Post präsentiert neuen Look | 2019 | https://www.ots.at/presseaussendung/OTS_20190131_OTS0122/post-praesentiert-neuen-look |
| Design Tagebuch | Österreichische Post modifiziert Markenidentität | 2019 | https://www.designtagebuch.de/oesterreichische-post-modifiziert-markenidentitaet/ |
| Gràffica | Correos presenta su nueva identidad corporativa diseñada por Summa | 2019 | https://graffica.info/correos-presenta-su-nueva-identidad-corporativa-disenada-por-summa/ |
| Gràffica | «Teníamos que ser fieles al legado de Cruz Novillo», Pablo Amade | 2019 | https://graffica.info/pablo-amade-summa-rebranding-de-correos/ |
| Marca por hombro | Correos presenta su nueva marca… | 2019 | https://marcaporhombro.com/rebranding-correos/ |
| Creads | Histoire du logo La Poste | — | https://www.creads.com/blog/actualite/logos/histoire-logo-la-poste/ |
| Graphiline | Le groupe La Poste devient La Poste Groupe et change de logo | 2021 | https://www.graphiline.com/article/38398/le-groupe-la-poste-devient-la-poste-groupe-et-change-de-logo |
| Correios | Manual de Identidade Visual | 2019 | https://www.correios.com.br/acesso-a-informacao/institucional/arquivos/manual-da-marca-correios |
| Expansión | Mercado Pago cambia de azul a amarillo… | 2025 | https://expansion.mx/mercadotecnia/2025/03/18/mercado-pago-ahora-tiene-fondo-amarillo |
| Fast Company México / Yahoo Finanzas | Nuevo ciclo, nueva imagen: la estrategia de Mercado Pago… | 2025 | https://es-us.finanzas.yahoo.com/noticias/ciclo-imagen-estrategia-mercado-pago-210405384.html |
| Commonwealth Bank | CBA unveils new brand identity | 2020 | https://www.commbank.com.au/articles/newsroom/2020/10/cba-unveils-new-brand-identity.html |
| B&T | CommBank ditches the black in first logo refresh in 30 years | 2020 | https://www.bandt.com.au/commbank-ditches-the-black-in-first-logo-refresh-in-30-years/ |
| Re (re.design) | CommBank: Signalling real and meaningful change | 2021 | https://www.re.design/work/commbank |
| Jessie (portfolio, fonte secondaria) | CommBank App Redesign | — | https://www.jessie-co.com/portfolio-commbank-app |
| Mailchimp | Brand Assets | — | https://mailchimp.com/about/brand-assets/ |
| UnderConsideration / Brand New | New Logo and Identity for Mailchimp by COLLINS and In-house | 2018 | https://www.underconsideration.com/brandnew/archives/new_logo_and_identity_for_mailchimp_by_collins_and_in_house.php |
| It's Nice That (Josh Baines) | Mailchimp gets a purposeful, playful, surreal redesign | 2018 | https://www.itsnicethat.com/news/mailchimp-collins-brand-system-graphic-design-270918 |
| Web Designer Depot (Ben Moss) | Mailchimp Unveils Quirky Rebrand | 2018 | https://www.webdesignerdepot.com/2018/09/mailchimp-unveils-quirky-rebrand/ |
| Commercial Type | Means, a friendly new serif typeface for Mailchimp | 2020 | https://commercialtype.com/news/means_for_mailchimp |
| Snap Inc. | Snapchat Brand Guidelines (September 2025) | 2025 | https://assets.ctfassets.net/dwtpq5hdcqjg/6qV4VoAY1SjD6hxk61vzSz/78a428cbee68f4087c43f8626a7caa52/Snapchat_Web-Brand-Guidelines_September-2025.pdf |
| Creative Boom (Tom May) | Female-first dating app Bumble unveils bold new look… | 2024 | https://www.creativeboom.com/news/female-first-dating-app-bumble-unveils-bold-new-look-and-useful-new-feature/ |
| Bizcommunity | National Geographic goes 'Further' with global rebrand | 2016 | https://www.bizcommunity.com/Article/196/82/153045.html |
| Gretel | National Geographic (case study) | — | https://gretelny.com/national-geographic |
| CEP Research | bpostgroup rebrands as 'bnode' in strategic shift | 2025 | https://www.cep-research.com/2025/12/09/bpostgroup-rebrands-as-bnode-in-strategic-shift/ |
| UnderConsideration / Brand New | New Logo and Identity for Posti by N2 Nolla | 2014 | https://www.underconsideration.com/brandnew/archives/new_logo_and_identity_for_posti_by_n2_nolla.php |
| Wikipedia (secondaria) | Prancing Horse | — | https://en.wikipedia.org/wiki/Prancing_Horse |
| Marketing Directo | Glovo estrena nueva identidad corporativa | 2015 | https://www.marketingdirecto.com/anunciantes-general/la-app-mensajeria-recaderia-expres-glovo-estrena-nueva-identidad-corporativa |
