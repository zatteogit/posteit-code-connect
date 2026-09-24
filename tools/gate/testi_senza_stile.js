// TEXT senza stile i cui legami tipografici coincidono con quelli di uno stile esistente
// (24/09, giro 412). Read-only; `const PAGE_ID='…';` in testa, una chiamata per page.
//
// La firma e' la quintupla di variabili legate a fontSize · lineHeight · letterSpacing ·
// fontFamily · fontWeight. Un TEXT con la stessa firma di uno stile e' lo stile SENZA il suo
// carrier (direttiva 13/08: i testi si associano a uno stile). Prima di applicarlo si confrontano
// le proprieta' NON legate (textCase, textDecoration, paragraphSpacing, paragraphIndent,
// leadingTrim, listSpacing, fontName): se lo stile le cambierebbe, il nodo resta com'e'.
// ⚠ Una firma puo' coincidere con PIU' stili (sul 24/09: `body/medium/regular`,
// `.component/list/item-link`, `.component/abstract/advantage/body`): li' la scelta e' di ruolo,
// e la decidono i fratelli, non lo strumento.
// Non si scende nelle istanze (il testo di un'istanza si censisce dove vive la sua main), tranne
// nel contenuto degli SLOT, che e' autorato sul posto.
figma.skipInvisibleInstanceChildren=false;
const page=await figma.getNodeByIdAsync(PAGE_ID);await figma.setCurrentPageAsync(page);
const get=(n,p)=>{try{return n[p];}catch(e){return undefined;}};
const F=['fontSize','lineHeight','letterSpacing','fontFamily','fontWeight'];
const ts=await figma.getLocalTextStylesAsync();
const sig=bv=>F.map(f=>{let a=bv&&bv[f];if(Array.isArray(a)){if(new Set(a.map(x=>x.id)).size!==1)return 'MIX';a=a[0];}return a?a.id:'-';}).join('|');
const bySig={};for(const s of ts){const k=sig(s.boundVariables);(bySig[k]=bySig[k]||[]).push(s.name);}
const match=[],nomatch={};let unstyled=0,texts=0;
function eat(n,own,inI){ if(n.type==='COMPONENT_SET'||(n.type==='COMPONENT'&&n.parent&&n.parent.type!=='COMPONENT_SET'))own=n.name;
 if(n.type==='INSTANCE')inI=true; if(n.type==='SLOT')inI=false;
 if(n.type==='TEXT'&&!inI){texts++;const sid=get(n,'textStyleId');
  if(sid===''){unstyled++;const k=sig(get(n,'boundVariables'));
   if(bySig[k]&&k!=='-|-|-|-|-')match.push((own||'(sciolto)')+' › '+n.name+' ['+n.id+'] → '+bySig[k].join(' / '));
   else{const kk=(own||'(sciolto)');nomatch[kk]=(nomatch[kk]||0)+1;}}}
 const ch=get(n,'children');if(ch)for(const c of ch)eat(c,own,inI);}
for(const c of page.children)eat(c,null,false);
return {page:page.name,texts,unstyled,match:match.slice(0,60),nmatch:match.length,nomatch};
