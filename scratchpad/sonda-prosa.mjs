import { chromium } from 'playwright-core';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1194/chrome-linux/chrome',args:['--no-sandbox']});
const out={};
for(const w of [1200]){
 const ctx=await b.newContext({viewport:{width:w,height:900}});
 const pg=await ctx.newPage();
 const r=await pg.goto('http://localhost:8077/__a01.html',{waitUntil:'networkidle'});
 if(!r.ok()) throw new Error('http '+r.status());
 await pg.waitForTimeout(400);
 out[w]=await pg.evaluate(()=>{
  const box=document.querySelector('#content-main .box-editable-area');
  const mp=document.querySelector('#content-main .main-pills');
  const g=e=>{const c=getComputedStyle(e);const bb=e.getBoundingClientRect();return {tag:e.tagName,cls:typeof e.className==='string'?e.className:'',
    box:[+bb.x.toFixed(1),+bb.y.toFixed(1),+bb.width.toFixed(1),+bb.height.toFixed(1)],
    fs:c.fontSize,lh:c.lineHeight,fw:c.fontWeight,col:c.color,mt:c.marginTop,mb:c.marginBottom,pl:c.paddingLeft,bg:c.backgroundColor,
    txt:(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,45)};};
  const res={mainPills: mp?g(mp):null, box: box?g(box):null, figli: box?[...box.children].map(g):[]};
  const li=document.querySelector('#content-main .list-check li');
  if(li){res.li=g(li);const cs=getComputedStyle(li,'::before');res.liBefore={content:cs.content,w:cs.width,h:cs.height,left:cs.left,top:cs.top,bg:cs.backgroundImage.slice(0,70)};}
  const last=[...document.querySelectorAll('main > .content')].pop();
  res.ultimo={cls:last.className,html:last.innerHTML.replace(/\s+/g,' ').trim().slice(0,400)};
  return res;
 });
 await ctx.close();
}
await b.close();console.log(JSON.stringify(out,null,1));
