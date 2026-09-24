# Display — descrizioni tecniche archiviate (19/09)

> ⚠ **Due abbreviazioni dichiarate**, per non ripetere lo stesso paragrafo decine di volte.
> 1. `NOME (02/09)` sta per: «Il segmento «.atom/» è stato tolto dal percorso: a escludere dalla
>    libreria pubblicata basta il PUNTO in testa al nome, e Figma raggruppa da sé tutti i nomi che
>    cominciano col punto. Senza quel segmento l'atomo sta sotto la propria famiglia, che è la
>    stessa regola dei building block.»
> 2. `BUILDING BLOCK · va in uno SLOT` sta per la riga di intestazione: «BUILDING BLOCK · va in uno
>    SLOT, non composto in pagina. Il tier non è nel nome: lo portano questa riga e la pill del
>    cartiglio, che devono concordare.»
> Tutto il resto è verbatim.

## accordion — `10712:139`

Accordion (.panel-group-accordion, core.css:10664-10714): bordo sotto #c6c6c9, toggle #1a1c1e con +/− generati dal CSS (#0047bb), corpo 8/0/16/0. Il kit NON ha hover, focus dedicato, disabled né responsive; presentation=pills = famiglia .panel-group-pills. L'asse disabled dei building block è oltre il kit: giudizio in mediazione.

@ancora sel=".panel-group" pagina="/pages/posteit-area/cerca/cerca-spedizioni.shtml"
(verificato il 06/08 con tools/gate/ancore.mjs: 2 resi, 1 firma, tag div.)

NOME (02/09). Nell albero di questo file «default» e RISERVATO all ancora: lo porta solo chi nel kit ha davvero una classe che finisce in -default. Il caso base di un ramo si chiama «base». Prima questo set si chiamava «accordion/default».

## accordion_posteid-credentials — `15564:5371`

Header chiuso PosteID: breakpoint=xs-sm|md-lg. Logo SPID visibile da md; tag informativo e indicatore plus composti da asset vivi. Misure allineate a posteid.shtml.

@ancora sel=".panel-heading.panel-heading-posteid" pagina="/pages/posteit-area/iniziative/posteid/posteid.shtml" righe="269-290"
[kit] Il toggle e' `.accordion-toggle.collapsed` dentro `h2.panel-title`; il logo e' `.spid-logo » img` (`logo-spid.png`, 72x35, `padding: 1rem`) e l'etichetta di stato `.credenziali-attive.small`. Le due classi proprie stanno nel CSS di pagina, non in core: `pages/posteit-area/iniziative/posteid/css/posteid.css:1-10` (`.spid-logo`) e `:60-65` (`.credenziali-attive`); `.panel-title` a `:66`.
[06/09] Il posto dell'etichetta di stato lo fa il PADDING, non un morsetto. Sotto 992 `.panel-pills-posteid .panel-heading.panel-heading-posteid` porta `padding-top: 1rem !important; padding-bottom: 3rem !important` (posteid.css:85-88) e `.credenziali-attive` e' `position: absolute; top: 2.40rem; left: 0.55rem` (:90-94); da md il padding torna 24/24 e l'etichetta va a `top: .5rem; right: 4rem` (:60-64). Misurato dal DOM: heading 388x100 a 414 (16+36+48) e 1138x84 a 1334 (24+36+24). Prima del 06/09 il modello teneva l'etichetta IN FLUSSO con padding 16/16, e i 7px che mancavano li metteva un `minHeight: 100` senza ancora: stesso totale, distribuzione sbagliata. Il morsetto e' stato tolto e NON va ri-aggiunto.
[08/09] Asse ridotto a due composizioni: xs/sm e md/lg sono identici anche nelle dimensioni interne; tutti i titoli locali e le quattro istanze sono stati preservati.

STATO CREDENZIALI, ancoraggio (12/09). Il kit da .credenziali-attive position absolute con top 38.4px, ma il blocco contenitore e il .col-sm-12 DENTRO il .panel-heading, che sta 16 piu in basso: il numero giusto dal pannello e 54,4 e non 38,4. Verificato sull inchiostro a 414 e a 768.

## accordion-item — `10711:86`

BUILDING BLOCK · va in uno SLOT.

Voce di accordion. ⚠ L'asse disabled non esiste nel kit (nessuna regola: verificato) — tenuto in attesa di mediazione. [kit] presentation=standard → .panel-group-accordion .accordion-toggle (core.css:10664-10708); presentation=pills → .panel-group-pills .accordion-toggle (core.css:9682-9765). Markup: vol-01.shtml (pills), cerca-spedizioni.shtml (standard).

⚠ il bordo SUPERIORE del `.panel` e' TRASPARENTE. `.panel-group-accordion .panel` (core.css:10670) dichiara solo `border-bottom: 1px #c6c6c9`; il bordo di sopra viene dal `.panel { border: 1px solid transparent }` di Bootstrap — `getComputedStyle` lo riporta come `1px` e sembra un filetto, ma non dipinge. Occupa pero' lo SPAZIO: in Figma va messo come 1px di `paddingTop`, non come stroke, altrimenti fra due voci adiacenti si vedono due filetti dove il kit ne rende uno. Il `.panel + .panel` aggiunge poi `padding: 1,008 sopra / 2 sotto` (core.css:10664).

I 1px di `paddingLeft`/`paddingRight` sono il `border: 1px solid transparent` che Bootstrap mette su ogni `.panel`: il kit colora solo il bordo inferiore e lascia gli altri tre trasparenti, ma tutti e quattro occupano scatola. Misurato su `scheda-default lg`: `.panel` 896 di fuori, `.panel-body` 894 a x+1. Il sopra era gia' modellato come `paddingTop`; i lati mancavano, e il contenuto usciva 2px piu' largo.

🔓 PUBBLICO dal 28/08. Misurato sulle 50 schermate: da 2 a 7 voci, su 8 slot.

[pills, misurato il 18/09] Le tre varianti presentation=pills portano la geometria dello STANDARD (toggle 16/20, padding 2/1/2/1) mentre l'ancora che dichiarano è .panel-group-pills (core.css:9682-9765), dove il kit dà titolo 24/36 e .panel-heading con padding 24/32 (24/16 a xs). Consumatori sulle 204 bande: ZERO — l'unica istanza per variante sta nella vetrina Accordions di questa page. Il kit rende i pills su DUE pagine sole e le modella entrambe qualcun altro: vol-01 con panel + accordion-header-pills, posteid con accordion_posteid-credentials. Quindi presentation=pills è un SECONDO CARRIER di una resa già portata altrove, e resta come documentazione: nessun censimento deve ricostruirne la geometria né fonderlo con accordion-header-pills. RESIDUI 14-sexies.

## .accordion-indicator — `10711:50`

Indicatore interno del toggle accordion, derivato dai pseudo-elementi +/− di .accordion-toggle. Le varianti rappresentano solo stato e disabilitazione reali; dimensione, colore e spessore sono bindati ai token.

@ancora sel=".panel-group-accordion .panel-heading .accordion-toggle::after" css="core.css:10691-10706"
[kit] Il glifo e' TESTO, non un'icona: `content: "-"` da aperto (`font-size: 2.5rem` = 40, `line-height: .75rem` = 12, `font-weight: 300`) e `content: "+"` da chiuso (`.collapsed`, `font-size: 1.875rem` = 30). Colore `#0047bb`, `position: absolute; top: .375rem` (6) `right: 0`, `float: right`. Lo spazio a destra lo fa il `padding-right: 1.5rem` (24) del toggle, non l'indicatore.
Gemello dentro le pillole: `.panel-group-pills .panel-heading .accordion-toggle::after` (core.css:9728 aperto, :9741 chiuso), stessi due glifi.

NOME (02/09).

## accordion-rich-body — `15595:5262`

BUILDING BLOCK · va in uno SLOT.

Corpo editoriale ricco per il primo pannello di pills-light-accordion-more.html: paragrafo, lista check, paragrafo. Riusa list/item e body/medium.

@ancora sel=".panel-group-accordion .panel-body" css="core.css:10709-10711" pagina="/pages/posteit/scheda-default.shtml"
[kit] Il contenitore del corpo ha `padding: 8px 0 16px 0`; il margine di coda del suo box aggiunge 8, quindi lo slot `Content` della voce vale 8/0/24/0 con gap 8. Il contenuto ricco viene da `includes-da/object/pills-light-accordion-more.html`, incluso da SEI pagine: assistenza-chiamaci, serv-online-pagamenti, serv-online-spedizioni, landing, premium, scheda-default.

## accordion-header-pills — `2448:21952`

BUILDING BLOCK · va in uno SLOT.

[kit] .panel-group-pills .panel-pills → .panel-heading (core.css:9690-9697), con dentro .pills-wrap-accordion .accordion-toggle .icon-success (glifo sprite 010a-check-m) — core.css:9682-9765. Markup: vol-01.shtml righe 179-260. Disegna l'INTESTAZIONE di un pannello pills: spunta di step validato, titolo 24/36, indicatore a destra.

[livello, misurato il 18/09 — NON fondere con accordion-item] Questo componente modella il .panel-heading, e bordo, raggio e ombra del pannello li porta l'OSPITE (l'istanza di panel che lo tiene nello slot Content). accordion-item modella invece l'ITEM INTERO — bordo proprio nel padding 2/1/2/1, toggle 16/20 — cioè la geometria dell'accordion STANDARD. Le due ancore si sovrappongono su .accordion-toggle e le due SCATOLE stanno a due livelli diversi della cascata: fondere i due set porterebbe ogni intestazione di vol-01 da 84 a 45, cioè 39px LONTANO dal kit. RESIDUI 14-sexies.

[resa] Il kit dà 84,4531 per intestazione (24 + line box 36,4531 + 24) e Figma dà 84, perché la scatola di un TEXT è intera. Le 8 istanze vive stanno tutte su vol-01, 2 per banda, e la Σ della pagina — 3,63, cioè −0,91 su ognuna delle quattro bande — È la somma di questi otto arrotondamenti: 8 × 0,4531 = 3,625. Tolleranza dichiarata e nominata.

[indicatore] Il segno è un'istanza remota SCAMBIATA sul consumatore: 019a-plus-m sulle intestazioni chiuse, 020a-minus-m su quelle dei pannelli aperti (nel kit lo decide aria-expanded). Non è una property, quindi Code Connect non lo può leggere: divergenza dichiarata nel template.

[nome, 18/09] Si chiamava accordion-header-closed-lg: lg non è un breakpoint (rende a 388 · 718 · 938 · 944 con la stessa altezza) e closed è smentito da 4 istanze vive su 8.

[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.

## box-summary — `11305:81027`

[kit] .box-summary e varianti (core.css 5657-5749, 11242-11252; markup pills-light-genericform-summary.html).

Ogni variante e' un GUSCIO con uno SLOT «Content»: il contenuto — righe di .summary-field, righe flex del riepilogo ordine, note — lo mette il consumatore, perche' nel kit cambia a ogni occorrenza. Le coppie label/valore sono .summary-field (label-like 14/24 + form-control-static 16/24, entrambi #1A1C1E dentro il box).

[il ritmo] Nel kit lo spazio fra due campi NON e' un gap: e' il «padding-bottom: 1.5rem» che ogni .form-group porta di suo (core.css 4812), e vale anche DOPO l'ultimo. In Figma lo portano il gap 24 dello slot piu' un paddingBottom: 24 su una riga semplice, oppure gap 24 + paddingBottom 8 dove il consumatore scrive «row-fix», che con il suo «margin-bottom: -16» ne mangia sedici.

family=default: nessun contenitore, nessun padding — e' il .box-summary nudo.
family=rack-grey / rack-cyan: .box-rack, raggio 8, superfici color/display/surface/grey (#F0F0F3) e /light (#F2F8FF). Il padding e' legato a component/summary/box/padding (16 xs / 24 sm+, core.css 5668 e 6691); ⚠ la cyan fa eccezione — il suo .box-wrap resta a 24 su tre lati a TUTTE le bande e solo il destro cambia, perche' da sm riserva 118px all'immagine decorativa.
family=receipt: bordo 1px TRATTEGGIATO #909194 (core.css 5722) con il suo «hr» pure tratteggiato e margini 16/16 (5731); padding del .box-body legato allo stesso token del rack.

[margine esterno] Il «margin-bottom» del receipt (24, 16 a xs) e del rack lo porta il consumatore.

[le quattro property SLOT, 07/09] createSlot() genera un id di property nuovo a ogni chiamata, e dal Plugin API non c'e' modo di far condividere una property SLOT fra varianti costruite a mano: il set ne dichiara quattro, una per variante. Il costo era di LETTURA: il pannello mostrava «Content» quattro volte. Rimedio adottato dal file: ogni slot porta il nome del RUOLO che serve. La rinomina conserva l'id della property, quindi le sedici istanze vive non hanno perso il contenuto. ⚠ Nessun template Code Connect risolve getSlot su questo set: se un giorno lo facesse, dovra' cercare il nome nuovo.

## box-message-frame — `2240:6040`

[kit] .box-frame — core.css:11148-11157 (base condivisa con .box-rack) e 11198-11241 (regole proprie: sfondo bianco !important, bordo 1px #e2e2e6, min-height 4.125rem = 66, padding 0/16/0/82 da sm e 12/16/12/66 a xs, barra colorata ::before larga 4.125rem = 66 da sm e 3.125rem = 50 a xs con raggio 8 0 0 8, icona 1.875rem = 30 assoluta a left 1.2rem = 19.2 (0.6rem = 9.6 a xs) e centrata in verticale). flex-row = type H, flex-column = type V. Colore della barra: .box-yellow #eedc00 (core.css:11258).

⚠ NON E' SOLO DEMO — la nota precedente era falsa: .box-frame sta in PRODUZIONE su myposte/index.shtml in CINQUE punti (riga 58 box-yellow del consulente, righe 212/247/283 box-cyan flex-column, riga 1036 box-yellow riga «Il tuo Cedolino»). L'unico consumatore Figma di type=H e' il blocco «Per i dipendenti» di myposte-index (riga 1036), e la geometria delle quattro varianti e' calibrata SU QUELLO: 130 · 94 · 66 · 66 di altezza a 390 · 720 · 940 · 1140 di larghezza (misura dal DOM, 21/08).

DUE DIVERGENZE DICHIARATE rispetto all'include di galleria (pills-light-genericform-otherelements.html righe 17-42, ui-elements-form.shtml, che NON e' fra le 50 pagine di esempio):
  1. la demo scrive .box-body fs-small (14/20), la produzione lascia il corpo a 16/24;
  2. la demo scrive .btn.btn-xs.btn-default (36 alto), la produzione .btn.btn-xs.btn-default.btn-link, che per cascata (core.css:10322) azzera padding e raggio e fissa height 1.5rem → link/default, 24.
Il main porta la forma di PRODUZIONE. Chi modella la demo aggiunga un asse.

RESIDUO DICHIARATO: da md il kit affianca titolo e testo e li fa RESTRINGERE entrambi (flex-shrink), quindi a md il titolo va su due righe (109,47 di larghezza) mentre in Figma resta HUG su una riga. L'altezza non cambia — a md e lg comanda il min-height 66 — e Figma non sa esprimere uno shrink proporzionale.

## box-message-head-my-poste — `3447:67134`

[kit] .box-frame.box-yellow — core.css:11149, 11246. Markup: myposte/index.shtml:58-86. Disegna il box del consulente nell'intestazione MyPoste: icona tonda, testo, link. Stessa struttura di box-message/frame (.box-cyan): cambia solo colore e icona.

@ancora sel=".box-frame.box-yellow" pagina="/pages/posteit-area/private/myposte/index.shtml"
ANCORA RIPULITA IL 06/08: tolte dal selettore le utility flex, flex-row, m-0, che sono spaziature dell ISTANZA su quella pagina.
LIMITE DA SAPERE: ripulire il SELETTORE non ripulisce l ELEMENTO. L elemento scelto sulla pagina porta comunque le sue utility, e se sono responsive (py-sm-4, mb-sm-2) la misura del kit le vede come se fossero del componente.

## box-message-rack-custom — `2242:7701`

[kit] .box-rack — FORMA A, «informativo»: icona + testo + link.
Classi: .box-rack.flex.flex-row.box-cyan.{my-3|mb-3}.gap-3 — core.css:11148 (padding 16, radius .5rem), .gap-3 :1705, .box-cyan :11242.
Il secondo .box-wrap e' flex-column a xs e .flex-sm-row da 768 (core.css:2650): SOGLIA ESATTA 768. Icona «span class="icon ms-1"» = 4 + 24. Il .box-footer misura 25,64 e non 24 perche' dentro c'e' un «a class="btn btn-xs btn-default btn-link"», che alza la line box oltre il font — per questo la CTA e' link/default e non button/text/*.
Consumatori di produzione: myposte-index (57,64 sm+), conti e carte dentro #tab-movimenti (161,64 a xs / 80 da sm).

⚠ NEL KIT CI SONO QUATTRO FORME DI .box-rack, e questo set oggi ne modella UNA. Misure complete in scratchpad/kit-misure-box-rack.md (19/08, 14 esemplari su 3 pagine x 4 bande):
· FORMA B «carta di pagamento» (.py-3.py-sm-4, icona .icon-48 48x48, contenuto SEMPRE row, footer di sola icona): 80 a xs e 96 da sm. 4 istanze, su conti e carte. Chiede un asse `forma`, non un parametro.
· FORMA C «riepilogo hero» (.box-summary.box-bg.box-pattern-01.shadow): padding del root azzerato da .box-rack.box-bg{padding:0} (:11158), un solo .box-wrap, niente footer.
· FORMA D (.box-summary.box-yellow dentro .panel-cards-service, radius 16 da myp.css): solo myposte-index.

PROPERTY `Icon Type` (INSTANCE_SWAP) aggiunta il 19/08, default `dettaglio/076a-description-m`. Prima il glifo era uno swap diretto sul nodo `Description Icon`, senza riferimento: le istanze di bpol/carte e bpol/conti rendevano la descrizione dove il kit dichiara `sprite.svg#042a-panorama-m`. Geometria e padding erano gia' esatti, quindi nessuna misura poteva vedere il difetto: si vedeva solo guardando.

## password-requirement — `11861:10755`

[kit] Requisito della checklist password, non una riga della lista documenti. Markup: pills-light-genericform-otherelements.html:194-258 (Box rack small-version). state=met rende .box-rack.box-small.box-green » .object-state.state-success; state=unmet rende .box-rack.box-small.box-grey senza object-state. Il badge di successo è l'asset del pseudo-elemento core.css:7959-7983. Solo demo, fonte di verità vincolante.

@ancora sel=".box-rack.box-small" pagina="/pages/ui-elements-form.shtml"
(ancora SOLO-VETRINA. Verificato il 06/08: 6 resi, 2 firme, tag div.)

[18/09 - ora VA A CAPO invece di allargarsi]
Lo stress sui contenuti (RESIDUI 72z-bis, difetto iota) ha trovato che con un requisito lungo questo pezzo cresceva in LARGHEZZA fino a 1275 dentro un pannello da 896, con l altezza ferma a 44. Nel kit .box-rack.box-small e un BLOCCO: la larghezza gliela da il contenitore e non cambia mai, e a crescere e l altezza. Misurato sul DOM il 18/09 a lg e a xs, contenitore col-sm-6 col-lg-4 da 366: il box resta 358 di larghezza a qualunque lunghezza, e passa da 44 a 141.
QUATTRO CAMBI, e il terzo e il quarto sono il difetto vero:
1. la radice non hugga piu in larghezza (FIXED): chi la compone la mette FILL e lei prende la colonna.
2. il badge e ora ABSOLUTE a (0 , 5.6) con constraint MIN/MIN, che e la forma del kit: .object-state::after e position absolute a top 0.35rem left 0, dentro il padding-left di 24 del blocco. Prima era un fratello in flusso in un box HORIZONTAL con gap 8.
3. box-heading passa da HUG/FIXED a FILL/HUG con minHeight 24. Il 24 era un altezza fissa, cioe un tetto: ora e un PAVIMENTO.
4. il testo passa da WIDTH_AND_HEIGHT a HEIGHT ed e FILL: e questo che lo manda a capo.
PROVA: istanza larga 358, 209 caratteri. Larghezza costante 358, altezza 44 → 120, box-heading 330 e rientro del testo 38 — i due numeri che il kit rende alla cifra. Sbordo zero.
A riposo NON si muove niente: zero consumatori in tutto il file.

## summary-field — `11305:10474`

[kit] .label-like stable (14/24, mb 4px) + .form-control-static (16/24) dentro .box-summary: entrambi #1A1C1E (core.css 4821-4832, 5666-5677, 5745-5749).

[pubblicazione] Nome CON punto iniziale perche' vive solo nella struttura interna dei suoi consumatori: misurate 0 istanze autorate in pagina contro 229 ereditate. Censimento del 02/09.
[tassonomia 02/09] Riclassificato da building block ad ATOM.
NOME (02/09).

[10/09 · link] has-link (default false) + link: la riga «a.fs-small.text-underline» sotto il valore, come la rende carte.shtml («cosa significa?» sotto «Saldo disponibile»): 14/20 sottolineato (core.css:363, :407), colore color/text/accent, nel line box 16/24 del .form-group. Totale con link 76 = 24 + 4 + 24 + 24, misurato su carte. Il line box e reso col gap 4 dell'atomo + riga 20: la scatola torna al pixel, l'inchiostro del link sta 2 px piu in basso di quello del kit, dichiarato. Lo stile e .component/summary-field/link. La seconda forma del kit — l'icona «visualizza» dentro il valore della password — non e modellata: RESIDUI §72e.

[10/09 · tier] PUBBLICATO come building block (era atom col punto): lo stress test sul funnel «Libretto Minori» ha misurato che chi compone un riepilogo di dati ha bisogno di inserirlo a mano.

## box-message-rack-file — `12377:10458`

[kit] .box-rack.bg-cyan che AVVOLGE una .list-file.list-black — non è una riga di list/file/item, dove il .box-rack sta DENTRO il «li»: qui l'annidamento è invertito. core.css:11062-11085 (.list-file), 11093-11140 (.list-black), 11148-11157 (.box-rack).

Markup: «div class="box-rack bg-cyan inline-block m-0 mt-1 py-2 pe-5"»«div class="box-body"»«ul class="list-file list-black m-0"»«li class="list-file-excel"»«a»Ricevuta 2«/a»«/li»«/ul»«/div»«/div» — identico in tutte e tre le occorrenze del kit: bacheca.shtml:283, right-side-offcanvas-bacheca.html:128 e 213, pills-light-genericform-tile.html:738.

Misurato dal DOM il 07/08 a 375·768·992·1200: 162,23×46, invariante. Padding 8/32/8/16 (`py-2 pe-5` più i 16 di .box-rack), fondo #F2F8FF, raggio 8, hug — è `inline-block`. Il titolo è un «a» 16/24/400 #1A1C1E senza sottolineatura (`.list-black`), con `padding-left: 35` = 24 di icona più 11 di distacco; l'icona nel kit è un `background-image`, non un elemento.

IL GLIFO È NERO: `.list-file.list-black` usa `076a-description-m`, mentre `.list-file li.list-file-{pdf,doc,excel}` fuori da .list-black usa `076a-description-m-primary33`. Stessa classe, due glifi diversi: decide l'antenato.

07/08: padding corretto da 8/32/8/16 a 16 su tutti e quattro i lati. .box-rack dichiara padding:16px (core.css:11148-11152) senza nessuna regola che lo specializzi; misurato dal DOM su form-privacy.shtml il box e' alto 62 = 16 + 30 + 16.

[kit] tipografia del titolo: `.list-file` porta `fs-sm`, quindi 14/20 (core.css:11076). Con 16/24 la voce esce 86 dove il kit ne rende 78, e su una lista di quattro voci sono 32px.

## box-message-rack-payment-card — `14447:124455`

Riga «carta di pagamento» del box-rack — FORMA B del censimento scratchpad/kit-misure-box-rack.md.

@ancora sel=".box-rack.flex.flex-row.box-cyan.mb-3.py-3.py-sm-4.gap-3" pagina="/pages/posteit-area/private/myposte/bpol/carte.shtml"

[kit] core.css — .box-rack :11148, .box-cyan :11242 (#f2f8ff), .gap-3 :1705 (16), .icon.icon-48 :7907 (48x48), .py-3 :2236 (16), .py-sm-4 :3161 (24). Consumatori: conti e carte, due righe ciascuna, 16 istanze in tutto.

PERCHE' NON E' UN ASSE DI box-message/rack/custom, che modella la FORMA A. Le due forme condividono solo .box-rack. A ha icona 24 e RIFLETTE a 768; B ha icona 48 e non riflette a nessuna banda. Un asse `forma` su `custom` avrebbe portato B a ereditare l'asse `breakpoint`, che per B non fa niente: una property che dichiara una responsivita' che il componente non ha e' peggio della sua assenza.

MISURE (kit, quattro bande): scatola 80 a xs e 96 da sm — il salto e' il padding-y 16→24; .box-body 48 con due righe e 24 con una, ma la scatola non cambia perche' a dettarla e' l'icona da 48; .box-footer 28 x 25,64.

LA LARGHEZZA NON E' DEL COMPONENTE: in conti ogni carta sta nel proprio col-xs-12 col-sm-6 col-md-4, in carte le due sono impilate dentro l'unico col-md-6 col-lg-7. L'istanza va in FILL.

ASSET: il logo e' una property INSTANCE_SWAP. «Carta di credito» usa Carte/Circuiti Type=Mastercard dalla library esterna (48x32). «Carta di debito» usa payments-bp, che in library NON C'E' ed e' quindi sulla page Asset.

## box-summary_account — `14449:124501`

Pannello di riepilogo conto/carta di MyPoste — FORMA C del censimento scratchpad/kit-misure-box-rack.md.

@ancora sel=".box-summary.box-rack.box-cyan.box-bg.bg-config-default.box-pattern.box-pattern-01.shadow" pagina="/pages/posteit-area/private/myposte/bpol/carte.shtml"

CONSUMATORI: conti e carte, un pannello per pagina. Il markup e' lo stesso; cambia il numero di campi (carte 2, conti 4), ed e' per questo che i campi stanno in uno SLOT.

[kit] core.css — .box-rack :11148, .box-cyan :11242, .box-bg :11158 (azzera il padding del root: a portarlo e' il .box-wrap), .shadow :1490 (2px 2px 8px 8px rgba(0,0,0,.05) — SENZA media query, quindi elevation/raised e non elevation/responsive), .label-like :4821.

MISURE (kit, quattro bande, carte): pannello 292 · 186 · 300 · 194; padding 16/16/24/16; riga del titolo 72 · 42 · 72 · 42; stacco fra le due righe 16 · 16 · 24 · 24, cioe' component/main/row-space/margin-top.

IL PADDING INFERIORE E' 8, NON 24, ED E' CORRETTO: la seconda riga porta .row-fix, cioe' un margin-bottom: -16 che esce dal pannello e si sottrae al padding di 24.

LO SFONDO DECORATIVO e' un contenitore ABSOLUTE ancorato in basso a destra con padding per modo (component/summary/bg/offset-{right,bottom}) e l'immagine con larghezza e altezza per modo: Figma non lega x e y a una variabile, e nel kit sia la dimensione (180 → 200) sia la posizione cambiano col breakpoint.

IL BOTTONE «Nascondi saldi» e' button/text/default Size=xs con l'icona 016a-visibility-off-m e l'etichetta legata a utility/display/hidden-xs: nel kit lo «span» porta .hidden-xs, quindi a xs resta la sola icona. Il bottone non detta mai l'altezza della riga.

## list-file — `11867:10704`

[kit] Contenitore «ul class="list-file"» della lista di documenti. Markup pills-light-genericform-list.html:84-122. La lista ospita un numero arbitrario di list/file/item; il gap fra le righe modella il margin-bottom:16px di .box-rack (core.css:11148-11156).

@ancora sel=".list-file" pagina="/pages/posteit-area/private/myposte/bacheca.shtml"
(verificato il 06/08: 4 resi, 1 firma, tag ul.)

## list-file-item — `2250:6299`

BUILDING BLOCK · va in uno SLOT.

Riga di una lista di file: «li class="list-file-*"»«div class="box-rack flex flex-column flex-sm-row box-cyan"»…«/div»«/li».

[kit] core.css:11062-11085, 11148-11156, 11270-11277. Misurato dal DOM il 05/08 a 375·414·768·900·992·1200: fondo #F2F8FF, padding 16, raggio 8; il titolo è un «a» 16/24/400 #0047BB con padding 3/0/3/35 — quindi il suo box è alto 30, non 24 — e il 35 è il rientro per l'icona, che nel kit è un background-image e non un elemento.
L'asse si chiama «action» perché è l'AZIONE a distinguere le tre rese: download e downloaded variano il bottone, delete è la riga del file CARICATO (pills-light-genericform.html:719-760), che ha un «a» con l'icona invece di un «button». Le geometrie lo confermano: 63,64 contro 68 a sm+, 88 contro 106 a xs.
Il wrap dell'azione porta «align-items-center mt-2 mt-sm-0» SOLO nella lista download.
A xs il kit nasconde l'icona e mostra la parola «elimina» (.hidden-xs / .visible-xs, 14/20 semibold): è una regola di modo vera — 767 ≠ 768. Zero regole @media nominano .list-file, .box-rack o .box-body: tutto il responsive è utility sul markup.
Il passo fra due righe è 17,6 e NON è la somma dei margini: my-3 collassa col margin-bottom del «li».
Le tre azioni restano un asse e non uno slot perché il kit ne rende esattamente tre.

@ancora sel=".list-file-excel" pagina="/pages/posteit-area/private/myposte/bacheca-messaggio.shtml"
(verificato il 06/08: 5 resi, 1 firma, tag li.)

[pubblicazione] Nome SENZA punto iniziale perche' riempie lo SLOT di un componente pubblicato. Censimento del 02/09. Modella il caso .list-file.list-black del kit (core.css:11093-11109), che e la maggioranza: 8 usi su 9 nel markup. Il caso di default rende l icona BLU #0047BB, e la e composta in pagina col fill legato a color/text/accent. Misurato il 17/09: in questo file il colore di un icona lo porta SEMPRE un token, non la variante dell asset — 14 istanze del file blu e 4 del file nero, tutte col fill legato, e nei due versi opposti.

[18/09 - il nome file va a capo, e il ritaglio e caduto]
Stress sui contenuti, difetto kappa (RESIDUI 72z-bis). Il document-title era WIDTH_AND_HEIGHT e HUG: cresceva in larghezza senza fine, e radice e box-body avevano clipsContent, quindi il di piu veniva TAGLIATO. Nel kit ritagliano solo main e .slick-list.
ORA: document-title e HEIGHT e FILL, box-body e FILL, e il clip e caduto su radice e box-body.
PROVA a lg, istanza larga 1090, stringa da 215 caratteri: istanza 86, box-body 54, larghezza 1034 — i TRE numeri che il kit rende, e due righe su tutti e due i lati. Sbordo zero.
⚠ ATTENZIONE A QUALE FORMA SI MISURA. core.css:11274 dice che dentro un .box-rack il cui .box-wrap contiene un .icon il kit toglie il background-image e azzera il rientro di 35: li l icona e un ELEMENTO, ed e questo che modella list-file-item. La forma SEMPLICE e un altra cosa, e la modella list-file. Il primo verbale di kappa confrontava Figma nella forma in box-rack col kit nella forma semplice: sbagliato.
⚠ RESTA APERTO: in action=delete/sm-md-lg il frame actions e HUG a 24 di larghezza con dentro un TEXT da 51, quindi 27px di testo stanno fuori — e li il clipsContent e stato LASCIATO. RESIDUI 72z-ter.

## card-default — `8762:177038`

Card base (.panel-cards, core.css:8999-9020): fondo #fff, raggio 8, bordo e ombra dalla composizione elevazione-responsive (xs: bordo #e2e2e6 senza ombra; sm+: #f3f3f3 con 2/2/8/8 al 5%). Padding wrap = component/card/default/panel-padding (16 xs / 24).

@ancora sel=".panel.panel-cards.panel-cards-default:not(.panel-cards-default-call):not(.panel-cards-default-icon):not(.panel-cards-default-up):not(.panel-cards-basic):not(.panel-cards-default-news)" pagina="/pages/posteit-area/assistenza/assistenza-home.shtml"
(verificato il 06/08: 5 resi, 1 firma, tag div.)

[07/08] Il padding di .panel-wrap e ora legato a component/card/panel-wrap/padding: 16 a xs, 24 da sm (core.css:11034 e 13168). Prima era letterale 16 a ogni banda.
[07/08] Aggiunto il booleano `has CTA` (default true): il kit rende .panel-cards-default anche SENZA .panel-footer — le card del glossario sono solo titolo + testo.
[kit] Il paddingTop 16 del button-group somma due margini del kit: mt-2 sul .btn-container (8) e il margin-top: 8 del .btn (core.css:9118). Ogni include cards-default-* con bottone porta mt-2 — l'unica eccezione e' cards-default-news.

NOME (02/09). Il ramo si chiamava «simple/», ed era l unica eccezione fra i nove rami di Card. Qui il suffisso e «default», e ora il ramo lo porta.
NOME (02/09). Prefisso «card-» perche il nome sia autoportante.

## card-default_icon — `250:3377`

Card con icona di sfondo: .panel.panel-cards.panel-cards-default.panel-cards-default-icon — markup includes-da/object/cards-default-icon-0*.html.

⚠ DOVE SI SCRIVE IL TITOLO, che e' la cosa che fa perdere tempo a tutti.
La card ha DUE portatori del titolo, uno per valore di CTA-on-title, ed e' cosi' perche' nel kit sono due elementi diversi:
  • CTA-on-title=false → il titolo e' un TEXT della card: property "heading (solo CTA-on-title=false)";
  • CTA-on-title=true  → il titolo E' il link: si scrive sull'istanza annidata link/default, property "Label Text".
Scrivere la property della card sulle varianti true non da' errore e non cambia niente: e' stato segnalato tre volte per tre strade indipendenti.

mode posiziona l'icona di sfondo (nessuna classe / mode-center / mode-right); Icon size la scala (mode-large). L'icona NON e' un nodo del DOM: e' una background-image inline sul .panel-wrap, quindi l'INSTANCE_SWAP serve al disegno e il template Code Connect non lo emette.

@ancora sel=".panel-cards-default-icon" markup="includes-da/object/cards-default-icon-00a.html"

NOME (02/09). Il ramo si chiamava «simple/». NOME (02/09). Prefisso «card-».
NOMI DEI LAYER (04/09). Il titolo e' un'istanza di building-block-title-link — l'a dentro h3.cards-text-heading, 20/30 Semi Bold blu con l'icona in coda — non di building-block-link, che modella .btn-link e renderebbe 16/24.

⚠ `heading` E' INERTE SULLE VARIANTI `CTA-on-title=true` (misurato il 04/09). Li' il titolo e' il TEXT dentro l'istanza annidata title-link, che referenzia la property Label DI QUELL'ISTANZA: heading resta impostata, coerente e non letta da nessun nodo.
Non e' riparabile via script: esporre una property annidata sul padre non si fa dal Plugin API. Si scrive quindi sull'ISTANZA di title-link.

⚠ `title-link` e' HUG, non FILL, ed e' la larghezza fedele: nel kit l'«a» e' INLINE, quindi vale il suo contenuto (misurato su serv-online-pagamenti: 137,91 dentro una colonna da 167,33), mentre l'h3.cards-text-heading e' il blocco a larghezza piena.
LIMITE DICHIARATO: se un consumatore scrive un'etichetta piu' larga della colonna, in Figma il titolo sborda, mentre nel kit il testo va a capo e l'icona segue l'ultima parola. Sui 19 consumatori vivi non succede.

## card-bg-default — `8775:191216`

Card con sfondo decorativo (.panel-cards-bg, core.css:9299-9330): posizioni e misure del background per config e breakpoint.

@ancora sel=".panel.panel-cards.panel-cards-bg.bg-config-default:not(.mode-stretch)" pagina="/pages/posteit/home.shtml"
(verificato il 06/08: 1 reso, 1 firma, tag div.)
[asset] Lo sfondo e' un background-image inline su .obj-wrap (ico-flush-ufficio-postale@2x.png), reso background-size: 190px e ancorato 100% 100%, cioe' 190×142,5 in basso a destra del padding box. L'asset non e' in library illustrazioni: sta nella page Asset e qui arriva come ISTANZA.

⚠ I VALORI md-col-8 / lg-col-8 NON SONO RIDONDANTI — provato e revocato il 28/08. Sembrano differire dalle sorelle md / lg per il solo morsetto di radice, e quel morsetto sui consumatori vivi non morde mai. Ma a divergere e' anche la LARGHEZZA INTERNA: card-content modella la col-sm-9 della riga, quindi al variare della larghezza della variante cambia il punto in cui la lista va a capo. Scambiando le due istanze di home alle sorelle piane, a md la card e' passata da 184 a 160 — cioe' −24, una riga di lista — dove il kit dà 184. Ripristinato, cancello identico alla cifra.

Cosa i due valori significano davvero: la card nel kit non ha larghezza propria (core.css:9299-9303 dichiara solo background e min-height: 166), quindi la larghezza gliela da' la colonna Bootstrap del CONTESTO. -col-8 nomina il caso della vetrina (ui-elements-cards.shtml:1003, col-sm-12 col-md-8). ⚠ home invece mette la card in col-xs-12 col-md-7 e poi ridimensiona l'istanza a 538,33 / 655.

⚠ E setProperties che cambia il valore di breakpoint RESETTA la larghezza dell'istanza a quella della variante d'arrivo, anche su un'istanza FIXED autorata di pagina.

NOME (02/09). Prefisso «card-».

## card-bg-config-01 — `18462:11274`

Card bg config-01. Card con immagine sfondo in configurazione laterale.
CSS: .panel-cards-bg.bg-config-01:not(.mode-stretch) .panel-wrap
Proprietà: background-size: 230px auto, background-position: right 50px center, padding-right: 280px.
Showcase: includes-da/object/cards-bg-01.html

@ancora sel=".panel.panel-cards.panel-cards-bg.mode-ctaset.bg-config-01:not(.mode-stretch)" pagina="/pages/posteit-area/private/myposte/index.shtml"
(verificato il 06/08: 1 reso, 1 firma, tag div.)
[min-height] `.panel-cards-bg .panel-wrap { min-height: 166px }` (core.css:9299-9303) sta sul WRAP, non sulla carta: qui non morde mai (i quattro breakpoint danno 366 · 206 · 182 · 182) ed e' dichiarato perche' non ci si rimetta un valore arbitrario. Il padding-right del kit (240 a sm, 280 da md; 160 di padding-bottom a xs) E' la banda dell'immagine: si modella come frame img.

NOME (02/09). Prefisso «card-».

## card-bg-stretch — `18462:10920`

Card bg stretch. Card con immagine sfondo sotto il contenuto.
CSS: .panel-cards-bg.bg-config-default.mode-stretch .panel-wrap
Proprietà: background-size: 200px, padding-bottom: 160px.
Showcase: includes-da/object/cards-bg-02.html

@ancora sel=".panel.panel-cards.panel-cards-bg.mode-stretch.bg-config-default" pagina="/pages/posteit/scheda-default.shtml"
(verificato il 06/08: 1 reso, 1 firma, tag div.)

[20/08] SLOT `Corpo`, spento di default: la famiglia modellava solo cards-bg-02 (lista di link) mentre cards-bg-01 ha h2 + (h3 + p) + .panel-footer con un bottone. Zero consumatori al momento della modifica.
Il contenuto sta IN CIMA. Il .panel-wrap del kit e' un blocco normale: quando la card e' stirata dall'equalizzazione lo slack va in FONDO, dove il padding-bottom 160 tiene lo sfondo. Con primaryAxisAlignItems MAX il testo scendeva di 46px su scheda-default lg a scatola invariata.

NOME (02/09). Prefisso «card-».

## card-bg-config-01_stretch — `18462:10554`

Card background config-01 in composizione stretch. Il codice non definisce hover/pressed/disabled della Card: gli stati interattivi appartengono al Button/Text annidato. I breakpoint sono anteprime di reflow, non stati di interazione.

@ancora sel=".panel.panel-cards.panel-cards-bg.mode-stretch.bg-config-01" pagina="/pages/posteit-area/private/myposte/index.shtml"
(verificato il 06/08: 2 resi, 1 firma, tag div.)

NOME (02/09). Prefisso «card-».

## card-picture — `2:16846`

Card con immagine (.panel-cards-picture, core.css:9332-9388): picture-wrap 195px raggio 8 (185 a xs), testo sinistra, mode-center centra.

@ancora sel=".panel.panel-cards.panel-cards-picture:not(.panel-cards-comparison):not(.mode-center)" pagina="/pages/posteit-area/iniziative/premium/premium.shtml"
(verificato il 06/08: 9 resi, 1 firma, tag div.)

⚠ IL BOTTONE HA 16 DI paddingTop, NON 8, e la ragione è nel markup dell'include: cards-picture-01/02/03/04 e cards-picture-center-01 scrivono «div class="btn-container mt-2"». CSS somma l'utility mt-2 (8) al margin-top del .btn (8, core.css:9118), quindi .panel-footer misura 52 a sm·md·lg e 60 a xs. È la convenzione di button-group/default e non un valore inventato qui.
Fino al 19/08 quegli 8 non erano modellati e OGNI Card/picture era corta di 8px a tutte e quattro le bande: il difetto è sopravvissuto perché su landing/premium stava dentro una riga a layoutMode NONE congelata al totale giusto.
⚠ Gli include cards-picture-stretch-* e -mosaic-* NON hanno mt-2: sono altre famiglie.

NOME (02/09). «default» e RISERVATO all ancora; prima questo set si chiamava «picture/default». Prefisso «card-».

## card-picture_stretch — `417:4584`

Card picture stretch. Card con immagine a larghezza piena.
CSS: .panel-cards-picture-stretch — .picture-wrap img width: 100%, object-fit: cover. .panel-body padding: 24px.
Showcase: includes-da/object/cards-picture-stretch-01.html

@ancora sel=".panel-cards-picture.mode-xs-stretch|.mode-sm-stretch|.mode-md-stretch|.mode-lg-stretch" css="core.css:9097-9112" pagina="/pages/posteit/home.shtml"
⚠ LA DESCRIZIONE SOPRA CITA UNA CLASSE MORTA. `.panel-cards-picture-stretch` esiste in core.css (:9101 e :9109) e non compare in nessun markup del kit: zero occorrenze in includes-da/ e in pages/. L'ancora viva e' `.panel-cards-picture` piu' uno dei quattro `mode-{xs,sm,md,lg}-stretch` (5 lg, 3 md, 2 xs, 1 sm fra gli include), che sono regole in banda chiusa — per questo `layout = stretch | stacked` e' un asse ortogonale a breakpoint e non una partizione.

NOME (02/09). Prefisso «card-».

## card-picture_mosaic — `417:4370`

Composizione Card picture usata nel layout mosaic; il mosaic è contesto di pagina, non variante pubblica della Card. [kit] .panel-cards-picture (non-stretch) — core.css:9097-9390. Markup: includes-da/object/cards-picture-mosaic-01.html, incluso da pages/posteit/home.shtml:250,269.

@ancora sel=".panel.panel-cards.panel-cards-picture:not(.mode-lg-stretch):not(.mode-md-stretch)" pagina="/pages/posteit/home.shtml"
(verificato il 06/08: 1 reso, 1 firma, tag div.)
[clamp] Il paragrafo e' `.line-clamp` (core.css:449): giustificato, padding-right: 15, overflow: hidden e un max-height per banda — qui maxHeight sul frame p, che resta in HUG.
I tre puntini sono `.line-clamp:before` (assoluto in basso a destra, fondo bianco): il kit li rende solo quando il testo trabocca davvero — misurato dal DOM su home alle 4 bande. Il nodo ellissi e' quindi acceso per variante.
⚠ I VALORI: `.line-clamp-3` vale 72 · 72 · 72 · 81 (xs·sm·md·lg), e sta sul TEXT, non sul frame. Fino al 28/08 c'era su UNA variante su quattro (sm): a xs il «p» di home rendeva 96 — quattro righe invece di tre — quindi la card usciva 413 dove il kit da' 389 e sbordava dalla pista, SENZA muovere un pixel di pagina, perche' la pista e' FIXED al valore giusto. A md e lg il clamp e' inerte sui consumatori di oggi e va messo lo stesso.

[equalizzazione] Il mosaic e' equalizzato da DUE funzioni, non da un valore (start-script.js:32 → equalizeCycle('.equalize-mosaic-wrap', '.mosaic-wrap', mosaicPictureHeight)):
 1. doEqualize pareggia i TRE .mosaic-wrap scrivendo min-height = max dei naturali (P);
 2. mosaicPictureHeight (utilita.js:371-379) scrive sulla .mosaic-picture-wrap min-height = P + 26.
Da cui: card grande = 2 + (P+26) + P = 2P+28; card affiancata = 2 + P; colonna 1 = 2P+52; colonna 2 = 2(P+2) + 24 + 24 = 2P+52. Le due colonne coincidono per ogni P, ed e' questo che il 26 esprime: 2*2 + 24 - 2. Non e' un'altezza, e' il vincolo che chiude la riga.
Misurato dal DOM su home a 1024 e 1334: P = 210 a md e P = 190 a lg.
[modello Figma] Nessuna variabile: la colonna della card grande e' HUG e guida, quella delle affiancate e' FILL, e le due card affiancate sono FILL in verticale. L'unico letterale per banda e' l'altezza della picture (236 a md, 216 a lg), che e' P+26 e va RICALCOLATA se P cambia.
⚠ LIMITE DICHIARATO: con la colonna 1 in HUG, il driver e' il naturale della card GRANDE, non il massimo dei tre. Sui consumatori vivi coincidono.
⚠ Il 210 che le varianti md/lg portano nel wrap e' l'altezza AUTORATA, non un contratto.

NOME (02/09). Prefisso «card-».

## card-picture_mosaic_stretch — `8820:28885`

Composizione mosaic in layout stretch; ricetta contestuale, non componente Card pubblico. [kit] .panel-cards-picture + .mode-md-stretch/.mode-lg-stretch — core.css:13264-13300. (⚠ .panel-cards-picture-stretch, che questa descrizione citava, e' CSS MORTO.) Markup: includes-da/object/cards-picture-stretch-mosaic-01.html, incluso da home.shtml:253,256,274,277.

@ancora sel=".panel.panel-cards.panel-cards-picture.mode-lg-stretch.mode-md-stretch" pagina="/pages/posteit/home.shtml"
(verificato il 06/08: 2 resi, 1 firma, tag div.)
[clamp] e [equalizzazione]: identici a card-picture_mosaic (v. sopra).

NOME (02/09). Prefisso «card-».

## .media-picture-image — `8820:26685`

Asset media interno usato dalla relativa composizione Card. Non e' un componente pubblico autonomo. [kit] ⚠ CORREZIONE (fonte 8: code-connect/containment/building-blocks-media-picture-image.figma.ts + card-picture-default.figma.ts). 'formato' (estesa/verticale/orizzontale) NON ha controparte nel kit a livello di questo atomo: .picture-wrap picture (core.css:9332-9349) e' sempre lo stesso «picture»«img class=""», nessuna classe modificatrice sull'atomo stesso. Le differenze che avevo attribuito qui sono in realta' classi sulla card GENITORE (core.css:13272-13277) e non corrispondono 1:1 ai tre valori 'formato'.

SPECIFICA ASSET — fonte ASSET-GRAFICI.md (lug-26; applicata il 09/08/2026).
Card Picture. Consegne @1x: orizzontale 556×275, focus centro-alto 456×212 @ X50 Y0; estesa 743×195, focus centro-alto 274×185 @ X204 Y0; verticale 160×280, focus alto-sx 150×186. Il documento riporta X204 anche per la verticale, incompatibile con un asset largo 160: il dato resta sospetto; il placeholder visualizza X0 coerentemente con l'ancora alto-sx. WebP @2x, sRGB; non scala, il soggetto resta alla stessa misura.

NOME (02/09).

## card-reactive — `184:2583`

Card reactive (.panel-cards-reactive, core.css:9177-9222): varianti icona/centrata, picture-wrap con raggio.

SPECIFICA ASSET — fonte ASSET-GRAFICI.md (lug-26; applicata il 09/08/2026).
Card Reactive. Un asset 743×360 @1x, area focus n/a: l'immagine scala intera e non deve essere tagliata. WebP @2x, sRGB; i bordi arrotondati sono applicati dal codice.

NOME (02/09). «default» e RISERVATO all ancora; prima si chiamava «reactive/default». Prefisso «card-».
NOMI DEI LAYER (04/09). Il titolo e' un'istanza di building-block-title-link — l'a dentro h3.cards-text-heading, 20/30 Semi Bold blu con l'icona in coda — non di building-block-link.

## card-reactive_icon — `8773:190534`

Card reactive con icona. Variante reactive con icona prominente.
CSS: .panel-cards-reactive.mode-icon:not(.panel-cards-basic) — .picture-wrap margin: 1.5rem.
Showcase: includes-da/object/cards-reactive-basic-01.html

⚠ Il corpo è esposto come property TEXT (`p`), non come SLOT: una `ul.list-check` non è rappresentabile, e su landing/premium qualcuno ha battuto i «✓» come CARATTERI dentro il testo. Nel kit la spunta è `.list-check li::before/::after` — un disco #EEDC00 di 16px con sopra 010a-check-m.svg — e la famiglia List/Default family=check la modella già bene. Dal 19/08 c'è lo SLOT Corpo, spento di default. Il default spento è il motivo per cui nessun consumatore si è mosso.

17/08: picture-wrap della variante «center basic» non è più 80×80 fisso ma una fascia a larghezza piena, alta quanto l'asset, col contenuto centrato — `.panel-cards-reactive .picture-wrap img { margin: 0 auto }` e nel kit l'SVG è 160×160. Il gap del wrap è 24, cioè `.panel-wrap-pre { margin-bottom: 1.5rem }`.

@ancora sel=".panel-cards-reactive.mode-icon:not(.panel-cards-basic)" css="core.css:9177-9210" markup="includes-da/object/cards-reactive-basic-01.html"
NOME (02/09). Prefisso «card-».

## card-detailed-bg — `9187:19182`

Card dettagliata con immagine (.panel-cards-detailed-bg, core.css:9230-9296): immagine 298px a sinistra (200 in stretch), blocco a xs.

@ancora sel=".panel.panel-cards.panel-cards-detailed-bg.mode-img-top" pagina="/pages/posteit/gamma.shtml"
(verificato il 06/08: 2 resi, 1 firma, tag div.)

FILETTO ADVANTAGE: QUESTA FAMIGLIA E' border-md-left, NON border-sm-left (misurato 06/08 su ui-elements-cards.shtml, quattro larghezze). Il kit ha DUE forme dello stesso blocco:
- .panel-cards-detailed (cards-detailed-01 / -recommended-01 / -levelrange-01): "ps-sm-4 ps-md-5 border-sm-left" → rientro 0/24/32/32 e filetto da sm;
- .panel-cards-detailed-bg (cards-detailed-bg-01 / -02, QUESTA famiglia): "ps-md-5 border-md-left" → rientro 0/0/32/32 e filetto SOLO da md.
La variabile condivisa component/card/detailed/advantage-has-border-left (false/true/true/true) descrive la prima forma ed e' giusta li'. Qui non puo' essere usata: il breakpoint e' un ASSE VARIANTE, quindi tutte le varianti rendono allo stesso modo della collection e una variabile per modo non le distingue. La variante breakpoint=sm ha il filetto NASCOSTO, che azzera anche il rientro perche' Figma non impagina i nodi invisibili.

NOME (02/09). Prefisso «card-».

## card-detailed-bg_stretch — `8752:19308`

Card detailed bg stretch. Variante stretch della card dettagliata.
CSS: .panel-cards-detailed-bg (variante stretch) — immagine sfondo estesa sotto il contenuto.
Showcase: includes-da/object/cards-detailed-bg-01.html

@ancora sel=".panel.panel-cards.panel-cards-detailed-bg.mode-img-top.mode-stretch" pagina="/pages/posteit-area/cerca/cerca-risultati.shtml"
(verificato il 06/08: 3 resi, 1 firma, tag div.)

— aggiunto il 14/08 —
ASSE «corpo» (paragrafo | elenco). Nel kit il corpo della card ha DUE forme, entrambe di produzione: .box-editable-area con un paragrafo (cards-detailed-bg-stretched-01.html e -02.html) oppure .advantage-detail con ul.list-check.list-spaced.mb-1 (cards-detailed-bg-stretched-00.html, e la card scritta inline in cerca-risultati.shtml). E' una differenza di STRUTTURA — un nodo presente in una forma sola — quindi un asse, non un booleano. Nelle varianti corpo=elenco la property «p» resta senza consumatore.
Misure kit: .advantage-detail 188 · 164 · 140 · 140; la ul 176 · 152 · 128 · 128 con margini 8 sopra e 4 sotto (mb-1); li padding 4/0/4/24, 16/24.

BOOLEAN «mostra-immagine» (default true). Il kit ha la card senza «picture» (cards-detailed-bg-stretched-02.html).
⚠ Spegnerla NON toglie la colonna: .panel-cards-detailed-bg.mode-stretch .panel-wrap-right e' calc(100% - 200px) (core.css:9284) ANCHE senza immagine — a 768 il panel-wrap misura 518 con e senza, a 1200 misura 938. Per questo a sm+ il booleano sta sul figlio del contenitore «col-picture», fisso a 200, che resta. A xs invece il nodo va tolto davvero, perche' li' l'immagine e' in flusso SOPRA il testo.

min-height 200 sul wrap: core.css:9236, senza media query. Morde solo dove il contenuto sta sotto i 200.
itemSpacing 0 a xs: il kit non ha spazio fra «picture» e .panel-wrap (275 + 324 + 2 di bordo = 601).

NOME (02/09). Prefisso «card-».

## card-detailed-content — `647:17891`

BUILDING BLOCK · va in uno SLOT.

Contenuto strutturale interno delle Card detailed. Gestisce header, body, vantaggi e area azioni. [kit] .cards-content dentro .panel-cards-detailed (nessuna regola propria oltre alla base .panel-cards, core.css:8999); il vantaggio e' reso da .advantage-detail-spec (core.css:11629) + .price-detail (core.css:11666) oppure da .level-range (core.css:10954). Markup: cards-detailed-01.html, cards-detailed-recommended-01.html, cards-detailed-levelrange-01.html. Nome nello showcase: 'Cards Detailed' / 'Cards Detailed Recommended' / 'Cards Detailed Levelrange' (ui-elements-cards.shtml:596,637,760).

NOME (02/09). Raggruppato per tipologia; prefisso «card-».

## .level-range-value — `609:5107`

ATOM. Valore atomico della scala di livello. Stati: active e default. [kit] ⚠ CORREZIONE colore: .level-range .level-value / .level-value.active — core.css:10954,10959,10968. .active NON cambia il colore del testo (nessuna regola color nel blocco 10954-10992): imposta solo font-weight:600 e aggiunge un cerchio giallo #eedc00 dietro il numero via ::before (core.css:10972-10986, 26x26px, border-radius 1rem). Markup: cards-detailed-levelrange-01.html (7 valori, il 4 attivo).

@ancora sel=".level-value" pagina="/pages/posteit/gamma.shtml"
(verificato il 06/08: 7 resi, 2 firme, tag li.)

[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.
⚠ 02/09: era «building-block-level-range-value». Il tier si legge dalla raggiungibilita': le 42 istanze stanno tutte nello slot «numbers» di .level-range, che e' un atom NON pubblicato.

NOMI DEI LAYER (04/09). Il pallino giallo e' il ::before del kit: 26×26 assoluto, top 0, centrato, e NON occupa spazio nel flusso.

MISURA 07/09 (DOM di gamma, quattro larghezze). Ancora: «ul.level-range.list-inline » li.level-value » span», core.css:10954-10992 e :13464-13470.
· li: display inline-block, padding-y 0 (l'altezza 24 e' la line-height), padding-x 8 da sm e 3 a xs — .active 8 da sm e 5 a xs.
· testo 16/24, peso 400 di default e 600 su .active.
· il pallino giallo e' un ::before ASSOLUTO 26x26 #eedc00 raggio 16: non occupa spazio.
· la voce HUGGA il proprio glifo: nel kit vale 16+glifo da sm (23,44 · 25,69 · 26,19 · 26,66 · 25,73 · 25,98 · 25,14 per le cifre 1..7) e 6+glifo a xs, 10+glifo se attiva.
⚠ Prima del 07/09 le due varianti erano FIXED con padding-y 2: larghezza piatta 24 che non derivava dal glifo. Non rimetterle FIXED.
⚠ Residuo dichiarato: Figma arrotonda in su la scatola di ogni TEXT, quindi ogni voce esce fino a 0,9px piu' larga del kit — su sette voci ~3px sulla riga.

## .media-detailed-image-vertical — `8750:12957`

Asset media interno usato dalla relativa composizione Card. Non è un componente pubblico autonomo. [kit] .panel-cards-detailed-bg .picture-wrap.picture-wrap-left — core.css:9240-9251 (298px, 200px in mode-stretch). Markup: cards-detailed-bg-01.html/-02.html/-03.html. Nome nello showcase: 'Cards Detailed-BG' (ui-elements-cards.shtml:677). Il focus (top/center/bottom) e' un dettaglio di crop, non ha una classe propria nel kit. Confermato da fonte 8 (code-connect/containment/card-detailed-bg.figma.ts): usato dal set padre sulle varianti lg/md/sm, mentre 'wide' copre lo xs.

SPECIFICA ASSET — fonte ASSET-GRAFICI.md (lug-26; applicata il 09/08/2026).
Card Detailed BG, consegna verticale. Asset 310×500 minimo @1x, focus 291×258; la creatività è scoperta dal contenuto. L'ancoraggio del focus è un parametro di consegna: alto (default), centro o basso. WebP @2x, sRGB.

NOME (02/09).

ASSET (05/09). I quattro riquadri portano «bancoposta/cards-detailed-bg-01a@2x» (620x1000, reso 310x500), preso dalla scheda gia' presente nella page Asset: la cascata si chiude al SECONDO gradino.

⚠ LA CARTELLA FA PARTE DELL'IDENTITA', e «generic/» per questo asset NON ESISTE. Misurato nel kit: «cards-detailed-bg-01a» sta in «bancoposta/» (con l'@2x) e in «postepay/» (solo 1x), e in «generic/» non c'e' nessun «cards-detailed-bg». Scelto «bancoposta/» perche' e' la maggioranza: quattro include su cinque contro uno (-02, postepay).

PERCHE' IL FILL E' «FILL» E NON «CROP». Il riquadro e' 310x500, cioe' il rapporto esatto dell'asset (0,62): «FILL» non ritaglia niente, e a ritagliare e' la VARIANTE, che e' una finestra 298x264 con clipsContent sul riquadro spostato in y (0 / -118 / -236). E' li' che vive l'asse «focus».

## card-trendy-single — `454:4286`

Card trendy (.panel-cards-trendy, core.css:9464-9505): fondo #e2e2e6, dark #00297a (component/card/dark-surface), min-height 360 costante, nessuna media query; immagine assoluta in basso a destra.

SFONDO — misurato dal DOM su home a 414·768·992·1334, e non ri-derivare:
• asset 1138×1138 (ASSET-GRAFICI.md p.53), background-size: auto → MAI scalato;
• background-position: 100% 100% → ancorato in BASSO A DESTRA;
• background-origin: padding-box + border 1px trasparente su 4 lati + box-sizing: border-box → l'inchiostro sta 1px DENTRO la card a destra e in basso, e il 1px di bordo lo dipinge il background-color. In Figma: bg-wrap 1138×1138 ABSOLUTE, vincolo MAX/MAX, x = W−1−1138, y = H−1−1138.
• Conseguenza: a lg (card 1140) l'immagine si vede intera; a md/sm/xs la card è più stretta di 1138 e il kit taglia a SINISTRA 199 / 419 / 749 px.

⚠ 1140 NON è la misura dell'asset: è la larghezza della card a lg. Portare il carrier a 1140 lo scala dell'0,18 % e gli fa coprire il bordo.
⚠ La focus area è in BASSO A DESTRA, non a sinistra: p.53 del documento agenzia lo scrive «basso sx» ma disegna il rettangolo 334×360 a filo dell'angolo in basso a destra, ed è il disegno ad avere ragione. Refuso registrato in CENSIMENTO.md §14.

NOME (02/09). Prefisso «card-».

[06/09] MORSETTO DOCUMENTATO — maxWidth: 520 su .media-trendy-subject. Nel kit il tetto e' dichiarato sull'ALTEZZA: `.panel-cards-trendy .picture-wrap picture img { max-height: 360px }` (core.css:9499), e 520 e' la larghezza che ne consegue col rapporto dell'asset (520/360 = 1,4444). Misurato dal DOM su home: il soggetto rende 387,98 · 346 · 455,98 · 520 alle quattro bande e tocca il tetto solo da md-lg — quindi il morsetto MORDE e porta il layout: non si toglie.

## card-trendy-stretch — `18462:11633`

Card trendy stretch. Variante stretch con immagine sotto.
CSS: .panel-cards-trendy.mode-stretch — .picture-wrap posizionata relativamente, centrata.
Showcase: includes-da/object/cards-trendy-02.html
SFONDO, focus area e morsetto: identici a card-trendy-single (v. sopra).
NOME (02/09). Prefisso «card-».

## .media-trendy-background — `18462:11680`

Asset media interno. [kit] .panel-cards-trendy / .panel-cards-trendy.mode-dark — core.css:9464,9477 (chiaro = default, scuro = #00297a). Markup: cards-trendy-01/-02/-03.html, incluso da home.shtml:348-369. Nome nello showcase: 'Cards Trendy (singola)' / 'Cards Trendy (Stretch mode)' (ui-elements-cards.shtml:916,957).

SPECIFICA ASSET — fonte ASSET-GRAFICI.md (lug-26).
Card Trendy, background. Asset 1138×1138 @1x, focus basso-sx 334×360. Testo e CTA vivono sul background: deve garantire contrasto 4,5:1 con i soli colori testo ammessi #1A1C1E e #FFFFFF. Resta aperta nel documento la consegna senza @2x, anomala rispetto alle altre famiglie.
Focus area 334×360 in BASSO A DESTRA, a filo dell'angolo.

NOME (02/09).
NOMI DEI LAYER (04/09). L'asset e' 1138×1138 e nel kit non viene MAI scalato.
SENZA AUTO-LAYOUT DI PROPOSITO (12/09). Il modello e una POSIZIONE: il segnaposto tiene la proporzione col frame (SCALE/SCALE) e la nota di specifica resta ancorata all angolo in basso a destra (MAX/MAX).

## card-default_call — `633:9270`

Card con numero verde: .panel.panel-cards.panel-cards-default.panel-cards-default-call (core.css:9456-9461).

LARGHEZZA — misurata dal DOM su assistenza-chiamaci.shtml a 7 larghezze: la card rende 351 · 390 · 720 · 940 · 940 · 1140 · 1140, cioe' il CONTENUTO di col-xs-12, e a xs e' fluida. Quindi e' FILL della colonna che la ospita, con un tetto alla larghezza del container.
L'08/08 e' stato tolto il pin: minWidth e maxWidth legavano ENTRAMBI tech/container/inner-{min,max}-width, che da sm in su risolvono allo stesso numero. Con min uguale a max la card non era collocabile in nessuna colonna piu' stretta del container. Tolto il solo minWidth: le 4 istanze vive rendono 1140 prima e dopo.

TIPOGRAFIA — domanda chiusa. La descrizione precedente diceva «component/card/call/number/font-size dice 24 a lg: riga kit non trovata». Misurato: a.callnumber-elem rende 20/28 peso 600 a tutte e sette le larghezze, e il token vale gia' 20 ai quattro modi.

📐 Espone solo `title`: il numero, l'orario e la seconda scheda contatto non hanno property.

@ancora sel=".panel.panel-cards.panel-cards-default.panel-cards-default-call" pagina="/pages/posteit-area/assistenza/assistenza-chiamaci.shtml" css="core.css:9456-9461"

SPECIFICA ASSET: questa famiglia non è tra i componenti con specifica in ASSET-GRAFICI.md. Il main usa un segnaposto di ruolo «illustrazione».
NOME (02/09). Il ramo si chiamava «simple/»; prefisso «card-».

## .offer-box — `8827:10724`

Atomo per il confronto tra un valore precedente e un valore di offerta (.offer-box, core.css:11576 — inline-block, padding 8/16, raggio 8, line-height 20, vertical-align: middle).

type=previous-offer e' il markup «del» di cards-comparison-01.html: due righe 16/20 BARRATE (il line-through di default del «del»), fondo bianco (:11591) → box 56.
type=offer ha la prima riga a 24/30 grassetto (.offer-box.offer-value span, :11618) e la seconda a 16/20 → box 66; fondo #f2f8ff.
Le due scatole sono DIVERSE apposta: nel kit stanno su una riga inline la cui line box misura 74, con la piu' bassa centrata (dy 5) — in Figma counterAxisAlignItems: CENTER + paddingBottom 8 sul contenitore da' gli stessi 74.

[pubblicazione] Nome CON punto iniziale: 0 istanze autorate in pagina contro 229 ereditate. Censimento del 02/09.
NOME (02/09).

## card-service — `15239:116013`

[kit] .panel.panel-cards.panel-cards-service (myp.css:19-58; banda xs :96-107) — la card della dashboard MyPoste. Markup: myposte/index.shtml, blocco #content-main «Il mondo Poste», DIECI istanze; e l unica pagina del kit che usa questa classe.

Un asse solo, il TONO: bg-yellow (6 card su 10) contro fondo bianco (4). Tutto il resto risponde al breakpoint per MODO, non per variante — icona 32/48 e trasparente a xs, min-height 0/168, corpo del titolo 16/20, margine del corpo 8/16.

Superficie: la ricetta del file (stroke INSIDE + strokesIncludedInLayout, semantic/elevation/responsive/border-color, stile elevation/responsive), che qui combacia col kit alla cifra. Cambiano solo il fondo (per tono) e il raggio, che e 12 e sta fuori dalla scala del file.

Il contenuto del corpo e uno SLOT perche e editoriale: cinque card portano un .box-rack.box-summary col saldo, cinque hanno il corpo vuoto.

— corpo a SLOT (21/08) —
Il corpo del riepilogo e' uno SLOT «Campi», non piu' cinque property. Il kit ne mette UNO o DUE .form-group secondo la card. Tolte «has second field», «label 1», «valore 1», «label 2», «valore 2»: 9 property → 6.
Il box e' il nodo che DIPINGE (fill #FFF47E, raggio 16, padding 16) e lo slot porta il gap 8 di .row.gx-2. «has summary» resta: e' una presenza, non contenuto.

⚠ TRE COSE DA SAPERE PRIMA DI RIFARLO
1. createSlot() restituisce un nodo con layoutMode NONE, e un nodo senza auto-layout NON hugga.
2. Figma VIETA componentPropertyReferences su un figlio di slot.
3. createSlot() genera un id di property nuovo a ogni chiamata, quindi il set espone DUE «Campi», uno per variante.

EQUALIZZAZIONE DELLE ETICHETTE. Dove i campi sono due, equalizeCycle('.equalize-wrap', '.obj-wrap') con equalize-forced pareggia le due .label-like ANCHE a xs. In Figma: campo corto a FILL verticale, etichetta a FILL verticale, campo alto lasciato HUG perche' e' lui a dettare la misura. Sta sull'istanza, non sulla famiglia.

NOME (02/09). Prefisso «card-».

⚠ 02/09 — richiesta «di default queste card dovrebbero essere espanse»: MISURATA E NON APPLICATA. Portando il default a true, le cinque card senza riepilogo di myposte-index crescono di 100 ciascuna (pagina xs 5411,64 → 5911,64) e NON si riportano indietro: l'override esplicito «false» si scrive, la property risolve false e il nodo del riepilogo e' spento, ma la SCATOLA dell'istanza resta a 214. Il default resta false finche' non si trova la leva che sblocca le istanze. Il valore desiderato e' true.

## card-posteid-data — `15560:5337`

Pannello dati PosteID in 8 varianti: kind=organization|operator × breakpoint=xs|sm|md|lg. Composizione viva di Card/simple, box-message/default/small, summary/field e button/text/default; misure e contenuti allineati a posteid.shtml.

@ancora sel=".panel.panel-cards.panel-cards-default" pagina="/pages/posteit-area/iniziative/posteid/posteid.shtml" righe="122-260"
[kit] Le due card stanno nella stessa div.row.equalize-group.equalize-group-1: organizzazione in col-sm-12 col-md-7, operatore in col-sm-12 col-md-5. Dentro, .box-messages.box-messages-small.box-success.mb-2 e i valori come p.form-control-static.overflow-break-word.fw-semibold.
⚠ doEqualize le pareggia da sm in su scrivendo min-height pari al massimo delle altezze NATURALI, e poi il titolo Operatore rifluisce: il kit rende quindi DUE card disuguali (369/374,59 a sm e lg, 393/398,59 a md) e a xs, dove l'equalizzazione e' spenta, 584,59/433,59. Non e' un difetto: e' la resa finale della pagina.

NOME (02/09). Prefisso «card-».

## card-wizard — `6283:102526`

Card wizard — .panel-cards-wizard (ui-elements-cards.shtml «Cards Wizard», include object/cards-wizard-01.html) e le tre card del drawer Assistenza (right-side-offcanvas.html, che le compone con .panel-cards-basic).

ASSE variant: default = .panel-cards-wizard con .panel-wrap a padding 16 (xs) / 24 (sm+); basic = .panel-cards-basic, che azzera quel padding (core.css:9048).

LA COLONNA IMMAGINE È PROPORZIONALE, E FIGMA NON SA ESPRIMERE UNA PROPORZIONE.
Nel kit è col-xs-5 col-sm-4, cioè box = riga × 5/12 a xs e × 4/12 da sm, contenuto = box − 24 di gutter; e riga = larghezza della card − 2×padding del wrap + 24. Misurato dal DOM su due consumatori × tre bande:
  drawer (basic) 342 → riga 366 → box 152,5 → img 128,47   |   428 → 452 → 150,67 → 126,64
  demo (default) 390 → 382 → 158,33 → 134,31   |   472 → 448 → 148,66 → 124,63   |   558 → 534 → 177,33 → 153,30
Figma divide lo spazio libero fra i figli FILL in parti UGUALI, quindi la proporzione non è esprimibile: il carrier è una LARGHEZZA FISSA per variante e per modo. Chi cambia la larghezza della card deve RICALCOLARLA con la formula.

Valori: default 146 (xs) e 106,67 (sm); basic 128,5 e 126,67, calibrati sul drawer.
La riga porta itemSpacing 24 = il gutter, quindi il contenuto è derivato: card − 24 − immagine. A 342 esce 189,5.

⚠ L'ALTEZZA dell'immagine la detta il RAPPORTO DELL'ASSET, non il breakpoint: nel drawer le tre card danno 90,86 / 77,09 / 77,09 a xs con la stessa larghezza, perché ico-cloud-chatbot ha rapporto 1,414 e gli altri due 1,667. Il segnaposto qui tiene 1,667.

Corretto il 28/08: la colonna era 159 (xs) → 121 (sm), cioè un'immagine che RIMPICCIOLIVA di 38px dove il kit la tiene quasi ferma, e la riga non aveva il gutter (234+159 = 393 dentro 382, cioè sbordava).

NOME (02/09). Prefisso «card-».

## card-comparison — `389:2257`

[kit] .panel-cards-comparison — core.css:9391. .offer-box — core.css:11576-11618. Markup: includes-da/object/cards-comparison-01.html. Disegna la card di confronto prezzo con due offer-box, lista list-check e coppia di bottoni primary/text.

@ancora sel=".panel.panel-cards.panel-cards-picture.panel-cards-comparison.mode-center" pagina="/pages/posteit/scheda-default.shtml"
(verificato il 06/08: 11 resi, 1 firma, tag div.)

SPECIFICA ASSET — ASSET-GRAFICI.md (lug-26). Card Comparison. Un asset 743×195 @1x, focus centro 274×195 @ X235 Y0. Non scala ed è sempre progettato in relazione alle card contigue; la coerenza dei soggetti è un vincolo della coppia. WebP @2x, sRGB.

NOME (02/09). Prefisso «card-».

## card-default_news — `8847:27602`

Ricetta editoriale per contenuti news costruita sulla Card base. [kit] .panel-cards.panel-cards-basic.panel-cards-default-news — core.css:9038 + 8999. Markup: includes-da/object/cards-default-news.html. Nome nello showcase: 'Cards News' (ui-elements-cards.shtml:877). Il testo verbatim '17 Ottobre 2022' compare identico nel nodo Figma.

@ancora sel=".panel.panel-cards.panel-cards-basic.panel-cards-default.panel-cards-default-news" pagina="/pages/posteit/brand.shtml"
(verificato il 06/08: 7 resi, 1 firma, tag div.)

NOME (02/09). Il ramo si chiamava «simple/»; prefisso «card-».

## card-appointment-office — `8775:196883`

Card appuntamento in ufficio postale — includes-da/object/cards-default-appuntamento-up.html, .panel.panel-cards.panel-cards-default.panel-cards-default-up.

Altezze del kit: 315 a xs (l'etichetta va su 2 righe e l'indirizzo su 3), 275 da sm.

STRUTTURA (misurata dal DOM su appuntamenti-home, 4 larghezze):
`wrap` (padding component/card/default/panel-padding, gap 0 — nel kit fra heading, body e footer NON c'e' spazio)
 · panel-heading = .panel-heading-subinfo (+ mb-4 come suo paddingBottom) + .border-xs-bottom.pb-2 (36 + 8 + 1 di bordo = 45, strokeAlign INSIDE e strokesIncludedInLayout)
 · p = .panel-body: paddingTop 24 (il mt-4) e paddingBottom 8 (il mt-2 del .btn-container)
   · cards-content porta l'equalizzazione .equalize-3 come minHeight = component/card/appointment/content-min-height (0 a xs — a xs doEqualize e' SPENTA — 56 da sm)
 · button-group/default: paddingTop 8 e paddingBottom component/button/group/margin (8 solo a xs).

Il tag / il badge sono span.abs.abs-top.abs-right, cioe' ASSOLUTI: non alzano la riga. Modellarli in flusso faceva 108 invece di 93.
La cella col-xs-7 col-md-8 e' larga component/card/appointment/col-7-width: e' quella larghezza a decidere se il testo va a capo.

@ancora sel=".panel.panel-cards.panel-cards-default.panel-cards-default-up" markup="includes-da/object/cards-default-appuntamento-up.html" pagina="/pages/posteit-area/appuntamenti/appuntamenti-home.shtml"
⚠ `panel-cards-default-up` non ha nessuna regola CSS in tutto il kit: e' una classe di solo markup, e la resa e' quella di .panel-cards-default.

NOME (02/09). Prefisso «card-».

## card-appointment-consultant — `18462:11732`

Card appuntamento col consulente — includes-da/object/cards-default-appuntamento-consulente.html, stesse classi della gemella office.

Altezze del kit: 267 a xs, 275 da sm (equalizzata con la gemella).

Il badge e' un EQUIVALENTE di libreria: il kit ha ico-consulente.png col cerchio GIALLO, e il set Badge-80x80/Info/Consulente offre solo Default/Grigio/Rosso/Verde/Viola. Scelta dichiarata nel nome del nodo, voce aperta in SEGNALAZIONE-LIBRARY.md.

STRUTTURA: identica a card-appointment-office (v. sopra).
⚠ `panel-cards-default-up` non ha nessuna regola CSS.
NOME (02/09). Prefisso «card-».

## .posteid-logo-spid — `18462:11807`

[kit] logo-spid.png, 72×35 — posteid.shtml:275-277

## .level-range — `10593:23900`

[kit] ul.level-range (core.css 10954-10989; markup cards-detailed-levelrange-01.html:31-39 — scala 1..7, attivo il 4).
ATOM: la scala di livelli vive SEMPRE dentro «.advantage-detail-spec-contenitore» type=level, mai composta in pagina — misurato il 02/09 su 5 istanze su 5. Slot «numbers» con istanze di .level-range-value.
⚠ Anche il valore e' un ATOM, e la ragione e' la raggiungibilita': il suo slot appartiene a un componente non pubblicato.

NOMI DEI LAYER (04/09). Il pallino giallo delle voci e' il ::before del kit: 26×26 assoluto, top 0, centrato.

MISURA 07/09 (DOM di gamma). Ancora: «ul class="level-range list-inline"», core.css:10954-10957.
· il gap fra due voci e' il WHITESPACE INLINE fra due «li» inline-block: 4,5 a Inter 16 — legato a measure/inline-space.
· la «ul» e' inline-block con margin 8/0/0/-5 (il -5 e' .list-inline di Bootstrap) e va a capo quando le voci non entrano: a 768 il kit la rende su DUE righe (h 48), altrove su una (h 24).
⚠ LO SLOT «numbers» DEVE RESTARE FILL. Portandolo a HUG il 07/09 la lista ha smesso di stringersi sulla colonna e quindi di andare a capo: gamma sm e' scesa da 3604 a 3588.
· la larghezza 1300 della main e' una misura di AUTORAZIONE, senza ancora nel kit.

## .media-detailed-image-wide — `18462:11487`

Asset media interno. [kit] .panel-cards-detailed-bg .picture-wrap.picture-wrap-left in collasso mobile — core.css:13194-13201 (float:none, width:100%, height:275px: da colonna verticale a fascia orizzontale piena sotto i 768px). Markup: cards-detailed-bg-01.html (stesso include, mobile). Nessuna classe dedicata 'wide' nel kit: e' lo stesso .picture-wrap-left dentro una media query. Confermato da fonte 8.

SPECIFICA ASSET — ASSET-GRAFICI.md (lug-26). Card Detailed BG, consegna estesa. Asset 743×285 @1x, focus centro 334×275 @ X204 Y0. Non scala. WebP @2x, sRGB.

NOME (02/09).

## .media-trendy-subject — `8847:24224`

Asset media interno. [kit] .panel-cards-trendy .picture-wrap picture img — core.css:9499 (max-height 360px). Markup: cards-trendy-01.html, incluso da home.shtml:348 e ui-elements-cards.shtml:927.

@ancora sel=".cards-wrap.picture-wrap" pagina="/pages/posteit/scheda-default.shtml"
(verificato il 06/08: 15 resi, 1 firma, tag div.)

SPECIFICA ASSET — ASSET-GRAFICI.md (lug-26). Card Trendy, soggetto. Asset 520×360 @1x, area focus n/a. Preferire soggetti scontornati; non tagliare lateralmente o in alto per evitare discontinuità con il background. WebP @2x, sRGB.

NOME (02/09).

## banner-campaign — `3416:10480`

[kit] .campaign-alfa — core.css:6777 (superficie), :6801 (.campaign-scroll: max-height 362 e overflow: initial), :7183 e :7191 per xs. Markup: includes-da/object/pills-campaign-alfa-0N.html.

STRUTTURA. La variante e' un guscio che NON dipinge e NON ritaglia; a dipingere e a ritagliare e' il nodo `panel`, che porta la ricetta della superficie. Il guscio esiste per una ragione sola: i puntini del carosello stanno 15px SOTTO il pannello, e nel kit possono uscire perche' .campaign-scroll ha overflow: initial. Se la superficie stesse sul guscio, o i puntini sarebbero tagliati o — togliendo il ritaglio — l'ombra del pannello si indebolirebbe (un frame con clipsContent:false rende la PROPRIA ombra come se lo spread fosse 0).

CAROSELLO. `has carousel` accende INSIEME le frecce (dentro il pannello, in basso a destra) e i puntini (slick-dots, fuori dal pannello). Nel kit i due vanno sempre insieme: e' la classe campaign-scroll a produrli entrambi, e le campagne senza quella classe (pills-campaign-alfa-00 e -02) non hanno ne' frecce ne' puntini.

PUNTINI, misurati dal DOM su landing a 414·768·1024·1334: ul assoluta larga quanto il pannello, alta 24, top = fondo del pannello + 15, contenuto centrato; li con margine 0 8 (gap 16); il button dentro e' una pillola alta 13,19 e raggio 13,2 — 28 di larghezza per la slide corrente (fondo e bordo #0047BB), 16 per le altre (fondo bianco, bordo #909194). Il bordo grigio resta LETTERALE.

SLIDE. Il contenuto della slide e' uno SLOT `Slide`. ⚠ Debito noto dell'API: createSlot() crea una property nuova per ogni variante, quindi il set dichiara OTTO property Slide.

IL CAROSELLO PORTA I SUOI 33, E NON LI PORTA PIU' LA PAGINA (07/09). Nel kit .campaign-alfa.campaign-scroll e' uno slider slick con i puntini, quindi prende il margin-bottom: 32 di .slick-slider.slick-dotted (accessible-slick-theme.css:39) e gli si somma la riga .campaign-alfa-controls, alta 1. Tutt'e due stanno DENTRO l'include, cioe' dentro questo componente: il gap 32 della radice e' il margine, e il nodo .campaign-alfa-controls e' la riga, accesa dalla stessa BOOLEAN «has carousel».
⚠ I puntini sono ABSOLUTE e stanno 15 SOTTO IL PANNELLO: il loro vincolo verticale e' MIN apposta.
⚠ Prima del 07/09 quei 33 erano un paddingBottom scritto a mano sul primo antenato di pagina, con la ragione nel NOME del nodo, e la posizione dell'antenato cambiava da pagina a pagina: 28 istanze, sei catene.

## banner-campaign-slide — `14381:122266`

BUILDING BLOCK · va in uno SLOT.

[kit] una slide di .campaign-alfa: la colonna immagine e la colonna testo. Nel kit e' un figlio di .slick-track, quindi frecce e puntini NON ne fanno parte. `position` decide da che lato sta l'immagine (.campaign-alfa-left / -right, core.css:6806-6829); `breakpoint` porta le misure della colonna immagine (350·456·500 da sm, a tutta banda a xs, dove la colonna sta SOPRA il testo).

Si usa dentro lo SLOT Slide di banner-campagna: una slide per istanza.
⚠ A xs il segnaposto dell'immagine non ha il rettangolo «SPECIFICA FOCUS», quindi li' mostra-specifica e' inerte.

NOME (02/09). Il secondo segmento nomina la FAMIGLIA a cui il pezzo appartiene.

## carousel-services — `3514:50248`

[kit] .slick-scroll + .slick-scroll-items-evidence — carosello «Operazioni veloci».
Le tre varianti partizionano il NUMERO di voci visibili nel .slick-list (4 · 6 · 8), non la loro misura: la larghezza della voce e' una variabile per modo (component/carousel/servizio/item-width = 119 · 122 · 119 · 144), perche' md e lg divergono dentro la stessa variante.
Le voci sono ADIACENTI (gap 0): a lg stanno a x 93 · 237 · 381, passo 144. Il contenitore RITAGLIA — .slick-list e' con «main» l'unico contenitore del kit che lo fa.
Altezza 164 = 4 (margin-top di .keybtn) + 144 (altezza FORZATA dall'equalizzazione JS, equalize-forced) + 4 + 8 (margin-bottom del «p») + 4. Il padding-top porta anche il margin-top di .row-space (16 · 16 · 24 · 24).
Le dieci voci del markup sono identiche su carte, conti e myposte-index; le icone sono quattro ico-generic-* che ciclano, sostituite da equivalenti di libreria dichiarate nel nome di ogni nodo.

FRECCE AGGIUNTE IL 19/08 (rilievo utente: «mancano le frecce del carousel»). slick le inietta a runtime su OGNI carosello. Struttura rifatta come nel kit: la variante NON ritaglia piu' — il ritaglio e' sceso sul figlio slick-list — e la coppia .atoms/carousel-arrows active=next (80x36) sta ABSOLUTE con vincolo MAX/MIN, fuori dal box, sopra a destra.
Rientro dal bordo destro: 36 a sm·md·lg, 12 a xs (a xs questa famiglia modella la scatola del CONTENUTO e non quella della riga).
Scarto verticale dal top: -45 · -45 · -37 · -47. Le varianti xs e sm lo ancorano direttamente; md-lg ancora a -47 e scende col paddingTop legato a component/carousel/servizi/arrows-offset-top (core.css:14459, top:-53 da 1200).
Verificato sulle quattro bande di carte: x resa 310 · 652 · 890 · 1145, il kit al pixel.
[pista] La .slick-list e' larga quanto la SCATOLA del .container (414 · 744 · 964 · 1164), non quanto il suo contenuto: nel kit ci arriva col margin: 0 -12 della .row. In Figma il portatore e' il clamp legato a tech/grid/width/container/col-12, e l'eccedenza va ripartita sui due lati (counterAxisAlignItems: CENTER): allineata a MIN sborda tutta a destra e le frecce escono dal viewport — era il difetto a md, 200px.

[pin del modo, 28/08] La variante md-lg NON pinna nessun modo di Responsive: copre DUE bande in cui la pista ha larghezze diverse (964 a md, 1164 a lg). Col pin a lg risolveva 1164 anche a md, e le cinque istanze di md sbordavano di 200px con l'altezza giusta. Costo dichiarato: sulla tela la variante rende al modo di default (xs). ⚠ La tela del SET porta paddingTop 45 = 16 di sample tray + 29 di inchiostro: le frecce sono ABSOLUTE a y=-45.

## carousel-services-item — `16317:4312`

BUILDING BLOCK · va in uno SLOT.

[kit] .keybtn / .keybtn.keybtn-large — core.css:12469, :12483, :12493. Markup: home, myposte/index, bpol/conti, bpol/carte (tutte .keybtn-large) e brand (10 large + 3 nude).

GEOMETRIA, misurata dal DOM su home alle quattro bande: .keybtn rende 144 a 414 · 768 · 1024 · 1334 — il wrap vale 120 con l'etichetta su una riga e 140 su due, e a pareggiarli e' doEqualize. Composizione: padding-top 4 del .keybtn + [icona + gap + etichetta + 8] del wrap, dove icona + gap = 92 costante:
| size | classe | background-size | gap | ancora |
| large | .keybtn.keybtn-large | 80 | 12 | core.css:12502 |
| default | .keybtn | 64 | 28 | core.css:12493 |
Il totale non cambia fra le due forme. ⚠ .keybtn-extralarge (108) NON e' modellata: e' CSS morto.

Etichetta: component/carousel/servizio/label (14/20 Semi Bold, core.css:12469). ⚠ Portava component/button/label/xs (14/30), che faceva 168 invece di 144 — e il difetto era invisibile perche' le 35 istanze avevano la geometria STANTIA a 144.

STATI (sonda_stati.mjs --su='.keybtn'):
- hover: etichetta #4270E4 + underline; compare l'anello di .keybtn-wrap::after, bordo 1px #4270E4, opacity 0→1, centrato, DIETRO l'icona. Misura 88 su -large e 72 sulla forma nuda (core.css:12538 e :12547).
- :focus rende come :hover piu' l'anello globale.
- :active non cambia nulla.
⚠ Le 3 occorrenze nude del kit stanno tutte su brand e nel file non risultano istanze: quando si troveranno, vanno portate a size=default.

[pubblicazione] Nome SENZA punto iniziale. [tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.
NOME (02/09). Il secondo segmento nomina la FAMIGLIA.

## carousel-dot — `14378:122149`

BUILDING BLOCK · l'utente lo inserisce negli SLOT. Pubblicato: il nome NON comincia col punto.

[tier 10/09 — DECISIONE DELL'UTENTE: «vince il criterio scritto»] Il criterio di CLAUDE.md e' «e' figlio diretto di uno SLOT, oppure e' composto direttamente in pagina?». Misurato sulle 204 bande: 140 istanze autorate, TUTTE figlie dirette dello SLOT «Dots». Quindi building block.

⚠ QUESTA E' LA TERZA VOLTA CHE IL TIER CAMBIA, e le altre due sono nominate qui invece che sovrascritte in silenzio: il 28/08 «PUBBLICO, il punto e' stato tolto»; il 02/09 «riclassificato da atom a BUILDING BLOCK»; il 09/09 «dovrebbe essere un atom» (richiesta esplicita), che il 10/09 e' stata revocata dall'utente stesso in favore del criterio scritto. Una decisione che cambia senza che le precedenti siano nominate e' indistinguibile da una svista.

## .carousel-arrows — `6251:104558`

LA COPPIA di frecce del carosello: due istanze di .atoms/carousel-arrow a 8 di distanza (i centri distano 44), quindi 80x36.

Nel kit non stanno nel markup: le genera slick a runtime dentro .campaign-alfa (non in .campaign-arrows, che resta vuoto). Rientri misurati dal bordo del blocco: 17 a destra a xs, 25 da sm, 21 dal fondo — costanti alle quattro larghezze.

L'asse `active` dice QUALE delle due e' disabilitata: e' la combinazione, non lo stato del singolo bottone — quello vive sul componente figlio, con enabled/hover/disabled presi dal tema vendor (accessible-slick-theme.css:216-291).

RIFATTO IL 12/08. Prima la coppia misurava 66,4 con gap 16 perche' il bottone ERA l'anello (25,19) invece del bersaglio (36), e la variante active=both — 11 istanze su 14 — aveva bottoni 20x36 con due chevron VETTORIALI locali al posto delle istanze remote.

[pubblicazione] Nome CON punto iniziale. NOME (02/09). Raggruppato per tipologia.

## .carousel-arrow — `13465:5144`

[kit] .slick-prev / .slick-next / .slick-arrow — NON e' nel markup del kit: la inietta accessible-slick a runtime. Cercarla nei .shtml non da' nessun risultato, ed e' il motivo per cui questo componente e' rimasto senza ancora fino al 14/08.

FORMA INIETTATA: «button class="slick-prev" type="button"»«span class="slick-prev-icon" aria-hidden="true"»«/span»«span class="slick-sr-only"»Previous«/span»«/button». Due span: il glifo, nascosto agli assistivi, e il testo che lo sostituisce per loro.

MISURE DAL DOM (sonda_asse.mjs su home.shtml, 375·768·992·1200): bottone 36x36, padding 0, margin 0, nessun fondo e nessun bordo dichiarati; raggio 36 (cerchio) TRANNE la prima coppia a 375, dove e' 4; glifo = ::before dello span, 25,19x25,19 con raggio 16. Il numero di frecce rese CALA con la larghezza — 10 a 375, 8 a 768, 6 a 992 e 1200.

CHIUSO il 14/08 — il raggio 4 non e' un residuo ne' un asse mancante: e' UN'ALTRA FRECCIA. `.campaign-alfa .slick-arrow` rende 2 esemplari a TUTTE le bande con raggio 36; `#content-abstract-hero .slick-arrow` ne rende 2 SOLO a 375, con raggio 4. L'hero sovrascrive la freccia generica (core.css:7131-7135): fondo transparent, border-radius .25rem, e il glifo non e' lo ::before ma un PNG (ico-campaign-arrow.png, core.css:7138-7152). Questo componente modella la freccia GENERICA.

DIFETTI DEL KIT da segnalare: slick-disabled spegne il glifo ma lascia il bottone focalizzabile e premibile (niente disabled ne' aria-disabled); e il testo accessibile e' l'inglese di default del vendor su un sito in italiano.

[pubblicazione] Nome CON punto iniziale. NOME (02/09). Raggruppato per tipologia.

## hero-homepage-slide — `14384:5688`

BUILDING BLOCK · va in uno SLOT.

[kit] una slide del carosello hero (#content-abstract-hero .slick-slide): titolo, pillole di dettaglio, nota e CTA. Le frecce, il bottone di pausa e i puntini NON ne fanno parte — stanno sul contenitore hero-homepage.
`breakpoint` porta le misure del container (744 · 964 · 1164) e la forma a xs.

@ancora sel="#content-abstract-hero .hero-h-scroll .slick-slide" css="core.css:6997-7060" pagina="/pages/posteit/banner.shtml"
NOME (02/09). Il secondo segmento nomina la FAMIGLIA.

## carousel-b-item — `2885:36222`

BUILDING BLOCK · va in uno SLOT.

Puntino della barra di progresso del carosello hero del kit.
Ancora: #content-abstract-hero .slick-dots li button (core.css 7097-7106, 7356, 7394, 7456).

ATTENZIONE: la resa NON sta nel CSS. createHeroProg (poste-it.js 452-517) scrive stili INLINE su ogni puntino a ogni giro dell autoplay, e l inline vince sul foglio:
  inattivo → background #909194, border 1px #909194 (stopHeroProg)
  attivo   → border 1px #0047bb, background linear-gradient(90deg, #0047bb, N%, transparent N%)
Quindi l interno del puntino attivo oltre N% e TRASPARENTE, non bianco: sul hero passa la fotografia. N cresce di 1 ogni 80ms su 8000ms di autoplaySpeed.

completion modella i tre punti leggibili del continuo: empty (riposo, il kit riparte da 3%), partial (42%), full (100%). Il fatto che sia un asse VARIANTE e imposto dall API: la larghezza del nodo progress NON e sovrascrivibile su un istanza annidata.

hover e REALE ed e l unico stato che scavalca il gradiente: .slick-dots li button:hover porta background e border a #4270e4 !important (accessible-slick-theme.css 171-174), e l !important batte lo stile inline del JS.

Misure dal DOM e per campionamento pixel a scala 4 su home.shtml, 375/768/992/1200:
  xs   attivo 28 x 13,19 · inattivo 16 x 13,19
  sm   46 x 8 · md 46 x 6 · lg 46 x 8
  raggio 13,2 · passo fra puntini 62 (46 + 16 di margini 8+8)

COLLASSO DELL'ASSE breakpoint (28/08): 15 varianti → 5. L'asse non cambiava NIENTE della struttura e portava solo tre numeri, che ora sono variabili per modo:
  component/carousel/b-item/width-default      16 · 46 · 46 · 46
  component/carousel/b-item/width-active       28 · 46 · 46 · 46
  component/carousel/b-item/height           13,2 ·  8 ·  6 ·  8
  component/carousel/b-item/progress-partial 11,76 · 19,32 · 19,32 · 19,32
empty e' 1px costante a tutte le bande, full e' il 100 % e quindi FILL.

⚠ La partizione del kit e' NON CONTIGUA — xs | sm+lg | md — perche' il puntino e' dichiarato in tre blocchi chiusi (core.css 7356 · 7394 · 7456) e md sta in mezzo a due bande uguali. Come asse variante costringeva al nome sm-lg, che mente sull'ordine dei breakpoint; come variabile per modo e' esatta. E' la ragione principale del collasso.

[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK. NOME (02/09). Raggruppato per tipologia.

## .carousel-dots — `14378:122150`

[kit] ul.slick-dots del tema slick di default: fascia alta 24, larga quanto il contenitore, contenuto CENTRATO, li con margine 0 8 → gap 16. Va posata come strato ASSOLUTO — nel kit ul.slick-dots e' position: absolute SEMPRE. Ci sono DUE pose:

• CAMPAGNA (.campaign-alfa.campaign-scroll): vincolo MAX, 15px SOTTO il fondo del pannello. I puntini escono perche' quella classe ha overflow: initial (core.css:6801).
• CAROSELLO slick-h-scroll (le card di home, brand, myposte-index): i puntini stanno 8px sotto il fondo della scatola .slick-list. Invariante misurato 14 volte su 14: dots.y = slickList.y + slickList.h + 8. In Figma: la row row-space vale slickList.h + 16, quindi il fondo dei puntini sta 16px sopra il fondo della riga, cioe' vincolo MAX con y = row.height - 16 — e i puntini SBORDANO la riga di 8, come nel kit.

⚠ NON metterli in flusso. In flusso non possono sbordare, quindi o si perde l'8 di scarto o la riga cresce: fino al 28/08 quattordici istanze erano in flusso e rendevano i puntini 8px troppo in alto — con le altezze di pagina giuste. Difetto invisibile a tutti e tre i cancelli numerici.

Quanti puntini ci sono lo decide la pagina: il contenuto e' lo SLOT Dots.
🔓 PUBBLICO dal 28/08. NOME (02/09). Raggruppato per tipologia.

## .carousel-track — `19441:4986`

[kit] .slick-h-scroll .slick-list — la finestra che ritaglia un carosello a scorrimento orizzontale.

⚠ E' UN ELEMENTO DI RUNTIME. .slick-list non compare NEMMENO UNA VOLTA nel markup del kit: lo inietta slick sopra i figli della riga su cui e' inizializzato (poste-it.js:264). Nel sorgente le card sono figlie DIRETTE della riga.

ANCORA. accessible-slick-theme.css: .slick-list { overflow: hidden } — con «main» e' l'unico contenitore del kit che ritaglia. core.css:12694 aggiunge, dentro .slick-h-scroll, margin -8px -6px e padding 8px 6px 15px 6px, senza media query.

LA RICETTA. In orizzontale la scatola vale contenuto + 36: 6 del vendor piu' i 12 di mezzo gutter della .col, per lato. Si esprime con l'istanza FIXED a «larghezza del genitore + 36» dentro un genitore con counterAxisAlignItems CENTER: la x esce -18 da se', a ogni banda. In verticale la scatola vale contenuto + 23 (8 sopra, 15 sotto).
⚠ LO SPAZIO OCCUPATO NEL FLUSSO E' contenuto + 7, NON + 23: il margin -8/-8 del vendor toglie 16, e Figma non ha margini negativi. La compensazione sta nel GENITORE.

LO SLOT. «Slides» porta gap 24 (il gutter della .col) e NON ritaglia: a ritagliare e' la radice, cosi' la slide successiva resta visibile per i 18px del padding. Quante slide e di quale famiglia lo decide la PAGINA: da 3 a 11 elementi, famiglie card-default-news, card-comparison, card-picture, card-picture-mosaic, card-bg-config-01-stretch, box-message-frame.

MIGRATI il 04/09 i 16 consumatori gia' nella ricetta canonica (home, index · MyPoste). Restano 14 piste di pagina in due ricette diverse — 0/18/0/18 su brand e home xs, 0/18/7/18 su a02 e scheda-default.

## .carousel-b — `6428:97579`

[kit] #content-abstract-hero .slick-dots-hero-progressive: la barra dei puntini della hero, con il bottone di pausa a sinistra. Quanti puntini ci sono lo decide la pagina — SLOT Dots con istanze di .atoms/carousel-b-item.
Non confondere con .atom/carousel-dot, che e' la pillola del tema slick di DEFAULT: quella non ha avanzamento e non cambia col breakpoint.

@ancora sel="#content-abstract-hero .slick-dots-hero-progressive" css="core.css:7076-7100" pagina="/pages/posteit/home.shtml"
NOME (02/09). Raggruppato per tipologia.
[08/09] Un solo componente per tutte le bande, con uno SLOT Dots. Le 22 istanze raggiungibili dalle pagine conservano dimensioni, resa e contenuti.

## list — `10725:209`

Componente pubblico per le famiglie CSS .list-bordered, .list-icon, .list-inline-basic, .list-applfunction, .list-check, .list-arrow e .list-file. Items è uno slot ripetibile; large/tailback/list-black restano modificatori documentati o proprietà dell'item.
[kit] Contenitori: gap 0 (check/arrow/arrow-large/bordered via padding item), file 17.6px (margin-bottom 1.1rem), bordered slot 18.4px (margin-top 1.15rem sopra il border).

@ancora sel=".list-bordered|.list-icon|.list-inline-basic|.list-applfunction|.list-check|.list-arrow|.list-file" css="core.css:10730-10960"
(.list-arrow li::before :10884-10895 e .list-check :10833-10856 sono ASSOLUTI e non occupano spazio: il rientro lo fa il padding della voce.)

NOME (02/09). «default» e RISERVATO all ancora; prima si chiamava «list/default».

Il gap fra le voci e' per FAMIGLIA: 0 su check · arrow · arrow-large (voci contigue, li padding 4/0/4/24) · 8 su inline · applfunction · 17,6 su file · icon (core.css:10757, sull'ultima 0) · 18,4 su bordered.

MISURA 07/09 — family=icon. Ancora: «ul class="list-icon"», core.css:11062-11145; consumatori: form-01.shtml:135-148 e right-side-offcanvas-profilo.html.
· «ul» padding 0; «li» con margin-bottom 1.1rem = 17,6 (l'ultimo 0), cioe' l'itemSpacing dello slot;
· la voce e' padding 3/0/3/0 con l'icona 24 e gap 11 (i 35 del padding-left del kit sono 24+11).
⚠ Le tre voci di default dello slot devono restare FILL in larghezza: erano FIXED 360 e ogni istanza piu' larga teneva le voci strette. Corretto il 07/09.
⚠ setProperties sui figli EREDITATI dello slot: si scrivono TUTTE le chiavi in una sola chiamata. Spezzandole, la scrittura successiva azzera le property di testo gia' scritte.

## list-item — `10725:95`

BUILDING BLOCK · va in uno SLOT.

family segue le classi CSS list-check, list-arrow, list-file, list-bordered, list-icon, list-inline-basic e list-applfunction. Hover esiste soltanto per arrow/file link; first/rest modella il separatore reale di list-bordered.
[kit] core.css 10821-11120. family=arrow: glifo 16px in area 24 (background-size 1rem), testo a 24px. family=arrow-large: glifo 24px, testo a 30px. Hover di arrow/file: underline come a:hover del kit; per file il colore resta enabled #0047BB. Quirk kit: .list-file li.list-file-pdf a:hover toglie l'underline (non modellato); pdf e doc usano la stessa icona 076a. bordered: ritmo 18.4px sopra e sotto il border-top #E2E2E6, first senza padding. Modificatore .list-tailback non modellato. .list-arrow.list-bordered non modellata: asse family singolo.

@ancora sel=".list-file-pdf" pagina="/pages/posteit/documentale.shtml"
(era `.block.note.fs-extrasmall`, che e' la NOTA da 12px dentro la voce, non la voce. Il difetto era dell'estrattore: il template usa la forma abbreviata `example,` invece di `example:`. Verificata il 06/08: 4 resi, 1 firma, tag li.)

🔓 PUBBLICO dal 28/08. Misurato sulle 50 schermate: da 2 a 10 voci per lista, su 83 slot.

DIVERGENZA DICHIARATA (18/09) — family=inline e family=applfunction sono HUG/HUG con il TEXT a WIDTH_AND_HEIGHT, dove le altre 15 varianti sono FIXED/HUG col Label a FILL/HEIGHT. Non e' un difetto: le altre modellano un `li` di blocco; queste due un `li` che NON prende la riga. Misurato sul DOM: .list-inline-basic li ha white-space: nowrap dentro un ul reso display: flex (core.css:10788) e allungando l'etichetta SI ALLARGA da 79,97 a 536,36 senza andare a capo; .list-applfunction li e' float: left con dentro un .btn (core.css:10811-10819). Chi ri-censisce i sizing non le uniformi alle sorelle.

## media — `11301:80983`

[kit] .media (core.css 9845-9862, markup pills-light-media-object-01).
Media object: icona a sinistra (media-left, padding-right 16) + corpo con h2 e paragrafo (gap 8 = margin-bottom kit). Margine sotto il media nel flusso: 24px (composizione). L'immagine è un segnaposto (nel kit è un PNG di contenuto 91×83). Il media-wizard NON è qui: è il set responsive media-wizard. Nota kit: h2 = 24/36/+0.16; heading/medium ha letter-spacing 0 (backlog tipografia).
[icona] img.media-object e' editoriale per consumatore: il kit usa ico-generic-business su home, ico-cloud-call-me e ico-cloud-risparmia-tempo su assistenza-chiamaci. Il default qui e' quello di home, reso 91×83. Gli asset non sono in library illustrazioni: stanno nella page Asset.

## media_wizard — `11760:2736`

Content-only media wizard. Owns message, optional CTA, responsive content layout, and illustration. Surface, padding, border, shadow, radius, and accent background belong to the main-pills wrapper.

@ancora sel=".media.media-wizard" pagina="/pages/posteit-area/assistenza/assistenza-recupero-credenziali.shtml"
(verificato il 06/08: 1 reso, 1 firma, tag div.)

## object-related — `11304:10483`

[kit] .object-related (core.css 10995-11030; markup object-related-01/02/03).
Teaser di contenuto correlato: freccia 20px (1.25rem, arrow-forward primary33) e testo rientrato a 24. heading=no (-01/-02): corpo linkato blu #0047BB, hover underline. heading=yes (-03): titolo h4.fs-medium 16/24 semibold linkato (stile component/object-related/heading) + corpo neutro non linkato. Il link kit è a blocco con radius 4 (focus), non modellato.

## table-responsive-viewport — `10695:83531`

PUBLIC COMPONENT · e questo il punto di ingresso della tabella: chi compone prende il viewport e ci mette «table» dentro, anche quando non scrolla.

it .table-responsive viewport. Contains one public Table in its slot, preserves intrinsic column width and horizontal scrolling, and exposes position=none|start|middle|end for the JS-managed 2px overflow indicators. This is not mobile reflow. Keyboard access to horizontal scroll is required.

@ancora sel=".table-wrap.table-responsive" pagina="/pages/posteit/approfondimento.shtml"
(verificato il 06/08: 2 resi, 1 firma, tag div.)

MISURATO 06/08 sul DOM (approfondimento.shtml, 375/768/992/1200, stati forzati a mano):
- a xs il wrapper ha 1px solid #DDDDDD sui QUATTRO lati e la tabella dentro ha bordo 0; da sm il wrapper non ha bordo e la tabella ha 1px #C6C6C9. La cornice non compare e non sparisce: PASSA dalla tabella al contenitore. Resa da 'viewport-frame', un frame ABSOLUTE a vincoli STRETCH con lo spessore legato a component/table/viewport/border-width (1 a xs, 0 da sm).
- l'indicatore 2px #E47701 SOSTITUISCE il grigio sul suo lato (start+end a 375 da' T/B grigi e R/L arancioni), non ci si somma.
- l'overflow e' uno STATO JS, non un breakpoint: a 768 la tabella non sborda e l'indicatore non c'e', ma forzando la classe compare identico a ogni larghezza (core.css 11796-11802).

[kit] .table-responsive (bootstrap.css:2450 — overflow-x auto sotto 768) piu' i due filetti di core.css:11796-11802. ⚠ I filetti sono STATO JS (poste-it.js:615). Markup: pills-light-genericform-table.html:18.

TIER INVERTITO il 16/09 (decisione dell utente, commento 1928562779). La misura lo sostiene: su 46 istanze di «table» le 40 composte in pagina stanno TUTTE dentro il viewport, e le 6 fuori sono dentro le main di libreria. Nessuno compone «table» nudo: la gerarchia dichiarata era il rovescio di quella usata.
[16/09] Il kit lo dice uno a uno: 13 «table» e 13 .table-wrap.table-responsive, nessuna tabella nuda. Dal 16/09 anche il DEFAULT dei due slot di figure-table porta un viewport.

## table — `10697:238`

BUILDING BLOCK · va in uno SLOT del viewport, non composto in pagina. Poste.it Table entry point. Optional Caption slot plus a multi-row Rows slot.

@ancora sel=".table" pagina="/pages/posteit/approfondimento.shtml"
(verificato il 06/08: 2 resi, 1 firma, tag table.)

NON SERVE UN ASSE BREAKPOINT. Il DOM da' bordo 0 a 375 e 1px #C6C6C9 da 768 sull'elemento ancorato, ma la regola e' di Bootstrap ('.table-responsive » .table-bordered { border: 0 }' dentro @media max-width:767px) e nella stessa media query il wrapper ACQUISTA border: 1px solid #ddd. La cornice passa dalla tabella al contenitore di scorrimento. Il modello sta quindi in table-responsive-viewport.

[kit] .table (core.css:11782 «margin:0»; celle :11858-11875 con padding 24 e line-height 1.5rem; th su fondo #f5f5f7 :11877; .thead-light :11883; .table-striped :11886; .table-hover :11890). Markup: pills-light-genericform-table.html.

[caption=none, 06/09] Terzo valore dell'asse «caption», nato per la tabella «poster»: nel kit quella tabella non ha nessun «caption» nativo — la didascalia e' una «figcaption» FUORI dalla tabella. Con «caption=bottom» e lo slot vuoto la scatola restava alta 64: uno slot d'istanza non si spegne, quindi la variante e' la sola forma onesta.
⚠ La variante e' nata da un clone di «caption=bottom», e clonare degrada lo SLOT in FRAME: ricostruito con createSlot(). Da qui il debito noto — il set dichiara ora piu' di una property «Rows».

CAPTION CHE SCORRE, comportamento VOLUTO (decisione dell utente, 12/09 - non correggere). Il «caption» e figlio del «table», quindi sta DENTRO il wrapper .table-responsive che ha overflow-x auto: e largo quanto la TABELLA (misurato a 414: 505,17 contro i 353 del viewport) e SCORRE con lei. Ne discende che il bordo arancione .table-overflow-end copre ANCHE la caption, ed e giusto. Chi vuole una didascalia FERMA usa la figcaption di figure-table.

TIER INVERTITO il 16/09 (v. table-responsive-viewport).

## figure-table — `10698:192`

Tabella dentro una figura, con la didascalia sotto. Si usa quando il dato ha bisogno di una fonte, di una nota o di un titolo che resti attaccato alla tabella anche se la pagina la sposta.
Due varianti: la didascalia sopra o sotto la tabella — nel kit la scelta e' della pagina, non del dato.

— Ancora e meccanica —
Figura con tabella e didascalia (figure.figure-table, core.css:11744-11765).
Il gap 24 e' il margin-bottom di .table-wrap (:11764), che vale sempre.
Il margin-top 24 (:11744-11752) e' CONTESTUALE — scatta solo se la figura segue h2/h3/h4/p — e entra o non entra nella scatola a seconda del box model:
  figure-table flex: i margini NON collassano, i 24 stanno DENTRO la figura → paddingTop 24 sull'istanza;
  figure-table block: i margini collassano fuori dal bordo alto → nessun paddingTop, lo porta il contenitore.
Su approfondimento le due figure sono una per tipo: 413 e 365 a lg con la stessa didascalia.

⚠ placement=top ha i figli come FRAME e non come SLOT: e' la firma della clonazione di una variante con slot. Da ricostruire.

FIGCAPTION FUORI DAL WRAPPER (12/09). La figcaption e figlia della .figure-table, non del .table-responsive: e larga quanto il viewport (356 a 414), NON scorre, e il bordo arancione non la copre. E l opposto del «caption» dentro il «table». Misurato: wrap 297,92 col bordo, figure 594,92, figcaption 297 fuori.

[16/09] I due slot hanno ora per default un table-responsive-viewport con dentro la tabella, non più la tabella nuda. Nel kit il «table» dentro una figure è SEMPRE avvolto da .table-wrap.table-responsive (righe 237, 357, 477, 515, 592 di pills-light-genericform-table.html). I sei consumatori vivi lo avevano già composto a mano: era il DEFAULT a contraddire il kit. Altezze invariate (372 e 393).

## table-row — `10663:13760`

BUILDING BLOCK · va in uno SLOT.

it standard tr for the Table Rows slot. Cells use 24px component padding and body medium styles; columns stay fixed on small viewports. type maps th/td semantics; advanced tables require scope, headers/id, colspan/rowspan and explicit grouping. state=hover documents opt-in .table-hover and uses neutral97.

[kit] «tr»/«th»/«td» di .table — core.css:11860-11893. Markup: pills-light-genericform-table.html, inclusa da ui-elements-form.shtml.

FONTE 8 (Code Connect): confermato. Precisazione: nel kit NON esiste nessuna classe sul «tr» per distinguere i type — la differenza sta nell'elemento cella («th scope=col» per header, «td» per data, «th scope=row»+«td» per row-header/footer); striped e' identico a data e lo zebrato lo fa .table-striped»tbody»tr:nth-of-type(2n+1) sul «table» genitore.

⚠ MORSETTI RIMOSSI (27/08) — non ri-aggiungerli. Ogni cella portava minHeight: 51, senza ancora e senza ragione scritta: 366 morsetti sui tre set. Il kit non dichiara NESSUN min-height sulle celle — padding: 24px + line-height: 1.5rem (core.css:11860-11870), quindi una cella con una riga di testo misura 72 e il pavimento a 51 non poteva mordere. Toccava solo il caso «cella vuota», dove avrebbe tenuto 51 contro i 48 del kit.

[pubblicazione] Nome SENZA punto iniziale. Censimento del 02/09.
[08/09] Cell 1–3 sono sempre presenti. Le proprietà show-cell-4/5/6 controllano le tre celle opzionali: nascondendole, la larghezza disponibile si distribuisce tra quelle visibili.

## table-row-cap — `13761:702`

BUILDING BLOCK · va in uno SLOT.

Identica a table-row columns=4 tranne che per le larghezze di colonna, legate a component/table/cap/col-{1,2,3}-width (la quarta resta FILL).

Esiste per un limite preciso: il kit non dichiara table-layout, quindi le colonne sono proporzionali al contenuto (27,42 / 33,52 / 19,05 / 20,00 %, costanti alle quattro bande = le larghezze intrinseche, contenuto + 48 di padding, somma 603,56). Figma divide lo spazio libero fra i figli FILL in parti uguali, e width/minWidth/maxWidth non si scrivono dentro un'istanza: l'unico carrier possibile e' una variabile per modo su una main. La main generica columns=4 ha 44 istanze su altre tabelle, quindi non poteva ospitarle.

@ancora sel=".main-pills .table.table-striped tr" pagina="/pages/posteit-area/cerca/cerca-risultati-luoghi.shtml"
⚠ MORSETTI RIMOSSI (27/08) — v. table-row.
[kit] Nessuna classe propria: e' «.table» con quattro colonne e le larghezze dettate dal contenuto.

## table-figcaption — `10844:10938`

BUILDING BLOCK · va in uno SLOT.

[kit] «figcaption class="figcaption"» dentro .figure-table — core.css:11811-11855 (placement top/bottom via caption-bottom, surface via figcaption-light). Markup: pills-light-genericform-table.html righe 351,356,510; anche approfondimento.shtml.

FONTE 8 (Code Connect): confermato — la property `placement` mancava sull'atomo (il genitore non puo' iniettare la classe caption-bottom in un figlio dentro uno slot) ed e' stata aggiunta convertendo il COMPONENT in un COMPONENT_SET.

[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.

[padding, 06/09] Le due varianti «placement=bottom, bordered=yes» hanno paddingBottom 17 e non 16: il kit da' alla figcaption «padding: 16px 24px» piu' un «border-bottom: 1px», e con la ricetta della superficie il pixel del bordo sta dentro la scatola — 16 + 44 + 17 = 77, l'altezza resa dal kit sulla tabella «poster». Per lo stesso motivo «bordered=no, surface=light» ha 17/16.

## table-caption — `11983:659`

BUILDING BLOCK · va in uno SLOT.

Didascalia nativa della tabella: «caption».

[kit] core.css:11805-11809 (caption, .caption), 11815-11827 (.caption-bottom), 11849-11852 (.caption-light), 11854-11857 (dentro .table-bordered).
Misurato dal DOM il 05/08 su cinque occorrenze: il kit ha TRE forme rese, e i discriminanti sono DUE e ortogonali — placement (posizione, padding, bordi) e tone (fondo).
• top: caption-side top, padding 8/0, nessun bordo, altezza 40 a una riga;
• bottom: caption-side bottom, padding 16/24, bordo 1px #C6C6C9 su destra, sinistra e sotto (SOPRA è 0), altezza 57 a una riga — i 57 sono 16+24+16+1 di bordo;
• tone=light dà #FFFFFF; tone=default dà #F5F5F7 da bottom e trasparente da top.
Tipografia 16/24/600 #1A1C1E in tutte le forme; le due righe sono UN SOLO «caption» con un «br».

⚠ Due cose da non modellare male:
1. la riga grigia fra tabella e didascalia bassa NON è della caption: il suo border-top è misurato 0 (core.css:11856). È il border-bottom dell'ultima cella — e a xs sparisce.
2. la classe .caption non porta niente: il selettore è «caption, .caption», e il primo termine copre già ogni «caption». La classe serve solo ai «figcaption».

Breakpoint: una sola regola (@max-width:767 .table-bordered caption), e colpisce solo la forma senza caption-bottom, che a xs guadagna un border-top 1px #C6C6C9.

## table-row-bordered — `10663:83375`

BUILDING BLOCK · va in uno SLOT.

it .table-bordered tr for the Table Rows slot. Same semantic rules as the standard row, with neutral80 borders bound through the component border token.

[07/08] Aggiunte le sei varianti columns=2: il kit rende una tabella a DUE colonne su approfondimento.shtml (figure.figure-table, table.table-hover.table-bordered, th «Importo da trasferire» / «Commissione MoneyGram»), e l'asse partiva da 3. Le celle restano equipartite: nel kit table-layout auto le da 414,6 / 480,4 a 1200 — differenza intrinseca al modello.

⚠ collapse CSS, varianti columns=2: il border-collapse: collapse del kit aggiunge il bordo all'ALTEZZA della riga e NON alla LARGHEZZA della cella — i bordi verticali sono condivisi col vicino. In Figma la coppia si esprime con strokesIncludedInLayout: false (larghezza) piu' 1px di paddingBottom (altezza: 24+24+24+1 = 73). Con true il testo dell'intestazione perdeva mezzo pixel e andava a capo: 231,17 disponibili contro 231,67 di inchiostro.

⚠ MORSETTI RIMOSSI (27/08) — v. table-row.

[kit] .table-bordered (core.css:11786-11794): bordo 1px #c6c6c9 sulla tabella E su ogni cella. ⚠ Sotto 768 il bordo passa dalla tabella al CONTENITORE: la cornice non compare e non sparisce, cambia portatore.

## table-row_anagrafica · _anagrafica-trasposta · _pacchetti · _pianeti · _poster — `20359:715` `20366:676` `20368:676` `20371:679` `20371:744`

Le cinque righe dedicate alle tabelle della vetrina «GenericForm - Table» (/pages/ui-elements-form.shtml).

PERCHE' UN SET DEDICATO, valido per tutte e cinque. Il kit rende le tabelle di questa vetrina con table-layout: auto, quindi le colonne sono PROPORZIONALI al contenuto. Figma divide lo spazio libero fra i figli FILL in parti UGUALI, e le celle dentro un'istanza non si lasciano scrivere — resize() e' un no-op silenzioso e minWidth e' rifiutato («cannot be overridden in an instance: min-size»), riprovato il 05/09 su materiale usa-e-getta. L'unico carrier e' una variabile per modo legata alla width della cella sulla MAIN: da qui un set per tabella, come table-row-cap lo e' per la tabella CAP di cerca-risultati-luoghi.

⚠ GAP 0 su tutte e cinque, non −1 come su table-row-bordered: le celle hanno stroke solo su bottom e left (INSIDE, incluso nel layout), quindi due celle adiacenti non raddoppiano nessun bordo.

**anagrafica** (tabelle #0 e #1, table.table-hover.table-bordered): quattro colonne proporzionali 12,85 / 26,29 / 24,65 / 36,11 % costanti alle quattro bande, legate a component/table/anagrafica/col-N-width; la riga HUGGA, quindi la larghezza della tabella (505,17 · 670 · 890 · 1090) DERIVA dalla somma.
**anagrafica-trasposta** (tabella #2): non ha «thead»; ogni riga e' un «th» seguito da tre «td». Colonne su component/table/anagrafica-trasposta/col-N-width (xs 128,66 · 182,92 · 171,58 · 132,47 | sm 140,13 · 198,45 · 186,14 · 144,28 | md 186,2 · 263,72 · 247,36 · 191,72 | lg 228,09 · 323,05 · 303,02 · 234,84); tabella 615,63 · 670 · 890 · 1090.
**pacchetti** (tabelle #3, #4, #5): la prima cella dell'intestazione e' vuota; le celle di corpo portano un'icona («Presente» / «Non incluso» sono il title dell'SVG). Colonne su component/table/pacchetti/col-N-width (xs 215 · 207 · 182 · 177 | sm 167,25 ×4 | md 222,25 ×4 | lg 272,25 ×4); tabella 781 · 670 · 890 · 1090.
  ⚠ I TEXT SONO IN FILL, ed e' l'ECCEZIONE fra i cinque set. E' l'unica tabella della vetrina che il kit manda davvero a capo: a sm le quattro colonne valgono 167,25 e cinque etichette vanno su due righe — le righe 0-2 misurano 97 invece di 73. Con i TEXT in HUG il testo sbordava e le tre tabelle uscivano 68,72 corte ciascuna a sm.
  ⚠ E per questo i quattro valori a xs sono ARROTONDATI IN SU rispetto al kit (214,45 · 206,98 · 181,66 · 175,95 → 215 · 207 · 182 · 177): li' la tabella scorre e ogni colonna e' dimensionata ESATTAMENTE sul proprio testo.
**pianeti** (tabelle #6, #7, #8): intestazione a DUE piani — un colgroup Marte/Venere sopra le quattro sottocolonne — con la prima cella in rowspan=2: in Figma e' la variante «lead-cell», in FILL verticale accanto a un frame verticale che impila le due righe. Colonne su component/table/pianeti/col-N-width (xs 174,25 · 117,47 · 115,55 · 117,46 · 119,69 | sm 181,13 · 121,75 · 119,76 · 121,75 · 124,61 | md 240,69 · 161,79 · 159,14 · 161,8 · 165,58 | lg 294,84 · 198,19 · 194,95 · 198,19 · 202,83); tabella 644,42 · 670 · 890 · 1090.
  ⚠ La variante lead-cell NON contiene nessun TEXT: modella il «td» vuoto del kit, e chi scrive i testi per indice deve saperlo.
**poster** (tabella #9, dentro figure.figure-table.figure-table-bordered.flex.flex-column-reverse): due gruppi con rowspan — Zodiac su tre righe, Angels su due — piu' un'intestazione la cui terza cella e' in colspan=3. Colonne su component/table/poster/col-N-width (xs 149,11 · 154,83 · 70 · 70,09 · 69,59 | sm 194,48 · 201,27 · 90,98 · 91,11 · 91,16 | md 258,44 · 267,45 · 120,92 · 121,08 · 121,11 | lg 316,58 · 327,62 · 148,13 · 148,31 · 148,36); tabella 513,63 · 670 · 890 · 1090.
  ⚠ RESIDUO DICHIARATO: la tabella esce 439 dove il kit ne rende 440 (440,5 a xs). Il modello di riga da' «73N + 1» e su tutte le altre tabelle della vetrina, che hanno tre o quattro righe, coincide col kit alla cifra. Questa e' l'unica a SEI righe. Non e' un valore da ritarare.

⚠ I TEXT HUGGANO su anagrafica, anagrafica-trasposta, pianeti e poster. In table-layout: auto la colonna vale ALMENO la larghezza intrinseca del contenuto: in queste tabelle il kit non manda a capo nessuna cella, a nessuna banda (censito il 06/09: l'unica cella che il kit spezza in tutta la vetrina e' quella di pacchetti a sm). Con il testo in FILL Figma lo spezza dove Chromium non lo spezza — «ID» misura 15,63 di spazio e il glifo esce 17 per l'arrotondamento della scatola di un TEXT — e la riga cresce di 24.

## tile — `10718:165`

Tile (.panel-tile, core.css:5738-5816): SENZA ombra né raggio, bordo #E2E2E6, heading 16/24 (8/16 a xs), corpo espanso #f2f8ff. Niente hover/focus nel kit.

@ancora sel=".panel.panel-tile" pagina="/pages/posteit-area/private/myposte/bpol/carte.shtml"
(verificato il 06/08: 7 resi, 2 firme, tag div.)

ASSI — 05/09: da 4 varianti a 2. Questo componente possiede il PANNELLO collassabile e basta.
`layout` stava qui E su tile-content, e i consumatori la impostavano sempre uguale: era questo a farli sembrare lo stesso componente. Misurato prima di eseguire, con un predicato NON distruttivo: lo slot Content e AUTORATO da tutti e 66 i consumatori vivi, quindi qui l asse governava soltanto il contenuto di DEFAULT di uno slot che nessuno eredita — inerte su 66 su 66. layout=fixed e expanded=true non li usava NESSUNO.

⚠ Lo stato «espandibile ma CHIUSO» non e rappresentabile: la variante expanded=false non contiene il nodo slot Details, quindi «niente pannello» e «pannello chiuso» collassano in un valore solo. Il kit ce l ha (.panel-collapse.collapse senza .in). Servirebbe una BOOLEAN expandable che accenda Details su tutte e due le varianti, ma aggiungere lo slot a expanded=false chiede createSlot(), che genera un id di property NUOVO: il set si ritroverebbe due Details. V. code-connect/containment/tile-default.figma.ts punto 7.

La migrazione: le 8 istanze di bacheca sono passate da layout=selectable a fluid PRIMA della cancellazione, e hanno conservato il contenuto autorato dello slot. Cancello: quattro impronte identiche.

## tile-field — `10612:12945`

BUILDING BLOCK · va in uno SLOT.

tile-col informativa: slot Label e Value, con sola enfasi tipografica regular/strong. Un tag è contenuto dello slot Value, non una variante strutturale.

@ancora sel=".tile-wrap" pagina="/pages/posteit-area/private/myposte/bpol/carte.shtml"
(verificato il 06/08: 32 resi, 4 firme, tag div.)

🔓 PUBBLICO dal 28/08. Misurato sulle 50 schermate: 2 o 4 campi, su 12 slot.

## tile-content — `10717:154`

BUILDING BLOCK · va in uno SLOT.

.tile-row/.tile-col. layout=fluid lascia le colonne a contenuto, fixed le distribuisce in modo uniforme, double crea due gruppi di campi. Leading, Fields e Actions sono slot; il responsive è demandato all'auto-layout e ai mode.

@ancora sel=".panel-tile .tile-row" pagina="/pages/posteit-area/private/myposte/bacheca.shtml"
ANCORA CORRETTA IL 06/08. Era sel=".tile-col.tile-col-addon.align-content-start.align-content-md-center", e sbagliava in due modi: puntava a una COLONNA FIGLIA (l addon) invece che alla riga, e ci portava dentro due utility di allineamento, una delle quali responsive. Quinto caso della stessa specie: i selettori vengono dai template Code Connect, e un template descrive l istanza in una pagina, non il componente.

MISURATO sulla riga, alle quattro larghezze: nessuna proprieta si muove. La larghezza e fluida (317-670-890-1090) e l altezza segue il contenuto (214-190-68-68).
QUELLO CHE CAMBIA DAVVERO: a xs la colonna addon esce dal flusso. core.css:6719, dentro @media (max-width 767px), su .panel-tile .tile-row .tile-col + .tile-col-addon imposta position absolute, top 0, right 0, display block.

RISOLTO IL 06/08, senza asse breakpoint. layoutPositioning NON e legabile a una variabile, ma paddingRight si: Actions e ABSOLUTE ancorato a destra (vincolo MAX; verticale MIN, o CENTER su layout=selectable), e la riga porta component/tile/row/padding-right-actions.

NOTA sull addon: nel kit ce ne sono DUE per riga. Il primo (nessun fratello precedente) e static a ogni banda — la regola e `.tile-col + .tile-col-addon`, che vuole un fratello prima — ed e lo slot Leading. Il secondo, lo slot Actions, e quello che a xs va absolute: misurato 24x42 a 375 contro 24x190 a 768. Una misura precedente che dava 27x214 costante era del PRIMO.

SPECIFICA ASSET: questa famiglia non è in ASSET-GRAFICI.md. Il main usa un segnaposto di ruolo «contenuto documento».

⚠ 19/08 — FRECCIA D'AZIONE, e la prima diagnosi era sbagliata. Avevo scritto che la variante selectable aveva counterAxisAlignItems: CENTER dove le altre hanno MIN: quella proprieta' NON governa la freccia, perche' lo slot Actions e' ABSOLUTE in tutte e tre le varianti e un figlio assoluto ignora l'allineamento del genitore. Il carrier vero e' il suo constraints.vertical.
Misurato il kit (bacheca, 4 larghezze): il .tile-col-addon porta align-content-start align-content-md-center, quindi la freccia sta in cima a xs e sm (svg a 9,64 dal bordo) e centrata da 992 (22,81). Portato il vincolo a MIN con y=0 e messo component/tile/row/actions-padding-top (6,64 / 6,64 / 19,81 / 19,81) sul paddingTop dello slot.
Due trappole pagate qui. constraints NON e' sovrascrivibile su un'istanza. E il vincolo STRETCH ricalcola y e altezza in funzione dell'altezza del genitore: sulle istanze dava scostamenti di 52 e −22.

🔓 PUBBLICO dal 28/08. Ospite obbligato di tile-field.

⚠ 05/09 — LA RISERVA ERA 0/46 E VALE 16/40, E LEADING PORTAVA LA SCATOLA DEL DISEGNO.
Il 46 riservava per un Actions da 30 — la scatola di button-icon Size=xs — dove il kit dà 24. E lo 0 a xs leggeva l uscita dal flusso come assenza di riserva, dimenticando che il margin-right di 16 resta: .tile-col:has(+ .tile-col-addon) { margin-right:16px } (core.css:5785) non è dentro la media query, e il .tile-col { margin:0 } (core.css:6716) ha specificità minore. Il kit infatti SBORDA a xs — colonna di mezzo 43,19..340, addon 332..356.
LEADING: il .tile-col-addon di testa è largo 27,19 a tutte e quattro le bande, mentre la casella che si DISEGNA è 18x18. Il resto è il padding del label (core.css:5789). Campionando i pixel a scala 4 l inchiostro sta a x 5..23 dentro una colonna di 28: da qui il padding 5 / 4,19 sullo slot.
FIELDS ospita la .row.gx-3 annidata, che è margin: 0 -8 sulla riga e padding: 0 8 sulle celle: la RIGA è larga Fields + 16 e sporge di 8 per lato. Si modella con Fields a CENTER, clipsContent false, e la riga FIXED a Fields + 16; le celle portano la larghezza di SCATOLA e restituiscono il gutter col proprio padding.
ARITMETICA, con Leading 27,19 e gap 16 — Fields è FILL:
  xs   356 − 16 − 27,19 − 16 = 296,81   (kit 296,81)
  sm   670 − 40 − 27,19 − 16 = 586,81   (kit 586,81)
  md   890 − 40 − 27,19 − 16 = 806,81   (kit 806,81)
  lg  1090 − 40 − 27,19 − 16 = 1006,81  (kit 1006,81)
MISURATO dal DOM di bacheca — scratchpad/tile-kit.json, sonda scratchpad/sonda-tile.mjs. Era un difetto di sola larghezza, che è la ragione per cui era sopravvissuto a ogni misura del ciclo.

CONSUMATORI: layout=fluid su cerca-risultati-luoghi (16), conti (20) e carte (20); layout=selectable su bacheca (8). layout=fixed e expanded=true non li usa NESSUNO — RESIDUI.md voce 31 §1.

ASSI — 05/09: da 4 varianti a 3. `expanded` e stata tolta: qui non aveva controparte nel markup, perche nel kit l espansione vive su due elementi FUORI da .tile-row. Le due varianti fixed producevano lo STESSO markup.
⚠ La variante fixed che sopravvive e la ex expanded=false, e il suo campo Stato era un ISTANZA SCOLLEGATA. E stata ricomposta spostando il tile-field della gemella prima di cancellarla.

## abstract-advantage — `12415:18271`

BUILDING BLOCK · va in uno SLOT.

I template di intro del sistema editoriale: base · elenco · elenco-np · tabella · boxed × 4 breakpoint. Si SCAMBIANO, non si compongono a mano.

ALLINEAMENTO DI `elenco` (08/08) — misurato dal DOM su scheda-concept-a01-elenco.shtml a 11 larghezze. Kit: 310 (375-414) · 286 (768) · 276 (992-1199) · 276 (1200+). Figma: 322 · 298 · 276 · 252. Chiuse due cause: la prima voce della lista era troncata e mancava il mb-3 mb-md-0 = 16 sotto la lista a xs e sm.

RESIDUI, misurati e con la causa — non sono di questo componente:
1) +12 a xs e sm: .advantage-detail-spec/contenitore rende 114 dove il kit da' 102. Il kit qui e' .advantage-detail-spec py-1 = padding 4+4, contenuto 94 = price-info 24 + 4 + price-detail 34 + 8 + price-subinfo 24. In Figma il padding e' 16/0, price-info e price-subinfo sono alte 20 invece di 24, e c'e' una riga discount-info che questa pagina non rende. ⚠ La stessa classe porta utility DIVERSE nei due contesti, quindi il padding verticale non e' una proprieta' del componente ma del consumatore.
2) ✅ CHIUSO l'08/08 — era: «-24 a lg, la lista rende 16px dove il kit rende 18». La regola e' `.display-pop .abstract-advantage .list-check { font-size: 1.125rem }` dentro @media (min-width: 1200px) (core.css:14375 e :14414): e' una combinazione pop × lg, non un asse solo. Serve un portatore in Responsive letterale 16 a xs/sm/md e ALIAS verso Typography Variant a lg.
   ⚠ Quella regola dichiara anche line-height: 1.625rem, ma il reso e' 24: .list-check li { line-height: 1.5rem } (core.css:10826-10831) e' piu' specifica e vince.

[kit] Il btn-container porta come padding i margini che in CSS stanno su due elementi:
- SOPRA: margin-top del .btn (8) + la utility mt-* della PAGINA, che cambia (mt-md-3 su a01·a02·a06·b01·b02 → 8·8·24·24; mt-3 sulle altre sei → 24 costante; mt-3 mt-md-4 su assistenza-home). Per questo il paddingTop resta un override d'istanza.
- SOTTO: margin-bottom del .btn (8) + a xs gli 8 di .btn-container (core.css:12744). Vale per tutti i consumatori, quindi sta sulla main: 16 a xs, 8 da sm.

NOME (02/09). Raggruppato per tipologia.

## advantage-detail-spec-row — `3132:45865`

BUILDING BLOCK · va in uno SLOT.

[kit] Righe servizio/valore dell'hero scheda prodotto, template `tabella` — pagine scheda-concept-a03-tabella e -b03-tabella (le UNICHE due: verificato il 14/08 camminando i 200 frame di pagina; la vecchia descrizione citava anche a01-elenco, che non la usa). Ancora: .advantage-detail-spec.px-1.py-2 dentro #content-abstract .abstract-advantage.abstract-advantage-list, con min-height: 46px (core.css:8822) — e' quel minimo, non il contenuto, a dare i 46 della riga a una riga sola. Rese del kit, invarianti alle quattro larghezze: 1-row 46, 2-row 59, price 50. Il filetto e' l'utility .border-xs-bottom .border-sm-bottom (core.css:2575), 1px #c6c6c9, che il kit mette sulle prime due righe e NON sulla price; entra nell'altezza perche' l'altezza e' auto, quindi strokesIncludedInLayout: true. ⚠ Il colore e' letterale: nel file l'unico token che vale #c6c6c9 e' il primitivo color/gray/80, e un semantico per il filetto delle utility .border-* non esiste — buco dichiarato.

## advantage-detail-spec-boxed — `18462:11905`

BUILDING BLOCK · va in uno SLOT.

[kit] .advantage-detail-spec.advantage-detail-spec-boxed: il riquadro con bordo e radius 8 (_base-element.scss:4326-4342), che si dimensiona da solo dentro la riga con flex:1 1 0. Stesso elemento del gemello /riga, resa diversa.
STORIA: il set aveva quattro varianti senza classe. `fill 1` e `fill 2` erano il Concept B modellato come stile del contenuto (rifatte il 06/08 su valore-in-evidenza); `myposte-bacheca-lg` e `-sm` erano il chip «Ricevuta» della bacheca, che nel kit è .box-rack.bg-cyan intorno a una .list-file.list-black — annidamento inverso: migrate su box-message/rack/file (12377:10458) il 07/08, 7 istanze.

@ancora sel=".advantage-detail-spec-boxed" pagina="/pages/posteit/banner.shtml"
(verificato il 06/08: 9 resi, 1 firma, tag div.)
ANCORA CORRETTA IL 06/08: era `.advantage-detail-spec.mb-3.mb-sm-2`, che porta dentro due utility di margine — e mb-3/mb-sm-2 cambiano col breakpoint (16 → 8), quindi il margine dell'istanza finiva nella firma del componente.

SCATTO REALE, misurato: il padding VERTICALE fa 4 a xs e 16 da sm; l'orizzontale resta 4 ovunque; raggio, bordo, tipografia e altezza non cambiano. Portato da component/advantage-detail-spec/boxed/padding-y, non da un asse breakpoint.

MISURATO 06/08 sul DOM (scheda-concept-a05-boxed.shtml, quattro larghezze) — non ri-derivare. La forma del kit e' UNA sola, ed e' type=stroke:
- bordo 1px rgba(0,0,0,0.5) a ogni larghezza (core.css:11629), che .mode-dark porta a rgba(255,255,255,0.5) (core.css:11655) → display/border-translucent nella collection Theme, INSIDE perche' il kit e' border-box;
- raggio 8; NESSUNO sfondo a nessuna larghezza; testo #1A1C1E;
- padding 4 a xs e 16/4 da sm (core.css:13118);
- flex 1 1 0 con margin-left/right 4, azzerati su :first-child e :last-child.
NON esiste una regola per concept: ne' .concept-a ne' .concept-b cambiano questo elemento.

RICERCA DELL'ANCORA PER LE 4 VARIANTI SENZA CONTROPARTE (06/08) — esito.
- 'fill 1' e 'fill 2' NON sono un box pieno del kit. Il markup che mostrano e' cards-detailed-bg-03.html:39-46, e usa la STESSA classe di 'stroke'. La sola differenza vera e' che li' il valore e' 'fs-medium fw-bold' SENZA 'text-emphasis', quindi nero invece che blu — un BOOLEANO sul prezzo, non un fondo azzurro con raggio 16, che nel kit non esiste.
- 'myposte-bacheca-lg' e '-sm' mostrano una «Ricevuta» su fondo azzurro. Nel kit e' box-rack bg-cyan che contiene ul.list-file » li.list-file-excel. Sono DUE famiglie che questo file ha gia'.
Istanze al 06/08: fill 1 = 6, fill 2 = 39, myposte-bacheca-lg = 6, -sm = 1.

RIFATTO IL 06/08 — asse 'valore-in-evidenza'. Censite le forme interne della pillola in TUTTO il markup del kit: ce ne sono DUE, e differiscono per una classe sola.
- etichetta 'fs-small fw-regular' + valore 'fs-medium fw-bold' + 'text-emphasis' → 3 esemplari, tutti in scheda-concept-a05-boxed (Concept A): valore BLU.
- le stesse due classi SENZA 'text-emphasis' → 15 esemplari, in cards-detailed-bg-03, content-hero-00 e scheda-concept-b04-boxed (Concept B): valore NERO.
Quindi 'valore-in-evidenza' e' la firma del CONCEPT dell'intro che contiene la pillola: True in Concept A, False in Concept B e nel carousel della home.

## .advantage-detail-spec-container — `631:4648`

[kit] .advantage-detail-spec — il CONTENITORE della colonna destra della card detailed (col-xs-6 col-sm-4), con pt-3 py-md-1 my-md-2 ps-sm-4 ps-md-5 border-sm-left. Markup: cards-detailed-recommended-01.html:26 (forma prezzo) e cards-detailed-levelrange-01.html:26 (forma livello) — lo stesso div, due contenuti alternativi, ed è ciò che l'asse `type` modella:
· value / value small / word / word small → contenuto PREZZO: p.price-info + p.price-detail (con .price-value / .price-supvalue / .price-currency) + sconto + p.price-subinfo (core.css:11624-11700). 69 + 6 istanze vive.
· level → contenuto LIVELLO: div.level-detail » p.level-spec + p.level-info + ul.level-range » li.level-value(.active) (core.css:10954-10989). 0 istanze, ma ancora viva: gamma.shtml include quel markup in produzione.
⚠ La descrizione precedente nominava .level-range e .price-info come «due ancore», e da lì era nata una voce di backlog che proponeva di spezzarlo. Sono i CONTENUTI, non due contenitori: il kit ne ha uno solo. Rinominato il 05/08 per la classe che modella davvero.

⚠ MORSETTI RIMOSSI (27/08) — non ri-aggiungerli. I TEXT Info / Title / Subtitle / Discount portavano maxWidth 305,66 e 314,33 senza ancora: nel kit né .price-* né .level-* dichiarano un max-width. Erano inerti di 125 px — la colonna che li contiene rende 180.

[pubblicazione] Nome CON punto iniziale. [tassonomia 02/09] Riclassificato da building block ad ATOM. NOME (02/09).

## panel-showcase — `645:11491`

[kit] .main-pills.main-pills-showcase. picture-position owns both sibling wrapper directions; breakpoint selects only the Figma preview. The exposed nested .atom/pill-showcase/image carries asset 01/02, desktop/mobile preview, and focus top/center/bottom; left defaults to asset 01 + bottom, right to asset 02 + top.

@ancora sel=".main-pills.main-pills-showcase.equalize-wrap.equalize-wrap-1" pagina="/pages/posteit/brand.shtml"
(verificato il 06/08: 1 reso, 1 firma, tag div.)

📐 MORSETTO DOCUMENTATO — minHeight: 270 su panel-wrap. È il min-height: 270px !important del kit (core.css:9578 e :9601), che vale a tutte le bande. Ha l'ancora, quindi non è un residuo.

OMBRA — corretta il 28/08. Le sei varianti portavano un'ombra LETTERALE (raggio 8, spread 8, offset 0,0) con il solo colore legato a component/main/section/shadow. Il kit misurato su brand@414 e @1334 dà la ricetta standard della superficie: a xs nessuna ombra e bordo #E2E2E6, da sm rgba(0,0,0,.05) 2px 2px 8px 8px e bordo #F3F3F3. Applicato lo stile condiviso elevation/responsive — correggendo l'offset da 0,0 a 2,2 si chiude anche un errore di valore che l'ombra letterale nascondeva.

VARIANTE breakpoint=xs, picture-position=right — costruita il 07/09. Mancava, e i due consumatori del kit (brand e scheda-default) rendevano da un GHOST omonimo (pill-showcase/xs/right, 8775:197994, parent null): quel main era stato cancellato senza migrare le sue istanze. getInstancesAsync sul ghost rispondeva 0 — non vede le istanze dentro uno SLOT — e le due si sono trovate solo camminando i 204 frame di pagina.

## .panel-showcase-image — `11777:62`

[kit] Responsive picture for main-pills-showcase. asset=01 maps to pills-showcase-01a/01b (left); asset=02 maps to 02a/02b (right). preview selects the Figma crop only; code emits both responsive sources. focus belongs to the showcase carrier and maps top|center|bottom to mode-img-top|middle|bottom.

A xs (preview=mobile) l'immagine e' ancorata IN CIMA e il wrap alto 275 le taglia i 10px in fondo: .main-pills-showcase .picture-wrap picture { position:absolute; top:0 } (core.css:13402), img { width: 743px } (:13419), wrap height: 275px (:13397). La regola e' incondizionata, quindi a xs l'asse focus NON morde: le tre varianti mobile rendono uguali. Stavano tutte a y = -10 con vincolo MAX, cioe' ancorate in FONDO — 10px di scarto a scatola invariata.

L'ASSE focus E' mode-img-{top,middle,bottom} DEL KIT (core.css:3312-3324), non la focus area del documento asset: da 768 in su la classe sul .main-pills decide se l'immagine si ancora in alto (top:0), al centro (top:50% + translateY(-50%)) o in basso (bottom:0).

MISURE: img { width: 310px } (:9630) su asset nativamente 310x650 (01a) e 308x650 (02a), che quindi rende 310x654,22; a xs img { width: 743px } (:13419) su asset 743x285. Ancoraggio orizzontale left: -16px (:9634) da sm, centrato a xs (:13413).

NOME (02/09). [11/09 · nome] Rinominato «.panel-showcase-image» (decisione dell'utente: «pills» è gergo dei frontend). L'ancora nel kit e in Code Connect resta la classe .main-pills.

## cosa-ti-serve — `2724:29160`

[kit] Nessuna classe/componente dedicato nel kit. Markup: ui-elements-applicative-components.shtml:109-218 (composizione ad hoc di .main-pills + h2.area-heading (core.css:346) + h3 + span.tag + .media (core.css:9845)). Testo verbatim: h2.area-heading "Cosa ti serve per richiedere Postepay Digital" riga 113. Solo demo: l'unico markup e' questa pagina, nessun include dedicato.

⚠ LARGHEZZA LEGATA (27/08). Le quattro varianti portavano la larghezza come coppia minWidth/maxWidth letterale, e lg era l'outlier: 1164, cioè la misura del .container CON i gutter, dove xs·sm·md portavano quella del CONTENUTO (336 · 720 · 940). Ora tutte e quattro legano tech/grid/width/content/col-12.

⚠ LA BANDA xs NON PUÒ LEGARE QUEL TOKEN: content/col-12 a xs vale 743 — il tetto della banda, perché a xs il container è fluido — e una tela xs larga 743 sarebbe più larga della sm (720). Un token di CLAMP non può fare da TELA. La variante xs porta quindi un letterale 366, che è tech/container/default-width (390) meno i 12+12 di gutter. Il carrier misto è la conseguenza della fluidità, non un'incoerenza.

## divider-separator — `10700:13707`

Separatore (.separator, core.css:4797-4807): 8px #f0f0f3 (color/neutral/93 — il kit lo chiama neutral_95: la rampa Figma è sfalsata, vedi backlog). A xs lo sconfinamento a filo viewport (margin -12px) non è modellato. Confermato da fonte 8: l'atomo instanzia specificamente «hr class="separator"» (_forms.scss:25), non «fieldset class="separator"».

@ancora sel="hr.separator" pagina="/pages/posteit-area/private/myposte/bacheca-messaggio.shtml"
ANCORA CORRETTA IL 06/08. Era sel=".separator", che su form-01.shtml prende un DIV con classi "main-pills main-pills-xs-basic separator" — il pannello di pillole, non il divisore. La nota di verifica lo diceva già ("1 resi, 1 firme, tag div") mentre la descrizione dichiarava «hr»: il disallineamento era scritto dentro la verifica dell'ancora e non era stato letto.

CONSEGUENZA: NESSUN ASSE BREAKPOINT. Misurato su hr.separator a 375/768/992/1200 — h 16, padding 0/0/8/0, margin 0/0/24/0 IDENTICI; cambia solo la larghezza, che è fluida. La voce "manca l'asse breakpoint" era tutta artefatto dell'ancora sbagliata.

[tassonomia 02/09] Riclassificato da atom a COMPONENTE: nelle pagine di esempio e composto direttamente in pagina.

## embed-video — `11302:10471`

[kit] .embed-responsive.embed-responsive-16by9 (Bootstrap vendor; markup pills-light-content-video-basic e -youtube).
Contenitore fluido a rapporto 16:9 (padding-bottom 56.25%): qui rappresentato a 640×360, in composizione va scalato alla larghezza di colonna mantenendo il rapporto. Copre sia il player HTML5 self-hosted (con sottotitoli e link di trascrizione via List family=file) sia l'iframe YouTube. Il play è un segnaposto: il chrome reale è del player/browser.

@ancora sel=".embed-responsive" pagina="/pages/posteit-area/hub-content/hub-scheda.shtml"
(Questa famiglia non ha un template Code Connect: il selettore viene dalle CLASSI CITATE NELLA DESCRIZIONE. Verificata il 06/08 con --proponi --anche-vetrina, --discrimina e taglia.mjs: 2 resi, 1 firma, tag div; taglia kit 896x504 contro Figma 640x360, stesso rapporto 16:9.)

MISURATO IL 06/08 alle quattro larghezze: NESSUN ASSE BREAKPOINT SERVE. Il padding-bottom sembra cambiare — 178,31 / 376,88 / 410,23 / 504 — ma e sempre il 56,25% della larghezza: e il trucco Bootstrap per il rapporto 16:9, cioe una COSTANTE travestita da valore responsive.

[fondo del player] Il riquadro e nero, come lo e un player prima che parta il video. Nel kit renderizzato senza rete non e mai nero: un video senza sorgente prende il grigio di sistema del browser (51,51,51) e un embed YouTube non disegna niente e resta bianco. Il cancello visivo su hub-scheda accende quel riquadro per intero — 35% dei blocchi a lg, 40 a xs — e non e un difetto: la geometria coincide al pixel.

## .animation-objgroup-01 — `13834:5249`

[kit] .animation-objgroup.animation-01 — il gruppo di forme animate della colonna immagine di Concept B (keyframes animate-*). Sta su quattro pagine: b01, b03, b04 e menu.

⚠ GLI SPAN SONO DIECI, non sei. Il CSS ne stila nth-child(1..6); i quattro in più cadono sulla regola base e finiscono sovrapposti nello stesso punto (left: 0%) — i binari 7-10 lo dicono nel nome.
⚠ IL N. 4 NON È UNA BOLLA: è un triangolo, e nel kit lo fa width: 0; height: 0 con border-left/border-right trasparenti e border-bottom solido. In Figma è un POLYGON.
⚠ nth-child(6) è dichiarato due volte e vince il secondo: la prima regola è CSS morto.

Durate e sfasamenti (span 1-6): 25 · 12 · 20 · 18 · 12 · 15 s con delay 3 · 2 · 4 · 2 · 4 · 3; gli span 7-10 restano a 25 s con delay 0. Il periodo comune è lcm(25,12,20,18,15) = 900 s.

COME È COSTRUITO. Ogni forma sta dentro un BINARIO largo 0,01 con vincolo SCALE: è il modo di esprimere in Figma una posizione che nel kit è una PERCENTUALE (left: N%). In verticale il vincolo è MAX, che È il bottom costante del CSS: la distanza dal fondo non varia col breakpoint (misurato su 5 pagine × 4 larghezze), quindi un solo componente serve tutte e cinque le larghezze — Δy 0,01 su 20 bande, Δx max 0,29.
IL CONTENITORE è la colonna .col-sm-5.abstract-wrap (position: relative), e .animation-objgroup è assoluto al 100%×100% del suo padding box: in Figma col-picture misura 24 in meno, perché la sua width è legata a tech/grid/width/content/col-5. .picture-wrap e .animation-area sono alti 0 da sm in su.

È UN FOTOGRAMMA DICHIARATO, t = 12,5 s (decisione dell'utente). Non si ferma con un animation-delay negativo: gli span hanno durate diverse, quindi ogni animazione va portata a currentTime = t sulla propria linea temporale. Misure in scratchpad/bolle-fotogramma.md + bolle-spec.json.

## .animation-objgroup-02 — `13835:5249`

[kit] .animation-objgroup.animation-02 — la variante a PARTICELLE del gruppo di Concept B, animate da animate-DownUp. Sta su una pagina sola: b02.

Dieci span, tutti a un left distinto (25 · 10 · 70 · 40 · 65 · 75 · 35 · 50 · 20 · 85 %) e tutti con la stessa durata — 25 s — e delay 0 · 2 · 4 · 0 · 0 · 3 · 7 · 15 · 2 · 0. Il ciclo completo del gruppo è quindi 25 + 15 = 40 s.
Rispetto al 01 non ha il triangolo e non ha span sovrapposti: qui il CSS assegna una posizione a tutti e dieci.

COME È COSTRUITO e IL CONTENITORE: identici al gruppo 01 (v. sopra).
È UN FOTOGRAMMA DICHIARATO, t = 12,5 s (decisione dell'utente).
⚠ Forma, rotazione, opacità, raggio, bordo e colore sono COSTANTI: sono guidati dal tempo, non dalla dimensione (0 span su 20 variano). Il colore sta in Theme (component/hero/bubble/fill), quindi mode-dark non è un asse — è il modo della collection, vero su b01, b02 e menu, falso su b03 e b04.

@ancora sel=".animation-objgroup.animation-02" css="core.css:965-1249"
