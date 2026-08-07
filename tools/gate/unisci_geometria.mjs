// Fonde le parti di un dump di geometria in un unico file, e SI RIFIUTA se il
// risultato sarebbe incompleto.
//
// PERCHÉ ESISTE. Il tetto di 20 kb per risposta di `use_figma` fa troncare
// stabilmente le due page grosse (Containment, Section). Il 06/08 sono state
// ritentate quattro volte in tutto e troncate quattro volte: il dump è rimasto
// quello della sessione precedente, e nessuno se n'è accorto perché un dump
// vecchio è JSON valido, si apre, si legge e risponde a tutte le domande — con
// i numeri di ieri. `scatti.mjs` ne ha letto i conteggi di varianti e ha
// riportato sette famiglie come «non collassate» mentre in Figma erano
// collassate da giorni.
//
// Da lì le due regole che questo file mette in codice:
//
//   1. IL TAGLIO È UN PARAMETRO, NON UN GESTO. Spezzare la chiamata è legittimo;
//      ricucire due risposte a mano no. La differenza è che un taglio dichiarato
//      (`parte`/`parti`/`attesi` dentro il risultato) si può ricontrollare, e un
//      copia-incolla no.
//   2. UN FONDITORE CHE ACCETTA UN INSIEME INCOMPLETO È PEGGIO DI NIENTE,
//      perché produce esattamente l'artefatto che ha causato il problema: un
//      file plausibile con dentro meno di quello che dichiara. Qui manca una
//      parte → errore, e il vecchio dump resta dov'è.
//
// USO
//   node tools/gate/unisci_geometria.mjs
//     legge scratchpad/gate/geometria-<page>.parte<k>di<n>.json
//     scrive scratchpad/gate/geometria-<page>.json
import { readFileSync, readdirSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')

const RE = /^geometria-(.+)\.parte(\d+)di(\d+)\.json$/
const perPage = new Map()
for (const f of readdirSync(DUMPS)) {
  const m = RE.exec(f)
  if (!m) continue
  const [, page, quale, quante] = m
  if (!perPage.has(page)) perPage.set(page, [])
  perPage.get(page).push({ f, quale: Number(quale), quante: Number(quante) })
}

if (!perPage.size) { console.log('nessuna parte da fondere'); process.exit(0) }

let errori = 0
for (const [page, parti] of perPage) {
  const quante = parti[0].quante
  // Il numero di parti dichiarato deve essere lo stesso in tutte: se due parti
  // vengono da due tagli diversi, l'unione non è un dump di niente.
  if (parti.some(p => p.quante !== quante)) {
    console.error(`✗ ${page}: parti da tagli diversi (${[...new Set(parti.map(p => p.quante))].join(', ')}) — non si fondono`)
    errori++; continue
  }
  const trovate = new Set(parti.map(p => p.quale))
  const mancanti = []
  for (let k = 1; k <= quante; k++) if (!trovate.has(k)) mancanti.push(k)
  if (mancanti.length) {
    console.error(`✗ ${page}: mancano le parti ${mancanti.join(', ')} di ${quante} — NON fondo, il vecchio dump resta`)
    errori++; continue
  }

  const letti = parti.sort((a, b) => a.quale - b.quale).map(p => JSON.parse(readFileSync(join(DUMPS, p.f), 'utf8')))

  // Le parti devono descrivere la stessa page e lo stesso schema. Un `campi`
  // diverso fra due parti vuol dire che sono state prodotte con due versioni
  // dello strumento, e concatenarle produrrebbe record che si leggono male
  // senza che niente segnali l'errore.
  const base = letti[0]
  for (const d of letti.slice(1)) {
    if (d.pageId !== base.pageId) { console.error(`✗ ${page}: parti di page diverse (${base.pageId} vs ${d.pageId})`); errori++; continue }
    if (JSON.stringify(d.campi) !== JSON.stringify(base.campi)) { console.error(`✗ ${page}: schema \`campi\` diverso fra le parti`); errori++; continue }
  }

  const famiglie = letti.flatMap(d => d.famiglie)
  // La guardia che conta davvero: il totale fuso deve fare il numero che le
  // parti stesse dichiarano di attendersi. È il ricalcolo indipendente di ciò
  // che ho già contato — e serve proprio perché il modo in cui questo dato si
  // rompe è restituire MENO record senza dirlo.
  if (base.attesi !== undefined && famiglie.length !== base.attesi) {
    console.error(`✗ ${page}: fuse ${famiglie.length} famiglie ma le parti ne dichiarano ${base.attesi} — troncamento non rilevato`)
    errori++; continue
  }
  const nomi = famiglie.map(r => r[0])
  const doppi = nomi.filter((n, i) => nomi.indexOf(n) !== i)
  if (doppi.length) { console.error(`✗ ${page}: famiglie duplicate fra le parti: ${[...new Set(doppi)].join(', ')}`); errori++; continue }

  const fuso = { ...base, famiglie }
  delete fuso.parte; delete fuso.parti
  const dest = join(DUMPS, `geometria-${page}.json`)
  writeFileSync(dest, JSON.stringify(fuso))
  for (const p of parti) unlinkSync(join(DUMPS, p.f))
  console.log(`✓ ${page}: ${quante} parti → ${famiglie.length} famiglie in geometria-${page}.json`)
}

process.exit(errori ? 1 : 0)
