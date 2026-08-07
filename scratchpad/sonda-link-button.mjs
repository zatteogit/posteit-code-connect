// Tre domande in una: la label di .btn-xs, il link inline, e il link dentro
// .cards-text-heading (il "link grande" dei titoli della card reactive).
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT=new URL('..',import.meta.url).pathname, KIT=join(ROOT,'kit_posteit_current'), PORTA=8161
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b=await chromium.launch({executablePath:chr(),args:['--no-sandbox']})
for (const [et,u] of [['cards','/pages/ui-elements-cards.shtml'],['hub','/pages/posteit-area/hub-content/hub-indice.shtml']]) {
  const slug='__gate_lb_'+et+'.html'
  try{execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),u,slug],{cwd:ROOT})}catch(e){console.log(et,'KO');continue}
  for (const w of [375,1200]) {
    const pg=await b.newPage({viewport:{width:w,height:900}})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const r=await pg.evaluate(()=>{
      const g=(e)=>{const s=getComputedStyle(e);return s.fontSize+'/'+s.lineHeight+'/'+s.letterSpacing+' w'+s.fontWeight+' '+s.textDecorationLine+' '+s.color}
      const out=[]
      const btnXs=document.querySelector('.btn.btn-xs')
      if(btnXs) out.push('btn-xs           · '+g(btnXs)+' · classi='+btnXs.className.slice(0,40))
      const h=document.querySelector('h3.cards-text-heading')
      if(h) out.push('cards-text-heading· '+g(h))
      const ha=document.querySelector('.cards-text-heading a')
      if(ha) out.push('  a dentro       · '+g(ha)+' · icone='+ha.querySelectorAll('svg').length)
      const inline=document.querySelector('.panel-body p a, .cards-content p a, main p a')
      if(inline) out.push('link inline      · '+g(inline))
      const btnLink=document.querySelector('.btn.btn-link')
      if(btnLink) out.push('btn-link         · '+g(btnLink))
      return out
    })
    console.log('\n== '+et+' @ '+w+' =='); r.forEach(x=>console.log('  '+x))
    await pg.close()
  }
}
await b.close(); s.kill()
