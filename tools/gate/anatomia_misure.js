// Disegna le misure sulle anatomie (28/09 notte, richiesta dell'utente: «nelle anatomie potresti disegnare anche i
// padding, border radius ecc»). Per ogni blocco `block — DOCUMENTATION · … anatomy`, sul primo esemplare:
// - la SUPERFICIE è l'esemplare stesso se dipinge, altrimenti il primo discendente in auto-layout che dipinge;
// - padding: una fascia `.doc-measure kind=band` per lato > 0, dentro la superficie, col valore;
// - gap: una fascia fra i primi due figli visibili, se itemSpacing > 0;
// - raggio: un'etichetta `kind=radius` sull'angolo in alto a sinistra, se > 0.
// Le misure sono ABSOLUTE nello specimen e si chiamano `misura · …`: una seconda corsa le toglie e le rifà.
// Colore: accent/notice (il magenta delle redline), distinto dal blu dei callout. Si incolla con BLOCCHI = [id…] o null (tutti).
const BLOCCHI = __BLOCCHI__
const BAND = '24036:181719', RAD = '24036:181721'
const band = await figma.getNodeByIdAsync(BAND), rad = await figma.getNodeByIdAsync(RAD)
const dip = n => (n.fills && n.fills.some && n.fills.some(f => f.visible !== false && (f.opacity ?? 1) > 0)) || (n.strokes && n.strokes.length)
const auto = n => n.layoutMode === 'VERTICAL' || n.layoutMode === 'HORIZONTAL'
function superficie(i) {
  if (dip(i) && auto(i)) return i
  const q = [i]
  while (q.length) { const n = q.shift(); for (const c of (n.children || [])) { if (c.visible === false) continue; if (auto(c) && dip(c)) return c; if (c.children) q.push(c) } }
  return auto(i) ? i : null
}
const blocchi = []
if (BLOCCHI) for (const id of BLOCCHI) blocchi.push(await figma.getNodeByIdAsync(id))
else for (const p of figma.root.children) { if (p.isPageDivider) continue; await p.loadAsync(); blocchi.push(...p.findAll(n => n.type === 'FRAME' && /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) }
const out = []
for (const b of blocchi) {
  if (!b) continue
  const sp = b.findOne(n => n.name === 'specimen'); if (!sp) continue
  for (const k of sp.children.filter(k => k.name.startsWith('misura · '))) k.remove()
  const inst = sp.children.find(k => k.layoutPositioning !== 'ABSOLUTE'); if (!inst) continue
  const s0 = superficie(inst)
  if (!s0) {
    // senza auto-layout (immagini, dot, barre): niente padding da disegnare, ma il raggio sì
    const r0 = typeof inst.cornerRadius === 'number' ? inst.cornerRadius : 0
    if (r0 > 0) {
      const sb = sp.absoluteBoundingBox, ib = inst.absoluteBoundingBox
      const m = rad.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · raggio'
      const k = Object.keys(m.componentProperties).find(k => k.startsWith('value')); m.setProperties({ [k]: 'r ' + (r0 >= ib.height / 2 ? 'pieno' : Math.round(r0 * 10) / 10) })
      m.x = ib.x - sb.x - m.width / 2; m.y = ib.y - sb.y - m.height / 2
      out.push(b.name.slice(24, -8) + ' solo raggio'); continue
    }
    out.push(b.name.slice(24, -8) + ' senza superficie'); continue
  }
  // il padding sta spesso un livello sotto la superficie (card: `wrap` dipinge, `panel` ha il padding): si scende
  // finché il nodo non ha padding né gap e ha un solo figlio in auto-layout
  let s = s0
  const vuoto = n => !n.paddingTop && !n.paddingBottom && !n.paddingLeft && !n.paddingRight && !n.itemSpacing
  for (let d = 0; d < 4 && vuoto(s); d++) { const f = (s.children || []).filter(c => c.visible !== false && c.layoutPositioning !== 'ABSOLUTE'); if (f.length !== 1 || !auto(f[0])) break; s = f[0] }
  const sb = sp.absoluteBoundingBox, bb = s.absoluteBoundingBox, b0 = s0.absoluteBoundingBox
  const X = bb.x - sb.x, Y = bb.y - sb.y, W = bb.width, H = bb.height
  const posa = async (nome, x, y, w, h, val) => {
    if (w < 1 || h < 1) return
    const m = band.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · ' + nome
    m.resize(Math.max(1, w), Math.max(1, h)); m.x = x; m.y = y
    const k = Object.keys(m.componentProperties).find(k => k.startsWith('value')); m.setProperties({ [k]: String(Math.round(val * 10) / 10) })
    if (Math.min(w, h) < 12) { const t = m.findOne(n => n.name === 'value'); t.visible = false }
  }
  let n = 0
  if (s.paddingTop > 0) { await posa('padding top', X, Y, W, s.paddingTop, s.paddingTop); n++ }
  if (s.paddingBottom > 0) { await posa('padding bottom', X, Y + H - s.paddingBottom, W, s.paddingBottom, s.paddingBottom); n++ }
  if (s.paddingLeft > 0) { await posa('padding left', X, Y + s.paddingTop, s.paddingLeft, H - s.paddingTop - s.paddingBottom, s.paddingLeft); n++ }
  if (s.paddingRight > 0) { await posa('padding right', X + W - s.paddingRight, Y + s.paddingTop, s.paddingRight, H - s.paddingTop - s.paddingBottom, s.paddingRight); n++ }
  const figli = (s.children || []).filter(c => c.visible !== false && c.layoutPositioning !== 'ABSOLUTE')
  if (s.itemSpacing > 0 && figli.length >= 2) {
    const a = figli[0].absoluteBoundingBox, c = figli[1].absoluteBoundingBox
    if (s.layoutMode === 'VERTICAL') await posa('gap', X + s.paddingLeft, a.y + a.height - sb.y, W - s.paddingLeft - s.paddingRight, c.y - a.y - a.height, s.itemSpacing)
    else await posa('gap', a.x + a.width - sb.x, Y + s.paddingTop, c.x - a.x - a.width, H - s.paddingTop - s.paddingBottom, s.itemSpacing)
    n++
  }
  const r = typeof s0.cornerRadius === 'number' ? s0.cornerRadius : s0.topLeftRadius
  if (r > 0) {
    const m = rad.createInstance(); sp.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.name = 'misura · raggio'
    const k = Object.keys(m.componentProperties).find(k => k.startsWith('value')); m.setProperties({ [k]: 'r ' + (r >= b0.height / 2 ? 'pieno' : Math.round(r)) })
    m.x = b0.x - sb.x - m.width / 2; m.y = b0.y - sb.y - m.height / 2; n++
  }
  out.push(b.name.slice(24, -8) + ' ' + n)
}
return out
