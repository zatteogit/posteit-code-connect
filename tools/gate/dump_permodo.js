// Censisce, per ogni famiglia di UNA page, le variabili legate che VARIANO fra
// i modi della loro collection.
//
// PERCHÉ ESISTE. `scatti.mjs` decide se una famiglia «ha un asse breakpoint»
// leggendo i NOMI DELLE VARIANTI (`breakpoint=…`). È il test sbagliato, e il
// 06/08 ha prodotto dieci verdetti falsi su diciassette: la gerarchia dei
// portatori di questo progetto dice **modo prima di slot prima di variante**,
// quindi una famiglia che risponde al breakpoint con variabili per modo sta
// rispondendo nel modo GIUSTO — e il rapporto la accusava di non rispondere
// affatto. Una regola che misura il portatore preferito come se fosse l'assenza
// del portatore peggiore non è severa: è cieca.
//
// USO (una chiamata `use_figma` per page, in parallelo in un solo messaggio):
//   incolla questo file, metti PAGE_ID, salva il risultato in
//   `scratchpad/gate/permodo-<nome-page>.json`.
//
// LIMITE DICHIARATO. Dice che la famiglia HA un legame che cambia col modo, non
// che quel legame partizioni le bande come le partiziona il kit. È la distinzione
// fra «risponde» e «risponde giusto», e la seconda domanda resta aperta: serve a
// togliere dal MANCA chi risponde, non a promuoverlo a corretto.
const PAGE_ID = '8775:197490';

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (!page || page.type !== 'PAGE') throw new Error('PAGE_ID non è una page: ' + PAGE_ID);
await figma.setCurrentPageAsync(page);

// Una variabile per modo con quattro valori UGUALI non è un asse: è un token come
// un altro. Il criterio è che i valori differiscano, non che i modi esistano.
const cache = new Map();
async function varia(id) {
  if (cache.has(id)) return cache.get(id);
  let out = null;
  try {
    const v = await figma.variables.getVariableByIdAsync(id);
    if (v) {
      const col = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
      const vals = Object.values(v.valuesByMode || {}).map(x => JSON.stringify(x));
      out = { nome: v.name, col: col ? col.name : '?', distinti: new Set(vals).size };
    }
  } catch (e) { out = null; }
  cache.set(id, out);
  return out;
}

const visti = new Set();
const famiglie = [];
for (const nodo of page.children.concat(page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }))) {
  if (nodo.type !== 'COMPONENT_SET' && nodo.type !== 'COMPONENT') continue;
  if (nodo.type === 'COMPONENT' && nodo.parent && nodo.parent.type === 'COMPONENT_SET') continue;
  if (visti.has(nodo.id)) continue;
  visti.add(nodo.id);

  const varianti = nodo.type === 'COMPONENT_SET' ? nodo.children : [nodo];
  const nodi = [];
  for (const v of varianti) { nodi.push(v); for (const d of v.findAll(() => true)) nodi.push(d); }

  // Si tiene la COLLECTION accanto al nome: `Theme` varia fra chiaro e scuro e
  // non ha niente a che vedere col breakpoint. Distinguerle qui costa una
  // stringa; non distinguerle rifarebbe lo stesso errore un piano più giù.
  const trovate = new Map();
  for (const n of nodi) {
    // ⚠ UN ALIAS SU UNA PROPERTY NON STA NEI `boundVariables` DEL NODO.
    // `setProperties({ Size: createVariableAlias(v) })` — il carrier che questo
    // progetto PREFERISCE per «cambia col breakpoint ma non è struttura» — si
    // legge in `instance.componentProperties[k].boundVariables.value`. Un
    // censimento che guarda i soli `boundVariables` del nodo non lo vede, e il
    // 06/08 ha accusato `button-group/default` di non rispondere al breakpoint
    // mentre risponde con `component/button/group/responsive-size` (xs·xs·default·default,
    // cioè esattamente la partizione del kit). Il portatore migliore era quello
    // meno visibile: è la forma d'errore che si ripete.
    if (n.type === 'INSTANCE') {
      const cp = n.componentProperties || {};
      for (const k of Object.keys(cp)) {
        const b = cp[k] && cp[k].boundVariables && cp[k].boundVariables.value;
        if (!b || !b.id) continue;
        const info = await varia(b.id);
        if (!info || info.distinti <= 1) continue;
        const kk = info.col + '§' + info.nome;
        if (!trovate.has(kk)) trovate.set(kk, new Set());
        trovate.get(kk).add('property:' + k);
      }
    }
    const bv = n.boundVariables || {};
    for (const campo of Object.keys(bv)) {
      const ref = bv[campo];
      const refs = Array.isArray(ref) ? ref : [ref];
      for (const r of refs) {
        if (!r || !r.id) continue;
        const info = await varia(r.id);
        if (!info || info.distinti <= 1) continue;
        const k = info.col + '§' + info.nome;
        if (!trovate.has(k)) trovate.set(k, new Set());
        trovate.get(k).add(campo);
      }
    }
  }
  // Si esce con i NOMI delle sole variabili `Responsive`, non con i campi: la
  // risposta di `use_figma` ha un tetto di 20 kb per chiamata e Containment ha 54
  // famiglie. Il conto delle altre collection resta come numero, perché «zero
  // legami per modo» e «legami solo di tema» sono due diagnosi diverse.
  const resp = [...trovate.keys()].filter(k => k.startsWith('Responsive§')).map(k => k.slice(11));
  famiglie.push([nodo.name, nodo.id, nodi.length, resp, trovate.size - resp.length]);
}

return { page: page.name, pageId: page.id, campi: ['nome', 'id', 'nodi', 'perModoResponsive', 'nAltreCollection'], famiglie };
