// La striscia `.scroll-content-x > ul.list-inline-basic > li > a.link-lever`:
// scatola del wrapper, della ul, di ogni li e di ogni <a>, piu' i valori
// calcolati che decidono la geometria (padding, margini, corpo, raggio).
import { chromium as _c } from 'playwright-core';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, unlinkSync } from 'node:fs';
import { extname, join } from 'node:path';
import { trovaChromium } from '../../tools/gate/chromium.mjs';
import { preparaPagina, attendiImmagini } from '../../tools/gate/eager.mjs';
const ROOT='kit_posteit_current';
const PAG = (process.env.PAG || 'brand:/pages/posteit/brand.shtml').split(',').map(s=>s.split(':'));
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const srv=createServer((req,res)=>{const p=join(ROOT,decodeURIComponent(req.url.split('?')[0]));
 if(!existsSync(p)||p.endsWith('/')){res.writeHead(404);return res.end();}
 res.writeHead(200,{'Content-Type':MIME[extname(p)]||'application/octet-stream'});res.end(readFileSync(p));});
await new Promise(r=>srv.listen(0,r)); const port=srv.address().port;
const br=await _c.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const out={};
for (const [slug, path] of PAG) {
  const OUT=`__sonda_lever_${slug.replace(/\W/g,'')}.html`;
  execSync(`python3 tools/ssi_inline.py ${path} ${OUT}`, {stdio:'ignore'});
  out[slug]={};
  for (const w of (process.env.BANDE||'414,768,1024,1334').split(',').map(Number)) {
    const ctx=await br.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
    const pg=await ctx.newPage(); await preparaPagina(pg);
    await pg.goto(`http://127.0.0.1:${port}/${OUT}`,{waitUntil:'load'}); await attendiImmagini(pg);
    out[slug][w]=await pg.evaluate(()=>{
      const R=n=>n==null?null:+n.toFixed(2);
      const a0=document.querySelector('a.link-lever'); if(!a0) return null;
      let ul=a0.closest('ul'); let wrap=ul.parentElement;
      const B=n=>{const b=n.getBoundingClientRect();return {x:R(b.x),y:R(b.y),w:R(b.width),h:R(b.height)};};
      const cs=n=>{const c=getComputedStyle(n);return{
        pad:[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].join('/'),
        mar:[c.marginTop,c.marginRight,c.marginBottom,c.marginLeft].join('/'),
        font:c.fontSize+'/'+c.lineHeight+' '+c.fontWeight, col:c.color, bg:c.backgroundColor,
        rad:c.borderRadius, bord:c.borderWidth+' '+c.borderColor, disp:c.display, ta:c.textAlign,
        ov:c.overflowX, ws:c.whiteSpace};};
      const lis=[...ul.children];
      const cw=getComputedStyle(wrap), cu=getComputedStyle(ul);
      return {wrapCls:wrap.className,
        wrap:{...B(wrap), ...cs(wrap), sw:wrap.scrollWidth, cw:wrap.clientWidth, sl:wrap.scrollLeft, jc:cw.justifyContent, dsp:cw.display},
        ulExtra:{jc:cu.justifyContent, fw:cu.flexWrap, sw:ul.scrollWidth, cw:ul.clientWidth},
        nonno:{cls:wrap.parentElement.className, ...B(wrap.parentElement)},
        ul:{cls:ul.className, ...B(ul), ...cs(ul)},
        li: lis.map(li=>({cls:li.className, ...B(li), ...cs(li)})),
        a: lis.map(li=>{const a=li.querySelector('a'); return a?{cls:a.className, testo:a.textContent.trim(), ...B(a), ...cs(a)}:null;})};
    });
    await ctx.close();
  }
  try{unlinkSync(join(ROOT,OUT));}catch{}
}
await br.close(); srv.close();
console.log(JSON.stringify(out,null,1));
