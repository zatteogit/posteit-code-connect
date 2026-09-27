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
const at = (...p) => p.reduce((n, k) => n.children[k], g)
const T = {
  intro: at(0), chapter: at(2), cfg: at(2, 2),
  bande: at(3, 2), usoTab: at(3, 3), pair: at(5, 2), bp: at(5, g.children[5].children.length - 1),
}
const DOCPROP = (await figma.getNodeByIdAsync('23872:150114'))
const variante = t => DOCPROP.children.find(c => c.name === 'type=' + t)
async function testo(t, s) { await figma.loadFontAsync(t.fontName); t.characters = s; t.name = s.slice(0, 40) }
function chipNode(s) {
  let tipo = 'variant', nome = s
  if (/:on$/.test(s)) { tipo = 'boolean-on'; nome = s.slice(0, -3) }
  else if (/:off$/.test(s)) { tipo = 'boolean-off'; nome = s.slice(0, -4) }
  else if (/^slot:/.test(s)) { tipo = 'slot'; nome = s.slice(5) }
  else if (/^text:/.test(s)) { tipo = 'text'; nome = s.slice(5) }
  const i = variante(tipo).createInstance()
  const k = Object.keys(i.componentProperties).find(k => k.startsWith('prop#'))
  i.setProperties({ [k]: nome })
  return i
}
function riempiChip(frame, chips) { for (const c of [...frame.children]) c.remove(); for (const s of chips) frame.appendChild(chipNode(s)) }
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
function istanza(nomeSet, valori) {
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
  const altre = {}
  for (const n of Object.keys(valori)) { const k = chiave(n); if (defs[k].type !== 'VARIANT') altre[k] = valori[n] }
  if (Object.keys(altre).length) i.setProperties(altre)
  return i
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
const out = []
for (const S of SPECS) {
  const page = figma.root.children.find(p => p.name === S.page)
  if (!page) throw new Error('page inesistente: ' + S.page)
  const nome = 'guide · ' + S.guida
  // rigenerazione: il blocco anatomia assorbito torna sulla page prima di buttare la guida vecchia
  for (const v of page.children.filter(c => c.name === nome)) {
    for (const b of v.findAll(n => /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) page.appendChild(b)
    v.remove()
  }
  const guida = g.clone(); page.appendChild(guida); guida.name = nome
  for (const k of [...guida.children]) k.remove()
  guida.x = 0; guida.y = 0
  // intro
  const intro = T.intro.clone(); guida.appendChild(intro)
  await testo(intro.children[0], S.occhiello); await testo(intro.children[1], S.titolo); await testo(intro.children[2], S.intro)
  const meta = intro.children[3]
  await testo(meta.children[0].children[1], S.classi || '—')
  const V = [], P = []
  for (const sn of S.set) {
    const s = SETS[sn]; if (!s) throw new Error('set inesistente: ' + sn)
    for (const [k, d] of Object.entries(s.componentPropertyDefinitions)) {
      const n = k.split('#')[0]
      if (d.type === 'VARIANT') { if (!V.includes(n)) V.push(n) }
      else if (d.type === 'BOOLEAN') { const c = n + (d.defaultValue ? ':on' : ':off'); if (!P.includes(c)) P.push(c) }
      else if (d.type === 'SLOT') { if (!P.includes('slot:' + n)) P.push('slot:' + n) }
      else if (d.type === 'TEXT' && !P.includes('text:' + n)) P.push('text:' + n)
    }
  }
  riempiChip(meta.children[1].children[1], V.slice(0, 12))
  riempiChip(meta.children[2].children[1], P.slice(0, 16))
  if (!V.length) meta.children[1].remove()
  if (!P.length) meta.children[meta.children.length - 1].remove()
  let n = 0
  const num = () => String(++n).padStart(2, '0')
  // 01 anatomia
  const blocchi = S.anatomia ? (S.anatomia.blocchi || (S.anatomia.blocco ? [S.anatomia.blocco] : [])) : []
  if (blocchi.length) {
    const c = await capitolo(guida, num(), 'Anatomia', S.anatomia.intro)
    for (const nb of blocchi) {
      const b = page.findOne(x => x.name === 'block — DOCUMENTATION · ' + nb)
      if (!b) throw new Error('blocco anatomia inesistente: ' + nb)
      c.appendChild(b); try { b.layoutSizingHorizontal = 'HUG' } catch (e) {}
    }
  }
  // la sezione della famiglia: impagina.js mette la guida subito prima
  if (S.sezione) guida.setSharedPluginData('posteit', 'sezione', S.sezione)
  const cf = S.configurazioni
  const cc = await capitolo(guida, num(), 'Configurazioni', cf.intro)
  for (const v of cf.voci) {
    const r = T.cfg.clone(); cc.appendChild(r); r.name = 'config · ' + v.nome
    const lab = r.children[0]
    await testo(lab.children[0], v.nome); riempiChip(lab.children[1], v.chip || []); await testo(lab.children[2], v.testo)
    const st = r.children[1]; for (const k of [...st.children]) k.remove()
    metti(st, istanza(v.set, v.valori), 992)
  }
  // uso (e breakpoint)
  const uso = S.uso
  const cu = await capitolo(guida, num(), S.bande ? 'Uso e breakpoint' : 'Uso', uso.intro)
  if (S.bande) {
    const b = T.bande.clone(); cu.appendChild(b)
    const righe = b.children.slice(1)
    for (const [i, k] of ['xs', 'sm', 'md', 'lg'].entries()) {
      if (!S.bande[k]) righe[i].remove(); else await testo(righe[i].children[1], S.bande[k])
    }
  }
  const tab = T.usoTab.clone(); cu.appendChild(tab); tab.name = 'uso'
  await testo(tab.children[0], 'Dove si usa')
  const mod = tab.children[2]
  for (const k of [...tab.children].slice(2)) if (k !== mod) k.remove()
  for (const rr of uso.righe) {
    const w = mod.clone(); tab.appendChild(w); w.name = 'uso · ' + rr.voce
    for (const k of [...w.children].slice(1)) k.remove()
    const row = w.children[0]
    const voce = cf.voci.find(v => v.nome === rr.voce)
    await testo(row.children[0].children[0], rr.voce)
    riempiChip(row.children[0].children[1], voce ? voce.chip || [] : [])
    if (!row.children[0].children[1].children.length) row.children[0].children[1].visible = false
    await testo(row.children[1], rr.pagine); await testo(row.children[2], rr.perche)
    w.itemSpacing = 0; w.paddingTop = 0; w.paddingBottom = 0
  }
  mod.remove()
  // da fare, da evitare
  const df = S.da_fare
  const cd = await capitolo(guida, num(), 'Da fare, da evitare', df.intro || 'Gli esempi dicono che cosa succede se si sbaglia, non solo che cosa non fare. «Dal kit» vuol dire che il sito fa così; «Raccomandazione» è una scelta di progetto.')
  for (const cp of df.coppie) {
    const p = T.pair.clone(); cd.appendChild(p)
    for (const [i, lato] of [[0, cp.fare], [1, cp.evitare]]) {
      const card = p.children[i]
      const st = card.children[0]; for (const k of [...st.children]) k.remove()
      if (lato.esempio) { metti(st, istanza(lato.esempio.set, lato.esempio.valori), 544); st.layoutSizingVertical = 'HUG'; st.minHeight = 176 }
      else st.remove()
      await testo(card.children[card.children.length - 2].children[1], lato.fonte)
      await testo(card.children[card.children.length - 1], lato.testo)
    }
  }
  if (df.buone_pratiche && df.buone_pratiche.length) {
    const bp = T.bp.clone(); cd.appendChild(bp)
    const it = bp.children[1]
    for (const k of [...bp.children].slice(2)) k.remove()
    for (const s of df.buone_pratiche) { const x = it.clone(); bp.appendChild(x); await testo(x.children[1], s) }
    it.remove()
  }
  out.push({ page: S.page, guida: guida.id, h: Math.round(guida.height), cap: n })
}
return out
