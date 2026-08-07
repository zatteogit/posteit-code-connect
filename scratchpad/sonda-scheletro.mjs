import { chromium } from 'playwright-core';
import fs from 'fs';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const mapping=JSON.parse(fs.readFileSync('scratchpad/mappa-render.json','utf8'));
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1200,height:900}});
const out={}; const fails=[];
for(const [file,rel] of Object.entries(mapping)){
  const pg=await ctx.newPage();
  try{
    const r=await pg.goto('http://localhost:8077/'+file,{waitUntil:'domcontentloaded'});
    if(!r||!r.ok()) throw new Error('HTTP '+(r&&r.status()));
    await pg.waitForTimeout(150);
    out[rel]=await pg.evaluate(()=>{
      const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
      const cls=e=>e?(typeof e.className==='string'?e.className:''):null;
      return {
        bodyId: document.body.id, bodyCls: document.body.className,
        skip: qa('#skiplink a').map(a=>({t:a.textContent.replace(/\s+/g,' ').trim(),href:a.getAttribute('href')})),
        header: q('header')?{cls:cls(q('header')),stickyWrap:!!q('header .sticky-wrap'),sitesMenu:!!q('#content-sites-menu')}:null,
        main: q('main')?{id:q('main').id,tabindex:q('main').getAttribute('tabindex')}:null,
        contents: qa('main > .content, main > div.content').map(c=>({id:c.id,cls:cls(c),wraps:[...c.children].filter(x=>cls(x).includes('content-wrap')).length})),
        asides: qa('aside').map(a=>({label:a.getAttribute('aria-labelledby'),cls:cls(a),inner:[...a.querySelectorAll('.content')].map(c=>c.id||cls(c))})),
        offcanvasIds: qa('[id$="-side"], .offcanvas, [class*=offcanvas]').map(e=>e.id).filter(Boolean),
        footer: q('footer')?{id:q('footer').id,cls:cls(q('footer'))}:null,
        pills: qa('.main-pills-wrap').length,
        pillsIn: qa('#content-main .main-pills-wrap').length,
        wrapsInMain: q('#content-main')?[...q('#content-main').children].map(c=>cls(c)):null
      };
    });
  }catch(e){ fails.push([rel,String(e.message)]); }
  await pg.close();
}
await b.close();
fs.writeFileSync('scratchpad/scheletro.json',JSON.stringify(out,null,1));
console.log('misurate',Object.keys(out).length,'fallite',fails.length);
fails.forEach(f=>console.log('FALLITA',f[0],f[1]));
