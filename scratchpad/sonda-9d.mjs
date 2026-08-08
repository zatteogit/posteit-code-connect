import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1334,height:1000}});
const pg=await ctx.newPage();
await pg.goto('http://localhost:8077/__r27.html',{waitUntil:'load'});
await pg.waitForTimeout(300);
console.log(JSON.stringify(await pg.evaluate(()=>{
 const cs=e=>{const c=getComputedStyle(e);return {mt:c.marginTop,mb:c.marginBottom,pt:c.paddingTop,pb:c.paddingBottom,ml:c.marginLeft,mr:c.marginRight,pl:c.paddingLeft,pr:c.paddingRight};};
 const h2=document.querySelector('#content-main .content-heading');
 const rowH=h2.closest('.row'), colH=h2.parentElement;
 const rowC=document.querySelector('#content-main .row-space');
 const col=rowC.children[0];
 const card=col.querySelector('.panel-cards');
 return {h2:cs(h2), colH:cs(colH), rowH:cs(rowH), rowC:cs(rowC), col:cs(col), card:cs(card),
   rowCbox:rowC.getBoundingClientRect().height, colbox:col.getBoundingClientRect().height};
}),null,1));
await b.close();
