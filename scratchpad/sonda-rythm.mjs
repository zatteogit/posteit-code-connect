import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const out={};
for(const w of [375,768,992,1200]){
  const ctx=await b.newContext({viewport:{width:w,height:900}});
  const pg=await ctx.newPage();
  const r=await pg.goto('http://localhost:8077/__render_scheda.html',{waitUntil:'networkidle'});
  if(!r.ok()) throw new Error('http '+r.status());
  await pg.waitForTimeout(300);
  out[w]=await pg.evaluate(()=>{
    const cm=document.querySelector('main');
    const rows=[];
    for(const c of cm.children){
      const bb=c.getBoundingClientRect(); const cs=getComputedStyle(c);
      const inner=c.querySelector('.container');
      rows.push({id:c.id,cls:typeof c.className==='string'?c.className:'',y:+bb.y.toFixed(1),h:+bb.height.toFixed(1),
        mt:cs.marginTop,mb:cs.marginBottom,pt:cs.paddingTop,pb:cs.paddingBottom,bg:cs.backgroundColor,
        contW:inner?+inner.getBoundingClientRect().width.toFixed(1):null});
    }
    const cmcs=getComputedStyle(cm); const cmbb=cm.getBoundingClientRect();
    return {contentMain:{y:+cmbb.y.toFixed(1),h:+cmbb.height.toFixed(1),pt:cmcs.paddingTop,pb:cmcs.paddingBottom,mt:cmcs.marginTop,mb:cmcs.marginBottom},rows};
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out,null,1));
