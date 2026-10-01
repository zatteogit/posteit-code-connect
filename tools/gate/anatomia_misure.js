// Disegna le misure sulle anatomie (28/09, rilievo dell'utente: «nelle anatomie non vedo disegnati padding, raggi»).
// Per ogni blocco `block — DOCUMENTATION · … anatomy`, sul primo esemplare:
// - la SUPERFICIE è l'esemplare se dipinge, altrimenti il primo discendente in auto-layout che dipinge; il padding
//   sta spesso un livello sotto (card: `wrap` dipinge, `panel` ha il padding) e ci si scende finché serve;
// - padding: una fascia `.doc-measure kind=band` (rosa, overlay/padding/*) per lato > 0;
// - gap: una fascia `kind=gap` (blu, overlay/margin/*) fra OGNI coppia di figli consecutivi, nella superficie e nei
//   suoi frame in auto-layout fino a quattro livelli (una volta per contenitore), e il padding dei frame interni (il margin del kit) (titolo → tag → testo); non si entra nelle istanze annidate
//   (bottoni, icone), che hanno la loro anatomia;
// - raggio: un QUARTO D'ARCO di raggio r sopra lo smusso dell'angolo in alto a sinistra (overlay/box/border) e l'etichetta
//   `kind=radius`; anche sugli esemplari senza auto-layout (immagini, dot, barre).
// - valori RESPONSIVE: se il campo è legato a una variabile che cambia per banda (catena di alias risolta modo per
//   modo sulla collection Responsive), l'etichetta li dice tutti: `16 · sm 24`. Il disegno è quello del modo
//   dell'esemplare.
// - le immagini fotografiche dell'esemplare si schiariscono (fill IMAGE a opacità 0,35): l'anatomia parla della
//   struttura, e sopra una foto piena le misure non si leggono.
// Le misure sono ABSOLUTE nello specimen e si chiamano `misura · …`: una seconda corsa le toglie e le rifà.
// Si incolla con BLOCCHI = [id…] o null (tutti).
const BLOCCHI = __BLOCCHI__
const PROVA = __PROVA__   // true: la transazione si annulla alla fine e i conflitti tornano nel messaggio d'errore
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
  const out = [BANDE[0].name + ' ' + fmt(r[0])]; for (let k = 1; k < r.length; k++) if (r[k] !== r[k - 1]) out.push(BANDE[k].name + ' ' + fmt(r[k]))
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
// la legenda dei colori, una per anatomia, sotto l'esemplare (rilievo dell'utente, 28/09: «una piccola legenda colore
// margin, padding, vale ovunque»)
const ST = {}; for (const x of await figma.getLocalTextStylesAsync()) ST[x.name] = x
let INK = null; for (const c of await figma.variables.getLocalVariableCollectionsAsync()) if (c.name === '.Documentation') for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); if (v.name === 'ink/muted') INK = v }
const tintaDi = V => JSON.parse(JSON.stringify(V.findOne(n => n.name === 'fondo').fills))
const bordoDi = V => { const b = V.findOne(n => n.name === 'badge'); return JSON.parse(JSON.stringify(b.fills)) }
async function legenda(sp) {
  const par = sp.parent; if (!par || !par.layoutMode || par.layoutMode === 'NONE') return
  const old = par.children.find(c => c.name === 'legenda misure'); if (old) old.remove()
  const L = figma.createAutoLayout('HORIZONTAL'); L.name = 'legenda misure'; L.fills = []; L.itemSpacing = 16; L.counterAxisAlignItems = 'CENTER'; L.clipsContent = false
  par.insertChild(par.children.indexOf(sp) + 1, L)
  const voce = async (nome, disegna) => {
    const v = figma.createAutoLayout('HORIZONTAL'); v.name = nome; v.fills = []; v.itemSpacing = 6; v.counterAxisAlignItems = 'CENTER'; L.appendChild(v)
    disegna(v)
    const t = figma.createText(); v.appendChild(t); const st = ST['.documentation/note']
    if (st) { await t.setTextStyleIdAsync(st.id); await figma.loadFontAsync(t.fontName) } else await figma.loadFontAsync(t.fontName)
    t.characters = nome; if (INK) t.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', INK)]
  }
  // il campione è una mini-istanza della variante: righe, direzione e tinta vengono dalla main, non da una copia
  const quadro = (V) => v => { const r = V.createInstance(); v.appendChild(r); r.resize(14, 14); const b = r.findOne(x => x.name === 'badge'); if (b) b.visible = false; r.strokes = bordoDi(V); r.strokeWeight = 1; r.strokeAlign = 'INSIDE' }
  // solo le voci che l'anatomia disegna davvero (rilievo dell'utente, 28/09: «non metterlo se il raggio non c'è»)
  const ms = sp.children.filter(k => k.name.startsWith('misura · '))
  const ha = V => ms.some(k => k.type === 'INSTANCE' && k.mainComponent && k.mainComponent.id === V.id)
  if (ha(V_BAND)) await voce('padding', quadro(V_BAND))
  if (ha(V_GAP)) await voce('gap e margini', quadro(V_GAP))
  if (ms.some(k => k.name === 'misura · raggio')) await voce('raggio', v => { const e = figma.createEllipse(); v.appendChild(e); e.resize(14, 14); e.fills = []; e.strokes = bordoDi(V_RAD); e.strokeWeight = 1; e.dashPattern = [2, 2] })
  L.layoutSizingHorizontal = 'HUG'; L.layoutSizingVertical = 'HUG'
}
// gli elementi che non dipingono niente di proprio (senza entrare in istanze e slot) — track, contenitori, righe:
// un contorno tratteggiato e una nota, o sulla tavola non si vedono (rilievo dell'utente, 28/09: «quando ci sono
// questi elementi invisibili, facciamo qualcosa… vale per tutti gli elementi strutturali»)
const TAGST = (await figma.getLocalTextStylesAsync()).find(s => s.name === '.documentation/tag-bold')
const DOCV = {}; for (const c of await figma.variables.getLocalVariableCollectionsAsync()) if (c.name === '.Documentation') for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); DOCV[v.name] = v }
const dpaint = n => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', DOCV[n])
const dipinge = n => (Array.isArray(n.fills) && n.fills.some(f => f.visible !== false && (f.opacity ?? 1) > 0)) || (Array.isArray(n.strokes) && n.strokes.length > 0 && (n.strokeWeight === figma.mixed || n.strokeWeight > 0)) || (Array.isArray(n.effects) && n.effects.some(e => e.visible !== false))
const proprio = (n, root) => { if (n !== root && (n.type === 'INSTANCE' || n.type === 'SLOT' || n.type === 'TEXT')) return false; if (n.visible === false) return false; if (dipinge(n)) return true; return (n.children || []).some(c => proprio(c, root)) }
// LE ETICHETTE DELLE MISURE (01/10, rilievo dell'utente sull'anatomia di text-field_boxed, regola verificata su
// tutte le 209 anatomie: 14 conflitti su 479 etichette contro 146 su 552 della regola precedente). Come le catene di
// quote del disegno tecnico:
// - il valore sta SEMPRE in un'etichetta separata (`misura · etichetta`), mai dentro la fascia;
// - un valore uguale sui padding esterni si scrive una volta (in alto, poi a sinistra); così le coppie simmetriche di
//   padding interni (stesso valore, stessa misura, affacciate);
// - FAMIGLIA: una misura è verticale (padding sopra/sotto, gap fra elementi impilati) o orizzontale (padding
//   laterali, gap fra elementi affiancati); si legge dal nome dei padding esterni, e per gli altri da quale lato della
//   fascia è uguale al valore (la forma inganna: «24 + 24» fra due colonne è largo 48 e alto 24);
// - le verticali stanno sull'ASSE VERTICALE della superficie (il suo centro in x), le orizzontali sull'ASSE
//   ORIZZONTALE (il centro in y); se l'asse non attraversa la fascia, il centro della fascia;
// - sui padding esterni l'etichetta sta a cavallo del bordo esterno; sugli altri al centro della fascia;
// - CONFLITTO = sopra un'altra etichetta, a meno di 1 px dai glifi del testo o sopra il glifo di un'icona (1 px di
//   tolleranza, l'antialias), sopra un richiamo
//   numerato, fuori dal campione. In conflitto l'etichetta SCIVOLA lungo la propria fascia (orizzontali: capo alto,
//   capo basso, poi a passi di 8; verticali: a passi di 8 dall'asse) e, se la fascia è tutta occupata, esce dalla
//   superficie sul suo prolungamento (verticali a destra o a sinistra, orizzontali sopra o sotto) con un filo che la
//   collega alla fascia;
// - quello che resta in conflitto si posa nel primo posto tentato e finisce nell'elenco `conflitti` del risultato,
//   da sistemare a mano.
const FAMIGLIA = (nome, v, w, h) => {
  if (/padding (left|right)$/.test(nome)) return 'H'
  if (/padding (top|bottom)$/.test(nome)) return 'V'
  let t = 0, ok = true
  for (const part of String(v).split('+')) { const m = part.match(/-?\d+(?:\.\d+)?/); if (!m) { ok = false; break } t += parseFloat(m[0]) }
  if (ok) { const dw = Math.abs(w - t), dh = Math.abs(h - t); if (dw < 1.5 && dh >= 1.5) return 'H'; if (dh < 1.5 && dw >= 1.5) return 'V' }
  return w < h ? 'H' : 'V'
}
function etichette(sp, inst, sup, sb, conflitti, chi) {
  for (const k of sp.children.filter(k => k.name === 'misura · etichetta' || k.name === 'misura · filo etichetta')) k.remove()
  const R = n => { const r = n.absoluteBoundingBox; return r && { x: r.x - sb.x, y: r.y - sb.y, w: r.width, h: r.height } }
  const ov = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m
  const visibile = n => { let a = n; while (a && a !== inst) { if (a.visible === false) return false; a = a.parent } return true }
  // l'inchiostro è l'ingombro dei GLIFI (absoluteRenderBounds), non la scatola del testo: un TEXT in FILL copre tutta la riga
  const RI = n => { const r = n.absoluteRenderBounds || n.absoluteBoundingBox; return r && { x: r.x - sb.x, y: r.y - sb.y, w: r.width, h: r.height } }
  // per un'icona conta il GLIFO (l'unione dei vettori visibili), non la sua scatola da 24
  const glifo = n => { const vs = n.findAll(v => ['VECTOR', 'BOOLEAN_OPERATION', 'ELLIPSE', 'STAR', 'POLYGON'].includes(v.type) && v.visible !== false).map(RI).filter(Boolean)
    if (!vs.length) return RI(n); const x0 = Math.min(...vs.map(r => r.x)), y0 = Math.min(...vs.map(r => r.y)), x1 = Math.max(...vs.map(r => r.x + r.w)), y1 = Math.max(...vs.map(r => r.y + r.h)); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } }
  const ink = inst.findAll(n => (n.type === 'TEXT' || (n.type === 'INSTANCE' && n.width <= 48 && n.height <= 48)) && n.visible !== false).filter(visibile).map(n => n.type === 'TEXT' ? Object.assign(RI(n) || {}, { m: 1 }) : Object.assign(glifo(n) || {}, { m: -1 })).filter(k => k.w !== undefined)
  // un richiamo numerato è il CERCHIO più il suo FILO: due ostacoli, non il rettangolo che li contiene
  const richiami = []
  for (const k of sp.children.filter(k => k.layoutPositioning === 'ABSOLUTE' && !k.name.startsWith('misura · ') && k.visible !== false)) {
    const parti = (k.children || []).filter(c => c.visible !== false).map(R).filter(Boolean); richiami.push(...(parti.length ? parti : [R(k)].filter(Boolean))) }
  // gli assi sono quelli della SUPERFICIE che dipinge (il box), non dell'istanza intera con la nota sotto
  const S = R(sup || inst), cx = S.x + S.w / 2, cy = S.y + S.h / 2, SW = sp.width, SH = sp.height
  const fasce = sp.children.filter(k => k.type === 'INSTANCE' && k.name.startsWith('misura · ') && k.name !== 'misura · etichetta' && k.mainComponent && (k.mainComponent.id === V_GAP.id || k.mainComponent.id === V_BAND.id))
  const val = m => Object.values(m.componentProperties).find(v => v.type === 'TEXT').value
  const ORD = ['misura · padding top', 'misura · padding bottom', 'misura · padding left', 'misura · padding right']
  const rango = m => ORD.includes(m.name) ? ORD.indexOf(m.name) : 4
  fasce.sort((a, b) => rango(a) - rango(b))
  const visti = new Set(), scelte = []
  for (const m of fasce) {
    const bg = m.findOne(x => x.name === 'badge'); if (bg) bg.visible = false
    const v = val(m), r = { x: m.x, y: m.y, w: m.width, h: m.height }
    if (ORD.includes(m.name)) { if (visti.has(v)) continue; visti.add(v) }
    if (m.name === 'misura · padding interno' && scelte.some(o => o.m.name === m.name && o.v === v && Math.abs(o.r.w - r.w) < 1 && Math.abs(o.r.h - r.h) < 1 && (Math.abs(o.r.x - r.x) < 1 || Math.abs(o.r.y - r.y) < 1))) continue
    scelte.push({ m, v, r })
  }
  const posate = sp.children.filter(k => k.name === 'misura · raggio' || k.name === 'misura · contorno nota').map(R).filter(Boolean)
  for (const { m, v, r } of scelte) {
    const e = m.mainComponent.createInstance(); sp.appendChild(e); e.layoutPositioning = 'ABSOLUTE'; e.name = 'misura · etichetta'
    const kv = Object.keys(e.componentProperties).find(k => k.startsWith('value')); e.setProperties({ [kv]: v })
    const eb = e.findOne(x => x.name === 'badge'); for (const x of e.children) if (x.name === 'fondo' || x.name === 'righe') x.visible = false   // fuori dalla striscia: solo il badge, niente tratteggio (rilievo dell'utente, 01/10)
    e.resize(eb.width, eb.height); const w = e.width, h = e.height
    const fam = FAMIGLIA(m.name, v, r.w, r.h), lato = (/padding (top|bottom|left|right)$/.exec(m.name) || [])[1]
    const cand = []   // [x, y, fuori]
    if (fam === 'V') {
      const x0 = (cx - w / 2 >= r.x && cx + w / 2 <= r.x + r.w) ? cx : r.x + r.w / 2
      const y = lato === 'top' ? r.y : lato === 'bottom' ? r.y + r.h : r.y + r.h / 2
      cand.push([x0, y])
      for (let d = 8; d < r.w; d += 8) for (const s of [1, -1]) { const x = x0 + s * d; if (x >= r.x && x <= r.x + r.w) cand.push([x, y]) }
      cand.push([S.x + S.w + 6 + w / 2, y, 'destra'], [S.x - 6 - w / 2, y, 'sinistra'])
    } else {
      const y0 = (cy - h / 2 >= r.y && cy + h / 2 <= r.y + r.h) ? cy : r.y + r.h / 2
      const x = lato === 'left' ? r.x : lato === 'right' ? r.x + r.w : r.x + r.w / 2
      cand.push([x, y0], [x, r.y + h / 2], [x, r.y + r.h - h / 2])
      for (let d = 8; d < r.h; d += 8) for (const s of [1, -1]) cand.push([x, y0 + s * d])
      cand.push([x, S.y - 6 - h / 2, 'sopra'], [x, S.y + S.h + 6 + h / 2, 'sotto'])
    }
    let scelta = null, primo = null
    for (const [x, y, fuori] of cand) {
      const L = { x: x - w / 2, y: y - h / 2, w, h }
      const ko = L.x < 0 || L.y < 0 || L.x + w > SW || L.y + h > SH || posate.some(p => ov(L, p, 1)) || ink.some(k => ov(L, k, k.m)) || richiami.some(k => ov(L, k, 1))
      if (!primo) primo = { L, fuori }
      if (!ko) { scelta = { L, fuori }; break }
    }
    if (!scelta) { scelta = primo; conflitti.push(chi + ' · ' + m.name.slice(9) + ' ' + v) }
    e.x = scelta.L.x; e.y = scelta.L.y; posate.push(scelta.L)
    if (scelta.fuori) {   // il filo che collega l'etichetta portata fuori alla sua fascia
      const l = figma.createLine(); sp.appendChild(l); l.layoutPositioning = 'ABSOLUTE'; l.name = 'misura · filo etichetta'
      const tinta = ARC ? [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', ARC)] : []
      l.strokes = tinta; l.strokeWeight = 1; l.dashPattern = [2, 2]
      if (scelta.fuori === 'destra') { l.resize(Math.max(1, scelta.L.x - (r.x + r.w)), 0); l.x = r.x + r.w; l.y = scelta.L.y + h / 2 }
      else if (scelta.fuori === 'sinistra') { l.resize(Math.max(1, r.x - (scelta.L.x + w)), 0); l.x = scelta.L.x + w; l.y = scelta.L.y + h / 2 }
      else if (scelta.fuori === 'sopra') { l.resize(Math.max(1, r.y - (scelta.L.y + h)), 0); l.rotation = -90; l.x = scelta.L.x + w / 2; l.y = r.y }
      else { l.resize(Math.max(1, scelta.L.y - (r.y + r.h)), 0); l.rotation = -90; l.x = scelta.L.x + w / 2; l.y = scelta.L.y }
    }
  }
}
// le righe di ogni fascia si agganciano a una griglia GLOBALE di passo 6 (paddingLeft del frame `righe`): due fasce che
// si toccano continuano le stesse diagonali invece di fare lo scalino (rilievo dell'utente, 28/09). Rosa `\`, blu `/`.
function fase(sp) {
  for (const m of sp.children.filter(k => k.type === 'INSTANCE' && k.mainComponent && (k.mainComponent.id === V_GAP.id || k.mainComponent.id === V_BAND.id))) {
    const r = m.findOne(x => x.name === 'righe'); if (!r) continue
    const X = m.absoluteTransform[0][2], Y = m.absoluteTransform[1][2], q = m.mainComponent.id === V_GAP.id ? X + Y : X - Y
    r.paddingLeft = Math.round((((-q) % 6) + 6) % 6 * 100) / 100
  }
}
async function contorno(sp, inst) {
  for (const k of sp.children.filter(k => k.name === 'misura · contorno')) k.remove()
  const testoProprio = inst.findAll(n => n.type === 'TEXT' && n.visible).some(t => { let a = t.parent; while (a && a !== inst) { if (a.type === 'INSTANCE' || a.type === 'SLOT') return false; a = a.parent } return true })
  if (proprio(inst, inst) || testoProprio) return
  // e solo dove nell'esemplare non si vede NIENTE (rilievo dell'utente, 28/09: «lasciamola solo dove non si vede nulla»)
  if (inst.findAll(n => n.visible && (n.type === 'TEXT' || dipinge(n))).length) return
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' })
  // righe diagonali, come Figma per ciò che non si vede (rilievo dell'utente, 28/09: meglio del tratteggio), dietro al
  // contenuto; la nota sta fuori, sopra a destra
  for (const k of sp.children.filter(k => k.name === 'misura · contorno nota')) k.remove()
  const r = figma.createFrame(); sp.insertChild(0, r); r.layoutPositioning = 'ABSOLUTE'; r.name = 'misura · contorno'
  r.fills = []; r.strokes = []; r.clipsContent = true
  r.resize(inst.width, inst.height); r.x = inst.x; r.y = inst.y
  const W = r.width, H = r.height, segs = []
  for (let d = -H; d < W; d += 8) segs.push('M ' + d + ' ' + H + ' L ' + (d + H) + ' 0')
  const v = figma.createVector(); r.appendChild(v); v.name = 'righe'
  v.vectorPaths = [{ windingRule: 'NONE', data: segs.join(' ') }]
  v.strokes = [dpaint('overlay/box/border')]; v.strokeWeight = 1; v.opacity = 0.35; v.fills = []; v.x = -H; v.y = 0
  const t = figma.createAutoLayout('HORIZONTAL'); sp.appendChild(t); t.layoutPositioning = 'ABSOLUTE'; t.name = 'misura · contorno nota'; t.fills = [dpaint('overlay/box/badge')]; t.cornerRadius = 999
  t.paddingLeft = t.paddingRight = 6; t.paddingTop = t.paddingBottom = 2
  const tx = figma.createText(); t.appendChild(tx); tx.textStyleId = TAGST.id; tx.fills = [dpaint('overlay/badge/label')]
  tx.characters = inst.clipsContent ? 'non dipinge: ritaglia ciò che contiene' : 'non dipinge: contiene e impagina'
  t.x = r.x + W - t.width; t.y = r.y - t.height - 4
}
const blocchi = []
if (BLOCCHI) for (const id of BLOCCHI) blocchi.push(await figma.getNodeByIdAsync(id))
else for (const p of figma.root.children) { if (p.isPageDivider || ['Cover', 'Indice', 'Foundations', 'Pages'].includes(p.name)) continue; await p.loadAsync(); blocchi.push(...p.findAll(n => n.type === 'FRAME' && /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) }
const conta = {}, conflitti = []
for (const b of blocchi) {
  if (!b) continue
  const sp = b.findOne(n => n.name === 'specimen'); if (!sp) continue
  for (const k of sp.children.filter(k => k.name.startsWith('misura · '))) k.remove()
  const inst = sp.children.find(k => k.layoutPositioning !== 'ABSOLUTE'); if (!inst) continue
  const sb = sp.absoluteBoundingBox
  // le etichette di due fasce vicine si sovrappongono: la seconda si sposta verso un capo della fascia
  const posate = [], fatte = []
  const urta = (r) => posate.some(p => r.x < p.x + p.w && p.x < r.x + r.w && r.y < p.y + p.h && p.y < r.y + r.h)
  const fascia = (V, nome, x, y, w, h, val) => {
    if (w < 1 || h < 1) return 0
    const m = V.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · ' + nome
    m.resize(Math.max(1, w), Math.max(1, h)); m.x = x; m.y = y
    const k = Object.keys(m.componentProperties).find(k => k.startsWith('value')); m.setProperties({ [k]: typeof val === 'string' ? val : fmt(val) })
    const bg = m.findOne(n => n.name === 'badge')
    const rett = () => { const r = bg.absoluteBoundingBox; return { x: r.x - sb.x, y: r.y - sb.y, w: r.width, h: r.height } }
    for (const a of ['CENTER', 'MIN', 'MAX']) { try { m.primaryAxisAlignItems = a } catch (e) {} ; if (!urta(rett())) break }
    posate.push(rett()); fatte.push({ m, V, x, y, w, h, val: typeof val === 'string' ? val : fmt(val) })
    return 1
  }
  // il raggio: niente quando è pieno (pill, cerchio: si vede da sé, e sui pezzi piccoli affollava — rilievo
  // dell'utente, 28/09); altrimenti un cerchio discreto, tratteggiato, e l'etichetta COLLEGATA all'arco da un filo
  const raggio = async (nodo) => {
    const r0 = typeof nodo.cornerRadius === 'number' ? nodo.cornerRadius : nodo.topLeftRadius
    if (!(r0 > 0)) return 0
    // l'angolo è quello della superficie che DIPINGE con quel raggio, non la radice dell'istanza: sui wrap rientrati di
    // un pixel il cerchio restava sfasato e non seguiva lo smusso (commento dell'utente, 28/09: «il bordo del cerchio
    // dovrebbe sovrapporsi con lo smusso dell'elemento sottostante»)
    const pinge = x => (Array.isArray(x.fills) && x.fills.some(f => f.visible !== false && (f.opacity ?? 1) > 0)) || (Array.isArray(x.strokes) && x.strokes.length > 0)
    const rr = x => typeof x.cornerRadius === 'number' ? x.cornerRadius : x.topLeftRadius
    const sup = [nodo, ...(nodo.findAll ? nodo.findAll(x => x.visible !== false && ['FRAME', 'INSTANCE', 'RECTANGLE'].includes(x.type)) : [])].filter(x => Math.abs(rr(x) - r0) < 0.01 && pinge(x))
      .sort((u, v) => (u.absoluteBoundingBox.x + u.absoluteBoundingBox.y) - (v.absoluteBoundingBox.x + v.absoluteBoundingBox.y))[0] || nodo
    const bb = sup.absoluteBoundingBox
    if (r0 >= Math.min(bb.height, bb.width) / 2 - 0.5) return 0
    const r = r0, x0 = bb.x - sb.x, y0 = bb.y - sb.y
    const tinta = ARC ? [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', ARC)] : []
    // solo il QUARTO d'arco, esattamente sopra lo smusso: il cerchio intero copriva l'angolo e non si leggeva sovrapposto
    // (commento dell'utente, 28/09 notte: «non è ancora sovrapposto correttamente»)
    const K = 0.5523, a = figma.createVector(); sp.appendChild(a); a.layoutPositioning = 'ABSOLUTE'; a.name = 'misura · arco del raggio'
    a.vectorPaths = [{ windingRule: 'NONE', data: `M 0 ${r} C 0 ${r * (1 - K)} ${r * (1 - K)} 0 ${r} 0` }]
    a.x = x0; a.y = y0; a.fills = []; a.strokes = tinta; a.strokeWeight = 1.5; a.dashPattern = [2, 2]
    const m = V_RAD.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · raggio'
    const k = Object.keys(m.componentProperties).find(k => k.startsWith('value'))
    m.setProperties({ [k]: 'r ' + await etichetta(nodo, 'topLeftRadius', r0) })
    const px = x0 + r - r / Math.SQRT2, py = y0 + r - r / Math.SQRT2   // il punto dell'arco a 45°
    m.x = px - 14 - m.width; m.y = py - 14 - m.height
    const l = figma.createLine(); sp.appendChild(l); l.layoutPositioning = 'ABSOLUTE'; l.name = 'misura · filo del raggio'
    l.resize(14 * Math.SQRT2, 0); l.x = px; l.y = py; l.rotation = 135; l.strokes = tinta; l.strokeWeight = 1
    return 1
  }
  // le foto si schiariscono: sopra un'immagine piena le misure non si leggono
  const cammina = (n, f) => { f(n); for (const c of (n.children || [])) cammina(c, f) }
  cammina(inst, n => { if (n.fills && n.fills !== figma.mixed && n.fills.some && n.fills.some(p => p.type === 'IMAGE')) n.fills = n.fills.map(p => p.type === 'IMAGE' ? Object.assign({}, p, { opacity: 0.35 }) : p) })
  // e le illustrazioni, come le foto (rilievo dell'utente, 28/09): istanze grandi di asset remoti o della page Image assets
  const pagDi = x => { let a = x; while (a && a.type !== 'PAGE') a = a.parent; return a ? a.name : '' }
  const illu = x => { if (x.type === 'INSTANCE' && x !== inst && x.mainComponent && Math.min(x.width, x.height) >= 40 && (x.mainComponent.remote || /asset/i.test(pagDi(x.mainComponent)))) { x.opacity = 0.35; return } if (x.children) x.children.forEach(illu) }
  illu(inst)
  const s0 = superficie(inst)
  if (!s0) { const n = await raggio(inst); if (n) await legenda(sp); conta[n ? 'solo raggio' : 'niente'] = (conta[n ? 'solo raggio' : 'niente'] || 0) + 1; continue }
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
  // la stessa etichetta sui quattro lati affolla e copre il contenuto (rilievo dell'utente, 28/09): si scrive una volta
  // sola, sulla fascia in alto; le altre fasce uguali restano senza badge
  { const top = fatte.find(f => f.m.name === 'misura · padding top')
    if (top) for (const f of fatte) if (f !== top && /^misura · padding (bottom|left|right)$/.test(f.m.name) && f.val === top.val) { const bg = f.m.findOne(k => k.name === 'badge'); if (bg) bg.visible = false } }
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
      const da = fatte.length
      if (c.paddingTop > 0) n += fascia(VP, 'padding interno', x, y, b.width, c.paddingTop, await etichetta(c, 'paddingTop', c.paddingTop))
      if (c.paddingBottom > 0) n += fascia(VP, 'padding interno', x, y + b.height - c.paddingBottom, b.width, c.paddingBottom, await etichetta(c, 'paddingBottom', c.paddingBottom))
      if (c.paddingLeft > 0) n += fascia(VP, 'padding interno', x, y + c.paddingTop, c.paddingLeft, b.height - c.paddingTop - c.paddingBottom, await etichetta(c, 'paddingLeft', c.paddingLeft))
      if (c.paddingRight > 0) n += fascia(VP, 'padding interno', x + b.width - c.paddingRight, y + c.paddingTop, c.paddingRight, b.height - c.paddingTop - c.paddingBottom, await etichetta(c, 'paddingRight', c.paddingRight))
      // anche dentro: lo stesso padding sui lati si scrive una volta, sulla fascia in alto (commento dell'utente,
      // 28/09 notte: tre «16» accavallati agli angoli delle celle di card-posteid-data)
      const mie = fatte.slice(da)
      if (mie.length > 1) for (const f of mie.slice(1)) if (f.val === mie[0].val) { const bg = f.m.findOne(k => k.name === 'badge'); if (bg) bg.visible = false }
    }
    if (d < 4) for (const k of f) if (k.type !== 'INSTANCE') await gaps(k, d + 1)
  }
  await gaps(s, 0)
  // gap e margin ACCOPPIATI (rilievo dell'utente, 28/09): due fasce contigue sulla stessa colonna (o riga) sono lo
  // stesso vuoto visto da due nodi — il gap del contenitore e il padding del figlio, cioè i due margini del kit.
  // Si disegnano come una fascia sola, con la somma scritta per parti: `8 + 16`.
  for (let fuse = true; fuse;) {
    fuse = false
    for (const a of fatte) { for (const b of fatte) {
      if (a === b || a.morto || b.morto) continue
      const vert = Math.abs(a.x - b.x) < 1 && Math.abs(a.w - b.w) < 1 && Math.abs(a.y + a.h - b.y) < 0.6
      const oriz = Math.abs(a.y - b.y) < 1 && Math.abs(a.h - b.h) < 1 && Math.abs(a.x + a.w - b.x) < 0.6
      if (!vert && !oriz) continue
      const x = a.x, y = a.y, w = vert ? a.w : a.w + b.w, h = vert ? a.h + b.h : a.h, val = a.val + ' + ' + b.val
      a.m.remove(); b.m.remove(); a.morto = b.morto = true
      const m = V_GAP.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · gap + margin'
      m.resize(w, h); m.x = x; m.y = y
      const k = Object.keys(m.componentProperties).find(k => k.startsWith('value')); m.setProperties({ [k]: val })
      // il confine fra le due parti resta visibile: un filo di 1 px (commento dell'utente, 28/09 notte: «se è 8+8 perché
      // non lo vedo separato?»); il filo è un nodo a sé, quindi sopravvive a una fusione successiva
      const d = figma.createRectangle(); sp.appendChild(d); d.layoutPositioning = 'ABSOLUTE'; d.name = 'misura · divisione'
      d.fills = [{ type: 'SOLID', color: { r: 0.42, g: 0.643, b: 0.91 }, opacity: 0.9 }]
      if (vert) { d.resize(w, 1); d.x = x; d.y = y + a.h - 0.5 } else { d.resize(1, h); d.x = x + a.w - 0.5; d.y = y }
      fatte.push({ m, V: V_GAP, x, y, w, h, val }); fuse = true; break
    } if (fuse) break }
  }
  n += await raggio(s0)
  etichette(sp, inst, s0, sb, conflitti, b.name.replace('block — DOCUMENTATION · ', ''))
  if (n) await legenda(sp)
  fase(sp)
  await contorno(sp, inst)
  conta[n ? 'con misure' : 'niente'] = (conta[n ? 'con misure' : 'niente'] || 0) + 1
}
if (PROVA) throw new Error('PROVA ' + JSON.stringify({ blocchi: blocchi.length, conta, conflitti }))
return { blocchi: blocchi.length, conta, conflitti }
