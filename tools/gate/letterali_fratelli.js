// Letterali INCOERENTI COI FRATELLI (24/09, giro 412): dentro un component set, stesso percorso di
// nodo e stesso campo, legato in alcune varianti e letterale con lo STESSO valore risolto in altre.
// Il token giusto l'ha gia' scelto il set stesso, quindi il legame non e' un'opinione.
// `const PAGE_ID='…', APPLY=false;` in testa. Dry-run prima, sempre.
//
// Tre guardie, e ognuna toglie una popolazione legittima:
//  - valore risolto DIVERSO → non e' una dimenticanza, e' modello (sono quasi tutti zeri per variante);
//  - piu' di una variabile fra i fratelli → la scelta e' di ruolo, non automatica;
//  - variabile che varia per MODO (lei o un alias della sua catena in una collection multi-modo) →
//    legarla sposterebbe la resa alle altre bande: si riporta come PER-MODO e non si scrive.
// ⚠ Prima di APPLY si censiscono i riflessi nelle istanze (`riflessi.js`): `setBoundVariable` su
// una main cancella l'override che un'istanza porta su quel campo.
// Esito del 24/09 su 165 set: 8 candidati su ~700 gruppi con legato+letterale.
// PAGE_ID, APPLY premessi. Letterali incoerenti coi fratelli: stesso percorso nel set, stesso campo.
const page=await figma.getNodeByIdAsync(PAGE_ID);await figma.setCurrentPageAsync(page);
const get=(n,p)=>{try{return n[p];}catch(e){return undefined;}};
const FL=['paddingLeft','paddingRight','paddingTop','paddingBottom','itemSpacing','counterAxisSpacing','topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius','strokeTopWeight','strokeRightWeight','strokeBottomWeight','strokeLeftWeight','minWidth','maxWidth','minHeight','maxHeight'];
const colModes={};for(const c of await figma.variables.getLocalVariableCollectionsAsync())colModes[c.id]=c.modes.length;
const mm={};async function multi(V,d){if(!V||d>8)return false;if(V.id in mm)return mm[V.id];let r=(colModes[V.variableCollectionId]||1)>1;if(!r){for(const m in V.valuesByMode){const x=V.valuesByMode[m];if(x&&x.type==='VARIABLE_ALIAS'){if(await multi(await figma.variables.getVariableByIdAsync(x.id),d+1)){r=true;break;}}}}mm[V.id]=r;return r;}
const sets=page.findAllWithCriteria({types:['COMPONENT_SET']});
const cands=[];const conflitti=[];let gruppi=0;
for(const s of sets){const G={};
 for(const v of s.children){ if(v.type!=='COMPONENT')continue;
  (function walk(n,path){ if(n.type==='INSTANCE'&&n!==v){ /* il riflesso non si censisce, ma la radice dell'istanza sì */ }
   const bv=get(n,'boundVariables')||{};const lm=get(n,'layoutMode');
   for(const f of FL){const val=get(n,f);if(typeof val!=='number')continue;
    if((f==='itemSpacing'||f==='counterAxisSpacing'||f.startsWith('padding'))&&(!lm||lm==='NONE'))continue;
    if(f.startsWith('stroke')){const st=get(n,'strokes');if(!Array.isArray(st)||!st.some(x=>x.visible!==false))continue;}
    const k=path+'::'+f;(G[k]=G[k]||[]).push({n,f,val,vid:bv[f]&&bv[f].id});}
   for(const pk of ['fills','strokes']){const arr=get(n,pk);if(!Array.isArray(arr))continue;if(get(n,pk==='fills'?'fillStyleId':'strokeStyleId'))continue;
    arr.forEach((p,i)=>{if(p.type!=='SOLID'||p.visible===false)return;const k=path+'::'+pk+i;(G[k]=G[k]||[]).push({n,f:pk,i,col:p.color,op:p.opacity,vid:p.boundVariables&&p.boundVariables.color&&p.boundVariables.color.id});});}
   if(n.type==='INSTANCE'&&n!==v)return;
   const ch=get(n,'children');if(ch){const seen={};for(const c of ch){const nm=c.name;seen[nm]=(seen[nm]||0)+1;walk(c,path+'/'+nm+'#'+seen[nm]);}}
  })(v,'');}
 for(const k in G){const arr=G[k];const b=arr.filter(x=>x.vid),l=arr.filter(x=>!x.vid);if(!b.length||!l.length)continue;gruppi++;
  const vids=[...new Set(b.map(x=>x.vid))];if(vids.length!==1){conflitti.push(s.name+' '+k+' vars='+vids.length);continue;}
  const V=await figma.variables.getVariableByIdAsync(vids[0]);if(!V){conflitti.push(s.name+' '+k+' var assente');continue;}
  for(const x of l){let r;try{r=V.resolveForConsumer(x.n).value;}catch(e){conflitti.push(s.name+' '+k+' non risolve');continue;}
   let ok;if(x.f==='fills'||x.f==='strokes'){ok=r&&typeof r==='object'&&Math.abs(r.r-x.col.r)<0.002&&Math.abs(r.g-x.col.g)<0.002&&Math.abs(r.b-x.col.b)<0.002&&Math.abs((r.a===undefined?1:r.a)-(x.op===undefined?1:x.op))<0.002;}
   else ok=typeof r==='number'&&Math.abs(r-x.val)<0.01;
   if(ok){if(await multi(V,0))conflitti.push('PER-MODO '+s.name+' '+k+' → '+V.name);else cands.push({set:s.name,k,id:x.n.id,f:x.f,i:x.i,vid:V.id,vn:V.name});}
   else conflitti.push(s.name+' '+k+' letterale '+(x.val!==undefined?x.val:'col')+' ≠ '+V.name);}}}
let scritti=0;
const SKIP=new Set(JSON.parse(figma.root.getSharedPluginData('pulizia','skip_fratelli')||'[]'));
if(!APPLY)figma.root.setSharedPluginData('pulizia','fr_'+PAGE_ID.replace(':','_'),JSON.stringify(cands.map(c=>[c.id,c.f,c.i===undefined?-1:c.i])));
if(APPLY){for(const c of cands){if(SKIP.has(c.id+'.'+c.f+(c.i===undefined?'':c.i)))continue;const n=await figma.getNodeByIdAsync(c.id);const V=await figma.variables.getVariableByIdAsync(c.vid);
  if(c.f==='fills'||c.f==='strokes'){const arr=n[c.f].slice();const r=V.resolveForConsumer(n).value;const base=Object.assign({},arr[c.i]);const bp=figma.variables.setBoundVariableForPaint(base,'color',V);arr[c.i]=Object.assign({},bp,{opacity:base.opacity===undefined?1:base.opacity});n[c.f]=arr;}
  else n.setBoundVariable(c.f,V);scritti++;}}
const perVar={};for(const c of cands){const k=c.set+' → '+c.vn+' ('+c.f+')';perVar[k]=(perVar[k]||0)+1;}
return {page:page.name,sets:sets.length,gruppiMisti:gruppi,candidati:cands.length,scritti,perVar,conflitti:conflitti.slice(0,25),nConflitti:conflitti.length};
