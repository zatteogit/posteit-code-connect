// DOVE CADE UNA RIGA CON UNA COLONNA SOLA, sul DOM RENDERIZZATO e alle quattro
// bande. E' il GEMELLO di `sonda_push.mjs`, e guarda la popolazione che quella
// non puo' vedere: `sonda_push` filtra su `[class*="-push-"]`, quindi risponde
// solo di cio' che e' gia' spinto e non sa dire NIENTE delle colonne strette
// senza push — che sono esattamente quelle su cui una centratura sarebbe
// sbagliata.
//
// LA DOMANDA. In Figma una riga con una colonna sola e' modellata con
// `counterAxisAlignItems: CENTER` piu' un `maxWidth`: la colonna cade sempre
// simmetrica. Nel kit no: `col-md-10` da sola sta a SINISTRA, `col-md-10
// col-md-push-1` sta al centro. Le due popolazioni si distinguono solo
// misurando, perche' nel markup differiscono per una classe che il modello
// Figma non porta.
//
// USO:  node tools/gate/sonda_col_sola.mjs pages/posteit/a01.shtml [...]
//       node tools/gate/sonda_col_sola.mjs --tsv pages/...   (una riga per caso)
//
// Scrive un `__colsola_*.html` nel kit per l'SSI e lo RIMUOVE in un `finally`:
// gli artefatti delle sonde gonfiano ogni conteggio sul markup.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8733
const argv = process.argv.slice(2)
const TSV = argv.includes('--tsv')
const PAGINE = argv.filter(a => a !== '--tsv')
const BANDE = [['xs', 414], ['sm', 768], ['md', 1024], ['lg', 1334]]

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const creati = []
if (TSV) console.log(['pagina', 'banda', 'classi', 'push', 'contW', 'boxW', 'sxIn', 'dxIn', 'esito'].join('\t'))
try {
  for (const path of PAGINE) {
    const slug = `__colsola_${path.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
    creati.push(join(KIT, slug))
    if (!TSV) console.log('### ' + path)
    for (const [nome, L] of BANDE) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      const dati = await pg.evaluate(() => {
        const out = []
        for (const row of document.querySelectorAll('.row')) {
          // le sole colonne FIGLIE DIRETTE, e solo se renderizzano
          const cols = [...row.children].filter(c => /(^|\s)col-/.test(c.className || '') &&
            getComputedStyle(c).display !== 'none' && c.getBoundingClientRect().width > 0)
          if (cols.length !== 1) continue
          const el = cols[0]
          // IL RIFERIMENTO E' LA RIGA, non il `.container`: una riga annidata sta
          // dentro una colonna gia' spostata, e misurare contro il container
          // esterno somma lo scostamento del padre a quello del figlio. La `.row`
          // ha `margin: 0 -12` e nessun padding, la colonna `padding: 0 12`:
          // quindi simmetrico nelle coordinate della riga <=> simmetrico nel
          // contenuto del container, e l'annidamento sparisce dal conto.
          const es = getComputedStyle(el)
          const rw = row.getBoundingClientRect(), r = el.getBoundingClientRect()
          const contSx = rw.left, contDx = rw.right
          const contW = contDx - contSx
          if (r.width >= contW - 0.5) continue   // colonna piena: niente da decidere
          const inSx = r.left + parseFloat(es.paddingLeft), inDx = r.right - parseFloat(es.paddingRight)
          const cls = (el.className || '').split(/\s+/).filter(c => /^col-/.test(c))
          out.push({
            cls: cls.join(' '),
            push: cls.some(c => /-push-/.test(c)),
            contW: +(contW-24).toFixed(2), boxW: +r.width.toFixed(2),
            sxIn: +(inSx - contSx).toFixed(2), dxIn: +(contDx - inDx).toFixed(2),
          })
        }
        return out
      })
      const visti = new Set()
      for (const d of dati) {
        const k = d.cls + '|' + d.sxIn
        if (visti.has(k)) continue
        visti.add(k)
        const sim = Math.abs(d.sxIn - d.dxIn) < 0.75 ? 'CENTRATO' : (d.sxIn <= 12.5 ? 'a-sinistra' : 'asimmetrico')
        if (TSV) console.log([path, nome, d.cls, d.push ? 'si' : 'no', d.contW, d.boxW, d.sxIn, d.dxIn, sim].join('\t'))
        else console.log(`  ${nome.padEnd(3)} ${d.cls.padEnd(46)} push=${d.push ? 'si' : 'no '} contenitore=${String(d.contW).padEnd(8)} box=${String(d.boxW).padEnd(8)} contenuto[sx ${d.sxIn} | dx ${d.dxIn}]  → ${sim}`)
      }
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of creati) { try { if (existsSync(f)) unlinkSync(f) } catch {} }
}
