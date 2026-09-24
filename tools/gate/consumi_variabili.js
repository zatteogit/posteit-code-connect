// Censimento dei CONSUMATORI delle variabili, sui carrier di NODO (24/09, giro 412).
// Si incolla in `use_figma` premettendo `const PAGE_ID='…', PART=0, NPARTS=1;` — una chiamata per
// page; `Pages` va in sei parti interlacciate (NPARTS=6), una per chiamata, in parallelo.
// Accumula gli id legati in `figma.root` (shared plugin data, namespace `pulizia`), cosi' il join
// non si ricuce a mano. Il join (alias fra variabili + stili + queste chiavi, con la chiusura
// transitiva degli alias) si fa in una chiamata sola; a fine giro le chiavi si CANCELLANO.
//
// Carrier letti: `boundVariables` del nodo, paint (fills/strokes, stop dei gradienti, segmenti di
// testo misto), effetti, layout grid, `componentProperties` d'istanza (il quarto carrier, l'alias
// su property). ⚠ Si scende DENTRO le istanze, con `skipInvisibleInstanceChildren = false`: i
// riflessi possono inventare legami (CLAUDE.md), ma per un elenco di cose da CANCELLARE quello e'
// il verso sicuro — un falso vivo salva una variabile, un falso morto la cancellerebbe.
//
// Perimetro misurato il 24/09: 183 062 nodi su 17 page, 142 709 dei quali su `Pages`.
// const PAGE_ID, PART, NPARTS premessi
figma.skipInvisibleInstanceChildren=false;
const page=await figma.getNodeByIdAsync(PAGE_ID);await figma.setCurrentPageAsync(page);
const ids=new Set();let nodi=0;
const get=(n,p)=>{try{return n[p];}catch(e){return undefined;}};
function ext(o,d){if(!o||d>6)return;if(Array.isArray(o)){for(const x of o)ext(x,d+1);return;}
 if(typeof o==='object'){if(o.type==='VARIABLE_ALIAS'&&o.id){ids.add(o.id);return;}for(const k in o)ext(o[k],d+1);}}
function eat(n){nodi++;
 ext(get(n,'boundVariables'),0);
 for(const k of ['fills','strokes']){const a=get(n,k);if(Array.isArray(a))for(const p of a){ext(p.boundVariables,0);if(p.gradientStops)ext(p.gradientStops.map(s=>s.boundVariables),0);}
   else if(a===figma.mixed&&n.type==='TEXT'){try{for(const s of n.getStyledTextSegments(['fills']))for(const p of s.fills)ext(p.boundVariables,0);}catch(e){}}}
 const ef=get(n,'effects');if(Array.isArray(ef))for(const e of ef)ext(e.boundVariables,0);
 const lg=get(n,'layoutGrids');if(Array.isArray(lg))for(const g of lg)ext(g.boundVariables,0);
 if(n.type==='INSTANCE'){const cp=get(n,'componentProperties');if(cp)for(const k in cp)ext(cp[k].boundVariables,0);}
 if(n.type==='TEXT'&&get(n,'fontSize')===figma.mixed){try{for(const s of n.getStyledTextSegments(['boundVariables']))ext(s.boundVariables,0);}catch(e){}}
 const ch=get(n,'children');if(ch)for(const c of ch)eat(c);}
let roots=[];
if(NPARTS>1){for(const s of page.children){const ch=get(s,'children');if(ch)roots.push(...ch);else roots.push(s);} roots=roots.filter((_,i)=>i%NPARTS===PART);}
else roots=[...page.children];
for(const r of roots){ext(get(r,'boundVariables'),0);eat(r);}
const key='n_'+PAGE_ID.replace(':','_')+'_'+PART;
figma.root.setSharedPluginData('pulizia',key,JSON.stringify([...ids]));
return {page:page.name,part:PART,roots:roots.length,nodi,ids:ids.size,key};
