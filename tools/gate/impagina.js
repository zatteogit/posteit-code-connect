// Impagina le page di libreria per lo schermo (decisione dell'utente, 28/09): la dimensione che
// conta è l'orizzontale, e il metro è il viewport medio — uno schermo da 1440 a zoom 50% mostra
// 2880 px di tela. Si lancia DOPO tools/gate/testate.js. Idempotente.
// - page di FAMIGLIA (una sezione sola): i blocchi vanno a DUE PER RIGA dentro la sezione, se ci
//   stanno (blocco ≤ 1620: la riga resta sotto ~3400); i più larghi restano uno per riga;
// - su ogni page le sezioni si dispongono su DUE COLONNE a mosaico sotto la testata (a scaffale
//   restavano quasi tutte sole in riga: larghe 1320-1800, due non stavano in 2880);
// - le guide (`guide · x`) stanno a sinistra, le sezioni alla loro destra.
const MAXW = 2880, GAP_V = 160, GAP_H = 80, BMAX = 1620
const SALTA = ['Cover', 'Indice', 'Foundations', 'Pages']
const isCat = n => n === n.toUpperCase() && /[A-Z]/.test(n)
const TESTA = ['_Status', 'Divider', 'Title']
const out = []
function dueColonne(s) {
  if (s.type !== 'FRAME' || s.layoutMode !== 'VERTICAL') return 'no-frame'
  if (s.children.some(c => c.name === 'blocks')) return 'già'
  const bl = s.children.filter(c => !TESTA.includes(c.name))
  if (bl.length < 2) return 'uno'
  if (bl.some(b => b.layoutSizingHorizontal !== 'FILL')) return 'misti'
  const bw = Math.round(s.width - s.paddingLeft - s.paddingRight)
  if (bw > BMAX) return 'largo ' + bw
  const box = figma.createFrame(); s.appendChild(box); box.name = 'blocks'
  box.layoutMode = 'HORIZONTAL'; box.layoutWrap = 'WRAP'; box.itemSpacing = GAP_H; box.counterAxisSpacing = Math.max(s.itemSpacing, 48)
  box.fills = []; box.clipsContent = false
  s.resize(2 * bw + GAP_H + s.paddingLeft + s.paddingRight, s.height)
  box.layoutSizingHorizontal = 'FILL'; box.layoutSizingVertical = 'HUG'
  for (const b of bl) {
    const v = b.layoutSizingVertical
    box.appendChild(b); b.layoutSizingHorizontal = 'FIXED'; b.resize(bw, b.height); b.layoutSizingVertical = v
  }
  return '2 col ' + bw
}
for (const p of figma.root.children) {
  if (p.isPageDivider || p.name[0] === '.' || SALTA.includes(p.name)) continue
  await p.loadAsync()
  const h = p.children.find(c => c.name.startsWith('page-header · '))
  if (!h) throw new Error('manca la testata: ' + p.name + ' (lancia prima testate.js)')
  const y0 = Math.round(h.height) + GAP_V
  const gd = p.children.filter(c => c.name.startsWith('guide · '))
  const se = p.children.filter(c => c !== h && !gd.includes(c))
  const note = []
  if (!isCat(p.name) && se.length === 1) note.push(dueColonne(se[0]))
  let x0 = 0
  for (const g of gd) { g.x = x0; g.y = y0; x0 += g.width + GAP_V }
  // due colonne a mosaico: ogni sezione va nella colonna più corta (l'ordine di lettura resta
  // quello del sommario in testata); una sezione sola sta a sinistra
  const col = [[], []], hh = [0, 0]
  for (const s of se) { const i = se.length === 1 || hh[0] <= hh[1] ? 0 : 1; col[i].push(s); hh[i] += s.height + GAP_V }
  const w0 = Math.max(0, ...col[0].map(s => s.width))
  for (const [i, c] of col.entries()) { let y = y0; for (const s of c) { s.x = x0 + (i ? w0 + GAP_V : 0); s.y = y; y += s.height + GAP_V } }
  p.setSharedPluginData('posteit', 'testata-offset', String(y0))
  out.push(p.name + ' ' + note.join(','))
}
return out
