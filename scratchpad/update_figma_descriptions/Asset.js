// Page: Asset (ID: 13026:42229) - Aggiornamento descrizioni componenti
const PAGE_ID = "13026:42229";
const ENTRIES = [
  [
    "15065:118102",
    "[kit] `assets-da/core/img/ico/ico-flush-ufficio-postale@2x.png` — 320×240 consegnato, reso 160×120.\nSfondo di `.panel-cards-bg.mode-flush` (`background-image` inline su `.obj-wrap`), es. «Cerca un ufficio\ne prenota» su home. Non è in library illustrazioni: sta qui per la cascata degli asset."
  ],
  [
    "14865:46",
    "[kit] `assets-da/core/img/ico/ico-cloud-scrivi@2x.png`, naturale 400×240, reso 200×120 (`background-size: 200px`).\n\nÈ lo SFONDO di `.panel-cards-bg.bg-config-default.mode-stretch .panel-wrap` (`core.css:9311`), ancorato `bottom 24px right 24px`; a xs `background-size: 170px` e `bottom 16px right 8px` (`core.css:13327`).\n\nSTA QUI E NON IN LIBRARY perché nella library esterna non c'è (cercato ): è il terzo gradino della cascata degli asset — library → page Asset → aggiungilo alla page Asset."
  ],
  [
    "15600:46",
    "[kit] /assets-da/core/img/ico/ico-cloud-assistenza-01.png — reso 181×128 nel kit; SHA-256 1702d46513f0cc56969a7b251e38564f7630da4660cef56e4c34ea3f1a0591b1. Asset editoriale locale aggiunto alla page Asset secondo la cascata library → page Asset."
  ],
  [
    "17501:46",
    "[kit] assets-da/core/img/ico/ico-consulente.png — busto su cerchio giallo, avatar del consulente. Reso 51×51 a tutte e quattro le bande (dimensione naturale del file 1x; lo srcset porta solo l'@2x 102×102). Unico consumatore: cards-default-appuntamento-consulente.html, dentro span.abs.abs-top.abs-right. Terzo gradino della cascata degli asset: NON è in library — il busto c'è (Badge-80x80/Info/Consulente) ma il set non offre il fondo giallo, e la richiesta resta aperta in SEGNALAZIONE-LIBRARY.md §10."
  ],
  [
    "15073:116999",
    "[kit] `assets-da/core/img/ico/ico-generic-business@2x.png` — 182×166 consegnato, reso 91×83.\n`img.media-object` del blocco «Cliente Business» (`pills-light-media-object-01.html`).\nNon è in library illustrazioni: sta qui per la cascata degli asset."
  ],
  [
    "14447:124451",
    "Logo carta di debito BancoPosta.\n\n[kit] `assets-da/app/generic/img/payments-bp.png` (`@2x` 96x64), dentro `<span class=\"icon icon-48\">` con `class=\"img-responsive\"`: `max-width:100%` su una scatola da 48 la rende **48x32**. Consumatori: `conti` e `carte`, riga «Carta di debito» del box-rack forma B.\n\nSTA QUI E NON IN LIBRARY perché non c'è: cercata nella library illustrazioni (`wh4cIS4loTocyflgpCl1ce`) e non esiste — l'unica famiglia vicina è `Carte/Circuiti`, che porta i circuiti (Mastercard, Maestro, Visa, Visa Electron, V Pay) e non la carta BancoPosta. Cascata degli asset (direttiva 19/08): library → page `Asset` → si aggiunge alla page `Asset`. Se un giorno entra in library, questo componente si ritira e le istanze si ripuntano."
  ],
  [
    "14935:117859",
    "[kit] `assets-da/core/img/ico/ico-generic-document@2x.png`, naturale 162x160, reso **64x64** (`background-size: 64px`).\n\nÈ lo SFONDO di `.panel-cards-default-icon .panel-wrap`, ancorato a `16px 16px` a xs e `24px 24px` da sm — cioè dentro il `padding-left` di 96/104 che la classe riserva.\n\nSTA QUI E NON IN LIBRARY perché nella library esterna non c'è (cercato ): terzo gradino della cascata degli asset."
  ],
  [
    "17464:46",
    "Illustrazione del kit `assets-da/core/img/ico/ico-generic-sim@2x.png` (160×160 naturali, resa 80). Portata in page Asset perché non è nella library illustrazioni (terzo gradino della cascata degli asset). Consumatori: `.keybtn-large .keybtn-wrap` (background-size: 80px) dei caroselli «Servizi in evidenza»."
  ],
  [
    "15112:116438",
    "[kit] `assets-da/core/img/loghi/logo-postepay-brand@2x.png`, naturale 410x87.\n\nÈ l'`<img class=\"h-brand-standard\">` dentro l'`<h1>` di `#content-abstract` su `brand.shtml:62`, e nel kit è l'unica occorrenza del pattern. Reso **205x44 da sm** (la dimensione @1x, clampata da `max-height: 44`) e **149,08x32 a xs** (`max-height: 32`, centrato da `m-auto`; da sm `m-sm-0` lo porta a sinistra).\n\nAggiunto qui per la cascata degli asset: in library non c'è. Al suo posto stava `Carta postepay · brand=postepay`, che è il logotipo CORSIVO del prodotto carta — un altro marchio, e con un rapporto d'aspetto diverso (4,90 contro 4,659), quindi rendeva anche 8px più largo del kit a lg."
  ],
  [
    "15877:373",
    "[kit] /assets-da/core/img/ico/ico-cloud-risparmia-tempo.png — asset sorgente 200×120 usato da pills-light-wizard-04 e pills-light-wizard-05."
  ],
  [
    "16571:37991",
    "Asset del kit: /assets-da/core/img/ico/ico-generic-chiamaci.png (@2x 130×130).\nBox 64×64 = la misura naturale a densita' 1, cioè quella che il kit rende.\nNon è in library illustrazioni: cascata degli asset, terzo gradino."
  ],
  [
    "15103:46",
    "[kit] `assets-da/core/img/ico/ico-generic-chatta@2x.png`, naturale 128x130, reso **64x64** (`background-size: 64px`).\n\nÈ lo SFONDO di `.panel-cards-default-icon.mode-center .panel-wrap`, ancorato a `center 24px` (core.css:9412 e :9439).\n\nAggiunto qui per la cascata degli asset: nella library illustrazioni non esiste ne' questo soggetto ne' un badge equivalente (cercati `chat`, `messaggio`, `scrivi`). Consumatore: `appuntamenti-home`, blocco 3, card `cards-default-icon-05`."
  ],
  [
    "15103:49",
    "[kit] `assets-da/core/img/ico/ico-generic-scrivici@2x.png`, naturale 130x130, reso **64x64** (`background-size: 64px`).\n\nÈ lo SFONDO di `.panel-cards-default-icon.mode-center .panel-wrap`, ancorato a `center 24px` (core.css:9412 e :9439).\n\nAggiunto qui per la cascata degli asset: la library ha `ico-cloud-scrivi`, che è un'ALTRA famiglia (cloud, 200x120) e un altro disegno. Consumatore: `appuntamenti-home`, blocco 3, card `cards-default-icon-06`."
  ],
  [
    "16571:37994",
    "Asset del kit: /assets-da/core/img/ico/ico-generic-vieniinposte.png (@2x 128×130).\nBox 64×65 = la misura naturale a densita' 1, cioè quella che il kit rende.\nNon è in library illustrazioni: cascata degli asset, terzo gradino."
  ],
  [
    "14772:116894",
    "[kit] /assets-da/core/img/ico/ico-generic-placeholder.png — 64×64 nel kit (il file @2x è 128×128 ed è la versione portata qui). Non è in library: sta qui secondo la cascata «library → page Asset → si aggiunge alla page Asset»."
  ],
  [
    "14743:115287",
    "[kit] /assets-da/core/img/ico/ico-cloud-online.png — reso 200×120 nel kit (il file @2x è 400×240 ed è la versione portata qui). Non è in library (censimento sulla famiglia ico-cloud-*, v. SEGNALAZIONE-LIBRARY §9): sta qui secondo la cascata «library → page Asset → si aggiunge alla page Asset»."
  ],
  [
    "16881:108413",
    "Asset del kit: assets-da/core/img/ico/ico-pin-pt.png (35x43; @2x 70x86, portato qui).\nPin «Ufficio Postale» della legenda mappa (cerca-mappa.shtml:218) e dei riquadri-risultato (cerca-risultati-luoghi.shtml:141,179,217,255).\n⚠ Assente in library: terzo gradino della cascata degli asset."
  ],
  [
    "16881:108416",
    "Asset del kit: assets-da/core/img/ico/ico-pin-puntoposte.png (35x43; @2x 70x86, portato qui).\nPin «Punto Poste» della legenda mappa (cerca-mappa.shtml:222).\n⚠ Assente in library: terzo gradino della cascata degli asset."
  ],
  [
    "16881:108419",
    "Asset del kit: assets-da/core/img/ico/ico-pin-locker.png (34x42; @2x 68x84, portato qui).\nPin «Punto Poste Locker» della legenda mappa (cerca-mappa.shtml:226,230,234 — tre volte).\n⚠ Assente in library: terzo gradino della cascata degli asset.\n⚠ È l'unico dei tre pin a NON essere 35x43: un pixel in meno per lato, ed è del kit."
  ],
  [
    "16571:37976",
    "Asset del kit: /assets-da/core/img/ico/ico-cloud-tracking-in-consegna.png (@2x 386×250).\nBox 193×125 = la misura naturale a densita' 1, cioè quella che il kit rende.\nNon è in library illustrazioni: cascata degli asset, terzo gradino."
  ],
  [
    "16571:37979",
    "Asset del kit: /assets-da/core/img/ico/ico-cloud-tracking-in-transito.png (@2x 388×250).\nBox 194×125 = la misura naturale a densita' 1, cioè quella che il kit rende.\nNon è in library illustrazioni: cascata degli asset, terzo gradino."
  ],
  [
    "16571:37982",
    "Asset del kit: /assets-da/core/img/ico/ico-cloud-tracking-presa-in-carico.png (@2x 366×248).\nBox 183×124 = la misura naturale a densita' 1, cioè quella che il kit rende.\nNon è in library illustrazioni: cascata degli asset, terzo gradino."
  ],
  [
    "16571:37985",
    "Asset del kit: /assets-da/core/img/ico/ico-cloud-tracking-consegnata.png (@2x 366×258).\nBox 183×129 = la misura naturale a densita' 1, cioè quella che il kit rende.\nNon è in library illustrazioni: cascata degli asset, terzo gradino."
  ],
  [
    "16571:37988",
    "Asset del kit: /assets-da/core/img/ico/ico-cloud-tracking-riconsegna.png (@2x 398×260).\nBox 199×130 = la misura naturale a densita' 1, cioè quella che il kit rende.\nNon è in library illustrazioni: cascata degli asset, terzo gradino."
  ],
  [
    "16813:108778",
    "Illustrazione del kit `assets-da/core/img/ico/ico-generic-sim@2x.png` (160×160 naturali, resa 80). Portata in page Asset perché non è nella library illustrazioni (terzo gradino della cascata degli asset). Consumatori: `.keybtn-large .keybtn-wrap` (background-size: 80px) dei caroselli «Servizi in evidenza»."
  ],
  [
    "15110:116489",
    "[kit] `assets-da/core/img/ico/ico-generic-risparmio@2x.png`, naturale 160x160.\n\nÈ lo SFONDO di `.keybtn-wrap`, ancorato a `50% 0`, e si rende a DUE misure: **80** su `.keybtn.keybtn-large` e **64** su `.keybtn` semplice. Misurato dal DOM su `brand` a 414 e 1334 — la misura non cambia col breakpoint, cambia con la classe.\n\nAggiunto qui per la cascata degli asset: in library non esiste (cercati `risparmio`, `salvadanaio`, `moneta`, `euro`). Prima al suo posto c'era `Badge-80x80/Prodotti Type=Risparmio Postale` come equivalente dichiarato — un salvadanaio invece della moneta con le foglie.\n\nSu `brand` ricorre 7 volte: 4 in `.keybtn-large` (Invio pacchi, Bollette e pagamenti, F24, e il carosello Servizi in evidenza) e 3 in `.keybtn` (Paga, Spedisci, Vieni in Poste)."
  ],
  [
    "16813:108781",
    "Illustrazione del kit `assets-da/core/img/ico/ico-generic-ppay@2x.png` (160×160 naturali, resa 80). Portata in page Asset perché non è nella library illustrazioni (terzo gradino della cascata degli asset). Consumatori: `.keybtn-large .keybtn-wrap` (background-size: 80px) dei caroselli «Servizi in evidenza»."
  ],
  [
    "14344:1971",
    "[kit] /assets-da/core/img/ico/ico-cloud-lettera.svg — viewBox 0 0 160 160, inchiostro 146×148 misurato sul render del kit a 1334; la scatola del gruppo e’ 158,3 perché il bounding box del vettore è più largo dell’inchiostro visibile, e il rapporto è stato trovato per interpolazione su tre misure del render. Non è in library (censimento sulla famiglia ico-cloud-*, v. SEGNALAZIONE-LIBRARY §9): sta qui secondo la cascata «library → page Asset → si aggiunge alla page Asset»."
  ],
  [
    "14344:2127",
    "[kit] /assets-da/core/img/ico/ico-cloud-raccomandata.svg — viewBox 0 0 160 160, inchiostro 149×134 misurato sul render del kit a 1334. Non è in library (censimento sulla famiglia ico-cloud-*, v. SEGNALAZIONE-LIBRARY §9): sta qui secondo la cascata «library → page Asset → si aggiunge alla page Asset»."
  ],
  [
    "14480:38",
    "Logo Mastercard nella cornice bianca, come lo rende il kit.\n\n[kit] `assets-da/app/generic/img/payments-mastercard.png` (`@2x` 106x72), dentro `<span class=\"icon icon-48\">` con `class=\"img-responsive\"`: `max-width:100%` su una scatola da 48 lo rende **48x32,59**. Consumatori: `conti` e `carte`, riga «Carta di credito» del box-rack forma B.\n\nSTA QUI E NON IN LIBRARY, pur esistendo `Carte/Circuiti` `Type=Mastercard`: quello è il **circuito nudo** (48x32), il kit qui usa il logo **dentro una tessera bianca con bordo**. Sono due asset diversi, non due misure dello stesso — e la cascata degli asset sceglie la library solo quando l'asset È quello, non quando gli somiglia."
  ],
  [
    "16879:108412",
    "Asset del kit: assets-da/app/login/img/bp@1x.png (72x72; @2x 146x146, portato qui).\nLauncher BancoPosta della pillola QR di login.shtml (riga 175), reso 72x72.\n⚠ In library non esiste nessun launcher BancoPosta: terzo gradino della cascata degli asset."
  ],
  [
    "16879:108415",
    "Asset del kit: assets-da/app/login/img/pp@1x.png (72x72; @2x 146x146, portato qui).\nLauncher PostePay della pillola QR di login.shtml (riga 176), reso 72x72.\n⚠ In library esiste .Launcher/Type=pp ma NON è pubblicato: terzo gradino della cascata degli asset."
  ],
  [
    "16876:108411",
    "Asset del kit: assets-da/app/login/img/qr-login.png (240x240; @2x 480x480, che è la versione portata qui).\nReso dal kit su login.shtml a 240x240 da sm in su; a xs la colonna è hidden, quindi non rende.\n⚠ In library esiste .Asset/Web/QRcode ma NON è pubblicato: terzo gradino della cascata degli asset."
  ],
  [
    "14743:115444",
    "[kit] /assets-da/core/img/ico/ico-cloud-consulente.png — reso 200×120 nel kit (il file @2x è 400×240 ed è la versione portata qui). Non è in library (censimento sulla famiglia ico-cloud-*, v. SEGNALAZIONE-LIBRARY §9): sta qui secondo la cascata «library → page Asset → si aggiunge alla page Asset»."
  ],
  [
    "14743:115601",
    "[kit] /assets-da/core/img/ico/ico-cloud-ufficio-postale.png — reso 200×120 nel kit (il file @2x è 400×240 ed è la versione portata qui). Non è in library (censimento sulla famiglia ico-cloud-*, v. SEGNALAZIONE-LIBRARY §9): sta qui secondo la cascata «library → page Asset → si aggiunge alla page Asset»."
  ],
  [
    "16683:46",
    "Asset del kit: /assets-da/publisher/img/area/myposte/cards-picture-02.jpg (743×195).\nLa CARTELLA fa parte dell'identità: lo stesso nome esiste in più cartelle con fotografie diverse.\nNon è in library: cascata degli asset, terzo gradino."
  ],
  [
    "16683:49",
    "Asset del kit: /assets-da/publisher/img/area/myposte/cards-picture-03.jpg (743×195).\nLa CARTELLA fa parte dell'identità: lo stesso nome esiste in più cartelle con fotografie diverse.\nNon è in library: cascata degli asset, terzo gradino."
  ],
  [
    "16683:52",
    "Asset del kit: /assets-da/publisher/img/area/myposte/cards-picture-04.jpg (743×195).\nLa CARTELLA fa parte dell'identità: lo stesso nome esiste in più cartelle con fotografie diverse.\nNon è in library: cascata degli asset, terzo gradino."
  ],
  [
    "16683:55",
    "Asset del kit: /assets-da/publisher/img/prodotto/postepay/cards-picture-01.jpg (743×195).\nLa CARTELLA fa parte dell'identità: lo stesso nome esiste in più cartelle con fotografie diverse.\nNon è in library: cascata degli asset, terzo gradino."
  ],
  [
    "17308:130094",
    "Marchio TG Poste. Sorgente: kit assets-da/core/img/loghi/logo-tg-poste@2x.png (226×82), byte-identico a assets-custom/img/logo-tg-poste-2x.png di produzione. Non e in library illustrazioni: la cascata degli asset si chiude al terzo gradino (aggiungilo alla page Asset)."
  ]
];

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (page) {
  await figma.setCurrentPageAsync(page);
}

const results = [];
for (const [id, desc] of ENTRIES) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node) {
    results.push({ id, status: 'NOT_FOUND' });
    continue;
  }
  if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
    node.description = desc;
    results.push({ id, name: node.name, status: 'UPDATED' });
  } else {
    results.push({ id, type: node.type, status: 'SKIPPED_NOT_COMPONENT' });
  }
}

return { page: "Asset", total: ENTRIES.length, results };
