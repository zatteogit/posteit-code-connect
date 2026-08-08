import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const res={};
for(const [pg_,w] of [['__render_home.html',375],['__render_home.html',1200],['__render_scheda.html',1200],['__render_login.html',375]]){
  const ctx=await b.newContext({viewport:{width:w,height:900}});
  const pg=await ctx.newPage();
  const r=await pg.goto('http://localhost:8077/'+pg_,{waitUntil:'domcontentloaded'});
  if(!r.ok()) throw new Error('http');
  await pg.waitForTimeout(150);
  res[pg_+'@'+w]=await pg.evaluate(()=>{
    const nav=document.querySelector('#skiplink');
    const ul=nav.querySelector('ul'); const lis=[...nav.querySelectorAll('li')];
    const g=e=>{const b=e.getBoundingClientRect();const c=getComputedStyle(e);return {box:[+b.x.toFixed(2),+b.y.toFixed(2),+b.width.toFixed(2),+b.height.toFixed(2)],pos:c.position,top:c.top,left:c.left,m:[c.marginTop,c.marginBottom],p:[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft],lh:c.lineHeight,fs:c.fontSize,fw:c.fontWeight,ff:c.fontFamily.split(',')[0],disp:c.display,ls:c.listStyleType,bw:c.borderTopWidth};};
    const out={nav:g(nav),ul:g(ul),lis:lis.map(l=>({li:g(l),a:(l.querySelector('a')?g(l.querySelector('a')):null),t:l.textContent.replace(/\s+/g,' ').trim()}))};
    // focused geometry of each
    out.focused=lis.filter(l=>l.querySelector('a')).map(l=>{const a=l.querySelector('a');a.focus();const r=g(a);const c=getComputedStyle(a);r.outline=[c.outlineStyle,c.outlineWidth,c.outlineColor,c.outlineOffset];r.color=c.color;r.td=c.textDecorationLine;r.bg=c.backgroundColor;r.radius=c.borderRadius;a.blur();return r;});
    return out;
  });
  await ctx.close();
}
await b.close();
console.log(JSON.stringify(res,null,1));
