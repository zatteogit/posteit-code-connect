// Page: Extra (ID: 17308:99161) - Aggiornamento descrizioni componenti
const PAGE_ID = "17308:99161";
const ENTRIES = [
  [
    "17311:91",
    "Bottone flottante \"Guarda il TG Poste\" di poste.it — PRODUZIONE, non e nel kit.\nAncora: home page di www.poste.it, modulo <!-- /moduli/test-tgposte -->:\n <div id=\"floatingBtn\" class=\"floating-tgposte\"><a class=\"btn btn-primary btn-custom-img btn-tgposte\" href=\"https://tgposte.poste.it/tgposte/\" title=\"Guarda il TG Poste\">\nCSS: assets-custom/override-css/custom.min.css (.floating-tgposte) + core.css (.btn, .btn-primary).\nCompare SOLO sulla home: le altre pagine di produzione non hanno il modulo (verificato su 4 URL).\n\nCOLLOCAZIONE (non fa parte del componente): il wrapper #floatingBtn e position:fixed, left 12, bottom 20, z-index 99, max-width 270. assets-custom/oneweb-js/tgposte-position.js lo alza sopra .content-footer-extra quando il piede entra in viewport (bottom = offset + 16); stesso meccanismo del back-to-top.\n\nMISURE dal DOM, riproduzione locale con core.min.css e custom.min.css veri, 414 · 768 · 1024 · 1334: IDENTICHE alle quattro larghezze — nessun asse responsive.\n bottone 238,95 × 52 · radius 30 · padding 2/24 + bordo 1px (border-box) · ombra 1px 1px 5px rgba(50,50,50,.65)\n logo 92,67 × 32 (inchiostro 82,67 × 30, padding img 0 2 2 8) · riga 96,28 × 50 (pb-1 = 4) · play 40 × 32 (inchiostro 30 × 30) · etichetta 16/46 Semi Bold\n\nTOKEN: il fondo #EEDC00 e lasciato LETTERALE. Nessun semantico ha il ruolo giusto (i sei che valgono #EEDC00 sono border/accent, feedback/background/accent, info/background/accent, list/check-surface, accessibility/surface/selection): manca un \"interaction/default/background/accent\" e legare a un ruolo sbagliato lo nasconderebbe. Anche #222427 dell etichetta e letterale: non sta nella palette (il nero del kit e #1A1C1E).\nResiduo dichiarato: la scatola del TEXT \"Guarda\" esce 57 dove Chromium da 56,28 (arrotondamento della scatola di un TEXT). La larghezza del componente resta FIXED al valore del kit, 238,95, e il di piu cade nel clipsContent che .btn ha comunque (overflow:hidden, core.css:724)."
  ],
  [
    "17312:72",
    "Banner cookie di poste.it — WIDGET DI TERZE PARTI, non e nel kit e non e di Poste.\nLo serve TrustArc: lo script https://consent.trustarc.com/notice?domain=posteitaliane.com&c=teconsent&language=it&country=it&text=true>m=true&js=bb¬iceType=bb, iniettato da Adobe Launch (regola \"[TRUSTARC] - Cookie Consent Manager\", launch-EN592261e36dc14b10a9936e854a4b30db).\nNel markup di poste.it esistono solo i due contenitori vuoti: <div id=\"consent_blackbar\"> dentro .content-alert-browser in cima al <body> (il banner) e <div id=\"teconsent\"> nel piede (il link \"Preferenze Cookie\", riposizionato dentro lo shadow DOM del footer da header-area-pubblica-completo.bundle.js).\nNel KIT esiste solo il link del piede: includes-da/footer/footer-content-extra.html:15, <a>Preferenze Cookie</a>. Il banner non c e.\nPresente su TUTTE le pagine di produzione, comprese le 404 (verificato su 5 URL) — a differenza del bottone TG Poste, che sta solo in home.\n\nMISURE dal DOM, riproduzione locale del template incorporato nello script notice, a 414 · 768 · 1024 · 1334: altezze 518 · 325 · 277 · 253. Il banner e fluido (larghezza piena) e in FLUSSO in cima al documento, non fisso; dietro c e #trustarc-banner-overlay, nero al 30% fisso a tutto schermo.\nASSE: la sola differenza di STRUTTURA e la direzione dei bottoni — @media (max-width:480px) li mette in colonna a tutta larghezza (calc(100% - 30px)); da 480 in su restano in riga. Da qui due varianti e non quattro: sm, md e lg differiscono solo per quanto va a capo il testo, che si ottiene ridimensionando l istanza.\n\nSpaziature (tutte dal DOM): padding 24/25 · titolo 18/24 bold #222427 mb 8 · corpo 15/24 #1A1C1E mb 8 · \"Gestisci preferenze\" 15/24 #0047BB sottolineato · #truste-consent-buttons margin-top 25 (20 a xs) gap 10 · bottoni 44 alti, radius 25, padding 10/15, min-width 80, 14/24 bold ls .5 · chiusura assoluta top 5 right 5, scatola 30×44, icona 15×15.\nIn Figma il margin-top dei bottoni e reso come paddingTop della riga MENO gli 8 di gap del contenitore (17 e 12): il nome del nodo lo dice.\n\nASSET: l icona di chiusura e l equivalente di libreria dettaglio/009a-close-m alla misura del kit (15×15); l originale e https://consent.trustarc.com/get?name=trustarc_close.svg, 19×19, servito da TrustArc.\nSTILI: component/cookie-banner/{title,body,button}. I corpi 15 e 18 non stanno nella scala tipografica del kit — valori letterali dichiarati, non un buco."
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

return { page: "Extra", total: ENTRIES.length, results };
