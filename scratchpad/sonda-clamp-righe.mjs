import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8979, slug='__clamp.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/home.shtml',slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const pg=await b.newPage({viewport:{width:768,height:1000},deviceScaleFactor:1});
await preparaPagina(pg);
await pg.goto('http://localhost:'+PORTA+'/'+slug,{waitUntil:'networkidle',timeout:60000});
const r=await pg.evaluate(()=>{
  const out=[];
  for (const p of document.querySelectorAll('main .cards-content p.line-clamp')) {
    const rr=p.getBoundingClientRect(); if(!rr.width) continue;
    const s=getComputedStyle(p);
    const rg=document.createRange(); rg.selectNodeContents(p);
    const rects=[...rg.getClientRects()].map(x=>({y:+x.top.toFixed(1), w:+x.width.toFixed(2)}));
    // larghezza del testo senza wrapping
    const probe=document.createElement('span');
    probe.style.cssText='position:absolute;white-space:pre;visibility:hidden';
    probe.style.font=s.font || (s.fontWeight+' '+s.fontSize+'/'+s.lineHeight+' '+s.fontFamily);
    probe.textContent=p.textContent.trim();
    document.body.appendChild(probe);
    const tot=+probe.getBoundingClientRect().width.toFixed(2);
    probe.textContent='affidabile per gestire le tue esigenze?';
    const r2=+probe.getBoundingClientRect().width.toFixed(2);
    probe.remove();
    out.push({y:+rr.top.toFixed(0), box:+rr.width.toFixed(2), padR:s.paddingRight, ta:s.textAlign,
      mh:s.maxHeight, righe:rects.length, rects, testo:p.textContent.trim().slice(0,90), tot, r2});
  }
  return out;
});
console.log(JSON.stringify(r,null,1).slice(0,3000));
await b.close(); srv.kill();
