import { chromium } from 'playwright-core'; import fs from 'fs';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const mapping=JSON.parse(fs.readFileSync('scratchpad/mappa-render.json','utf8'));
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const out=[]; const fails=[];
for(const w of [375,768,992,1200]){
  const ctx=await b.newContext({viewport:{width:w,height:900}});
  for(const [file,rel] of Object.entries(mapping)){
    const pg=await ctx.newPage();
    try{
      const r=await pg.goto('http://localhost:8077/'+file,{waitUntil:'domcontentloaded'});
      if(!r||!r.ok()) throw new Error('HTTP '+(r&&r.status()));
      await pg.waitForTimeout(120);
      const rows=await pg.evaluate(()=>{
        const cls=e=>typeof e.className==='string'?e.className:'';
        const res=[];
        const m=document.querySelector('main'); if(!m) return res;
        for(const c of m.children){
          if(!cls(c).split(' ').includes('content')) continue;
          const cs=getComputedStyle(c);
          const wraps=[...c.children].filter(x=>cls(x).includes('content-wrap')).map(x=>{
            const xs=getComputedStyle(x); const cont=x.querySelector(':scope > .container');
            return {cls:cls(x),pt:xs.paddingTop,pb:xs.paddingBottom,pl:xs.paddingLeft,pr:xs.paddingRight,mt:xs.marginTop,mb:xs.marginBottom,bg:xs.backgroundColor,bgi:xs.backgroundImage!=='none',
              cont:cont?{w:+cont.getBoundingClientRect().width.toFixed(1),pl:getComputedStyle(cont).paddingLeft,pr:getComputedStyle(cont).paddingRight}:null};
          });
          res.push({id:c.id,cls:cls(c),mt:cs.marginTop,mb:cs.marginBottom,pt:cs.paddingTop,pb:cs.paddingBottom,bg:cs.backgroundColor,nwrap:wraps.length,wraps});
        }
        return res;
      });
      out.push({page:rel,w,rows});
    }catch(e){fails.push([rel,w,String(e.message)]);}
    await pg.close();
  }
  await ctx.close();
}
await b.close();
fs.writeFileSync('scratchpad/content-blocchi.json',JSON.stringify(out));
console.log('misure',out.length,'fallite',fails.length); fails.forEach(f=>console.log('FALLITA',f));
