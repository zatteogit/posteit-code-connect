// Sezione «Comportamento» dentro i cartigli di anatomia (28/09, rilievo dell'utente: «è importante descrivere, anche
// visivamente, il comportamento… la card reactive mantiene le proporzioni dell'immagine, al contrario di altre che hanno
// l'area focus»). Si genera da una specifica `scratchpad/comportamento/<key>.json`:
//   { block: '<id del blocco anatomy>', intro: '…', casi: [caso…] }
// un caso è
//   { tipo: 'asset', nodo: '<prefisso del nome del nodo immagine>', larghezza, focus: [x,y,w,h] | null, etichetta, didascalia }
//     → l'immagine INTERA, alla sua proporzione vera (getSizeAsync), con l'area focus tratteggiata sopra;
//   { tipo: 'istanza', valori: {prop: val}, testi: {prop: val}, annidati: {layer: {prop: val}}, layer: {layer: testo}, larghezza, modo: 'xs'|'sm'|'md'|'lg', etichetta, didascalia,
//     sovrapposizioni: [{ tipo: 'intera', nodo }, { tipo: 'focus', nodo, focus: [x,y,w,h] }, { tipo: 'contorno', nodo, testo }] }
//     → un'istanza della stessa main dell'anatomia, alla larghezza data, con le sovrapposizioni.
// L'area focus è in pixel dell'asset a @1x (`base: [w, h]` dice la misura @1x; l'immagine può essere @2x) e si proietta sul nodo con la geometria del suo fill (FILL copre e centra, FIT
// contiene): quindi il disegno dice che cosa fa Figma, e dove Figma e le linee guida divergono lo si vede.
// Colori: area focus su overlay/column/*, immagine intera e contorni su overlay/box/*. La sezione si chiama `behaviour`
// e sta nel `col` del sample tray, dopo `parts`; una seconda corsa la toglie e la rifà. (`stacca()`, che la portava in un
// blocco suo, non si chiama più dal 28/09.) Dopo il builder si lancia `pillole.js` (le pillole della configurazione di ogni caso) e `impagina.js`.
const SPEC = __SPEC__
const MODI = { xs: null, sm: null, md: null, lg: null }
const vars = {}
for (const c of await figma.variables.getLocalVariableCollectionsAsync()) {
  if (c.name === '.Documentation') for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); vars[v.name] = v }
  if (c.name === 'Responsive') { for (const m of c.modes) MODI[m.name] = m.modeId; MODI._c = c }
}
const paint = (nome) => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', vars[nome])
await figma.loadFontAsync({ family: 'Inter', style: 'Regular' }); await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }); await figma.loadFontAsync({ family: 'Inter', style: 'Bold' })
const TAG = (await figma.getLocalTextStylesAsync()).find(s => s.name === '.documentation/tag-bold')
async function testo(t, s) {
  t.characters = s.replace(/`/g, '').replace(/ px/g, ' px')
  let i = 0, k = 0; const r = []
  for (const ch of s.replace(/ px/g, ' px')) { if (ch === '`') { r.push(k); continue } k++ }
  for (; i + 1 < r.length; i += 2) if (r[i + 1] > r[i]) t.setRangeFontName(r[i], r[i + 1], { family: 'Inter', style: 'Semi Bold' })
}
function tag(testoTag, badge) {
  const f = figma.createAutoLayout('HORIZONTAL'); f.name = 'tag'; f.fills = [paint(badge)]; f.cornerRadius = 999
  f.paddingLeft = f.paddingRight = 6; f.paddingTop = f.paddingBottom = 2; f.clipsContent = false
  const t = figma.createText(); f.appendChild(t); t.textStyleId = TAG.id; t.fills = [paint('overlay/badge/label')]; t.characters = testoTag
  return f
}
function riquadro(stage, sb, x, y, w, h, colore, badge, etichetta, tratteggio, inBasso) {
  const r = figma.createFrame(); stage.appendChild(r); r.layoutPositioning = 'ABSOLUTE'; r.name = 'sovrapposizione · ' + etichetta
  r.fills = []; r.strokes = [paint(colore)]; r.strokeWeight = 2; r.strokeAlign = 'INSIDE'; r.clipsContent = false
  if (tratteggio) r.dashPattern = [6, 4]
  r.resize(Math.max(2, w), Math.max(2, h)); r.x = x - sb.x; r.y = y - sb.y
  const t = tag(etichetta, badge); r.appendChild(t); t.x = 4; t.y = inBasso ? r.height - t.height - 4 : 4
}
// il rettangolo si taglia sul primo antenato che ritaglia (dentro l'istanza): si disegna solo ciò che si vede
function ritaglia(n, radice, r) {
  for (let c = n.parent; c && c !== radice.parent; c = c.parent) if (c.clipsContent) {
    const b = c.absoluteBoundingBox, x0 = Math.max(r.x, b.x), y0 = Math.max(r.y, b.y), x1 = Math.min(r.x + r.w, b.x + b.width), y1 = Math.min(r.y + r.h, b.y + b.height)
    r = { x: x0, y: y0, w: Math.max(0, x1 - x0), h: Math.max(0, y1 - y0) }
  }
  return r
}
// proiezione di un rettangolo in pixel d'asset sul nodo, con la geometria del fill
function proietta(nodo, aw, ah, [fx, fy, fw, fh]) {
  const f = nodo.fills.find(p => p.type === 'IMAGE'), W = nodo.width, H = nodo.height
  const s = f.scaleMode === 'FIT' ? Math.min(W / aw, H / ah) : Math.max(W / aw, H / ah)
  const ox = (W - aw * s) / 2, oy = (H - ah * s) / 2
  let x0 = fx * s + ox, y0 = fy * s + oy, x1 = x0 + fw * s, y1 = y0 + fh * s
  const taglio = x0 < -0.5 || y0 < -0.5 || x1 > W + 0.5 || y1 > H + 0.5
  x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(W, x1); y1 = Math.min(H, y1)
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, taglio, s }
}

// ⛔ NON PIÙ USATA dal 28/09 (decisione dell'utente: il comportamento sta DENTRO l'anatomia). Storia:
// il comportamento stava in un blocco SUO (rilievo dell'utente: «se l'anatomia è troppo fitta, si può dividere»): la
// sezione `behaviour` costruita sopra si stacca dal cartiglio di anatomia e diventa `block — DOCUMENTATION · <key>
// behaviour`, clonato dall'anatomia (stessa testata), con l'intro come descrizione e i casi nel vassoio. Sta nella
// colonna subito dopo la coppia `pair · <key>`, a tutta larghezza; impagina.js non lo appaia.
async function stacca(b) {
  const beh = b.findOne(n => n.name === 'behaviour'); if (!beh) return 'niente'
  const key = b.name.replace('block — DOCUMENTATION · ', '').replace(/ anatomy$/, '')
  const nome = 'block — DOCUMENTATION · ' + key + ' behaviour'
  let host = b; while (host.parent && host.parent.name.startsWith('pair · ')) host = host.parent
  const col = host.parent
  for (const k of col.children.filter(k => k.name === nome)) k.remove()
  const nb = b.clone(); col.insertChild(col.children.indexOf(host) + 1, nb); nb.name = nome
  const tit = nb.findOne(n => n.type === 'TEXT' && n.name === 'titolo'); await figma.loadFontAsync(tit.fontName); tit.characters = key + ' — behaviour'
  const intro = beh.findOne(n => n.name === 'intro')
  const desc = nb.findOne(n => n.name === 'desc'); const dt = desc && desc.findOne(n => n.type === 'TEXT')
  if (dt) { if (intro) { const k = intro.clone(); desc.insertChild(0, k); k.layoutSizingHorizontal = 'FILL'; dt.remove() } }
  const trayCol = nb.findOne(n => n.name === 'col' && n.parent.name === 'sample tray')
  for (const k of [...trayCol.children]) k.remove()
  const cases = beh.findOne(n => n.name === 'cases'); trayCol.appendChild(cases)
  // i casi in UNA riga, affiancati (rilievo dell'utente, 28/09: «il comportamento può essere espresso meglio
  // visivamente»): la riga non va a capo e la colonna si allarga con lei
  cases.layoutWrap = 'NO_WRAP'; cases.itemSpacing = 48; cases.layoutSizingHorizontal = 'HUG'; trayCol.layoutSizingHorizontal = 'HUG'
  for (const m of nb.findAll(n => n.name.startsWith('misura · '))) m.remove()
  beh.remove()
  try { nb.layoutSizingHorizontal = 'FILL' } catch (e) {}
  return 'staccato'
}
const trova = (radice, pref) => radice.findOne(n => n.name.startsWith(pref) && n.fills && n.fills.some && n.fills.some(f => f.type === 'IMAGE')) || radice.findOne(n => n.name.startsWith(pref))
const out = []
for (const spec of SPEC) {
  const b = await figma.getNodeByIdAsync(spec.block)
  const col = b.findOne(n => n.name === 'col' && n.parent.name === 'sample tray')
  const sp = col.findOne(n => n.name === 'specimen'), parts = col.findOne(n => n.name === 'parts')
  const inst = sp.children.find(k => k.type === 'INSTANCE' && !k.name.startsWith('.doc'))
  const main = await inst.getMainComponentAsync()
  for (const k of col.children.filter(k => k.name === 'behaviour')) k.remove()
  // titolo e corpo per TIPO, non per posizione: pillole.js mette la riga `props` fra i due (28/09)
  const part = parts.children[0], tx = part.children.filter(k => k.type === 'TEXT'), tTit = tx[0], tBody = tx[tx.length - 1]
  const beh = figma.createAutoLayout('VERTICAL'); col.appendChild(beh); beh.name = 'behaviour'; beh.fills = []; beh.clipsContent = false
  beh.itemSpacing = 16; beh.layoutSizingHorizontal = 'FILL'
  const tt = tTit.clone(); beh.appendChild(tt); tt.name = 'Comportamento'; await testo(tt, 'Comportamento')
  if (spec.intro) { const ti = tBody.clone(); beh.appendChild(ti); ti.name = 'intro'; ti.layoutSizingHorizontal = 'FILL'; await testo(ti, spec.intro) }
  const cases = figma.createAutoLayout('HORIZONTAL'); beh.appendChild(cases); cases.name = 'cases'; cases.fills = []; cases.clipsContent = false
  cases.layoutWrap = 'WRAP'; cases.itemSpacing = 32; cases.counterAxisSpacing = 32; cases.layoutSizingHorizontal = 'FILL'
  for (const c of spec.casi) {
    const cs = figma.createAutoLayout('VERTICAL'); cases.appendChild(cs); cs.name = 'case'; cs.fills = []; cs.clipsContent = false; cs.itemSpacing = 8
    if (c.etichetta) { const e = tag(c.etichetta, c.tipo === 'asset' ? 'overlay/column/badge' : 'overlay/box/badge'); cs.appendChild(e) }
    const stage = figma.createAutoLayout('VERTICAL'); cs.appendChild(stage); stage.name = 'stage'; stage.fills = []; stage.clipsContent = false
    let largo = c.larghezza
    if (c.tipo === 'asset') {
      // `sorgente`: la foto si prende da una variante precisa di un set (una foto per focus, 28/09: commento dell'utente
      // «devi scegliere la foto che ha la faccia nell'area focus… nell'atom ne trovi 3»), altrimenti dall'esemplare
      let radiceAsset = inst
      if (c.sorgente) { const ss = await figma.getNodeByIdAsync(c.sorgente.set); radiceAsset = ss.children.find(k => k.name === c.sorgente.variante); if (!radiceAsset) throw new Error('variante inesistente ' + c.sorgente.variante) }
      const src = trova(radiceAsset, c.nodo); const f = src.fills.find(p => p.type === 'IMAGE')
      const { width: aw, height: ah } = await figma.getImageByHash(f.imageHash).getSizeAsync()
      const W = c.larghezza, H = Math.round(W * ah / aw * 100) / 100
      const im = figma.createRectangle(); stage.appendChild(im); im.name = 'asset'; im.resize(W, H); im.cornerRadius = 0
      im.fills = [{ type: 'IMAGE', imageHash: f.imageHash, scaleMode: 'FIT' }]
      const sb = stage.absoluteBoundingBox, ib = im.absoluteBoundingBox
      const k2 = c.base ? aw / c.base[0] : 1
      riquadro(stage, sb, ib.x, ib.y, W, H, 'overlay/box/border', 'overlay/box/badge', 'asset ' + (c.base ? c.base.join('×') + (k2 === 2 ? ' @2x' : '') : aw + '×' + ah), false)
      if (c.focus) { const s = W / aw * k2; riquadro(stage, sb, ib.x + c.focus[0] * s, ib.y + c.focus[1] * s, c.focus[2] * s, c.focus[3] * s, 'overlay/column/base', 'overlay/column/badge', 'area focus ' + c.focus[2] + '×' + c.focus[3], true, true) }
      out.push(spec.block + ' asset ' + aw + 'x' + ah)
    } else {
      const i = inst.clone(); stage.appendChild(i)   // il clone porta gli override dell'esemplare (testi, slot)
      // …e anche la foto a opacità 0,35 con cui l'anatomia sbiadisce l'esemplare: nel caso la foto va piena (28/09, «perché
      // trasparente?»)
      for (const n of i.findAll(x => 'fills' in x && Array.isArray(x.fills) && x.fills.some(p => p.type === 'IMAGE' && p.opacity < 1)))
        n.fills = n.fills.map(p => p.type === 'IMAGE' ? Object.assign({}, p, { opacity: 1 }) : p)
      if (c.modo && MODI[c.modo]) { try { i.clearExplicitVariableModeForCollection(MODI._c) } catch (e) {} stage.setExplicitVariableModeForCollection(MODI._c, MODI[c.modo]) }
      // prima gli assi (cambiare variante azzera i testi), poi i testi dell'esemplare, poi quelli del caso
      const metti = (p, v) => { const k = Object.keys(i.componentProperties).find(k => k === p || k.split('#')[0] === p); if (!k) { out.push('!prop ' + p); return } i.setProperties({ [k]: v }) }
      // gli assi si scrivono insieme: una alla volta si passa da combinazioni che non esistono
      const tutti = {}
      for (const [p, v] of Object.entries(c.valori || {})) { const k = Object.keys(i.componentProperties).find(k => k === p || k.split('#')[0] === p); if (k) tutti[k] = v; else out.push('!prop ' + p) }
      try { i.setProperties(tutti) } catch (e) { out.push('!combinazione ' + spec.block + ' ' + JSON.stringify(c.valori)); i.remove(); cs.remove(); continue }
      if (c.valori) for (const [k, v] of Object.entries(inst.componentProperties)) if (v.type === 'TEXT' && i.componentProperties[k]) i.setProperties({ [k]: v.value })
      for (const [p, v] of Object.entries(c.testi || {})) metti(p, v)
      // `annidati`: property di un'istanza ANNIDATA, per nome di layer (il focus di `.panel-showcase-image`); `layer`: un
      // testo per nome di layer, anche dentro uno slot (il corpo della vetrina) — 28/09, commento dell'utente su panel-showcase
      for (const [nome, props] of Object.entries(c.annidati || {})) {
        const n = i.findOne(x => x.type === 'INSTANCE' && x.name === nome); if (!n) { out.push('!annidato ' + nome); continue }
        const w = {}; for (const [a, v] of Object.entries(props)) { const k = Object.keys(n.componentProperties).find(k => k === a || k.split('#')[0] === a); if (k) w[k] = v; else out.push('!prop ' + nome + '.' + a) }
        n.setProperties(w)
      }
      for (const [nome, v] of Object.entries(c.layer || {})) {
        const n = i.findOne(x => x.type === 'TEXT' && x.name === nome); if (!n) { out.push('!layer ' + nome); continue }
        for (const sg of n.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(sg.fontName)
        n.characters = v
      }
      if (c.larghezza) { i.layoutSizingHorizontal = 'FIXED'; i.resize(c.larghezza, i.height); i.layoutSizingVertical = 'HUG' }
      largo = i.width
      const sb = stage.absoluteBoundingBox
      for (const o of (c.sovrapposizioni || [])) {
        const n = trova(i, o.nodo); if (!n) { out.push('!nodo ' + o.nodo); continue }
        const nb0 = n.absoluteBoundingBox, v = ritaglia(n, i, { x: nb0.x, y: nb0.y, w: nb0.width, h: nb0.height }), nb = { x: v.x, y: v.y, width: v.w, height: v.h }
        if (o.tipo === 'intera') riquadro(stage, sb, nb.x, nb.y, nb.width, nb.height, 'overlay/box/border', 'overlay/box/badge', o.testo || 'immagine intera', false)
        else if (o.tipo === 'contorno') riquadro(stage, sb, nb.x, nb.y, nb.width, nb.height, 'overlay/box/border', 'overlay/box/badge', o.testo, true)
        else if (o.tipo === 'focus') {
          const f = n.fills.find(p => p.type === 'IMAGE'); const { width: aw, height: ah } = await figma.getImageByHash(f.imageHash).getSizeAsync()
          const k2 = o.base ? aw / o.base[0] : 1
          const p = proietta(n, aw, ah, o.focus.map(v => v * k2))
          const q = ritaglia(n, i, { x: nb0.x + p.x, y: nb0.y + p.y, w: p.w, h: p.h }); p.taglio = p.taglio || q.w < p.w - 0.5 || q.h < p.h - 0.5
          riquadro(stage, sb, q.x, q.y, q.w, q.h, 'overlay/column/base', 'overlay/column/badge', o.testo || 'area focus', true, true)
          out.push(spec.block + ' focus s=' + Math.round(p.s * 1000) / 1000 + (p.taglio ? ' TAGLIATA' : ' intera') + ' su ' + Math.round(n.width) + 'x' + Math.round(n.height) + ' asset ' + aw + 'x' + ah)
        }
      }
    }
    const d = tBody.clone(); cs.appendChild(d); d.name = 'caption'; d.layoutSizingHorizontal = 'FIXED'; d.resize(Math.max(240, largo), d.height); d.textAutoResize = 'HEIGHT'; await testo(d, c.didascalia)
  }
  // il comportamento resta DENTRO l'anatomia (decisione dell'utente, 28/09: «dentro l'anatomia», vale ovunque): i casi
  // in una riga, e la colonna si allarga a contenerli; l'esemplare si ricentra, quindi misure e richiami lo seguono
  beh.paddingTop = 32; cases.layoutWrap = 'NO_WRAP'; cases.itemSpacing = 48; cases.layoutSizingHorizontal = 'HUG'
  const x0 = inst.x, W = Math.max(col.width, cases.width)
  col.layoutSizingHorizontal = 'FIXED'; col.resize(W, col.height); col.layoutSizingVertical = 'HUG'; beh.layoutSizingHorizontal = 'FILL'
  const dx = inst.x - x0; if (dx) for (const o of sp.children.filter(k => k.layoutPositioning === 'ABSOLUTE')) o.x += dx
  out.push(spec.block + ' dentro l’anatomia')
}
return out