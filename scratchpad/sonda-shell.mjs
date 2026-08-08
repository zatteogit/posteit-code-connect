import { chromium } from 'playwright-core';
const EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES = ['__render_home.html','__render_scheda.html','__render_login.html','__render_form01.html','__render_myposte.html','__render_esito.html','__render_cerca.html','__render_gamma.html'];
const W = [375,768,992,1200];
const PROPS = ['display','position','width','height','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginBottom','backgroundColor','backgroundImage','color','fontSize','lineHeight','fontWeight','zIndex','top','left','borderRadius','borderTopWidth','borderBottomWidth','borderTopColor','textDecorationLine','clip','overflow','outlineWidth','outlineColor','outlineStyle'];
const SEL = {
  skiplink:'#skiplink', skiplinkUl:'#skiplink ul', skipA:'#skiplink a.skip-link',
  main:'main#accessibility-anchor',
  headerSticky:'header.sticky', stickyWrap:'header .sticky-wrap',
  sitesMenu:'#content-sites-menu',
  abstract:'#content-abstract', abstractWrap:'#content-abstract > .content-wrap', abstractCont:'#content-abstract .container',
  abstractHero:'#content-abstract-hero',
  filter:'#content-filter',
  contentMain:'#content-main', mainWrap:'#content-main > .content-wrap', mainCont:'#content-main > .content-wrap > .container',
  aside:'aside', sidebarAss:'.content-sidebar-assistenza',
  footer:'footer#footer',
  body:'body'
};
const out={};
const b = await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
for(const p of PAGES){ out[p]={};
  for(const w of W){
    const ctx = await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:1});
    const pg = await ctx.newPage();
    const resp = await pg.goto(`http://localhost:8077/${p}`,{waitUntil:'networkidle'});
    if(!resp || !resp.ok()) throw new Error('PAGINA NON CARICATA '+p+' '+(resp&&resp.status()));
    await pg.waitForTimeout(400);
    const r = await pg.evaluate(({SEL,PROPS})=>{
      const res={};
      for(const [k,s] of Object.entries(SEL)){
        const e=document.querySelector(s);
        if(!e){res[k]=null;continue;}
        const cs=getComputedStyle(e); const bb=e.getBoundingClientRect();
        const o={box:[+bb.x.toFixed(2),+bb.y.toFixed(2),+bb.width.toFixed(2),+bb.height.toFixed(2)]};
        for(const pr of PROPS) o[pr]=cs[pr];
        res[k]=o;
      }
      // skip link focused
      const a=document.querySelector('#skiplink a.skip-link');
      if(a){ a.focus(); const cs=getComputedStyle(a); const bb=a.getBoundingClientRect();
        res.skipAFocused={box:[+bb.x.toFixed(2),+bb.y.toFixed(2),+bb.width.toFixed(2),+bb.height.toFixed(2)],text:a.textContent.trim()};
        for(const pr of PROPS) res.skipAFocused[pr]=cs[pr];
        a.blur(); }
      // count of skip links + their text
      res.skipLinks=[...document.querySelectorAll('#skiplink a')].map(x=>x.textContent.trim());
      // content-wrap children of content-main
      const cm=document.querySelector('#content-main');
      res.contentMainWraps = cm? [...cm.children].map(c=>({cls:c.className,h:+c.getBoundingClientRect().height.toFixed(2),bg:getComputedStyle(c).backgroundColor})) : null;
      // asides
      res.asides=[...document.querySelectorAll('aside')].map(a=>({label:a.getAttribute('aria-labelledby'),cls:a.className,children:[...a.children].map(c=>c.className)}));
      // main-pills sections in content-main
      res.pills=[...document.querySelectorAll('#content-main .main-pills-wrap')].length;
      return res;
    },{SEL,PROPS});
    out[p][w]=r;
    await ctx.close();
  }
}
await b.close();
console.log(JSON.stringify(out));
