// Misura la tipografia degli overlay che a riposo non esistono (RESIDUI §102-e):
// il .modal-title e il .cookie-banner. Il modale del kit e' Bootstrap 3: a riposo
// il .modal ha display:none, quindi getComputedStyle risponde su un nodo che non
// impagina — si accende come fa il JS (classe `in` + display block) e SI MISURA DOPO.
import { unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina } from '../../tools/gate/eager.mjs'
import { trovaChromium } from '../../tools/gate/chromium.mjs'
const ROOT='/home/user/posteit-code-connect/', KIT=join(ROOT,'kit_posteit_current'), PORTA=8341
const { chromium } = await import('playwright-core')
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'})
await new Promise(r=>setTimeout(r,800))
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']})
const art=[]
try{
  const slug='__modale.html'
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/ui-elements-form.shtml',slug],{cwd:ROOT}); art.push(join(KIT,slug))
  for(const L of [414,768,1024,1334]){
    const pg=await b.newPage({viewport:{width:L,height:1000},deviceScaleFactor:1})
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle',timeout:45000})
    // ⚠ IL MODALE E' UN TAGLIO DICHIARATO di ssi_inline.py (decisione dell'utente,
    // 05/09: la vetrina mostra il bottone, non il pannello). Una sonda che misura la
    // pagina tagliata risponde «zero modali» e si legge come «il kit non ce l'ha»:
    // si ri-inietta il frammento dal server, come fa sonda_popover.mjs.
    const frag = await (await fetch(`http://localhost:${PORTA}/includes-da/object/pills-light-genericform-modal.html`)).text()
    const reinserito = await pg.evaluate((html)=>{
      const d=document.createElement('div'); d.innerHTML=html
      document.body.appendChild(d)
      return document.querySelectorAll('.modal').length
    }, frag)
    const r=await pg.evaluate(()=>{
      const out={spenti:0,accesi:[]}
      for(const m of document.querySelectorAll('.modal')){
        out.spenti++
        m.style.display='block'; m.classList.add('in')
      }
      // misura DOPO aver acceso
      for(const t of document.querySelectorAll('.modal-title')){
        const s=getComputedStyle(t); const bb=t.getBoundingClientRect()
        out.accesi.push({tag:t.tagName.toLowerCase(), fs:s.fontSize, lh:s.lineHeight, fw:s.fontWeight, ls:s.letterSpacing,
                         col:s.color, h:Math.round(bb.height*100)/100, testo:t.textContent.trim().slice(0,24)})
      }
      return out
    })
    console.log('### '+L+'  modali='+r.spenti+'  reinseriti='+reinserito)
    for(const a of r.accesi) console.log('   '+JSON.stringify(a))
    await pg.close()
  }
} finally { await b.close(); srv.kill(); for(const f of art){try{unlinkSync(f)}catch(e){}} }
