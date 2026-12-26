(()=>{
const stage=document.createElement('section')
stage.id='fExtra'
const k=document.body.dataset.id

const find=s=>stage.querySelector(s),all=s=>[...stage.querySelectorAll(s)],put=(mark,title,inner)=>{
 stage.innerHTML=`<div class="fgIntro"><small>${mark}</small><h2>${title}</h2></div><div class="fgPlay">${inner}<output aria-live="polite"></output></div>`
}
const keys=arr=>arr.map((s,j)=>'<button data-index="'+j+'">'+s+'</button>').join('')
const select=(f,start=0)=>{
 const options=all('[data-index]')
 options.forEach((el,i)=>el.onclick=()=>{options.forEach(e=>e.setAttribute('aria-pressed',e===el));stage.dataset.step=i;f(i,el)})
 if(start>=0)options[start].click()
}
const say=s=>find('output').textContent=s
const slide=(max,label)=>'<label>'+label+'<input type="range" min="0" max="'+max+'" value="0"></label>'
const drag=f=>{let bar=find('input');(bar.oninput=()=>{stage.style.setProperty('--dial',bar.value/bar.max);f(+bar.value)})()}
function video(name,t=0){
 const el=document.querySelector('video[src="media/'+name+'.mp4"]')
 if(!el)return
 el.currentTime=t;el.play().catch(()=>el.focus());el.scrollIntoView({block:'center'})
}
const cut=(name,n)=>'<img loading="lazy" alt="" src="cuts/'+name+'-'+n+'.jpg">'
const art=i=>drawing(k,editions[k].obj,i,editions[k].opts[i]).replaceAll('id="','id="fgx'+i+'-').replaceAll('url(#','url(#fgx'+i+'-')
if(k==='film'){
 put('同一首歌　 /　 两支 MV','《布衣浩荡》拍两次',keys(vids.filter(v=>songs.find(s=>s.audio==='buyi.mp3').bvs.includes(v.bv)).map(v=>'<img src="media/'+v.cover+'" alt="">'+v.short))+'<a target="_blank" rel="noopener"></a>')
 select(j=>{const v=vids.filter(v=>songs.find(s=>s.audio==='buyi.mp3').bvs.includes(v.bv))[j];say(v.desc);find('a').href='https://www.bilibili.com/video/'+v.bv+'/';find('a').textContent='去 B 站看这一版 ↗'})
}
if(k==='music'){
 const tracks=songs.filter(s=>s.audio)
 put('试听队列　 /　 三段小样','这次，想去哪儿？','<div class="ticket">'+keys(['去拉萨','回到十七岁','沿潮汕走'])+'</div><strong></strong><audio controls preload="metadata"></audio>')
 const radio=find('audio')
 select(j=>{radio.src='media/'+tracks[j].audio;find('strong').textContent=tracks[j].title;say(tracks[j].desc);radio.play().catch(()=>radio.focus())},-1)
 radio.src='media/'+tracks[0].audio;find('strong').textContent=tracks[0].title;say(tracks[0].desc)
}
if(k==='weiping'){
 put('重制方法示意　 /　 用《初めて》片段说明','哪些东西不能跟着画风变？','<div class="align">'+cut('hajimete',1)+'<i></i></div>'+slide(100,'拖动构图参考线'))
 drag(v=>say(v<42?'先找主体。桌椅的方向朝着画面中央。':v<61?'背影落在中轴。更换画风时，先核对人物位置。':'接着检查视线和动作，再对回原剪点。《未平》仍在重制。'))
}
if(k==='ferry'){
 put('S03　/　五秒试镜','拉铃前后，手停在哪里？','<div class="rush">'+keys([0,1,2].map((j)=>cut('ferry',j)+['抬手','握住','送行'][j]))+'</div><button id="playBell">▶ 从所选位置看</button>')
 let t=0
 select(i=>{t=[0,2,4][i];say('第 '+t+' 秒附近，观察手和铃绳之间的距离。')})
 find('#playBell').onclick=()=>video(k,t)
}
if(k==='cat'){
 put('分格示意　 /　 尚未连载','橘猫进京的第一天','<div class="panels">'+[0,1,2].map(i=>'<button aria-label="展开第'+(i+1)+'格">'+art(i)+'<b>'+(i+1)+'</b></button>').join('')+'</div>')
 all('.panels button').forEach((b,i)=>b.onclick=()=>{b.classList.toggle('reveal');say(b.classList.contains('reveal')?editions[k].desc[i]:'翻开另一格，听听猫遇见了什么。')})
 say('点开画格，看看车站、胡同与屋顶。')
}
if(k==='filmideas'){
 put('故事推演　 /　 飞行汽车','离地之后，路标怎么办？','<div class="skyway"><div>'+art(0)+'</div></div>'+slide(2,'调整车队所在高度'))
 drag(i=>say(editions[k].opts[i]+'　/　'+editions[k].desc[i]))
}
if(k==='door'){
 put('首期节目构想　 /　 道具试演','如果距离消失','<button class="entryDoor" aria-expanded="false"><span>推开门</span></button><p>门后要去哪里？</p>'+keys(['站台','餐桌','家门口']))
 let selected=0,door=find('.entryDoor')
 select(i=>{selected=i;door.setAttribute('aria-expanded','false');door.querySelector('span').textContent='推开门';say('想一想，在'+editions[k].opts[i]+'这件事上，你最想省下哪段时间？')})
 door.onclick=()=>{const open=door.getAttribute('aria-expanded')!=='true';door.setAttribute('aria-expanded',open);door.querySelector('span').textContent=open?'关门':'推开门';say(open?editions[k].desc[selected]:'再选一个目的地。')}
}
if(k==='life'){
 put('选题练习　 /　 虚构情境','迟到二十分钟','<p class="msg">对不起，刚才堵车了。</p><div class="response"></div>'+keys(['说说等待','问问路况'])+'<button id="undo">重新说一次</button>')
 select(i=>{find('.response').textContent=i?'路上是不是发生了什么？':'我担心的是你一直没回消息。';say(i?'从等候者切换到迟到者。问清当时能不能发消息。':'把“为什么迟到”拆成两件事。堵车解释了时间，失去联系解释了不安。')},-1)
 find('#undo').onclick=()=>{find('.response').textContent='';all('[data-index]').forEach(e=>e.removeAttribute('aria-pressed'));say('你会怎样开口？')}
 find('#undo').click()
}
if(k==='essay'){
 put('朗读排练　 /　 停顿示意','给判断留一点空白','<blockquote>我听到的是一句话。<br><i></i>我理解的，是它背后的意思。</blockquote>'+slide(8,'拉开两句之间的停顿'))
 drag(v=>say('停顿 '+(v/4).toFixed(2)+' 秒　/　'+(v<3?'两句连读时，资料和个人理解容易混在一起。':'把第一句留给事实，下一句才引入自己的判断。')))
}
if(k==='songlab'){
 put('中文写作练习　 /　 站台','如果是他在讲','<div class="pronouns">'+keys(['我','你','他'])+'</div><blockquote></blockquote>')
 select(i=>{find('blockquote').textContent=editions[k].desc[i];say(['从听见的声音起笔。','让目光停在对方的动作上。','旁观者只看见了那把伞。'][i])})
}
if(k==='short'){
 put('分镜演示　 /　 非正式原画','给远处的一盏灯安排动作','<div class="lampShot">'+art(1)+'<i></i></div>'+slide(100,'从起幅推到落幅'))
 drag(v=>say(v<35?'起幅　/　人物站在暗处。':v<70?'动作　/　留出抬头的时间。':'落幅　/　点亮远处的灯，再看剪点能否接上。'))
}
if(k==='animate'){
 put('制作调查　 /　 来源判断题','知道画风，能确定工具吗？','<div class="desk">'+keys(['截图上的笔触','评论区的猜测','制作方演示操作'])+'</div><b></b>')
 select(i=>{find('b').textContent=['画面观察','待核线索','过程证据'][i];say(['截图可以记录外观，单凭外观无法锁定软件。','记录这个说法，再找原始披露。','核对演示对应的作品与工序，再注明适用范围。'][i])},-1)
 say('选择一项材料，判断它能说明什么。')
}
if(k==='culturelab'){
 put('选题演示　 /　 一句谈话','“我只是想帮忙。”','<ol><li>保留原话</li></ol><button>补上情境 ＋</button>')
 let count=0;find('button').onclick=()=>{count=(count+1)%3;find('ol').innerHTML='<li>保留原话</li>'+editions[k].desc.slice(1,count+1).map(t=>'<li>'+t+'</li>').join('');find('button').textContent=['补上情境 ＋','提炼选题 ＋','清空重看 ↺'][count];say(['先核对原话。','这是仍需追问的情境。','转向可讨论的问题，原话与判断分开记录。'][count])}
}
if(k==='games'){
 put('选择录像　 /　 非在线试玩','今天，想做哪件事？','<div class="passes">'+keys(['去海边点灯','在旧站解谜','为小店补货'].map((v,i)=>cut(['light','fold','town'][i],i)+v))+'</div>')
 select(i=>{let j=['light','fold','town'][i];say(P[j].n);video(j)},-1)
}
if(k==='light'){
 put('潮灯镇　 /　 观察实录','从灯笼走到灯塔','<div class="shore"><img src="cuts/light-0.jpg" alt="潮灯镇实机画面"><i></i></div>'+slide(2,'沿街找到下一盏灯')+'<button>▶ 从这里看实录</button>')
 let place=0;drag(v=>{place=v;find('img').src='cuts/light-'+v+'.jpg';say(['先看角色和街灯的距离。','走到路口，检查移动方向。','路面尽头，灯塔进入视野。'][v])});find('button').onclick=()=>video(k,[2,20,35][place])
}
if(k==='fold'){
 put('折境　 /　 旧站观察','回声藏在哪一段？','<div class="echo">'+cut('fold',2)+'</div>'+keys(['进站','屏障','波形'])+'<button class="reviewFold">查看对应录像</button>')
 let stop=2;select(i=>{stop=i;find('.echo img').src='cuts/fold-'+i+'.jpg';say(['04″　从车站入口辨认方向。','19″　从命中反馈看屏障。','30″　进入回声谜题，对比上下两列。'][i])},2)
 find('.reviewFold').onclick=()=>video(k,[4,19,30][stop])
}
if(k==='town'){
 put('摩耶小店　 /　 柜台记录','两段录像，两种叙事','<div class="menu">'+keys(['实机操作','游戏过场'])+'</div><figure></figure><button id="townPlay">播放所选片段</button>')
 let clip;select(i=>{clip=i?'town-story':'town';find('figure').innerHTML=cut(clip,i);say(i?'《第一碗》　/　在街上遇见橘猫。':'补货与营业　/　看店员在小店里做了什么。')});find('#townPlay').onclick=()=>video(clip)
}
if(k==='sword'){
 put('宣传片试镜　 /　 动作分解示意','剑与重心','<div class="bladePose">'+art(0)+'</div>'+keys(['闪避','低架','错步']))
 select(i=>{find('.bladePose').innerHTML=art(i);say(editions[k].desc[i])})
}
if(k==='mechanic'){
 put('环境引导　 /　 网页机制示意','街角的灯，何时亮起？','<div class="signal"><i></i><b></b></div>'+slide(100,'沿路靠近灯芯'))
 drag(v=>{stage.classList.toggle('fg-on',v>=73);say(v>=73?'灯光亮起，下一段路变得清晰。':'向右移动，观察靠近时发生的变化。')})
}
// The working surface opens first. Keep the older staged illustration available without requiring a second introduction.
const opening=document.querySelector('.exhibit'),cluster=opening.closest('.sequence')||opening
const previous=document.createElement('details')
previous.className='fgOlder';previous.innerHTML='<summary>展开原版互动展示</summary>'
document.querySelector('body>header').after(stage)
stage.after(previous);previous.append(cluster)
const heading=opening.querySelector('h1')
heading.outerHTML='<div class="fgOldTitle">'+P[k].n+'</div>'
find('.fgIntro').insertAdjacentHTML('afterbegin','<h1>'+P[k].n+'</h1>')
find('.fgIntro').insertAdjacentHTML('beforeend','<p>'+P[k].a+'</p>')
previous.ontoggle=()=>{if(previous.open)dispatchEvent(new Event('resize'))}
const mediaOnly=['light','fold','town','ferry','games'].includes(k)
if(mediaOnly){
 const source=({games:'light'})[k]||k
 const playNow=document.createElement('button')
 playNow.className='fgGo'
 playNow.textContent=k==='ferry'?'▶　看完整试镜':k==='games'?'▶　从潮灯镇出发':'▶　播放实机录像'
 playNow.onclick=()=>video(source)
 find('.fgIntro').append(playNow)
}
if(k==='film'){
 const label='直接查看全部 13 条投稿 ↓'
 const jump=document.createElement('button');jump.textContent=label;jump.className='fgGo';jump.onclick=()=>document.querySelector('#filmfilters').scrollIntoView({block:'center'});find('.fgIntro').append(jump)
}
if(k==='music'){
 const q=document.createElement('input')
 q.type='search';q.placeholder='查找 25 条记录';q.ariaLabel='搜索歌曲';q.className='fgLookup'
 const matches=document.createElement('div');matches.className='quickTracks'
 q.oninput=()=>{
  let term=q.value.trim().toLowerCase()
  matches.replaceChildren();if(!term)return
  songs.forEach((s,i)=>{if(!s.title.toLowerCase().includes(term))return
   const btn=document.createElement('button');btn.textContent=s.title+' ↓';btn.onclick=()=>document.querySelectorAll('.track')[i].scrollIntoView({block:'center'})
   matches.append(btn)
  })
  if(!matches.childElementCount)matches.textContent='没有匹配的题名。'
 }
 find('.fgIntro').append(q,matches)
}
if(k==='cat')all('.panels b').forEach((e,j)=>e.textContent=['车站','胡同','屋顶'][j])
if(k==='filmideas')find('.skyway').insertAdjacentHTML('beforeend','<b>云上</b><b>楼间</b><b>街道</b>')
if(k==='essay')find('blockquote').insertAdjacentHTML('afterbegin','<small>朗读样句</small><br>')
if(k==='sword'){
 find('.bladePose').insertAdjacentHTML('beforebegin','<div class="tracePath" aria-hidden="true"></div>')
}
if(k==='mechanic')find('.signal').insertAdjacentHTML('beforeend','<span>街角</span><span>下一条路 ↗</span>')
if(k==='life')find('.msg').insertAdjacentHTML('beforebegin','<small>对方　 /　 晚到二十分钟</small>')
if(k==='culturelab')find('ol').insertAdjacentHTML('beforebegin','<div class="audioMarks" aria-hidden="true">'+Array.from({length:55},(_,i)=>'<i style="height:'+Math.round(8+Math.abs(Math.sin(i*.71)*Math.cos(i*.13))*50)+'px"></i>').join('')+'</div>')
if(k==='short')find('.lampShot').insertAdjacentHTML('beforeend','<b>镜头练习　 /　 光源</b>')

const hand=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const glint=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ffc774"/>'
const stripes=(num,g)=>Array.from({length:num},(_,i)=>g(i)).join('')
const scene=(src,sky)=>'<svg aria-hidden="true" class="fgVista" viewBox="0 0 300 240" preserveAspectRatio="xMidYMid slice"><rect width="300" height="240" fill="'+sky+'"/>'+src+'</svg>'
const station=scene(glint(200,68,30)+hand('M0 120 H300V240H0Z','#3c2948')+hand('M0 106Q0 82 34 82H232Q286 82 300 172H0Z','#843945')+stripes(7,i=>hand('M'+(i*37+8)+' 100h29v36h-29Z','#ffce79'))+hand('M0 31H300V44H68V185H57V44H0Z','#212035'),'#ac556a')
const huts=scene(glint(92,61,28)+stripes(3,i=>'<g transform="translate('+(i*110-14)+' '+(90+i*8)+')">'+hand('M0 6h109v180H0Z','#713b39')+hand('M-7 13L48 -42L115 18Z','#352339')+hand('M17 28H62V89H17Z','#ffe593')+glint(76,26,12)+'</g>'),'#d97859')
const roofs=scene(glint(229,63,35)+stripes(21,i=>glint(i*97%300,i*71%142,1.6))+hand('M0 139L90 81L250 178L300 155V240H0Z','#493552')+hand('M0 169L184 112L300 194V240H0Z','#201e34'),'#33304b')
if(k==='cat'){
 find('small').textContent='网页分格示意　 /　 尚未连载'
 all('.panels button').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',[station,huts,roofs][i]))
}
if(k==='door'){
 const next=()=> {find('.entryDoor .fgVista')?.remove();find('.entryDoor').insertAdjacentHTML('afterbegin',[station,huts,roofs][+stage.dataset.step])}
 all('[data-index]').forEach((el,j)=>el.addEventListener('click',next))
 next()
}
if(k==='filmideas'){
 const skyline=stripes(17,i=>{const h=(i*37%90)+32;return '<g transform="translate('+(i*19)+' '+(240-h)+')">'+hand('M0 0H17V140H0Z','#271d36')+stripes(6,j=>hand('M4 '+(j*12+4)+'h7v3H4Z',j%2?'#6d4b57':'#eeb470'))+'</g>'})
 find('.skyway').insertAdjacentHTML('afterbegin',scene(glint(226,84,36)+skyline,'#573553'))
 find('small').textContent='故事推演　 /　 飞行路线示意'
}
const sources={hajimete:'初めて',lhasa:'布衣浩荡',light:'潮灯镇',fold:'鹤川镇',h3:'字形生成实验',ferry:'末班渡船'}
const frame=document.querySelector('.chapter .props img[src^="cuts/"]')
if(frame){
 const ref=sources[frame.getAttribute('src').slice(5).split('-')[0]]
 const label=document.querySelector('.chapter .voiceover small')
 if(label&&ref)label.textContent='方法示意　/　借用本人《'+ref+'》画面'
}

})()

;(()=>{
const k=document.body.dataset.id,g=document.querySelector('#fExtra'),q=s=>g.querySelector(s),qa=s=>[...g.querySelectorAll(s)],output=q('output')
const motion=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches
const act=(node,html,loc='beforeend')=>node.insertAdjacentHTML(loc,html)
const button=(name,fn,target=q('.fgPlay'))=>{let b=document.createElement('button');b.textContent=name;b.type='button';target.append(b);b.onclick=()=>fn(b);return b}
const text=(s,where=q('.fgPlay'))=>{let el=document.createElement('p');el.className='detailNote';el.textContent=s;where.append(el);return el}
const clips=[...document.querySelectorAll('main video')],play=(v,t)=>{v.currentTime=t;v.play().catch(()=>v.focus());v.scrollIntoView({block:'center'})}
const keys=qa('[data-index]'),listen=(cb,i)=>{keys.forEach((e,j)=>e.addEventListener('click',()=>cb(j)));if(i!==undefined)cb(i)}
const older=document.querySelector('.fgOlder')
const raw=document.querySelector('main #content')
const jump={weiping:'角色位置和镜头顺序',cat:'角色与叙事线索',door:'我怎样设计一期节目',filmideas:'重新排列三段路',life:'一起看两种立场',essay:'区分事实与观点',songlab:'再读三种人称',short:'检查镜头衔接',animate:'从画面回到方法',culturelab:'口述材料如何变成选题',mechanic:'从机制回到关卡',sword:'回看动作分解'}
if(older){
 const controls=older.querySelector('button,input,video,audio,textarea,select')
 if(!controls)older.remove()
 else {older.querySelector('summary').textContent=jump[k]||'插画与创作记录';document.querySelector('main').after(older)}
}
// Each time strip is a seek tool for the actual movie. A still never masquerades as a player.
if(['light','fold','town','ferry','games'].includes(k)){
 document.querySelector('main .stills')?.remove()
 const scenes={
 light:[[0,'离开街口'],[20,'看灯架'],[35,'抬眼望海']],
 fold:[[0,'观察入口'],[19,'屏障反馈'],[30,'回声谜题']],
 town:[[0,'店员与柜台'],[10,'交互提示'],[17,'补货清单']],
 'town-story':[[0,'过场开场'],[16,'人物动作'],[27,'收尾']],
 ferry:[[0,'抬手'],[2,'握绳'],[4,'动作结束']]}
 for(const v of clips){
  const name=v.getAttribute('src').split('/').pop().split('.')[0],points=scenes[name]
  if(!points)continue
  const nav=document.createElement('div')
  nav.className='shotnav nav-'+name
  nav.innerHTML='<b></b><span></span><time>00.0 秒</time>'
  v.after(nav)
  const buttons=points.map(([s,t])=>button(s+'″ '+t,()=>play(v,s),nav))
  const beat=()=>{
   const n=v.currentTime,d=v.duration||1
   nav.style.setProperty('--point',100*n/d+'%')
   nav.querySelector('time').textContent=n.toFixed(1)+' 秒'
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',n>=points[i][0]&&n<(points[i+1]?.[0]||Infinity)))
  }
  v.addEventListener('timeupdate',beat);beat()
 }
}
if(k==='light'){
 text('我用按键脚本在隔离副本里补录了街道路线。晴岚另有三维审阅样件，未替换本次实机人物。',q('.fgIntro'))
 act(q('.shore'),'<div class="beacon"></div>')
}
if(k==='fold'){
 act(q('.echo'),'<div class="freq" aria-hidden="true">'+Array.from({length:57},(_,i)=>'<i style="height:'+Math.floor(4+Math.abs(Math.sin(i/5)*26*Math.cos(i)))+'px"></i>').join('')+'</div>')
 listen(i=>q('.freq').style.setProperty('--shift',(i-1)*23+'%'),2)
}
if(k==='town'){
 const statement=text('早期实录　·　Mac 4.0.29 正在返工，等待验收。',q('.fgIntro'))
 statement.classList.add('receiptNote')
 const tag=text('',q('.fgPlay'))
 listen(i=>tag.textContent=i?'剧情单　／　《第一碗》　33 秒':'营业单　／　进店、收银、补货　21 秒',0)
}
if(k==='games'){
 button('看《第一碗》剧情过场　33″',()=>play(clips.find(v=>v.src.endsWith('town-story.mp4')),0))
}
if(k==='ferry'){
 const meter=text('在下面的实拍进度条上，点击任意动作可以重新定位。')
 meter.textContent='试镜共五秒。点下方的时间标记，比较动作前后的停顿。'
}
if(k==='film'){
 const search=document.createElement('input');search.type='search';search.placeholder='按片名或画面线索找投稿';search.ariaLabel='在片库中查找投稿'
 const area=document.createElement('div');area.className='bvFind';const hits=document.createElement('output');hits.setAttribute('aria-live','polite');area.append(search,hits);document.querySelector('#filmfilters').after(area)
 const sync=()=>{
  const term=search.value.trim().toLowerCase().replaceAll(' ','');let count=0
  for(let a of document.querySelectorAll('#video-list a')){
   const entry=vids.find(v=>a.href.includes(v.bv))
   a.hidden=![a.innerText,a.title,a.href,entry?.desc,entry?.short].join('').toLowerCase().replaceAll(' ','').includes(term)
   if(!a.hidden)count++
  }
  hits.textContent=count?count+' 条投稿':'未找到。可以切回全部投稿或清空搜索。'
 }
 search.oninput=sync;document.querySelector('#filmfilters').addEventListener('click',sync);sync()
 document.querySelector('main .stills')?.remove()
 for(const [i,v] of clips.entries()){
  const a=v.parentElement.querySelector('a')
  const ref=vids.find(x=>x.short.includes(i?'初めて':'拉萨独行'))
  if(a&&ref)a.href='https://www.bilibili.com/video/'+ref.bv+'/'
 }
}
if(k==='music'){
 const radio=q('audio'),tracks=songs.filter(x=>x.audio)
 act(q('.ticket'),'<div class="record9"><i></i><span></span></div>','afterend')
 const now=q('.record9 i'),cap=q('.record9 span')
 listen(i=>{now.style.backgroundImage=tracks[i].bvs[0]?'url(media/'+tracks[i].bvs[0]+'.webp)':'conic-gradient(#c74c30,#e39e58,#814024,#c74c30)';cap.textContent='试听 · '+tracks[i].title},0)
 radio.addEventListener('timeupdate',()=>{now.style.rotate=motion()?40*radio.currentTime+'deg':'0deg';cap.textContent=radio.currentTime.toFixed(1)+' 秒　/　'+q('strong').textContent})
 document.querySelectorAll('article.track').forEach((el,index)=>{
  const info=songs[index]
  if(info.audio){
   const b=button('播放试听 ↑',()=>{keys[tracks.indexOf(info)].click();radio.scrollIntoView({block:'center'})},el)
   el.querySelector('audio')?.remove()
   b.className='playFromTrack'
  }
  const idx={'灵魂':'souls','人间苦':'earth','孤独':'isolated','未平':'weiping'}[info.title]
  if(idx)act(el.querySelector('div'),'<a class="moreRecord" href="'+(idx==='weiping'?'project/':'work/')+idx+'/index.html">进入这件作品 ↗</a>')
 })
}
if(k==='weiping'){
 const stored=text('拖到主体位置，留下一条重制时要核对的基准。')
 button('标记当前构图',()=>{
  const pos=q('input').value
  q('.align .anchorLine')?.remove();act(q('.align'),'<b class="anchorLine" style="left:'+pos+'%"></b>')
  stored.textContent='已标记画幅宽度的 '+pos+'%。再次拖动比较两条线。'
 })
}
if(k==='cat'){
 const note=text('尚未展开画格')
 const bts=qa('.panels button')
 bts.forEach(b=>b.addEventListener('click',()=>{const n=bts.filter(b=>b.classList.contains('reveal')).length;note.textContent=n===3?'这三个地点串成了短短的一天。':'已翻开 '+n+' / 3 格'}))
 button('合上画格',()=>{bts.forEach(b=>b.classList.remove('reveal'));note.textContent='尚未展开画格';output.textContent='点开画格，从车站重新出发。'})
}
if(k==='filmideas'){
 const alt=document.createElement('div');alt.className='altitude';q('.skyway').after(alt)
 for(const [j,t] of ['贴地','楼间','云上'].entries())button(t,()=>{q('input').value=j;q('input').oninput()},alt)
}
if(k==='door'){
 q('.entryDoor').addEventListener('click',()=>q('.fgPlay p').textContent=q('.entryDoor').getAttribute('aria-expanded')==='true'?'抵达了'+keys[+g.dataset.step].textContent+'。':'门后要去哪里？')
}
if(k==='life'){
 const answer=text(''),back=q('#undo')
 listen(i=>{answer.textContent=i?'下一问　“你现在安全到家了吗？”':'下一问　“下一次，能不能先发条消息？”'})
 back.addEventListener('click',()=>answer.textContent='')
}
if(k==='essay'){
 let id
 const ink=q('blockquote')
 button('体验一次停顿',b=>{
  clearTimeout(id);const delay=+q('input').value*250
  ink.classList.add('silentLine');ink.style.setProperty('--delay',delay+'ms');b.textContent='停顿中…'
  id=setTimeout(()=>{ink.classList.remove('silentLine');b.textContent='再读一次'},delay)
 })
 const phrase=ink.lastChild
 if(phrase.nodeType===3){const tag=document.createElement('span');tag.textContent=phrase.textContent;phrase.replaceWith(tag)}
}
if(k==='songlab'){
 const leaf=document.createElement('ol');leaf.className='voiceNotes';q('.fgPlay').append(leaf)
 button('留下一种视角',()=>{const t=q('blockquote').textContent;if(leaf.textContent.includes(t))return;const row=document.createElement('li');row.textContent=t;leaf.append(row)})
 button('清空手记',()=>leaf.replaceChildren())
}
if(k==='short')act(q('.fgPlay'),'<a href="work/isolated/index.html">查看《孤独》分镜档案 ↗</a>')
if(k==='animate'){
 const notebook=document.createElement('ol');q('.fgPlay').append(notebook)
 listen(i=>{if(!notebook.querySelector('[data-entry="'+i+'"]'))act(notebook,'<li data-entry="'+i+'">'+keys[i].textContent+'　→　'+q('.fgPlay>b').textContent+'</li>')})
}
if(k==='culturelab'){
 const marks=qa('.audioMarks i')
 q('button').addEventListener('click',()=>{const step=qa('ol li').length;marks.forEach((n,i)=>n.style.opacity=i<step*19?'1':'.25')})
}
if(k==='sword'){
 let timer=0
 button('按顺序看三种姿态',b=>{
  clearInterval(timer);if(!motion()){q('.bladePose').classList.add('strip');q('.bladePose').innerHTML=keys.map((_,i)=>drawing(k,editions[k].obj,i,editions[k].opts[i])).join('');return}
  let i=0;keys[0].click()
  timer=setInterval(()=>{if(++i===3){clearInterval(timer);b.textContent='再看一遍'}else keys[i].click()},780)
 })
}
if(k==='mechanic'){
 const old=q('input')
 act(q('.fgPlay'),'<label>亮灯起点<input id="trigger" type="range" min="18" max="91" value="73"></label>')
 const gate=q('#trigger')
 const sync=()=>{let x=+old.value,y=+gate.value;g.classList.toggle('fg-on',x>=y);g.style.setProperty('--dial',x/100);q('.signal b').style.right=(100-y)+'%';output.textContent='行走 '+x+'%　/　触发点 '+y+'%　·　'+(x>=y?'街灯已亮，下一段路显现。':'还差 '+(y-x)+'% 到触发点。')}
 old.oninput=gate.oninput=sync;sync()
}
if(['short','animate','sword','mechanic','songlab','culturelab','cat','filmideas','life','door','essay'].includes(k))raw?.querySelector('.cuttable')?.remove()
})()
;(()=>{
if(document.body.dataset.id!=='music')return
const p=new URLSearchParams(location.search)
if(!/^\d+$/.test(p.get('track')))return
const t=document.querySelectorAll('article.track')[+p.get('track')]
if(t){t.classList.add('track9active');t.tabIndex=-1
 addEventListener('load',()=>{t.scrollIntoView({block:'center',behavior:'instant'});t.focus({preventScroll:true})},{once:true})}
})()
;(()=>{ // Carry the work itself through the second half of the page.
 const k=document.body.dataset.id,main=document.querySelector('main'),stage=document.getElementById('fExtra')
 if(!stage||!main)return
 const $=s=>stage.querySelector(s),all=s=>[...stage.querySelectorAll(s)],content=main.querySelector('#content')
 const next=main.querySelector('.nextWork'),family=main.querySelector('.family')
 if(next&&family){
  if(![...main.querySelectorAll('a:not(.nextWork)')].some(a=>a.href===next.href)){
   const a=document.createElement('a');a.href=next.href;a.textContent=next.querySelector('h2').textContent
   family.firstElementChild?.after(a)
  }
  next.remove()
 }
 const dark=!['life','essay','town','door','cat'].includes(k)
 document.body.classList.add('film9tail')
 const r=content.querySelector('.recordText')
 const swap=(el)=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate([{opacity:.55,transform:'translateY(6px)'},{}],{duration:270})}
 if(r){
  const work=r.querySelector('h2').textContent,note=r.querySelector('section').textContent.trim(),when=r.querySelector('small').textContent.split('/')[0]
  const copy=document.createElement('aside')
  copy.className='reel9'
  const labels={
   weiping:['画面坐标','回到构图','对齐哪一条线？'],cat:['三格速写','去翻下一格','翻开的画格会在这里连成一行。'],filmideas:['飞行高度','换一条航路','路牌还在视线里吗？'],door:['节目手卡','去选择门后的一站','把道具交给一个具体的人，他会省下什么时间？'],
   life:['选题回访','重试一次对话','选一句开场白，再看哪件事值得追问。'],essay:['朗读谱','再试一遍停顿','先试一次停顿，听听自己的语速。'],songlab:['视角手稿','回到写词处','同一场雨，三个人会各自记住什么？'],short:['镜头接续','回到镜头练习','从一盏灯，进入真实分镜时间表。'],animate:['材料复核','重新核对材料','点选材料，在这里对照证据强弱。'],culturelab:['谈话摘记','回到对话','从一句话走向一个问题。'],
   sword:['重心记录','重新演练','剑招拆开之后，先留意重心所在。'],mechanic:['街角信号','调整触发距离','向灯靠近，看看前路何时出现。']
  }
  const data=labels[k]||['作品记录','回到开头','']
  copy.innerHTML='<div class="take9"><small></small><h3></h3><p></p></div><div class="result9"><em></em><div class="cue9"></div><output></output><button type="button"></button></div>'
  copy.querySelector('small').textContent=when
  copy.querySelector('h3').textContent=work
  copy.querySelector('p').textContent=note
  copy.querySelector('em').textContent=data[0]
  const result=copy.querySelector('output'),cue=copy.querySelector('.cue9'),back=copy.querySelector('button')
  result.textContent=data[2];back.textContent='↑　'+data[1]
  back.onclick=()=>{const first=$('.fgPlay button,.fgPlay input');first?.focus({preventScroll:true});$('.fgPlay').scrollIntoView({block:'center'})}
  r.replaceWith(copy)
  const bars=(n)=>Array.from({length:n},(_,i)=>'<i style="--n:'+i+'"></i>').join('')
  if(k==='weiping')cue.innerHTML='<img src="cuts/hajimete-1.jpg" alt="借用《初めて》示意参考线"><b></b>'
  if(k==='essay')cue.innerHTML='<b>听到</b><i></i><b>理解</b>'
  if(k==='filmideas')cue.innerHTML='<b>✈</b>'+bars(6)
  if(k==='life')cue.innerHTML='<b>堵车</b><b>等待</b><b>联系</b>'
  if(k==='mechanic')cue.innerHTML='<i></i><b>下一条路 ↗</b>'
  if(k==='short')cue.innerHTML='<a href="work/isolated/index.html">《孤独》　27 对图稿时间表 ↗</a>'
  if(k==='door')cue.innerHTML='<b></b>'
  if(k==='animate')cue.innerHTML=bars(3)
  if(k==='culturelab')cue.innerHTML='<q>我只是想帮忙。</q>'
  if(k==='songlab')cue.innerHTML='<b></b>'
  if(k==='sword')cue.innerHTML='<b></b><i></i>'
  if(k==='cat')cue.innerHTML=all('.panels button').map((l,i)=>'<div>'+['车站','胡同','屋顶'][i]+'</div>').join('')
  function draw(){
   const i=+(stage.dataset.step||0),v=+($('input')?.value||0),text=$('output')?.textContent||''
   cue.style.setProperty('--n',i);cue.style.setProperty('--v',v);cue.dataset.index=i
   if(k==='life'){
    const reply=$('.response').textContent
    result.textContent=reply?'“'+reply+'”　'+($('.detailNote')?.textContent||text):data[2]
    cue.dataset.index=reply?i+1:0
   }else if(k==='songlab'){
    cue.firstChild.textContent=$('blockquote').textContent
    result.textContent='手记中已有 '+all('.voiceNotes li').length+' 种视角。'
   }else if(k==='essay')result.textContent='听到事实后，等 '+(v/4).toFixed(2)+' 秒再表达理解。'
   else if(k==='cat'){
    all('.panels button').forEach((b,j)=>cue.children[j].classList.toggle('active',b.classList.contains('reveal')))
    result.textContent=all('.panels .reveal').length?'已走过 '+all('.panels .reveal').length+' 个地方。':data[2]
   }else if(k==='door'){
    const selected=$('.entryDoor').getAttribute('aria-expanded')==='true'
    cue.firstChild.textContent=selected?all('[data-index]')[i].textContent:'门后'
    result.textContent=selected?text:data[2]
   }else if(k==='filmideas')result.textContent=['路面还是路标。','车队与高楼并行。','当建筑物也消失了，靠什么辨认方向？'][v]
   else if(k==='mechanic'){cue.classList.toggle('lit',stage.classList.contains('fg-on'));result.textContent=text}
   else if(k==='short')result.textContent='推演位置 '+v+'%　·　'+text
   else if(k==='animate')result.textContent=$('.fgPlay>b').textContent||data[2]
   else if(k==='weiping')result.textContent='《初めて》示意画面　·　参考线 '+v+'%'
   else if(k==='sword')result.textContent=['闪避　·　离开攻击线','低架　·　压低重心','错步　·　改变朝向'][i]
   else if(k==='culturelab')result.textContent=all('ol li').at(-1).textContent
  }
  stage.addEventListener('input',draw);stage.addEventListener('click',()=>{draw();swap(cue)});draw()
 }
 const notes={
  light:['沿着街口往前，先找点灯的位置。','灯架出现在道路一侧。','从尽头望向海边。'],
  fold:['入站，先找可走的方向。','屏障遇到操作时，画面给出反馈。','对照波形，上下两列的形状有何不同？'],
  town:['观察店员与柜台的位置。','注意交互提示在什么位置出现。','切到补货清单，核对店内需要的商品。'],
  'town-story':['《第一碗》的开场。','留意人物的动作。','回到结尾的停顿。'],
  ferry:['手刚刚抬起。','盯住手指接触绳索的位置。','拉铃结束，动作如何停住？']
 }
 const media=[...main.querySelectorAll('video')]
 for(const v of media){
  const name=v.getAttribute('src').split('/').pop().split('.')[0],nav=v.nextElementSibling
  if(!notes[name]||!nav?.classList.contains('shotnav'))continue
  const cues=[...nav.querySelectorAll('button')],caption=document.createElement('output')
  caption.className='seek9';nav.after(caption)
  const sync=()=>{
   const i=Math.max(0,cues.findLastIndex(b=>v.currentTime>=parseFloat(b.textContent)))
   if(caption.dataset.place===String(i))return
   caption.dataset.place=i;caption.textContent=notes[name][i];swap(caption)
  }
  v.addEventListener('timeupdate',sync);v.addEventListener('seeked',sync)
  v.addEventListener('play',()=>media.forEach(other=>{if(other!==v)other.pause()}));sync()
 }
 if(k==='film'){
  for(const [i,v] of media.entries()){
   if(!v.closest('div')?.querySelector('a'))continue
   const a=document.createElement('a');a.href='music/index.html?track='+i;a.className='toSong9';a.textContent=i?'听《初めて》 ↗':'听《布衣浩荡》 ↗';v.closest('div').append(a)
  }
 }
 if(k==='music'){
  const audio=$('audio'),active=document.createElement('div')
  active.className='now9';audio.after(active)
  const playList=songs.filter(s=>s.audio)
  const show=i=>{
   const t=playList[i];active.replaceChildren()
   for(const bv of t.bvs){
    const name=vids.find(a=>a.bv===bv)?.short
    if(name){const a=document.createElement('a');a.href='https://www.bilibili.com/video/'+bv+'/';a.target='_blank';a.rel='noopener';a.textContent='▶ '+name+' ↗';active.append(a)}
   }
  }
  all('.ticket button').forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(0)
 }
})()
