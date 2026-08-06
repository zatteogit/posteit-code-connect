// Che cos'è una classe di UTILITÀ, in un posto solo.
//
// Serve a due domande diverse che devono dare la stessa risposta:
//   · `vaglia.mjs` — un selettore fatto SOLO di utility non identifica niente;
//   · `ancore.mjs --discrimina` — se due elementi presi dallo stesso selettore
//     differiscono solo per utility, sono lo stesso componente spaziato in due
//     modi, non due componenti.
// Tenute in due copie, le due liste divergono e le due domande cominciano a
// rispondere in modo incoerente sullo stesso dato.
//
// La forma è quella del generatore di Bootstrap 5 — il vendor del kit — non un
// elenco compilato guardando i casi che capitavano: prefisso, lato opzionale,
// breakpoint opzionale, valore anche negativo.
export const UTILITY = [
  /^[mp][trblxyse]?-(n)?\d+$/,                       // m-0, mb-3, mt-n1
  /^[mp][trblxyse]?-(sm|md|lg|xl|xxl)-(n)?\d+$/,     // py-sm-4, mb-md-2
  /^gap-(\d+|(sm|md|lg|xl)-\d+)$/,
  /^(d|order|col|row|offset)(-|$)/,
  /^(flex|align|justify|text|float|w|h|mw|mh|position|top|bottom|start|end)-/,
  /^(flex|row|clearfix|relative|absolute|sticky|fixed|equalize-height)$/,
  /^(hidden|visible|hide|show)-(xs|sm|md|lg|xl)$/,
  /^border-.*-not$/,
  /^fs-/,                                            // fs-large, fs-extrasmall: è tipografia, non identità
  /^(sr-only|visually-hidden)$/,                     // esiste per NON essere reso: non è mai l'ancora di niente
  /^(pull-left|pull-right|center-block)$/,           // i float di Bootstrap 3, che questo kit usa ancora
]

export const utility = c => UTILITY.some(r => r.test(c))

// Uno stato non è un componente diverso: è il componente in un altro stato, e in
// Figma è quasi sempre un asse variante. `li.active.level-value` accanto a
// `li.level-value` è la famiglia al completo, non due famiglie.
// Vale anche col prefisso del vendor che li scrive: `slick-active` e
// `slick-current` sono lo stato che il carosello mette da JS, non due componenti.
const STATI = ['active', 'disabled', 'open', 'closed', 'show', 'collapsed', 'selected', 'current']
const RE_STATO = new RegExp(`^([a-z][a-z0-9]*-)?(${STATI.join('|')})$`)
export const STATO = { has: c => RE_STATO.test(c) }

// Un modificatore della famiglia porta il nome della famiglia: `tag-success`
// sotto `.tag`, `main-pills-wrap-right` sotto `.main-pills-wrap`. È la
// convenzione BEM-ish del kit, ed è ciò che distingue una VARIANTE (che l'ancora
// deve prendere) da un'ALTRA COSA (che non deve).
// Il confronto e' sul RADICALE — il primo segmento prima del trattino — non sul
// prefisso intero. Il kit nomina i modificatori sul radicale corto: `box-danger`
// accanto a `box-messages`, `caption-bottom` accanto a `caption`. Chiedendo il
// prefisso intero, `box-danger` risultava estraneo a `.box-messages` e quattro
// famiglie di vetrina venivano bocciate per il loro stesso asse di varianti.
//
// Il rischio dell'allentamento e' reale — `content-footer` condivide il radicale
// con `content` e NON e' una sua variante — ed e' tenuto dal veto dei vicini in
// `--discrimina`: una classe che compare nel selettore di qualcun altro resta
// estranea comunque. Le due regole vanno lette insieme; separate, la prima e'
// troppo larga e la seconda troppo stretta.
const radice = c => c.split('-')[0]
export const modificatoreDi = (c, classiSel) => classiSel.some(b => c !== b && radice(c) === radice(b))
