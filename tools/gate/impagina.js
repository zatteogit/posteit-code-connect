// Impagina le page di libreria (terza forma, 28/09 notte). Storia delle due forme scartate dall'utente:
// 1) tela da 2880 con blocchi due per riga — a zoom 100% metà pagina restava fuori vista;
// 2) tutto in una colonna, gap 160 — «colonne infinite»: Card arrivava a 70 000 px.
// Forma di adesso (28/09 notte, «disponiamole in orizzontale», «fai ordine», «ce ne vuole una sola», e poi «quando
// finisce la guida spezzerei e andrei a destra»): l'unità è la COLONNA DI FAMIGLIA — testata, `Title` quando la
// sezione non si chiama come la page, poi una riga con la GUIDA a sinistra e, a destra, anatomia e componente
// affiancati (`pair · <nome>`) e i pezzi. Una colonna che raccoglieva più famiglie si spezza, una per
// guida. Le colonne stanno su una riga orizzontale, allineate in alto, tutte rettangoli (blocchi alla larghezza
// della colonna, la guida a 1440). Si lancia DOPO tools/gate/testate.js, poi indice.js. Idempotente.
const GAP = 160, M = 80, RIGA = Infinity, RIGA_SEZ = Infinity, GAP_PAIR = 48
const SALTA = ['Cover', 'Indice', 'Foundations', 'Pages']
const SOLO = null   // per provare su una page sola: il suo nome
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
// una colonna con più guide raccoglie più famiglie: si spezza, una colonna per famiglia (la guida e ciò che la
// segue fino alla guida successiva). Testata, filetto e titolo restano nella prima.
function spezza(p) {
  const nuove = []
  const cols = p.findAll(n => n.type === 'FRAME' && n.layoutMode === 'VERTICAL' && n.children.filter(c => c.name.startsWith('guide · ')).length >= 2)
  for (const col of cols) {
    const gs = col.children.filter(c => c.name.startsWith('guide · '))
    let dopo = col
    for (const g of gs.slice(1)) {
      const i = col.children.indexOf(g), fino = col.children.slice(i)
      const j = fino.findIndex((c, k) => k > 0 && c.name.startsWith('guide · '))
      const pezzi = j === -1 ? fino : fino.slice(0, j)
      const n = figma.createFrame(); dopo.parent.insertChild(dopo.parent.children.indexOf(dopo) + 1, n)
      n.name = col.name + ' · ' + g.name.slice(8)
      for (const k of ['layoutMode', 'itemSpacing', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'fills', 'strokes', 'strokeWeight', 'strokeAlign', 'cornerRadius', 'effects', 'counterAxisAlignItems', 'clipsContent']) { try { n[k] = col[k] } catch (e) {} }
      for (const c of pezzi) n.appendChild(c)
      n.layoutSizingHorizontal = 'HUG'; n.layoutSizingVertical = 'HUG'
      nuove.push(n.name); dopo = n
    }
  }
  return nuove
}
// due colonne fisse in ogni famiglia (rilievo dell'utente, 28/09 notte: «mantieni le due colonne, non creare
// questo disallineamento; i commenti sulla destra non servono più»): a sinistra la spiegazione — l'anatomia o,
// dove l'anatomia non c'è, il commento del blocco spostato in una cella `note` — a destra il componente. La
// sinistra ha la stessa larghezza in tutta la colonna, quindi i componenti partono tutti dallo stesso bordo.
function allinea(f) {
  if (!f.children || f.layoutMode !== 'VERTICAL') return 0
  sciogli(f)
  const coppie = f.children.filter(c => c.name.startsWith('pair · '))
  if (!coppie.length) return 0
  // il bordo comune si prende per GRUPPI di larghezza simile (scarto ≤ 240): un'anatomia larghissima (l'header) non
  // deve spingere a mille pixel i componenti degli atom stretti che le stanno sotto (commento dell'utente, 28/09
  // pomeriggio: «qui tutto 'sto spazio bianco»)
  const larg = coppie.map(c => c.children[0].name === 'note' ? 0 : c.children[0].width).filter(w => w > 0).sort((a, b) => a - b)
  const tetti = []; for (const w of larg) { if (!tetti.length || w - tetti[tetti.length - 1].min > 240) tetti.push({ min: w, max: w, n: 1 }); else { tetti[tetti.length - 1].max = w; tetti[tetti.length - 1].n++ } }
  const Ldi = w => (tetti.find(t => w >= t.min && w <= t.max) || { max: w }).max
  const L = tetti.length ? tetti.reduce((x, t) => t.n > x.n ? t : x).max : 0   // le celle «note» stanno col gruppo più numeroso
  const commento = b => { const body = b.children.find(c => c.name === 'body'); return body && body.children.find(c => c.name === 'col') }
  // larghezza naturale del blocco senza il commento: l'esemplare più i padding (un blocco FILL è stirato)
  const nat = b => { const body = b.children.find(c => c.name === 'body'); if (!body) return b.minWidth || b.width
    const v = body.children.filter(c => c.visible && c.name !== 'col'); const fr = b.children.find(c => c.name === 'Frame 1')
    const hdr = fr ? fr.children.filter(c => c.name === 'header').map(c => c.width)[0] || 0 : 0
    return Math.max(hdr, v.reduce((a, c) => a + c.width, 0) + body.itemSpacing * Math.max(0, v.length - 1) + body.paddingLeft + body.paddingRight) + b.paddingLeft + b.paddingRight }
  let n = 0
  for (const c of [...f.children]) {
    if (c.name.startsWith('pair · ')) {
      const [sx, comp] = c.children
      if (sx.name !== 'note') { c.itemSpacing = GAP_PAIR + (Ldi(sx.width) - sx.width); const k = commento(comp); if (k) { k.visible = false; comp.minWidth = nat(comp) } }
      else { sx.resize(L, sx.height); nota(sx, L) }
      continue
    }
    if (!/^block — /.test(c.name)) continue
    if (/ behaviour$/.test(c.name)) continue   // (fino al 28/09 il comportamento era un blocco suo: dal 28/09 sta nell'anatomia)
    const k0 = commento(c), i = f.children.indexOf(c)
    const p = figma.createAutoLayout('HORIZONTAL'); f.insertChild(i, p); p.name = 'pair · ' + c.name.split(' · ').slice(1).join(' · ')
    p.fills = []; p.clipsContent = false; p.itemSpacing = GAP_PAIR; p.counterAxisAlignItems = 'MIN'
    const note = figma.createAutoLayout('VERTICAL'); note.name = 'note'; note.fills = []; note.clipsContent = false
    note.paddingTop = 64   // sotto il cartiglio del blocco
    p.appendChild(note); p.appendChild(c)
    if (k0) { note.appendChild(k0); k0.visible = true }
    const w = nat(c)
    note.layoutSizingHorizontal = 'FIXED'; note.resize(L, Math.max(1, note.height)); note.layoutSizingVertical = 'HUG'; nota(note, L)
    c.layoutSizingHorizontal = 'FIXED'; c.resize(w, c.height); c.minWidth = w; c.layoutSizingVertical = 'HUG'
    p.layoutSizingHorizontal = 'HUG'; p.layoutSizingVertical = 'HUG'
    n++
  }
  return n
}
// la nota sta appoggiata al suo blocco, non in fondo a sinistra della cella: la cella è larga quanto il bordo comune
// della colonna, il commento al massimo NOTA e allineato a destra (rilievo dell'utente, 28/09: il paragrafo «vaga nello
// spazio» su Button groups, a 1200 px dal suo esempio)
const NOTA = 560
function nota(cell, L) {
  cell.counterAxisAlignItems = 'MAX'
  for (const k of cell.children) { k.layoutSizingHorizontal = 'FIXED'; k.resize(Math.min(NOTA, L), k.height); try { k.layoutSizingVertical = 'HUG' } catch (e) {} }
}
// le colonne annidate (Abstract › Componenti, Body sections, Tag): coppie e due colonne anche lì
function annidate(f) {
  for (const c of f.children || []) {
    if (c.type !== 'FRAME' || /^block — /.test(c.name) || c.name.startsWith('pair · ') || c.name.startsWith('guide · ')) continue
    // anche dentro i frame orizzontali (Abstract › Componenti di apertura): si scende sempre, si appaia solo in verticale
    if (c.layoutMode === 'VERTICAL' && c.children.some(k => /^block — /.test(k.name) || k.name.startsWith('pair · '))) { appaia(c); allinea(c) }
    annidate(c)
    // anche il gruppo annidato si squadra sul suo pezzo più largo, o una coppia cresciuta ne esce (28/09: `group ·
    // footer` +435, `group · header` +514 dopo le anatomie a due casi)
    if (c.layoutMode === 'VERTICAL' && c.name.startsWith('group · ')) squadra(c)
  }
}
// colonna in ordine: un rettangolo — tutti i figli alla larghezza del più largo, le coppie col componente FILL
// (rilievo dell'utente, «è ancora un po' un casino»: testate a 1240 accanto a coppie da 2800, colonne sfrangiate)
// misura naturale, ricorsiva: un frame FILL è stirato, quindi la sua larghezza non dice niente. ⚠ Tre errori
// pagati il 28/09 notte: larghezza dalle sole coppie (la guida usciva dalla colonna), dai soli blocchi (i frame
// annidati valevano 0 e le colonne si chiudevano a 400), e la somma dei figli di una riga che va a capo
// (Image assets a 24 000): una riga WRAP vale quanto il suo figlio più largo.
const TESTA = ['_Status', 'Divider', 'Title']
function natF(n) {
  if (!n.visible) return 0
  if (n.name.startsWith('guide · ')) return n.width
  if (n.name.startsWith('pair · ')) return natF(n.children[0]) + n.itemSpacing + Math.max(n.children[1].minWidth || 0, natF(n.children[1]))
  if (n.name === 'row · coppie') return n.children.reduce((a, c) => a + natF(c), 0) + n.itemSpacing * (n.children.length - 1)
  if (n.type !== 'FRAME' || !n.layoutMode || n.layoutMode === 'NONE' || n.layoutMode === 'GRID') return n.width
  if (n.layoutSizingHorizontal === 'HUG' || n.name === 'sample tray' || n.name === 'specimen' || n.name === 'note') return n.width
  const k = n.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE' && !TESTA.includes(c.name) && c.name !== 'filo')
  if (!k.length) return n.minWidth || 0
  const pad = n.paddingLeft + n.paddingRight
  if (n.layoutMode === 'HORIZONTAL' && n.layoutWrap !== 'WRAP') return k.reduce((a, c) => a + natF(c), 0) + n.itemSpacing * (k.length - 1) + pad
  return Math.max(...k.map(natF)) + pad
}
// colonna in ordine: un rettangolo largo quanto il suo pezzo più largo; tutto FILL tranne la guida (1440)
// le righe di coppie impacchettate si sciolgono prima di misurare, e si rifanno dopo (idempotente)
function sciogli(f) {
  for (const r of f.children.filter(c => c.name === 'row · coppie')) { const i = f.children.indexOf(r); [...r.children].forEach((c, k) => f.insertChild(i + k, c)); r.remove() }
}
function squadra(f) {
  if (!f.children || f.layoutMode !== 'VERTICAL' || f.name.startsWith('guide · ')) return
  sciogli(f)
  const W = Math.max(...f.children.filter(c => c.visible && !TESTA.includes(c.name)).map(natF), 400)
  f.layoutSizingHorizontal = 'FIXED'; f.resize(W + f.paddingLeft + f.paddingRight, f.height); f.layoutSizingVertical = 'HUG'
  for (const c of f.children) {
    if (c.name.startsWith('guide · ')) continue
    try { c.layoutSizingHorizontal = 'FILL' } catch (e) {}
    if (c.name.startsWith('pair · ')) { c.children[1].layoutSizingHorizontal = 'FILL'; c.layoutSizingVertical = 'HUG' }
  }
  impacchetta(f, W)
}
// «quando c'è spazio a destra, sfruttiamolo» (commento dell'utente, 28/09, vale ovunque): le coppie consecutive
// abbastanza strette stanno affiancate su una riga larga quanto la colonna, invece di essere stirate una sotto l'altra
const GAP_RIGA = 80
function impacchetta(f, W) {
  const kids = [...f.children]; let run = []
  const chiudi = () => {
    if (run.length < 2) { run = []; return }
    let riga = [], largo = 0
    const posa = () => { if (riga.length < 2) { riga = []; largo = 0; return }
      const r = figma.createAutoLayout('HORIZONTAL'); f.insertChild(f.children.indexOf(riga[0]), r); r.name = 'row · coppie'
      r.fills = []; r.clipsContent = false; r.itemSpacing = GAP_RIGA; r.counterAxisAlignItems = 'MIN'
      for (const c of riga) { const w = natF(c); r.appendChild(c); c.layoutSizingHorizontal = 'FIXED'; c.resize(w, c.height); c.layoutSizingVertical = 'HUG'; c.children[1].layoutSizingHorizontal = 'FILL' }
      r.layoutSizingHorizontal = 'FILL'; r.layoutSizingVertical = 'HUG'; riga = []; largo = 0 }
    for (const c of run) { const w = natF(c); if (riga.length && largo + GAP_RIGA + w > W) posa(); riga.push(c); largo += (riga.length > 1 ? GAP_RIGA : 0) + w }
    posa(); run = []
  }
  for (const c of kids) { if (c.name.startsWith('pair · ') && c.visible && natF(c) <= (W - GAP_RIGA) / 2) run.push(c); else chiudi() }
  chiudi()
}
// la famiglia è un blocco solo (commenti dell'utente, 28/09 notte: «quando finisce la guida all'uso, spezzerei e andrei
// a destra», poi «no, non ci siamo… ora guida all'uso ed embed sono separati»): in testa `_Status`, `Divider` e `Title`,
// sotto una riga con la GUIDA a sinistra e i blocchi della famiglia a destra (`group · <famiglia>`). Idempotente: una
// guida già dentro la sua riga resta dov'è. `posteit/sezione` dice a quale colonna appartiene una guida sciolta.
const TESTE = ['_Status', 'Divider', 'Title']
function incorpora(p) {
  const out = []
  for (const g of p.findAll(x => x.type === 'FRAME' && x.name.startsWith('guide · '))) {
    if (g.parent.name === 'row · guida') continue
    let col = null
    if (g.parent.type === 'FRAME') { col = g.parent; while (col.parent && col.parent.type === 'FRAME') col = col.parent }
    else { const nome = g.getSharedPluginData('posteit', 'sezione'); col = p.children.find(c => c.type === 'FRAME' && c.name === nome && !c.name.startsWith('guide · ')) }
    if (!col || col.layoutMode !== 'VERTICAL') continue
    const row = figma.createAutoLayout('HORIZONTAL'); row.name = 'row · guida'; row.fills = []; row.clipsContent = false
    row.itemSpacing = GAP_PAIR * 2; row.counterAxisAlignItems = 'MIN'
    const corpo = figma.createAutoLayout('VERTICAL'); corpo.name = 'group · ' + g.name.slice(8); corpo.fills = []; corpo.clipsContent = false
    corpo.itemSpacing = col.itemSpacing
    const resto = col.children.filter(c => !TESTE.includes(c.name) && c !== g)
    col.insertChild(col.children.filter(c => TESTE.includes(c.name)).length, row)
    row.appendChild(g); row.appendChild(corpo)
    for (const c of resto) corpo.appendChild(c)
    g.layoutSizingHorizontal = 'FIXED'; g.layoutSizingVertical = 'HUG'
    corpo.layoutSizingHorizontal = 'HUG'; corpo.layoutSizingVertical = 'HUG'
    row.layoutSizingHorizontal = 'HUG'; row.layoutSizingVertical = 'HUG'
    g.setSharedPluginData('posteit', 'sezione', col.name)
    out.push(g.name.slice(8))
  }
  return out
}
// righe di colonne: da sinistra a destra finché la riga non supera RIGA, poi a capo; y della riga = max altezze
// il titolo di sezione quando la famiglia non si chiama come la page (commenti dell'utente, 28/09 notte: «se diverso dal
// titolo di pagina ci va il titolo di sezione (Box message frame)… vale per tutto»). Il nome è quello della FAMIGLIA,
// cioè la chiave della guida resa leggibile, non quello della colonna; la descrizione è la prima frase della guida.
// Un `Title` già presente resta.
const leggibile = k => { const s = k.replace(/^\./, '').replace(/[-_]+/g, ' '); return s[0].toUpperCase() + s.slice(1) }
const norma = s => s.toLowerCase().replace(/[^a-z]/g, '').replace(/s$/, '')
async function titola(p) {
  const ST = {}; for (const s of await figma.getLocalTextStylesAsync()) ST[s.name] = s
  for (const col of p.children.filter(c => c.type === 'FRAME' && c.layoutMode === 'VERTICAL')) {
    if (col.children.some(c => c.name === 'Title')) continue
    const row = col.children.find(c => c.name === 'row · guida'); if (!row) continue
    const g = row.children[0], nome = leggibile(g.name.slice(8))
    if (norma(nome) === norma(p.name)) continue
    const intro = g.findAll(n => n.type === 'TEXT' && n.characters.length > 60)[0]
    const frase = intro ? intro.characters.split(/(?<=[.:;])\s/)[0] : ''
    const t = figma.createFrame(); t.name = 'Title'; t.layoutMode = 'VERTICAL'; t.itemSpacing = 8; t.fills = []; t.clipsContent = false
    col.insertChild(col.children.indexOf(row), t); t.layoutSizingHorizontal = 'FILL'; t.layoutSizingVertical = 'HUG'
    for (const [k, txt] of [['.documentation/page-title', nome], ['.documentation/body', frase]]) {
      if (!txt) continue
      const x = figma.createText(); t.appendChild(x); await x.setTextStyleIdAsync(ST[k].id); await figma.loadFontAsync(x.fontName)
      x.characters = txt; x.name = txt.slice(0, 40); x.layoutSizingHorizontal = 'FILL'; x.textAutoResize = 'HEIGHT'
      const ref = p.findOne(n => n.name === 'Title' && n.children && n.children.length > 1)
      if (ref) x.fills = JSON.parse(JSON.stringify(ref.children[k.endsWith('body') ? 1 : 0].fills))
    }
  }
}
function scaffale(nodi, x0, y0, riga = RIGA) {
  let x = x0, y = y0, hRiga = 0, wMax = 0
  for (const s of nodi) {
    if (x > x0 && x + s.width > x0 + riga) { x = x0; y += hRiga + GAP; hRiga = 0 }
    s.x = x; s.y = y; x += s.width + GAP; hRiga = Math.max(hRiga, s.height); wMax = Math.max(wMax, x - GAP - x0)
  }
  return { w: wMax, h: y + hRiga - y0 }
}
for (const p of figma.root.children) {
  if (p.isPageDivider || p.name[0] === '.' || SALTA.includes(p.name) || (SOLO && p.name !== SOLO)) continue
  await p.loadAsync()
  const h = p.children.find(c => c.name.startsWith('page-header · '))
  if (!h) throw new Error('manca la testata: ' + p.name + ' (lancia prima testate.js)')
  let coppie = 0
  const spezzate = spezza(p)
  const fuse = incorpora(p)
  await titola(p)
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
      for (const f of fam) { coppie += appaia(f); allinea(f); annidate(f); squadra(f) }
      const d = scaffale(fam, M, M, RIGA_SEZ)
      s.resizeWithoutConstraints(d.w + 2 * M, d.h + 2 * M)
      fam.forEach((f, k) => s.insertChild(k, f))   // la guida entra nei layer prima della sua famiglia
    } else { coppie += appaia(s); allinea(s); annidate(s); squadra(s) }
  }
  scaffale(ord, 0, Math.round(h.height) + GAP)
  ord.forEach((s, k) => p.insertChild(k + 1, s))   // anche l'ordine dei layer: il sommario della testata lo legge
  p.setSharedPluginData('posteit', 'testata-offset', String(Math.round(h.height) + GAP))
  const bb = ord.reduce((a, s) => ({ w: Math.max(a.w, s.x + s.width), h: Math.max(a.h, s.y + s.height) }), { w: 0, h: 0 })
  out.push(p.name + ' ' + Math.round(bb.w) + '×' + Math.round(bb.h) + (fuse.length ? ' [' + fuse.join(', ') + ']' : ''))
}
return out
