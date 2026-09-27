// Impagina le page di libreria per la vista di Figma (decisione dell'utente, 28/09, con screenshot): il
// metro è ciò che si vede a zoom 100% — 1150-1400 px di tela. Ciò che sta a destra oltre quella misura
// non si vede, quindi le page crescono IN BASSO: testata, guide e sezioni una sotto l'altra, allineate a
// sinistra, gap 160. Si lancia DOPO tools/gate/testate.js. Idempotente.
// ⚠ Un primo tentativo (28/09) leggeva «sfruttare l'orizzontale» come tela da 2880 con blocchi due per
// riga: sbagliato, a zoom 100% metà pagina restava fuori vista. Il passo `unaColonna` lo disfa dove c'è.
// Le SECTION (Card) si impilano all'interno allo stesso modo, con margine 80.
const GAP_V = 160, M = 80
const SALTA = ['Cover', 'Indice', 'Foundations', 'Pages']
const out = []
function unaColonna(root) {   // disfa i frame `blocks` (blocchi due per riga)
  let n = 0
  const cam = x => { for (const c of [...(x.children || [])]) {
    if (c.name === 'blocks' && c.layoutWrap === 'WRAP') {
      const s = c.parent, i = s.children.indexOf(c), bl = [...c.children]
      const bw = Math.max(...bl.map(b => b.width))
      bl.forEach((b, k) => { const v = b.layoutSizingVertical; s.insertChild(i + k, b); b.layoutSizingHorizontal = 'FILL'; b.layoutSizingVertical = v })
      c.remove(); s.resize(bw + s.paddingLeft + s.paddingRight, s.height); n++
    } else if (c.type === 'FRAME' || c.type === 'SECTION') cam(c)
  } }
  cam(root); return n
}
for (const p of figma.root.children) {
  if (p.isPageDivider || p.name[0] === '.' || SALTA.includes(p.name)) continue
  await p.loadAsync()
  const h = p.children.find(c => c.name.startsWith('page-header · '))
  if (!h) throw new Error('manca la testata: ' + p.name + ' (lancia prima testate.js)')
  let disfatti = 0
  const resto = p.children.filter(c => c !== h)
  // guide di famiglia subito prima della loro sezione (posteit/sezione); le altre in testa
  const guide = resto.filter(c => c.name.startsWith('guide · ')), sez = resto.filter(c => !c.name.startsWith('guide · '))
  const di = g => g.getSharedPluginData('posteit', 'sezione')
  const ord = [...guide.filter(g => !sez.some(s => s.name === di(g)))]
  for (const s of sez) ord.push(...guide.filter(g => di(g) === s.name), s)
  let y = Math.round(h.height) + GAP_V
  for (const s of ord) {
    disfatti += unaColonna(s)
    if (s.type === 'SECTION') {   // i gruppi dentro, uno sotto l'altro
      let yy = M, w = 0
      for (const c of [...s.children].sort((a, b) => (a.y - b.y) || (a.x - b.x))) { c.x = M; c.y = yy; yy += c.height + GAP_V; w = Math.max(w, c.width) }
      s.resizeWithoutConstraints(w + 2 * M, yy - GAP_V + M)
    }
    s.x = 0; s.y = y; y += s.height + GAP_V
  }
  ord.forEach((s, k) => p.insertChild(k + 1, s))   // anche l'ordine dei layer: il sommario della testata lo legge
  p.setSharedPluginData('posteit', 'testata-offset', String(Math.round(h.height) + GAP_V))
  out.push(p.name + (disfatti ? ' (−' + disfatti + ' blocks)' : ''))
}
return out
