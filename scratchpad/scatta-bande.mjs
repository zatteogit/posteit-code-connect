import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
// le quattro larghezze sono i valori di tech/viewport/default-width, non i limiti di banda
const BANDE=[['xs',414],['sm',768],['md',1024],['lg',1334]];
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const out={};
for(const [nome,w] of BANDE){
  const ctx=await b.newContext({viewport:{width:w,height:1200},deviceScaleFactor:1});
  const pg=await ctx.newPage();
  const r=await pg.goto('http://localhost:8077/__a01.html',{waitUntil:'networkidle'});
  if(!r.ok()) throw new Error('http '+r.status()+' a '+w);
  await pg.waitForTimeout(700);
  await pg.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('*').forEach(e=>{e.scrollLeft=0;e.scrollTop=0;});});
  await pg.screenshot({path:`scratchpad/kit-a01-${nome}.png`,fullPage:true});
  out[nome]=await pg.evaluate(()=>{
    const g=s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return [+b.width.toFixed(1),+b.height.toFixed(1)];};
    const blocchi=[...document.querySelectorAll('main > .content')].map(c=>({id:c.id||'',h:+c.getBoundingClientRect().height.toFixed(1)}));
    return {header:g('header'),main:g('main'),footer:g('footer'),abstract:g('#content-abstract'),
            container:g('#content-abstract .container'),blocchi};
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(out,null,1));
