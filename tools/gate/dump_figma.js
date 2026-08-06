// Lato Figma del cancello di fedeltà: fotografa UNA page e scrive un JSON che
// `gate_fedelta.mjs` sa giudicare.
//
// PERCHÉ ESISTE. Fino al 05/08 lo stato «i componenti sono a posto» viveva in un
// TSV compilato a mano (`scratchpad/fedelta-*.tsv`). Un rapporto non è un
// cancello: invecchia in silenzio, e il 05/08 cinque voci di backlog su sei
// descrivevano un difetto che il file non aveva più o non aveva mai avuto.
// Questo dump esiste perché il verdetto si possa RIGENERARE, non rileggere.
//
// USO (una chiamata `use_figma` per page — mai un loop di setCurrentPageAsync):
//   1) scoperta:  return figma.root.children.map(p => ({id: p.id, name: p.name}))
//   2) per ogni page: incolla questo file, metti PAGE_ID, esegui, salva il
//      risultato in `scratchpad/gate/figma-<nome-page>.json`
//   3) node tools/gate/gate_fedelta.mjs
//
// Le N chiamate del passo 2 vanno emesse IN PARALLELO, in un solo messaggio.

const PAGE_ID = 'INCOLLA_QUI'; // es. '8827:39592'

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (!page || page.type !== 'PAGE') throw new Error('PAGE_ID non è una page: ' + PAGE_ID);
await figma.setCurrentPageAsync(page);

const cols = await figma.variables.getLocalVariableCollectionsAsync();
const primitive = cols.find(c => c.name === '.Primitives');
const idPrimitive = new Set(primitive ? primitive.variableIds : []);

// Un legame può essere scalare (`paddingLeft`) o un ARRAY di riferimenti
// (`fills`, `strokes`, `effects`). Una sonda che legge `ref.id` su un array
// restituisce `undefined` e quindi ZERO: il 05/08 questo ha prodotto tre page
// «pulite» che pulite non erano. Si contano entrambe le forme.
function legamiPrimitivi(nodo) {
  let n = 0;
  const bv = nodo.boundVariables || {};
  for (const campo of Object.keys(bv)) {
    const ref = bv[campo];
    const refs = Array.isArray(ref) ? ref : [ref];
    for (const r of refs) if (r && r.id && idPrimitive.has(r.id)) n++;
  }
  return n;
}

// Firma geometrica compatta: quel che serve per accorgersi che qualcosa si è
// mosso fra due esecuzioni. NON è la misura contro il kit — quella la fa
// `measure_kit`, e solo dove l'ancora è strutturata.
function firma(n) {
  const p = n.paddingTop !== undefined ? [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].join('/') : '-';
  return [
    Math.round(n.width * 100) / 100,
    Math.round(n.height * 100) / 100,
    p,
    n.itemSpacing === undefined ? '-' : n.itemSpacing,
    n.cornerRadius === figma.mixed ? 'mixed' : (n.cornerRadius === undefined ? '-' : n.cornerRadius),
    n.layoutMode || 'NONE'
  ].join('|');
}

// L'ANCORA si estrae QUI, non in Node, e la ragione è pratica: le descrizioni di
// questo file arrivano a migliaia di caratteri (quella di `link/lever` da sola
// ne fa 2 400), e restituirle tutte tronca il risultato dello strumento a metà
// page — è successo al primo tentativo. Si restituisce il derivato.
//
//   @ancora sel=".btn.btn-link" pagina="/pages/posteit/home.shtml"
//     forma STRUTTURATA: è ciò che rende la famiglia confrontabile con la resa
//     del kit, e oggi quasi nessuna ce l'ha. È il ratchet del cancello.
//   .classe-del-kit e file.css:riga
//     forma in prosa: dice che qualcuno ha guardato, non che cosa si misura.
const RE_STRUTT = /@ancora\s+([^\n]+)/;
const RE_CLASSE = /(?:^|[\s(`'"])\.([a-z][\w-]{2,})/g;
const RE_FILERIGA = /([\w./-]+\.(?:css|scss|shtml|html|js)):(\d+)/g;

// ⚠ FIGMA MEMORIZZA LA DESCRIZIONE CON LE ENTITÀ HTML. Scrivi
// `sel=".btn.btn-link"` e rileggi `sel=&quot;.btn.btn-link&quot;`; scrivi un
// selettore figlio `a > span` e rileggi `a &gt; span`. Non c'è nessun errore e
// niente lo segnala: il testo *sembra* giusto in tutte le anteprime, e il
// parsing restituisce `null`. È costata una passata intera di scritture — dieci
// ancore scritte, verificate contro il kit, e lette come assenti.
// L'ordine di decodifica non è indifferente: `&amp;` va per ultimo, altrimenti
// una stringa che contiene `&amp;quot;` verrebbe decodificata due volte.
function decodifica(s) {
  return s.replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&apos;/g, "'")
          .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
          .replace(/&amp;/g, '&');
}
function ancoraDi(descGrezza) {
  const desc = decodifica(descGrezza);
  const out = { sel: null, pagina: null, classi: [], riferimenti: [], lunghezza: desc.length };
  const s = RE_STRUTT.exec(desc);
  if (s) {
    const m1 = /sel="([^"]*)"/.exec(s[1]); if (m1) out.sel = m1[1];
    const m2 = /pagina="([^"]*)"/.exec(s[1]); if (m2) out.pagina = m2[1];
  }
  const classi = new Set();
  let m;
  RE_CLASSE.lastIndex = 0;
  while ((m = RE_CLASSE.exec(desc)) !== null) classi.add(m[1]);
  out.classi = [...classi].slice(0, 12);
  RE_FILERIGA.lastIndex = 0;
  while ((m = RE_FILERIGA.exec(desc)) !== null) out.riferimenti.push(m[1] + ':' + m[2]);
  out.riferimenti = out.riferimenti.slice(0, 8);
  return out;
}

const famiglie = [];
// Il deduplicatore tiene un Set di id e NON ispeziona i record già scritti: quelli
// sono array posizionali, e un `famiglie.some(f => f.id === nodo.id)` su un array
// confronta `undefined` con un id — non trova mai niente e non fallisce mai.
// È successo: convertendo il dump a record posizionali il predicato è rimasto
// quello degli oggetti, i 4 componenti sciolti di Feedback (che stanno sia in
// `page.children` sia nel risultato di `findAllWithCriteria`) sono stati contati
// due volte, e il totale è passato da 171 a 175 famiglie senza che nessuno
// avesse creato niente. L'ha trovato il cancello stesso, confrontando due
// esecuzioni: è la ragione per cui un censimento va rieseguito, non riletto.
const visti = new Set();
for (const nodo of page.children.concat(page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] }))) {
  if (nodo.type !== 'COMPONENT_SET' && nodo.type !== 'COMPONENT') continue;
  // una variante non è una famiglia: la famiglia è il set che la contiene
  if (nodo.type === 'COMPONENT' && nodo.parent && nodo.parent.type === 'COMPONENT_SET') continue;
  if (visti.has(nodo.id)) continue;
  visti.add(nodo.id);

  const varianti = nodo.type === 'COMPONENT_SET' ? nodo.children : [nodo];
  let primitivi = 0, nodi = 0;
  for (const v of varianti) {
    primitivi += legamiPrimitivi(v); nodi++;
    for (const d of v.findAll(() => true)) { primitivi += legamiPrimitivi(d); nodi++; }
  }

  // `parent === null` NON identifica un ghost: anche un main REMOTO non ha
  // parent, e su un file con library esterne il test ingenuo dà 56 ghost dove
  // ce ne sono 8. Il test è la congiunzione.
  const ghost = nodo.parent === null && nodo.remote === false && nodo.removed === false;

  const a = ancoraDi(nodo.description || '');
  // RECORD POSIZIONALI, non oggetti. Non è micro-ottimizzazione: la risposta di
  // `use_figma` ha un tetto di 20 kb per chiamata, e con gli oggetti Containment
  // lo sfondava — il 58% del payload erano i NOMI DELLE CHIAVI, ripetuti 54
  // volte. Chi lo ha eseguito ha dovuto spezzare la page in due chiamate e
  // ricucirle a mano: un dump ricucito a mano non è più il risultato verbatim di
  // una chiamata, e la riproducibilità è l'unica ragione per cui questo file
  // esiste. L'intestazione `campi` rende il formato auto-descrittivo.
  //
  // `componentPropertyDefinitions` si legge dal SET: su una variante lancia.
  // `impronta` è l'hash delle firme delle varianti, non il loro elenco: serve a
  // vedere che qualcosa si è mosso fra due esecuzioni. Se cambia senza che
  // nessuno abbia scritto, è una domanda.
  famiglie.push([
    nodo.name, nodo.id, nodo.type === 'COMPONENT_SET' ? 'S' : 'C', ghost ? 1 : 0,
    a.sel, a.pagina, a.classi.join(' '), a.riferimenti.join(' '), a.lunghezza,
    Object.keys(nodo.componentPropertyDefinitions || {}).length,
    varianti.length,
    (function (s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(16); })(varianti.map(v => v.name + '→' + firma(v)).join('¶')),
    nodi, primitivi
  ]);
}

// Igiene della tavola, ai due livelli. Il secondo è quello che si dimentica:
// una section può essere internamente perfetta e stare fuori fila sulla page.
const sezioni = page.children.filter(c => c.type === 'SECTION');
const sciolto = page.children.filter(c => c.type !== 'SECTION').map(c => c.name + ' [' + c.type + ']');
const ordinate = sezioni.slice().sort((a, b) => a.x - b.x);
const gutter = [];
for (let i = 1; i < ordinate.length; i++) {
  gutter.push({
    tra: ordinate[i - 1].name + ' → ' + ordinate[i].name,
    valore: Math.round((ordinate[i].x - (ordinate[i - 1].x + ordinate[i - 1].width)) * 10) / 10
  });
}
const tavola = sezioni.map(s => {
  const k = s.children;
  if (!k.length) return { sezione: s.name, vuota: true };
  const minX = Math.min(...k.map(c => c.x)), minY = Math.min(...k.map(c => c.y));
  const maxX = Math.max(...k.map(c => c.x + c.width)), maxY = Math.max(...k.map(c => c.y + c.height));
  let sovrapposti = 0;
  for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) {
    const a = k[i], b = k[j];
    if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) sovrapposti++;
  }
  // Un margine NEGATIVO non è un margine: è un componente che esce dalla sezione.
  return {
    sezione: s.name, y: s.y,
    margini: [minY, Math.round((s.width - maxX) * 10) / 10, Math.round((s.height - maxY) * 10) / 10, minX],
    sovrapposti
  };
});

return {
  page: page.name, pageId: page.id,
  campi: ['nome', 'id', 'tipo', 'ghost', 'sel', 'pagina', 'classi', 'riferimenti', 'lunghezzaDescrizione', 'nProperty', 'nVarianti', 'impronta', 'nodi', 'legamiPrimitivi'],
  famiglie,
  tavola: { sezioni: tavola, sciolto, gutter }
};
