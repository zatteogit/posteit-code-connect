// Censimento dei valori letterali. Si incolla in use_figma premettendo
// `const PAGE_ID="…";`. Read-only. Una chiamata per page.
//
// I PREDICATI, e perche' sono cosi' (ognuno nasce da un errore misurato):
//
// 1. NON SI SCENDE DENTRO LE ISTANZE. Il contenuto di un'istanza viene dal suo
//    main, che va censito dove vive: contarlo qui gonfia il numero e attribuisce
//    il difetto alla page sbagliata. Fa eccezione il contenuto degli SLOT, che e'
//    autorato sul posto -> `INSTANCE` accende il flag, `SLOT` lo spegne.
//    Costo dell'errore: su Section, 5742 nodi su 7746 erano dentro istanze.
// 2. SI CONTA IL NODO, NON IL CAMPO. Raggio e stroke hanno quattro campi
//    disaggregati per nodo: contarli separatamente moltiplica per quattro
//    (`hero/intro` dava 576 raggi, cioe' 144 nodi).
// 3. IL LEGAME STA NEI NOMI DISAGGREGATI. `topLeftRadius`…`bottomRightRadius` e
//    `strokeTopWeight`…`strokeLeftWeight`, MAI `cornerRadius`/`strokeWeight`:
//    interrogare il nome aggregato conta come letterale ogni nodo gia' legato.
// 4. SI MISURA L'EFFETTIVO. Figma mette `strokeWeight = 1` di default su ogni
//    frame, `strokes` vuoto compreso -> lo stroke si conta solo se qualche tratto
//    e' visibile. Il raggio si conta solo se != 0.
// 5. IL PORTATORE DELLA TIPOGRAFIA E' LO STILE. Un TEXT con `textStyleId` non e'
//    letterale anche se i suoi numeri non sono legati.
// 6. IL COLORE HA DUE CARRIER. Si salta il nodo con `fillStyleId`/`strokeStyleId`
//    e il paint con `boundVariables.color`. Il legame sui fill sta sul PAINT.
// 7. `get(n,p)` con try/catch: `node.layoutGrids` SOLLEVA su un nodo SECTION
//    invece di rispondere `undefined`, e con lui ogni campo che quel tipo non ha.
//
// L'`owner` e' il component set piu' vicino risalendo, oppure `(sciolto)` per
// l'arredo della page: la distinzione conta quanto il conteggio, perche' un
// letterale in una main si propaga a ogni istanza e uno sciolto no.
figma.skipInvisibleInstanceChildren=false;
const page=await figma.getNodeByIdAsync(PAGE_ID);await figma.setCurrentPageAsync(page);
const get=(n,p)=>{try{return n[p];}catch(e){return undefined;}};
const bound=(n,f)=>{const bv=get(n,'boundVariables');return !!(bv&&bv[f]);};
const RAD=['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius'];
const STK=['strokeTopWeight','strokeRightWeight','strokeBottomWeight','strokeLeftWeight'];
const SPZ=['paddingLeft','paddingRight','paddingTop','paddingBottom','itemSpacing','counterAxisSpacing'];
const hx=c=>{const f=x=>{const v=Math.round(x*255).toString(16);return v.length<2?'0'+v:v;};return f(c.r)+f(c.g)+f(c.b);};
const C={colore:0,spaziatura:0,raggio:0,stroke:0,tipografia:0,morsetto:0};
const colori={},offend={},perTipo={};let nodi=0,contati=0;
function conta(cls,owner){C[cls]++;const k=owner+'|'+cls;offend[k]=(offend[k]||0)+1;}
function eat(node,inIst,owner){nodi++;const t=node.type;
  if(t==='INSTANCE')inIst=true; if(t==='SLOT')inIst=false;
  if(t==='COMPONENT_SET'||(t==='COMPONENT'&&node.parent&&node.parent.type!=='COMPONENT_SET'))owner=node.name;
  if(!inIst){contati++;
    for(const k of ['fills','strokes']){const arr=get(node,k);if(!Array.isArray(arr))continue;
      const sid=get(node,k==='fills'?'fillStyleId':'strokeStyleId');if(typeof sid==='string'&&sid!=='')continue;
      for(const p of arr){if(!p||p.visible===false||p.type!=='SOLID')continue;
        if(p.boundVariables&&p.boundVariables.color)continue;
        conta('colore',owner);colori[hx(p.color)]=(colori[hx(p.color)]||0)+1;perTipo[t]=(perTipo[t]||0)+1;}}
    const lm=get(node,'layoutMode');
    if(lm&&lm!=='NONE')for(const f of SPZ){const v=get(node,f);if(typeof v==='number'&&v!==0&&!bound(node,f)){conta('spaziatura',owner);break;}}
    for(const f of RAD){const v=get(node,f);if(typeof v==='number'&&v!==0&&!bound(node,f)){conta('raggio',owner);break;}}
    const st=get(node,'strokes');
    if(Array.isArray(st)&&st.some(s=>s&&s.visible!==false))
      for(const f of STK){const v=get(node,f);if(typeof v==='number'&&v!==0&&!bound(node,f)){conta('stroke',owner);break;}}
    if(t==='TEXT'){const s=get(node,'textStyleId');if(!(typeof s==='string'&&s!==''))conta('tipografia',owner);}
    for(const f of ['minWidth','maxWidth','minHeight','maxHeight']){const v=get(node,f);if(typeof v==='number'&&!bound(node,f)){conta('morsetto',owner);break;}}}
  const ch=get(node,'children');if(ch)for(const c of ch)eat(c,inIst,owner);}
for(const c of page.children)eat(c,false,'(sciolto)');
return {page:page.name,nodi,contati,classi:C,
  peggiori:Object.keys(offend).map(k=>[k,offend[k]]).sort((a,b)=>b[1]-a[1]).slice(0,16),
  perTipo, colori:Object.keys(colori).map(k=>[k,colori[k]]).sort((a,b)=>b[1]-a[1]).slice(0,14)};
