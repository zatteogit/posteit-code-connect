import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const out={};
for(const w of [375,768,992,1200]){
  const ctx=await b.newContext({viewport:{width:w,height:900}}); const pg=await ctx.newPage();
  await pg.goto('http://localhost:8077/__render_form-01.html',{waitUntil:'networkidle'}); await pg.waitForTimeout(300);
  out[w]=await pg.evaluate(()=>{
    const cs=e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return {box:[+r.x.toFixed(1),+r.y.toFixed(1),+r.width.toFixed(1),+r.height.toFixed(1)],bg:c.backgroundColor,p:[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft],m:[c.marginTop,c.marginBottom]};};
    const o={};
    o.main=cs(document.querySelector('.content-footer-main'));
    o.extra=cs(document.querySelector('.content-footer-extra'));
    o.mainRow=cs(document.querySelector('.content-footer-main .row.my-3'));
    o.logo=cs(document.querySelector('.content-footer-main .wrap-logo img'));
    o.social=cs(document.querySelector('.social-bar'));
    o.socialLi=[...document.querySelectorAll('.social-bar li')].map(cs);
    o.socialIcon=cs(document.querySelector('.social-bar .icon-round'));
    o.wrapLogo=cs(document.querySelector('.wrap-logo'));
    o.socialCont=cs(document.querySelector('.social-bar-container'));
    return o;});
  await ctx.close();
}
await b.close(); console.log(JSON.stringify(out,null,1));
