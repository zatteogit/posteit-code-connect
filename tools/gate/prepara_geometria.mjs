// Stampa, per ogni page, la riga `NODI` da incollare in `dump_geometria.js`.
// Esiste per non ricopiare a mano 66 coppie id/nome: un elenco ricopiato a mano
// è il posto in cui un id sbagliato passa inosservato, e un id sbagliato in un
// confronto di geometrie produce una differenza che sembra un difetto del file.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/tools\/$/, '/')
const DUMPS = join(ROOT, 'scratchpad', 'gate')

for (const f of readdirSync(DUMPS).filter(x => x.startsWith('figma-') && x.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(DUMPS, f), 'utf8'))
  if (!d.campi) continue
  const i = Object.fromEntries(d.campi.map((c, k) => [c, k]))
  const nodi = d.famiglie.filter(r => r[i.sel] && r[i.pagina]).map(r => [r[i.id], r[i.nome]])
  if (!nodi.length) continue
  console.log(`\n// ${d.page}  (${nodi.length} famiglie ancorate)  →  scratchpad/gate/geometria-${d.page.toLowerCase().replace(/\s+/g, '-')}.json`)
  console.log(`const PAGE_ID = '${d.pageId}';`)
  console.log(`const NODI = ${JSON.stringify(nodi)};`)
}
