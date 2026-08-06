// Lato Figma del CONFRONTO: la geometria delle famiglie ancorate, per variante.
//
// PERCHÉ È SEPARATO DA `dump_figma.js`. Quello fotografa TUTTE le famiglie e
// della geometria tiene solo un hash — serve a vedere che qualcosa si è mosso,
// non a dire che cosa. Qui serve il contrario: pochi nodi, tutti i numeri. Tenere
// le due cose nello stesso dump sfonderebbe il tetto di 20 kb per chiamata, che è
// già costato una page ricucita a mano.
//
// USO (una chiamata per page):
//   1) `node tools/gate/prepara_geometria.mjs` stampa, per ogni page, la riga NODI
//   2) incolla questo file, sostituisci PAGE_ID e NODI, esegui
//   3) salva il risultato in `scratchpad/gate/geometria-<page>.json`
//   4) `node tools/gate/confronta.mjs`

const PAGE_ID = 'INCOLLA_QUI';
const NODI = []; // [[id, 'nome famiglia'], …] — solo le famiglie con @ancora

// LA PAGE SI SPEZZA IN PARTI DICHIARATE, non a mano.
//
// PERCHÉ. Il tetto di 20 kb per risposta non è un incidente: è una proprietà
// permanente dello strumento, e due page lo sfondano stabilmente — Containment
// (27 famiglie ancorate) e Section (23). Il 06/08 sono state ritentate due volte
// a testa e troncate due volte a testa, sempre allo stesso punto: il dump è
// rimasto quello della sessione prima, e per mezza giornata `scatti.mjs` ha
// letto conteggi di varianti vecchi. Sette famiglie risultavano «non
// collassate» quando in Figma lo erano — il difetto non era nel file, era nel
// dump muto.
//
// La tentazione, a quel punto, è incollare due mezze risposte in un file solo.
// È esattamente ciò che l'intestazione di `dump_figma.js` vieta, e per la stessa
// ragione: un dump ricucito a mano non è più il risultato verbatim di una
// chiamata, e la rieseguibilità è l'unica cosa che questi file vendono. Quindi
// il taglio diventa un PARAMETRO — scritto nel risultato, ricontrollato dal
// fonditore — invece di un gesto.
//
// USO: `PARTE = [1, 2]` è «la prima metà di due». Le parti si emettono in
// chiamate separate, si salvano in `geometria-<page>.parte1di2.json` eccetera, e
// `node tools/gate/unisci_geometria.mjs` le fonde rifiutandosi se ne manca una.
const PARTE = [1, 1]; // [quale, quante]

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (!page || page.type !== 'PAGE') throw new Error('PAGE_ID non è una page: ' + PAGE_ID);
await figma.setCurrentPageAsync(page);

const r2 = n => Math.round(n * 100) / 100;

// Un colore Figma è 0-1 per canale; il kit lo dà in `rgb()`/`rgba()` 0-255.
// Si normalizza QUI, sul lato che ha il formato più strano, così il confronto in
// Node è un confronto di stringhe e non un posto in cui sbagliare una divisione.
function colore(paint) {
  if (!paint || paint.visible === false) return null;
  if (paint.type !== 'SOLID') return paint.type;
  const c = paint.color, a = paint.opacity === undefined ? 1 : paint.opacity;
  const v = x => Math.round(x * 255);
  return a >= 1 ? `rgb(${v(c.r)}, ${v(c.g)}, ${v(c.b)})` : `rgba(${v(c.r)}, ${v(c.g)}, ${v(c.b)}, ${r2(a)})`;
}
function primoColore(arr) {
  if (!Array.isArray(arr)) return null;
  for (const p of arr) { const c = colore(p); if (c) return c; }
  return null;
}

// Il primo TEXT in ordine di documento. NON `findOne` su tutto l'albero senza
// filtro: dentro un componente ci sono etichette nascoste, e un testo che non
// rende non è quello che il kit misura. `visible` va guardato su TUTTA la
// catena dei genitori, perché a nascondere è spesso il wrapper.
function primoTesto(nodo) {
  const visibile = n => { let x = n; while (x && x !== nodo.parent) { if (x.visible === false) return false; x = x.parent; } return true; };
  for (const t of nodo.findAll(n => n.type === 'TEXT')) if (visibile(t)) return t;
  return null;
}

function geometriaDi(v) {
  const pad = v.paddingTop === undefined ? null : [v.paddingTop, v.paddingRight, v.paddingBottom, v.paddingLeft].map(r2);
  const raggio = v.cornerRadius === figma.mixed
    ? [v.topLeftRadius, v.topRightRadius, v.bottomRightRadius, v.bottomLeftRadius].map(r2)
    : (v.cornerRadius === undefined ? null : [v.cornerRadius, v.cornerRadius, v.cornerRadius, v.cornerRadius].map(r2));
  // Lo spessore può essere per lato (`strokeTopWeight`…) oppure unico. Figma
  // tiene anche `strokeAlign`, che il CSS non ha: un bordo `OUTSIDE` da 1 occupa
  // spazio che il `border-box` del kit NON darebbe, ed è già stato la causa di
  // due pomelli larghi 22 invece di 20. Va riportato, non normalizzato via.
  //
  // ⚠ `strokeWeight` VALE 1 ANCHE SENZA NESSUNO STROKE. Al primo giro questa
  // sonda ha riportato un bordo `[1,1,1,1]` su tutte e dieci le famiglie di
  // Action, e nessuna ne ha uno: il numero c'era, il bordo no. Lo spessore è un
  // dato solo se `strokes` contiene almeno un paint VISIBILE — che è anche la
  // ragione per cui il colore si calcola prima e lo spessore dopo.
  const colBordo = primoColore(v.strokes);
  const bordo = !colBordo ? null : (v.strokeTopWeight !== undefined
    ? [v.strokeTopWeight, v.strokeRightWeight, v.strokeBottomWeight, v.strokeLeftWeight].map(r2)
    : (v.strokeWeight === undefined || v.strokeWeight === figma.mixed ? null : [v.strokeWeight, v.strokeWeight, v.strokeWeight, v.strokeWeight].map(r2)));
  const t = primoTesto(v);
  let tipo = null;
  if (t) {
    const lh = t.lineHeight;
    tipo = [
      t.fontSize === figma.mixed ? 'mixed' : r2(t.fontSize),
      t.fontName === figma.mixed ? 'mixed' : t.fontName.style,
      lh === figma.mixed ? 'mixed' : (lh.unit === 'AUTO' ? 'auto' : (lh.unit === 'PERCENT' ? r2(lh.value) + '%' : r2(lh.value))),
      primoColore(t.fills),
    ];
  }
  // ─────────────────────────────────────────────────────────────────────────
  // LA RADICE DELLA VARIANTE NON È SEMPRE LA SCATOLA CHE IL KIT MISURA.
  //
  // Su tutte e dieci le famiglie di Action la radice è **senza fill e senza
  // stroke**: `button/default/on-light` a `Size=xs, Type=primary` è un frame
  // 116×36 trasparente, e il rettangolo blu con il raggio sta un livello sotto.
  // L'ancora punta a `.btn` — che nel kit *è* la scatola dipinta — quindi
  // confrontare le due radici confronta due scatole diverse, e ogni differenza
  // che ne esce parla dell'involucro invece che del bottone.
  //
  // Si cerca quindi anche la prima discendente DIPINTA, in ampiezza: la più
  // vicina alla radice fra quelle che hanno un fill o uno stroke visibile.
  // Si riporta la profondità: `0` vuol dire che la radice dipinge e le due
  // misure coincidono; `>0` è a sua volta un dato — dice di quanto la famiglia
  // è avvolta, e un involucro che non corrisponde a niente nel markup è una
  // domanda sul modello, non un difetto di misura.
  // ─────────────────────────────────────────────────────────────────────────
  // Un TEXT non e' una scatola: il suo `fill` e' il colore delle lettere. Senza
  // questa esclusione `link/default` risultava avere una "scatola dipinta" 33x24
  // blu — che e' l'etichetta. Un componente senza sfondo deve poter dire di non
  // averne uno: `null` qui e' un'informazione, non un buco.
  const dipinge = n => n.visible !== false && n.type !== 'TEXT' && (primoColore(n.fills) || primoColore(n.strokes));
  let dipinta = null, profondita = 0;
  if (dipinge(v)) { dipinta = v; }
  else {
    let livello = (v.children || []).filter(c => c.visible !== false);
    while (livello.length && !dipinta && profondita < 6) {
      profondita++;
      dipinta = livello.find(dipinge) || null;
      if (!dipinta) livello = livello.flatMap(c => (c.children || []).filter(x => x.visible !== false));
    }
  }
  const scatola = !dipinta || dipinta === v ? null : [
    r2(dipinta.width), r2(dipinta.height),
    dipinta.paddingTop === undefined ? null : [dipinta.paddingTop, dipinta.paddingRight, dipinta.paddingBottom, dipinta.paddingLeft].map(r2),
    dipinta.cornerRadius === figma.mixed
      ? [dipinta.topLeftRadius, dipinta.topRightRadius, dipinta.bottomRightRadius, dipinta.bottomLeftRadius].map(r2)
      : (dipinta.cornerRadius === undefined ? null : [dipinta.cornerRadius, dipinta.cornerRadius, dipinta.cornerRadius, dipinta.cornerRadius].map(r2)),
    primoColore(dipinta.fills),
    primoColore(dipinta.strokes) ? (dipinta.strokeWeight === figma.mixed ? 'mixed' : r2(dipinta.strokeWeight)) : null,
    primoColore(dipinta.strokes),
    dipinta.strokeAlign || null,
  ];

  // ─────────────────────────────────────────────────────────────────────────
  // COME LA VARIANTE SI COMPORTA QUANDO IL CONTENITORE CAMBIA.
  //
  // Un contenitore di component set ha le regole di un frame: puo' avere
  // auto-layout, e allora le varianti dentro possono essere FILL. Cambia il
  // significato dei numeri qui sopra — la larghezza di una variante FILL non e'
  // una proprieta' del componente, e' del contenitore, e confrontarla col box
  // del kit non vuol dire niente. E il contrario e' un difetto vero: una
  // variante FIXED dove il kit e' fluido congela una misura che nel kit segue
  // il viewport, e non regge il primo ridimensionamento.
  //
  // Va letto sapendo che `layoutSizingHorizontal` esiste solo se il GENITORE ha
  // un auto-layout: su un set senza layoutMode le varianti sono FIXED per forza,
  // e quel FIXED non e' una scelta di modellazione ma l'assenza del contenitore
  // che la renderebbe possibile. Per questo si registra anche il layout del set.
  // ─────────────────────────────────────────────────────────────────────────
  return [
    v.name,
    r2(v.width), r2(v.height),
    pad, raggio,
    v.itemSpacing === undefined ? null : r2(v.itemSpacing),
    v.layoutMode || 'NONE',
    primoColore(v.fills),
    bordo, colBordo, v.strokeAlign || null,
    tipo,
    dipinta ? profondita : null, scatola,
    (v.layoutSizingHorizontal || null), (v.layoutSizingVertical || null),
    (v.layoutAlign || null), (v.layoutGrow === undefined ? null : v.layoutGrow),
    // ─────────────────────────────────────────────────────────────────────────
    // IL MODO A CUI QUESTA VARIANTE RENDE DAVVERO.
    //
    // Non e' il default della collection, e per 54 set su questo file non lo e'
    // mai stato: le varianti portano un modo esplicito proprio, e quelle con
    // l'asse breakpoint pinnano `Responsive=xs/sm/md/lg` in accordo col loro
    // nome. Ogni variante rende quindi GIA' al proprio breakpoint.
    //
    // Senza questo campo il confronto non lo sa e deve indovinare: il 06/08
    // l'ho accoppiato in blocco a 375 «perche' Figma legge al default», che e'
    // vero solo per i componenti singoli e per i set non pinnati. Registrarlo
    // qui e' la differenza fra un accoppiamento per convenzione e uno per dato.
    //
    // ⚠ E l'ASSENZA del pin e' essa stessa un difetto quando l'asse c'e': una
    // variante che si chiama `breakpoint=lg` e non porta il modo rende a xs, e
    // il suo nome mente. E' la classe «pin mancante» gia' nota in questo file.
    (function () {
      const e = v.explicitVariableModes || {};
      const k = Object.keys(e);
      if (!k.length) return null;
      return k.map(function (id) { return id + '=' + e[id]; }).join(',');
    })(),
    // ─────────────────────────────────────────────────────────────────────────
    // QUANDO «METTI L'AUTO-LAYOUT» E' UNA RISPOSTA SENSATA, E QUANDO NO.
    //
    // «La radice non ha auto-layout» sembra un difetto e spesso non lo e'. Su
    // cinque famiglie trovate cosi': due hanno ZERO FIGLI (un auto-layout su un
    // frame vuoto non vuol dire niente), una e' un anello con un arco e ha TUTTE
    // le coppie di figli sovrapposte (l'auto-layout non sa esprimere una
    // sovrapposizione), una ha un figlio a x=-5 — un `::before` che sborda di
    // proposito, che l'auto-layout romperebbe. Ne restavano due.
    //
    // Si registrano quindi i tre numeri che distinguono i casi, invece di
    // ripetere l'ispezione a mano: figli visibili, coppie sovrapposte, e figli
    // che escono dal box del genitore. Un auto-layout ha senso solo dove c'e' un
    // FLUSSO da esprimere — due o piu' figli affiancati che non si sovrappongono
    // e non sbordano.
    // ─────────────────────────────────────────────────────────────────────────
    ...(function () {
      const f = (v.children || []).filter(c => c.visible !== false);
      let sovr = 0, fuori = 0;
      for (let i = 0; i < f.length; i++) {
        const a = f[i];
        if (a.x < -0.5 || a.y < -0.5 || a.x + a.width > v.width + 0.5 || a.y + a.height > v.height + 0.5) fuori++;
        for (let j = i + 1; j < f.length; j++) {
          const b = f[j];
          if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) sovr++;
        }
      }
      return [f.length, sovr, fuori];
    })(),
  ];
}

const fuori = [];
// Il taglio è deterministico e non riordina: la parte `k` di `n` prende gli
// indici i con `i % n === k-1`. Interlacciare invece di spezzare a blocchi serve
// a distribuire le famiglie grosse fra le parti — spezzando a metà, la metà che
// contiene `password/requirement` sfonda comunque.
const [QUALE, QUANTE] = PARTE;
if (!(QUANTE >= 1 && QUALE >= 1 && QUALE <= QUANTE)) throw new Error('PARTE non valida: ' + JSON.stringify(PARTE));
const MIEI = NODI.filter((_, i) => i % QUANTE === QUALE - 1);

for (const voce of MIEI) {
  const id = voce[0], nome = voce[1];
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { fuori.push([nome, id, 'NON TROVATO', null]); continue; }
  const varianti = n.type === 'COMPONENT_SET' ? n.children : [n];
  // Le varianti con geometria IDENTICA si accorpano. Non e' compressione: e' il
  // dato giusto. `button/default/on-light` ha 16 varianti e due sole geometrie
  // (default 52 e xs 36) — elencarle sedici volte sfonda il tetto di 20 kb per
  // chiamata e non aggiunge niente, perche' cio' che il confronto col kit
  // guarda e' la forma, non il nome dello stato.
  const gruppi = new Map();
  for (const v of varianti) {
    const g = geometriaDi(v);
    const chiave = JSON.stringify(g.slice(1));
    if (!gruppi.has(chiave)) gruppi.set(chiave, { g, nomi: [] });
    gruppi.get(chiave).nomi.push(v.name);
  }
  fuori.push([nome, id, n.type === 'COMPONENT_SET' ? 'S' : 'C',
    [...gruppi.values()].map(x => [x.nomi.length, x.nomi[0], ...x.g.slice(1)]),
    n.type === 'COMPONENT_SET' ? (n.layoutMode || 'NONE') : null]);
}

return {
  page: page.name, pageId: page.id,
  // Il taglio viaggia DENTRO il risultato: è ciò che permette al fonditore di
  // accorgersi che manca una parte invece di produrre un dump a metà che sembra
  // intero. `attesi` è il conto totale, non quello di questa parte.
  parte: QUALE, parti: QUANTE, attesi: NODI.length,
  campi: ['nVarianti', 'unNome', 'w', 'h', 'padding', 'raggio', 'gap', 'layout', 'sfondo', 'bordo', 'bordoColore', 'bordoAllineamento', 'tipo', 'profonditaDipinta', 'scatolaDipinta', 'sizeH', 'sizeV', 'align', 'grow', 'modoEsplicito', 'nFigli', 'sovrapposti', 'fuoriBox'],
  campiScatola: ['w', 'h', 'padding', 'raggio', 'sfondo', 'bordo', 'bordoColore', 'bordoAllineamento'],
  famiglie: fuori,
};
