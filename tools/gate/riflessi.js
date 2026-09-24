// Riflessi di un nodo di main nelle istanze (24/09, giro 412). Read-only.
// Un sottolivello d'istanza ha id `I<istanza>;…;<id della main>`: l'ultimo segmento E' il nodo
// della main, quindi i riflessi si trovano per suffisso, a qualunque profondita' e dentro gli SLOT,
// senza passare da `getInstancesAsync` (che sbaglia in tutti e due i versi, CLAUDE.md).
// Uso: prima di legare/stilare un campo su una main, si fotografano i valori dei riflessi; un
// riflesso con un valore diverso dalla main e' un override che la scrittura cancellerebbe.
// `const PAGE_ID='…', PART=0, NPARTS=1, TAG='pre'|'post';` e la tabella T id → campi.
// PAGE_ID, PART, NPARTS, TAG premessi. Censisce i riflessi (sublayer d'istanza) dei nodi bersaglio e i valori dei campi.
figma.skipInvisibleInstanceChildren=false;
const T={'16908:103':['maxWidth'],'10725:165':['itemSpacing'],'18027:50':['paddingTop','paddingBottom'],'18027:57':['paddingTop','paddingBottom'],'18087:4915':['itemSpacing'],'18087:4871':['itemSpacing','paddingLeft','paddingRight'],'18087:4893':['itemSpacing','paddingLeft','paddingRight']};
const page=await figma.getNodeByIdAsync(PAGE_ID);await figma.setCurrentPageAsync(page);
const get=(n,p)=>{try{return n[p];}catch(e){return undefined;}};
const agg={};let nodi=0;
function eat(n){nodi++;const id=n.id;const last=id.includes(';')?id.slice(id.lastIndexOf(';')+1):id;
 if(T[last]){for(const f of T[last]){const k=last+'.'+f+'='+get(n,f);agg[k]=(agg[k]||0)+1;}}
 const ch=get(n,'children');if(ch)for(const c of ch)eat(c);}
let roots=[];
if(NPARTS>1){for(const s of page.children){const ch=get(s,'children');if(ch)roots.push(...ch);else roots.push(s);} roots=roots.filter((_,i)=>i%NPARTS===PART);} else roots=[...page.children];
for(const r of roots)eat(r);
figma.root.setSharedPluginData('pulizia','r_'+TAG+'_'+PAGE_ID.replace(':','_')+'_'+PART,JSON.stringify(agg));
return {page:page.name,part:PART,nodi,agg};
