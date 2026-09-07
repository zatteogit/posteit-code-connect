// SONDA — il <select> in has-error rende un'icona di stato?
//
// La voce §56 dice che le varianti feedback=error|warning|valid di `select`
// portano in Figma l'icona dentro il campo, e che il kit non ce l'ha: l'icona
// e' MARKUP esplicito (`<span class="icon"><img input-state-*.svg>`), scritta
// sugli <input> e non sul <select>.
//
// Il predicato non e' «cerco l'icona»: e' il CONFRONTO fra i due elementi che
// il kit mette nello stesso stato — un <input> has-error e un <select>
// has-error, sulla stessa pagina, alla stessa larghezza. Se l'icona fosse
// della CLASSE `.has-error` e non del markup, comparirebbe su tutti e due.
//
// Uso: node scratchpad/sonda-select-errore.mjs [--larghezze=414,768,1024,1334]
import { join } from 'node:path'
import { rmSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const KIT = join(ROOT, 'kit_posteit_current')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8244))
const LARG = arg('larghezze', '414,768,1024,1334').split(',').map(Number)

const RACCOGLI = () => {
  const r2 = n => Math.round(n * 100) / 100
  const box = e => { const r = e.getBoundingClientRect(); return [r2(r.x), r2(r.y), r2(r.width), r2(r.height)] }

  // ogni .form-group in stato has-error della pagina, con che cosa contiene
  const gruppi = [...document.querySelectorAll('.form-group.has-error')].map(g => {
    const sel = [...g.querySelectorAll('select')].filter(x => !x.closest('.input-group-addon'))
    const ctrl = sel[0] || g.querySelector('input:not(.input-group-addon select), textarea')
    const lab = g.querySelector('label')
    const icona = g.querySelector('label .icon img, label .icon svg')
    return {
      cls: String(g.className || ''),
      controllo: ctrl ? ctrl.tagName.toLowerCase() : null,
      labCls: lab ? String(lab.className || '') : null,
      labTesto: lab ? lab.textContent.trim().slice(0, 34) : null,
      labBox: lab ? box(lab) : null,
      // l'inchiostro dell'etichetta: se un'icona occupasse spazio, la
      // larghezza cambierebbe fra i due stati
      labW: lab ? r2(lab.getBoundingClientRect().width) : null,
      iconaNelLabel: !!icona,
      iconaSrc: icona ? (icona.getAttribute('src') || '').split('/').pop() : null,
      // qualunque immagine o svg dentro il gruppo, ovunque stia
      immaginiNelGruppo: [...g.querySelectorAll('img,svg')].map(i => ({
        tag: i.tagName.toLowerCase(),
        src: (i.getAttribute('src') || '').split('/').pop(),
        box: box(i),
      })),
      gruppoBox: box(g),
      ctrlBox: ctrl ? box(ctrl) : null,
    }
  })

  // ⚠ IL PREDICATO: «il gruppo contiene un select» e' TROPPO LARGO e assolve
  // il caso contrario. Un `.form-group.has-warning` del kit risulta «col select»
  // e l'icona ce l'ha — ma li' il controllo principale e' un <input> e il select
  // e' il PREFISSO INTERNAZIONALE dentro un .input-group-addon: l'icona
  // appartiene all'input. Il discriminante e' che il select non sia dentro un
  // addon, cioe' che sia il controllo del gruppo.
  const principale = g => {
    const s = [...g.querySelectorAll('select')].filter(x => !x.closest('.input-group-addon'))
    return s.length ? s[0] : null
  }
  const selects = [...document.querySelectorAll('.form-group')].filter(g => principale(g)).map(g => {
    const lab = g.querySelector('label')
    return {
      cls: String(g.className || ''),
      labCls: lab ? String(lab.className || '') : null,
      labW: lab ? r2(lab.getBoundingClientRect().width) : null,
      labTesto: lab ? lab.textContent.trim().slice(0, 26) : null,
      icona: !!g.querySelector('label .icon'),
      addonSelect: !!g.querySelector('.input-group-addon select'),
      h: r2(g.getBoundingClientRect().height),
    }
  })
  return { gruppi, selects }
}

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const br = await chromium.launch({ executablePath: trovaChromium() })
// la pagina va ASSEMBLATA: `http.server` non risolve gli include SSI, e una
// .shtml servita cruda risponde «nessun .form-group» senza fallire.
const slug = '__selerr_uiform.html'
execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), '/pages/ui-elements-form.shtml', slug], { cwd: ROOT })
const fuori = {}
try {
  for (const w of LARG) {
    const ctx = await br.newContext({ viewport: { width: w, height: 1000 } })
    const pg = await ctx.newPage()
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
    const saltate = await attendiImmagini(pg)
    fuori[w] = { ...(await pg.evaluate(RACCOGLI)), saltate }
    await ctx.close()
  }
} finally {
  await br.close(); srv.kill()
  // un artefatto che sopravvive a una corsa fallita gonfia ogni conteggio successivo
  try { rmSync(join(KIT, slug)) } catch {}
}
console.log(JSON.stringify(fuori, null, 1))
