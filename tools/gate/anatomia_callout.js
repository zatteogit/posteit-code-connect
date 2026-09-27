// Riposiziona i callout delle anatomie (28/09, revisione visiva: callout nel vuoto, fili che si fermano sul
// bordo della card, pallini che mordono l'esemplare). Regola unica: il pallino sta FUORI dall'esemplare, a
// 16 dal suo bordo, allineato al centro del bersaglio; il filo (leader FILL sulla main di .doc-callout)
// si allunga fino al bordo del bersaglio. Due pallini dallo stesso lato troppo vicini: il secondo passa al
// lato opposto. Dopo, lo specimen si rifila come in anatomia_rifila.js.
// SPEC = {blockId: [{s, t, dir, n, fx?, fy?, tra?, fisso?, via?}]} — via: property non visibile, in legenda senza numero dalle specifiche di build (scratchpad/anatomie/spec/tutte.json).
const SPEC = __SPEC__
const CALL = { down: '23693:845', up: '23693:849', right: '23693:853', left: '23693:857' }
const OUT = 16, MARK = 20, MIN_LEAD = 12, SEP = 28, MIN_W = 560, MARG = 40
// la main nasce HUG: un'istanza ridimensionata torna a 41 al primo relayout (tutti i fili a 21, 28/09) — main FIXED
for (const id of Object.values(CALL)) { const c = await figma.getNodeByIdAsync(id); const l = c.children.find(k => k.name === 'leader'); l.layoutGrow = 1; c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'FIXED' }
async function setProps(i, props) { for (const [k, v] of Object.entries(props || {})) { const key = Object.keys(i.componentProperties).find(x => x.split('#')[0] === k); if (key) i.setProperties({ [key]: v }) } }
function findIn(root, q) {
  if (!q) return root; const parts = Array.isArray(q) ? q : [q]; let cur = root
  for (const p of parts) { const [nm, idx] = String(p).split('@'); const m = []; const w = n => { if (n !== cur && n.name === nm && n.visible !== false) m.push(n); if (n.children) for (const c of n.children) if (c.visible !== false) w(c) }; w(cur); cur = m[+(idx || 0)]; if (!cur) return null }
  return cur
}
const out = []
for (const [bid, calls] of Object.entries(SPEC)) {
  const b = await figma.getNodeByIdAsync(bid); if (!b) { out.push(bid + ' assente'); continue }
  const sp = b.findOne(n => n.name === 'specimen'), col = sp.parent
  const insts = sp.children.filter(k => k.layoutPositioning !== 'ABSOLUTE')
  for (const k of sp.children.filter(k => k.layoutPositioning === 'ABSOLUTE' && k.name === '.doc-callout')) k.remove()
  const sb = sp.absoluteBoundingBox
  const rel = n => { const a = n.absoluteBoundingBox; return { x: a.x - sb.x, y: a.y - sb.y, w: a.width, h: a.height } }
  // il filo arriva all'INCHIOSTRO del bersaglio: l'unione delle foglie visibili che dipingono (testi, vettori,
  // forme piene), non la scatola del primo antenato — un titolo FILL dentro una card si ferma sul bordo della card
  const vis = n => { for (let x = n; x && x !== sp; x = x.parent) if (x.visible === false) return false; return true }
  const dip = n => n.type === 'TEXT' || n.type === 'VECTOR' || n.type === 'BOOLEAN_OPERATION' || n.type === 'ELLIPSE' || n.type === 'LINE' || n.type === 'STAR' || n.type === 'POLYGON' ||
    ((n.fills && n.fills.length && n.fills.some(f => f.visible !== false && (f.opacity ?? 1) > 0)) || (n.strokes && n.strokes.length))
  const box = bs => { const x0 = Math.min(...bs.map(b => b.x)), y0 = Math.min(...bs.map(b => b.y)), x1 = Math.max(...bs.map(b => b.x + b.width)), y1 = Math.max(...bs.map(b => b.y + b.height)); return { x: x0 - sb.x, y: y0 - sb.y, w: x1 - x0, h: y1 - y0 } }
  function inchiostro(n) {
    // una superficie (frame che dipinge e contiene: card, pill, casella) si tocca sul bordo
    if (n.type !== 'TEXT' && 'children' in n && n.children.length && dip(n)) return rel(n)
    const fo = 'findAll' in n ? n.findAll(k => (!('children' in k) || !k.children.length || k.type === 'TEXT') && vis(k) && dip(k)) : []
    if (!fo.length && dip(n)) fo.push(n)
    const bs = fo.map(k => k.absoluteRenderBounds).filter(Boolean)
    return bs.length ? box(bs) : rel(n)
  }
  // «tra»: lo spazio fra due voci di un gruppo (lo slot Items non è una voce): i primi due figli visibili del
  // bersaglio, o il bersaglio e il fratello che lo segue
  function tra(t) {
    let a, c
    const fv = (t.children || []).filter(k => k.visible !== false)
    if (fv.length >= 2) { a = fv[0]; c = fv[1] } else { const fr = t.parent.children.filter(k => k.visible !== false); a = t; c = fr[fr.indexOf(t) + 1] }
    if (!c) return rel(t)
    const A = rel(a), C = rel(c)
    if (C.x >= A.x + A.w - 1) return { x: A.x + A.w, y: Math.min(A.y, C.y), w: Math.max(1, C.x - A.x - A.w), h: Math.max(A.h, C.h) }
    return { x: Math.min(A.x, C.x), y: A.y + A.h, w: Math.max(A.w, C.w), h: Math.max(1, C.y - A.y - A.h) }
  }
  const usati = { left: [], right: [], top: [], bottom: [] }
  const miss = []
  for (const c of calls) {
    if (c.via) continue
    const inst = insts[c.s || 0]; const t = inst && findIn(inst, c.t); if (!t) { miss.push(c.n); continue }
    const I = rel(inst), R = c.tra ? tra(t) : t === inst ? rel(t) : inchiostro(t)
    let dir = c.dir
    const lato = { right: 'left', left: 'right', down: 'top', up: 'bottom' }
    const pos = d => d === 'right' || d === 'left' ? R.y + R.h * (c.fy ?? 0.5) : R.x + R.w * (c.fx ?? 0.5)
    const libero = d => usati[lato[d]].every(v => Math.abs(v - pos(d)) >= SEP)
    // di lato: dal bordo più vicino al bersaglio, così il filo non attraversa altro inchiostro; un bersaglio
    // largo quasi quanto l'esemplare tiene il lato della specifica
    if (!c.fisso && (dir === 'right' || dir === 'left') && t !== inst && R.w < 0.6 * I.w)
      dir = (R.x - I.x) <= (I.x + I.w - R.x - R.w) ? 'right' : 'left'
    // lato occupato: mai il lato opposto (il filo barrerebbe il bersaglio), si passa in verticale verso il bersaglio
    if (!libero(dir) && !c.fisso) {
      const alt = dir === 'right' || dir === 'left' ? ((R.y + R.h / 2) < (I.y + I.h / 2) ? 'down' : 'up') : ((R.x + R.w / 2) < (I.x + I.w / 2) ? 'right' : 'left')
      if (libero(alt)) dir = alt
    }
    usati[lato[dir]].push(pos(dir))
    const co = (await figma.getNodeByIdAsync(CALL[dir])).createInstance(); sp.appendChild(co); co.layoutPositioning = 'ABSOLUTE'
    await setProps(co, { number: String(c.n) })
    co.layoutSizingHorizontal = 'FIXED'; co.layoutSizingVertical = 'FIXED'
    if (dir === 'right') { const x0 = I.x - OUT - MARK, len = Math.max(MIN_LEAD, R.x - (x0 + MARK)); co.resize(MARK + len, MARK); co.x = x0; co.y = pos(dir) - MARK / 2 }
    if (dir === 'left') { const x1 = I.x + I.w + OUT + MARK, len = Math.max(MIN_LEAD, x1 - MARK - (R.x + R.w)); co.resize(MARK + len, MARK); co.x = x1 - MARK - len; co.y = pos(dir) - MARK / 2 }
    if (dir === 'down') { const y0 = I.y - OUT - MARK, len = Math.max(MIN_LEAD, R.y - (y0 + MARK)); co.resize(MARK, MARK + len); co.y = y0; co.x = pos(dir) - MARK / 2 }
    if (dir === 'up') { const y1 = I.y + I.h + OUT + MARK, len = Math.max(MIN_LEAD, y1 - MARK - (R.y + R.h)); co.resize(MARK, MARK + len); co.y = y1 - MARK - len; co.x = pos(dir) - MARK / 2 }
  }
  // lo specimen si stringe o si allarga attorno a esemplari e callout
  const c0 = sp.width / 2
  let est = 0
  for (const k of sp.children) est = Math.max(est, Math.abs(k.x - c0), Math.abs(k.x + k.width - c0))
  const W = Math.max(MIN_W, Math.ceil(2 * (est + MARG)))
  if (Math.abs(W - sp.width) > 1) {
    const x0 = insts.length ? insts[0].x : 0
    col.resize(W, col.height)
    const dx = insts.length ? insts[0].x - x0 : 0
    for (const k of sp.children) if (k.layoutPositioning === 'ABSOLUTE') k.x += dx
  }
  // e in verticale: nessun callout fuori dallo specimen
  let top = 0, bot = sp.height
  for (const k of sp.children) { top = Math.min(top, k.y - 16); bot = Math.max(bot, k.y + k.height + 16) }
  if (top < 0) { sp.paddingTop -= top; for (const k of sp.children) if (k.layoutPositioning === 'ABSOLUTE') k.y -= top }
  if (bot > sp.height) sp.paddingBottom += bot - sp.height
  out.push(b.name.slice(24, -8) + ' ' + calls.length + (miss.length ? ' MANCANO ' + miss.join(',') : ''))
}
return out
