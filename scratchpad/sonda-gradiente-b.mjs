// bg-color-custom-0N è un background-image SVG 4096x470, non un colore. Con
// `background-size: cover` su una sezione più stretta che alta in proporzione,
// la scala la detta l'ALTEZZA: i due stop finiscono quindi mappati sull'altezza
// della sezione. Qui si verifica campionando il pixel reso in cima, a metà e in
// fondo, e confrontandolo con i colori dichiarati nell'SVG.
import { readdirSync, existsSync } from 'node:fs'; import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
const ROOT = new URL('..', import.meta.url).pathname, KIT = join(ROOT,'kit_posteit_current'), PORTA=8120
function chr(){for(const d of readdirSync('/opt/pw-browsers'))for(const c of [join('/opt/pw-browsers',d,'chrome-linux','chrome'),join('/opt/pw-browsers',d,'chrome-linux','headless_shell')])if(existsSync(c))return c}
const { chromium } = await import('playwright-core')
const s = spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'}); await new Promise(r=>setTimeout(r,700))
const b = await chromium.launch({ executablePath: chr(), args:['--no-sandbox'] })
for (const [p,atteso] of [['b01-elenco','#4f806b@0 -> #1479be@82'],['b05-base','#e2ebee@0 -> #81bbe0@100']]) {
  const slug=`__gate_grad_${p.replace(/-/g,'_')}.html`
  execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),`/pages/posteit/scheda-concept-${p}.shtml`,slug],{cwd:ROOT})
  for (const L of [375,1200]) {
    const pg=await b.newPage({viewport:{width:L,height:1200},deviceScaleFactor:1})
    await pg.goto(`http://localhost:${PORTA}/${slug}`,{waitUntil:'networkidle'})
    const info = await pg.evaluate(()=>{const A=document.querySelector('#content-abstract');const s=getComputedStyle(A);const r=A.getBoundingClientRect();
      return {h:Math.round(r.height*100)/100,y:Math.round(r.y*100)/100,img:s.backgroundImage.slice(0,90),size:s.backgroundSize,pos:s.backgroundPosition,rep:s.backgroundRepeat,col:s.backgroundColor}})
    // campiono la colonna x=2 (fuori dal testo) a diverse frazioni dell'altezza
    const shot = await pg.screenshot({ clip: { x: 0, y: info.y, width: 6, height: info.h } })
    const b64 = shot.toString('base64')
    const campioni = await pg.evaluate(async b64=>{const img=new Image();img.src='data:image/png;base64,'+b64;await img.decode();
      const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);
      const d=x.getImageData(0,0,c.width,c.height).data;
      const at=f=>{const py=Math.min(c.height-1,Math.round(f*(c.height-1)));const i=((py*c.width)+2)*4;
        return f.toFixed(2)+':#'+[d[i],d[i+1],d[i+2]].map(v=>v.toString(16).padStart(2,'0')).join('')};
      return [0,0.2,0.4,0.5,0.6,0.82,0.9,1].map(at).join('  ')},b64)
    console.log(`\n${p} @${L}  h=${info.h}  size=${info.size} pos=${info.pos} rep=${info.rep} col=${info.col}\n  atteso ${atteso}\n  reso   ${campioni}`)
    await pg.close()
  }
}
await b.close(); s.kill()
