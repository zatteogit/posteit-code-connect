import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1200,height:900}});
const out={};
for(const f of ['__render_home.html','__render_scheda.html','__render_myposte.html']){
 const pg=await ctx.newPage();
 const r=await pg.goto('http://localhost:8077/'+f,{waitUntil:'domcontentloaded'}); if(!r.ok()) throw new Error('http');
 await pg.waitForTimeout(120);
 out[f]=await pg.evaluate(()=>[...document.querySelectorAll('#skiplink li > *')].map(e=>{
   e.focus&&e.focus();
   const c=getComputedStyle(e); const bb=e.getBoundingClientRect();
   return {tag:e.tagName,cls:typeof e.className==='string'?e.className:'',t:e.textContent.replace(/\s+/g,' ').trim(),
     box:[+bb.x.toFixed(2),+bb.y.toFixed(2),+bb.width.toFixed(2),+bb.height.toFixed(2)],
     border:[c.borderTopWidth,c.borderTopStyle,c.borderTopColor],bg:c.backgroundColor,color:c.color,radius:c.borderRadius,
     outline:[c.outlineStyle,c.outlineWidth,c.outlineColor],href:e.getAttribute('href')||null,dt:e.getAttribute('data-target')||null};
 }));
 await pg.close();
}
await b.close(); console.log(JSON.stringify(out,null,1));
