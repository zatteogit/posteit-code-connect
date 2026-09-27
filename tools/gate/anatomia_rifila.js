// Rifila i cartigli «block — DOCUMENTATION · <x> anatomy» (28/09, rilievo dell'utente: legende illeggibili,
// tavole larghe il doppio del contenuto, tutto su una colonna). Per ogni blocco:
// - lo specimen si stringe al suo contenuto (esemplari + callout, margine 40, minimo 560): i callout sono
//   ABSOLUTE, quindi si spostano della stessa quantità di cui si spostano gli esemplari centrati;
// - la legenda va a capo in colonne da almeno 260 (una, due o tre), titolo 14 semibold e testo 14/20;
// - il blocco hugga, così può stare accanto al suo componente in una sezione a griglia (impagina.js);
// - se TESTI ha una voce per il blocco, riscrive frase d'apertura, titoli e testi per id.
// Si incolla con BLOCCHI = [id…] e TESTI = {id: {desc, parts: [{tid, titolo, xid, testo}]}}.
const BLOCCHI = __BLOCCHI__, TESTI = __TESTI__
const ST = {}; for (const s of await figma.getLocalTextStylesAsync()) ST[s.name] = s
const V = {}
for (const c of await figma.variables.getLocalVariableCollectionsAsync()) if (c.name === '.Documentation')
  for (const id of c.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); V[v.name] = v }
const paint = v => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', v)
async function scrivi(id, s) { const t = await figma.getNodeByIdAsync(id); if (!t) return 0; await figma.loadFontAsync(t.fontName); t.characters = s; return 1 }
const MIN_W = 560, MARG = 40, COL_MIN = 260, GAP = 32
const out = []
for (const bid of BLOCCHI) {
  const b = await figma.getNodeByIdAsync(bid); if (!b) { out.push(bid + ' assente'); continue }
  const sp = b.findOne(n => n.name === 'specimen'), parts = b.findOne(n => n.name === 'parts'), col = sp.parent
  const T = TESTI[bid]
  let scritti = 0
  if (T) {
    scritti += await scrivi(T.desc.id, T.desc.t)
    for (const p of T.parts) { scritti += await scrivi(p.tid, p.titolo); if (p.xid) scritti += await scrivi(p.xid, p.testo) }
  }
  // lo specimen: estensione dei figli rispetto al centro
  const c0 = sp.width / 2
  let est = 0
  for (const k of sp.children) est = Math.max(est, Math.abs(k.x - c0), Math.abs(k.x + k.width - c0))
  const W = Math.max(MIN_W, Math.ceil(2 * (est + MARG)))
  if (W < sp.width - 1) {
    const inst = sp.children.filter(k => k.layoutPositioning !== 'ABSOLUTE')
    const x0 = inst.map(k => k.x)
    col.resize(W, col.height)
    const dx = inst.length ? inst[0].x - x0[0] : (W - 2 * c0) / 2
    for (const k of sp.children) if (k.layoutPositioning === 'ABSOLUTE') k.x += dx
  }
  // la legenda
  parts.layoutWrap = 'WRAP'; parts.itemSpacing = GAP; parts.counterAxisSpacing = 24
  const inner = col.width - parts.paddingLeft - parts.paddingRight
  const k = Math.max(1, Math.min(3, Math.floor((inner + GAP) / (COL_MIN + GAP))))
  const pw = Math.floor((inner - GAP * (k - 1)) / k)
  for (const p of parts.children) {
    p.layoutSizingHorizontal = 'FIXED'; p.resize(pw, p.height); p.layoutSizingVertical = 'HUG'; p.itemSpacing = 4
    const [ti, tx] = p.children
    await ti.setTextStyleIdAsync(ST['.documentation/label-strong'].id); ti.fills = [paint(V['ink/strong'])]
    if (tx) { await tx.setTextStyleIdAsync(ST['.documentation/motion-meta'].id); tx.fills = [paint(V['ink/muted'])]; tx.layoutSizingHorizontal = 'FILL'; tx.textAutoResize = 'HEIGHT' }
  }
  try { b.layoutSizingHorizontal = 'HUG' } catch (e) {}
  out.push(b.name.slice(24) + ' W ' + Math.round(col.width) + ' col ' + k + ' testi ' + scritti)
}
return out
