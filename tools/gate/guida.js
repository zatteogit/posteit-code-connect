// Tavole guida `guide · <famiglia>` sulle page di famiglia (richiesta dell'utente, 28/09: «estendi il modello
// alle altre famiglie», «riparti con le guide famiglia per famiglia»). Il modello è `guide · header`
// (23869:4014): da lì si CLONANO i pezzi — intro con meta, intestazione di capitolo, riga di configurazione,
// righe delle bande, tabella d'uso, coppia da fare / da evitare, buona pratica — così le guide restano
// identiche nella forma e un ritocco alla guida header si propaga rigenerando.
// Il contenuto viene da scratchpad/guide/<Page>.json (schema in scratchpad/guide/SCHEMA.md), incollato qui
// sotto al posto di __SPECS__ (un array: più page per chiamata). Idempotente: una guida con lo stesso nome
// si rifà, e il blocco anatomia che conteneva torna prima sulla page. Dopo: testate.js, impagina.js, indice.js.
const SPECS = __SPECS__
const MODELLO = '23869:4014'
const g = await figma.getNodeByIdAsync(MODELLO)
if (!g) throw new Error('manca la guida modello')
// i pezzi si trovano per NOME del capitolo, non per indice: il 28/09 notte il capitolo Anatomia è uscito dalla guida
// modello e ogni indice è scalato di uno
const cap = s => { const c = g.children.find(k => k.name === 'chapter · ' + s); if (!c) throw new Error('guida modello: manca ' + s); return c }
const cCfg = cap('Configurazioni'), cUso = cap('Uso e breakpoint'), cDf = cap('Da fare, da evitare')
const T = {
  intro: g.children[0], chapter: cCfg, cfg: cCfg.children[2],
  bande: cUso.children[2], usoTab: null, pair: cDf.children[2], bp: cDf.children[cDf.children.length - 1],
}
// la tabella «Dove si usa» non sta più nella guida modello (la sua «come» ha un'altra forma dal 28/09): si clona da
// una guida già generata, fuori dal suo capitolo, e si butta alla fine
let pg0 = g; while (pg0.type !== 'PAGE') pg0 = pg0.parent
for (const pg of figma.root.children) {
  if (pg.isPageDivider || T.usoTab) continue
  await pg.loadAsync()
  const u = pg.findOne(x => x.type === 'FRAME' && x.name === 'uso' && x.parent && x.parent.name.startsWith('chapter · Uso') && x.children[1] && x.children[1].name === 'head')
  if (u) { T.usoTab = u.clone(); pg0.appendChild(T.usoTab); T.usoTab.visible = false }
}
if (!T.usoTab) throw new Error('nessuna tabella «Dove si usa» da clonare')
// le pillole sono l'atom `.doc-prop` (24093:327, nome + valore), lo stesso delle didascalie delle anatomie
const DOCPROP = (await figma.getNodeByIdAsync('24093:327'))
const variante = t => DOCPROP.children.find(c => c.name === 'type=' + t)
const DK = Object.keys(DOCPROP.componentPropertyDefinitions)
const KN = DK.find(k => k.startsWith('name')), KV = DK.find(k => k.startsWith('value')), KH = DK.find(k => k.startsWith('has-value'))
const BOOL = { yes: true, true: true, on: true, no: false, false: false, off: false }
// i nomi del sistema si scrivono fra apici inversi nelle specifiche (COPY.md): sulla tavola gli apici spariscono e il
// nome esce in semibold, nello stesso corpo del testo
async function testo(t, s) {
  const base = t.fontName === figma.mixed ? t.getRangeFontName(0, 1) : t.fontName
  const stile = t.textStyleId === figma.mixed ? t.getRangeTextStyleId(0, 1) : t.textStyleId
  await figma.loadFontAsync(base)
  const pezzi = String(s).replace(/ px\b/g, '\u00a0px').split('`'), pulito = pezzi.join('')   // «16 px» non va a capo
  t.characters = pulito; t.name = pulito.slice(0, 40)
  // lo stile si riapplica a tutto il testo (i range in semibold di prima non devono sopravvivere), poi i nomi
  if (!pulito.length) return
  if (stile) await t.setRangeTextStyleIdAsync(0, pulito.length, stile); else t.setRangeFontName(0, pulito.length, base)
  if (pezzi.length > 2) {
    const forte = { family: base.family, style: 'Semi Bold' }
    await figma.loadFontAsync(forte)
    let i = 0
    pezzi.forEach((p, k) => { if (k % 2 === 1 && p.length) t.setRangeFontName(i, i + p.length, forte); i += p.length })
  }
}
// «asse=valore» → rombo con il valore; un asse a valori sì/no (yes/no, true/false) è rombo + interruttore; «nome:on|off»
// è un booleano di VISIBILITÀ, e ha l'occhio aperto o chiuso (rilievo dell'utente, 28/09); «slot:», «text:», «mode:» (la mazzetta dei modi di variabile)
function chipNode(s) {
  let tipo = 'variant', nome = s, val = null
  if (/:on$/.test(s)) { tipo = 'boolean-on'; nome = s.slice(0, -3) }
  else if (/:off$/.test(s)) { tipo = 'boolean-off'; nome = s.slice(0, -4) }
  else if (/^slot:/.test(s)) { tipo = 'slot'; nome = s.slice(5) }
  else if (/^text:/.test(s)) { tipo = 'text'; nome = s.slice(5) }
  else if (/^mode:/.test(s)) { tipo = 'mode'; nome = 'Responsive'; val = s.slice(5) }   // collection · modo
  else if (s.includes('=')) {
    const [a, b] = s.split('='); nome = a
    if (b.toLowerCase() in BOOL) tipo = BOOL[b.toLowerCase()] ? 'variant-on' : 'variant-off'; else val = b
  }
  const i = variante(tipo).createInstance()
  i.setProperties({ [KN]: nome, [KV]: val || '', [KH]: !!val })
  return i
}
// il titolo di una configurazione è il nome VERO della variante (rilievo dell'utente, 28/09: «non tradotto o
// adattato»): i valori degli assi, e i booleani accesi per nome
function nomeVero(v) {
  const c = v.chip || []
  const assi = c.filter(x => x.includes('=') && !(x.split('=')[1].toLowerCase() in BOOL)).map(x => x.split('=')[1])
  const on = c.filter(x => /:on$/.test(x)).map(x => x.slice(0, -3)).concat(c.filter(x => x.includes('=') && BOOL[x.split('=')[1].toLowerCase()] === true).map(x => x.split('=')[0]))
  const off = c.filter(x => /:off$/.test(x)).map(x => 'no ' + x.slice(0, -4)).concat(c.filter(x => x.includes('=') && BOOL[x.split('=')[1].toLowerCase()] === false).map(x => 'no ' + x.split('=')[0]))
  const n = [...assi, ...on, ...off].join(' · ')
  return n || v.set   // senza pillole: il nome del set
}
// stesso asse o stessa collection: una pillola sola coi valori uniti (rilievo dell'utente, 28/09)
function riempiChip(frame, chips) {
  for (const c of [...frame.children]) c.remove()
  const g = {}, ord = []
  for (const s of chips) { const m = s.match(/^(mode):(.+)$/) || s.match(/^([^:=]+)=(.+)$/)
    if (m && !(m[2].toLowerCase() in BOOL)) { const k = m[1]; if (!g[k]) { g[k] = []; ord.push({ k }) } g[k].push(m[2]) } else ord.push({ s }) }
  for (const o of ord) frame.appendChild(chipNode(o.s || (o.k === 'mode' ? 'mode:' : o.k + '=') + g[o.k].join(' · ')))
}
// i set si cercano su tutte le page: chiave = nome del set (o del componente senza set)
const SETS = {}
for (const p of figma.root.children) {
  if (p.isPageDivider) continue
  await p.loadAsync()
  for (const n of p.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })) {
    if (n.type === 'COMPONENT' && n.parent.type === 'COMPONENT_SET') continue
    if (!SETS[n.name]) SETS[n.name] = n
  }
}
function istanza(nomeSet, valori, modo) {
  const s = SETS[nomeSet]
  if (!s) throw new Error('set inesistente: ' + nomeSet)
  valori = valori || {}
  const defs = s.componentPropertyDefinitions
  const chiave = n => Object.keys(defs).find(k => k.split('#')[0] === n)
  for (const n of Object.keys(valori)) {
    const k = chiave(n)
    if (!k) throw new Error(nomeSet + ': property inesistente ' + n)
    if (defs[k].type === 'VARIANT' && !defs[k].variantOptions.includes(String(valori[n]))) throw new Error(nomeSet + ': ' + n + '=' + valori[n] + ' non ammesso')
  }
  let comp = s
  if (s.type === 'COMPONENT_SET') {
    comp = s.children.find(v => Object.entries(v.variantProperties || {}).every(([a, b]) => !(a in valori) || String(valori[a]) === b)) || s.defaultVariant
  }
  const i = comp.createInstance()
  // «modo»: la banda di Responsive in cui l'esempio si mostra (il clamp dei breadcrumbs morde solo a md)
  if (modo) { const c = RESP; i.setExplicitVariableModeForCollection(c, c.modes.find(m => m.name === modo).modeId) }
  const altre = {}
  for (const n of Object.keys(valori)) { const k = chiave(n); if (defs[k].type !== 'VARIANT') altre[k] = valori[n] }
  if (Object.keys(altre).length) i.setProperties(altre)
  return i
}
const RESP = (await figma.variables.getLocalVariableCollectionsAsync()).find(c => c.name === 'Responsive')
// un esempio può essere una COMPOSIZIONE (commento dell'utente, 28/09: il «?» sulle card «da evitare» senza immagine):
// più pezzi in fila, testi e visibilità sovrascritti, misure forzate, un segnaposto per il contesto (l'elenco sotto la
// paginazione, il titolo della pagina accanto alle briciole). È la documentazione dell'errore: gli override sono voluti.
// Campi (SCHEMA.md): set/valori/modo, testi {layer|testo attuale: nuovo}, nascondi [], mostra [], tinte {layer: #hex},
// annidati {layer: {property: valore}},
// larghezza, altezza; oppure pezzi [] con direzione, gap, allinea, centra, acapo (con larghezza), finestra + scosta; oppure segnaposto «testo» (+ larghezza, altezza);
// oppure titolo «testo» (+ stile)
const STILI = {}; for (const x of await figma.getLocalTextStylesAsync()) STILI[x.name] = x
const hex = h => { const n = parseInt(h.replace('#', ''), 16); return { r: (n >> 16 & 255) / 255, g: (n >> 8 & 255) / 255, b: (n & 255) / 255 } }
async function carica(t) { for (const sg of t.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(sg.fontName) }
async function scritta(s, stile, colore) {
  const t = figma.createText(); const st = STILI[stile]
  if (!st) throw new Error('stile inesistente: ' + stile)
  await figma.loadFontAsync(st.fontName); await t.setTextStyleIdAsync(st.id)
  t.characters = s; t.fills = [{ type: 'SOLID', color: hex(colore || '#1A1C1E') }]; t.name = s.slice(0, 40)
  return t
}
// testi {layer | testo attuale: nuovo | [nuovi…]}: con un elenco i valori vanno, in ordine, alle occorrenze successive
// (due bottoni «Button» nella stessa istanza). Vale per gli esempi e per le configurazioni (28/09: i segnaposto delle
// guide si correggono nelle specifiche, o una rigenerazione li riporta)
async function metteTesti(i, testi, nomeSet) {
  if (!testi) return
  const salta = figma.skipInvisibleInstanceChildren; figma.skipInvisibleInstanceChildren = false
  try {
    for (const [k, v] of Object.entries(testi)) {
      const tutti = i.findAll(x => x.type === 'TEXT' && (x.name === k || x.characters === k))
      if (!tutti.length) throw new Error(nomeSet + ': testo inesistente ' + k)
      const valori = Array.isArray(v) ? v : [v]
      for (let j = 0; j < valori.length && j < tutti.length; j++) { await carica(tutti[j]); tutti[j].characters = valori[j] }
    }
  } finally { figma.skipInvisibleInstanceChildren = salta }
}
async function componi(e) {
  if (e.pezzi) {
    const f = figma.createAutoLayout(e.direzione === 'HORIZONTAL' ? 'HORIZONTAL' : 'VERTICAL')
    f.name = 'esempio'; f.fills = []; f.clipsContent = false
    f.itemSpacing = e.gap != null ? e.gap : 16
    f.counterAxisAlignItems = { inizio: 'MIN', centro: 'CENTER', fine: 'MAX' }[e.allinea || 'inizio']
    if (e.larghezza) { f.resize(e.larghezza, 10); f.layoutSizingHorizontal = 'FIXED'; f.layoutSizingVertical = 'HUG' }
    if (e.acapo) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = e.gap != null ? e.gap : 16 }
    if (e.centra) f.primaryAxisAlignItems = 'CENTER'
    for (const p of e.pezzi) { const k = await componi(p); f.appendChild(k); if (p.riempi) k.layoutSizingHorizontal = 'FILL' }
    // «finestra»: la fila si vede dentro una cornice più stretta che la ritaglia, spostata di «scosta» px o centrata
    // sul pezzo n («centro:n») — è la fila che scorre, ferma in un punto
    if (e.finestra) {
      const w = figma.createFrame(); w.name = 'finestra'; w.fills = []; w.clipsContent = true
      w.resize(e.finestra, f.height); w.appendChild(f)
      const m = String(e.scosta || 0).match(/^centro:(\d+)$/)
      f.x = m ? Math.round(e.finestra / 2 - (f.children[+m[1]].x + f.children[+m[1]].width / 2)) : +(e.scosta || 0); f.y = 0
      return w
    }
    return f
  }
  if (e.segnaposto != null) {
    const f = figma.createAutoLayout('VERTICAL'); f.name = 'segnaposto · ' + e.segnaposto
    f.fills = [{ type: 'SOLID', color: hex('#E6E6EA') }]; f.cornerRadius = 8; f.clipsContent = false
    f.primaryAxisAlignItems = 'CENTER'; f.counterAxisAlignItems = 'CENTER'
    f.resize(e.larghezza || 320, e.altezza || 72); f.layoutSizingHorizontal = 'FIXED'; f.layoutSizingVertical = 'FIXED'
    // righe diagonali vettoriali, come Figma per ciò che non è il componente (rilievo dell'utente, 28/09)
    const r = figma.createFrame(); f.appendChild(r); r.name = 'righe'; r.layoutPositioning = 'ABSOLUTE'; r.fills = []; r.clipsContent = true
    r.resize(f.width, f.height); r.x = 0; r.y = 0; r.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' }
    const S = 1600, segs = []; for (let d = -S; d < S; d += 8) segs.push('M ' + d + ' ' + S + ' L ' + (d + S) + ' 0')
    const v = figma.createVector(); r.appendChild(v); v.name = 'diagonali'; v.vectorPaths = [{ windingRule: 'NONE', data: segs.join(' ') }]
    v.strokeWeight = 1; v.strokes = [{ type: 'SOLID', color: hex('#CACAD0') }]; v.fills = []; v.x = -S; v.y = 0
    f.appendChild(await scritta(e.segnaposto, '.documentation/note', '#5D5E61'))
    return f
  }
  if (e.titolo != null) return await scritta(e.titolo, e.stile || 'heading/title-medium-h2', e.colore)
  const i = istanza(e.set, e.valori, e.modo)
  const salta = figma.skipInvisibleInstanceChildren; figma.skipInvisibleInstanceChildren = false
  try {
    const trova = (k, tipo) => { const n = i.findOne(x => (!tipo || x.type === tipo) && (x.name === k || (x.type === 'TEXT' && x.characters === k))); if (!n) throw new Error(e.set + ': layer inesistente ' + k); return n }
    await metteTesti(i, e.testi, e.set)
    for (const k of e.nascondi || []) trova(k).visible = false
    for (const k of e.mostra || []) trova(k).visible = true
    for (const [k, v] of Object.entries(e.annidati || {})) {
      const n = trova(k, 'INSTANCE'), cp = n.componentProperties, w = {}
      for (const [a, b] of Object.entries(v)) { const kk = Object.keys(cp).find(x => x.split('#')[0] === a); if (!kk) throw new Error(k + ': property inesistente ' + a); w[kk] = b }
      n.setProperties(w)
    }
    for (const [k, c] of Object.entries(e.tinte || {})) { const n = trova(k); const f = { type: 'SOLID', color: hex(c) }; if (n.type === 'VECTOR' || n.type === 'LINE') n.strokes = n.strokes.length ? [f] : n.strokes; if ('fills' in n && n.fills.length) n.fills = [f] }
  } finally { figma.skipInvisibleInstanceChildren = salta }
  if (e.larghezza || e.altezza) i.resize(e.larghezza || i.width, e.altezza || i.height)
  return i
}
const GAP_C = 32, PAD_S = 32
const CARD = [(1280 - 2 * GAP_C) / 3, (1280 - GAP_C) / 2, 1280]   // tre, due o una card per riga
const LAB_MIN = 320   // una card a tutta riga con l'esempio stretto mette il testo accanto, non sotto
async function ripete(inst) {
  const mc = await inst.getMainComponentAsync(); const set = mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : mc
  const defs = set.componentPropertyDefinitions
  for (const [k, v] of Object.entries(inst.componentProperties)) { if (v.type === 'VARIANT' || v.type === 'TEXT' || v.type === 'SLOT') continue; const d = defs[k]; if (!d || v.value !== d.defaultValue) return false }
  const firma = n => (n.children || []).filter(c => c.visible !== false).map(c => c.name + (c.type === 'INSTANCE' && c.mainComponent ? '@' + c.mainComponent.id : '')).join('|')
  const sI = inst.findAll(x => x.type === 'SLOT'), sM = mc.findAll(x => x.type === 'SLOT')
  return sI.length === sM.length && sI.every((x, i) => firma(x) === firma(sM[i]))
}
function affianca(r) {
  const st = r.children[0], lab = r.children[1], inst = st.children[0]
  if (r.width < 1280 || !inst || inst.width + 2 * PAD_S + GAP_C + LAB_MIN > 1280) return
  r.layoutMode = 'HORIZONTAL'; r.itemSpacing = GAP_C; r.counterAxisAlignItems = 'MIN'
  st.layoutSizingHorizontal = 'HUG'; st.layoutSizingVertical = 'HUG'
  r.layoutSizingHorizontal = 'FIXED'; r.resize(1280, r.height); r.layoutSizingVertical = 'HUG'
  lab.layoutSizingHorizontal = 'FILL'; lab.layoutSizingVertical = 'HUG'; lab.paddingTop = 16
  // i TEXT nati WIDTH_AND_HEIGHT allargherebbero la card invece di andare a capo
  for (const k of lab.children) { if (k.type === 'TEXT') k.textAutoResize = 'HEIGHT'; k.layoutSizingHorizontal = 'FILL' }
}
function metti(stage, inst, max) {   // più larga dello stage: si riduce in scala, non si stira (una FILL rifà il layout della variante)
  stage.appendChild(inst)
  if (inst.width > max) inst.rescale(max / inst.width)
}
async function capitolo(guida, num, titolo, intro) {
  const c = T.chapter.clone(); guida.appendChild(c)
  for (const k of [...c.children].slice(2)) k.remove()
  c.name = 'chapter · ' + titolo
  const h = c.children[1]
  await testo(h.children[0], num); await testo(h.children[1], titolo)
  if (intro) await testo(h.children[2], intro); else h.children[2].remove()
  return c
}
async function daFare(cd, df) {
  for (const cp of df.coppie) {
    const p = T.pair.clone(); cd.appendChild(p)
    p.counterAxisAlignItems = 'MIN'
    for (const [i, lato] of [[0, cp.fare], [1, cp.evitare]]) {
      // verdetto e testo in testa, esempio sotto: le due colonne partono alla stessa altezza anche
      // quando un lato non ha esempio. Il filetto colorato passa dallo stage alla card.
      const card = p.children[i]
      const st = card.children[0]
      card.strokes = st.strokes; card.strokeTopWeight = 4; card.strokeBottomWeight = 0; card.strokeLeftWeight = 0; card.strokeRightWeight = 0
      card.strokeAlign = 'INSIDE'; card.paddingTop = 16
      st.strokes = []
      for (const k of [...st.children]) k.remove()
      await testo(card.children[card.children.length - 2].children[1], lato.fonte)
      await testo(card.children[card.children.length - 1], lato.testo)
      if (lato.esempio) { card.appendChild(st); metti(st, await componi(lato.esempio), 544); st.layoutSizingVertical = 'HUG'; st.minHeight = 176 }
      else st.remove()
    }
  }
  if (df.buone_pratiche && df.buone_pratiche.length) {
    const bp = T.bp.clone(); cd.appendChild(bp)
    const it = bp.children[1]
    for (const k of [...bp.children].slice(2)) k.remove()
    for (const s of df.buone_pratiche) { const x = it.clone(); bp.appendChild(x); await testo(x.children[1], s) }
    it.remove()
  }
}
const INTRO_DF = '«Dal kit HTML»: il sito fa così. «Raccomandazione»: è una scelta di progetto.'
const out = []
for (const S of SPECS) {
  const page = figma.root.children.find(p => p.name === S.page)
  if (!page) throw new Error('page inesistente: ' + S.page)
  const nome = 'guide · ' + S.guida
  // «solo: da_fare» (guida_prep.py --dafare): si rifà il solo capitolo delle coppie nella guida che c'è, allo stesso
  // posto e con lo stesso numero — la chiamata porta un quinto delle specifiche
  if (S.solo === 'da_fare') {
    const guida = page.findOne(c => c.type === 'FRAME' && c.name === nome)
    if (!guida) throw new Error('guida inesistente: ' + nome)
    const vecchio = guida.children.find(k => k.name === 'chapter · Da fare, da evitare')
    if (!vecchio) throw new Error(nome + ': manca il capitolo Da fare, da evitare')
    const i = guida.children.indexOf(vecchio), n0 = vecchio.children[1].children[0].characters
    vecchio.remove()
    const cd = await capitolo(guida, n0, 'Da fare, da evitare', S.da_fare.intro || INTRO_DF)
    guida.insertChild(i, cd)
    await daFare(cd, S.da_fare)
    out.push({ page: S.page, guida: guida.id, h: Math.round(guida.height), solo: 'da_fare' })
    continue
  }
  // rigenerazione: la guida vecchia può stare sulla page o DENTRO la colonna della famiglia (impagina.js, dal 28/09
  // notte): la nuova prende il suo posto — stesso genitore, stesso indice
  let pos = null
  for (const v of page.findAll(c => c.type === 'FRAME' && c.name === nome)) {
    pos = { par: v.parent, x: v.x, y: v.y, i: v.parent.children.indexOf(v) }
    for (const b of v.findAll(n => /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) page.appendChild(b)
    v.remove()
  }
  const guida = g.clone(); page.appendChild(guida); guida.name = nome
  for (const k of [...guida.children]) k.remove()
  if (pos) { pos.par.insertChild(pos.i, guida); if (pos.par.type === 'PAGE') { guida.x = pos.x; guida.y = pos.y } else { guida.layoutSizingHorizontal = 'FIXED'; guida.layoutSizingVertical = 'HUG' } } else { guida.x = 0; guida.y = 0 }
  // intro
  const intro = T.intro.clone(); guida.appendChild(intro)
  // occhiello e titolo non ripetono la testata della page (rilievo dell'utente, 28/09: «perché ripetiamo "Button
  // groups"? vale ovunque»): la guida dice di QUALE famiglia parla, col suo nome vero
  await testo(intro.children[0], S.guida); await testo(intro.children[1], 'Guida d’uso'); await testo(intro.children[2], S.intro)
  const meta = intro.children[3]
  // le classi del kit HTML restano in Code Connect, non sulla tavola (rilievo dell'utente, 28/09)
  const mCl = meta.children.find(k => /^meta · Classi/.test(k.name)); if (mCl) mCl.remove()
  const mVar = meta.children.find(k => k.name === 'meta · Varianti'), mProp = meta.children.find(k => k.name === 'meta · Property')
  const V = [], P = []
  for (const sn of S.set) {
    const s = SETS[sn]; if (!s) throw new Error('set inesistente: ' + sn)
    for (const [k, d] of Object.entries(s.componentPropertyDefinitions)) {
      const n = k.split('#')[0]
      // l'asse con i suoi valori (commento dell'utente, 28/09: «rappresentarli, vale ovunque»); un asse sì/no è il rombo con l'interruttore
      if (d.type === 'VARIANT') { const o = d.variantOptions, bool = o.every(x => x.toLowerCase() in BOOL)
        const c = bool ? n + '=' + (o.find(x => BOOL[x.toLowerCase()]) || o[0]) : n + '=' + o.join(' · ')
        if (!V.some(x => x.split('=')[0] === n)) V.push(c) }
      else if (d.type === 'BOOLEAN') { const c = n + (d.defaultValue ? ':on' : ':off'); if (!P.includes(c)) P.push(c) }
      else if (d.type === 'SLOT') { if (!P.includes('slot:' + n)) P.push('slot:' + n) }
      else if (d.type === 'TEXT' && !P.includes('text:' + n)) P.push('text:' + n)
    }
  }
  riempiChip(mVar.children[1], V.slice(0, 12))
  riempiChip(mProp.children[1], P.slice(0, 16))
  if (!V.length) mVar.remove()
  if (!P.length) mProp.remove()
  let n = 0
  const num = () => String(++n).padStart(2, '0')
  // l'anatomia NON sta nella guida (28/09 notte, «fai ordine»): sta nella colonna della famiglia, accanto al suo
  // componente (`pair · <nome>`, impagina.js). Il campo `anatomia` della specifica resta come controllo: il
  // blocco deve esistere nella page.
  const blocchi = S.anatomia ? (S.anatomia.blocchi || (S.anatomia.blocco ? [S.anatomia.blocco] : [])) : []
  for (const nb of blocchi) if (!page.findOne(x => x.name === 'block — DOCUMENTATION · ' + nb)) throw new Error('blocco anatomia inesistente: ' + nb)
  // la sezione della famiglia: impagina.js mette la guida subito prima
  if (S.sezione) guida.setSharedPluginData('posteit', 'sezione', S.sezione)
  const cf = S.configurazioni
  const cc = await capitolo(guida, num(), 'Configurazioni', cf.intro)
  // a griglia dentro i 1280 della guida (rilievo dell'utente, 28/09: una riga intera per un bottone da
  // 80 px allunga la tavola e non si legge): la card si sceglie sulla misura dell'istanza, 3, 2 o 1 per riga
  const griglia = figma.createFrame(); cc.appendChild(griglia); griglia.name = 'configurazioni'
  griglia.fills = []; griglia.clipsContent = false
  griglia.layoutMode = 'HORIZONTAL'; griglia.layoutWrap = 'WRAP'; griglia.itemSpacing = GAP_C; griglia.counterAxisSpacing = 48
  griglia.layoutSizingHorizontal = 'FILL'; griglia.layoutSizingVertical = 'HUG'
  for (const v of cf.voci) {
    const r = T.cfg.clone(); griglia.appendChild(r); r.name = 'config · ' + nomeVero(v)
    const lab = r.children[0], st = r.children[1]
    await testo(lab.children[0], nomeVero(v)); riempiChip(lab.children[1], v.chip || []); await testo(lab.children[2], v.testo)
    for (const k of [...st.children]) k.remove()
    const inst = istanza(v.set, v.valori, v.modo)
    await metteTesti(inst, v.testi, v.set)
    const col = CARD.find(c => inst.width <= c - 2 * PAD_S) || CARD[CARD.length - 1]
    r.layoutMode = 'VERTICAL'; r.itemSpacing = 16; r.paddingTop = 0; r.paddingBottom = 0; r.strokes = []
    r.insertChild(0, st)
    r.layoutSizingHorizontal = 'FIXED'; r.resize(col, r.height); r.layoutSizingVertical = 'HUG'
    // il fondo dello stage è quello delle coppie; l'opacity del paint legato va riscritta, o torna a 1
    const f0 = T.pair.children[0].children[0].fills[0]
    st.fills = [Object.assign({}, f0)]; st.fills = [Object.assign({}, st.fills[0], { opacity: f0.opacity })]
    st.cornerRadius = 8; st.paddingTop = st.paddingBottom = st.paddingLeft = st.paddingRight = PAD_S
    st.primaryAxisAlignItems = 'CENTER'; st.counterAxisAlignItems = 'CENTER'
    st.layoutSizingHorizontal = 'FILL'; st.layoutSizingVertical = 'HUG'; st.minHeight = 144
    metti(st, inst, col - 2 * PAD_S)
    // «riempi»: l'esempio di un full width occupa lo stage, invece di restare congelato alla larghezza della variante (commento dell'utente, 28/09: «tagliato»)
    if (v.riempi) inst.layoutSizingHorizontal = 'FILL'
    lab.layoutSizingHorizontal = 'FILL'
    for (const k of lab.children) { try { k.layoutSizingHorizontal = 'FILL' } catch (e) {} }
    lab.children[1].layoutWrap = 'WRAP'; lab.children[1].counterAxisSpacing = 6
    affianca(r)
    // una configurazione che è SOLO una variante del set — booleani, scambi e slot al default, niente modo né FILL — si
    // vede già nel set a destra: card di solo testo, in coda al capitolo (commento dell'utente, 28/09 notte: «serve tutta
    // 'sta roba se poi le ripetiamo sotto?»). I testi d'esempio non contano: sono contenuto.
    if (!v.modo && !v.riempi && await ripete(inst)) {
      st.remove(); r.layoutMode = 'VERTICAL'; r.itemSpacing = 12
      r.layoutSizingHorizontal = 'FIXED'; r.resize(CARD[0], r.height); r.layoutSizingVertical = 'HUG'; lab.paddingTop = 0
      await testo(lab.children[2], v.testo + ' Si vede fra le varianti del set, a destra.')
      for (const k of lab.children) { if (k.type === 'TEXT') k.textAutoResize = 'HEIGHT'; try { k.layoutSizingHorizontal = 'FILL' } catch (e) {} }
      r.setSharedPluginData('posteit', 'ripete', '1')
    }
  }
  { const tt = griglia.children.filter(c => c.getSharedPluginData('posteit', 'ripete') === '1'); if (tt.length < griglia.children.length) for (const c of tt) griglia.appendChild(c) }
  // uso (e breakpoint)
  const uso = S.uso
  const cu = await capitolo(guida, num(), S.bande ? 'Uso e breakpoint' : 'Uso', uso.intro)
  if (S.bande) {
    const b = T.bande.clone(); cu.appendChild(b)
    const righe = b.children.slice(1)
    for (const [i, k] of ['xs', 'sm', 'md', 'lg'].entries()) {
      if (!S.bande[k]) righe[i].remove(); else await testo(righe[i].children[1], S.bande[k])
    }
    // «raffigura le casistiche» (commento dell'utente, 28/09): sotto le righe, un riquadro per banda con le istanze
    // vere al modo Responsive di quella banda. `raffigura`: [{ set, valori, modo?, riempi_xs? }]
    if (S.raffigura) {
      const casi = figma.createAutoLayout('HORIZONTAL'); b.appendChild(casi); casi.name = 'casi'; casi.fills = []; casi.clipsContent = false
      casi.itemSpacing = 24; casi.paddingTop = 16; casi.counterAxisAlignItems = 'MAX'
      const lab0 = b.findAll(n => n.type === 'TEXT').pop()
      for (const [k, testoB, w] of [['xs', 'fino a 767 px', 236], ['sm', 'da 768 px', 256], ['md', 'da 992 px', 330], ['lg', 'da 1200 px', 480]]) {
        const c = figma.createAutoLayout('VERTICAL'); casi.appendChild(c); c.name = 'caso · ' + k; c.fills = []; c.clipsContent = false; c.itemSpacing = 8
        const t = lab0.clone(); c.appendChild(t); await testo(t, k + ' · ' + testoB); t.textAutoResize = 'WIDTH_AND_HEIGHT'
        const st = figma.createAutoLayout('VERTICAL'); c.appendChild(st); st.name = 'stage'; st.clipsContent = false; st.itemSpacing = 12
        st.fills = T.pair.children[0].children[0].fills; st.cornerRadius = 8
        st.paddingTop = st.paddingBottom = st.paddingLeft = st.paddingRight = 16
        st.layoutSizingHorizontal = 'FIXED'; st.resize(w, 100); st.layoutSizingVertical = 'HUG'
        st.setExplicitVariableModeForCollection(RESP, RESP.modes.find(m => m.name === k).modeId)
        for (const r of S.raffigura) { const i = istanza(r.set, r.valori); st.appendChild(i); if (r.riempi_xs && k === 'xs') i.layoutSizingHorizontal = 'FILL' }
      }
      casi.layoutSizingHorizontal = 'HUG'
    }
  }
  const tab = T.usoTab.clone(); cu.appendChild(tab); tab.name = 'uso'; tab.visible = true
  await testo(tab.children[0], 'Dove si usa')
  const mod = tab.children[2]
  for (const k of [...tab.children].slice(2)) if (k !== mod) k.remove()
  for (const rr of uso.righe) {
    const w = mod.clone(); tab.appendChild(w); w.name = 'uso · ' + rr.voce
    for (const k of [...w.children].slice(1)) k.remove()
    const row = w.children[0]
    const voce = cf.voci.find(v => v.nome === rr.voce)
    await testo(row.children[0].children[0], voce ? nomeVero(voce) : rr.voce)
    riempiChip(row.children[0].children[1], voce ? voce.chip || [] : [])
    if (!row.children[0].children[1].children.length) row.children[0].children[1].visible = false
    await testo(row.children[1], rr.pagine); await testo(row.children[2], rr.perche)
    w.itemSpacing = 0; w.paddingTop = 0; w.paddingBottom = 0
  }
  mod.remove()
  // da fare, da evitare
  const cd = await capitolo(guida, num(), 'Da fare, da evitare', S.da_fare.intro || INTRO_DF)
  await daFare(cd, S.da_fare)
  out.push({ page: S.page, guida: guida.id, h: Math.round(guida.height), cap: n })
}
T.usoTab.remove()
return out
