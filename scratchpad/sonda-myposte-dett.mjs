import { chromium } from 'playwright-core';
import fs from 'fs';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const file=process.argv[2], sel=process.argv[3], depth=Number(process.argv[4]||6), idx=Number(process.argv[5]||0);
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1200,height:1000}});
const pg=await ctx.newPage();
await pg.goto('http://localhost:8077/'+file,{waitUntil:'load'});
await pg.waitForTimeout(400);
await pg.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('*').forEach(n=>{n.scrollLeft=0;n.scrollTop=0;});});
const r=await pg.evaluate(([sel,depth,idx])=>{
  const cls=e=>(typeof e.className==='string'?e.className:'');
  const txt=e=>{let s='';for(const n of e.childNodes) if(n.nodeType===3) s+=n.textContent; return s.replace(/\s+/g,' ').trim();};
  function walk(e,d){
    const cs=getComputedStyle(e), rc=e.getBoundingClientRect();
    const o={tag:e.tagName.toLowerCase()};
    if(e.id) o.id=e.id; const c=cls(e); if(c) o.cls=c;
    o.box=[Math.round(rc.x*10)/10,Math.round(rc.width*10)/10,Math.round(rc.height*10)/10];
    const t=txt(e); if(t) o.t=t.slice(0,180);
    if(e.tagName==='IMG') o.src=e.getAttribute('src');
    const u=e.tagName.toLowerCase()==='svg'?e.querySelector('use'):null; if(u) o.icon=(u.getAttribute('xlink:href')||u.getAttribute('href')||'').split('#')[1];
    if(cs.backgroundColor!=='rgba(0, 0, 0, 0)') o.bg=cs.backgroundColor;
    if(e.children.length){ if(d>0) o.k=[...e.children].map(x=>walk(x,d-1)); else o.more=e.children.length; }
    return o;
  }
  const els=[...document.querySelectorAll(sel)];
  return {n:els.length, node: els[idx]?walk(els[idx],depth):null};
},[sel,depth,idx]);
await b.close();
function show(o,ind,out){
  if(!o) return;
  let l='  '.repeat(ind)+o.tag+(o.id?'#'+o.id:'')+(o.cls?'.'+o.cls.split(/\s+/).join('.'):'');
  l+=` [x${o.box[0]} w${o.box[1]} h${o.box[2]}]`;
  if(o.t) l+=' «'+o.t+'»'; if(o.bg) l+=' bg='+o.bg; if(o.icon) l+=' icon='+o.icon; if(o.src) l+=' src='+o.src;
  out.push(l);
  (o.k||[]).forEach(k=>show(k,ind+1,out));
  if(o.more) out.push('  '.repeat(ind+1)+'… '+o.more+' figli');
}
const out=[]; show(r.node,0,out);
console.log('trovati',r.n); console.log(out.join('\n'));
