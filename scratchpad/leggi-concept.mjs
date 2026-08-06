// Lettura del dump: una tabella per nodo, le 11 pagine in riga e le 5 larghezze
// in colonna. Serve a vedere *quali campi si muovono col breakpoint e quali col
// concept*, che sono le due domande da separare prima di scegliere gli assi.
import { readFileSync } from 'node:fs'
const R = JSON.parse(readFileSync(new URL('./concept.json', import.meta.url)))
const L = [375, 767, 768, 992, 1200]
const P = Object.keys(R)
const nodi = process.argv[2] ? process.argv.slice(2) : ['picture-wrap', 'picture', 'img']
const campi = process.argv[2] === 'tutto'
  ? null
  : ['w', 'h', 'pad', 'pos', 'top', 'bottom', 'left', 'right', 'trasf', 'display', 'sfondo', 'render', 'naturale', 'oggetto', '::before', '::after', 'x', 'y']

for (const nome of (nodi[0] === 'tutto' ? R[P[0]][375].nodi.map(n => n.etichetta) : nodi)) {
  console.log(`\n${'═'.repeat(100)}\n${nome}\n`)
  for (const p of P) {
    const per = L.map(l => (R[p][l].nodi || []).find(n => n.etichetta === nome) || {})
    const chiavi = [...new Set(per.flatMap(o => Object.keys(o)))].filter(k => !['etichetta', 'cls'].includes(k))
    const mostra = campi ? chiavi.filter(k => campi.includes(k)) : chiavi
    const righe = []
    for (const k of mostra) {
      const v = per.map(o => o[k] === undefined || o[k] === null ? '—' : String(o[k]))
      if (v.every(x => x === '—')) continue
      righe.push([v.every(x => x === v[0]) ? ' ' : '▲', k, v])
    }
    console.log(`  ${p}   ${(per[0].cls || '').slice(0, 60)}`)
    for (const [m, k, v] of righe) console.log(`    ${m} ${k.padEnd(10)} ` + v.map(x => x.padEnd(26)).join(''))
    console.log('')
  }
}
console.log('\nordine DOM colonne:')
for (const p of P) console.log('  ' + p.padEnd(16) + L.map(l => String(R[p][l].ordineDom)).join('  '))
