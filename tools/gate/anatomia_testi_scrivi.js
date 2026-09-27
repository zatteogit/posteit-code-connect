// Scrive i copy delle anatomie (28/09 notte) sui TEXT per id: T = [[id, testo], …].
// Gli apici inversi diventano Semibold (stessa regola di `testo()` in guida.js); lo stile di testo si riapplica
// a tutto il nodo prima, così un Semibold di prima non sopravvive. Idempotente. Dopo: anatomia_rifila_prep.py
// (le altezze della legenda cambiano) e impagina.js.
const T = __T__
async function testo(t, s) {
  const base = t.fontName === figma.mixed ? t.getRangeFontName(0, 1) : t.fontName
  const stile = t.textStyleId === figma.mixed ? t.getRangeTextStyleId(0, 1) : t.textStyleId
  await figma.loadFontAsync(base)
  const pezzi = String(s).replace(/ px\b/g, '\u00a0px').split('`'), pulito = pezzi.join('')   // «16 px» non va a capo
  if (!pulito.length) return
  t.characters = pulito; t.name = pulito.slice(0, 40)
  if (stile) await t.setRangeTextStyleIdAsync(0, pulito.length, stile); else t.setRangeFontName(0, pulito.length, base)
  if (pezzi.length > 2) {
    const forte = { family: base.family, style: 'Semi Bold' }
    await figma.loadFontAsync(forte)
    let i = 0
    pezzi.forEach((p, k) => { if (k % 2 === 1 && p.length) t.setRangeFontName(i, i + p.length, forte); i += p.length })
  }
}
const ko = []
let n = 0
for (const [id, s] of T) {
  const t = await figma.getNodeByIdAsync(id)
  if (!t || t.type !== 'TEXT') { ko.push(id); continue }
  await testo(t, s); n++
}
return { scritti: n, ko }
