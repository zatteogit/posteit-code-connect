// DOVE CADE UNA COLONNA CON `col-*-push-N` DENTRO IL SUO `.container`, sul DOM
// RENDERIZZATO e alle quattro bande. La domanda che risponde: lo spazio a
// sinistra e quello a destra sono uguali? Se si', il push E' una centratura, e
// in Figma si puo' portare con l'allineamento invece che con un padding legato
// a un token per modo.
//
// PERCHE' ESISTE. Il push in Bootstrap e' un `left` in percentuale, misurato
// sulla `.row` — che per via del `margin: 0 -12` e' 24px piu' larga del
// contenuto del `.container`. In Figma la riga E' il contenuto del container,
// quindi lo stesso numero applicato li' dentro cade in un posto diverso: e'
// precisamente la classe di errore «il numero giusto misurato dall'ORIGINE
// sbagliata». Dedurlo dal CSS torna a chiunque lo riverifichi; misurarlo sul
// DOM no, e infatti la misura ha trovato una riga in cui il legame di larghezza
// e' quello CON gutter dove serviva quello senza.
//
// USO:  node tools/gate/sonda_push.mjs /pages/posteit-area/cerca/cerca-mappa-risultati.shtml [...]
//
// Scrive un `__push_*.html` nel kit per l'SSI e lo RIMUOVE in un `finally`:
// gli artefatti delle sonde gonfiano ogni conteggio sul markup.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8731
const PAGINE = process.argv.slice(2)
const BANDE = [['xs', 414], ['sm', 768], ['md', 1024], ['lg', 1334]]

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const creati = []
try {
  for (const path of PAGINE) {
    const slug = `__push_${path.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), path, slug], { cwd: ROOT })
    creati.push(join(KIT, slug))
    console.log('### ' + path)
    for (const [nome, L] of BANDE) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 } })
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
      const dati = await pg.evaluate(() => {
        const out = []
        for (const el of document.querySelectorAll('[class*="-push-"]')) {
          const cont = el.closest('.container'); if (!cont) continue
          const es = getComputedStyle(el)
          if (es.left === 'auto' || parseFloat(es.left) === 0) continue
          const cs = getComputedStyle(cont)
          const rc = cont.getBoundingClientRect(), r = el.getBoundingClientRect()
          const contSx = rc.left + parseFloat(cs.paddingLeft), contDx = rc.right - parseFloat(cs.paddingRight)
          const inSx = r.left + parseFloat(es.paddingLeft), inDx = r.right - parseFloat(es.paddingRight)
          out.push({
            cls: el.className.split(' ').filter(c => /^col-/.test(c)).join(' '),
            left: es.left,
            boxW: +r.width.toFixed(2),
            sxBox: +(r.left - contSx).toFixed(2), dxBox: +(contDx - r.right).toFixed(2),
            sxIn: +(inSx - contSx).toFixed(2), dxIn: +(contDx - inDx).toFixed(2),
            contW: +(contDx - contSx).toFixed(2),
          })
        }
        return out
      })
      const visti = new Set()
      for (const d of dati) {
        const k = nome + d.cls + d.sxBox
        if (visti.has(k)) continue
        visti.add(k)
        const sim = Math.abs(d.sxIn - d.dxIn) < 0.75 ? 'CENTRATO' : 'asimmetrico'
        console.log(`  ${nome.padEnd(3)} ${d.cls.padEnd(40)} left=${d.left.padEnd(9)} box=${String(d.boxW).padEnd(8)} contenitore=${d.contW}  box[sx ${d.sxBox} | dx ${d.dxBox}]  contenuto[sx ${d.sxIn} | dx ${d.dxIn}]  → ${sim}`)
      }
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of creati) { try { if (existsSync(f)) unlinkSync(f) } catch {} }
}
