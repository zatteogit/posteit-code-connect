#!/usr/bin/env node
// QUARTO CARRIER DEL NOME DI UN SET: il `// component=` dei template Code Connect.
//
// PERCHE' ESISTE (RESIDUI §83, 12/09). Il nome di un set vive in quattro posti, e tre stanno
// FUORI dal set: il nome del blocco di documentazione, il testo della pill del cartiglio, e questo
// commento. Tutt'e tre indirizzano per **id**, quindi una rinomina non rompe niente — il cartiglio
// disegna, il template compila, `check_template_variants` e `check_template_enums` restano verdi.
// Il nome resta indietro in silenzio.
//
// I primi due li verifica `tools/gate/tier.js` dentro Figma. Questo verifica il terzo, che sta nel
// repo e che il 12/09 nessuno confrontava: il join nome-per-nome ha trovato **17** voci che non
// combaciavano, con **ogni node-id vivo**. Undici erano rinomine (`Ripple` per `.ripple`,
// `.input-OTP` per `.input-otp`, sei atom a cui il punto e' stato aggiunto dopo la scrittura del
// template) e DUE erano un altro componente: `.message-state` puntava a
// `.box-message-default-small-icon` e `button-default_on-intro` a `button-default_on-color`.
//
// ⚠ Il join, non una verifica. Nessun controllo di forma trova questa classe: i nomi sono tutti
// nomi validi, i file compilano, i node-id risolvono. L'unica domanda che la smaschera e' «il nome
// scritto qui accanto e' ancora il nome di quel nodo?».
//
// USO
//   node tools/check_template_names.mjs [scratchpad/cc/nomi-set.txt]
//
// La fotografia si rigenera con una `use_figma` sola (istruzioni in testa al file stesso), e porta
// il PERIMETRO DICHIARATO page per page: senza, un buco si legge come uno zero.

import { readFileSync, readdirSync, statSync } from 'fs'
import { join, dirname, relative } from 'path'
import { fileURLToPath } from 'url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const FOTO = process.argv[2] || join(ROOT, 'scratchpad', 'cc', 'nomi-set.txt')

// ── la fotografia, col perimetro che dichiara ────────────────────────────────
const testo = readFileSync(FOTO, 'utf8')
const nomi = new Map()   // nome -> [page, id]
const perPage = {}
for (const r of testo.split('\n')) {
  if (!r || r.startsWith('#')) continue
  const [page, nome, id] = r.split('\t')
  if (!page || !nome || !id) continue
  nomi.set(nome, [page, id])
  perPage[page] = (perPage[page] || 0) + 1
}
// ⚠ La fotografia si autoverifica: il conto dichiarato nell'intestazione deve tornare con le
// righe. Una fotografia troncata a meta' non si vede — risponde a tutto, con meno nomi.
const dich = /=\s*(\d+)\s*$/m.exec(testo.split('\n').filter(r => r.includes('=')).find(r => /\d+\s*$/.test(r)) || '')
const attesi = dich ? Number(dich[1]) : null
if (attesi !== null && attesi !== nomi.size) {
  console.error(`⛔ FOTOGRAFIA INCOERENTE: l'intestazione dichiara ${attesi} set, le righe sono ${nomi.size}.`)
  process.exit(2)
}

// ── i template ───────────────────────────────────────────────────────────────
const CC = join(ROOT, 'code-connect')
const file = []
const cammina = d => { for (const n of readdirSync(d)) {
  const p = join(d, n)
  if (statSync(p).isDirectory()) cammina(p)
  else if (n.endsWith('.figma.ts')) file.push(p)
} }
cammina(CC)

// Cio' che NON sta nella fotografia e non e' un buco — e sono DICHIARAZIONI, non deroghe:
//  1. icone e illustrazioni della library ESTERNA (wh4cIS4loTocyflgpCl1ce). Direttiva non
//     negoziabile: arrivano come istanze di main REMOTI, quindi non possono essere set di questo
//     file. Si riconoscono dal prefisso di cartella della library.
//  2. i nodi gia' dichiarati assenti col marcatore che i gate fratelli usano gia'.
const REMOTI = /^(base|dettaglio)\//
const MARCATORE = /cc-gate:\s*nodo-assente-dichiarato/

const difetti = [], remoti = [], dichiarati = [], senza = []
let confrontati = 0
for (const f of file.sort()) {
  const t = readFileSync(f, 'utf8')
  const m = /^\/\/\s*component=(.+)$/m.exec(t)
  const rel = relative(ROOT, f)
  if (!m) { senza.push(rel); continue }
  const nome = m[1].trim()
  if (REMOTI.test(nome)) { remoti.push(nome); continue }
  confrontati++
  if (nomi.has(nome)) continue
  if (MARCATORE.test(t)) { dichiarati.push(`${rel}  (${nome})`); continue }
  // il nome non c'e': si prova a dire CHI potrebbe essere, perche' un difetto senza
  // candidato manda a cercare a mano cio' che il join sa gia'.
  const cand = [...nomi.keys()].filter(k =>
    k.toLowerCase() === nome.toLowerCase() ||
    k === '.' + nome || '.' + k === nome ||
    k.toLowerCase() === ('.' + nome).toLowerCase())
  difetti.push(`${rel}\n      dichiara «${nome}»` + (cand.length ? `, e nel file c'e' «${cand[0]}»` : ', che nel file NON esiste con nessuna grafia'))
}

console.log(`fotografia: ${nomi.size} set su ${Object.keys(perPage).length} page — ` +
  Object.entries(perPage).map(([k, v]) => `${k} ${v}`).join(' · '))
console.log(`template: ${file.length} · con «// component=»: ${file.length - senza.length} · ` +
  `confrontati: ${confrontati} · icone/illustrazioni remote (dichiarate): ${remoti.length}`)
if (senza.length) console.log(`\nsenza «// component=»: ${senza.length}\n    ` + senza.join('\n    '))
if (dichiarati.length) console.log(`\nnodi assenti DICHIARATI (marcatore «cc-gate: nodo-assente-dichiarato»): ${dichiarati.length}\n    ` + dichiarati.join('\n    '))
if (difetti.length) {
  console.log(`\n⛔ NOMI STANTII: ${difetti.length}\n    ` + difetti.join('\n    '))
} else {
  console.log('\nnessun nome stantio: ogni «// component=» e un nome di set vivo.')
}
console.log(`\nPROBLEMI: ${difetti.length}`)
process.exit(difetti.length ? 1 : 0)
