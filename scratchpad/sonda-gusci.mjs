// SONDA DEDICATA — i tre "gusci di pagina" (drilldown-menu, side-offcanvas, modal).
// Misura, non scrive. Segue il protocollo del progetto: eager loading, niente
// scroll, carosello fermato, transizioni spente PRIMA di aprire lo stato — qui
// invertito rispetto alla regola generale perché lo stato che vogliamo aprire
// (offcanvas/modal) ha una propria transizione che vogliamo scavalcare, quindi
// le transizioni si spengono e SUBITO DOPO si apre lo stato via JS reale
// (click sui trigger veri, non chiamando funzioni commentate).
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { preparaPagina, attendiImmagini } from '../tools/gate/eager.mjs'
import { trovaChromium } from '../tools/gate/chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8199
const LARG = [414, 768, 1024, 1334]

function ssi(percorso, slug) {
  execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), percorso, slug], { cwd: ROOT })
  return slug
}

const r2 = (n) => Math.round(n * 100) / 100

async function ancoraDietro(pg, selettoreFiglio) {
  // risale gli antenati dal nodo indicato fino al <body>, riporta il primo
  // con un background-color NON trasparente (quello che "si vede dietro").
  return pg.evaluate((sel) => {
    let el = document.querySelector(sel)
    if (!el) return { errore: `selettore «${sel}» non trova nulla` }
    const catena = []
    let n = el.parentElement
    while (n) {
      const bg = getComputedStyle(n).backgroundColor
      catena.push({ tag: n.tagName.toLowerCase(), id: n.id || null, cls: (n.className || '').toString().slice(0, 60), bg })
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') break
      if (n === document.body) break
      n = n.parentElement
    }
    return catena
  }, selettoreFiglio)
}

async function descrivi(pg, sel, pseudo = null) {
  return pg.evaluate(([sel, pseudo]) => {
    const r2 = (n) => Math.round(n * 100) / 100
    const nodi = [...document.querySelectorAll(sel)]
    if (!nodi.length) return { nessuno: true }
    return nodi.map((e) => {
      const b = e.getBoundingClientRect()
      const s = getComputedStyle(e, pseudo || null)
      return {
        tag: e.tagName.toLowerCase(), cls: (e.className || '').toString().slice(0, 80), id: e.id || null,
        x: r2(b.x), y: r2(b.y), w: r2(b.width), h: r2(b.height),
        bg: s.backgroundColor, position: s.position, zIndex: s.zIndex, display: s.display,
        opacity: s.opacity, visibility: s.visibility, top: s.top, left: s.left, right: s.right, bottom: s.bottom,
        width: s.width, height: s.height, transform: s.transform, overflow: s.overflow,
        padding: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].join('/'),
      }
    })
  }, [sel, pseudo])
}

async function apriPagina(b, percorso, slug) {
  ssi(percorso, slug)
  const risultati = {}
  for (const L of LARG) {
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 45000 })
    const zero = await attendiImmagini(pg)
    if (zero.length) process.stderr.write(`⚠ ${slug}@${L}: ${zero.length} immagini a 0x0\n`)
    await pg.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' })
    await pg.waitForTimeout(200)
    risultati[L] = { pg }
  }
  return risultati
}

const b = await (await import('playwright-core')).chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise((r) => setTimeout(r, 800))

const OUT = {}

// ============ 1. DRILLDOWN MENU (menu.shtml — renderizza già "aperto") ============
{
  OUT.drilldown = {}
  const pagine = await apriPagina(b, '/pages/posteit/menu.shtml', '__gusci_menu.html')
  for (const L of LARG) {
    const pg = pagine[L].pg
    const stato = {}
    stato['#content-menu'] = await descrivi(pg, '#content-menu')
    stato['#drilldown-menu'] = await descrivi(pg, '#drilldown-menu')
    stato['.drilldown-menu-content'] = await descrivi(pg, '.drilldown-menu-content')
    stato['#layer-01'] = await descrivi(pg, '#layer-01')
    stato['#layer-02'] = await descrivi(pg, '#layer-02')
    stato['#layer-03'] = await descrivi(pg, '#layer-03')
    stato['#layer-01::before'] = await descrivi(pg, '#layer-01', '::before')
    stato['.drilldown-layer-wrap-visible (1a occ.)'] = await descrivi(pg, '.drilldown-layer-wrap-visible')
    stato['dietro (da #drilldown-menu)'] = await ancoraDietro(pg, '#drilldown-menu')
    stato['body.bg'] = (await descrivi(pg, 'body'))[0]?.bg
    OUT.drilldown[L] = stato
    await pg.close()
  }
}

// ============ 2a. OFFCANVAS SINISTRA — siti-navigazione, su `home` ============
{
  OUT.offcanvas_sinistra = {}
  const pagine = await apriPagina(b, '/pages/posteit/home.shtml', '__gusci_home.html')
  for (const L of LARG) {
    const pg = pagine[L].pg
    const prima = await descrivi(pg, '#siti-navigazione')
    const trig = await pg.evaluate(() => {
      const el = document.querySelector('button[aria-controls="siti-navigazione"]')
      if (!el) return false
      el.click()
      return true
    })
    if (trig) await pg.waitForTimeout(300)
    const stato = {}
    stato['trigger trovato'] = trig
    stato['#siti-navigazione PRIMA del click'] = prima
    stato['#siti-navigazione'] = await descrivi(pg, '#siti-navigazione')
    stato['#overlay'] = await descrivi(pg, '#overlay')
    stato['dietro (da #siti-navigazione)'] = await ancoraDietro(pg, '#siti-navigazione')
    stato['body.bg'] = (await descrivi(pg, 'body'))[0]?.bg
    stato['html.overflow'] = await pg.evaluate(() => getComputedStyle(document.documentElement).overflow)
    OUT.offcanvas_sinistra[L] = stato
    await pg.close()
  }
}

// ============ 2b. OFFCANVAS DESTRA — assistenza-side + menu-profilo, e MODAL — su `login` ============
{
  OUT.offcanvas_destra = {}
  OUT.modal = {}
  const pagine = await apriPagina(b, '/pages/posteit-area/login/login.shtml', '__gusci_login.html')
  for (const L of LARG) {
    const pg = pagine[L].pg

    // --- assistenza-side ---
    const trigA = await pg.evaluate(() => {
      const el = document.querySelector('button[aria-controls="assistenza-side"]')
      if (!el) return false
      el.click()
      return true
    })
    if (trigA) await pg.waitForTimeout(300)
    const statoA = {}
    statoA['trigger trovato'] = trigA
    statoA['#assistenza-side'] = await descrivi(pg, '#assistenza-side')
    statoA['#overlay'] = await descrivi(pg, '#overlay')
    statoA['dietro (da #assistenza-side)'] = await ancoraDietro(pg, '#assistenza-side')
    OUT.offcanvas_destra[L] = statoA
    // richiudi prima di passare al modal, per non sovrapporre stati
    if (trigA) {
      await pg.evaluate(() => document.querySelector('#assistenza-side .close-side-offcanvas')?.click())
      await pg.waitForTimeout(300)
    }

    // --- il trigger REALE di #loginModal e' rotto: e' un <button type="submit">,
    // non un <a>, e il data-api di Bootstrap 3 chiama e.preventDefault() SOLO se
    // $this.is('a') (bootstrap.js:1003). Cliccandolo il form si sottomette
    // davvero e la pagina naviga via — misurato, non dedotto: si registra qui
    // il fatto (url prima/dopo) invece di fingere che il modale si sia aperto.
    const urlPrima = pg.url()
    const trigLoginModal = await pg.evaluate(() => {
      const el = document.querySelector('[data-target="#loginModal"]')
      return el ? el.outerHTML.slice(0, 160) : null
    })
    const clicked = await pg.evaluate(() => {
      const el = document.querySelector('[data-target="#loginModal"]')
      if (!el) return false
      el.click()
      return true
    })
    if (clicked) await pg.waitForTimeout(500)
    OUT.loginModal_trigger_rotto = OUT.loginModal_trigger_rotto || {}
    OUT.loginModal_trigger_rotto[L] = {
      trigger_html: trigLoginModal,
      url_prima: urlPrima,
      url_dopo: pg.url(),
      naviga_via: urlPrima !== pg.url(),
      loginModal_esiste_dopo: await pg.evaluate(() => !!document.querySelector('#loginModal')),
    }
    await pg.close()
  }
}

// ============ 3. MODAL — sulla pagina di galleria `ui-elements-form.shtml` ============
// (il trigger e' <a href="#">, quindi preventDefault scatta e il modale apre davvero)
{
  OUT.modal = {}
  const pagine = await apriPagina(b, '/pages/ui-elements-form.shtml', '__gusci_uielements.html')
  for (const L of LARG) {
    const pg = pagine[L].pg
    const trigM = await pg.evaluate(() => {
      const el = document.querySelector('a[data-target="#myModal"]')
      if (!el) return false
      el.click()
      return true
    })
    if (trigM) await pg.waitForTimeout(500) // fade 0.3s di bootstrap
    const statoM = {}
    statoM['trigger trovato'] = trigM
    statoM['.modal (#myModal)'] = await descrivi(pg, '#myModal')
    statoM['.modal-dialog'] = await descrivi(pg, '#myModal .modal-dialog')
    statoM['.modal-content'] = await descrivi(pg, '#myModal .modal-content')
    statoM['.modal-header'] = await descrivi(pg, '#myModal .modal-header')
    statoM['.modal-backdrop'] = await descrivi(pg, '.modal-backdrop')
    statoM['body.classList'] = await pg.evaluate(() => document.body.className)
    statoM['dietro (da .modal-dialog)'] = await ancoraDietro(pg, '#myModal .modal-dialog')
    OUT.modal[L] = statoM
    await pg.close()
  }
}

await b.close()
srv.kill()
writeFileSync('/home/user/posteit-code-connect/scratchpad/gusci-di-pagina.json', JSON.stringify(OUT, null, 1))
console.log('scritto scratchpad/gusci-di-pagina.json')
