// Censimento del CABLAGGIO delle property: quali property SLOT/TEXT dichiarate da un
// COMPONENT_SET non sono collegate a nessun nodo dentro le sue varianti.
//
// Perché serve: una property scollegata NON cambia il rendering, quindi nessuno
// screenshot e nessun confronto geometrico la trova. Si vede solo interrogando
// `componentPropertyReferences`. Le due cause note sono entrambe silenziose:
//   - `clone()` di una variante azzera i `componentPropertyReferences` (TEXT);
//   - `clone()` di una variante che contiene uno SLOT restituisce un FRAME.
// Trovata finora su hero/intro (3 varianti lg), .building-blocks/list/item
// (arrow-large), List/Default (arrow-large), Tile/Default, Table/Default, main-pills.
//
// Uso: incollare in `use_figma`, impostare PAGE_ID, eseguire una page per volta.
//
// ⚠ DUE LETTURE, E SERVONO ENTRAMBE.
//   `morte`  = property cablate su ZERO varianti. È il caso CERTO: una property che
//              nessuna variante espone è inusabile per definizione.
//   `incoerenti` = cablate su alcune varianti e non su altre. È il caso da GIUDICARE:
//              può essere deliberato (un asse che sostituisce il nodo — es. il titolo
//              che diventa un link quando `CTA-on-title=true`) oppure una rottura.
//              Il discriminante è se le varianti scollegate coincidono con un valore
//              d'asse: se sì è per costruzione, se è un sottoinsieme sparso è un difetto.
//   Il secondo criterio da solo è CIECO sul primo: un difetto che ha colpito TUTTE le
//   varianti è coerente, e la coerenza lo nasconde. È esattamente il caso di
//   `Table/Default · Caption`, 0 su 4.

const PAGE_ID = '11060:11040'; // ← la page da esaminare

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);

const sets = page.findAllWithCriteria({ types: ['COMPONENT_SET'] });
const morte = [];
const incoerenti = [];

for (const s of sets) {
  let defs = {};
  try { defs = s.componentPropertyDefinitions || {}; } catch (e) { continue; }
  const keys = Object.keys(defs).filter(k => defs[k].type === 'SLOT' || defs[k].type === 'TEXT');
  if (!keys.length) continue;

  const conta = {};
  keys.forEach(k => (conta[k] = { si: [], no: [] }));

  for (const v of s.children) {
    // solo i nodi PROPRI della variante: un id con ';' è figlio di un'istanza annidata,
    // e i suoi riferimenti appartengono a un altro componente.
    const slots = v.findAll(n => n.type === 'SLOT' && n.id.indexOf(';') === -1)
      .map(n => (n.componentPropertyReferences || {}).slotContentId);
    const testi = v.findAll(n => n.type === 'TEXT' && n.id.indexOf(';') === -1)
      .map(n => (n.componentPropertyReferences || {}).characters);
    const visti = new Set([...slots, ...testi].filter(Boolean));
    for (const k of keys) (visti.has(k) ? conta[k].si : conta[k].no).push(v.name);
  }

  for (const k of keys) {
    const c = conta[k];
    const riga = { set: s.name, id: s.id, prop: k, tipo: defs[k].type, varianti: s.children.length };
    if (c.si.length === 0) morte.push(riga);
    else if (c.no.length) incoerenti.push({ ...riga, cablate: c.si.length, scollegate: c.no });
  }
}

return { page: page.name, setEsaminati: sets.length, morte, incoerenti };
