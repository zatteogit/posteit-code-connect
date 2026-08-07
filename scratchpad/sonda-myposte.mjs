import { chromium } from 'playwright-core';
import fs from 'fs';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES={
  'index':'__r25.html','profilo':'__r26.html','bacheca':'__r22.html',
  'bacheca-messaggio':'__r21.html','conti':'__r24.html','carte':'__r23.html'
};
const W = Number(process.argv[2]||1200);
const DEPTH = Number(process.argv[3]||6);
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:W,height:1000}});
const out={};
for(const [name,file] of Object.entries(PAGES)){
  const pg=await ctx.newPage();
  const r=await pg.goto('http://localhost:8077/'+file,{waitUntil:'load'});
  if(!r||!r.ok()) throw new Error(name+' HTTP '+(r&&r.status()));
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{ window.scrollTo(0,0);
    document.querySelectorAll('*').forEach(n=>{n.scrollLeft=0;n.scrollTop=0;}); });
  out[name]=await pg.evaluate((DEPTH)=>{
    const cls=e=>(typeof e.className==='string'?e.className:'');
    const txt=e=>{
      // direct text only
      let s='';
      for(const n of e.childNodes) if(n.nodeType===3) s+=n.textContent;
      return s.replace(/\s+/g,' ').trim();
    };
    function walk(e,d){
      const cs=getComputedStyle(e), rc=e.getBoundingClientRect();
      const o={tag:e.tagName.toLowerCase()};
      if(e.id) o.id=e.id;
      const c=cls(e); if(c) o.cls=c;
      o.box=[Math.round(rc.x*100)/100,Math.round(rc.width*100)/100,Math.round(rc.height*100)/100];
      const t=txt(e); if(t) o.t=t.slice(0,160);
      if(e.tagName==='IMG') o.src=e.getAttribute('src');
      if(e.tagName==='SVG'||e.tagName==='svg'){ const u=e.querySelector('use'); if(u) o.icon=u.getAttribute('xlink:href')||u.getAttribute('href'); }
      if(cs.backgroundColor!=='rgba(0, 0, 0, 0)') o.bg=cs.backgroundColor;
      if(cs.backgroundImage!=='none') o.bgi=cs.backgroundImage.slice(0,90);
      const pad=[cs.paddingTop,cs.paddingRight,cs.paddingBottom,cs.paddingLeft].map(v=>parseFloat(v));
      if(pad.some(v=>v)) o.pad=pad;
      const mar=[cs.marginTop,cs.marginRight,cs.marginBottom,cs.marginLeft].map(v=>parseFloat(v));
      if(mar.some(v=>v)) o.mar=mar;
      if(d>0 && e.children.length) o.k=[...e.children].map(x=>walk(x,d-1));
      else if(e.children.length) o.more=e.children.length;
      return o;
    }
    const main=document.querySelector('main');
    return {
      contents:[...main.children].map(c=>walk(c,DEPTH)),
      mainBox:[main.getBoundingClientRect().width,main.getBoundingClientRect().height]
    };
  },DEPTH);
  await pg.close();
}
await b.close();
fs.writeFileSync(`scratchpad/myposte-${W}.json`,JSON.stringify(out,null,1));
console.log('ok', Object.keys(out).join(','), fs.statSync(`scratchpad/myposte-${W}.json`).size);
