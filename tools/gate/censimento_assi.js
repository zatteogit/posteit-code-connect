figma.skipInvisibleInstanceChildren=false;
const page=await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
function sig(root){
  const out=[];let n=0,slots=0;
  (function rec(node,d,isRoot){
    if(n++>600)return;
    if(node.type==='SLOT')slots++;
    let t=node.type+':'+(isRoot?'(ROOT)':node.name)+':'+d;
    if(node.type==='INSTANCE'){let m='';try{m=node.mainComponent?node.mainComponent.name:'';}catch(e){}t+='#'+m;}
    t+='|'+(node.layoutMode||'-')+(node.layoutSizingHorizontal||'-')+(node.layoutSizingVertical||'-')+(node.layoutPositioning||'-')+(node.visible?1:0);
    out.push(t);
    if(node.type==='INSTANCE')return;
    if(node.children)for(const k of node.children)rec(k,d+1,false);
  })(root,0,true);
  return {h:hash(out.join('\n')),n,slots};
}
const all=page.findAllWithCriteria({types:['COMPONENT_SET','COMPONENT']});
const rows=[];
for(const nd of all){
  if(nd.type==='COMPONENT'&&nd.parent&&nd.parent.type==='COMPONENT_SET')continue;
  const isSet=nd.type==='COMPONENT_SET';
  const variants=isSet?nd.children.filter(c=>c.type==='COMPONENT'):[nd];
  let defs={};try{defs=nd.componentPropertyDefinitions||{};}catch(e){}
  const axNames=[],props={B:0,T:0,I:0};
  for(const k of Object.keys(defs)){const d=defs[k];
    if(d.type==='VARIANT')axNames.push(k.split('#')[0]);
    else if(d.type==='BOOLEAN')props.B++;else if(d.type==='TEXT')props.T++;else if(d.type==='INSTANCE_SWAP')props.I++;}
  const info=variants.map(v=>{
    const m={};for(const part of v.name.split(', ')){const i=part.indexOf('=');if(i>0)m[part.slice(0,i).trim()]=part.slice(i+1).trim();}
    const s=sig(v);return {m,h:s.h,n:s.n,slots:s.slots};
  });
  const ax={};
  for(const a of axNames){
    const groups={};
    for(const it of info){const key=axNames.filter(x=>x!==a).map(x=>it.m[x]).join('|');(groups[key]=groups[key]||[]).push(it.h);}
    let g=0,inv=0;
    for(const k of Object.keys(groups)){const arr=groups[k];if(arr.length<2)continue;g++;if(new Set(arr).size===1)inv++;}
    const vals=new Set(info.map(i=>i.m[a])).size;
    ax[a]=g===0?vals+':single':vals+':'+inv+'/'+g;
  }
  rows.push({n:nd.name,v:variants.length,ax,p:props,
    sl:Math.max(0,...info.map(i=>i.slots)),
    uh:new Set(info.map(i=>i.h)).size,
    nd:Math.max(0,...info.map(i=>i.n)),
    d:(nd.description||'').length,
    vm:variants.filter(v=>Object.keys(v.explicitVariableModes||{}).length>0).length});
}
rows.sort((a,b)=>b.v-a.v);
return {page:page.name,sets:rows.length,rows};
