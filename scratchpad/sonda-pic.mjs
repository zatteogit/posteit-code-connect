import { chromium } from 'playwright-core';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1194/chrome-linux/chrome',args:['--no-sandbox']});
const out={};
for(const w of [1200,1334]){
  const ctx=await b.newContext({viewport:{width:w,height:1000}});
  const pg=await ctx.newPage();
  const r=await pg.goto('http://localhost:8077/__a01.html',{waitUntil:'networkidle'});
  if(!r.ok()) throw new Error('http');
  await pg.waitForTimeout(600);
  out[w]=await pg.evaluate(()=>{
    const g=(s)=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();const c=getComputedStyle(e);
      return {sel:s,x:+b.x.toFixed(1),r:+b.right.toFixed(1),w:+b.width.toFixed(1),h:+b.height.toFixed(1),ov:c.overflow,pos:c.position};};
    return {cont:g('#content-abstract .container'),wrap:g('#content-abstract .abstract-wrap.col-sm-5'),
      pic:g('#content-abstract .picture-wrap'),img:g('#content-abstract .picture-wrap img'),
      sez:g('#content-abstract')};
  });
  await ctx.close();
}
await b.close();console.log(JSON.stringify(out,null,1));
