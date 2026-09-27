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
for (const b of blocchi) {
  const sp = b.findOne(n => n.name === 'specimen'); if (!sp) continue
  const vis = n => { for (let x = n; x && x !== sp; x = x.parent) if (x.visible === false) return false; return true }
  const ts = sp.findAll(n => n.type === 'TEXT' && vis(n) && !(n.parent && n.parent.name === '.doc-callout') && !n.name.startsWith('number'))
    .filter(n => { let x = n; while (x && x.parent !== sp) x = x.parent; return x && x.name !== '.doc-callout' })
  const coppie = (M[b.id] || []).concat(GEN)
  const cont = {}
  let k = 0
  for (const t of ts) {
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
    if (nuovo === null || nuovo === s) continue
    const fonts = t.getRangeAllFontNames(0, s.length)
    for (const f of fonts) await figma.loadFontAsync(f)
    t.characters = nuovo; k++
  }
  if (k) out.push(b.name.slice(24, -8) + ' ' + k)
}
return out
