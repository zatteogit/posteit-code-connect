# Image assets — descrizioni tecniche archiviate (19/09)

## .page-background — `12890:116781`

Lo sfondo di pagina del kit: `body.pattern-simple-01` → bg-poste-simple-01.svg, `body.pattern-full-01` → bg-poste-full-01.svg (core.css:7564-7610). Il file e' 2300x6000, `background-position: 50% 0%`, `no-repeat`, `size auto`: e' CENTRATO sul viewport e ancorato in alto, quindi ogni bolla sta a `cx - 1150` dal centro e il vincolo CENTER la tiene giusta a ogni banda. Rettangolo bianco 2300x6000 + cerchi #F4F8FF (color/ice-blue/98) alle coordinate esatte dell'SVG. Sotto i 6000 non si ripete: li' si vede il fondo del body, #FDFDFD (color/gray/99). Nel kit lo usano 13 pagine (simple-01) e brand.shtml (full-01); 12 pagine non hanno pattern.

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

SENZA AUTO-LAYOUT DI PROPOSITO (censito e dichiarato il 12/09). Il modello e una POSIZIONE: le bolle stanno a coordinate assolute lungo 6000 px di pagina, centrate in orizzontale e ancorate in alto (constraint CENTER/MIN). Il nome di ogni bolla porta il centro e il raggio del kit. Un auto-layout le impilerebbe: il pattern E la posizione.

## ico-cloud-lettera — `14344:1971`
[kit] /assets-da/core/img/ico/ico-cloud-lettera.svg — viewBox 0 0 160 160, inchiostro 146×148 misurato sul render del kit a 1334; la scatola del gruppo e' 158,3 perché il bounding box del vettore è più largo dell'inchiostro visibile, e il rapporto è stato trovato per interpolazione su tre misure del render. Non è in library (censimento del 16/08, SEGNALAZIONE-LIBRARY §9): cascata «library → page Asset → si aggiunge alla page Asset».

## ico-cloud-raccomandata — `14344:2127`
[kit] /assets-da/core/img/ico/ico-cloud-raccomandata.svg — viewBox 0 0 160 160, inchiostro 149×134 misurato sul render del kit a 1334. Non è in library (SEGNALAZIONE-LIBRARY §9).

## payments-bp — `14447:124451`
Logo carta di debito BancoPosta.
[kit] `assets-da/app/generic/img/payments-bp.png` (`@2x` 96x64), dentro «span class="icon icon-48"» con `class="img-responsive"`: `max-width:100%` su una scatola da 48 la rende 48x32. Consumatori: `conti` e `carte`, riga «Carta di debito» del box-rack forma B.
STA QUI E NON IN LIBRARY perche' non c'e': cercata il 19/08 nella library illustrazioni e non esiste — l'unica famiglia vicina e' `Carte/Circuiti`, che porta i circuiti e non la carta BancoPosta. Se un giorno entra in library, questo componente si ritira e le istanze si ripuntano.

## payments-ppevo — `20332:123595`
payments-ppevo — logo Postepay Evolution.
Ancora: assets-da/app/generic/img/payments-ppevo.png (42x28 nativo, @2x 84x56); reso 42x28 dentro «span.icon-48» (48x48, align-items center) in .box-rack forma «carta di pagamento».
La scatola del COMPONENT e 48x32 perche box-message-rack-payment-card porta il logo come nodo FIXED 48x32 e uno swap di INSTANCE_SWAP conserva la scatola del nodo che sostituisce: l inchiostro vero (42x28) sta nel rettangolo interno, centrato. NON portare il componente a 42x28 — con «scaleMode: FIT» e lo stesso rapporto d aspetto (1,5) l immagine riempirebbe 48x32 e renderebbe 6px piu larga del kit.
Consumatori: pills-light-genericform-otherelements.html (ui-elements-form).

## payments-mastercard — `14480:38`
Logo Mastercard nella cornice bianca, come lo rende il kit.
[kit] `assets-da/app/generic/img/payments-mastercard.png` (`@2x` 106x72), dentro «span class="icon icon-48"» con `class="img-responsive"`: rende 48x32,59. Consumatori: `conti` e `carte`, riga «Carta di credito» del box-rack forma B.
STA QUI E NON IN LIBRARY, pur esistendo `Carte/Circuiti Type=Mastercard`: quello e' il circuito nudo (48x32), il kit qui usa il logo dentro una tessera bianca con bordo. Sono due asset diversi — e la cascata degli asset sceglie la library solo quando l'asset E' quello, non quando gli somiglia.

## ico-cloud-online — `14743:115287`
[kit] /assets-da/core/img/ico/ico-cloud-online.png — reso 200×120 nel kit (@2x 400×240, la versione portata qui). Non è in library (SEGNALAZIONE-LIBRARY §9).

## ico-cloud-consulente — `14743:115444`
[kit] /assets-da/core/img/ico/ico-cloud-consulente.png — reso 200×120 nel kit (@2x 400×240). Non è in library (SEGNALAZIONE-LIBRARY §9).

## ico-cloud-ufficio-postale — `14743:115601`
[kit] /assets-da/core/img/ico/ico-cloud-ufficio-postale.png — reso 200×120 nel kit (@2x 400×240). Non è in library (SEGNALAZIONE-LIBRARY §9).

## ico-flush-ufficio-postale — `15065:118102`
[kit] `assets-da/core/img/ico/ico-flush-ufficio-postale@2x.png` — 320×240 consegnato, reso 160×120. Sfondo di `.panel-cards-bg.mode-flush` (`background-image` inline su `.obj-wrap`), es. «Cerca un ufficio e prenota» su home. Non e' in library illustrazioni.

## ico-generic-business — `15073:116999`
[kit] `assets-da/core/img/ico/ico-generic-business@2x.png` — 182×166 consegnato, reso 91×83. `img.media-object` del blocco «Cliente Business» (`pills-light-media-object-01.html`). Non e' in library illustrazioni.

## ico-generic-placeholder — `14772:116894`
[kit] /assets-da/core/img/ico/ico-generic-placeholder.png — 64×64 nel kit (@2x 128×128). Non e' in library.

## ico-cloud-scrivi — `14865:46`
[kit] `assets-da/core/img/ico/ico-cloud-scrivi@2x.png`, naturale 400×240, reso 200×120 (`background-size: 200px`).
E' lo SFONDO di `.panel-cards-bg.bg-config-default.mode-stretch .panel-wrap` (`core.css:9311`), ancorato `bottom 24px right 24px`; a xs `background-size: 170px` e `bottom 16px right 8px` (`core.css:13327`).
STA QUI E NON IN LIBRARY perche' nella library esterna non c'e' (cercato il 20/08).

## ico-generic-document — `14935:117859`
[kit] `assets-da/core/img/ico/ico-generic-document@2x.png`, naturale 162x160, reso 64x64 (`background-size: 64px`). E' lo SFONDO di `.panel-cards-default-icon .panel-wrap`, ancorato a `16px 16px` a xs e `24px 24px` da sm — dentro il `padding-left` di 96/104 che la classe riserva. Non in library (cercato il 20/08).

## ico-generic-chatta — `15103:46`
[kit] `assets-da/core/img/ico/ico-generic-chatta@2x.png`, naturale 128x130, reso 64x64. E' lo SFONDO di `.panel-cards-default-icon.mode-center .panel-wrap`, ancorato a `center 24px` (core.css:9412 e :9439). Aggiunto il 21/08: nella library non esiste ne' questo soggetto ne' un badge equivalente. Consumatore: `appuntamenti-home`, blocco 3, card `cards-default-icon-05`.

## ico-generic-scrivici — `15103:49`
[kit] `assets-da/core/img/ico/ico-generic-scrivici@2x.png`, naturale 130x130, reso 64x64. E' lo SFONDO di `.panel-cards-default-icon.mode-center .panel-wrap`, ancorato a `center 24px`. Aggiunto il 21/08: la library ha `ico-cloud-scrivi`, che e' un'ALTRA famiglia (cloud, 200x120) e un altro disegno. Consumatore: `appuntamenti-home`, blocco 3, card `cards-default-icon-06`.

## ico-generic-risparmio — `15110:116489`
[kit] `assets-da/core/img/ico/ico-generic-risparmio@2x.png`, naturale 160x160.
E' lo SFONDO di `.keybtn-wrap`, ancorato a `50% 0`, e si rende a DUE misure: 80 su `.keybtn.keybtn-large` e 64 su `.keybtn` semplice. Misurato dal DOM su `brand` a 414 e 1334 — la misura non cambia col breakpoint, cambia con la classe.
Aggiunto il 21/08: in library non esiste. Prima al suo posto c'era `Badge-80x80/Prodotti Type=Risparmio Postale` come equivalente dichiarato — un salvadanaio invece della moneta con le foglie.
Su `brand` ricorre 7 volte: 4 in `.keybtn-large` e 3 in `.keybtn`.

## ico-generic-sim — `16813:108778`
Illustrazione del kit `assets-da/core/img/ico/ico-generic-sim@2x.png` (160×160 naturali, resa 80). Portata in page Asset perche' non e' nella library illustrazioni. Consumatori: `.keybtn-large .keybtn-wrap` dei caroselli «Servizi in evidenza».

## ico-generic-ppay — `16813:108781`
Illustrazione del kit `assets-da/core/img/ico/ico-generic-ppay@2x.png` (160×160 naturali, resa 80). Come sopra.

## logo-postepay-brand — `15112:116438`
[kit] `assets-da/core/img/loghi/logo-postepay-brand@2x.png`, naturale 410x87.
E' l'«img class="h-brand-standard"» dentro l'«h1» di `#content-abstract` su `brand.shtml:62`, unica occorrenza. Reso 205x44 da sm (clampato da `max-height: 44`) e 149,08x32 a xs (`max-height: 32`, centrato da `m-auto`).
Aggiunto il 21/08: in library non c'e'. Al suo posto stava `Carta postepay · brand=postepay`, che e' il logotipo CORSIVO del prodotto carta — un altro marchio, con rapporto d'aspetto diverso (4,90 contro 4,659).

## ico-cloud-tracking-in-consegna — `16571:37976`
Asset del kit: /assets-da/core/img/ico/ico-cloud-tracking-in-consegna.png (@2x 386×250). Box 193×125 = la misura naturale a densita' 1. Non e' in library.

## ico-cloud-tracking-in-transito — `16571:37979`
Asset del kit: .../ico-cloud-tracking-in-transito.png (@2x 388×250). Box 194×125. Non e' in library.

## ico-cloud-tracking-presa-in-carico — `16571:37982`
Asset del kit: .../ico-cloud-tracking-presa-in-carico.png (@2x 366×248). Box 183×124. Non e' in library.

## ico-cloud-tracking-consegnata — `16571:37985`
Asset del kit: .../ico-cloud-tracking-consegnata.png (@2x 366×258). Box 183×129. Non e' in library.

## ico-cloud-tracking-riconsegna — `16571:37988`
Asset del kit: .../ico-cloud-tracking-riconsegna.png (@2x 398×260). Box 199×130. Non e' in library.

## ico-generic-chiamaci — `16571:37991`
Asset del kit: .../ico-generic-chiamaci.png (@2x 130×130). Box 64×64. Non e' in library.

## ico-generic-vieniinposte — `16571:37994`
Asset del kit: .../ico-generic-vieniinposte.png (@2x 128×130). Box 64×65. Non e' in library.

## myposte/cards-picture-02 · -03 · -04 — `16683:46` `16683:49` `16683:52`
Asset del kit: /assets-da/publisher/img/area/myposte/cards-picture-0N.jpg (743×195). La CARTELLA fa parte dell'identita': lo stesso nome esiste in piu' cartelle con fotografie diverse. Non e' in library.

## postepay/cards-picture-01 — `16683:55`
Asset del kit: /assets-da/publisher/img/prodotto/postepay/cards-picture-01.jpg (743×195). La CARTELLA fa parte dell'identita'. Non e' in library.

## qr-login — `16876:108411`
Asset del kit: assets-da/app/login/img/qr-login.png (240x240; @2x 480x480, portato qui). Reso su login.shtml a 240x240 da sm in su; a xs la colonna e' hidden, quindi non rende. ⚠ In library esiste .Asset/Web/QRcode ma NON e' pubblicato.

## login-bp — `16879:108412`
Asset del kit: assets-da/app/login/img/bp@1x.png (72x72; @2x 146x146). Launcher BancoPosta della pillola QR di login.shtml (riga 175), reso 72x72. ⚠ In library non esiste nessun launcher BancoPosta.

## login-pp — `16879:108415`
Asset del kit: assets-da/app/login/img/pp@1x.png (72x72; @2x 146x146). Launcher PostePay della pillola QR di login.shtml (riga 176), reso 72x72. ⚠ In library esiste .Launcher/Type=pp ma NON e' pubblicato.

## ico-pin-pt — `16881:108413`
Asset del kit: assets-da/core/img/ico/ico-pin-pt.png (35x43; @2x 70x86). Pin «Ufficio Postale» della legenda mappa (cerca-mappa.shtml:218) e dei riquadri-risultato (cerca-risultati-luoghi.shtml:141,179,217,255). ⚠ Assente in library.

## ico-pin-puntoposte — `16881:108416`
Asset del kit: assets-da/core/img/ico/ico-pin-puntoposte.png (35x43; @2x 70x86). Pin «Punto Poste» della legenda mappa (cerca-mappa.shtml:222). ⚠ Assente in library.

## ico-pin-locker — `16881:108419`
Asset del kit: assets-da/core/img/ico/ico-pin-locker.png (34x42; @2x 68x84). Pin «Punto Poste Locker» della legenda mappa (cerca-mappa.shtml:226,230,234). ⚠ Assente in library. ⚠ E' l'unico dei tre pin a NON essere 35x43: un pixel in meno per lato, ed e' del kit.

## logo-tg-poste — `17308:130094`
Marchio TG Poste. Sorgente: kit assets-da/core/img/loghi/logo-tg-poste@2x.png (226×82), byte-identico a assets-custom/img/logo-tg-poste-2x.png di produzione. Non e in library illustrazioni.

## ico-cloud-assistenza-01 — `15600:46`
[kit] /assets-da/core/img/ico/ico-cloud-assistenza-01.png — reso 181×128 nel kit; SHA-256 1702d46513f0cc56969a7b251e38564f7630da4660cef56e4c34ea3f1a0591b1. Asset editoriale locale aggiunto alla page Asset.

## ico-cloud-risparmia-tempo — `15877:373`
[kit] /assets-da/core/img/ico/ico-cloud-risparmia-tempo.png — asset sorgente 200×120 usato da pills-light-wizard-04 e pills-light-wizard-05.

## cart-promo — `17464:46`
⚠ LA DESCRIZIONE ARCHIVIATA QUI ERA SBAGLIATA — copia-incolla da ico-generic-sim, trovato il 19/09. Diceva: «Illustrazione del kit `assets-da/core/img/ico/ico-generic-sim@2x.png` (160×160 naturali, resa 80). Portata in page Asset perche' non e' nella library illustrazioni (terzo gradino della cascata degli asset). Consumatori: `.keybtn-large .keybtn-wrap` (background-size: 80px) dei caroselli «Servizi in evidenza».»
Il fatto misurato: l'asset e' `assets-da/app/generic/img/cart-promo.png`, 160×160 naturali (@2x 320×320), reso da `img.cart-promoimg` in `pages/posteit-area/form-generic/vol-01.shtml:97`, dentro `.abstract-cart`. Sotto i 992 il kit lo clampa a `max-width: 100px` (core.css:6731 e :6754); da md resta alla misura naturale. Unica occorrenza in tutto il kit.

## ico-consulente — `17501:46`
[kit] assets-da/core/img/ico/ico-consulente.png — busto su cerchio giallo, avatar del consulente. Reso 51×51 a tutte e quattro le bande (dimensione naturale del file 1x; lo srcset porta solo l'@2x 102×102). Unico consumatore: cards-default-appuntamento-consulente.html, dentro span.abs.abs-top.abs-right. NON e' in library — il busto c'e' (Badge-80x80/Info/Consulente) ma il set non offre il fondo giallo, e la richiesta resta aperta in SEGNALAZIONE-LIBRARY.md §10.

## ico-upload — `20492:128661`
La grafica dell'area di trascinamento del file upload.
[kit] assets-da/core/img/ico/ico-upload.png 62×48, con srcset @2x 124×96; markup pills-light-genericform.html:581 dentro «p.text-center.mt-4» di .dragging-upload-bordered. Reso 62×48 a tutte e quattro le bande.
Non e' in library: terzo gradino della cascata degli asset. La richiesta alla library resta aperta.

## payments-PagaPp — `20626:129971`
Logo «Paga con Postepay», il primo dei sei marchi di accettazione del box radio boxed.
[kit] `assets-da/app/generic/img/payments-PagaPp.png` (`@2x` 106x72), dentro «li class="px-0 pb-1"» di `ul.list-unstyled.list-inline` senza nessuna classe di dimensione: rende alla misura naturale, 53x36 a tutte e quattro le bande. Consumatore: `pills-light-genericform.html`, fieldset «Campi radio boxed» — unica occorrenza in tutto il kit.
STA QUI E NON IN LIBRARY perche' non c'e'. Cercata il 06/09: `Carte/Circuiti` porta i cinque circuiti e non le carte Poste; `Carta postepay` nella library illustrazioni e' un set di LOGOTIPI, non una carta.
LA SEGNALAZIONE ALLA LIBRARY RESTA APERTA.

## business-account — `22628:38`
[kit] business-account.svg, 20×20, #0047BB — assets-da/app/login/img/, reso da login.shtml:55 come «img» dentro «span.icon». ⚠ La scatola e' 24×24 perche' «.icon» vale 1.5rem (core.css:7799-7804) e l'immagine rende alla sua misura intrinseca, 20×20, dentro quel box: il vettore e' centrato a (2,2), che e' un'approssimazione DICHIARATA di «vertical-align: middle». Se la library lo pubblica, va scambiato.
