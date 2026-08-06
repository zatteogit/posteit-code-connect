// La SUPERFICIE PUBBLICA della libreria: chi si vede nel pannello degli asset, e
// chi dovrebbe.
//
// PERCHÉ ESISTE. In Figma un componente il cui nome comincia con `.` o `_` **non
// compare** nel pannello degli asset: è un meccanismo, non una convenzione
// grafica. Questa libreria lo usa già — `.atom/`, `.building-blocks/`,
// `.pattern/`, `.icon/`, `.legacy/` sono nascosti; `Card/…`, `Table/Default`,
// `Accordion/Default` sono pubblici. L'intenzione è quindi già scritta nel file.
//
// Quello che non è mai stato verificato è se combaci con la realtà del kit. Ora
// si può: `annidamento.mjs` misura chi sta dentro chi nel DOM renderizzato, e
// incrociando le due cose escono i due errori possibili, che sono opposti e
// costano a persone diverse:
//
//   · NASCOSTO ma COMPOSIZIONE → chi usa Figma non lo trova, e quel pezzo di kit
//     o viene rifatto a mano o non viene fatto. È il costo che si paga in silenzio.
//   · PUBBLICO ma PEZZO → compare nel pannello e non serve da solo. È rumore, e
//     il rumore in un pannello di asset si paga a ogni ricerca.
//
// La regola NON si scrive sui nomi: il nome è ciò che si sta verificando. Se il
// criterio fosse «`.atom/*` è un pezzo», l'audit direbbe sempre che tutto va bene.
//
// USO
//   node tools/gate/annidamento.mjs      (produce la misura)
//   node tools/gate/superficie.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')

// Il meccanismo di Figma, non una preferenza: punto o trattino basso in TESTA.
const nascosto = nome => /^[._]/.test(nome)

// Le famiglie, dai dump: nome, se ha un'ancora, quante varianti.
const famiglie = new Map()
for (const f of readdirSync(DUMPS).filter(x => x.startsWith('figma-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const i = Object.fromEntries(d.campi.map((c, k) => [c, k]))
  for (const r of d.famiglie) {
    famiglie.set(r[i.nome], { page: d.page, ancora: !!r[i.sel], varianti: r[i.nVarianti], ghost: !!r[i.ghost] })
  }
}

// La misura dell'annidamento, letta dal rapporto di `annidamento.mjs`. Si legge il
// file invece di rifare la misura: rifarla qui vorrebbe dire due implementazioni
// della stessa domanda, che è il modo in cui due numeri cominciano a divergere.
const fa = join(DUMPS, 'annidamento.txt')
if (!existsSync(fa)) { console.error('Manca scratchpad/gate/annidamento.txt: esegui prima tools/gate/annidamento.mjs'); process.exit(2) }
const testo = readFileSync(fa, 'utf8')
const sezione = (titolo) => {
  const i = testo.indexOf(titolo)
  if (i < 0) return []
  const fine = testo.indexOf('\n\n', testo.indexOf('\n', i) + 1)
  return testo.slice(i, fine < 0 ? undefined : fine).split('\n').slice(1)
    .map(r => r.trim()).filter(Boolean).map(r => r.split(/\s{2,}/)[0].trim())
}
const composizioni = new Set(sezione('WRAPPER DA FARE'))
const pezzi = new Set(sezione('PEZZI, niente wrapper'))
if (!composizioni.size && !pezzi.size) { console.error('annidamento.txt non contiene le due sezioni attese'); process.exit(2) }

const righe = []
for (const nome of [...composizioni, ...pezzi]) {
  const f = famiglie.get(nome)
  righe.push({
    nome,
    nascosto: nascosto(nome),
    ruolo: composizioni.has(nome) ? 'composizione' : 'pezzo',
    page: f ? f.page : '?',
    varianti: f ? f.varianti : '?',
  })
}

const daEsporre = righe.filter(r => r.nascosto && r.ruolo === 'composizione')
const daNascondere = righe.filter(r => !r.nascosto && r.ruolo === 'pezzo')
const giusti = righe.filter(r => (r.nascosto && r.ruolo === 'pezzo') || (!r.nascosto && r.ruolo === 'composizione'))

console.log(`\nSUPERFICIE PUBBLICA — ${righe.length} famiglie con un ruolo misurato\n`)
console.log(`  In Figma un nome che comincia con \`.\` o \`_\` NON compare nel pannello degli asset.`)
console.log(`  Il ruolo (composizione / pezzo) e' misurato nel DOM, non dedotto dal nome.\n`)
console.log(`  coerenti                         ${giusti.length}`)
console.log(`  nascosti ma sono composizioni    ${daEsporre.length}   ← chi usa Figma non li trova`)
console.log(`  pubblici ma sono pezzi           ${daNascondere.length}   ← rumore nel pannello`)

if (daEsporre.length) {
  console.log(`\nNASCOSTI MA COMPOSIZIONI — ${daEsporre.length}\n`)
  console.log(`  Rendono nel kit senza nessun'altra famiglia sopra: sono cose che una pagina usa`)
  console.log(`  direttamente, e il punto in testa al nome le tiene fuori dal pannello.\n`)
  for (const r of daEsporre.sort((a, b) => a.nome.localeCompare(b.nome))) {
    console.log(`  ${r.nome.padEnd(46)} ${String(r.varianti).padStart(3)} varianti   ${r.page}`)
  }
}
if (daNascondere.length) {
  console.log(`\nPUBBLICI MA PEZZI — ${daNascondere.length}\n`)
  console.log(`  Nel kit stanno SEMPRE dentro un'altra famiglia: da soli non compongono niente.\n`)
  for (const r of daNascondere.sort((a, b) => a.nome.localeCompare(b.nome))) {
    console.log(`  ${r.nome.padEnd(46)} ${String(r.varianti).padStart(3)} varianti   ${r.page}`)
  }
}

console.log(`\n  ⚠ DUE LIMITI, e il secondo e' quello che conta.`)
console.log(`    1. Si vedono solo le famiglie ANCORATE che rendono in produzione: ${righe.length} su ${famiglie.size}.`)
console.log(`    2. «Composizione» qui vuol dire «non sta dentro nessun'altra famiglia ANCORATA».`)
console.log(`       Se il suo contenitore non ha un'ancora, una famiglia risulta composizione per`)
console.log(`       assenza di prove — quindi l'elenco «nascosti ma composizioni» e' un limite`)
console.log(`       SUPERIORE, e va riletto man mano che le ancore crescono.\n`)
