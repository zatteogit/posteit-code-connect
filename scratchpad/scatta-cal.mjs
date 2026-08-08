import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const job=[['login',414,'xs'],['cerca',768,'sm'],['assistenza-home',414,'xs']];
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
for(const [n,w,band] of job){
  const ctx=await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:1});
  const pg=await ctx.newPage();
  await pg.goto(`http://localhost:8077/__${n}.html`,{waitUntil:'networkidle'});
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{const f=document.querySelector('footer'); if(f) f.scrollIntoView({block:'end'});});
  await pg.waitForTimeout(1200);
  await pg.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('*').forEach(e=>{e.scrollLeft=0;e.scrollTop=0;});});
  await pg.waitForTimeout(200);
  await pg.screenshot({path:`scratchpad/cal-kit-${n}-${band}.png`,fullPage:true});
  await ctx.close();
}
await b.close(); console.log('ok');
