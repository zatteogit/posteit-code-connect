// COME REFLUISCE IL KIT QUANDO IL CONTENUTO CRESCE — il gemello DOM dello stress
// test fatto in Figma sulla page «🔬 STRESS CONTENUTI» di `provamatteoVOL`.
//
// LA DOMANDA NON E' «si spacca?» MA «reflue come il kit?». Un componente Figma
// puo' reggere benissimo un testo lungo e reggerlo in un modo che il kit non ha:
// il campo che va a capo dove l'<input> tronca, l'item inline che impila dentro
// se' stesso dove l'inline-block si allarga. Nessun cancello di altezza lo vede,
// perche' a riposo i due lati combaciano: la divergenza esiste solo al variare
// del contenuto, quindi va PROVOCATA sui due lati con LA STESSA stringa.
//
// Misura, per ogni caso: la scatola dell'unita' (il `.form-group`, la
// `.form-relative`) e quella del nodo che porta il testo, PRIMA e DOPO
// l'iniezione. Il numero che conta e' il DELTA, non l'altezza: e' l'unico
// confrontabile con Figma, dove le scatole di partenza sono altre.
//
// USO:  node tools/gate/sonda_stress_contenuto.mjs [--tsv]
//
// Scrive gli `__stress_*.html` nel kit per l'SSI e li RIMUOVE in un `finally`.
import { spawn, execFileSync } from 'node:child_process'
import { unlinkSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'

const ROOT = '/home/user/posteit-code-connect'
const KIT = join(ROOT, 'kit_posteit_current')
const PORTA = 8741
const TSV = process.argv.includes('--tsv')
const BANDE = [['lg', 1334], ['xs', 414]]

// LE STESSE STRINGHE SCRITTE IN FIGMA — se divergono, il confronto non vale
const L = {
  label:  'Comune o Stato estero di nascita del minore intestatario',
  value:  "Sant'Angelo dei Lombardi in Provincia di Avellino",
  supporting: "Indica il comune di nascita così come riportato sul documento di identità in corso di validità del minore.",
  toggle: "Dichiaro che il minore non è una Persona Esposta Politicamente e che non intrattiene rapporti con soggetti che rivestono cariche pubbliche di rilievo",
  sfval:  'Via Gabriele D’Annunzio 10, 73100 Lecce (LE) — presso il Condominio Le Torri, scala B, interno 14'
}

const CASI = [
  { pagina: 'pages/posteit-area/form-generic/vol-01.shtml', casi: ['label', 'value', 'valoreBrutale', 'nota'] },
  { pagina: 'pages/posteit-area/form-generic/form-privacy.shtml', casi: ['inline'] },
  { pagina: 'pages/posteit-area/form-generic/form-02.shtml', casi: ['statico'] }
]

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 900))
const b = await chromium.launch({ executablePath: trovaChromium(), args: ['--no-sandbox'] })
const creati = []
const righe = []
try {
  for (const { pagina, casi } of CASI) {
    const slug = `__stress_${pagina.replace(/[^a-z0-9]/gi, '_')}.html`
    execFileSync('python3', [join(ROOT, 'tools', 'ssi_inline.py'), pagina, slug], { cwd: ROOT })
    const f = join(KIT, slug)
    creati.push(f)
    // GUARDIA: ssi_inline ha gia' scritto file da 36 byte con dentro «MISSING»
    if (!existsSync(f) || statSync(f).size < 2000) throw new Error('SSI non ha prodotto la pagina: ' + pagina)

    for (const [banda, W] of BANDE) {
      const pg = await b.newPage({ viewport: { width: W, height: 1200 } })
      await pg.addInitScript({ path: join(ROOT, 'tools', 'gate', 'eager.mjs') }).catch(() => {})
      await pg.goto(`http://localhost:${PORTA}/${slug}`, { waitUntil: 'networkidle', timeout: 60000 })
      const dati = await pg.evaluate(({ casi, L }) => {
        const out = []
        const R = n => Math.round(n * 100) / 100
        const box = e => { const r = e.getBoundingClientRect(); return { w: R(r.width), h: R(r.height) } }
        const vis = e => e && getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 0

        function misura(nome, unita, bersaglio, applica, extra) {
          if (!unita || !bersaglio) { out.push({ caso: nome, esito: 'NON TROVATO' }); return }
          const p0 = box(unita), t0 = box(bersaglio)
          const cs = getComputedStyle(bersaglio)
          applica()
          // forza il reflow
          void document.body.offsetHeight
          const p1 = box(unita), t1 = box(bersaglio)
          out.push({
            caso: nome, esito: 'ok',
            unita: unita.className.split(/\s+/).slice(0, 3).join('.'),
            uPrima: p0.h, uDopo: p1.h, uD: R(p1.h - p0.h),
            tPrima: t0.w + 'x' + t0.h, tDopo: t1.w + 'x' + t1.h, tDh: R(t1.h - t0.h), tDw: R(t1.w - t0.w),
            whiteSpace: cs.whiteSpace, overflow: cs.overflow, textOverflow: cs.textOverflow,
            display: cs.display, maxWidth: cs.maxWidth,
            extra: extra ? extra() : ''
          })
        }

        if (casi.includes('label')) {
          // il primo campo con label flottante, SENZA nota, per isolare l'effetto
          const g = [...document.querySelectorAll('.form-group.form-group-abs')]
            .find(x => vis(x) && x.querySelector('label.control-label') && x.querySelector('input.form-control') && !x.querySelector('.note'))
          const lab = g && g.querySelector('label.control-label')
          misura('label lungo', g, lab, () => { lab.textContent = L.label })
        }
        if (casi.includes('value')) {
          const g = [...document.querySelectorAll('.form-group.form-group-abs')]
            .find(x => vis(x) && x.querySelector('input.form-control') && !x.querySelector('.note'))
          const inp = g && g.querySelector('input.form-control')
          misura('valore lungo', g, inp, () => { inp.value = L.value })
        }
        if (casi.includes('valoreBrutale')) {
          const g = [...document.querySelectorAll('.form-group.form-group-abs')]
            .find(x => vis(x) && x.querySelector('input.form-control') && !x.querySelector('.note'))
          const inp = g && g.querySelector('input.form-control')
          misura('valore BRUTALE (160 car.)', g, inp, () => { inp.value = L.valueBrutale }, () => {
            return 'scrollWidth=' + inp.scrollWidth + ' clientWidth=' + inp.clientWidth +
              ' → ' + (inp.scrollWidth > inp.clientWidth + 1 ? 'SCORRE su UNA RIGA (non va a capo)' : 'ci sta')
          })
        }
        if (casi.includes('nota')) {
          const g = [...document.querySelectorAll('.form-group')].find(x => vis(x) && x.querySelector('.note'))
          const n = g && g.querySelector('.note')
          misura('nota lunga', g, n, () => { n.textContent = L.supporting })
        }
        if (casi.includes('inline')) {
          const u = [...document.querySelectorAll('.form-relative.form-inline')].find(vis)
          const grp = u && u.querySelector('.form-group')
          const chk = grp && grp.querySelectorAll('.form-check')
          const lab = chk && chk[0] && chk[0].querySelector('label')
          misura('toggle inline, label lungo', grp, lab, () => { lab.textContent = L.toggle }, () => {
            // dove finiscono i DUE item: stessa riga o impilati?
            const a = chk[0].getBoundingClientRect(), b2 = chk[1].getBoundingClientRect()
            return 'item1=' + R(a.width) + 'x' + R(a.height) + ' item2=' + R(b2.width) + 'x' + R(b2.height) +
              ' ' + (Math.abs(a.top - b2.top) < 2 ? 'STESSA RIGA' : 'IMPILATI (dy ' + R(b2.top - a.top) + ')')
          })
        }
        if (casi.includes('statico')) {
          const st = [...document.querySelectorAll('.form-control-static')].find(vis)
          const g = st && st.closest('.form-group')
          misura('valore statico lungo', g || st, st, () => { st.textContent = L.sfval })
        }
        return out
      }, { casi, L })
      for (const d of dati) righe.push({ pagina: pagina.split('/').pop(), banda, ...d })
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of creati) { try { if (existsSync(f)) unlinkSync(f) } catch {} }
}

if (TSV) {
  console.log(['pagina','banda','caso','unitaDelta','testoPrima','testoDopo','dh','dw','whiteSpace','textOverflow','display','extra'].join('\t'))
  for (const r of righe) console.log([r.pagina,r.banda,r.caso,r.uD,r.tPrima,r.tDopo,r.tDh,r.tDw,r.whiteSpace,r.textOverflow,r.display,r.extra].join('\t'))
} else {
  for (const r of righe) {
    if (r.esito !== 'ok') { console.log(`${r.banda}  ${r.caso}  → ${r.esito}`); continue }
    console.log(`${r.banda}  ${r.caso}`)
    console.log(`     unita' ${r.unita}: ${r.uPrima} → ${r.uDopo}   Δ ${r.uD >= 0 ? '+' : ''}${r.uD}`)
    console.log(`     testo: ${r.tPrima} → ${r.tDopo}   Δh ${r.tDh >= 0 ? '+' : ''}${r.tDh}  Δw ${r.tDw >= 0 ? '+' : ''}${r.tDw}`)
    console.log(`     white-space=${r.whiteSpace} text-overflow=${r.textOverflow} display=${r.display} max-width=${r.maxWidth}`)
    if (r.extra) console.log(`     ${r.extra}`)
  }
}
