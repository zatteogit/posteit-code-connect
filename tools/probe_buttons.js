// Misura dal DOM OGNI bottone renderizzato in un gruppo di pagine di produzione,
// e ne scompone la larghezza: padding + bordo + [icona + gap] + testo.
// E' lo strumento con cui e' stato stabilito il contratto dei bottoni del kit
// (31/07, 74 bottoni su 4 pagine): senza icona la larghezza e' esattamente
// 2*padding + 2*bordo + testo, delta 0.00 su ogni taglia; con icona si
// aggiungono icona 24 + gap 4. V. ELIMINAZIONI.md, nono atto.
//
// La larghezza del solo testo si prende con un Range sul nodo di testo: il
// bounding box del bottone comprende padding e icona, e sommare a occhio
// porta a diagnosi sbagliate.
//
// Prerequisiti: server del kit su :8077 con le pagine inlinate
// (tools/ssi_inline.py), playwright-core in una dir di lavoro FUORI dal repo.
const { chromium } = require('playwright-core');
const fs = require('fs');
const exec = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES = ['__render_myposte.html','__render_cerca.html','__render_posteid.html','__render_form01.html'];
(async()=>{
 const b=await chromium.launch({executablePath:exec,args:['--no-sandbox']});
 const res={};
 for (const width of [1200,375]) {
  const ctx=await b.newContext({viewport:{width,height:1000}});
  const p=await ctx.newPage();
  const W=res[width]={};
  for (const f of PAGES) {
   await p.goto('http://localhost:8077/'+f,{waitUntil:'networkidle'}).catch(()=>{});
   await p.waitForTimeout(600);
   W[f]=await p.evaluate(()=>{
    const out=[];
    for (const el of document.querySelectorAll('.btn')) {
     const r=el.getBoundingClientRect();
     if (r.width===0) continue;
     const cs=getComputedStyle(el);
     // testo diretto e icona
     const icon=el.querySelector('.icon, svg');
     const ir=icon?icon.getBoundingClientRect():null;
     // misura il solo testo con un Range
     let tw=null, tx=null;
     const tn=[...el.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());
     if (tn.length){ const rg=document.createRange(); rg.selectNodeContents(el);
       // range sul primo nodo di testo non vuoto
       rg.setStart(tn[0],0); rg.setEnd(tn[0],tn[0].textContent.length);
       const rr=rg.getBoundingClientRect(); tw=+rr.width.toFixed(2); tx=+rr.x.toFixed(2); }
     else { const sp=el.querySelector('span:not(.icon)');
       if (sp){ const rr=sp.getBoundingClientRect(); tw=+rr.width.toFixed(2); tx=+rr.x.toFixed(2); } }
     out.push({ cls: el.className, tag: el.tagName.toLowerCase(),
       txt: el.textContent.trim().slice(0,34),
       w:+r.width.toFixed(2), h:+r.height.toFixed(2), x:+r.x.toFixed(2),
       pad:`${cs.paddingTop}/${cs.paddingRight}/${cs.paddingBottom}/${cs.paddingLeft}`,
       border:cs.borderWidth, fs:cs.fontSize, lh:cs.lineHeight, fw:cs.fontWeight,
       gap:cs.gap, display:cs.display,
       icon: ir?{w:+ir.width.toFixed(2),x:+ir.x.toFixed(2),right:+(ir.x+ir.width).toFixed(2)}:null,
       testo: tw!==null?{w:tw,x:tx}:null });
    }
    return out;
   });
  }
  await ctx.close();
 }
 fs.writeFileSync(__dirname+'/out/buttons.json',JSON.stringify(res,null,1));
 console.log('done');
 await b.close();
})();
