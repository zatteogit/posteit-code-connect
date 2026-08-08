import { chromium } from 'playwright-core';
import fs from 'fs';
const EXE='/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES={
 'appuntamenti-home':'__r00.html','hub-indice':'__r15.html','hub-scheda':'__r16.html',
 'posteid':'__r17.html','premium':'__r18.html','landing':'__r19.html',
 'serv-online-pagamenti':'__r27.html','serv-online-spedizioni':'__r28.html','milano-cortina':'__r37.html'
};
const W=Number(process.argv[2]||1334);
const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:W,height:1000}});
const out={}; const fails=[];
for(const [nome,file] of Object.entries(PAGES)){
  const pg=await ctx.newPage();
  try{
    const r=await pg.goto('http://localhost:8077/'+file,{waitUntil:'load'});
    if(!r||!r.ok()) throw new Error('HTTP '+(r&&r.status()));
    await pg.waitForTimeout(400);
    await pg.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('*').forEach(n=>{n.scrollLeft=0;n.scrollTop=0;});});
    out[nome]=await pg.evaluate(()=>{
      const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
      const cls=e=>e?(typeof e.className==='string'?e.className:''):'';
      const R=e=>{const r=e.getBoundingClientRect();return {x:+r.x.toFixed(2),y:+(r.y+window.scrollY).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)};};
      const bg=e=>{const c=getComputedStyle(e);return {bg:c.backgroundColor,bgi:c.backgroundImage==='none'?null:c.backgroundImage.slice(0,120)};};
      const txt=e=>e?e.textContent.replace(/\s+/g,' ').trim():null;
      const blocchi=qa('main > .content').map(c=>({
        id:c.id||null, cls:cls(c), ...R(c), ...bg(c),
        wraps:[...c.children].filter(x=>cls(x).includes('content-wrap')).map(w=>({
          cls:cls(w), ...R(w), ...bg(w),
          container:(()=>{const k=w.querySelector('.container');return k?{...R(k)}:null;})(),
          pills:[...w.querySelectorAll('.main-pills-wrap')].map(p=>({cls:cls(p.firstElementChild||p),...R(p),
             h2:txt(p.querySelector('h2, .main-pills-title, .h2')),
             cols:[...(p.closest('.row')?p.closest('.row').children:[])].map(c2=>cls(c2))})),
          rows:[...w.querySelectorAll(':scope .container > .row')].map(rw=>({cols:[...rw.children].map(c2=>({cls:cls(c2),...R(c2)}))}))
        })),
        h1:txt(c.querySelector('h1')), h2:[...c.querySelectorAll('h2')].map(h=>txt(h)).slice(0,4),
        sub:txt(c.querySelector('.abstract-subtitle'))
      }));
      return {
        vw:window.innerWidth,
        header:(()=>{const h=q('header');return h?{...R(h),cls:cls(h)}:null;})(),
        fedbar:(()=>{const f=q('#content-fedbar');return f?{cls:cls(f),...R(f),disp:getComputedStyle(f).display}:null;})(),
        navbarLogo:(()=>{const l=q('#logo');return l?{...R(l)}:null;})(),
        main:(()=>{const m=q('main');return m?{...R(m)}:null;})(),
        blocchi,
        footer:(()=>{const f=q('footer');return f?{...R(f)}:null;})(),
        footerRows:qa('footer .content').map(c=>({id:c.id||null,cls:cls(c),...R(c),...bg(c)})),
        doc:{h:document.documentElement.scrollHeight}
      };
    });
  }catch(e){ fails.push([nome,String(e.message)]); }
  await pg.close();
}
await b.close();
fs.writeFileSync(`/home/user/posteit-code-connect/scratchpad/kit9-${W}.json`,JSON.stringify(out,null,1));
console.log('misurate',Object.keys(out).length,'fallite',fails.length);
fails.forEach(f=>console.log('FALLITA',f[0],f[1]));
