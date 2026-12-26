const P=Object.fromEntries(list.map(i=>[i.id,i]))
;
// v9add: group each new project with the work it grew out of.
Object.assign(P,{"oc": {"id": "oc", "n": "原创角色档案", "l": "角色与造型资料", "b": "按角色整理服饰、外形与不同造型，保留未命名的设计方向。角色资料与成片分别记载。", "t": "设计稿", "url": "work/oc/index.html"}, "daily": {"id": "daily", "n": "每日漫画", "l": "工作流程框架", "b": "先搭建单篇漫画的工作步骤，选题与生产进度另行记录。", "t": "构想", "url": "work/daily/index.html"}, "notes8": {"id": "notes8", "n": "手写随笔与主题札记", "l": "手稿整理", "b": "将零散手写页按主题归拢，保留写作思路，便于回到原问题。", "t": "整理稿", "url": "work/notes8/index.html"}})
function addEntries(topic,group,keys){
 const present=roomIds(topic)
 const delta=keys.split(' ').filter(k=>P[k]&&!present.includes(k))
 if(!delta.length)return
 const parts=rooms[topic][5]
 if(typeof group==='number')parts[group][1]+=' '+delta.join(' ')
 else parts.push([group,delta.join(' ')])
}

addEntries('writing',2,'notes8')
addEntries('design',1,'oc daily')
;(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],key=$('body').className,write=key==='writing',ids=roomIds(key)
const path=k=>P[k]?.url||({shelf:'books',fashion:'fashion'}[k]||'project/'+k)+'/index.html', filter=$('#stageFilter'),q=$('#query')
const visuals=['001C','001A','012A']
$('#sheets').innerHTML=rooms[key][5].map(([name,keys])=>`<section><h3>${name}</h3>${keys.split(' ').map(id=>{
 const i=ids.indexOf(id),a=P[id]
 return `<a data-project="${id}" href="${path(id)}">${write?'<i>'+String(i+1).padStart(2,'0')+'</i>':'<img loading="lazy" alt="" src="'+(i<3?'looks/'+visuals[i]+'.webp':id==='logo'?'media/sign0.webp':id==='oc'?'covers/cat.jpg':id==='daily'?'covers/animate.jpg':'design-'+id+'.svg')+'">'}<strong>${a.n}</strong><span>${stageOf(id)} ↗</span><p>${a.l}</p></a>`
}).join('')}</section>`).join('')
if(write){
 const nav=document.createElement('nav')
 nav.className='paperMarks'
 nav.setAttribute('aria-label','跳转到对应卷目')
 $('#sheets').before(nav)
 all('#sheets section').forEach((s,i)=>{
  s.id='part'+i
  const a=document.createElement('a')
  a.textContent=['样章','字形','随笔'][i]
  a.href='#'+s.id
  nav.append(a)
 })
 for(const [name,n] of Object.entries({daughter:2,aiessay:3,oracle:1,yuanyuan:0})){
  const row=$('[data-project="'+name+'"]')
  const paper=document.createElement('div');paper.className='slips';paper.dataset.for=name
  books[n].pages.forEach((p,i)=>{
   const b=document.createElement('button')
   b.textContent=p.label.match(/第\d+页/)?.[0]||p.label.split(' · ')[0]
   b.setAttribute('aria-label','读 '+p.label);b.dataset.page=n+'-'+i
   b.onclick=()=>open(books[n].pages,i);paper.append(b)
  })
  row.after(paper)
 }
}else{
 const a=$('[data-project="fashion"]')
 a.insertAdjacentHTML('afterend','<div class="review"></div>')
}
for(let t of new Set(ids.map(stageOf)))filter.add(new Option(t,t))
Object.assign(term,{shelf:'试读 样章',daughter:'样章 试读 编辑',oracle:'样章 试读 词典',yuanyuan:'样章 试读 汉字',ways:'试读 样章',aiessay:'试读 样章 札记',fashion:'服装 穿搭 配色 图鉴 造型',dictionary:'单品 服装设计',fabric:'绳艺 服装设计',screen:'动态屏保',style:'配色 服装设计'})
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/\s/g,'')
function narrow(){let n=0
 for(const a of all('[data-project]')){
  let k=a.dataset.project
  a.hidden=!!((filter.value&&stageOf(k)!==filter.value)||!norm(Object.values(P[k]).join(' ')+(term[k]||'')).includes(norm(q.value)))
  const extra=a.nextElementSibling
  if(extra?.matches('.slips,.review'))extra.hidden=a.hidden
  if(!a.hidden)n++
 }
 all('#sheets section').forEach((s,i)=>{
  s.hidden=!s.querySelector('a:not([hidden])')
  if(write)all('.paperMarks a')[i].hidden=s.hidden
 })
 $('#hits').textContent=n?n+' / '+ids.length+' 项':'没有符合的项目，请更换关键词或重置。'
}
filter.onchange=q.oninput=narrow
$('#reset').onclick=()=>{q.value=filter.value='';narrow()}
narrow()
let pics,pos,size,source
const pin=document.createElement('aside')
pin.className='carry'
pin.innerHTML='<img alt=""><div><small></small><h3></h3><p></p><button id="resumeView"></button><a id="resumeProject"></a></div>'
$('#records').after(pin)
let last=0,lastPage=2
function bookmark(n,j){
 last=n;lastPage=j
 if(write)all('.slips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===n+'-'+j))
 const item=write?books[n].pages[j]:looks[n*3+j]
 const info=write?books[n]:null
 $('.carry img').src=write?item.src:'looks/'+item[0]+'.webp'
 $('.carry small').textContent=write?info.role+'　/　阅读书签':item[0]+'　/　当前搭配'
 $('.carry h3').textContent=write?info.title:item[1]
 $('.carry p').textContent=write?item.label:item[3]
 $('#resumeView').textContent=write?'回到原页 ↗':'查看单品 ↗'
 $('#resumeView').onclick=()=>write?open(info.pages,j):$('#cut').scrollIntoView({block:'start'})
 $('#resumeProject').href=write?'books/index.html?proof='+n+'-'+j:'fashion/index.html?look='+item[0]
 $('#resumeProject').textContent=write?'在书架中定位 →':'在图鉴中对照 →'
}
const dialog=$('#zoom'),paper=$('#paper')
function magnify(by){
 const x=(paper.scrollLeft+paper.clientWidth/2)/Math.max(1,paper.scrollWidth)
 const y=(paper.scrollTop+paper.clientHeight/2)/Math.max(1,paper.scrollHeight)
 
 size=Math.max(1,Math.min(4,size+by))
 $('#paper img').style.width=(100*size)+'%'
 if(by){
   paper.scrollLeft=Math.round(x*paper.scrollWidth-paper.clientWidth/2)
   paper.scrollTop=Math.round(y*paper.scrollHeight-paper.clientHeight/2)
 }
 $('#less').disabled=size===1;$('#more').disabled=size===4
}
function view(i){
 pos=i;size=1;magnify(0)
 if(write)bookmark(books.findIndex(a=>a.pages===pics),i)
 else if(pick!==i)swap(i)
 $('#paper img').src=pics[i].src;$('#paper img').alt=$('#caption').textContent=pics[i].label
 $('#next').disabled=i===pics.length-1;$('#prev').disabled=!i
 paper.scrollTo(0,0)
}
function open(p,i=0){source=document.activeElement;pics=p;dialog.showModal();view(i);document.body.style.overflow='hidden'}
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{document.body.style.overflow='';source?.focus({preventScroll:true})}
$('#prev').onclick=()=>view(pos-1);$('#next').onclick=()=>view(pos+1)
$('#less').onclick=()=>magnify(-.5);$('#more').onclick=()=>magnify(.5)
dialog.onkeydown=e=>{if(e.key==='+'||e.key==='=')magnify(.5);if(e.key==='-')magnify(-.5);if(e.key==='ArrowLeft')$('#prev').click();if(e.key==='ArrowRight')$('#next').click()}
$('#paper img').onclick=()=>size>1?magnify(-4):magnify(1)
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
let swap, glyph=2,group=0,pick=0,lens=0
if(write){
 const pages=books[0].pages
 function choose(i){
  glyph=i;bookmark(0,i);all('[data-char]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.char===i))
  for(const [j,b] of [$('#leftPage'),$('#rightPage')].entries()){
   b.innerHTML='<img src="'+pages[i+j].src+'" alt="'+pages[i+j].label+'">'
   b.onclick=()=>open(pages,i+j)
   if(!reduced())b.animate([{transform:'perspective(960px) rotateY('+(j?-28:28)+'deg)',opacity:.5},{transform:'none',opacity:1}],{duration:510})
  }
  $('#cropPage').src=pages[i].src
  $('#meaning').textContent=i?'手，落在树梢。':'侧身，垂手。'
  $('#remark').textContent=i?'《渊源》第 146 页把手和枝条放进同一幅画。翻到第 147 页，顺着手的方向读「采」的本义。':'第 20 页从人的侧影画起。沿着弯曲的路读不同阶段的字形，再翻到第 21 页看释义。'
 }
 all('[data-char]').forEach(b=>b.onclick=()=>choose(+b.dataset.char))
 $('.crop').onclick=$('#enlarge').onclick=()=>open(pages,glyph)
 $('#reveal').onclick=()=>open(pages,glyph+1)
 $('#library').innerHTML=books.map((a,n)=>`<button data-vol="${n}"><img loading="lazy" src="${a.cover}" alt="${a.coverLabel}"><span>${a.role}　/　${a.pages.length} 页选读</span><strong>${a.title}</strong><small>${a.status} ↗</small></button>`).join('')
 all('[data-vol]').forEach((b,i)=>b.onclick=()=>open(books[i].pages))
 choose(2);window.sampleState={capture:()=>({glyph,last,lastPage}),restore:s=>{choose(s.glyph===0?0:2);if(books[s.last]?.pages[s.lastPage])bookmark(s.last,s.lastPage)}}
}else{
 const menu=$('#group'), count=looks.length/3
 for(let n=0;n<count;n++)menu.add(new Option('配色 '+looks[n*3][0].slice(0,3),n))
 const focus=n=>{lens=n;$('#detailPic').dataset.lens=n;all('#lens button').forEach((b,j)=>b.setAttribute('aria-pressed',n===j))}
 const check=a=>a[6]==='否'?a[2]:a[6]==='是'?'待重做':'待确认 · 局部重做'
 function set(j){
  pick=j;bookmark(group,pick)
  let a=looks[group*3+j]
  all('#rail button').forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
  $('#detailPic').innerHTML='<img alt="'+a[1]+'" src="looks/'+a[0]+'.webp">'
  $('#serial').textContent=a[0]+'　/　'+a[2]+(a[6]==='否'?'':a[6]==='是'?' · 待重做':' · 局部重做待确认')
  $('.review').innerHTML=looks.slice(group*3,group*3+3).map((x,m)=>`<button aria-label="对照 ${x[0]} ${x[1]}" aria-pressed="${m===pick}"><img src="looks/${x[0]}.webp" alt=""><span>${x[0]}</span><em>${check(x)}</em></button>`).join('')
  all('.review button').forEach((b,i)=>b.onclick=()=>{set(i);$('#cut').scrollIntoView({block:'start'});$('#detailPic').focus({preventScroll:true})})
  $('#sheets a[data-project="fashion"] img').src='looks/'+a[0]+'.webp'
  $('.side p').textContent=a[0]+'　'+(a[6]==='否'?'这套保留为候选。':a[6]==='是'?'这一版需要重做。':'这一版待确认，部分细节可能需要重做。')+'原搭配面向'+a[5]+'。再看一遍颜色的明暗、面积和单品材质。'
  $('#outfit').textContent=a[1];$('#event').textContent=a[5];$('#plan').textContent=a[3]
  focus(0)
 }
 function show(n,j=0){
  group=(n+count)%count;menu.value=group
  $('#rail').innerHTML=looks.slice(group*3,group*3+3).map(a=>`<button><img alt="${a[1]}" src="looks/${a[0]}.webp"><strong>${a[1]}</strong><small data-state="${a[6]==='否'?'candidate':'pending'}">${check(a)}</small></button>`).join('')
  all('#rail button').forEach((b,i)=>{
   b.onclick=()=>{set(i);$('#cut').scrollIntoView({behavior:reduced()?'instant':'smooth'})}
   if(!reduced())b.animate([{translate:'0 16px',opacity:.6},{translate:'0 0',opacity:1}],{duration:300+110*i})
  });set(j)
 }
 all('#lens button').forEach((b,j)=>b.onclick=()=>focus(j))
 $('#detailPic').onclick=$('#full').onclick=()=>open(looks.slice(group*3,group*3+3).map(a=>({src:'looks/'+a[0]+'.webp',label:a[0]+' · '+a[1]+' · '+check(a)})),pick)
 menu.onchange=()=>show(+menu.value);$('#prior').onclick=()=>show(group-1);$('#after').onclick=()=>show(group+1)
 $('#rail').onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault();const next=(all('#rail button').indexOf(e.target)+(e.key==='ArrowRight'?1:2))%3
  set(next);all('#rail button')[next].focus()
 }
 swap=set;show(0)
 window.sampleState={capture:()=>({group,pick,lens}),restore:s=>{show(s.group||0,s.pick||0);focus(s.lens||0)}}
}
if(!reduced()){
 const once=new IntersectionObserver(rows=>rows.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  once.unobserve(target)
  target.animate(write?[{transform:'perspective(880px) rotateX(-16deg)',opacity:.72},{transform:'none',opacity:1}]:[{translate:'0 18px',opacity:.68},{translate:'0 0',opacity:1}],{duration:560,easing:'ease-out'})
 }))
 all(write?'#sheets section,.carry img,#library button':'#sheets img,.carry img,.side h2').forEach(el=>once.observe(el))
}
const focusBox=write?$('#process'):$('#cut')
function draw(){
 const t=Math.min(1,Math.max(0,(innerHeight-focusBox.getBoundingClientRect().top)/(focusBox.offsetHeight+innerHeight)))
 focusBox.style.setProperty('--drift',reduced()?'0px':(t-.5)*80+'px')
}
addEventListener('scroll',draw,{passive:true});draw()
})()
