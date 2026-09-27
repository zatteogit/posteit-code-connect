// Impagina le page di libreria (terza forma, 28/09 notte). Storia delle due forme scartate dall'utente:
// 1) tela da 2880 con blocchi due per riga — a zoom 100% metà pagina restava fuori vista;
// 2) tutto in una colonna, gap 160 — «colonne infinite»: Card arrivava a 70 000 px.
// Forma di adesso: l'unità di lettura è la COLONNA — una guida, oppure una famiglia (il frame verticale dei
// suoi blocchi). Le colonne si affiancano in orizzontale, allineate in alto, come un tabellone: a zoom 100%
// si legge una colonna per volta, a zoom ridotto si vede la page intera. Dentro la famiglia l'anatomia sta
// ACCANTO al suo componente (frame `pair · <nome>`), non sopra: la colonna si accorcia della sua altezza.
// Si lancia DOPO tools/gate/testate.js, poi indice.js. Idempotente.
// dal 28/09 notte (decisione dell'utente, «disponiamole comunque in orizzontale») le colonne stanno su una
// riga sola, senza andare a capo: RIGA infinita, alla page e dentro le SECTION
const GAP = 160, M = 80, RIGA = Infinity, RIGA_SEZ = Infinity, GAP_PAIR = 48
const SALTA = ['Cover', 'Indice', 'Foundations', 'Pages']
const RX_ANAT = /^block — DOCUMENTATION · (.+) anatomy$/
const out = []

// anatomia accanto al componente che la segue (regola «anatomia subito prima del suo componente»)
function appaia(f) {
  let n = 0
  if (!f.children || f.layoutMode !== 'VERTICAL') return 0
  for (const c of [...f.children]) {
    if (c.type === 'FRAME' && c.name.startsWith('group · ')) n += appaia(c)
    const m = c.name.match(RX_ANAT); if (!m || c.parent !== f) continue
    const fr = f.children, i = fr.indexOf(c), comp = fr[i + 1]
    if (!comp || !/^block — /.test(comp.name) || RX_ANAT.test(comp.name)) continue
    const w = comp.width
    const p = figma.createAutoLayout('HORIZONTAL'); f.insertChild(i, p); p.name = 'pair · ' + m[1]
    p.fills = []; p.clipsContent = false; p.itemSpacing = GAP_PAIR; p.counterAxisAlignItems = 'MIN'
    p.appendChild(c); p.appendChild(comp)
    c.layoutSizingHorizontal = 'HUG'; comp.layoutSizingHorizontal = 'FIXED'; comp.resize(w, comp.height); comp.layoutSizingVertical = 'HUG'
    p.layoutSizingHorizontal = 'HUG'; p.layoutSizingVertical = 'HUG'
    n++
  }
  if (n) {   // la colonna prende la larghezza del suo pezzo più largo; gli altri blocchi restano alla loro
    for (const c of f.children) if (c.layoutSizingHorizontal === 'FILL') { const w = c.width; c.layoutSizingHorizontal = 'FIXED'; c.resize(w, c.height); try { c.layoutSizingVertical = 'HUG' } catch (e) {} }
    f.layoutSizingHorizontal = 'HUG'
  }
  return n
}
// righe di colonne: da sinistra a destra finché la riga non supera RIGA, poi a capo; y della riga = max altezze
function scaffale(nodi, x0, y0, riga = RIGA) {
  let x = x0, y = y0, hRiga = 0, wMax = 0
  for (const s of nodi) {
    if (x > x0 && x + s.width > x0 + riga) { x = x0; y += hRiga + GAP; hRiga = 0 }
    s.x = x; s.y = y; x += s.width + GAP; hRiga = Math.max(hRiga, s.height); wMax = Math.max(wMax, x - GAP - x0)
  }
  return { w: wMax, h: y + hRiga - y0 }
}
for (const p of figma.root.children) {
  if (p.isPageDivider || p.name[0] === '.' || SALTA.includes(p.name)) continue
  await p.loadAsync()
  const h = p.children.find(c => c.name.startsWith('page-header · '))
  if (!h) throw new Error('manca la testata: ' + p.name + ' (lancia prima testate.js)')
  let coppie = 0
  const di = g => g.getSharedPluginData('posteit', 'sezione')
  // una guida la cui famiglia è un frame DENTRO una SECTION entra nella SECTION, come prima colonna di quella
  // famiglia (rilievo dell'utente su Card: la guida di Default messa in testa sembrava riguardare tutte le card)
  for (const g of p.children.filter(c => c.name.startsWith('guide · ')))
    for (const s of p.children.filter(c => c.type === 'SECTION'))
      if (s.children.some(f => f.name === di(g) && !f.name.startsWith('guide · '))) s.appendChild(g)
  const resto = p.children.filter(c => c !== h)
  // guide di famiglia subito prima della loro sezione (posteit/sezione); le altre in testa
  const guide = resto.filter(c => c.name.startsWith('guide · ')), sez = resto.filter(c => !c.name.startsWith('guide · '))
  const ord = [...guide.filter(g => !sez.some(s => s.name === di(g)))]
  for (const s of sez) ord.push(...guide.filter(g => di(g) === s.name), s)
  for (const s of ord) {
    if (s.type === 'SECTION') {   // le famiglie dentro la SECTION in riga, ciascuna preceduta dalla sua guida
      const gs = s.children.filter(c => c.name.startsWith('guide · '))
      const fam = [];
      // l'ordine è quello dei LAYER (di lettura), non la posizione: una posa precedente l'ha già rimescolata
      for (const f of s.children.filter(c => !c.name.startsWith('guide · '))) fam.push(...gs.filter(g => di(g) === f.name), f)
      for (const f of fam) coppie += appaia(f)
      const d = scaffale(fam, M, M, RIGA_SEZ)
      s.resizeWithoutConstraints(d.w + 2 * M, d.h + 2 * M)
      fam.forEach((f, k) => s.insertChild(k, f))   // la guida entra nei layer prima della sua famiglia
    } else coppie += appaia(s)
  }
  scaffale(ord, 0, Math.round(h.height) + GAP)
  ord.forEach((s, k) => p.insertChild(k + 1, s))   // anche l'ordine dei layer: il sommario della testata lo legge
  p.setSharedPluginData('posteit', 'testata-offset', String(Math.round(h.height) + GAP))
  const bb = ord.reduce((a, s) => ({ w: Math.max(a.w, s.x + s.width), h: Math.max(a.h, s.y + s.height) }), { w: 0, h: 0 })
  out.push(p.name + ' ' + Math.round(bb.w) + '×' + Math.round(bb.h) + (coppie ? ' (' + coppie + ' coppie)' : ''))
}
return out
