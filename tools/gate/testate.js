// Genera la testata di ogni page di libreria: `page-header · <page>` in (0,0), 1440 di larghezza,
// bianca come le tavole guida (la versione blu era troppo pesante: rilievo dell'utente, 28/09).
// Dice in che page sei, a che cosa serve, come si leggono i colori dei cartigli, e porta a ogni
// sezione e all'Indice con un link. Come l'Indice e' una cache dei nomi: si RIGENERA.
// Idempotente: toglie la testata vecchia e sposta il resto della page della differenza d'altezza
// (l'offset applicato sta in sharedPluginData 'posteit/testata-offset' della page).
const W = 1440, GAP_SOTTO = 160
const BLU = 'VariableID:f24decb0165c2f2672651ccb55f9f477f9d75ab5/9484:1'
const GIALLO = 'VariableID:84c96223e3bdb2e9c4dd17949c04f7e68f38a2c9/9484:0'
const SALTA = ['Foundations', 'Pages'] // hanno una struttura loro: niente cartigli
const GROUPS = ['01 · FONDAMENTA E PAGINE', '02 · COMPONENTI', '03 · RISORSE']
const DESC = {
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

const ST = {}; for (const s of await figma.getLocalTextStylesAsync()) ST[s.name] = s
const V = {}
for (const c of await figma.variables.getLocalVariableCollectionsAsync()) {
  if (c.name !== '.Documentation') continue
  for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); V[v.name] = v }
}
V.blu = await figma.variables.getVariableByIdAsync(BLU); V.giallo = await figma.variables.getVariableByIdAsync(GIALLO)
const paint = v => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', v)
const indice = figma.root.children.find(p => p.name === 'Indice')
if (!indice) throw new Error('manca la page Indice')
await indice.loadAsync()
const indiceRoot = indice.children.find(c => c.name === 'indice')

async function T(par, chars, style, col, mode) {
  const t = figma.createText(); par.appendChild(t)
  await t.setTextStyleIdAsync(ST[style].id); await figma.loadFontAsync(t.fontName)
  t.characters = chars; t.fills = [paint(col)]
  if (mode === 'hug') t.textAutoResize = 'WIDTH_AND_HEIGHT'
  else { t.resize(mode, t.height); t.textAutoResize = 'HEIGHT' }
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
const link = (t, id) => t.setRangeHyperlink(0, t.characters.length, { type: 'NODE', value: id })
async function chip(par, label, id, fill, border) {
  const c = F(par, 'chip · ' + label, 'HORIZONTAL', 0, { pad: [4, 12, 4, 12], hug: true })
  c.cornerRadius = 999; c.fills = [paint(fill)]
  if (border) { c.strokes = [paint(border)]; c.strokeWeight = 1; c.strokeAlign = 'INSIDE'; c.strokesIncludedInLayout = true }
  const t = await T(c, label, '.documentation/token-name', V['ink/strong'], 'hug'); link(t, id)
}

// pastiglie vere, clonate dai cartigli
const PILL = {}
const out = []
let g = -1
const pagine = []
for (const p of figma.root.children) {
  if (p.isPageDivider) { g++; continue }
  if (g < 0 || p.name[0] === '.' || SALTA.includes(p.name)) continue
  if (!DESC[p.name]) throw new Error('page senza descrizione: ' + p.name)
  await p.loadAsync(); pagine.push({ p, g })
  const cerca = (n, d) => {
    if (d > 8 || n.type === 'INSTANCE' || n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') return
    const m = n.name.match(/^block — ([A-Z ]+) · /)
    if (m) { const k = TIER[m[1]]; if (k && !PILL[k]) { const pl = n.findOne(x => x.name === 'pill'); if (pl) PILL[k] = pl } return }
    if (n.children) for (const c of n.children) cerca(c, d + 1)
  }
  for (const c of p.children) cerca(c, 0)
}

for (const { p, g } of pagine) {
  const old = p.children.find(c => c.name.startsWith('page-header · '))
  if (old) old.remove()
  const prima = +(p.getSharedPluginData('posteit', 'testata-offset') || 0)

  const h = figma.createFrame(); p.appendChild(h); h.name = 'page-header · ' + p.name
  h.layoutMode = 'VERTICAL'; h.resize(W, 100); h.counterAxisSizingMode = 'FIXED'; h.primaryAxisSizingMode = 'AUTO'
  h.itemSpacing = 28; [h.paddingTop, h.paddingRight, h.paddingBottom, h.paddingLeft] = [64, 80, 56, 80]
  h.fills = [paint(V['section/color/surface/default'])]; h.clipsContent = false

  const top = F(h, 'top', 'HORIZONTAL', 24); top.primaryAxisAlignItems = 'SPACE_BETWEEN'
  await T(top, GROUPS[g] + '  ·  UI LIBRARY WEB', '.documentation/eyebrow-wide', V['accent/info'], 'hug')
  if (indiceRoot) { const t = await T(top, '← Torna all’Indice', '.documentation/label-strong', V['accent/info'], 'hug'); link(t, indiceRoot.id) }

  const head = F(h, 'head', 'VERTICAL', 12)
  await T(head, p.name, '.documentation/display', V['ink/strong'], 'hug')
  await T(head, DESC[p.name], '.documentation/title', V['ink/muted'], 880)

  // come si leggono i cartigli: tre strati
  const leg = F(h, 'legend', 'HORIZONTAL', 48, { pad: [24, 0, 0, 0] })
  leg.strokes = [paint(V['divider/color/rule'])]; leg.strokeTopWeight = 1; leg.strokeBottomWeight = 0; leg.strokeLeftWeight = 0; leg.strokeRightWeight = 0; leg.strokeAlign = 'INSIDE'
  for (const [lab, tiers] of [['SI LEGGE', ['documentation']], ['SI TRASCINA IN PAGINA', ['content', 'public', 'internal', 'structure']], ['INTERNO, NON SI USA DA SOLO', ['atom']]]) {
    const c = F(leg, 'layer · ' + lab, 'VERTICAL', 10, { hug: true })
    await T(c, lab, '.documentation/eyebrow-wide', V['ink/muted'], 'hug')
    const r = F(c, 'pills', 'HORIZONTAL', 6, { hug: true })
    for (const k of tiers) if (PILL[k]) { const pl = PILL[k].clone(); r.appendChild(pl); if (pl.layoutMode && pl.layoutMode !== 'NONE') pl.layoutSizingHorizontal = 'HUG' }
  }

  // in questa page: guide e sezioni, ciascuna un link
  const toc = F(h, 'toc', 'VERTICAL', 10)
  await T(toc, 'IN QUESTA PAGE', '.documentation/eyebrow-wide', V['ink/muted'], 'hug')
  const w = F(toc, 'items', 'HORIZONTAL', 6, { wrap: 6 })
  for (const c of p.children) {
    if (c === h) continue
    if (c.name.startsWith('guide · ')) await chip(w, 'Guida · ' + c.name.slice(8), c.id, V['tier/documentation/surface'], V['tier/documentation/border'])
    else await chip(w, c.name, c.id, V['tier/lane/surface'], V['tier/lane/border'])
  }

  const dopo = Math.round(h.height) + GAP_SOTTO
  const d = dopo - prima
  if (d) for (const c of p.children) if (c !== h) c.y += d
  h.x = 0; h.y = 0
  p.insertChild(0, h)
  p.setSharedPluginData('posteit', 'testata-offset', String(dopo))
  out.push(p.name + ' h' + Math.round(h.height) + ' Δ' + d)
}
return { out, pill: Object.keys(PILL), indice: indiceRoot && indiceRoot.id }
