import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const out={};
for(const [nome,w] of [['xs',414],['sm',768],['md',1024],['lg',1334]]){
  const ctx=await b.newContext({viewport:{width:w,height:1200}});
  const pg=await ctx.newPage();
  const r=await pg.goto('http://localhost:8077/__a01.html',{waitUntil:'networkidle'});
  if(!r.ok()) throw new Error('http');
  await pg.waitForTimeout(600);
  out[nome]=await pg.evaluate(()=>{
    const g=(s,e2)=>{const e=e2||document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();const c=getComputedStyle(e);
      return {w:+b.width.toFixed(1),h:+b.height.toFixed(1),pt:c.paddingTop,pb:c.paddingBottom,mt:c.marginTop,mb:c.marginBottom};};
    const sez=document.querySelector('#content-abstract');
    const cont=sez.querySelector('.container');
    const righe=[...cont.children].map(r=>({cls:(typeof r.className==='string'?r.className:'').slice(0,40),...g(null,r)}));
    const testo=sez.querySelector('.abstract-wrap.col-sm-7, .abstract-wrap.col-sm-pull-5')||sez.querySelector('.abstract-wrap');
    return {sezione:g('#content-abstract'),container:g(null,cont),righe,
      abstract:g('.abstract'),heading:g('.abstract-heading'),h1:g('#content-abstract h1'),
      sub:g('.abstract-subtitle'),adv:g('.abstract-advantage'),
      bc:g('#content-abstract .breadcrumb'),
      btn:g('#content-abstract .btn-container'),
      colTesto:testo?g(null,testo):null};
  });
  await ctx.close();
}
await b.close();console.log(JSON.stringify(out,null,1));
