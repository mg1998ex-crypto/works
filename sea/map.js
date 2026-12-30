// All routes into the archive use the same edges. The display mode never changes ownership.
window.makeHarbourMap=function({browse,source,byId,N,seq,children,near,html:h,skills,skillFor,displayLinks,reduced,hold,drawer,grid,crumb}){
 const H=window.HarbourTree||{},M=window.LocalHoldings, paths=Object.keys(N).sort(),root=children(''),W=window.ArchiveData.works||[], F=Object.fromEntries((M?.items||[]).map(x=>[x.id,x]));
 const edges=new Map(),put=(key,v)=>{if(!edges.has(key))edges.set(key,[]);edges.get(key).push(v)},get=key=>edges.get(key)||[];
 const belongs=(r,k)=>r===k||r.startsWith(k+'.');
 const of=(x)=>[x.node,...x.also];
 const parents=(x)=>{let t=[],z=x;while(z?.parent&&F[z.parent]&&!t.includes(z.parent)){t.unshift(z.parent);z=F[z.parent]}return t};
 const point=(key)=>Object.hasOwn(F,key)?F[key]:null;
 const outer=window.top!==window&&new URLSearchParams(location.search).has('embedded');
 for (const x of source){
   for(const k of x.paths)put('cat'+k,x);
   if(H.parent?.[x.id])put('nest'+H.parent[x.id],x);
 }
 for (const [id,ids] of Object.entries(M?.links||{}))for(const key of ids)put('pub'+key,byId[id]);
 for(const x of Object.values(F)){
   for(const k of of(x))put('local'+k,x);
   if(x.parent)put('down'+x.parent,x);
 }
 W.forEach((x,i)=>{
   const k=H.works?.[i]||byId[x.orig]?.paths[0];
   for(const t of new Set([k,...(H.also?.[i]||[])]))put('art'+t,i);
   put('work'+x.orig,i);
 });
 for (const k of paths) put('sub'+k.split('.').slice(0,-1).join('.'),k);
 let state={},prev=null,observer,motion=0;
 const node=(href,label,tag='',cls='',pic='',extra='')=>`<a class="gn ${cls}" href="${h(href)}" ${extra}><i></i>${pic?`<img src="${h(pic)}" alt="" loading="lazy">`:''}<span>${h(label)}</span>${tag?`<small>${h(tag)}</small>`:''}</a>`;
 const count=k=>get('sub'+k).length;
 const kids=(k)=>M?get('local'+k).length:get('cat'+k).length+get('art'+k).length;
 const branch=k=>node('#tree/'+k,N[k],count(k)?count(k)+' 支':kids(k)?kids(k)+' 项':'分类','limb','',`data-branch="${k}"`);
 const proj=x=>node('#piece/'+x.id,x.n,x.stage||x.s,'fruit',x.img,`data-piece="${x.id}"`);
 const entry=(x,cls='')=>node('#record/'+x.id,x.name,x.kind,'record '+cls,'',`data-leaf="${x.id}"`);
 const leaf=i=>node('#leaf/'+i,W[i].n,W[i].kind,'fruit',W[i].img,`data-work="${i}"`);
 const btn=(route,label)=>`<button type="button" class="gn ability" data-lesson="${h(route)}"><i></i><span>${h(label)}</span><small>↗</small></button>`;
 const dl=(z,name,open=false)=>`<details class="surround" ${open?'open':''}><summary>${h(name)}</summary><section>${z}</section></details>`;
 const fold=(arr,name,render,n=6)=>arr.length<=n?arr.map(render).join(''):arr.slice(0,n).map(render).join('')+dl(arr.slice(n).map(render).join(''),name+' · 另 '+(arr.length-n)+' 项');
 const action=(id,to,title)=>`<a href="${h(to)}" class="prime" data-dest="${h(id)}" ${to.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>${h(title)}　↗</a>`;
 const list=(nodes,title)=>nodes?`<div class="wave"><div class="watertitle">${title}</div>${nodes}</div>`:'';
 const activeStudy=x=>x.study?x:parents(x).reverse().map(k=>F[k]).find(q=>q.study);
 function taggedTree(z,unroll){
   const sub=get('sub'+z);
   const has=sub.length>0&&(unroll||z.length===2);
   const c=(has?sub.map(k=>taggedTree(k,unroll)).join(''):'')+(unroll==='deep'?allLeaves(z):'');
   return `<li class="tree-tier-${seq(z).length}"><div class="bough"><a data-branch="${z}" href="#tree/${z}">${z.length===2?`<em>${z}</em>`:''}${h(N[z])}${!has&&sub.length?`<b>${sub.length}</b>`:''}</a></div>${c?`<ul>${c}</ul>`:''}</li>`;
 }
 function atlas(full){
  const menu=`<section class="globheader"><div><small>大海火焰　/　结构总图</small><h2>六条主枝</h2></div><div class="magnify"><a href="${full?'#atlas':'#atlas/full'}">${full?'收回到二级':'展开全部分类'}</a><a href="#atlas/${full==='deep'?'full':'deep'}">${full==='deep'?'只看分类':'展开到明细'}</a><button data-scale="-1"  aria-label="缩小">−</button><button data-scale="0">100%</button><button data-scale="1" aria-label="放大">＋</button></div></section>`;
  const side=arr=>`<ul class="globeSide">${arr.map(k=>taggedTree(k,full)).join('')}</ul>`;
  const mid=`<a class="sunmark" href="#map"><img src="mark.svg" alt=""><strong>大海火焰</strong><small>回到海图</small></a>`;
  return menu+(full?'<form class="finder"><input type="search" aria-label="图中定位" placeholder="在整张图里查名称"><output></output><button>下一个 ↓</button></form>':'')+`<div class="graphhelp">${root.length} 个领域　·　${paths.filter(k=>seq(k).length===2).length} 条二级分支　·　${paths.length} 个分类位置　<span>${full==='deep'?(M?'主归属 · '+Object.keys(F).length+' 条记录，另含随附明细':'主归属 · '+source.length+' 个项目入口，'+W.length+' 条作品'):'点分支向下走，也可拖动画布'}</span></div>
  <div class="skyport ${full?'unrolled':''}" tabindex="0" aria-label="整站分支，可滚动查看"><div class="galaxy">
   <div class="backwards">${full?'':side(root.slice(0,3))}</div>${mid}<div class="forwards">${side(full?root:root.slice(3))}</div>
  </div></div><div class="galaxybase">${root.map(k=>`<a href="#tree/${k}">${h(N[k])}</a>`).join('')}</div>`
 }
 function worksIn(k){
  const pieces=get('art'+k);
  return list(fold(pieces,'展开作品',leaf,5),'分支作品');
 }
 function records(arr,title='下属记录'){
  if(!arr.length)return '';
  const sorted=arr.slice().sort((a,b)=>Number(b.kind==='项目')-Number(a.kind==='项目'));
  return list(fold(sorted,title,x=>entry(x),5),title+'　'+arr.length);
 }
 function publicBranch(k){
  const sub=get('sub'+k),direct=get('cat'+k);
  const listings=list(sub.map(branch).join(''),'下一层')+list(direct.map(proj).join(''),'项目与条目')+worksIn(k);
  const raw=M?get('local'+k):[];
  const all=listings+records(raw.filter(x=>x.node===k),'本级归档')+records(raw.filter(x=>x.node!==k),'交叉归属');
  if(all)return all;
  return list(`<div class="unfilled">保留分类，暂无公开条目。</div>`+node('#tree/'+k.split('.').slice(0,-1).join('.'),'返回上层查看相邻分支','↑','limb'),'本层');
 }
 function family(x,k){
    const ids=M?.links?.[x.id]||[],links=ids.map(t=>F[t]).filter(Boolean);
    const main=links.filter(y=>y.kind==='项目'),child=[...new Set(links.flatMap(t=>get('down'+t.id)))];
    const up=byId[H.parent?.[x.id]],key=skills.indexOf(skillFor(x));
    const views=[x.link&&node(displayLinks[x.id]||x.link,({kanji:'打开日语汉字词卡',ai:'查看操作演示',campus:'进入书店',fold:'观看实机录像',film:'进入影像片库',music:'进入唱片室',shelf:'打开藏书室'})[x.id]||x.n,x.kind,'fruit',x.img),displayLinks[x.id]&&x.link&&node(x.link,'原项目档案','↗','fruit')].filter(Boolean).join('');
    const w=get('work'+x.id);
    const v=get('nest'+x.id).map(proj).join('');
    let entries=key<0?'':node('#skill/'+key,skillFor(x),'同能力项目','ability');
    if(x.isWork)entries+=node('#works','成果库','','collection');
    if(x.isIdea)entries+=node('#ideas','灵感库','','collection');
    const tr=links.length===1?activeStudy(links[0]):null;
    const al=tr?btn('p/'+tr.id,'六块学习回查')+btn('net/'+tr.id,'能力与下一步'):'';
    const next=get('sub'+k).filter(t=>x.paths.some(j=>belongs(j,t)));
    const single=w.length===1&&W[w[0]].link===x.link&&!displayLinks[x.id];
    return list(next.map(branch).join(''),'项目涉及的下一层')+list(single?'':views,'作品入口')+list(v,'下属项目')+
      records(child,'所属成果与记录')+list(fold(w,'按作品展开',leaf,5),'具体作品　'+w.length)+
      list((up?proj(up):'')+(links.length?fold(links,'更多记录',o=>entry(o),3):'')+al+entries,'关联分支');
 }
 function attachments(x){
   if(!x.catalog?.length)return '';
   return list(x.catalog.map((p,i)=>i%25===0?dl(x.catalog.slice(i,i+25).map((c,j)=>btn('appendix/'+x.id+'/'+(i+j+1),c[1])).join(''),(i+1)+' — '+Math.min(x.catalog.length,i+25)):'').join(''),'随附明细　'+x.catalog.length)
 }
 function localBranch(x){
  const pub=get('pub'+x.id).filter(Boolean),study=activeStudy(x);
  let g=study?btn('p/'+study.id,'六块学习回查')+btn('net/'+study.id,'能力对应关系'):btn('p/'+x.id,'查看记录');
  return list(pub.map(proj).join(''),'相关项目与作品')+records(get('down'+x.id),'下属记录')+attachments(x)+list(g,study?'学习与能力':'学习归属待核')
 }
 function outline(label,k,tag,right,picture='',controls='',cls='',chain=null){
  const levels=seq(k),isBranch=cls==='level',parent=levels.slice(0,isBranch?-1:levels.length);
  const row=chain?`<div class="rootrail"><a href="#atlas" class="strand treehome"><i></i>大海火焰</a>${chain.map(([key,name])=>`<a class="strand" href="#${key}"><i></i>${h(name)}</a>`).join('')}</div>`:`<div class="rootrail"><a href="#atlas" class="strand treehome"><i></i>大海火焰</a>${parent.map(z=>`<a class="strand" data-route="${z}" href="#tree/${z}"><i></i>${h(N[z])}</a>`).join('')}</div>`;
  const shell=`<section class="realm ${cls}" data-at="${k}">
    <svg class="twines" aria-hidden="true"></svg>
    <div class="approach"><div class="watertitle">所属路径</div>${row}</div>
    <div class="globe"><div class="discxy"><div class="bezel"></div><div class="halo"></div>${picture?`<img src="${h(picture)}" alt="">`:`<span>${h(isBranch?label.slice(0,1):'✦')}</span>`}</div><div class="longitude">${h(tag)}</div>
    <h2>${h(label)}</h2>${controls}</div><div class="outcomes">${right}</div></section>`;
  return shell;
 }
 function junctions(paths,k){
  if(paths.length<2)return '';
  return `<div class="passages"><span>切换归属</span>${paths.map((z,i)=>`<button data-via="${z}" aria-pressed="${k===z}" title="${h(seq(z).map(b=>N[b]).join(' › '))}">${h(N[z.split('.')[0]])} · ${h(N[z])}</button>`).join('')}</div>`
 }
 function drawProject(x){
   const k=x.paths.includes(state.via)?state.via:x.paths[0];
   state.via=k;
   const dest=displayLinks[x.id]||x.link, actionName=({kanji:'试用汉字词卡',linggan:'打开灵感 App',campus:'进入三维书店',music:'听音乐',shelf:'翻开作品集',fold:'看实机录像',ai:'播放系统演示',film:'打开放映室',eq:'试做一道题'})[x.id]||'查看项目';
   let ct=`<div class="controls">${dest?action(x.id,dest,actionName):'<button class="prime" data-notes>查看内容　↓</button>'}${dest&&x.link!==dest?`<a href="${h(x.link)}">原项目　↗</a>`:''}</div>`;
   const chain=browse.path(x.id,state.medium);
   const types=state.medium&&chain.length;
   const way=types?'<div class="typepath"><b>按类型浏览</b><button data-domains>查看所属领域与学习路径　→</button></div>':chain.length?'<div class="typepath">'+chain.map(([key,n])=>`<a href="#${key}">${h(n)}</a>`).join('<i>›</i>')+'</div>':'';
   return way+(types?'':junctions(x.paths,k))+outline(browse.label(x.id),k,x.kind+'　·　'+(x.stage||x.s||''),family(x,k),x.img,ct,'object'+(types?' bymedium':''),types?chain:null)
 }
 function about(t,k){
   if(t==='tree')return outline(N[k],k,'第 '+seq(k).length+' 级　·　'+k,publicBranch(k),'',`<a class="climb" href="#${k.includes('.')?'tree/'+k.substring(0,k.lastIndexOf('.')):'atlas'}">↑　上一级</a>`,'level');
   if(t==='piece')return drawProject(byId[k]);
   if(t==='leaf'){
     const w=W[k], z=H.works?.[k]||byId[w.orig].paths[0],p=[...new Set([z,...(H.also?.[k]||[])])],via=p.includes(state.via)?state.via:z;state.via=via;
     return junctions(p,via)+outline(w.n,via,w.kind+'　·　'+w.l,list(proj(byId[w.orig]),'所属项目')+list(fold(get('art'+via).filter(i=>String(i)!==k),'更多作品',leaf,4),'同一分支'),w.img,`<div class="controls">${action(w.orig,w.link,w.link.startsWith('https:')?'前往 B 站':'打开作品')}</div>`,'object')
   }
   const x=F[k],p=of(x),via=p.includes(state.via)?state.via:x.node;state.via=via;
   const above=parents(x).map(z=>entry(F[z])).join('');
   return junctions(p,via)+outline(x.name,via,x.kind,list(above,'上级记录')+localBranch(x),'',`<div class="stateText">${h(x.status)}</div><div class="controls"><button class="prime" data-lesson="p/${k}">查看档案　↗</button></div>`,'object')
 }


 function allLeaves(z){
  const record=(x)=>`<li class="recordEnd"><div class="bough"><a href="#record/${x.id}"><em>${h(x.kind)}</em>${h(x.name)}</a></div>${x.catalog?.length?`<ul>${x.catalog.map((part,i)=>`<li class="recordEnd"><div class="bough">${btn('appendix/'+x.id+'/'+(i+1),part[1])}</div></li>`).join('')}</ul>`:''}</li>`;
  const pubList=get('cat'+z).filter(x=>x.paths[0]===z).map(x=>`<li class="recordEnd"><div class="bough"><a href="#piece/${x.id}"><em>项目</em>${h(x.n)}</a></div></li>`).join('');
  const wlist=get('art'+z).filter(i=>H.works?.[i]===z).map(i=>`<li class="recordEnd"><div class="bough"><a href="#leaf/${i}"><em>作品 · ${h(W[i].kind)}</em>${h(W[i].n)}</a></div></li>`).join('');
  return M?get('local'+z).filter(x=>x.node===z).map(record).join(''):pubList+wlist
 }
 function wire(box,enter){
  if(!box?.isConnected||!drawer.open)return;
  const svg=box.querySelector('.twines'),base=box.getBoundingClientRect(),x0=base.left,y0=base.top,mid=box.querySelector('.discxy').getBoundingClientRect();
  if(!mid.width)return;
  let out='',i=0;
  const add=(d,level,cat)=>{out+=`<path class="${cat}" style="--delay:${Math.min(560,level*72)}ms" pathLength="1" d="${d}"/>`;i++};
  const small=matchMedia('(max-width:790px)').matches;
  const pts=Array.from(box.querySelectorAll('.strand i')).map(a=>a.getBoundingClientRect()).map(r=>[r.left+r.width/2-x0,r.top+r.height/2-y0]);
  const mx=mid.left+mid.width/2-x0,my=mid.top+mid.height/2-y0;
  const r=mid.width/2;
  for(let b=1;b<pts.length;b++){
   let [[x,y],[u,v]]=pts.slice(b-1,b+1);add(`M${x} ${y} C${x} ${(y+v)/2},${u} ${(y+v)/2},${u} ${v}`,b-1,'gold');
  }
  let [x,y]=pts[pts.length-1];
  if(small)add(`M${x} ${y} C${x} ${y+28},${mx} ${my-r-24},${mx} ${my-r}`,i,'gold');
  else{
   const end=box.querySelector('.strand:last-child').getBoundingClientRect(),a=end.right-x0+6;
   add(`M${a} ${y} C${a+(mx-r-a)*.55} ${y},${a+(mx-r-a)*.44} ${my},${mx-r} ${my}`,i,'gold')
  }
  const ports=[...box.querySelectorAll('.wave>.gn>i,.wave>.unfilled,.wave>.surround>summary')];
  for(const [j,v] of ports.entries()){
   let b=v.getBoundingClientRect(),u=b.left-x0+5,ty=b.top+b.height/2-y0;
   if(small){
    let edge=14,cy=my+r+6;
    add(`M${mx} ${cy} Q${mx} ${cy+15},${mx-20} ${cy+15} H${edge+13} Q${edge} ${cy+15},${edge} ${cy+30} V${ty-17} Q${edge} ${ty},${u} ${ty}`,pts.length+j,j>=6?'water faint':'water')
   }else{
    if(ty>my+1200||ty<my-1200)continue;const a=mx+r;add(`M${a} ${my} C${a+(u-a)*.52} ${my},${a+(u-a)*.45} ${ty},${u} ${ty}`,pts.length+j,'water');
   }
  }
  svg.innerHTML=out;
  if(!enter||reduced)svg.classList.add('settled')
 }
 function viewport(){
   const port=hold.querySelector('.skyport');if(!port)return;
   const a=port.querySelector('.galaxy'),center=()=>{if(port.classList.contains('unrolled'))return;
      port.scrollLeft=Math.max(0,(port.scrollWidth-port.clientWidth)/2);
      port.scrollTop=0
   };
   const zoom=val=>{
     state.zoom=Math.max(.45,Math.min(1.7,val||1));a.style.zoom=state.zoom;
     hold.querySelector('[data-scale="0"]').textContent=Math.round(state.zoom*100)+'%';
   };
   zoom(state.zoom||1);center();
   if(state.left!=null){port.scrollLeft=state.left;port.scrollTop=state.top||0}
   for(let b of hold.querySelectorAll('[data-scale]'))b.onclick=()=>{
    let u=(port.scrollLeft+port.clientWidth/2)/state.zoom, v=(port.scrollTop+port.clientHeight/2)/state.zoom;
    zoom(+b.dataset.scale===0?1:state.zoom+.12*Number(b.dataset.scale));port.scrollLeft=u*state.zoom-port.clientWidth/2;port.scrollTop=v*state.zoom-port.clientHeight/2
   };
   let grab;
   port.onpointerdown=e=>{if(e.pointerType==='touch'||e.target.closest('a,button,input'))return;
      grab=[e.clientX,e.clientY,port.scrollLeft,port.scrollTop];port.setPointerCapture(e.pointerId);port.classList.add('panning')
   };
   port.onpointermove=e=>{if(grab){port.scrollLeft=grab[2]+grab[0]-e.clientX;port.scrollTop=grab[3]+grab[1]-e.clientY}};
   port.onlostpointercapture=()=>{grab=null;port.classList.remove('panning')};
   const field=hold.querySelector('.finder input'),stat=hold.querySelector('.finder output');
   if(field){
    const targets=Array.from(a.querySelectorAll('.bough a,.bough button')),all=targets.map(e=>e.textContent.toLocaleLowerCase());
    let i=0,shown=[],hot;
    const locate=(go=0)=>{
      const q=field.value.trim().toLocaleLowerCase();state.q=q;
      if(!go){shown=q?targets.filter((t,j)=>all[j].includes(q)):[];i=0}else i=(i+go+shown.length)%(shown.length||1);
      hot?.classList.remove('pinpoint');stat.textContent=q?(shown.length?(i+1)+' / '+shown.length:'无匹配'):'';
      if(shown.length){
       hot=shown[i];hot.classList.add('pinpoint');const c=port.getBoundingClientRect(),r=hot.getBoundingClientRect();
       port.scrollTo({top:port.scrollTop+r.top-c.top-(c.height-r.height)/2,left:port.scrollLeft+r.left-c.left-(c.width-r.width)/2,behavior:'instant'})
      }
      state.which=i;
    };
    let n=state.which;field.value=state.q||'';if(field.value){locate();if(n)locate(n)}
    field.oninput=()=>locate();hold.querySelector('.finder').onsubmit=e=>{e.preventDefault();locate(1)}
   }
 }
 function clear(){
   drawer.onscroll=null;observer?.disconnect();cancelAnimationFrame(motion);drawer.classList.remove('isAtlas');prev=null;
 }
 function mount(m,k,s){
   const top=hold.querySelector('.topline');
   const was=prev;clear();prev=m;
   state={mode:m,key:k,...(s.atlas||{})};
   let standalone=m==='atlas',tree=m==='tree'&&Object.hasOwn(N,k),summary=m==='piece'&&byId[k];
   if(!(standalone||tree||summary||accepts(m,k)))return;
   drawer.classList.add('isAtlas');top.classList.add('graphbar');
   top.querySelector('a').insertAdjacentHTML('beforebegin',`<a class="atlas-title" href="#atlas">⌘　结构总图</a><a class="to-sea" href="#map">世界海图</a>`);
   if(outer)top.querySelector('[data-exit]').setAttribute('aria-label','回到作品');
   if(standalone)return;
   if(summary){
    const old=hold.querySelector('.summary'),body=document.createElement('div');body.className='description';
    old.querySelector('h2')?.remove();old.querySelector('.controls')?.remove();
    while(old.firstChild)body.appendChild(old.firstChild);
    const tail=body.querySelectorAll('.crumb, h3:last-of-type, .row');
    if(tail.length){const det=document.createElement('details');det.innerHTML='<summary>查看其他归属与相关项目</summary>';for(const el of tail)det.appendChild(el);body.append(det)}
    old.innerHTML=about(m,k);old.appendChild(body);
   } else if(tree){
    const below=document.createElement('div');below.className='description listings';
    hold.querySelector('h2')?.remove();
    while(top.nextElementSibling)below.appendChild(top.nextElementSibling);
    top.insertAdjacentHTML('afterend',about(m,k));
    if(below.querySelector('#rows')){const details=document.createElement('details');details.innerHTML='<summary>本分支项目索引　·　展开检索</summary>';while(below.firstChild)details.append(below.firstChild);below.append(details);hold.appendChild(below)}
   } else top.insertAdjacentHTML('afterend',about(m,k));
   if(was&&s.restore)hold.querySelector('.realm')?.classList.add('quick');
 }
 function ready(){
   const v=hold.querySelector('.realm');
   if(!v){if(state.mode==='atlas')viewport();return}
   const change=hold.querySelector('[data-domains]');
   if(change)change.onclick=()=>{
     const scope=hold.querySelector('.summary');
     state.medium=null;scope.querySelector('.typepath').remove();
     v.outerHTML=about(state.mode,state.key);observer?.disconnect();ready();document.dispatchEvent(new CustomEvent('harbour',{detail:{id:state.key}}));history.replaceState({...history.state,...snap()},'',location.href);
   };
   const n=hold.querySelector('[data-notes]');if(n)n.onclick=()=>hold.querySelector('.description')?.scrollIntoView({behavior:reduced?'instant':'smooth'});
   for(const b of hold.querySelectorAll('[data-via]'))b.onclick=()=>{
     const {mode,key}=state;state.via=b.dataset.via;const target=b.dataset.via;
     const s=hold.querySelector('.summary')||hold;
     s.querySelector('.passages')?.remove();s.querySelector('.typepath')?.remove();v.outerHTML=about(mode,key);
     observer?.disconnect();ready();document.dispatchEvent(new CustomEvent('harbour',{detail:{id:mode==='piece'?key:''}}));
     hold.querySelector('[data-via="'+target+'"]')?.focus({preventScroll:true});history.replaceState({...history.state,...snap()},'',location.href)
   };
   if(state.exp)for(const idx of state.exp){let item=v.querySelectorAll('details')[idx];if(item)item.open=true}
   const active=hold.querySelector('.passages [aria-pressed=true]');
   if(active){const line=active.parentElement;line.scrollLeft=Math.max(0,active.offsetLeft-line.offsetLeft-80);line.scrollTop=Math.max(0,active.getBoundingClientRect().top-line.getBoundingClientRect().top-36)}
   const deep=()=>v.classList.toggle('deepview',v.offsetHeight>innerHeight*1.09&&innerWidth>790);
   deep();
   let first=true,paint=()=>{if(!v.isConnected)return;deep();wire(v,first);first=false};
   drawer.onscroll=()=>{if(!v.classList.contains('deepview'))return;cancelAnimationFrame(motion);motion=requestAnimationFrame(paint)};
   motion=requestAnimationFrame(paint);
   if(window.ResizeObserver){
    let lastWidth=0,lastHeight=0;
    observer=new ResizeObserver(()=>{if(!v.isConnected)return;let w=v.offsetWidth,h=v.offsetHeight;if(w!==lastWidth||h!==lastHeight){if(lastWidth){deep();wire(v,false)}lastWidth=w;lastHeight=h}});
    observer.observe(v);observer.observe(v.querySelector('.outcomes'))
   }
   v.addEventListener('toggle',()=>requestAnimationFrame(()=>wire(v,false)),true)
 }
 function snap(){
   let p=hold.querySelector('.skyport'),atlas={...state};delete atlas.mode;delete atlas.key;
   if(p){atlas.left=p.scrollLeft;atlas.top=p.scrollTop}
   atlas.exp=Array.from(hold.querySelectorAll('.realm details')).map((a,i)=>a.open?i:-1).filter(i=>i>=0);
   return {atlas}
 }
 function carry(t){
   const [m,k]=t.split('/');let via=state.mode==='tree'?state.key:state.via;
   if(m==='piece'&&byId[k]&&via)via=byId[k].paths.find(x=>x===via)||byId[k].paths.find(x=>belongs(x,via));
   return {atlas:{via}}
 }
 function accepts(m,k){return m==='atlas'||(m==='leaf'&&/^\d+$/.test(k)&&!!W[k])||(m==='record'&&!!point(k))}
 return {accepts,standalone:(m,k)=>m==='atlas'?atlas(k):'',mount,clear,ready,carry,snap};
};

