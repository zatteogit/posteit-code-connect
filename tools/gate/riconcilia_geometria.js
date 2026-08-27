// RICONCILIAZIONE DELLA GEOMETRIA — la leva che scioglie le scatole stantie
// dopo una correzione su una main condivisa (o dopo la conversione all'auto-
// layout «CSS Flexbox», che e' il caso per cui e' nato).
//
// PERCHE'. Cambiata una main, le istanze in pagina prendono il valore nuovo nei
// CAMPI ma non nella SCATOLA: il frame di pagina continua a dichiarare
// l'altezza vecchia e nessuna LETTURA la smuove. Misurato il 27/08 su
// `a04 — xs`: `getNodeByIdAsync` + `absoluteBoundingBox` senza camminata da'
// 2115; dopo una scrittura di perturbazione da' **2117**, il valore del kit.
// Non e' un problema di ordine di lettura: serve una scrittura.
//
// ⚠ LA LEVA NON E' IL ROUND-TRIP DEL SIZING, ED E' COSTATO CARO SCOPRIRLO.
// `AUTO -> FIXED -> AUTO` sembra la scelta ovvia (e' la ricetta della
// riconciliazione dell'08/08). Ma le due scritture consecutive sullo STESSO
// oggetto, dentro un'istanza, **non sono atomiche**: la prima passa, la seconda
// viene scartata in silenzio, e la rilettura nella stessa call CONFERMA il
// valore che non e' stato scritto. Il nodo resta FIXED all'altezza CATTURATA,
// che e' quella di un layout a meta' assestamento. Costo reale, 27/08:
//   · `cerca — xs`  un `picture-wrap` rimasto FIXED a 359,03 dove la main dice
//     AUTO e il kit 187,99 → la pagina +171 con tutto il resto giusto;
//   · `a02 — xs` e `scheda-default — xs`  un `Content` rimasto FIXED a **24**
//     con dentro un TEXT da 48 → la seconda riga sparisce, −24 a pagina.
// Cioe' il rimedio produceva ESATTAMENTE il difetto che questo repo chiama
// «un contenitore congelato e' l'alibi perfetto», in tutte e due le direzioni.
//
// LA LEVA CHE TIENE: perturbare `itemSpacing` di 0,01 e rimetterlo. Non tocca
// mai un sizing mode, quindi non puo' congelare niente; e se la seconda
// scrittura cadesse, il residuo sarebbe 0,01 — dichiarato nel risultato, non
// una scatola bloccata. Provata su `login — xs`: 1443 → 1445 (il baseline),
// `residui: 0`.
//
// ⚠ E SI SALTANO I NODI COL GAP LEGATO A UNA VARIABILE: scrivere `itemSpacing`
// su un frame dentro un'istanza cancella il legame (stessa classe del padding
// perso dal round-trip su un'istanza, 19/08).
//
// USO
//   incolla in `use_figma` cambiando `PARTE` da 0 a PARTI-1 (taglio
//   interlacciato). Il risultato elenca i frame MOSSI col loro delta: un frame
//   che non compare non aveva niente di stantio.
//
// DOPO, SEMPRE: confrontare le 200 altezze col baseline
// (`scratchpad/ciclo-schermate/grezzo/parti/`). E' il cancello, non questo.

const PARTE = 0, PARTI = 10, ATTESI = 200;

const page = await figma.getNodeByIdAsync('11039:77203');
await figma.setCurrentPageAsync(page);

const frames = [];
(function cammina(n) {
  const m = /^(.*) — (xs|sm|md|lg)$/.exec(n.name || '');
  if (m && n.width && n.height) { frames.push(n); return; }
  if (n.children) for (const c of n.children) cammina(c);
})(page);

const miei = frames.filter((_, i) => i % PARTI === PARTE).map(f => f.id);
const mossi = [];
let tocchi = 0, saltatiLegati = 0, persi = 0, residui = 0;

for (const fid of miei) {
  let f = await figma.getNodeByIdAsync(fid);
  const prima = Math.round(f.absoluteBoundingBox.height * 10000) / 10000;
  const ids = [];
  (function w(n) {
    if (n.type === 'FRAME' && n.layoutMode && n.layoutMode !== 'NONE') ids.push(n.id);
    if (n.children) for (const c of n.children) w(c);
  })(f);
  for (const id of ids) {
    const n = await figma.getNodeByIdAsync(id);
    if (!n) { persi++; continue; }
    if (n.boundVariables && n.boundVariables.itemSpacing) { saltatiLegati++; continue; }
    const v = n.itemSpacing;
    try {
      n.itemSpacing = v + 0.01;
      n.itemSpacing = v;
      tocchi++;
      if (n.itemSpacing !== v) residui++;
    } catch (e) { /* non sovrascrivibile dentro un'istanza: si salta */ }
  }
  f = await figma.getNodeByIdAsync(fid);
  const dopo = Math.round(f.absoluteBoundingBox.height * 10000) / 10000;
  if (Math.abs(dopo - prima) > 0.001)
    mossi.push(f.name + '\t' + prima + '\t' + dopo + '\t' + (Math.round((dopo - prima) * 10000) / 10000));
}

return { parte: PARTE, parti: PARTI, frameTotali: frames.length,
         n: miei.length, attesiParte: ATTESI / PARTI,
         ok: miei.length === ATTESI / PARTI && frames.length === ATTESI && residui === 0,
         tocchi, saltatiLegati, persi, residui,
         mossi: mossi.length, dettaglio: mossi.join('\n') };
