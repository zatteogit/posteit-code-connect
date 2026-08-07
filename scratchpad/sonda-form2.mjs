import { chromium } from 'playwright-core';
const EXE = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const PAGES = ['form-01','form-privacy','form-02','form-esito-01','vol-01'];
const W = [375,768,992,1200];
const PROPS = ['display','width','height','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','backgroundColor','color','fontSize','lineHeight','fontWeight','borderRadius','borderTopWidth','borderBottomWidth','borderLeftWidth','borderTopColor','borderLeftColor','textAlign','boxShadow','flexDirection','justifyContent','alignItems'];
function ev(PROPS){
  const cs = (e)=>{ const c=getComputedStyle(e); const b=e.getBoundingClientRect();
    const o={box:[+b.x.toFixed(2),+b.y.toFixed(2),+b.width.toFixed(2),+b.height.toFixed(2)]};
    for(const p of PROPS) o[p]=c[p]; return o; };
  const all=(s)=>[...document.querySelectorAll(s)].map(e=>({cls:e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className, tag:e.tagName, txt:(e.textContent||'').trim().slice(0,50), ...cs(e)}));
  return {
    boxAdvice: all('.box-advice'),
    boxHeading: all('.box-advice .box-heading'),
    boxRow: all('.box-advice .box-heading > .row'),
    boxIcon: all('.box-advice .icon-round'),
    boxCols: all('.box-advice .box-heading > .row > div'),
    pills: all('main .main-pills'),
    pillsWrap: all('main .main-pills-wrap'),
    areaHeading: all('main .area-heading'),
    btnContainer: all('main .btn-container'),
    btn: all('main .btn'),
    formGroup: all('main .form-group-abs'),
    control: all('main .form-control'),
    ctrlLabel: all('main .form-group-abs > .control-label'),
    colSm6: all('main .main-pills .col-sm-6'),
    colSm4: all('main .main-pills .col-sm-4'),
    boxEdit: all('main .box-editable-area'),
    listIconLi: all('.list-icon li'),
    boxRack: all('.box-rack'),
    listFile: all('.list-file'),
    listFileLi: all('.list-file li'),
    formCheck: all('.form-check'),
    formCheckLabel: all('.form-check > label'),
    formGroupPlain: all('.form-group.m-0'),
    formRelative: all('.form-relative'),
    panelGroup: all('.panel-group-pills'),
    panel: all('.panel-pills'),
    panelHeading: all('.panel-heading'),
    panelTitle: all('.panel-title'),
    accordionToggle: all('.accordion-toggle'),
    pillsWrapAcc: all('.pills-wrap-accordion'),
    panelBody: all('.panel-body'),
    panelCollapse: all('.panel-collapse'),
    abstractWrap: all('.abstract-wrap'),
    abstractCart: all('.abstract-cart'),
    advSpec: all('.abstract-cart .advantage-detail-spec'),
    priceInfo: all('.price-info'), priceDetail: all('.price-detail'),
    prevOffer: all('.previous-offer'),
    cartPromo: all('.cart-promoimg'),
    cartDetail: all('.cart-detail'),
    fsExtrasmall: all('.fs-extrasmall'),
    inputGroup: all('.input-group'), addon: all('.input-group-addon'), note: all('.note'),
    listCheck: all('.list-check li'),
    h3: all('main h3'), h2: all('main h2'), p: all('main #content-main p').slice(0,6),
    outcomeWrap: all('#content-outcome .main-pills-wrap'),
    outcomeInner: all('#content-outcome .text-xs-center > *'),
    outcomeBox: all('#content-outcome .box-editable-area'),
    outcomeRow: all('#content-outcome .row'),
  };
}
const out={};
const b = await chromium.launch({executablePath:EXE,args:['--no-sandbox']});
for(const p of PAGES){ out[p]={};
  for(const w of W){
    const ctx = await b.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1});
    const pg = await ctx.newPage();
    const r = await pg.goto(`http://localhost:8077/__render_${p}.html`,{waitUntil:'networkidle'});
    if(!r||!r.ok()) throw new Error('KO '+p);
    await pg.waitForTimeout(400);
    await pg.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('*').forEach(n=>{n.scrollLeft=0;n.scrollTop=0;});});
    out[p][w]= await pg.evaluate(ev, PROPS);
    await ctx.close();
  }
}
await b.close();
console.log(JSON.stringify(out));
