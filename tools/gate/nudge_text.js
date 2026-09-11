// Sblocca le scatole TEXT rimaste STANTIE dopo una scrittura su uno stile o su una
// variabile tipografica — e, soprattutto, dice QUALI lo sono davvero.
//
// PERCHE' ESISTE. L'11/09 sera una scrittura sugli alias del `pop` ha lasciato 32 TEXT a
// lg con la scatola ferma al valore di prima: `height` non era piu' un multiplo
// dell'interlinea, e la camminata completa del cancello (che tocca `absoluteBoundingBox`
// fino alle foglie) non bastava a farli ricalcolare. Lo sblocco e' un round-trip sui
// `characters` A DUE SCRITTURE — `ch + ' '` e poi `ch`: il round-trip a stringa identica a
// volte non ricalcola affatto, perche' Figma non vede un cambiamento.
//
// ⚠ IL PREDICATO INGENUO ACCUSA ANCHE CHI E' SANO (RESIDUI §72z), E LA CAUSA PRINCIPALE
// NON E' QUELLA CHE LA VOCE NOMINAVA. «altezza non multipla dell'interlinea» e' vero per
// costruzione in due popolazioni legittime, e la seconda e' dieci volte piu' grande della
// prima. Misurato il 12/09 sui 204 frame, parte 0 e parte 2 (frame diversi, 4826 e 5776
// TEXT): il predicato ingenuo ne accusa 38 e 100; sottraendo i paragrafi restano 97 per
// parte; filtrando anche il sizing restano ZERO.
//
//  1. `paragraphSpacing > 0` o piu' di un paragrafo — il caso che §72z nominava. Il
//     `✓ Lorem…` di `card-reactive_icon` e' 3 righe x 24 + 2 x 8 = 88, che non e' multiplo
//     di 24 e non e' stantio. Tre per parte.
//  2. ⚠ `textAutoResize !== 'HEIGHT'` — la popolazione vera: **35 `NONE` + 62
//     `WIDTH_AND_HEIGHT` per parte**, identiche a xs e a md perche' sono componenti che
//     rendono a ogni banda. Un TEXT a altezza AUTORATA (una `label` alta 24 con interlinea
//     28: la line box del kit) non deriva la propria altezza dall'interlinea, quindi la
//     regola non gli si applica affatto. *La relazione height = k x interlinea vale solo
//     dove l'altezza e' DERIVATA.*
//
// Il predicato che regge ha quindi TRE termini:
//
//     textAutoResize === 'HEIGHT'  &&  lineHeight.unit === 'PIXELS'
//     righe = numero di paragrafi (`\n` + 1)   [i ritorni morbidi U+2028 NON contano]
//     stantio  <=>  (height - (righe - 1) * paragraphSpacing) non e' multiplo dell'interlinea
//
// Un'interlinea AUTO o in percentuale non e' misurabile con questa regola: si salta e si
// dichiara, invece di accusarla.
//
// USO: incolla in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu), impostando PAGE_ID e
// SCRIVI. Con `SCRIVI = false` e' un censimento e non tocca niente — e' la prima corsa da
// fare sempre. Il verdetto e' la SECONDA corsa del cancello, mai quella subito dopo la
// scrittura (CLAUDE.md, «Il canale e il render»).

const PAGE_ID = '11039:77203';   // «Pages» — i 204 frame di banda
const SCRIVI = false;            // true = applica il nudge a due scritture
const PARTE = 0, PARTI = 4;      // taglio interlacciato: la camminata intera va in timeout

figma.skipInvisibleInstanceChildren = false;
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);

const RXFRAME = new RegExp('^(.*) ' + String.fromCharCode(8212) + ' (xs|sm|md|lg)$');
const frames = [];
(function cammina(n) {
  if (RXFRAME.test(n.name || '') && n.width && n.height) { frames.push(n); return; }
  if (n.children) for (const c of n.children) cammina(c);
})(page);

const miei = frames.filter((_, i) => i % PARTI === PARTE);
const sospetti = [], saltati = [];
for (const f of miei) {
  const q = [f];
  while (q.length) {
    const n = q.shift();
    if (n.children) for (const c of n.children) q.push(c);
    if (n.type !== 'TEXT') continue;
    const lh = n.lineHeight;
    if (!lh || lh.unit !== 'PIXELS' || n.textAutoResize !== 'HEIGHT') { saltati.push(f.name + ' / ' + n.name); continue; }
    const ps = typeof n.paragraphSpacing === 'number' ? n.paragraphSpacing : 0;
    const righe = (n.characters.match(/\n/g) || []).length + 1;   // U+2028 non fa paragrafo
    const netta = n.height - (righe - 1) * ps;
    const resto = Math.abs(netta / lh.value - Math.round(netta / lh.value));
    if (resto > 0.001) sospetti.push({ frame: f.name, id: n.id, nome: n.name, h: n.height, lh: lh.value, ps, righe });
  }
}

const mossi = [];
if (SCRIVI) {
  for (const s of sospetti) {
    const n = await figma.getNodeByIdAsync(s.id);
    if (!n || n.type !== 'TEXT') continue;
    for (const seg of n.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(seg.fontName);
    const ch = n.characters, prima = n.height;
    n.characters = ch + ' ';     // due scritture: a stringa identica a volte non ricalcola
    n.characters = ch;
    if (Math.abs(n.height - prima) > 0.001) mossi.push({ id: s.id, prima, dopo: n.height });
  }
}

// VERDE = `sospetti: 0`. Prima corsa del predicato a tre termini (12/09): zero su parte 0 e
// parte 2, col cancello identico al baseline — cioe' il predicato e il cancello concordano.
return { parte: PARTE, frame: miei.length, sospetti: sospetti.length, saltati: saltati.length,
         elenco: sospetti.slice(0, 40), mutatedNodeIds: mossi.map(m => m.id), mossi };
