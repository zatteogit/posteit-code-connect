// sonda_aperto.mjs — quanto cresce <main> aprendo i contenuti nascosti di una pagina (RESIDUI §123).
//
//   node tools/gate/sonda_aperto.mjs <percorso .shtml> [--larghezze=414,768,1024,1440] [--solo=<selettore>]
//
// Apre ogni bersaglio di [data-toggle=collapse] FUORI dal footer (il footer aperto sta sulla sua tavola, decisione
// del 26/09): aggiunge `in`, toglie `collapsed` dall'innesco e lascia lavorare il CSS del kit, senza animazione.
// Stampa l'altezza di <main> chiusa e aperta, e il delta, a ogni larghezza. È il numero con cui si verifica la banda
// «aperta» in Figma: aperta − chiusa deve tornare alla cifra.
// Controllo positivo: su serv-online-pagamenti il delta è +3120 · +1824 · +1824 · +1536 (il pilota del 26/09).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { unlinkSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current'), slug = '__aperto.html'
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const LARG = arg('larghezze', '414,768,1024,1440').split(',').map(Number)
const SOLO = arg('solo', '')
const { chromium } = await import('playwright-core')
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), process.argv[2], slug], { cwd: ROOT, stdio: 'ignore' })
const srv = spawn('python3', ['-m', 'http.server', '8343'], { cwd: KIT, stdio: 'ignore' }); await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
try {
  for (const W of LARG) {
    const pg = await b.newPage({ viewport: { width: W, height: 900 } })
    await preparaPagina(pg)
    await pg.goto(`http://127.0.0.1:8343/${slug}`, { waitUntil: 'networkidle' })
    await attendiImmagini(pg)
    const r = await pg.evaluate(async (solo) => {
      const main = document.querySelector('main'); const h0 = main.getBoundingClientRect().height
      const aperti = []
      for (const t of document.querySelectorAll('[data-toggle="collapse"],[data-bs-toggle="collapse"]')) {
        if (t.closest('footer')) continue
        const sel = t.getAttribute('data-target') || t.getAttribute('data-bs-target') || t.getAttribute('href')
        if (!sel || !sel.startsWith('#')) continue
        const bers = document.querySelector(sel); if (!bers || bers.closest('footer')) continue
        if (solo && !bers.matches(solo) && !t.matches(solo)) continue
        if (bers.classList.contains('in')) continue
        bers.classList.add('in'); bers.style.height = 'auto'; t.classList.remove('collapsed'); t.setAttribute('aria-expanded', 'true')
        const acc = t.closest('.panel'); if (acc) acc.classList.add('active')
        aperti.push((t.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40))
      }
      await new Promise(r => setTimeout(r, 300))
      return { h0, h1: main.getBoundingClientRect().height, aperti }
    }, SOLO)
    console.log(`${W}\tchiusa ${r.h0.toFixed(2)}\taperta ${r.h1.toFixed(2)}\tΔ ${(r.h1 - r.h0).toFixed(2)}\t(${r.aperti.length}: ${r.aperti.join(' | ')})`)
    await pg.close()
  }
} finally { await b.close(); srv.kill(); try { unlinkSync(join(KIT, slug)) } catch (e) {} }
