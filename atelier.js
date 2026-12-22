(()=>{
const home=$('.heads'),content=$('#content'),bookIndex=booksIds.indexOf(id),appIndex=apps.findIndex(i=>i.id===id)
const movies={games:['light','fold','town','town-story'],film:['lhasa','hajimete'],light:['light'],fold:['fold'],town:['town','town-story'],h3:['h3'],glyphfilm:['h3'],ferry:['ferry']}[id]
const title={light:'潮灯镇',fold:'鹤川镇',town:'回味城','town-story':'第一碗',lhasa:'拉萨独行',hajimete:'初めて',h3:'字形生成',ferry:'最后一次拉铃'}
const isWardrobe=['fashion','style','dictionary','mirror'].includes(id),isBook=bookIndex>=0||id==='shelf',isApp=appIndex>0||id==='apps'
const cfg=editions[id],index=list.indexOf(current),kind=cfg?cfg.env:movies?'theatre':id==='music'?'record':isBook?'library':isWardrobe?'closet':isApp?'mobile':id
const reduce=()=>reduceMotion.matches||params.has('reducedMotion')
const two=n=>String(n).padStart(2,'0'),pic=(src,cl='')=>`<img class="${cl}" alt="" src="${src}" draggable="false">`
const pick=(s,fn)=>s.forEach((el,j)=>el.addEventListener('click',()=>fn(j)))
const bar=document.createElement('section')
bar.className='exhibit '+kind
bar.setAttribute('aria-label','作品展示')
document.body.classList.add('edition','theme-'+kind)
const flip=cfg&&['onehundred','mentor','story','leader','culture','cat','routes','table','portal','bookplans','culturelab','virtual','sales','magic','bio','reflections','feel','police','filmideas','ice','sop','workflows','business','mckee','detect','food','star','learning','eq','fabric','notes'].includes(id)
if(flip)bar.classList.add('reverse')
let drive=null, pin=null, beat=0, skipScroll=false
const heading=home.querySelector('h1').innerText, introText=home.querySelector('p')?.innerText||current?.a||''
const lineBreak={h3:'MiniMax H3<br>本地视频实验',light:'侠女游戏<br>潮灯镇',music:'音乐与<br>词曲实验',games:'三款游戏<br>试玩室',models:'模型轻量化<br>与蒸馏',robot:'人形机器人<br>的性格系统',campus:'微型大学区',bugs:'昆虫成长<br>观察挑战营',police:'22 世纪日本<br>警视厅二三事',tarot:'我的 AI 塔罗牌<br>能预言事情走向',world:'认知世界<br>新闻分析',star:'星星陪伴<br>学习界面',fold:'折境 · 鹤川镇',town:'回味城<br>一起生活吧',leader:'企业主关系与<br>边界体验营',glyphfilm:'渊源<br>字形影像实验',screen:'春日相遇<br>动态屏保',train:'动词与形容词<br>变形练习',mirror:'魔镜 App',archive:'全部项目'}
let eyebrow=current?current.c+'　 /　 '+current.t:home.querySelector('small').innerText
const jumpText={campus:'看课程安排',robot:'模拟称呼记忆',models:'试算权重占用',manage:'安排一天',pitch:'试算工时',cardsbiz:'写生日祝福',business:'试算交付',ecom:'试算开支',clock:'模拟定时任务',h3:'实验参数',world:'简报测试',talent:'访谈示例',table:'交换角色',archive:'查找项目',apps:'浏览应用',eq:'开始情境练习',travel:'定制行程',n5:'答一道题',bugs:'进入观察营',stories:'阅读试稿',ways:'翻阅选章',logo:'查看方案',fashion:'浏览 228 套',style:'翻阅总览',about:'查看时间线',music:'全部曲目',film:'完整片库',games:'全部试玩'}
let mainText=jumpText[id]||(appIndex>0?'打开练习':isBook?'作品介绍':movies?'影片记录':({创业:'项目构想',技术:'工作记录',知识:'整理方法',书写:'创作札记',研究:'研究笔记',影像:'幕后记录',设计:'设计思路',游戏:'设计思路',应用:'项目介绍'}[current?.c]||'项目介绍'))
const caption=id==='archive'?'100 项作品与探索，按领域、能力或进度查找。':introText
bar.innerHTML=`<div class="landscape"></div><div class="scenelight"></div><div class="frame">
 <div class="statement"><div class="rubric"><i></i>${eyebrow}</div><h1 class="${heading.length>7?'long':''}">${lineBreak[id]||heading}</h1>
 <p>${caption}</p><div class="perform"></div></div>
 <div class="object"></div></div>
 <div class="rail"><div class="dialpad"></div><button class="jump">${mainText}　↓</button></div><div class="tooth"></div>`
$('body>header').after(bar)
home.remove()
$('.breadcrumb')?.remove()
const art=$('.object'),back=$('.landscape'),tools=$('.perform'),panel=$('.dialpad'),jump=$('.jump')
const shell=$('#content .folio'),ref=shell?.querySelector('small')
if(ref&&current)ref.innerText=match[current.c]
shell?.querySelector('.glyph')?.remove()
if(id==='about'&&shell){shell.insertAdjacentHTML('beforeend',pic('media/sail-s.webp','about-ship'))}
if(current&&shell){
 shell.classList.add('journal')
 shell.insertAdjacentHTML('afterbegin','<aside><span>'+two(index+1)+'</span><small>'+current.c+'　/　'+current.t+'</small></aside>')
}
jump.onclick=()=>{
 skipScroll=true
 if(id==='bugs'){location.href='camp/index.html';return}
 if(id==='style'){openBoards();return}
 let target=$( {archive:'.filters',apps:'.applist',eq:'.exercise',travel:'.exercise',n5:'#nq',stories:'#readChoice',ways:'#readChoice',fashion:'.filters',film:'#filmfilters',music:'.track'}[id]||'#content')||content
 target.scrollIntoView({behavior:reduce()?'instant':'smooth',block:'start'})
}
const button=(label,fn)=>{let e=document.createElement('button');e.className='performer';e.innerText=label;e.onclick=fn;tools.append(e);return e}
function picture(src){back.innerHTML=pic(src,'source')}
function selector(arr,change,initial=0){
 let active=-1
 panel.innerHTML=arr.map((name,j)=>`<button class="step"><span>${two(j+1)}</span>${name}</button>`).join('')
 const steps=Array.from(panel.children)
 function select(n){
  if(n===active)return
  active=(n+arr.length)%arr.length
  bar.dataset.step=active
  steps.forEach((e,i)=>e.setAttribute('aria-pressed',i===active))
  change(active)
 }
 pick(steps,select)
 if(cfg || movies || appIndex>0 || isWardrobe || isBook)drive={total:arr.length,select}
 panel.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(active+(e.key==='ArrowLeft'?-1:1));steps[active].focus()}}
 let start
 art.addEventListener('touchstart',e=>{let t=e.touches[0];start=[t.clientX,t.clientY]},{passive:true})
 art.addEventListener('touchend',e=>{let t=e.changedTouches[0];if(start&&Math.abs(t.clientX-start[0])>55&&Math.abs(t.clientY-start[1])<42)select(active+(t.clientX<start[0]?1:-1));start=null},{passive:true})
 select(initial)
 return ()=>select(active+1)
}
const action=(n,label)=>`<button class="artwork" aria-label="${label}">${n}</button>`
if(cfg){
 bar.classList.add('illustrated','draw-'+cfg.obj)
 back.innerHTML=landscape(id,cfg.env,index+1)
 tools.innerHTML=`<div class="aside-note"><strong>${cfg.label}　·　示意</strong><div aria-live="polite"></div></div>`
 art.innerHTML='<div class="cutout" aria-hidden="true"></div>'+action('','切换画面，'+cfg.label)
 let next=selector(cfg.opts,j=>{
  let part=$('.cutout')
  part.innerHTML=drawing(id,cfg.obj,j,cfg.opts[j])
  $('.aside-note div').innerText=cfg.desc[j]
  if(id==='travel' && !skipScroll)$('#where').children[j].click()
  if(id==='screen'||id==='star')back.style.filter=['brightness(1.22)','hue-rotate(32deg)','brightness(.64) hue-rotate(-33deg)'][j]
 })
 $('.artwork').onclick=next
 const exercise=sample[id]?.length?$('.exercise'):null
 if(exercise){
  const parts=Array.from(exercise.querySelectorAll('p'))
  if(parts.length===3){
   exercise.className='casebook'
   parts.forEach((p,j)=>{let part=document.createElement('button');part.innerHTML=`<span>${two(j+1)}</span>${p.innerText}`;part.onclick=()=>{scrollTo({top:0,behavior:'instant'});beat=0;panel.children[j].click()};p.replaceWith(part)})
  }
 }
}else if(movies){
 const media=$$('#content video')
 const shots=movies.length===1?[0,1,2].map(j=>[movies[0],j]):movies.map((x,j)=>[x,x==='town'?0:j%3])
 const src=([k,i])=>'cuts/'+k+'-'+i+'.jpg'
 let chosen,from
 back.innerHTML=shots.map(q=>pic(src(q),'still')).join('')
 art.innerHTML='<div class="filmline">'+shots.map((s,i)=>`<button aria-label="查看${title[s[0]]}画面 ${i+1}">${pic(src(s))}</button>`).join('')+'</div>'
 const play=button('▶　播放影片',()=>{
  skipScroll=true
  media.forEach(v=>{if(v!==chosen)v.pause()})
  chosen.scrollIntoView({behavior:reduce()?'instant':'smooth',block:'center'})
  const video=chosen, start=from
  if(from===0)chosen.currentTime=0
  else if(chosen.duration)chosen.currentTime=chosen.duration*from
  else chosen.addEventListener('loadedmetadata',()=>video.currentTime=video.duration*start,{once:true})
  chosen.play().catch(()=>chosen.focus())
 })
 selector(shots.map(([k],i)=>movies.length===1?['完整片段','从中段看','从尾段看'][i]:title[k]),j=>{
  chosen=media.find(v=>v.getAttribute('src')==='media/'+shots[j][0]+'.mp4')
  from=movies.length===1&&j?.17+j*.32:0
  play.innerText='▶　'+(from?'从这里播放':'播放'+(id==='games'||gam.includes(id)?'实录':'片段'))
  $$('.still').forEach((v,i)=>v.classList.toggle('selected',i===j))
  $$('.filmline button').forEach((v,i)=>v.classList.toggle('selected',i===j))
 })
 pick($$('.filmline button'),j=>panel.children[j].click())
 media.forEach(v=>v.onplay=()=>media.filter(a=>a!==v).forEach(a=>a.pause()))
}else if(kind==='record'){
 let tracks=$$('audio'),music=songs.filter(t=>t.audio),record
 const discs=['BV19UySzZEwn','hajimete','BV1zgkezQE2X']
 const toggle=()=>record.paused?record.play().catch(()=>record.scrollIntoView()):record.pause()
 const listen=button('▶　试听',toggle)
 art.innerHTML=action('<span class="sleeve"></span><span class="lp"><i></i></span><span class="needle"></span>','试听或暂停')
 art.firstChild.onclick=toggle
 let playing=on=>{bar.classList.toggle('spinning',on);listen.innerText=(on?'Ⅱ　暂停':'▶　试听')+'　'+music[tracks.indexOf(record)].title}
 let use=j=>{
  record=tracks[j]
  tracks.filter(x=>x!==record).forEach(el=>el.pause())
  const url='media/'+discs[j]+'.webp'
  $('.sleeve').style.backgroundImage=$('.lp i').style.backgroundImage='url('+url+')'
  picture(url);playing(!record.paused)
 }
 selector(music.map(m=>m.title.split(' · ')[0]),use)
 tracks.forEach((el,i)=>{el.onplay=()=>{if(el!==record)panel.children[i].click();playing(true)};el.onpause=()=>{if(el===record)playing(false)}})
}else if(isBook){
 picture(id==='aiessay'?'media/personal-ai-chapter.webp':'media/linggan-chapter.webp')
 let currentBook=bookIndex<0?0:bookIndex,n=0
 art.innerHTML=action('<span class="binding"><span class="leafing"></span><span class="hardcopy"></span></span>','放大阅读')
 function read(){openPages(books[currentBook].pages,n)}
 art.firstChild.onclick=read
 button('翻开选页　↗',read)
 selector(bookIndex<0?['渊源','甲骨文','女儿','AI 访谈']:books[bookIndex].pages.map((p,i)=>'选页 '+(i+1)),j=>{
  currentBook=bookIndex<0?j:bookIndex;n=bookIndex<0?0:j
  const vol=books[currentBook]
  $('.hardcopy').innerHTML=pic(vol.cover)+pic(vol.pages[Math.max(0,n-1)].src,'reverse-page')
  $('.leafing').innerHTML=pic(vol.pages[n].src)
  bar.classList.toggle('opened',bookIndex>=0&&j>0)
  if(!reduce())$('.leafing').animate([{transform:'rotateY(-75deg)'},{transform:'rotateY(0deg)'}],{duration:620})
 })
}else if(isWardrobe){
 const sets={fashion:[1,22,47],style:[8,27,64],dictionary:[11,23,59],mirror:[3,36,55]}[id]
 const data=sets.map(number=>looks.filter(a=>Number(a[0].slice(0,3))===number))
 let trio
 function show(j){openPages(trio.map(x=>({src:'looks/'+x[0]+'.webp',label:x[1]+'　/　'+x[3]})),j)}
 selector(data.map(x=>'第 '+x[0][0].slice(0,3)+' 组'),i=>{
  trio=data[i]
  art.innerHTML=trio.map((x,j)=>`<button class="lookprint" aria-label="查看${x[1]}">${pic('looks/'+x[0]+'.webp')}<span>${x[1]}</span></button>`).join('')
  pick($$('.lookprint'),show)
 })
 button(id==='fashion'?'三套并排对照':'查看单品搭配',()=>{
  if(id==='fashion'){skipScroll=true;$('#fr').click();$('[data-look="'+trio[0][0]+'"]').click()}
  else show(0)
 })
}else if(isApp){
 let models=id==='apps'?apps.slice(1):apps[appIndex].images
 back.innerHTML=landscape(id,['grid','night','sea','dawn','forest','city'][Math.max(appIndex,0)],29+appIndex)
 const letter={listen:'聴',cards:'語',kanji:'字',verbs:'動',train:'形',apps:'学'}[id]
 art.innerHTML=`<div class="kanatype">${letter}</div>`+action('','查看当前界面')
 let active
 selector(id==='apps'?['词卡','听力','汉字','动词','变形']:apps[appIndex].captions.map(x=>x.split('（')[0]),j=>{
  active=j
  $('.artwork').innerHTML=pic('media/'+(id==='apps'?models[j].images[0]:models[j]))
  if(appIndex>0)$('#shots').children[j].click()
 })
 function inspect(){if(appIndex<0)location.href=url(models[active].id);else{$('#shots').children[active].click();$('#screen').click()}}
 $('.artwork').onclick=inspect
 button(id==='apps'?'进入选中应用　↗':'放大界面　↗',inspect)
}else if(id==='logo'){
 art.innerHTML=action('','放大标志方案')
 let chosen
 selector(['图形','字标','徽记'],j=>{chosen=j;art.firstChild.innerHTML=pic('media/sign'+j+'.webp')})
 art.firstChild.onclick=()=>$$('.sign')[chosen].click()
}else if(id==='archive'||id==='about'){
 picture('media/'+(id==='archive'?'sea':'studio')+'.webp')
 art.innerHTML=pic('media/'+(id==='archive'?'sail':'personal-ai-mid')+'.webp','souvenir')
 panel.innerHTML=id==='archive'?'<span>09 个方向　·　100 个项目</span>':'<span>学习　 /　 创作　 /　 设计</span>'
}else throw Error('作品入口缺失 '+id)

// The second scene uses the work itself where it exists and an interactive study for sketches.
if(cfg && shell){
 document.body.dataset.area=current.c
 const glyph=shell.querySelector('aside')
 glyph.innerHTML=`<div class="seal"></div><small>${two(index+1)}　/　${current.t}</small>`
 let seal=glyph.querySelector('.seal')
 function stampAt(j){
  seal.innerHTML=drawing(id,cfg.obj,j,cfg.opts[j]).replaceAll('id="','id="seal-').replaceAll('url(#','url(#seal-')
 }
 stampAt(2)
 if(!reduce()){
  const follow=()=>{let rect=shell.getBoundingClientRect()
   if(rect.bottom<0||rect.top>innerHeight)return
   let v=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height)))
   seal.style.transform='perspective(1100px) rotateY('+(24-v*35)+'deg) rotate('+(v*15-7)+'deg)'
  }
  addEventListener('scroll',follow,{passive:true});follow()
 }
}
function lab(heading,controls,change){
 let el=document.createElement('section')
 el.className='bench';el.innerHTML='<h3>'+heading+'</h3><div>'+controls+'</div><output aria-live="polite"></output>'
 shell.after(el)
 let inputs=[...el.querySelectorAll('input,select')],output=el.querySelector('output')
 function draw(){output.innerText=change(...inputs.map(x=>x.value))}
 el.oninput=draw;draw()
}
const range=(name,min,max,val)=>`<label>${name}<input type="range" aria-label="${name}" min="${min}" max="${max}" value="${val}"></label>`
const choose=(name,opts)=>`<label>${name}<select>${opts.map(k=>'<option>'+k+'</option>').join('')}</select></label>`
if(id==='pitch')lab('试算一条短片的工时',range('镜头数',1,32,8)+range('单镜制作分钟数',10,100,45)+range('每镜修改分钟数',0,40,15),(n,t,r)=>n+' 镜 ×（制作 '+t+' 分钟 + 修改 '+r+' 分钟）\n约 '+(n*(+t + +r)/60).toFixed(1)+' 小时，另计前期与合成。')
if(id==='clock')lab('模拟一个触发周期',range('起始小时',0,23,8)+choose('间隔',['2','4','6','8','12']),(h,r)=>'从 '+two(h)+' 时开始，每隔 '+r+' 小时触发一次。\n'+Array.from({length:4},(_,j)=>+h+r*j).map(x=>(x>=24?'次日 ':'')+two(x%24)+':00').join('　→　'))
if(id==='manage')lab('给一天留出空白',range('创作时间',0,6,3)+range('学习时间',0,6,2)+range('研究时间',0,6,1),(a,b,c)=>'创作 '+a+' 小时 · 学习 '+b+' 小时 · 研究 '+c+' 小时\n以八小时为例，'+(+a + +b + +c>8?'超出 '+(+a + +b + +c-8)+' 小时。':'还可以留白 '+(8-a-b-c)+' 小时。'))
if(id==='models')lab('权重占用估算',range('参数量（十亿）',1,40,7)+choose('每个参数的位数',['16','8','4']),(n,t)=>n+'B 参数 × '+t+' 位，理论约 '+(n*t/8).toFixed(2)+' GB\n仅计算权重，未含缓存、运行开销及量化附加信息。')
if(id==='business'||id==='ecom')lab('试算一次小批量交付',range('单价（元）',10,120,60)+range('每件变动成本（元）',5,100,25)+range('固定开支（元）',100,1500,600),(p,c,f)=>'每件 '+p+' 元，变动成本 '+c+' 元，固定开支 '+f+' 元。\n'+(+p>+c?'至少交付 '+Math.ceil(f/(p-c))+' 件才能覆盖以上开支。':'每件的收入无法覆盖变动成本及固定开支。')+' 仅为假设。')
if(id==='robot'){
 const el=document.createElement('section')
 el.className='bench'
 el.innerHTML='<h3>试试它记住了什么</h3><div><label>演示称呼<select><option>小海</option><option>阿海</option><option>船长</option></select></label><button class="chip">记住称呼</button><button class="chip">忘记称呼</button></div><output aria-live="polite">你好。这里只模拟本次页面里的称呼记忆。</output>'
 shell.after(el)
 pick(Array.from(el.querySelectorAll('button')),j=>{el.querySelector('output').innerText=j?'已清除。你好。':'我会叫你'+el.querySelector('select').value+'。换个称呼后可再次记住。'})
}
if(id==='cardsbiz')lab('制作一句生日祝福',choose('写给',['老同学','好朋友','旅伴'])+choose('记忆',['借给我的伞','靠窗的座位','那次凌晨的日出']),(name,memory)=>name+'，生日快乐。\n还记得'+memory+'吗？等下次见面，把那天的故事再讲一遍吧。')
if(id==='workflows'||id==='transcript'||id==='short'||id==='mckee'||id==='weiping'||id==='animate'||id==='mechanic'||id==='sword'||id==='songlab'||id==='culturelab'||id==='essay'){
 let clips={workflows:'h3',transcript:'ferry',short:'lhasa',mckee:'town-story',weiping:'hajimete',animate:'h3',mechanic:'fold',sword:'light',songlab:'lhasa',culturelab:'ferry',essay:'hajimete'},k=clips[id]
 let item=document.createElement('section')
 item.className='cuttable'
 item.innerHTML='<div><small>关联作品练习　 /　'+title[k]+'</small><h3>拖动画面，比较三个时刻</h3><input type="range" min="0" max="2" value="0" aria-label="镜头位置"><p></p>'+chip(({ferry:'ferry',light:'light',fold:'fold',h3:'h3','town-story':'town'})[k]||'film','看这段作品')+'</div><div class="contact"></div>'
 shell.after(item)
 const show=j=>{item.querySelector('p').innerText=['起段','中段','尾段'][j]+'　/　'+cfg.opts[j];item.querySelector('.contact').innerHTML=pic('cuts/'+k+'-'+j+'.jpg')}
 item.querySelector('input').oninput=e=>show(+e.target.value);show(0)
}
if(isWardrobe&&id!=='fashion'){
 let samples=document.createElement('section')
 samples.className='swatches'
 samples.innerHTML='<h2>'+({dictionary:'从造型认单品',style:'同组配色的三种轮廓',mirror:'把场合带进试衣间'})[id]+'</h2><div class="grid"></div>'
 shell.after(samples)
 function compare(j){
  const group=art.querySelectorAll('img')[0].getAttribute('src').split('/')[1].slice(0,3)
  const subset=looks.filter(l=>l[0].slice(0,3)===group)
  samples.querySelector('.grid').innerHTML=subset.map(a=>'<button>'+pic('looks/'+a[0]+'.webp')+'<h3>'+a[1]+'</h3><p>'+a[id==='mirror'?5:3]+'</p></button>').join('')
  pick(Array.from(samples.querySelectorAll('button')),k=>openPages(subset.map(a=>({src:'looks/'+a[0]+'.webp',label:a[3]})),k))
 }
 new MutationObserver(compare).observe(art,{childList:true});compare()
}
if(id==='music'){
 $$('.track').forEach(item=>{
 let preview=item.querySelector('a'),code=preview?.href.match(/BV[0-9A-Za-z]+/)?.[0]
 let a=vids.find(v=>v.bv===code)
 if(a)item.insertAdjacentHTML('afterbegin',pic('media/'+a.cover,'album'))
 else item.insertAdjacentHTML('afterbegin','<span class="album blank-disc"></span>')
 })
}
if(id==='h3'){
 const metrics=document.createElement('div')
 metrics.className='stats';metrics.innerHTML='<b>124<small>生成帧数</small></b><b>24<small>每秒帧数</small></b><b>5.17 s<small>生成片段</small></b>'
 content.prepend(metrics)
}


// 目录中保留作品在各自展页的形状与色彩。
function annotate(){
 for(const row of $$('.entry[data-project]:not(.drawn)')){
  let slot=document.createElement('span')
  slot.className='stamp'
  slot.innerHTML='<img loading="lazy" width="640" height="400" src="covers/'+row.dataset.project+'.jpg" alt="">'
  row.prepend(slot);row.classList.add('drawn')
 }
}
annotate()
if(id==='archive'){
 const gallery=$('#results')
 new MutationObserver(annotate).observe(gallery,{childList:true})
 const layout=document.createElement('button')
 layout.id='layout'
 $('#reset').before(layout)
 let printed=params.get('view')!=='list'
 function setLayout(){
  gallery.classList.toggle('printed',printed)
  layout.innerText=printed?'☷  列表':'▦  图册'
  layout.setAttribute('aria-label',printed?'切换到列表视图':'切换到图册视图')
  if(location.protocol!=='file:'){
   let u=new URL(location.href)
   printed?u.searchParams.delete('view'):u.searchParams.set('view','list')
   history.replaceState(null,'',u.href)
  }
 }
 layout.onclick=()=>{printed=!printed;setLayout()}
 setLayout()
}
// Short, reversible scenes. Native scroll stays in control.
if(drive && drive.total>1){
 pin=document.createElement('div')
 pin.className='sequence'
 bar.before(pin);pin.append(bar)
 bar.insertAdjacentHTML('beforeend','<div class="progress-rule"></div>')
}
function size(){
 if(!pin)return
 const tall=bar.offsetHeight<=innerHeight+2 && !reduce()
 const depth=tall?Math.round(innerHeight*Math.min(1.35,.47*(drive.total-1))):0
 pin.style.setProperty('--extra',depth+'px')
 pin.classList.toggle('pinned',!!depth)
}
size();addEventListener('resize',size);addEventListener('load',size)
reduceMotion.addEventListener('change',size);new ResizeObserver(size).observe(bar)
let mx=0,my=0,x=0,y=0,req
const tick=()=>{if(!req)req=requestAnimationFrame(update)}
function update(){
 req=0
 const h=bar.offsetHeight
 $('body>header').classList.toggle('revealed',scrollY>22)
 const extra=pin?Math.max(0,pin.offsetHeight-h):0
 const r=extra?Math.max(0,Math.min(1,scrollY/extra)):0
 if(extra){
  const n=Math.min(drive.total-1,Math.floor(r*drive.total))
  if(n!==beat){beat=n;if(!skipScroll)drive.select(n)}
  if(scrollY>extra||!scrollY)skipScroll=false
 }
 bar.style.setProperty('--travel',r.toFixed(4))
 if(scrollY>h+90+extra){bar.classList.add('sleep');return}
 bar.classList.remove('sleep')
 const v=reduce()?0:Math.max(0,Math.min(1,(scrollY-extra)/h)),d=v*v*(3-2*v)
 x+=(mx-x)*.105;y+=(my-y)*.105
 if(reduce())mx=my=x=y=0
 for(let [p,n] of Object.entries({x,y,v,d}))bar.style.setProperty('--'+p,n.toFixed(4))
 if(Math.abs(mx-x)+Math.abs(my-y)>.003)tick()
}
bar.onpointermove=e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;tick()}}
bar.onpointerleave=()=>{mx=my=0;tick()}
;['scroll','resize','pageshow'].forEach(n=>addEventListener(n,tick,{passive:true}))
reduceMotion.addEventListener('change',tick);tick()
if(!reduce()){
 let view=new IntersectionObserver(entries=>entries.forEach(o=>{
  if(!o.isIntersecting)return
  view.unobserve(o.target)
  let el=o.target,shift=el.classList.contains('casebook')?24:40
  el.animate([{opacity:.28,transform:'translateY('+shift+'px)'},{opacity:1,transform:'none'}],{duration:710,easing:'cubic-bezier(.19,.95,.31,1)'})
 }),{threshold:.04})
 $$('.journal,.bench,.swatches,.cuttable,.casebook,.next,#related,.app,.sign,.entry,.track').forEach(el=>view.observe(el))
}
addEventListener('load',async()=>{if(params.has('p'))scrollTo(0,Number(params.get('p'))*(document.documentElement.scrollHeight-innerHeight));await document.fonts.ready;await Promise.allSettled(Array.from(bar.querySelectorAll('img'),i=>i.decode()));size();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));document.body.id='screenshot-ready'})
})()
