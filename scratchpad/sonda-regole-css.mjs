import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8973, slug='__homepic3.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit/home.shtml',slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const pg=await b.newPage({viewport:{width:414,height:1000},deviceScaleFactor:1});
await preparaPagina(pg);
await pg.goto('http://localhost:'+PORTA+'/'+slug,{waitUntil:'networkidle',timeout:60000});
const cdp = await pg.context().newCDPSession(pg);
await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
const {root} = await cdp.send('DOM.getDocument', {depth:-1, pierce:true});
for (const [tag, sel] of [['PICTURE','main .panel-cards-picture .picture-wrap picture'],['IMG','main .panel-cards-picture .picture-wrap picture img']]) {
  const {nodeId} = await cdp.send('DOM.querySelector', {nodeId:root.nodeId, selector:sel});
  const m = await cdp.send('CSS.getMatchedStylesForNode', {nodeId});
  for (const r of m.matchedCSSRules||[]) {
    const t = r.rule.style.cssProperties.filter(p=>/^(height|width|top|bottom|position|transform|object-fit|max-height|max-width)$/.test(p.name));
    if (t.length) console.log(tag, r.rule.selectorList.text, '::', t.map(p=>p.name+':'+p.value).join('; '), '@', (r.rule.media||[]).map(x=>x.text).join(' & '));
  }
  const inl = await cdp.send('CSS.getInlineStylesForNode', {nodeId});
  if (inl.inlineStyle && inl.inlineStyle.cssText) console.log(tag,'INLINE ::', inl.inlineStyle.cssText);
}
await b.close(); srv.kill();
