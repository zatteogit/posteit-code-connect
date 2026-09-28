// Disegna le misure sulle anatomie (28/09, rilievo dell'utente: «nelle anatomie non vedo disegnati padding, raggi»).
// Per ogni blocco `block — DOCUMENTATION · … anatomy`, sul primo esemplare:
// - la SUPERFICIE è l'esemplare se dipinge, altrimenti il primo discendente in auto-layout che dipinge; il padding
//   sta spesso un livello sotto (card: `wrap` dipinge, `panel` ha il padding) e ci si scende finché serve;
// - padding: una fascia `.doc-measure kind=band` (rosa, overlay/padding/*) per lato > 0;
// - gap: una fascia `kind=gap` (blu, overlay/margin/*) fra OGNI coppia di figli consecutivi, nella superficie e nei
//   suoi frame in auto-layout fino a quattro livelli (una volta per contenitore), e il padding dei frame interni (il margin del kit) (titolo → tag → testo); non si entra nelle istanze annidate
//   (bottoni, icone), che hanno la loro anatomia;
// - raggio: un CERCHIO di diametro 2r tangente all'angolo in alto a sinistra (overlay/box/border) e l'etichetta
//   `kind=radius`; anche sugli esemplari senza auto-layout (immagini, dot, barre).
// - valori RESPONSIVE: se il campo è legato a una variabile che cambia per banda (catena di alias risolta modo per
//   modo sulla collection Responsive), l'etichetta li dice tutti: `16 · sm 24`. Il disegno è quello del modo
//   dell'esemplare.
// - le immagini fotografiche dell'esemplare si schiariscono (fill IMAGE a opacità 0,35): l'anatomia parla della
//   struttura, e sopra una foto piena le misure non si leggono.
// Le misure sono ABSOLUTE nello specimen e si chiamano `misura · …`: una seconda corsa le toglie e le rifà.
// Si incolla con BLOCCHI = [id…] o null (tutti).
const BLOCCHI = __BLOCCHI__
const set = await figma.getNodeByIdAsync('24036:181723')
const V_BAND = set.children.find(v => v.name === 'kind=band'), V_GAP = set.children.find(v => v.name === 'kind=gap'), V_RAD = set.children.find(v => v.name === 'kind=radius')
let ARC = null, RESP = null
const COLL = {}
for (const c of await figma.variables.getLocalVariableCollectionsAsync()) { COLL[c.id] = c; if (c.name === 'Responsive') RESP = c; if (c.name === '.Documentation') for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); if (v.name === 'overlay/box/border') ARC = v } }
const BANDE = ['xs', 'sm', 'md', 'lg'].map(n => RESP.modes.find(m => m.name === n)).filter(Boolean)
async function risolvi(v, modo) {
  for (let k = 0; k < 12 && v; k++) {
    const c = COLL[v.variableCollectionId]; const m = c && c.id === RESP.id ? modo : (c ? c.defaultModeId : Object.keys(v.valuesByMode)[0])
    const x = v.valuesByMode[m] !== undefined ? v.valuesByMode[m] : Object.values(v.valuesByMode)[0]
    if (x && x.type === 'VARIABLE_ALIAS') { v = await figma.variables.getVariableByIdAsync(x.id); continue }
    return x
  }
  return null
}
const fmt = x => String(Math.round(x * 10) / 10)
// il valore di un campo, con le bande se il legame cambia per banda
async function etichetta(nodo, campo, val) {
  const b = nodo.boundVariables && nodo.boundVariables[campo]; const id = b && (Array.isArray(b) ? b[0] && b[0].id : b.id)
  if (!id) return fmt(val)
  const v = await figma.variables.getVariableByIdAsync(id); if (!v) return fmt(val)
  const r = []; for (const m of BANDE) r.push(await risolvi(v, m.modeId))
  if (r.some(x => typeof x !== 'number') || r.every(x => x === r[0])) return fmt(val)
  const out = [fmt(r[0])]; for (let k = 1; k < r.length; k++) if (r[k] !== r[k - 1]) out.push(BANDE[k].name + ' ' + fmt(r[k]))
  return out.join(' · ')
}
const dip = n => (n.fills && n.fills.some && n.fills.some(f => f.visible !== false && (f.opacity ?? 1) > 0)) || (n.strokes && n.strokes.length)
const auto = n => n.layoutMode === 'VERTICAL' || n.layoutMode === 'HORIZONTAL'
const vivi = n => (n.children || []).filter(c => c.visible !== false && c.layoutPositioning !== 'ABSOLUTE')
function superficie(i) {
  if (dip(i) && auto(i)) return i
  const q = [i]
  while (q.length) { const n = q.shift(); for (const c of (n.children || [])) { if (c.visible === false || c.type === 'INSTANCE') continue; if (auto(c) && dip(c)) return c; if (c.children) q.push(c) } }
  return auto(i) ? i : null
}
const blocchi = []
if (BLOCCHI) for (const id of BLOCCHI) blocchi.push(await figma.getNodeByIdAsync(id))
else for (const p of figma.root.children) { if (p.isPageDivider || ['Cover', 'Indice', 'Foundations', 'Pages'].includes(p.name)) continue; await p.loadAsync(); blocchi.push(...p.findAll(n => n.type === 'FRAME' && /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) }
const conta = {}
for (const b of blocchi) {
  if (!b) continue
  const sp = b.findOne(n => n.name === 'specimen'); if (!sp) continue
  for (const k of sp.children.filter(k => k.name.startsWith('misura · '))) k.remove()
  const inst = sp.children.find(k => k.layoutPositioning !== 'ABSOLUTE'); if (!inst) continue
  const sb = sp.absoluteBoundingBox
  // le etichette di due fasce vicine si sovrappongono: la seconda si sposta verso un capo della fascia
  const posate = []
  const urta = (r) => posate.some(p => r.x < p.x + p.w && p.x < r.x + r.w && r.y < p.y + p.h && p.y < r.y + r.h)
  const fascia = (V, nome, x, y, w, h, val) => {
    if (w < 1 || h < 1) return 0
    const m = V.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · ' + nome
    m.resize(Math.max(1, w), Math.max(1, h)); m.x = x; m.y = y
    const k = Object.keys(m.componentProperties).find(k => k.startsWith('value')); m.setProperties({ [k]: typeof val === 'string' ? val : fmt(val) })
    const bg = m.findOne(n => n.name === 'badge')
    const rett = () => { const r = bg.absoluteBoundingBox; return { x: r.x - sb.x, y: r.y - sb.y, w: r.width, h: r.height } }
    for (const a of ['CENTER', 'MIN', 'MAX']) { try { m.primaryAxisAlignItems = a } catch (e) {} ; if (!urta(rett())) break }
    posate.push(rett())
    return 1
  }
  const raggio = async (nodo) => {
    const r0 = typeof nodo.cornerRadius === 'number' ? nodo.cornerRadius : nodo.topLeftRadius
    if (!(r0 > 0)) return 0
    const bb = nodo.absoluteBoundingBox, r = Math.min(r0, bb.height / 2, bb.width / 2)
    const x0 = bb.x - sb.x, y0 = bb.y - sb.y
    const a = figma.createEllipse(); sp.appendChild(a); a.layoutPositioning = 'ABSOLUTE'; a.name = 'misura · cerchio del raggio'
    a.resize(2 * r, 2 * r); a.x = x0; a.y = y0; a.fills = []
    a.strokes = ARC ? [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', ARC)] : a.strokes
    a.strokeWeight = 1.5; a.strokeAlign = 'CENTER'
    const m = V_RAD.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · raggio'
    const k = Object.keys(m.componentProperties).find(k => k.startsWith('value'))
    m.setProperties({ [k]: 'r ' + (r0 >= Math.min(bb.height, bb.width) / 2 ? 'pieno' : await etichetta(nodo, 'topLeftRadius', r0)) })
    m.x = x0 - m.width - 2; m.y = y0 - m.height - 2
    return 1
  }
  // le foto si schiariscono: sopra un'immagine piena le misure non si leggono
  const cammina = (n, f) => { f(n); for (const c of (n.children || [])) cammina(c, f) }
  cammina(inst, n => { if (n.fills && n.fills !== figma.mixed && n.fills.some && n.fills.some(p => p.type === 'IMAGE')) n.fills = n.fills.map(p => p.type === 'IMAGE' ? Object.assign({}, p, { opacity: 0.35 }) : p) })
  const s0 = superficie(inst)
  if (!s0) { const n = await raggio(inst); conta[n ? 'solo raggio' : 'niente'] = (conta[n ? 'solo raggio' : 'niente'] || 0) + 1; continue }
  let s = s0
  const vuoto = n => !n.paddingTop && !n.paddingBottom && !n.paddingLeft && !n.paddingRight && !n.itemSpacing
  for (let d = 0; d < 4 && vuoto(s); d++) { const f = vivi(s); if (f.length !== 1 || !auto(f[0]) || f[0].type === 'INSTANCE') break; s = f[0] }
  const bb = s.absoluteBoundingBox
  const X = bb.x - sb.x, Y = bb.y - sb.y, W = bb.width, H = bb.height
  let n = 0
  if (s.paddingTop > 0) n += fascia(V_BAND, 'padding top', X, Y, W, s.paddingTop, await etichetta(s, 'paddingTop', s.paddingTop))
  if (s.paddingBottom > 0) n += fascia(V_BAND, 'padding bottom', X, Y + H - s.paddingBottom, W, s.paddingBottom, await etichetta(s, 'paddingBottom', s.paddingBottom))
  if (s.paddingLeft > 0) n += fascia(V_BAND, 'padding left', X, Y + s.paddingTop, s.paddingLeft, H - s.paddingTop - s.paddingBottom, await etichetta(s, 'paddingLeft', s.paddingLeft))
  if (s.paddingRight > 0) n += fascia(V_BAND, 'padding right', X + W - s.paddingRight, Y + s.paddingTop, s.paddingRight, H - s.paddingTop - s.paddingBottom, await etichetta(s, 'paddingRight', s.paddingRight))
  // i gap: la superficie e i frame in auto-layout sotto di lei, fino a tre livelli, senza entrare nelle istanze
  const gaps = async (c, d) => {
    if (!auto(c) || c.primaryAxisAlignItems === 'SPACE_BETWEEN') return
    const f = vivi(c)
    // un contenitore ha un gap solo: si disegna una volta, fra la prima coppia che sta sulla stessa riga
    if (c.itemSpacing > 0) for (let i = 0, fatto = false; !fatto && i + 1 < f.length; i++) {
      const a = f[i].absoluteBoundingBox, e = f[i + 1].absoluteBoundingBox, cb = c.absoluteBoundingBox
      if (c.layoutMode === 'VERTICAL') {
        const x = Math.min(a.x, e.x), w = Math.max(a.x + a.width, e.x + e.width) - x
        n += fascia(V_GAP, 'gap', x - sb.x, a.y + a.height - sb.y, w, e.y - a.y - a.height, await etichetta(c, 'itemSpacing', c.itemSpacing)); fatto = true
      } else {
        if (e.x < a.x + a.width) continue   // a capo in un WRAP: non è lo stesso gap
        const y = Math.min(a.y, e.y), h = Math.max(a.y + a.height, e.y + e.height) - y
        n += fascia(V_GAP, 'gap', a.x + a.width - sb.x, y - sb.y, e.x - a.x - a.width, h, await etichetta(c, 'itemSpacing', c.itemSpacing)); fatto = true
      }
    }
    // nei frame interni lo spazio sta spesso nel padding (il margin del kit): si disegna come spaziatura
    if (d > 0) {
      const b = c.absoluteBoundingBox, x = b.x - sb.x, y = b.y - sb.y
      const VP = dip(c) ? V_BAND : V_GAP
      if (c.paddingTop > 0) n += fascia(VP, 'padding interno', x, y, b.width, c.paddingTop, await etichetta(c, 'paddingTop', c.paddingTop))
      if (c.paddingBottom > 0) n += fascia(VP, 'padding interno', x, y + b.height - c.paddingBottom, b.width, c.paddingBottom, await etichetta(c, 'paddingBottom', c.paddingBottom))
      if (c.paddingLeft > 0) n += fascia(VP, 'padding interno', x, y + c.paddingTop, c.paddingLeft, b.height - c.paddingTop - c.paddingBottom, await etichetta(c, 'paddingLeft', c.paddingLeft))
      if (c.paddingRight > 0) n += fascia(VP, 'padding interno', x + b.width - c.paddingRight, y + c.paddingTop, c.paddingRight, b.height - c.paddingTop - c.paddingBottom, await etichetta(c, 'paddingRight', c.paddingRight))
    }
    if (d < 4) for (const k of f) if (k.type !== 'INSTANCE') await gaps(k, d + 1)
  }
  await gaps(s, 0)
  n += await raggio(s0)
  conta[n ? 'con misure' : 'niente'] = (conta[n ? 'con misure' : 'niente'] || 0) + 1
}
return { blocchi: blocchi.length, conta }
