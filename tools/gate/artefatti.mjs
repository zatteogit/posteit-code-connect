// Conta gli artefatti che le sonde lasciano dentro il kit, e si RIFIUTA se ce ne sono.
//
// PERCHE' ESISTE. `tools/ssi_inline.py` assembla una pagina del kit risolvendo le
// direttive SSI e la scrive dove gli si dice: quel file E' il suo prodotto, quindi
// non puo' cancellarlo da se'. A doverlo togliere e' chi lo ha chiesto — e la
// regola «ogni sonda ripulisce in un finally» e' esattamente il genere di regola
// che nessuno puo' verificare, quindi decade. Ed e' decaduta due volte: il 04/09
// un censimento sulle etichette dei bottoni ne contava 132 dove ce n'erano 31 —
// gli altri 101 erano copie assemblate che DUPLICANO le stesse pagine, quindi
// moltiplicano ogni conteggio sul markup — e il 07/09 ne erano tornati 4, di
// sessioni diverse.
//
// Il costo non e' il disco: e' che un artefatto sopravvissuto a una corsa fallita
// non si vede, e il censimento successivo lo conta come contenuto del kit. Un
// numero gonfiato di un fattore quattro ha l'aria di una coda lunga da colmare.
//
// USO
//   node tools/gate/artefatti.mjs            # esce 1 se ne trova
//   node tools/gate/artefatti.mjs --pulisci  # li rimuove e riporta che cosa ha tolto
//
// Gli artefatti non sono tracciati da git, quindi la pulizia non tocca il repo:
// per questo il conto va fatto sul FILESYSTEM e non con `git status`, che non li
// vede. Convenzione: ogni file assemblato da una sonda comincia per `__`.

import { readdirSync, statSync, unlinkSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const KIT = join(ROOT, 'kit_posteit_current')
const PULISCI = process.argv.includes('--pulisci')

const trovati = []
;(function cammina(dir) {
  let voci
  try { voci = readdirSync(dir) } catch { return }
  for (const v of voci) {
    const p = join(dir, v)
    let st
    try { st = statSync(p) } catch { continue }
    if (st.isDirectory()) { cammina(p); continue }
    if (v.startsWith('__')) trovati.push({ p: p.slice(ROOT.length + 1), kb: Math.round(st.size / 1024) })
  }
})(KIT)

// il perimetro accanto al risultato: senza, uno zero non si distingue da una
// camminata che non e' partita.
console.log(`perimetro: ${KIT.slice(ROOT.length + 1)}`)
console.log(`artefatti trovati: ${trovati.length}`)
for (const t of trovati) console.log(`  ${t.p}  (${t.kb} kB)`)

if (trovati.length && PULISCI) {
  let tolti = 0
  for (const t of trovati) { try { unlinkSync(join(ROOT, t.p)); tolti++ } catch {} }
  console.log(`rimossi: ${tolti}`)
  process.exit(0)
}

process.exit(trovati.length ? 1 : 0)
