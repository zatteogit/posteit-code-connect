import { spawn, execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { trovaChromium } from '/home/user/posteit-code-connect/tools/gate/chromium.mjs';
import { preparaPagina } from '/home/user/posteit-code-connect/tools/gate/eager.mjs';
const ROOT='/home/user/posteit-code-connect', KIT=join(ROOT,'kit_posteit_current');
const PORTA=8974;
const slug='__sonda_posteid_margin.html';
execFileSync('python3',[join(ROOT,'tools','ssi_inline.py'),'/pages/posteit-area/iniziative/posteid/posteid.shtml',slug],{cwd:ROOT});
const srv=spawn('python3',['-m','http.server',String(PORTA)],{cwd:KIT,stdio:'ignore'});
await new Promise(r=>setTimeout(r,900));
const {chromium}=await import('playwright-core');
const b=await chromium.launch({executablePath:trovaChromium(),args:['--no-sandbox']});
const pg=await b.newPage({viewport:{width:1024,height:1200},deviceScaleFactor:1});
await preparaPagina(pg);
await pg.goto('http://localhost:'+PORTA+'/'+slug,{waitUntil:'networkidle',timeout:60000});
// forza apertura dell'accordion, come nella sonda_dom
await pg.evaluate(() => {
  const el = document.getElementById('collapseUno');
  el.classList.add('in'); el.classList.remove('collapse'); el.setAttribute('aria-expanded','true');
});
const check = await pg.evaluate(() => {
  const els = [...document.querySelectorAll('.panel-tile-spid')];
  return els.map(e => {
    const r = e.getBoundingClientRect();
    const s = getComputedStyle(e);
    return { w: r.width, h: r.height, mt: s.marginTop, mb: s.marginBottom };
  });
});
console.log('CHECK (evaluate diretto, stesso momento del CDP):', JSON.stringify(check, null, 1));
const cdp = await pg.context().newCDPSession(pg);
await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
const {root} = await cdp.send('DOM.getDocument', {depth:-1, pierce:true});
const {nodeIds} = await cdp.send('DOM.querySelectorAll', {nodeId:root.nodeId, selector:'.panel-tile-spid'});
const nodeId = nodeIds[1]; // il SECONDO — quello con margin-top misurato 24/32, non il primo (che e' :first-child)
if (!nodeId) { console.log('NESSUN NODO'); process.exit(1); }
const m = await cdp.send('CSS.getMatchedStylesForNode', {nodeId});
console.log('--- regole che toccano margin* sul nodo .panel-tile-spid ---');
for (const r of m.matchedCSSRules||[]) {
  const t = r.rule.style.cssProperties.filter(p=>/^margin/.test(p.name));
  if (t.length) console.log(r.rule.selectorList.text, '::', t.map(p=>(p.disabled?'[DISABLED] ':'')+p.name+':'+p.value).join('; '), '@', (r.rule.media||[]).map(x=>x.text).join(' & '), r.rule.styleSheetId ? '' : '');
}
console.log('--- inherited (antenati) ---');
for (const inh of m.inherited||[]) {
  for (const r of inh.matchedCSSRules||[]) {
    const t = r.rule.style.cssProperties.filter(p=>/^margin/.test(p.name));
    if (t.length) console.log('  [ancestor]', r.rule.selectorList.text, '::', t.map(p=>p.name+':'+p.value).join('; '));
  }
}
console.log('--- inline style ---');
const inl = await cdp.send('CSS.getInlineStylesForNode', {nodeId});
console.log(inl.inlineStyle && inl.inlineStyle.cssText);
console.log('--- computed style (margin*) ---');
const comp = await cdp.send('CSS.getComputedStyleForNode', {nodeId});
for (const c of comp.computedStyle) if (/^margin/.test(c.name)) console.log(c.name, c.value);
await b.close(); srv.kill();
