import { chromium } from 'playwright-core';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1334,height:1000}});
async function m(file, sel){
  const pg=await ctx.newPage();
  await pg.goto('http://localhost:8077/'+file,{waitUntil:'load'});
  await pg.waitForTimeout(300);
  const r = await pg.evaluate((sel)=>{
    const out={};
    for(const [k,s] of Object.entries(sel)){
      const e=document.querySelector(s);
      if(!e){out[k]=null;continue;}
      const c=getComputedStyle(e), r=e.getBoundingClientRect();
      out[k]={fs:c.fontSize,lh:c.lineHeight,fw:c.fontWeight,color:c.color,mt:c.marginTop,mb:c.marginBottom,w:+r.width.toFixed(1),h:+r.height.toFixed(1),txt:e.textContent.replace(/\s+/g,' ').trim().slice(0,40)};
    }
    return out;
  }, sel);
  await pg.close();
  return r;
}
console.log('hub-scheda', JSON.stringify(await m('__r16.html',{
  h2:'#content-main .box-editable-area h2', kind:'#content-main .kind', p:'#content-main .box-editable-area p',
  pills:'#content-main .main-pills', box:'#content-main .box-editable-area'}),null,1));
console.log('hub-indice', JSON.stringify(await m('__r15.html',{
  lever:'.link-lever', scroll:'.scroll-content-x', h2:'#content-main .content-heading'}),null,1));
console.log('pagamenti pills-default', JSON.stringify(await m('__r27.html',{
  pills:'main .content:last-of-type .main-pills', h2:'main .content:last-of-type .main-pills h2', acc:'.panel-group-accordion'}),null,1));
await b.close();
