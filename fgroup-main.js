const P=Object.fromEntries(list.map(a=>[a.id,a]));
;
// v9add: group each new project with the work it grew out of.
Object.assign(P,{"channel": {"id": "channel", "n": "原创剧情动画频道", "l": "频道与脚本实验", "b": "把选题、人物和剧本拆成独立环节，研究短篇叙事如何转为动画。", "t": "方案", "url": "work/channel/index.html"}, "thaw": {"id": "thaw", "n": "千度红铁球融冰", "l": "玩法设想", "b": "从热与冰的变化出发，记录一个短时互动游戏的构想。", "t": "构想", "url": "work/thaw/index.html"}, "decision": {"id": "decision", "n": "思维模型情境决策训练", "l": "游戏构想", "b": "把选择放进具体场景，尝试用游戏方式观察不同判断路径。", "t": "构想", "url": "work/decision/index.html"}, "couple": {"id": "couple", "n": "情侣选择式互动游戏", "l": "互动叙事设想", "b": "用分支选择呈现两个人在相同情境下可能产生的不同理解。", "t": "构想", "url": "work/couple/index.html"}, "quest": {"id": "quest", "n": "情商剧情闯关", "l": "情境关卡草案", "b": "将对话放进连续的情境，探索选择如何改变后续互动。", "t": "构想", "url": "work/quest/index.html"}, "catgame": {"id": "catgame", "n": "橘猫与摩耶生活游戏", "l": "生活游戏设想", "b": "将角色日常转换为可参与的生活游戏构想，与同题材的内容企划分开。", "t": "构想", "url": "work/catgame/index.html"}, "mvwork": {"id": "mvwork", "n": "词曲与MV工作流", "l": "创作流程", "b": "从一首歌进入故事、分镜与剪辑，保留实验版本，便于比较镜头的叙事效果。", "t": "实践", "url": "work/mvwork/index.html"}, "demos": {"id": "demos", "n": "写歌试听实验", "l": "11个题名与16份试听", "b": "以不同叙述视角、节奏和版本比较一首歌的表达。保留多次试听，按题名归组。", "t": "试听", "url": "work/demos/index.html"}, "isolated": {"id": "isolated", "n": "孤独", "l": "54张分镜原画", "b": "为重制方案保留独立原画与分镜材料，方便回看镜头衔接。", "t": "分镜", "url": "work/isolated/index.html"}, "earth": {"id": "earth", "n": "人间苦", "l": "音乐创作档案", "b": "围绕歌词意象与叙述视角整理创作过程，方案与制作记录分开保存。", "t": "制作记录", "url": "work/earth/index.html"}, "souls": {"id": "souls", "n": "灵魂", "l": "录音棚演唱与制作归档", "b": "围绕演唱镜头和剪辑效果保留多个版本，4K成片与制作材料一并归档。", "t": "影像版本", "url": "work/souls/index.html"}})
function addEntries(topic,group,keys){
 const present=roomIds(topic)
 const delta=keys.split(' ').filter(k=>P[k]&&!present.includes(k))
 if(!delta.length)return
 const parts=rooms[topic][5]
 if(typeof group==='number')parts[group][1]+=' '+delta.join(' ')
 else parts.push([group,delta.join(' ')])
}

addEntries('film',1,'souls isolated earth')
addEntries('film',2,'channel')
addEntries('film',3,'mvwork demos')
addEntries('games','玩法构想','thaw decision couple quest catgame')
const relatedArt={souls:'media/BV1fTUxzVEXd.webp',isolated:'media/BV19UySzZEwn.webp',earth:'covers/songlab.jpg',channel:'covers/animate.jpg',demos:'covers/music.jpg',mvwork:'cuts/lhasa-1.jpg',thaw:'covers/mechanic.jpg',decision:'covers/mind.jpg',couple:'covers/life.jpg',quest:'covers/eq.jpg',catgame:'covers/cat.jpg'}
;(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),room=document.body.id,film=room==='film',keys=roomIds(room),motion=matchMedia('(prefers-reduced-motion:reduce)'),movie=$(film?'#mv':'#run')
const image=(k,i)=>'cuts/'+k+'-'+i+'.jpg'
const address=k=>P[k]?.url||({film:'cinema',music:'music',games:'games'}[k]||'project/'+k)+'/index.html'
const route=(v,t)=>{v.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'});v.focus({preventScroll:true});v.currentTime=t;v.play().catch(()=>v.focus({preventScroll:true}))}
document.addEventListener('play',e=>all('audio,video').forEach(v=>{if(v!==e.target)v.pause()}),true)
function takes(k,rows){
 $('.takes').innerHTML=rows.map(([time,name,text],i)=>`<button><img alt="" src="${image(k,i)}"><em>▶　00:${('0'+time).slice(-2)}</em><b>${name}</b><span>${text}</span></button>`).join('')
 all('.takes button').forEach((el,i)=>el.onclick=()=>route(movie,rows[i][0]))
 movie.ontimeupdate=()=>all('.takes button').forEach((el,i)=>{
  const at=movie.currentTime,start=rows[i][0],end=rows[i+1]?.[0]||movie.duration||Infinity
  el.classList.toggle('seen',at>=start&&at<end)
  el.style.setProperty('--cursor',Math.min(1,Math.max(0,(at-start)/(end-start))))
 })
}
if(film){
 const audio=$('#song'),listen=$('#listen')
 listen.onclick=()=>audio.paused?audio.play().catch(()=>audio.focus()):audio.pause()
 $('#switch').onclick=()=>route(movie,movie.ended?0:movie.currentTime)
 for(const ev of ['pause','play'])audio.addEventListener(ev,()=>{listen.textContent=audio.paused?'▶　试听歌曲':'Ⅱ　暂停歌曲';$('#marquee').classList.toggle('listening',!audio.paused)})
 takes('hajimete',[[2,'推开门','手向前，亮光遮住了门外。'],[7,'回到教室','背影留在中间，身边换成了课桌。'],[16,'看台上','视线移到室外，夏天有了具体的颜色。']])
 let run=false
 addEventListener('scroll',()=>{if(!run){run=true;requestAnimationFrame(()=>{run=false;$('.scenery').style.translate=motion.matches?'':('0 '+Math.min(scrollY*.22,190)+'px')})}},{passive:true})
}else{
 const trips=[
 ['light','潮灯镇 · 0.2.3 C1','点一盏灯，再向海边走','我在隔离工程里用脚本控制键鼠录制，观察晴岚的步速、点灯距离和眺望镜头。',[[2,'沿街前行','人物居中，海岸在右侧。'],[20,'转向街灯','近处的光标记了道路边界。'],[35,'看向灯塔','视野打开，远处的塔成了目标。']]],
 ['fold','鹤川镇 · F 版 R27','从旧车站到回声谜题','我把教程出现的位置和玩家真正看得见的道路放在一起对照。',[[4,'旧站入口','先看指示和通道的关系。'],[19,'逼近屏障','准星与命中反馈集中在画面中央。'],[30,'比较波形','战斗画面转为回声解谜。']]],
 ['town','回味城 · V4','小店开张前要做什么？','实机片段保留了收银和补货。游戏还在返工，片段只能说明这一段操作。',[[4,'走进店内','从街道进入店铺内部。'],[10,'看提示','交互出现，场景暂时退到后方。'],[17,'再补货','在清单里判断要准备哪些货品。']]]
 ]
 const stops=all('.destinations button'),positions={}
 $('.pass').insertAdjacentHTML('afterbegin','<img class="routeView" src="cuts/light-1.jpg" alt="">')
 $('.world').insertAdjacentHTML('beforeend','<div class="routeKey"></div>')
 function select(i){
 const [k,ver,t,d,rows]=trips[i]
 stops.forEach((el,n)=>el.setAttribute('aria-pressed',i===n))
 const prev=document.body.dataset.place
 if(prev===k)return
 if(prev)positions[prev]=movie.currentTime
 document.body.dataset.place=k
 $('.routeView').src=image(k,i===2?0:1)
 $('.routeKey').textContent=['潮灯镇　/　海岸 · 街灯 · 眺望','鹤川镇　/　旧站 · 屏障 · 回声','回味城　/　老街 · 店铺 · 补货'][i]
 if(!motion.matches&&prev){
  $('figure').animate([{transform:'translateY(12px) rotate(.6deg)',opacity:.76},{transform:'none',opacity:1}],{duration:470,easing:'ease-out'})
  $('.routeView').animate([{transform:'scale(1.04)',opacity:.4},{transform:'none',opacity:1}],{duration:800,easing:'ease-out'})
 }
 movie.pause();movie.poster=image(k,0);movie.src='media/'+k+'.mp4';movie.load();restorePlayhead(movie,positions[k])
 $('figcaption').textContent=ver+'　/　实机录像';$('#challenge').textContent=t;$('.dev').textContent=d;$('#visit').href=address(k);$('#visit').textContent='查看'+stops[i].textContent+'开发记录 ↗';takes(k,rows)
 }
 stops.forEach((e,i)=>e.onclick=()=>select(i));select(0)
 $('#start').onclick=()=>movie.paused?movie.play().catch(()=>movie.focus()):movie.pause()
 movie.onplay=()=>$('#start').textContent='Ⅱ　暂停实录';movie.onpause=()=>$('#start').textContent='▶　播放实录'
 window.sampleState={capture:()=>({place:document.body.dataset.place,positions}),restore:data=>{for(const [k] of trips)if(Number.isFinite(data?.positions?.[k]))positions[k]=data.positions[k];let n=trips.findIndex(a=>a[0]===data?.place);if(n>=0)select(n)}}
}
// Store playheads only while following a project link, and never resume sound without a gesture.
const travel=window.sampleState
function restorePlayhead(m,t){
 if(!Number.isFinite(t)||t<.1)return
 m.pause()
 const source=m.getAttribute('src')
 const set=()=>{if(source===m.getAttribute('src')&&Number.isFinite(m.duration))m.currentTime=Math.min(t,m.duration)}
 if(m.readyState)set()
 else {m.preload='metadata';m.addEventListener('loadedmetadata',set,{once:true})}
}
window.sampleState={
 capture(){return {...travel?.capture(),time:all('audio,video').map(v=>v.currentTime)}},
 restore(data){
  travel?.restore(data)
  if(Array.isArray(data?.time))all('audio,video').forEach((v,i)=>restorePlayhead(v,data.time[i]))
 }
}
window.addEventListener('pagehide',()=>all('audio,video').forEach(v=>v.pause()))

$('header a[href="#works"]').textContent='查找 '+keys.length+' 项 ↓'
const stages=[...new Set(keys.map(stageOf))]
$('#works').innerHTML=`<small>大海火焰　 /　${rooms[room][0]}</small><h2>${film?'片库与创作手记':'开发地图'}</h2>
<div class="filters"><input id="q" aria-label="搜索作品" type="search" placeholder="搜索作品、题材或成果"><select id="stage" aria-label="按进度筛选"><option value="">全部进度</option>${stages.map(s=>'<option>'+s+'</option>').join('')}</select><button id="reset">重置</button></div><output></output>`+
rooms[room][5].map(([title,ids])=>'<section><h3>'+title+'</h3>'+ids.split(' ').map(k=>`<a data-project="${k}" href="${address(k)}"><img loading="lazy" src="${relatedArt[k]||'covers/'+k+'.jpg'}" alt=""><div><strong>${P[k].n}</strong><span>${P[k].l}</span></div><em>${stageOf(k)} ↗</em></a>`).join('')+'</section>').join('')
const simple=s=>s.toLowerCase().normalize('NFKC').replace(/\s/g,'')
Object.assign(term,{film:'B站 哔哩哔哩 视频 看视频 片库',music:'歌曲 试听 试听音乐 Suno 未音',games:'游戏 游戏实录 看试玩 试玩视频',light:'实机录像 看试玩 视频',town:'实机录像 看试玩 补货 第一碗 过场 视频',fold:'实机录像 看试玩 视频',ferry:'试镜 视频',souls:'灵魂 录音棚 MV',demos:'试听 歌曲'})
const collectionNames={film:vids.map(v=>v.title+' '+v.short),music:songs.map(a=>a.title)}
function search(){
 let n=0
 for(const a of all('[data-project]')){const k=a.dataset.project
 a.hidden=!!(($('#stage').value&&$('#stage').value!==stageOf(k))||![...Object.values(P[k]),stageOf(k),term[k]||'',...(collectionNames[k]||[])].some(value=>simple(value).includes(simple($('#q').value))));if(!a.hidden)n++
 const q=simple($('#q').value.trim())
 if(collectionNames[k]){
  const hits=q?collectionNames[k].filter(n=>simple(n).includes(q)):[]
  a.querySelector('span').textContent=hits.length?'收录　'+hits.map(x=>'《'+(k==='film'?vids[collectionNames.film.indexOf(x)].short:x)+'》').slice(0,3).join(' '):P[k].l
 }
 }
 for(const e of all('#works section'))e.hidden=!e.querySelector('a:not([hidden])')
 $('output').textContent=n?n+' / '+keys.length+' 项':'没有匹配项，请重置后再试。'
}
$('#q').oninput=$('#stage').onchange=search;$('#reset').onclick=()=>{$('#stage').value=$('#q').value='';search()};search()
const row=k=>$('[data-project="'+k+'"]')
const listenable=songs.filter(s=>s.audio)
if(film){
 const line=document.createElement('div')
 line.className='playlistDeck'
 line.innerHTML='<div class="disc" aria-hidden="true"></div><div><small>三段试听　/　选择一首歌</small><h3 id="deckTitle"></h3><div class="songs">'+listenable.map(s=>'<button>'+s.title+'</button>').join('')+'</div><audio id="deckAudio" aria-label="歌曲小样" preload="metadata" controls></audio><p id="deckNote"></p><div class="release"></div></div>'
 row('music').after(line)
 const local=$('#deckAudio'),order=all('.songs button')
 let selected=0
 function loadSong(j,play){
  const entry=listenable[j]
  selected=j
  order.forEach((el,i)=>el.setAttribute('aria-pressed',j===i))
  $('#deckTitle').textContent=entry.title
  $('#deckNote').textContent=entry.desc
  if(local.getAttribute('src')!=='media/'+entry.audio)local.src='media/'+entry.audio
  $('.release').innerHTML=entry.bvs.map(bv=>'<a href="https://www.bilibili.com/video/'+bv+'/" rel="noopener" target="_blank">'+vids.find(v=>v.bv===bv).short+' · B 站 ↗</a>').join(' ')
  $('.disc').style.setProperty('--label',entry.bvs[0]?'url("media/'+entry.bvs[0]+'.webp")':'conic-gradient(#8d3224,#e59a49,#8d3224)')
  if(play)local.play().catch(()=>local.focus())
 }
 order.forEach((el,j)=>el.onclick=()=>loadSong(j,true))
 loadSong(0,false)
 local.onplay=()=>line.classList.add('playing')
 local.onpause=()=>line.classList.remove('playing')
 const gallery=document.createElement('div')
 gallery.className='filmPasses'
 gallery.innerHTML='<small>放映单　/　点击到 B 站观看　·　需要联网</small><div>'+vids.map(v=>'<a href="https://www.bilibili.com/video/'+v.bv+'/" rel="noopener" target="_blank"><img loading="lazy" alt="" src="media/'+v.cover+'"><strong>'+v.short+'</strong><time>'+v.duration+' ↗</time></a>').join('')+'</div>'
 row('film').after(gallery)
 gallery.querySelector('small').insertAdjacentHTML('afterend','<span class="shiftFilms"><button aria-label="向前浏览片目">←</button><button aria-label="向后浏览片目">→</button></span>')
 const rail=gallery.querySelector('div')
 const arrows=all('.shiftFilms button')
 function limits(){
  arrows[0].disabled=rail.scrollLeft<=1
  arrows[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1
 }
 arrows.forEach((btn,i)=>btn.onclick=()=>rail.scrollBy({left:(i?1:-1)*rail.clientWidth*.88,behavior:motion.matches?'instant':'smooth'}))
 rail.addEventListener('scroll',limits,{passive:true});addEventListener('resize',limits);requestAnimationFrame(limits)
 
 const savable=window.sampleState
 window.sampleState={
  capture:()=>({...savable.capture(),song:selected}),
  restore:data=>{
    if(listenable[data?.song])loadSong(data.song,false)
    savable.restore(data)
  }
 }
 const filter=()=>{
  const value=simple($('#q').value.trim())
  const index=listenable.findIndex(s=>value&&simple(s.title).includes(value))
  if(index>=0&&local.paused)loadSong(index,false)
  line.hidden=row('music').hidden||!!(value&&index<0)
  let visible=0
  all('.filmPasses a').forEach((el,i)=>{
   el.hidden=!!value&&!simple(vids[i].title+' '+vids[i].short).includes(value)
   if(!el.hidden)visible++
  })
  gallery.hidden=row('film').hidden||visible===0;limits()
 }
 $('#q').addEventListener('input',filter);$('#stage').addEventListener('change',filter);$('#reset').addEventListener('click',filter)
 filter()
}else{
 const towns=['light','fold','town']
 for(const [i,k] of towns.entries()){
  const el=row(k),card=document.createElement('article')
  card.className='townCard'
  el.before(card)
  const shot=k==='fold'?1:0
  card.style.setProperty('--frame','url("'+image(k,shot)+'")')
  card.innerHTML='<button class="townJump" aria-label="播放'+P[k].n+'实机录像">▶　实机录像</button><span aria-hidden="true">0'+(i+1)+'</span>'
  card.prepend(el)
  const go=card.querySelector('.townJump')
  go.onclick=()=>{
   all('.destinations button')[i].click()
   route(movie,movie.ended?0:movie.currentTime)
  }
 }
 const mark=()=>all('.townCard').forEach((card,i)=>{
  card.hidden=row(towns[i]).hidden
  card.classList.toggle('here',document.body.dataset.place===towns[i])
 })
 all('.destinations button').forEach(btn=>btn.addEventListener('click',mark))
 $('#q').addEventListener('input',mark);$('#stage').addEventListener('change',mark);$('#reset').addEventListener('click',mark)
 ;new MutationObserver(mark).observe(document.body,{attributes:true,attributeFilter:['data-place']})
 mark()
}

})()
