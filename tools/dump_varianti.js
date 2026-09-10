// Lato Figma di `tools/check_template_variants.mjs`: fotografa gli ASSI VARIANTE
// vivi di ogni COMPONENT_SET del file, in una riga per set.
//
// PERCHE' NON RIUSA IL DUMP RICCO. `scratchpad/component-props-ricco.json` porta
// la stessa informazione, ma si rigenera solo con `FIGMA_TOKEN` in ambiente
// (`tools/dump_component_props_rest.mjs`). Senza il token quel dump invecchia, e
// un gate che legge una fotografia vecchia non e' silenzioso: e' ROSSO su ogni
// rinomina gia' recepita dai template — il 06/09 accusava `Margin=responsive`
// come «chiave morta» mentre il valore era vivo da giorni, e i sette nomi
// italianizzati rinominati il 03/09 come «property non dichiarate». Un rosso che
// dice «la fotografia e' vecchia» costa quanto un verde che non guarda.
// Questo dump invece si rigenera dal Plugin API, cioe' dagli stessi strumenti con
// cui si lavora il file.
//
// USO
//   1) incolla in `use_figma` (fileKey h5vaYJomRGgEPKXR1LsfYu), una volta per
//      GRUPPO di page: il risultato di tutte insieme sfonda i 20 kb di risposta
//   2) concatena le righe in `scratchpad/cc/varianti-vive.txt`
//   3) node tools/check_template_variants.mjs
//
// FORMATO: <nodeId>=<asse>:<valore>,<valore>;<asse>:...
// I set senza assi variante (solo BOOLEAN/TEXT/INSTANCE_SWAP) non compaiono: il
// gate lo dichiara come «senza assi nello snapshot», che e' anche il modo in cui
// si accorge di un `// url=` puntato a un nodo che non risolve piu'.
//
// ⚠ Si esclude `Pagine di esempio` (composizione, non libreria), `.backup`,
// `Cover` e `sandbox`. E la camminata si ferma sul COMPONENT_SET: scendere
// dentro non aggiunge set e costa il timeout.
// ⚠ I NOMI DELLE PAGE SONO UNA CACHE, E QUESTA ERA STALE. Fino al 09/09 la lista
// diceva `Card`, `Containment`, `Data display`, `Section`, `Asset`: page rinominate
// o fuse nei riordini di agosto e settembre. `find` su un nome che non esiste
// risponde `undefined`, il ciclo scrive `# MANCA <nome>` e va avanti — quindi meta'
// libreria mancava dallo snapshot e il gate accusava di «asse assente» template
// perfettamente allineati. Rigenerare i nomi da `figma.root.children.map(p => p.name)`
// prima di eseguire, e leggere le righe `# MANCA` come un errore, non come una nota.
const PAGES = ['Action', 'Display', 'Feedback'];
// secondo giro: ['Input', 'Navigation', 'Overlay', 'Layout', 'Image assets', 'Extra', 'Foundations', 'Fasce content (WIP)']
const out = [];
for (const nome of PAGES) {
  const p = figma.root.children.find(x => x.name === nome);
  if (!p) { out.push('# MANCA ' + nome); continue }
  await figma.setCurrentPageAsync(p);
  const sets = [];
  (function w(n, d) {
    if (d > 12) return;
    if (n.type === 'COMPONENT_SET') { sets.push(n); return }
    for (const c of (n.children || [])) w(c, d + 1);
  })(p, 0);
  for (const s of sets) {
    const assi = Object.entries(s.componentPropertyDefinitions)
      .filter(([, v]) => v.type === 'VARIANT')
      .map(([k, v]) => k + ':' + v.variantOptions.join(','));
    if (assi.length) out.push(s.id + '=' + assi.join(';'));
  }
}
return { n: out.length, righe: out.join('\n') };
