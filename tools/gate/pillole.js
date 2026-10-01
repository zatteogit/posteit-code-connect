// Le pillole delle property nelle didascalie (28/09, rilievo dell'utente: «ricordati di mettere le pillole, es.
// [toggle cta-on-heading], nelle didascalie»). Una riga `props` di istanze `.doc-prop` sotto il testo:
// - nelle ANATOMIE, per ogni parte: le parole in Semi Bold del testo che sono il nome di una property del set
//   dell'esemplare (confronto senza maiuscole, trattini, spazi), o `asse=valore` di una variante;
// - nei COMPORTAMENTI, per ogni caso: la configurazione dello stesso caso, letta dalla specifica (`__CASI__`,
//   { '<id blocco anatomy>': [[{prop: valore}…] per caso] }), col valore vero sull'interruttore.
// Il tipo della pillola viene dalla definizione: BOOLEAN (visibilità) → occhio, VARIANT a valori sì/no → rombo +
// interruttore, VARIANT → rombo, TEXT → T, SLOT →
// tratteggio, INSTANCE_SWAP → rombo con freccia (il simbolo di Figma). Una property di un'istanza ANNIDATA ESPOSTA
// (`exposedInstances` dell'esemplare, se il set non ne ha una omonima) → simbolo «Nested instances», col nome
// dell'istanza come nome e la property come valore (01/10). Una seconda corsa toglie le righe e le rifà.
// `__SOLO__`: null, o gli id dei blocchi anatomy da rifare.
const CASI = __CASI__
const SOLO = __SOLO__
const set = await figma.getNodeByIdAsync('24093:327')
const V = Object.fromEntries(set.children.map(c => [c.name.replace('type=', ''), c]))
const K = Object.keys(set.componentPropertyDefinitions), KN = K.find(k => k.startsWith('name')), KV = K.find(k => k.startsWith('value')), KH = K.find(k => k.startsWith('has-value'))
const norm = s => s.toLowerCase().replace(/[\s_\-]/g, '')
const BOOLV = { yes: true, true: true, on: true, no: false, false: false, off: false }
const TIPO = { BOOLEAN: 'boolean-on', VARIANT: 'variant', TEXT: 'text', SLOT: 'slot', INSTANCE_SWAP: 'swap' }
function pillola(tipo, nome, valore) {
  const p = (V[tipo] || V.text).createInstance(); p.name = 'prop · ' + nome
  p.setProperties({ [KN]: nome, [KV]: valore == null ? '' : String(valore), [KH]: valore != null && valore !== '' })
  return p
}
// stesso asse o stessa collection nella stessa riga: una pillola sola coi valori uniti (rilievo dell'utente, 28/09:
// «quando possibile, raggruppiamo properties e modes») — `type azione · login`, `Responsive xs · sm · lg`
function raggruppa(pills) {
  const g = {}, fuori = []
  for (const p of pills) { const t = p.mainComponent.name, v = p.componentProperties[KV].value, n = p.componentProperties[KN].value
    if (!v || !/type=(variant|mode|text|nested)$/.test(t)) { fuori.push(p); continue }
    const k = t + '|' + n; if (!g[k]) { g[k] = { p, vs: [] }; fuori.push(p) } else p.remove(); if (!g[k].vs.includes(v)) g[k].vs.push(v) }
  for (const x of Object.values(g)) if (x.vs.length > 1) x.p.setProperties({ [KV]: x.vs.join(' · '), [KH]: true })
  return fuori
}
function riga(dopo, pills) {
  pills = raggruppa(pills)
  const r = figma.createAutoLayout('HORIZONTAL'); r.name = 'props'; r.fills = []; r.clipsContent = false
  r.layoutWrap = 'WRAP'; r.itemSpacing = 4; r.counterAxisSpacing = 4
  dopo.parent.insertChild(dopo.parent.children.indexOf(dopo) + 1, r); r.layoutSizingHorizontal = 'FILL'
  for (const p of pills) r.appendChild(p)
  return r
}
const out = { parti: 0, pillole: 0, casi: 0, senza: [] }
const blocchi = []
for (const p of figma.root.children) { if (p.isPageDivider || ['Cover', 'Indice', 'Foundations', 'Pages'].includes(p.name)) continue; await p.loadAsync(); blocchi.push(...p.findAll(n => n.type === 'FRAME' && /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) }
for (const b of blocchi) {
  if (SOLO && !SOLO.includes(b.id)) continue
  const sp = b.findOne(n => n.name === 'specimen'); const inst = sp && sp.children.find(k => k.type === 'INSTANCE' && !k.name.startsWith('.doc'))
  if (!inst) { out.senza.push(b.name); continue }
  const m = await inst.getMainComponentAsync(); const owner = m.parent && m.parent.type === 'COMPONENT_SET' ? m.parent : m
  let defs; try { defs = owner.componentPropertyDefinitions } catch (e) { out.senza.push(b.name + ' (defs)'); continue }
  const per = {}; for (const [k, d] of Object.entries(defs)) per[norm(k.split('#')[0])] = { nome: k.split('#')[0], d }
  for (const ex of (inst.exposedInstances || [])) for (const k of Object.keys(ex.componentProperties)) {
    const n = norm(k.split('#')[0]); if (!per[n]) per[n] = { nome: k.split('#')[0], d: { type: 'NESTED' }, istanza: ex.name } }
  const parts = b.findOne(n => n.name === 'parts')
  for (const part of (parts ? parts.children : [])) {
    for (const k of part.children.filter(k => k.name === 'props')) k.remove()
    const body = part.children.find((k, i) => i > 0 && k.type === 'TEXT'); if (!body) continue
    const visti = new Set(), pills = []
    for (const seg of body.getStyledTextSegments(['fontName'])) {
      if (!/Semi Bold|Bold/.test(seg.fontName.style)) continue
      for (const tok of seg.characters.split(/[,;]\s*|\s+e\s+|\s+o\s+/)) {
        const t = tok.trim().replace(/[.:·]+$/, ''); if (!t) continue
        const [a, val] = t.split('=')
        const hit = per[norm(a)]; if (!hit) continue
        const chiave = hit.nome + '=' + (val || ''); if (visti.has(chiave)) continue; visti.add(chiave)
        if (hit.d.type === 'VARIANT' && val && val.toLowerCase() in BOOLV) pills.push(pillola(BOOLV[val.toLowerCase()] ? 'variant-on' : 'variant-off', hit.nome, null))
        else if (hit.istanza) pills.push(pillola('nested', hit.istanza, val ? hit.nome + '=' + val : hit.nome))
        else pills.push(pillola(TIPO[hit.d.type], hit.nome, hit.d.type === 'VARIANT' ? (val || null) : null))
      }
    }
    // le bande nominate nel testo diventano pillole di modo (rilievo dell'utente, 28/09: «inserire i tagghettini quando
    // parliamo di breakpoint»), in ordine di banda e una volta sola
    const bande = new Set((body.characters.match(/\b(xs|sm|md|lg)\b/g) || []))
    for (const b of ['xs', 'sm', 'md', 'lg']) if (bande.has(b)) pills.push(pillola('mode', 'Responsive', b))   // collection · modo (rilievo dell'utente, 28/09)
    // la riga sta SOTTO IL TITOLO della parte, prima del testo: dice che cosa la governa, e il testo lo spiega
    // (rilievo dell'utente, 28/09: «ripetizione dei tagghettini sotto… troviamo un modo ordinato»)
    if (pills.length) { const r = riga(body, pills); part.insertChild(1, r); out.parti++; out.pillole += pills.length }
  }
  // il comportamento della stessa famiglia
  const casi = CASI[b.id]; if (!casi) continue
  // dal 28/09 i casi stanno DENTRO l'anatomia, nella sezione `behaviour`
  const beh = b.findOne(n => n.name === 'behaviour'); if (!beh) continue
  const cs = beh.findOne(n => n.name === 'cases').children
  cs.forEach((c, i) => {
    for (const k of c.children.filter(k => k.name === 'props')) k.remove()
    const val = casi[i]; if (!val || !Object.keys(val).length) return
    const pills = []
    for (const [p, v] of Object.entries(val)) { const hit = per[norm(p)]; if (!hit) continue
      if (hit.istanza) { pills.push(pillola('nested', hit.istanza, hit.nome + '=' + v)); continue }
      const vb = hit.d.type === 'VARIANT' && String(v).toLowerCase() in BOOLV
      const tipo = hit.d.type === 'BOOLEAN' ? (v === true || v === 'true' ? 'boolean-on' : 'boolean-off') : vb ? (BOOLV[String(v).toLowerCase()] ? 'variant-on' : 'variant-off') : TIPO[hit.d.type]
      pills.push(pillola(tipo, hit.nome, vb ? null : hit.d.type === 'VARIANT' ? v : hit.d.type === 'TEXT' ? v : null)) }
    const stage = c.findOne(n => n.name === 'stage'); if (pills.length) { riga(stage, pills); out.casi++ }
  })
}
return out
