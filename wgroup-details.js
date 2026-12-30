;(()=>{
const root=document.createElement('section')
root.className='wg wg-'+id;root.id='studio-work'
document.querySelector('body>header').after(root)
const find=s=>root.querySelector(s),set=(s,x)=>find(s).textContent=x
const img=(src,alt='')=>'<img src="'+src+'" alt="'+alt+'">'
const cover=x=>img(x.src,x.label)
const look=x=>img('looks/'+x[0]+'.webp',x[1])
const buttons=t=>t.map((s,i)=>'<button data-i="'+i+'">'+s+'</button>').join('')
const begin=code=>{root.innerHTML='<div class="wg-sign"><a href="'+roomUrl(homeOf[id])+'">← '+rooms[homeOf[id]][0]+'</a><h1>'+current.n+'</h1><a href="#wg-more">继续浏览 ↓</a></div>'+code
 const hero=document.querySelector('.exhibit')
 const notes=document.createElement('details')
 notes.className='wg-notes'
 notes.id='wg-more'
 const title={shelf:'四部书稿的装帧',daughter:'生活册翻页预览',oracle:'三组词条原页',aiessay:'写作札记预览',yuanyuan:'人、采两组图文',glyphfilm:'三个时间点的画面',talent:'从一棵幼芽开始的对谈',bio:'物件与证词',ways:'章节脉络图',food:'讨论范围示意',reflections:'随笔意象',fashion:'第 1、22、47 组并排对照',style:'三个配色组的组合变化',dictionary:'三个配色组的单品搭配',fabric:'结与布料的变化',logo:'海浪、字标与罗盘',screen:'春日光线变化'}[id]
 notes.innerHTML='<summary><span>'+title+'</span><i>展开图示</i></summary>'
 root.after(notes)
 if(hero){
  const group=hero.closest('.sequence')||hero
  notes.append(group)
  const old=hero.querySelector('h1')
  if(old)old.remove()
  notes.ontoggle=()=>{if(notes.open)dispatchEvent(new Event('resize'))}
 }
 if(id==='fashion')find('.wg-sign a:last-child').innerText='查 228 套 ↓'
 const go={fashion:'.filters',ways:'#readChoice',shelf:'#content',logo:'#content'}[id]
 if(go)find('.wg-sign a:last-child').onclick=e=>{const to=document.querySelector(go);if(to){e.preventDefault();to.scrollIntoView({block:'start'})}}
}
const choose=(callback,n=0)=>{
 let b=[...root.querySelectorAll('[data-i]')]
 const select=i=>{
  b.forEach((btn,m)=>btn.setAttribute('aria-pressed',i===m));callback(i)
  if(!reduced()){
   const focus=find('.leafshot,output,blockquote,.wd-mat,.petalbox')
   if(focus)focus.animate([{opacity:.5,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'})
  }
 }
 b.forEach((btn,i)=>btn.onclick=()=>select(i))
 if(n!==null)select(n)
}
const grid=(a,b)=>'<div class="wg-grid"><div>'+a+'</div><div>'+b+'</div></div>'
const field=(title,min,max,v)=>'<label>'+title+'<input type="range" min="'+min+'" max="'+max+'" value="'+v+'"></label>'
function range(f){let r=find('input');r.oninput=()=>f(+r.value);r.oninput()}
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
switch(id){
case 'shelf':{
 begin('<div class="contact"><h2>十二页，四种工作。</h2><p>点任一页进入原稿，沿着同一部书继续翻阅。</p><div>'+books.flatMap((a,i)=>a.pages.map((p,j)=>'<button data-b="'+i+'" data-p="'+j+'">'+cover(p)+'<small>'+a.role+'　0'+(j+1)+'</small></button>')).join('')+'</div></div>')
 root.querySelectorAll('[data-b]').forEach((b,i)=>{b.onclick=()=>openPages(books[b.dataset.b].pages,+b.dataset.p)
 if(!reduced())b.animate([{opacity:.65,rotate:'5deg',translate:'0px 15px'},{opacity:1,rotate:'0deg',translate:'0px 0px'}],{duration:490,delay:i*42,fill:'backwards'})})
 break}
case 'yuanyuan':{
 let a=books[0]
 begin(grid('<small>编著　/　第 20、21 页</small><h2>人从何处来？</h2><p>从人的侧影走向今天的字形。拖动取景框，沿途观察笔画。</p>'+field('沿演变图移动',0,100,7)+'<button id="readHuman">对读字义 ↗</button>','<div class="scan">'+cover(a.pages[0])+'</div>'))
 range(i=>find('.scan img').style.objectPosition='50% '+i+'%')
 find('#readHuman').onclick=()=>openPages(a.pages,1);break
}
case 'oracle':{
 const a=books[1].pages
 begin('<h2>一个词，两重读法。</h2><div class="wg-dict"><div>'+buttons(['人生','山川','光明'])+'</div><button class="leafshot"></button><div><h3>字形与词义</h3><p></p><h3>延伸追问</h3><output></output></div></div>')
 choose(i=>{find('.leafshot').innerHTML=cover(a[i]);find('.leafshot').onclick=()=>openPages(a,i);set('p',['从人的侧影和幼芽破土读起。','分开看山与水流的形象。','对照“光”和“明”的字形。'][i]);set('output',['什么样的环境更适合一个人成长？','一座山和一条河，怎样写出一片地域？','眼前的亮，如何延伸到心里的明白？'][i])})
 break}
case 'daughter':{
 const a=books[2]
 begin(grid('<div class="post">'+a.pages.map((p,i)=>'<button data-i="'+i+'">'+cover(p)+'</button>').join('')+'</div>','<small>生活册　 /　 第一章章末编辑文章</small><h2>从准备养育<br>到放手</h2><p>我担任主编，将节目里的 556 组问答编入三册。这里读到的是我参与整理的编辑文字。</p><p>点任一原页，开始试读。</p>'))
 choose(i=>openPages(a.pages,i),null)
 break}
case 'aiessay':{
 begin('<div class="signalPage"><small>策划与写作　/　28 场访谈整理</small><h2>谁在替我判断？</h2><button>'+cover(books[3].pages[0])+'</button><label><input type="checkbox"> 显示我的追问</label><output>作者札记摘页，点图放大。正文筹备中。</output></div>')
 find('button').onclick=()=>reader(3)
 find('input').onchange=e=>set('output',e.target.checked?'个人 AI 越来越懂我时，我还会主动核对它的判断吗？':'作者札记摘页，点图放大。正文筹备中。')
 break}
case 'glyphfilm':{
 begin('<div class="wg-film"><small>本机早期试验　/　公开短片</small><h2>刻痕留在了哪里？</h2><video playsinline muted preload="metadata" poster="media/h3.webp" controls src="media/h3.mp4"></video>'+field('拖动检查字形',0,123,0)+'<output>第 1 帧</output></div>')
 const v=find('video'),r=find('input')
 const update=()=>{if(v.readyState){v.currentTime=+r.value/24;set('output','第 '+(+r.value+1)+' 帧')}}
 r.oninput=()=>{v.pause();update()}
 v.onloadedmetadata=update
 v.ontimeupdate=()=>{if(!v.paused){r.value=Math.floor(v.currentTime*24);set('output','第 '+(+r.value+1)+' 帧')}}
 document.addEventListener('play',e=>{if(e.target.matches('video,audio'))document.querySelectorAll('video,audio').forEach(x=>{if(x!==e.target)x.pause()})},true)
 break}
case 'talent':{
 begin(grid('<div class="bud"><i>生</i></div>','<small>成长访谈示例　 /　 不作心理诊断</small><h2>哪一次，你做得格外顺手？</h2><p>从“生”的幼芽意象回到具体的一次行动。选一个角度，看看接下来该问什么。</p>'+buttons(['当时的行动','他人的反馈','再试一次'])+'<output></output>'))
 choose(i=>{set('output',['先回忆当时亲手做完的那一步。','如果问同伴，他们看到了什么变化？','换一个场合，怎么重复那一步？'][i]);find('.bud').style.setProperty('--lift',i*12+'px')});break
}
case 'bio':{
 begin('<div class="notePad"><small>《平凡赴死》　/　生命史采访练习</small><h2>一件旧物，三条线索。</h2><p>回想一件留存至今的旧物。勾出你能亲自核对的部分。</p>'+['我亲眼见过它','有人说起它的来历','能找到照片或记录'].map(s=>'<label><input type="checkbox"> '+s+'</label>').join('')+'<output>一件旧物是谁留下的？</output></div>')
 root.onchange=()=>{let a=[...root.querySelectorAll('input')].map(e=>e.checked);set('output',!a[0]?'先找一位亲眼见过它的人。':!a[1]?'记录记忆中的场景，另寻讲述者。':!a[2]?'把转述与亲历分开写，再核对时间。':'将三种材料放在一起，对照有没有分歧。')};break
}
case 'ways':{
 let parts=readings.ways
 begin('<h2>从哪里开始读？</h2><div class="paths">'+buttons(parts.map((a,i)=>'<i>'+['壹','伍','拾柒'][i]+'</i>'+['感受','动机','行动'][i]))+'</div><blockquote><b></b><p></p><button>继续读这章 ↓</button></blockquote>')
 choose(i=>{set('blockquote b',parts[i][0]);set('blockquote p',parts[i][1]);find('blockquote button').onclick=()=>{const b=document.querySelectorAll('#readChoice button')[i];b.click();b.scrollIntoView({block:'center'})}});break
}
case 'food':{
 begin(grid('<div class="focusPlate"><i>食品安全</i></div>','<small>非虚构选题构想</small><h2>一本书写多大？</h2><p>将两种写法放在同一个取景框里，试着收窄讨论范围。</p>'+field('改变选题范围',0,10,1)+'<output></output>'))
 range(v=>{find('.focusPlate').style.setProperty('--rim',6+v*3+'%');set('output',v<5?'广角　/　多种生存风险如何放在同一框架里？':'近景　/　只写食品安全，怎样让普通读者看懂？')});break
}
case 'reflections':{
 begin('<div class="wg-reflect"><h2>留一句，再回望。</h2><p>随笔主题　/　以下是阅读提问，草稿尚未定稿。</p>'+buttons(['情境','慈悲','布施'])+'<output></output></div>')
 choose(i=>{set('output',['这次判断，换一个处境还成立吗？','我是否真正听过对方的需要？','给出什么之前，先要明白什么？'][i]);find('.wg-reflect').style.backgroundPosition=[12,51,89][i]+'% 50%'})
 break}
case 'fashion':{
 begin('<div class="wd-show"><h2>明天，去哪里？</h2><div>'+buttons(['通勤','约会','周末','展览'])+'</div><div class="wd-mat"></div><button class="again">再看三套　↻</button></div>')
 let cursor=0,rows=[]
 function next(){const trio=Array.from({length:3},(_,j)=>rows[(cursor+j)%rows.length])
 find('.wd-mat').innerHTML=trio.map((a,j)=>'<button>'+look(a)+'<span>'+a[0]+'　'+a[2]+(a[6]==='否'?'':a[6]==='是'?' · 待重做':' · 局部重做待确认')+'</span></button>').join('')
 root.querySelectorAll('.wd-mat button').forEach((b,j)=>b.onclick=()=>openPages(trio.map(a=>({src:'looks/'+a[0]+'.webp',label:a[1]+'　'+a[5]+'　'+a[2]+(a[6]==='否'?'':a[6]==='是'?' · 待重做':' · 局部重做待确认')})),j))
 cursor=(cursor+3)%rows.length}
 choose(i=>{
   const place=['通勤','约会','周末','展览'][i];
   const rank=a=>(a[6]==='否'?20:0)+(a[1].includes(place)?10:0)+(a[5].split('、')[0].includes(place)?6:0)-a[5].split('、').length;
   rows=looks.filter(a=>a[5].includes(place)).sort((a,b)=>rank(b)-rank(a));
   cursor=0;next()
 })
 const selected=looks.find(a=>a[0]===params.get('look'))
 if(selected){
  const trio=looks.filter(a=>a[0].slice(0,3)===selected[0].slice(0,3))
  root.querySelectorAll('.wd-show [data-i]').forEach(b=>b.setAttribute('aria-pressed','false'))
  rows=trio;cursor=0;next()
  set('.wd-show h2','沿用配色 '+selected[0].slice(0,3))
  const target=[...root.querySelectorAll('.wd-mat button')][trio.indexOf(selected)]
  target.classList.add('chosen')
  root.querySelectorAll('.wd-show [data-i]').forEach(b=>b.addEventListener('click',()=>set('.wd-show h2','明天，去哪里？')))
  find('.again').hidden=true
  root.querySelectorAll('.wd-show [data-i]').forEach(b=>b.addEventListener('click',()=>find('.again').hidden=false))
 }
 find('.again').onclick=()=>{next();if(!reduced())find('.wd-mat').animate([{opacity:.65,translate:'-15px 0'},{opacity:1,translate:'0 0'}],{duration:340})};break
}
case 'style':{
 begin(grid('<div class="toneFit">'+look(looks[0])+look(looks[2])+'</div>','<small>配色 001　/　轮廓比较</small><h2>驼色与藏蓝。</h2><p>把两套长大衣放在相同位置，拖动分界线比较明暗关系与颜色面积。</p>'+field('A　↔　C',0,100,45)+'<button>翻阅设计总览 ↗</button>'))
 range(n=>find('.toneFit').style.setProperty('--split',n+'%'));find('button').onclick=openBoards;break
}
case 'dictionary':{
 begin('<h2>从一件单品找搭配。</h2><p>用图鉴中的单品名称检索现有搭配记录。</p><input type="search" placeholder="围巾、风衣、皮鞋…" aria-label="按单品检索" value="围巾"><output></output><div class="wd-mat"></div>')
 const q=find('input')
 q.oninput=()=>{const rows=looks.filter(a=>a[3].includes(q.value.trim()));set('output',rows.length?'找到 '+rows.length+' 套，展示前 '+Math.min(3,rows.length)+' 套':'没有匹配，可试试“风衣”。')
 find('.wd-mat').innerHTML=rows.slice(0,3).map(a=>'<a href="fashion/index.html?look='+a[0]+'">'+look(a)+a[3]+'</a>').join('')}
 q.oninput();break
}
case 'fabric':{
 begin(grid('<div class="threads">'+Array.from({length:15},(_,i)=>'<i style="--k:'+i+'"></i>').join('')+'</div>','<small>结构构想　/　交织示意</small><h2>在交点上收紧。</h2><p>改变两组线之间的夹角，观察菱形的宽窄。这里只呈现结构设想，尚未打样。</p>'+field('交织角度',7,50,25)+'<output></output>'))
 range(n=>{find('.threads').style.setProperty('--turn',n+'deg');set('output','两组线分别倾斜 '+n+'°')});break
}
case 'logo':{
 begin('<div class="marktest"><small>大海火焰　/　标志过程稿</small><h2>缩小之后，还认得吗？</h2><div>'+[0,1,2].map(i=>img('media/sign'+i+'.webp','标志方案 '+(i+1))).join('')+'</div>'+field('缩放比较',20,100,92)+'</div>')
 range(n=>find('.marktest').style.setProperty('--s',n/100));break
}
case 'screen':{
 begin(grid('<div class="petalbox"><div></div>'+Array.from({length:20},(_,i)=>'<i style="--x:'+(i*11%97)+'%;--d:-'+i*.57+'s"></i>').join('')+'</div>','<small>构图试验　/　网页模拟</small><h2>落在屏幕里的春天。</h2><p>把花瓣换到不同的画幅，比较动线与留白。原样片与人物素材保留在本机。</p>'+buttons(['桌面','手机'])+'<button class="halt">暂停</button>'))
 const frame=find('.petalbox')
 choose(i=>frame.dataset.tall=i)
 frame.classList.toggle('paused',reduced())
 const label=()=>set('.halt',frame.classList.contains('paused')?'继续':'暂停')
 find('.halt').onclick=()=>{frame.classList.toggle('paused');label()};label();break
}
}

if(id==='shelf'){
 const key=params.get('proof')
 if(key&&/^[0-3]-[0-3]$/.test(key)){
  const [n,j]=key.split('-')
  if(books[n]?.pages[j]){
   find('[data-b="'+n+'"][data-p="'+j+'"]').classList.add('chosen')
   const tip=find('.contact p')
   tip.textContent='书签　/　'+books[n].title+'　·　'+books[n].pages[j].label
   tip.insertAdjacentHTML('afterend','<button class="reopen">打开标记页 ↗</button>')
   find('.reopen').onclick=()=>openPages(books[n].pages,+j)
  }
 }
}
})()

;(()=>{
const box=document.querySelector('#studio-work'),q=s=>box.querySelector(s),qa=s=>[...box.querySelectorAll(s)],old=document.querySelector('#wg-more')
const add=(e,html)=>e.insertAdjacentHTML('beforeend',html)
const button=(e,t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>f(b);e.append(b);return b}
const detail=(t,e=box)=>{let p=document.createElement('p');p.className='w9sub';p.textContent=t;e.append(p);return p}
const motion=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches
const showCards=(e,arr,fn)=>{const pick=arr.map((el,i)=>button(e,el,b=>{pick.forEach(o=>o.setAttribute('aria-pressed',o===b));fn(i,b)}));return pick}
const thumb=(s,n)=>'<img loading="lazy" src="'+s+'" alt="'+n+'">'
const playMotion=el=>{if(motion())el.animate([{transform:'translateY(8px) scale(.99)'},{transform:'none'}],{duration:270,easing:'ease-out'})}
const start=q('.wg-sign a:last-child')
if(old){
 const stem=old.querySelector('button,input,video,audio')
 if(stem){document.querySelector('main').after(old)}
 else old.remove()
 if(!start.onclick){start.href='#content';start.textContent='作品记录 ↓'}
}
if(id==='shelf'){
 qa('.contact button').forEach((b,j)=>{const book=books[b.dataset.b],p=book.pages[b.dataset.p];b.querySelector('small').textContent=book.title+' · '+(+b.dataset.p+1);b.ariaLabel='阅读 '+book.title+' '+p.label})
}
if(id==='yuanyuan'){
 const a=books[0]
 const spread=document.createElement('section');spread.className='w9spread'
 spread.innerHTML='<div><small>可放大阅览　 /　 编著</small><h2>一个「人」，两面看。</h2><p>左边追索字形的变化，右边看这个字怎样回到日常生活。</p></div><div></div>'
 box.append(spread)
 a.pages.slice(0,2).forEach((p,j)=>{const b=button(spread.lastChild,'',()=>openPages(a.pages,j));b.innerHTML=thumb(p.src,p.label)+'<span>'+p.label+'</span>'})
 start.textContent='两页对读 ↓';start.onclick=e=>{e.preventDefault();spread.scrollIntoView({block:'center'});playMotion(spread.lastChild)}
 const single=button(spread.firstChild,'换看「采」的字形 ↗',()=>openPages(a.pages,2))
 q('.scan').innerHTML='<button class="previewLeaf" aria-label="放大人字形原页">'+q('.scan').innerHTML+'</button>'
 q('.previewLeaf').onclick=()=>openPages(a.pages,0)
}
if(id==='oracle'){
 const e=q('.wg-dict>div:last-child')
 const jump=button(e,'放大这一条',()=>q('.leafshot').click())
 qa('[data-i]').forEach((b,i)=>b.addEventListener('click',()=>{jump.textContent='放大「'+b.textContent+'」词条';playMotion(q('.leafshot'))}))
}
if(id==='daughter'){
 add(q('.wg-grid>div:last-child'),'<div class="spine9">'+[['公共上册',362],['公共下册',282],['生活册',326]].map(([name,n])=>'<div style="flex:'+n+'">'+name+'<br>'+n+' 页</div>').join('')+'</div>')
}
if(id==='aiessay'){
 const pages=books[3].pages
 const e=q('.signalPage')
 let index=0;const leaf=q('button')
 leaf.onclick=()=>openPages(pages,index)
 const tray=document.createElement('nav');e.append(tray)
 showCards(tray,pages.map((a,i)=>'札记 '+(i+1)),i=>{index=i;leaf.innerHTML=thumb(pages[i].src,pages[i].label);playMotion(leaf)})[0].click()
}
if(id==='glyphfilm'){
 const local=q('video'),slider=q('input');const e=q('.wg-film')
 document.querySelector('main video[src="media/h3.mp4"]')?.remove()
 document.querySelector('main .stills')?.remove()
 const strip=document.createElement('div');strip.className='glyph9';e.append(strip)
 for(const [j,n] of [0,60,120].entries()){
  let b=button(strip,'',()=>{slider.value=n;slider.oninput()})
  b.innerHTML=thumb('cuts/h3-'+j+'.jpg','字形试验时间点')+'<span>'+n/24+' 秒</span>'
 }
 local.addEventListener('timeupdate',()=>strip.style.setProperty('--pct',100*local.currentTime/(local.duration||5.17)+'%'))
}
if(id==='talent'){
 const e=q('.wg-grid>div:last-child')
 const example=detail('访谈示例　/　一次集体讨论里，我画了一张图。',e)
 qa('[data-i]').forEach((b,i)=>b.addEventListener('click',()=>example.textContent=['具体动作　/　把几种相反的意见画在同一张纸上。','可见反馈　/　有人指着图，指出了彼此都没发现的交集。','换个场景　/　下次讨论换一个主题，再试一次。'][i]))
}
if(id==='bio'){
 const sheet=q('.notePad')
 const bar=document.createElement('progress');bar.max=3;bar.value=0;bar.ariaLabel='已核对的线索';sheet.append(bar)
 box.addEventListener('change',()=>bar.value=qa('input:checked').length)
 button(sheet,'重新核对',()=>{qa('input').forEach(a=>a.checked=false);bar.value=0;box.onchange()})
}
if(id==='ways'){
 const book=q('blockquote')
 const label=detail('任选一条路径，进入对应章节。',book)
 qa('[data-i]').forEach((b,i)=>b.addEventListener('click',()=>label.textContent='已选 '+b.textContent+'　·　可继续阅读全文选段'))
}
if(id==='food'){
 const e=q('input'),f=q('.focusPlate i')
 e.addEventListener('input',()=>{f.textContent=e.value<5?'生存风险':'食品安全';f.style.letterSpacing=(10-e.value)*.008+'em'});e.dispatchEvent(new Event('input'))
}
if(id==='reflections'){
 const s=q('.wg-reflect');const keep=detail('选择一个词，记下这次阅读的追问。',s)
 button(s,'留在页边',()=>{keep.textContent=q('[aria-pressed=true]').textContent+'　·　'+q('output').textContent;playMotion(keep)})
}
const status=a=>a[6]==='否'?a[2]:a[6]==='是'?'待重做':'局部重做 / 人工确认'
if(id==='fashion'){
 const deck=q('.wd-show'),mat=q('.wd-mat'),tools=document.createElement('div')
 tools.className='w9tools';mat.before(tools)
 add(tools,'<label>按配色对照 <select><option value="">选择 001—076</option></select></label>')
 const menu=tools.querySelector('select')
 for(let j=0;j<looks.length;j+=3)menu.add(new Option(looks[j][0].slice(0,3)+' · '+looks[j][1],j))
 menu.onchange=()=>{
  if(menu.value===''){qa('.wd-show [data-i]')[0].click();return}
  const j=+menu.value,group=looks.slice(j,j+3)
  qa('.wd-show [data-i]').forEach(b=>b.setAttribute('aria-pressed','false'))
  q('.again').hidden=true
  q('h2').textContent='配色 '+group[0][0].slice(0,3)
  mat.replaceChildren()
  for(const [i,a] of group.entries()){
   const b=button(mat,'',()=>openPages(group.map(o=>({src:'looks/'+o[0]+'.webp',label:o[1]+'　'+status(o)})),i))
   b.innerHTML=thumb('looks/'+a[0]+'.webp',a[1])+'<span>'+a[0]+'　'+a[1]+'<br>'+status(a)+'</span>'
  }
  playMotion(mat)
 }
 qa('.wd-show [data-i]').forEach(b=>b.addEventListener('click',()=>{menu.value='';q('.again').hidden=false;q('h2').textContent='明天，去哪里？'}))
}
if(id==='style'){
 const e=q('.wg-grid>div:last-child'),fit=q('.toneFit')
 const label=detail('001A　驼色冬日通勤　 /　001C　藏蓝冬日城市层次',e)
 const choices=showCards(e,['001','022','047'],i=>{
  let g=[0,63,138][i],a=looks[g],c=looks[g+2]
  fit.innerHTML=[a,c].map(v=>thumb('looks/'+v[0]+'.webp',v[1])).join('')
  q('small').textContent='配色 '+a[0].slice(0,3)+'　/　左右对照'
  q('h2').textContent=i?'比较轮廓和色块。':'驼色与藏蓝。'
  q('p').textContent='让两套造型占据相同位置，拖动分界线看明暗关系与颜色面积。'
  label.textContent=[a,c].map(x=>x[0]+'　'+x[1]+'（'+status(x)+'）').join(' / ');playMotion(fit)
 })
 choices[0].setAttribute('aria-pressed','true')
}
if(id==='dictionary'){
 const input=q('input'),list=q('.wd-mat')
 let page=0;const back=button(box,'上一组',()=>{page--;refresh()}),next=button(box,'下一组',()=>{page++;refresh()})
 function refresh(){
  const found=looks.filter(v=>v[3].includes(input.value.trim()))
  const pageCount=Math.ceil(found.length/3)
  list.innerHTML=found.slice(page*3,page*3+3).map(v=>'<a href="fashion/index.html?look='+v[0]+'">'+thumb('looks/'+v[0]+'.webp',v[1])+'<b>'+v[0]+'　'+status(v)+'</b><br>'+v[3]+'</a>').join('')
  q('output').textContent=found.length?found.length+' 套　/　第 '+(page+1)+' 组，共 '+pageCount+' 组':'没有匹配，可试试“风衣”。'
  back.disabled=page<=0;next.disabled=page+1>=pageCount
 }
 input.oninput=()=>{page=0;refresh()};refresh()
}
if(id==='fabric'){
 const root=q('.wg-grid>div:last-child'),el=q('.threads')
 const draw=top=>{const n=+q('input').value;const a='<path d="M0 80H160" stroke="#eed1a0" stroke-width="24" transform="rotate('+(90+n)+' 80 80)"/>',b='<path d="M0 80H160" stroke="#b86133" stroke-width="24" transform="rotate('+(90-n)+' 80 80)"/>'
  const svg=q('.weave9');svg.innerHTML=(top?a+b:b+a);svg.dataset.over=top?'1':'0'}
 add(el,'<svg class="weave9" aria-label="交织点放大示意" viewBox="0 0 160 160"></svg>')
 const over=button(root,'将棕线压到上方',b=>{let top=q('.weave9').dataset.over==='0';draw(top);b.textContent=top?'将米色线压到上方':'将棕线压到上方';playMotion(q('.weave9'))})
 q('input').addEventListener('input',()=>draw(q('.weave9').dataset.over==='1'));draw(false)
}
if(id==='logo'){
 const el=q('.marktest'),swatch=q('.marktest>div')
 showCards(el,['白纸','深蓝纸','牛皮纸'],i=>swatch.style.background=['#fff','#1d2935','#ba915f'][i])
}
if(id==='screen'){
 const e=q('.petalbox'),b=q('.halt').parentElement
 if(motion())showCards(b,['慢落','轻风','急雨'],i=>e.style.setProperty('--fall',[13,7,3][i]+'s'))
}
})()
;(()=>{
if(id!=='fashion')return
const seen=new Map(looks.map(o=>[o[0],o]))
const info=x=>x[6]==='否'?x[2]:x[6]==='是'?'待重做':'局部重做 / 人工确认'
const ref=new URLSearchParams(location.search).get('look')
const pick=/^\d+$/.test(ref)?looks[+ref]?.[0]:ref
const target=document.getElementById('looks')
function mark(){
 for(const b of target.querySelectorAll('[data-look]')){
  const code=b.dataset.look
  b.classList.toggle('look9active',code===pick)
  b.querySelector('small').textContent=code+' · '+info(seen.get(code))
 }
}
function highlight(code){
 const trio=looks.filter(v=>v[0].slice(0,3)===code.slice(0,3))
 document.querySelectorAll('#pair .grid>div').forEach((el,j)=>{
  el.classList.toggle('look9active',trio[j][0]===code);el.querySelector('small').textContent=trio[j][0]+' · '+info(trio[j])
 })
}
target.addEventListener('click',e=>{const b=e.target.closest('[data-look]');if(b)highlight(b.dataset.look)})
new MutationObserver(mark).observe(target,{childList:true})
mark()
if(seen.has(pick)){
 const index=looks.findIndex(x=>x[0]===pick)
 if(/^[0-9]+$/.test(ref)){
  const sel=document.querySelector('.w9tools select')
  sel.value=String(index-index%3);sel.onchange()
  document.querySelectorAll('.wd-mat button')[index%3].classList.add('look9active')
 }
 addEventListener('load',()=>{
  const target=document.querySelector('#looks [data-look="'+pick+'"]')
  if(target){target.click();const selected=document.querySelector('#pair .look9active');if(selected){selected.tabIndex=-1;selected.focus({preventScroll:true});selected.scrollIntoView({behavior:'instant',block:'center'})}}
 },{once:true})
}
})()
;(()=>{
 const dom=document.querySelector('#content'),zone=document.querySelector('#studio-work')
 if(!zone||!dom)return
 document.body.classList.add('print9')
 const pick=s=>zone.querySelector(s),next=document.querySelector('.nextWork'),rel=document.querySelector('.family')
 if(next&&rel){
  if(![...rel.querySelectorAll('a')].some(a=>a.href===next.href)){
   const a=document.createElement('a')
   a.href=next.href;a.textContent=next.querySelector('h2').textContent;rel.firstElementChild?.after(a)
  }
  next.remove()
 }
 const rec=dom.querySelector('.recordText')
 const pen=(root,tag,cls,words)=>{const el=document.createElement(tag);el.className=cls;el.textContent=words;root.append(el);return el}
 const btn=(root,t,f)=>{let b=pen(root,'button','end9bt',t);b.type='button';b.onclick=f;return b}
 if(rec){
  const note=document.createElement('aside');note.className='postscript9'
  pen(note,'small','',rec.querySelector('small').textContent.split('/')[0])
  pen(note,'h3','',rec.querySelector('h2').textContent)
  pen(note,'p','',rec.querySelector('section').textContent)
  rec.replaceWith(note)
  if(id==='glyphfilm'){
   const h=dom.querySelector('h2');if(h)h.remove()
   note.querySelector('h3').textContent='从三镜试验到十段动作'
   const link=pen(note,'a','end9bt','去原书看字形 ↗');link.href='project/yuanyuan/index.html'
  }
  if(id==='bio'){
   const status=pen(note,'output','bio9','')
   const draw=()=>status.textContent=[...zone.querySelectorAll('input')].map((c,i)=>c.checked?'✓ 0'+(i+1):'○ 0'+(i+1)).join('　　 ')
   zone.addEventListener('change',draw);zone.addEventListener('click',draw);draw()
  }
  if(id==='food'){
   const status=pen(note,'output','lens9','')
   const draw=()=>{let v=+pick('input').value;status.textContent=v<5?'选题一　/　生存风险':'选题二　/　食品安全';status.style.setProperty('--crop',v*2+'%')}
   pick('input').addEventListener('input',draw);draw()
  }
  if(id==='reflections'){
   const remembered=pen(note,'blockquote','',pick('.w9sub').textContent)
   new MutationObserver(()=>remembered.textContent=pick('.w9sub').textContent).observe(pick('.w9sub'),{childList:true})
  }
  if(id==='fabric'){
   const out=pen(note,'div','knots9','')
   const refresh=()=>{const src=pick('.weave9');out.innerHTML=src.outerHTML;out.firstChild.classList.remove('weave9');let text=src.dataset.over==='1'?'棕线':'米色线';pen(out,'p','',text+'在上　/　'+pick('input').value+'°')}
   zone.addEventListener('input',refresh);zone.addEventListener('click',refresh);refresh()
  }
  if(id==='screen'){
   const pairs=pen(note,'div','frames9','')
   for(let [i,t]of ['桌面','手机'].entries()){
    const tab=zone.querySelectorAll('[data-i]')[i]
    if(tab)btn(pairs,tab.textContent,()=>{tab.click();pick('.petalbox').scrollIntoView({block:'center'})})
   }
  }
  if(id==='dictionary'){
   const out=pen(note,'div','gloss9','')
   for(const term of ['外套','风衣','皮鞋','衬衫','针织','围巾','裙']){
    const count=looks.filter(x=>x[3].includes(term)).length
    if(count)btn(out,term+' · '+count,()=>{let f=pick('input');f.value=term;f.dispatchEvent(new Event('input'));f.focus({preventScroll:true});f.scrollIntoView({block:'center'})})
   }
  }
  if(id==='talent'){
   const example=dom.querySelector('.casebook')
   const list=example?[...example.querySelectorAll('article')]:[]
   zone.querySelectorAll('[data-i]').forEach((b,i)=>b.addEventListener('click',()=>list.forEach((l,n)=>l.classList.toggle('chosen9',n===i))))
  }
 }
 if(id==='shelf'){
  const volumes=[...dom.querySelectorAll('.volume')]
  for(const [j,v]of volumes.entries()){const mark=pen(v,'small','index9','0'+(j+1));v.prepend(mark)}
 }
 const n=['yuanyuan','oracle','daughter','aiessay'].indexOf(id)
 if(n!==-1){
  const panel=dom.querySelector('.volume'),book=books[n],caption=panel.querySelector('div')
  const strip=pen(caption,'div','bottomPages9','')
  for(const [j,p] of book.pages.entries()){
   const b=btn(strip,p.label||'选页 '+(j+1),()=>openPages(book.pages,j))
   b.setAttribute('aria-label','放大 '+p.label)
  }
  const old=panel.querySelector('button.chip');if(old)old.remove()
  if(id==='oracle'){
   const words=['人生','山川','光明']
   zone.querySelectorAll('[data-i]').forEach((el,i)=>el.addEventListener('click',()=>{
    const img=panel.querySelector('.cover img');img.src=book.pages[i].src;img.alt=words[i]+'词条';panel.querySelector('.cover').onclick=()=>openPages(book.pages,i)
   }))
  }
  if(id==='yuanyuan'){panel.querySelector('h2').textContent='再看一个「采」字';panel.querySelector('.cover img').src=book.pages[2].src;panel.querySelector('.cover img').alt=book.pages[2].label;panel.querySelector('.cover').onclick=()=>openPages(book.pages,2)}
 }
 if(id==='logo'){
  const cols=[...dom.querySelectorAll('.grid>button')]
  const slide=pick('input')
  if(slide)slide.addEventListener('input',()=>cols.forEach(b=>b.style.setProperty('--zoom9',slide.value+'%')))
 }
 if(id==='fashion'){
  const list=dom.querySelector('#looks')
  if(list){
   const go=pen(dom,'button','back9','↑　筛选造型')
   go.onclick=()=>{const unit=dom.querySelector('.filters');unit.scrollIntoView({block:'center'});unit.querySelector('input,select')?.focus({preventScroll:true})}
   const update=()=>go.hidden=scrollY<innerHeight*2
   addEventListener('scroll',update,{passive:true});update()
  }
 }
})()
