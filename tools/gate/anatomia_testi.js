// Testi reali negli esemplari delle anatomie (28/09, revisione-visiva-2.md R5: «Button label», «Voce elenco»,
// Lorem ipsum, titoli che ripetono il nome del componente). Scrive solo i TEXT visibili dentro lo `specimen`
// di ogni blocco `block — DOCUMENTATION · … anatomy`, mai la legenda. Mappa in scratchpad/anatomie/esemplari-testi.json,
// incollata al posto di __MAPPA__ da anatomia_testi_prep.py. Idempotente: una seconda corsa non trova più niente.
const M = __MAPPA__
const GEN = M._generici || []
const CORTA = 'Scopri il servizio'
const LUNGA = 'Il servizio è disponibile online, in app e in tutti gli uffici postali.'
const out = []
const pagine = figma.root.children.filter(p => !p.isPageDivider)
const blocchi = []
for (const p of pagine) { await p.loadAsync(); for (const b of p.findAll(n => n.type === 'FRAME' && /^block — DOCUMENTATION · .* anatomy$/.test(n.name))) blocchi.push(b) }
// scrivere i `characters` dentro un'istanza annidata rigenera gli id dei fratelli (CLAUDE.md, «Identità dei
// nodi»): si pianifica per POSIZIONE nella camminata e si scrive un testo per camminata, ri-camminando ogni volta
const testi = (sp) => {
  const vis = n => { for (let x = n; x && x !== sp; x = x.parent) if (x.visible === false) return false; return true }
  return sp.findAll(n => n.type === 'TEXT' && vis(n)).filter(n => { let x = n; while (x && x.parent !== sp) x = x.parent; return x && x.name !== '.doc-callout' })
}
for (const b of blocchi) {
  const spOf = () => b.findOne(n => n.name === 'specimen')
  if (!spOf()) continue
  const coppie = (M[b.id] || []).concat(GEN)
  const cont = {}, piano = []
  testi(spOf()).forEach((t, i) => {
    const s = t.characters
    let nuovo = null
    for (const [v, n] of coppie) {
      if (v.startsWith('~') ? s.includes(v.slice(1)) : s === v) {
        const val = Array.isArray(n) ? n[(cont[v] = (cont[v] ?? -1) + 1) % n.length] : n
        nuovo = v.startsWith('~') ? s.split(v.slice(1)).join(val) : val
        break
      }
    }
    if (nuovo === null && /lorem|ipsum|vivamus/i.test(s)) nuovo = s.length < 50 ? CORTA : LUNGA
    if (nuovo !== null && nuovo !== s) piano.push([i, nuovo])
  })
  for (const [i, nuovo] of piano) {
    const t = testi(spOf())[i]
    for (const f of t.getRangeAllFontNames(0, t.characters.length)) await figma.loadFontAsync(f)
    t.characters = nuovo
  }
  if (piano.length) out.push(b.name.slice(24, -8) + ' ' + piano.length)
}
return out
