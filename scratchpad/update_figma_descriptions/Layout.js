// Page: Layout (ID: 11517:83222) - Aggiornamento descrizioni componenti
const PAGE_ID = "11517:83222";
const ENTRIES = [
  [
    "12580:47",
    "[kit] lo scheletro comune alle 54 pagine: nav#skiplink, <header>, <main id=\"accessibility-anchor\" tabindex=\"-1\">, gli <aside> offcanvas e <footer id=\"footer\">. Misurato dal DOM su tutte e 54: gli skip link sono DUE <a> (contenuto e footer) più uno o due <button> che aprono i pannelli — e tutti gli item sono sovrapposti nello stesso punto (absolute, top 10, left 0 rispetto al nav), quindi ne rende uno solo per volta, quello che ha il focus. <main> tiene una sequenza piatta di blocchi .content: lo spazio fra loro è il padding-bottom di layout/content, non un gap di questo contenitore. Gli <aside> offcanvas non sono qui perché sono sovrapposizioni: si compongono con Offcanvas/Default sopra la pagina.\n\n@ancora sel=\"body > nav#skiplink, body > header, body > main#accessibility-anchor, body > aside.side-offcanvas, body > footer#footer\" css=\"core.css:1467\" pagina=\"/pages/posteit/home.shtml\"\n(`#skiplink` è l'unica regola CSS propria dello scheletro; tutto il resto è struttura di markup, misurata dal DOM su tutte e 54 le pagine.)"
  ],
  [
    "12580:43",
    "[kit] .content — core.css:7993 (margin-bottom 32), :13603 (24 a sm), :12712 (16 a xs). È il blocco di primo livello dentro <main>: una pagina è una sequenza di questi. Lo spazio verso il blocco successivo è portato qui come padding-bottom legato a component/main/section/margin-bottom (16·24·32·32) — modellare il margine come padding è lecito perché questo box non dipinge: chi dipinge è il .content-wrap dentro. Le intestazioni (abstract/*, hero/*) sono anch'esse .content ma hanno padding proprio e margin-bottom 0, quindi non usano questo componente."
  ],
  [
    "12580:40",
    "[kit] .content-wrap > .container — bootstrap.css:1584-1604 (.container 744/964/1164 da 768/992/1200, nessuna width sotto 768) e :1611 (.row). È il livello che porta lo SFONDO di una fascia di pagina (il .content non dipinge quasi mai: misurato su 54 pagine, dipinge solo nelle intestazioni) e che centra il .container. La larghezza del container è legata a tech/container/min-width e max-width, quindi a xs resta fluido come nel kit. Un .content con due fasce di colore è un layout/content con due layout/content-wrap."
  ],
  [
    "18027:49",
    "Contenitore .content-multiwrap.content-multiwrap-pattern. Lo slot contiene solo layout/content-wrap; ::before e ::after sono struttura interna."
  ],
  [
    "18027:56",
    "Contenitore .content-multiwrap.content-multiwrap-pattern. Lo slot contiene solo layout/content-wrap; ::before e ::after sono struttura interna."
  ],
  [
    "17982:45",
    "col-xs-12"
  ],
  [
    "17982:47",
    "col-xs-12 col-sm-6"
  ],
  [
    "17982:49",
    "col-xs-12 col-sm-6 col-md-4"
  ],
  [
    "17982:51",
    "col-xs-12 col-sm-6 col-md-3"
  ],
  [
    "17982:53",
    "col-xs-12 col-sm-8"
  ],
  [
    "17982:55",
    "col-xs-12 col-sm-4"
  ],
  [
    "17982:57",
    "col-md-10 col-md-push-1"
  ],
  [
    "17982:59",
    "col-sm-12"
  ],
  [
    "17982:62",
    "row"
  ],
  [
    "17982:64",
    "row row-space"
  ],
  [
    "17982:66",
    "row row-fix"
  ],
  [
    "17982:68",
    "row row-space row-fix"
  ],
  [
    "17982:70",
    "row row-group row-fix"
  ],
  [
    "12890:116781",
    "Lo sfondo di pagina del kit: `body.pattern-simple-01` -> bg-poste-simple-01.svg, `body.pattern-full-01` -> bg-poste-full-01.svg (core.css:7564-7610). Il file è 2300x6000, `background-position: 50% 0%`, `no-repeat`, `size auto`: è CENTRATO sul viewport e ancorato in alto, quindi ogni bolla sta a `cx - 1150` dal centro e il vincolo CENTER la tiene giusta a ogni banda. Rettangolo bianco 2300x6000 + cerchi #F4F8FF (color/ice-blue/98) alle coordinate esatte dell'SVG. Sotto i 6000 non si ripete: lì si vede il fondo del body, #FDFDFD (color/gray/99). Nel kit lo usano 13 pagine (simple-01) e brand.shtml (full-01); 12 pagine non hanno pattern."
  ],
  [
    "18027:63",
    "Implementa .content.content-multiwrap.content-multiwrap-pattern. Usare al posto di layout/content quando una o più fasce .content-wrap condividono il pattern decorativo. Lo slot Wraps accetta layout/content-wrap; ::before e ::after sono interni al componente e seguono il contenuto a ogni breakpoint."
  ],
  [
    "17982:61",
    "Colonna della griglia Bootstrap 3 del kit. La recipe emette una combinazione osservata di classi col-*; Content accetta il contenuto della colonna."
  ],
  [
    "17982:72",
    "Riga della griglia Bootstrap 3. La recipe mappa row, row-space e row-fix; Columns accetta esclusivamente layout/grid-column."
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

return { page: "Layout", total: ENTRIES.length, results };
