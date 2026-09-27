// Genera la page «Indice» (subito dopo Cover) dai cartigli del file.
// E' una cache dei nomi: diverge alla prima rinomina, quindi si RIGENERA, non si corregge a mano.
// Uso: incollare in use_figma con DATA aggiornata. Idempotente: svuota la page e la ricostruisce.
// Legge: i separatori `---` (gruppi), i frame `guide · <x>` (tavole guida), i blocchi
// `block — <TIER> · <nome>` fino a profondita' 8, fermandosi su INSTANCE/COMPONENT/SET.
const DATA = '27/09/2026'
const W = 1920, PADX = 120, COLS = 3, GAP = 32
const BLU = 'VariableID:f24decb0165c2f2672651ccb55f9f477f9d75ab5/9484:1'
const GIALLO = 'VariableID:84c96223e3bdb2e9c4dd17949c04f7e68f38a2c9/9484:0'
const GROUPS = [
  { n: '01', t: 'Fondamenta e pagine', d: 'I token, le schermate composte con la libreria e le fasce già pronte: da qui si parte.' },
  { n: '02', t: 'Componenti', d: 'I pezzi della libreria, famiglia per famiglia.' },
  { n: '03', t: 'Risorse', d: 'Il guscio di pagina, le immagini di esempio e ciò che sta fuori dal sistema principale.' },
]
const DESC = {
  'Foundations': 'Colori, tipografia, griglia, spaziature, raggi, spessori, ombre e motion: i token, e come si sceglie fra l’uno e l’altro.',
  'Pages': 'Le schermate del sito ricomposte con la libreria, a quattro breakpoint. È il posto dove vedere i pezzi in contesto.',
  'Content sections': 'Fasce di pagina già composte: hero, abstract, card, pannelli, ricerca. Per comporre una pagina si parte da qui.',
  'Action': 'Bottoni, gruppi di bottoni e link.',
  'Display': 'Tutto ciò che mostra contenuto: card, box, accordion, liste, tabelle, caroselli, media.',
  'Feedback': 'Lo stato e la risposta del sistema: progress, messaggi, esiti, tag.',
  'Input': 'I campi dei form: testo, select, toggle, slider, upload.',
  'Navigation': 'Header e footer, menu, tab, breadcrumb, paginazione.',
  'Overlay': 'Ciò che si apre sopra la pagina: modali, popover, scrim.',
  'Layout': 'Il guscio di pagina e le strutture che reggono la composizione.',
  'Image assets': 'Immagini e illustrazioni di esempio usate nelle schermate.',
  'Extra': 'Pezzi fuori dal sistema principale — TG Poste, cookie banner, DEM, barre di Safari — e gli strumenti della documentazione.',
}
const TIER = { COMPONENT: 'public', 'BUILDING BLOCK': 'internal', ATOM: 'atom', STRUCTURE: 'structure', CONTENT: 'content', DOCUMENTATION: 'documentation' }

// ---------- dati ----------
// i gruppi sono i divisori di page: il primo sta subito dopo Cover (e Indice)
const pages = []; let g = -1
for (const p of figma.root.children) {
  if (p.isPageDivider) { g++; continue }
  if (g < 0 || p.name[0] === '.' || p.name[0] === '_') continue
  if (!GROUPS[g]) throw new Error('page fuori gruppo: ' + p.name)
  if (!DESC[p.name]) throw new Error('page senza descrizione: ' + p.name)
  await p.loadAsync()
  const guides = p.children.filter(c => c.name.startsWith('guide · ')).map(c => ({ name: c.name.slice(8), id: c.id }))
  const testata = p.children.find(c => c.name.startsWith('page-header · ')) // tools/gate/testate.js
  const secs = []
  for (const s of p.children) {
    if (s.name.startsWith('guide · ') || s.name.startsWith('page-header · ')) continue
    const items = []
    const w = (n, d) => {
      if (d > 8) return
      const m = n.name.match(/^block — ([A-Z ]+) · (.+)$/)
      if (m) { if (!/ anatomy$/.test(m[2]) && TIER[m[1]]) items.push({ tier: TIER[m[1]], name: m[2], id: n.id }); return }
      // un set fuori dai cartigli (gli asset, le barre di Safari) entra come chip neutro
      if (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET')) { items.push({ tier: 'lane', name: n.name, id: n.id }); return }
      if (n.type === 'INSTANCE' || n.type === 'COMPONENT') return
      if (/ — (xs|sm|md|lg)\b/.test(n.name)) return // le bande delle schermate: niente cartigli dentro
      if (n.children) for (const c of n.children) w(c, d + 1)
    }
    w(s, 0)
    secs.push({ name: s.name, id: s.id, items })
  }
  pages.push({ g, name: p.name, id: p.id, head: testata && testata.id, guides, secs })
}
const tot = { content: 0, public: 0, internal: 0, structure: 0, atom: 0 }
for (const p of pages) for (const s of p.secs) for (const i of s.items) if (i.tier in tot) tot[i.tier]++

// ---------- stili e colori ----------
const ST = {}; for (const s of await figma.getLocalTextStylesAsync()) ST[s.name] = s
if (!ST['.documentation/display']) {
  const d = figma.createTextStyle(); d.name = '.documentation/display'
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' })
  d.fontName = { family: 'Inter', style: 'Bold' }; d.fontSize = 64
  d.lineHeight = { unit: 'PIXELS', value: 72 }; d.letterSpacing = { unit: 'PIXELS', value: -1 }
  d.description = 'Titolo di copertina delle tavole di documentazione (Indice).'
  ST[d.name] = d
}
const V = {}
for (const c of await figma.variables.getLocalVariableCollectionsAsync()) {
  if (c.name !== '.Documentation') continue
  for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); V[v.name] = v }
}
V.blu = await figma.variables.getVariableByIdAsync(BLU)
V.giallo = await figma.variables.getVariableByIdAsync(GIALLO)
for (const k of ['section/color/surface/default', 'section/color/border/card', 'ink/strong', 'ink/muted', 'ink/faint', 'accent/info', 'text/inverted', 'divider/color/rule', 'blu', 'giallo'])
  if (!V[k]) throw new Error('variabile mancante: ' + k)
const paint = v => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', v)

// pill: clonata da un cartiglio vero di ogni tier, cosi' la legenda e' identica a cio' che si vede sulle page
const PILL = {}
for (const p of pages) for (const s of p.secs) for (const i of s.items) {
  if (PILL[i.tier] || i.tier === 'lane') continue
  const b = await figma.getNodeByIdAsync(i.id); const pl = b && b.findOne(n => n.name === 'pill')
  if (pl) PILL[i.tier] = pl
}

// ---------- costruttori ----------
async function T(par, chars, style, col, mode) {
  const t = figma.createText(); par.appendChild(t)
  await t.setTextStyleIdAsync(ST[style].id); await figma.loadFontAsync(t.fontName)
  t.characters = chars; t.fills = [paint(col)]
  if (mode === 'hug') t.textAutoResize = 'WIDTH_AND_HEIGHT'
  else if (typeof mode === 'number') { t.resize(mode, t.height); t.textAutoResize = 'HEIGHT' }
  else { t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL' }
  return t
}
function F(par, name, dir, gap, o = {}) {
  const f = figma.createFrame(); par.appendChild(f); f.name = name
  f.layoutMode = dir; f.itemSpacing = gap; f.fills = []; f.clipsContent = false
  if (o.pad) [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = o.pad
  if (par.layoutMode && par.layoutMode !== 'NONE') f.layoutSizingHorizontal = o.hug ? 'HUG' : 'FILL'
  f.layoutSizingVertical = 'HUG'
  if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.wrap }
  return f
}
function surf(f, fill, border, r) {
  f.fills = [paint(fill)]
  if (border) { f.strokes = [paint(border)]; f.strokeWeight = 1; f.strokeAlign = 'INSIDE'; f.strokesIncludedInLayout = true }
  f.cornerRadius = r
}
const link = (t, id) => t.setRangeHyperlink(0, t.characters.length, { type: 'NODE', value: id })
async function chip(par, label, tier, id) {
  const c = F(par, 'chip · ' + label, 'HORIZONTAL', 0, { pad: [4, 12, 4, 12], hug: true })
  surf(c, V['tier/' + tier + '/surface'], V['tier/' + tier + '/border'], 999)
  const t = await T(c, label, '.documentation/token-name', tier === 'atom' ? V['ink/muted'] : V['ink/strong'], 'hug')
  link(t, id); return c
}
function rule(par) { const r = figma.createFrame(); par.appendChild(r); r.name = 'rule'; r.resize(10, 1); r.layoutSizingHorizontal = 'FILL'; r.fills = [paint(V['divider/color/rule'])]; return r }
async function heading(par, eyebrow, title, desc) {
  const h = F(par, 'heading', 'VERTICAL', 8)
  await T(h, eyebrow, '.documentation/eyebrow-wide', V['accent/info'], 'hug')
  await T(h, title, '.documentation/page-title', V['ink/strong'], 'hug')
  if (desc) await T(h, desc, '.documentation/body', V['ink/muted'], 760)
  return h
}

// ---------- page e radice ----------
let page = figma.root.children.find(p => p.name === 'Indice')
if (!page) { page = figma.createPage(); page.name = 'Indice'; figma.root.insertChild(1, page) }
await page.loadAsync()
for (const c of [...page.children]) c.remove()
const root = figma.createFrame(); page.appendChild(root); root.name = 'indice'
root.layoutMode = 'VERTICAL'; root.resize(W, 100); root.counterAxisSizingMode = 'FIXED'; root.primaryAxisSizingMode = 'AUTO'
root.itemSpacing = 0; root.clipsContent = false; root.fills = [paint(V['section/color/surface/default'])]
root.x = 0; root.y = 0

// ---------- testata ----------
const hero = F(root, 'hero', 'VERTICAL', 24, { pad: [120, PADX, 104, PADX] }); hero.fills = [paint(V.blu)]
const bar = figma.createFrame(); hero.appendChild(bar); bar.name = 'accent'; bar.resize(72, 6); bar.fills = [paint(V.giallo)]
await T(hero, 'POSTE.IT  ·  UI LIBRARY WEB', '.documentation/eyebrow-wide', V.giallo, 'hug')
await T(hero, 'Indice', '.documentation/display', V['text/inverted'], 'hug')
await T(hero, 'Dove sta ogni cosa, e che cosa si può usare. Ogni nome in questa pagina è un collegamento: portaci il cursore e segui il link.', '.documentation/title', V['text/inverted'], 880)
const stats = F(hero, 'stats', 'HORIZONTAL', 64, { pad: [32, 0, 0, 0] })
for (const [k, lab] of [['content', 'fasce pronte'], ['public', 'componenti'], ['internal', 'building block'], ['structure', 'strutture'], ['atom', 'pezzi interni']]) {
  const s = F(stats, 'stat · ' + lab, 'VERTICAL', 0, { hug: true })
  await T(s, String(tot[k]), '.documentation/page-title', V['text/inverted'], 'hug')
  await T(s, lab, '.documentation/note', V.giallo, 'hug')
}

const body = F(root, 'body', 'VERTICAL', 112, { pad: [104, PADX, 120, PADX] })

// ---------- come si legge ----------
const read = F(body, 'chapter · Come si legge', 'VERTICAL', 40)
await heading(read, 'COME SI LEGGE', 'Tre strati, tre colori', 'Ogni blocco del file porta in testa una pastiglia colorata: dice se quel pezzo si legge, si usa o vive dentro un altro. È la stessa pastiglia che trovi qui sotto.')
const lanes = F(read, 'lanes', 'HORIZONTAL', GAP)
const LANES = [
  { k: 'documentation', e: 'SPIEGAZIONE', t: 'Si legge', items: [['documentation', 'Tavole guida e anatomie: come è fatto un componente, come cambia per breakpoint, quando usarlo e quando no. Stanno in cima alla page o subito prima del componente.']] },
  { k: 'public', e: 'DA USARE', t: 'Si trascina in pagina', items: [
    ['content', 'Una fascia di pagina già composta: il punto di partenza più veloce.'],
    ['public', 'Un componente autonomo: si mette in pagina e si configura dalle property.'],
    ['internal', 'Un pezzo che entra negli slot di un componente: una voce, una riga, un campo.'],
    ['structure', 'Un contenitore che organizza altri pezzi: pannello, fieldset, guscio di pagina.']] },
  { k: 'atom', e: 'INTERNO', t: 'Vive dentro i componenti', items: [['atom', 'Una parte della struttura interna di un componente. Non esce in libreria — il nome comincia col punto — e si modifica solo per correggere il componente che lo usa.']] },
]
for (const L of LANES) {
  const c = F(lanes, 'lane · ' + L.e, 'VERTICAL', 24, { pad: [32, 32, 32, 32] })
  c.layoutSizingVertical = 'FILL'
  surf(c, V['tier/' + L.k + '/surface'], V['tier/' + L.k + '/border'], 16)
  const h = F(c, 'head', 'VERTICAL', 4)
  await T(h, L.e, '.documentation/eyebrow-wide', V['tier/' + L.k + '/pill'], 'hug')
  await T(h, L.t, '.documentation/section-title', V['ink/strong'], 'hug')
  for (const [tier, txt] of L.items) {
    const it = F(c, 'item · ' + tier, 'VERTICAL', 8)
    if (PILL[tier]) { const pl = PILL[tier].clone(); it.appendChild(pl); if (pl.layoutMode && pl.layoutMode !== 'NONE') pl.layoutSizingHorizontal = 'HUG' }
    await T(it, txt, '.documentation/body', V['ink/muted'])
  }
}

// ---------- come si cerca ----------
const find = F(body, 'chapter · Come si cerca', 'VERTICAL', 40)
await heading(find, 'COME SI CERCA', 'Tre regole sui nomi', 'Il nome di un pezzo dice già dove cercarlo. Con ⌘F Figma cerca fra i layer di tutto il file.')
const rules = F(find, 'rules', 'HORIZONTAL', GAP)
const RULES = [
  ['Cerca la classe del kit', 'Il nome del componente ricalca la classe CSS: chi parte dal markup cerca la classe. Dove il nome diverge, la classe sta nell’ultima riga della descrizione, «Kit: …».'],
  ['L’underscore è un contesto', 'footer_milano-cortina è il footer nella versione per Milano Cortina: stessa famiglia, un’altra occasione. Prima dell’underscore c’è sempre il componente base.'],
  ['Il punto vuol dire interno', '.tab-line vive dentro tab e non si usa da solo. Se in libreria non lo trovi è voluto: il punto iniziale lo esclude dalla pubblicazione.'],
]
for (const [i, [t, d]] of RULES.entries()) {
  const r = F(rules, 'rule · ' + (i + 1), 'VERTICAL', 12, { pad: [24, 0, 0, 0] })
  r.strokes = [paint(V['ink/strong'])]; r.strokeTopWeight = 2; r.strokeBottomWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeAlign = 'INSIDE'
  await T(r, String(i + 1).padStart(2, '0'), '.documentation/eyebrow-wide', V['accent/info'], 'hug')
  await T(r, t, '.documentation/title', V['ink/strong'])
  await T(r, d, '.documentation/body', V['ink/muted'])
}

// ---------- gruppi di page ----------
// una famiglia con piu' di WIDE voci va a tutta larghezza, con le sezioni su tre colonne
const WIDE = 50
const size = p => p.secs.reduce((a, s) => a + s.items.length, 0)
async function section(par, s) {
  const sc = F(par, 'section · ' + s.name, 'VERTICAL', 10)
  const st = await T(sc, s.name, '.documentation/label-strong', V['ink/strong'], 'hug'); link(st, s.id)
  if (!s.items.length) { await T(sc, 'Solo esempi di composizione, senza componenti propri.', '.documentation/note', V['ink/faint']); return sc }
  const w = F(sc, 'items', 'HORIZONTAL', 6, { wrap: 6 })
  for (const i of s.items) await chip(w, i.name, i.tier, i.id)
  return sc
}
async function card(par, p) {
  const k = F(par, 'page · ' + p.name, 'VERTICAL', 24, { pad: [32, 32, 32, 32] })
  surf(k, V['section/color/surface/default'], V['section/color/border/card'], 16)
  const h = F(k, 'head', 'VERTICAL', 4)
  const first = p.head || (p.guides[0] || p.secs[0] || { id: p.id }).id
  const tt = await T(h, p.name, '.documentation/section-title', V['ink/strong'], 'hug'); link(tt, first)
  const n = p.secs.reduce((a, s) => a + s.items.filter(i => i.tier !== 'atom' && i.tier !== 'documentation').length, 0)
  const na = p.secs.reduce((a, s) => a + s.items.filter(i => i.tier === 'atom').length, 0)
  const meta = n ? n + ' in libreria' + (na ? ' · ' + na + (na === 1 ? ' interno' : ' interni') : '') : p.secs.length + ' sezioni'
  await T(h, meta, '.documentation/meta', V['ink/faint'], 'hug')
  await T(k, DESC[p.name], '.documentation/body', V['ink/muted'], size(p) > WIDE ? 760 : undefined)
  rule(k)
  if (p.guides.length) {
    const s = F(k, 'section · Guide', 'VERTICAL', 10)
    await T(s, 'Guida', '.documentation/label-strong', V['ink/strong'], 'hug')
    const w = F(s, 'items', 'HORIZONTAL', 6, { wrap: 6 })
    for (const gd of p.guides) await chip(w, gd.name, 'documentation', gd.id)
  }
  const any = p.secs.some(s => s.items.length)
  if (!any) {
    const w = F(k, 'items', 'HORIZONTAL', 6, { wrap: 6 })
    for (const s of p.secs) await chip(w, s.name, 'lane', s.id)
  } else if (size(p) > WIDE) {
    const row = F(k, 'sections', 'HORIZONTAL', 48)
    const cols = []; for (let c = 0; c < COLS; c++) cols.push(F(row, 'column', 'VERTICAL', 24))
    for (const s of p.secs) await section(cols.reduce((a, b) => (b.height < a.height ? b : a)), s)
  } else for (const s of p.secs) await section(k, s)
  return k
}
for (const [gi, G] of GROUPS.entries()) {
  const ch = F(body, 'chapter · ' + G.t, 'VERTICAL', 40)
  await heading(ch, G.n, G.t, G.d)
  const mine = pages.filter(p => p.g === gi)
  for (const p of mine.filter(p => size(p) > WIDE)) await card(ch, p)
  const grid = F(ch, 'grid', 'HORIZONTAL', GAP)
  const cols = []; for (let c = 0; c < COLS; c++) { const f = F(grid, 'column', 'VERTICAL', GAP); cols.push(f) }
  for (const p of mine.filter(p => size(p) <= WIDE)) {
    const col = cols.reduce((a, b) => (b.height < a.height ? b : a))
    await card(col, p)
  }
}

// ---------- piede ----------
const foot = F(body, 'footer', 'VERTICAL', 8)
rule(foot)
await T(foot, 'Generato dai cartigli del file con tools/gate/indice.js il ' + DATA + '. È una fotografia dei nomi: quando una famiglia cambia, l’indice si rigenera, non si corregge a mano.', '.documentation/note', V['ink/faint'])

root.setSharedPluginData('posteit', 'indice', DATA)
return { page: page.id, root: root.id, h: Math.round(root.height), pages: pages.map(p => p.name + ':' + p.secs.length), tot, pill: Object.keys(PILL) }
