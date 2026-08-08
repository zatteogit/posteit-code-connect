import { chromium } from 'playwright-core';
import fs from 'fs';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES={
 'appuntamenti-home':'__r00.html','hub-indice':'__r15.html','hub-scheda':'__r16.html',
 'posteid':'__r17.html','premium':'__r18.html','landing':'__r19.html',
 'serv-online-pagamenti':'__r27.html','serv-online-spedizioni':'__r28.html','milano-cortina':'__r37.html'
};
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1334,height:1000}});
const out={};
for(const [nome,file] of Object.entries(PAGES)){
  const pg=await ctx.newPage();
  await pg.goto('http://localhost:8077/'+file,{waitUntil:'load'});
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('*').forEach(n=>{n.scrollLeft=0;n.scrollTop=0;});});
  out[nome]=await pg.evaluate(()=>{
    const cls=e=>e?(typeof e.className==='string'?e.className:''):'';
    const R=e=>{const r=e.getBoundingClientRect();return {y:+(r.y+window.scrollY).toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)};};
    const t=e=>e?e.textContent.replace(/\s+/g,' ').trim():null;
    // descend a wrap, describing the meaningful nodes
    function descr(el, depth){
      if(depth>4) return null;
      const kids=[...el.children];
      return kids.map(k=>{
        const c=cls(k);
        const o={cls:c, ...R(k)};
        if(k.tagName==='H1'||k.tagName==='H2'||k.tagName==='H3'||k.tagName==='H4') { o.tag=k.tagName; o.txt=t(k); return o; }
        if(k.matches('a.btn,button.btn')) { o.tag='BTN'; o.txt=t(k); return o; }
        if(k.matches('p,span,li') && !k.querySelector('div,section,ul,ol')) { o.tag=k.tagName; o.txt=t(k).slice(0,160); return o; }
        if(k.matches('img')) { o.tag='IMG'; o.src=k.getAttribute('src'); return o; }
        if(k.matches('iframe')) { o.tag='IFRAME'; o.src=(k.getAttribute('src')||'').slice(0,80); return o; }
        const sub=descr(k,depth+1);
        if(sub && sub.length) o.k=sub;
        return o;
      });
    }
    return [...document.querySelectorAll('main > .content')].map(c=>({
      id:c.id||null, cls:cls(c), ...R(c),
      k: descr(c,0)
    }));
  });
  await pg.close();
}
await b.close();
fs.writeFileSync('/home/user/posteit-code-connect/scratchpad/kit9-dettaglio.json',JSON.stringify(out,null,1));
console.log('ok', Object.keys(out).length);
