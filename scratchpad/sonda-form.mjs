import { chromium } from 'playwright-core';
const EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES = ['form-01','form-privacy','form-02','form-esito-01','vol-01'];
const W = [1200, 1334];
const PROPS = ['display','position','width','height','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','backgroundColor','backgroundImage','color','fontSize','lineHeight','fontWeight','fontFamily','borderRadius','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','borderBottomColor','textAlign','textDecorationLine','boxShadow','gap','overflow'];

function ev(PROPS){
  const cs = (e)=>{ const c=getComputedStyle(e); const b=e.getBoundingClientRect();
    const o={box:[+b.x.toFixed(2),+b.y.toFixed(2),+b.width.toFixed(2),+b.height.toFixed(2)]};
    for(const p of PROPS) o[p]=c[p]; return o; };
  const res={};
  // 1. main's direct children (.content blocks)
  const main=document.querySelector('main#accessibility-anchor');
  res.mainBox = main? cs(main) : null;
  res.contents = main? [...main.children].map(c=>({
      tag:c.tagName, id:c.id, cls:c.className, ...cs(c),
      wraps: [...c.children].map(w=>({cls:w.className, ...cs(w),
        containers: [...w.children].map(k=>({cls:k.className, ...cs(k)}))}))
    })) : null;
  // 2. header + footer content blocks
  const hd=document.querySelector('header');
  res.header = hd? {cls:hd.className, ...cs(hd), blocks:[...hd.children].map(c=>({id:c.id,cls:c.className,...cs(c)}))} : null;
  const ft=document.querySelector('footer#footer');
  res.footer = ft? {cls:ft.className, ...cs(ft), blocks:[...ft.children].map(c=>({id:c.id,cls:c.className,...cs(c)}))} : null;
  // 3. selected inner elements
  const SEL={
    abstract:'#content-abstract .abstract', h1:'#content-abstract .abstract-heading h1',
    subtitle:'#content-abstract .abstract-subtitle',
    breadcrumbCol:'#content-abstract .breadcrumb', breadcrumbLi:'#content-abstract .breadcrumb li',
    stepper:'.stepper', stepperP:'.stepper p', progress:'.stepper .progress', progressBar:'.stepper .progress-bar',
    stepperCol:'#content-stepper .col-lg-10', stepperRow:'#content-stepper .row',
    mainCol:'#content-main .col-structure', mainDiv:'#content-main #main',
    boxAdvice:'.box-advice', boxHeading:'.box-advice .box-heading',
    pills0:'#content-main .main-pills', pillsWrap0:'#content-main .main-pills-wrap',
    areaHeading:'#content-main .area-heading',
    btnContainer:'#content-main .btn-container', btnPrimary:'#content-main .btn-primary',
    formGroup:'#content-main .form-group-abs', formControl:'#content-main .form-control',
    label:'#content-main .form-group-abs .control-label',
    outcomeCol:'#content-outcome .col-sm-10', outcomeH1:'#content-outcome h1', outcomeImg:'#content-outcome img',
    boxEdit:'#content-main .box-editable-area', listIcon:'.list-icon', listIconLi:'.list-icon li',
    boxRack:'.box-rack', formCheck:'.form-check', formCheckLabel:'.form-check label',
    panelGroup:'.panel-group-pills', panelPills:'.panel-pills', panelHeading:'.panel-heading',
    panelTitle:'.panel-title', panelBody:'.panel-body',
    abstractCart:'.abstract-cart', cartDetail:'.cart-detail', priceDetail:'.price-detail',
    inputGroup:'.input-group', inputGroupAddon:'.input-group-addon', note:'.note',
  };
  res.el={};
  for(const [k,s] of Object.entries(SEL)){ const e=document.querySelector(s); res.el[k]= e? {cls:e.className, txt:(e.textContent||'').trim().slice(0,80), ...cs(e)} : null; }
  // 4. all main-pills in content-main with their wrap children
  res.pills=[...document.querySelectorAll('main .main-pills')].map(p=>({cls:p.className, ...cs(p)}));
  res.areaHeadings=[...document.querySelectorAll('main .area-heading')].map(h=>({tag:h.tagName, txt:h.textContent.trim(), ...cs(h)}));
  res.buttons=[...document.querySelectorAll('main .btn')].map(b=>({cls:b.className, txt:b.textContent.trim().slice(0,40), ...cs(b)}));
  res.docH = document.documentElement.scrollHeight;
  return res;
}

const out={};
const b = await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
for(const p of PAGES){ out[p]={};
  for(const w of W){
    const ctx = await b.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
    const pg = await ctx.newPage();
    const resp = await pg.goto(`http://localhost:8077/__render_${p}.html`,{waitUntil:'networkidle'});
    if(!resp || !resp.ok()) throw new Error('PAGINA NON CARICATA '+p+' '+(resp&&resp.status()));
    await pg.waitForTimeout(500);
    await pg.evaluate(()=>{ window.scrollTo(0,0); document.querySelectorAll('*').forEach(n=>{n.scrollLeft=0;n.scrollTop=0;}); });
    out[p][w]= await pg.evaluate(ev, PROPS);
    if(w===1200){ await pg.screenshot({path:`/home/user/posteit-code-connect/scratchpad/kit-${p}-1200.png`, fullPage:true}); }
    await ctx.close();
  }
}
await b.close();
console.log(JSON.stringify(out));
