import { chromium } from 'playwright-core';
import fs from 'fs';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES={'appuntamenti-home':'__r00.html','hub-indice':'__r15.html','hub-scheda':'__r16.html',
 'posteid':'__r17.html','premium':'__r18.html','landing':'__r19.html',
 'serv-online-pagamenti':'__r27.html','serv-online-spedizioni':'__r28.html','milano-cortina':'__r37.html'};
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1334,height:1000}});
const out={};
for(const [nome,file] of Object.entries(PAGES)){
  const pg=await ctx.newPage();
  await pg.goto('http://localhost:8077/'+file,{waitUntil:'load'});
  await pg.waitForTimeout(400);
  await pg.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('*').forEach(n=>{n.scrollLeft=0;n.scrollTop=0;});});
  out[nome]=await pg.evaluate(()=>{
    const cls=e=>(typeof e.className==='string'?e.className:'');
    const R=e=>{const r=e.getBoundingClientRect();return {x:+r.x.toFixed(1),y:+(r.y+window.scrollY).toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)};};
    const t=e=>e?e.textContent.replace(/\s+/g,' ').trim():null;
    return [...document.querySelectorAll('main .panel.panel-cards, main .main-pills, main .campaign-alfa, main .panel-group-accordion, main .embed-responsive, main .social-bar-container, main .box-editable-area, main .content-heading, main .list-file, main .carousel-inner')].map(e=>({
      cls:cls(e).slice(0,70), tag:e.tagName, ...R(e),
      h3:t(e.querySelector('.cards-text-heading, h2, h3')) ,
      p:t(e.querySelector('.cards-content p, .panel-body p, p'))
    })).map(o=>({...o, h3:o.h3&&o.h3.slice(0,60), p:o.p&&o.p.slice(0,70)}));
  });
  await pg.close();
}
await b.close();
fs.writeFileSync('/home/user/posteit-code-connect/scratchpad/kit9-sezioni.json',JSON.stringify(out,null,1));
console.log('ok');
