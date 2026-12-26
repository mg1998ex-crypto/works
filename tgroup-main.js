const P=Object.fromEntries(list.map(p=>[p.id,p]))
;(()=>{
const add={"tree": {"n": "生命树与冰山", "a": "用树根、枝干、叶片的关系整理渴望、期待和感受，为自我观察尝试另一种讲述方式。", "b": "理论草稿", "l": "work/tree/index.html", "t": "探索"}, "ddc": {"n": "AI学习圈实践笔记", "a": "把学习材料整理成可重复阅读的笔记，分别记录课程要点和能实践的步骤。原课程归原作者。", "b": "课程整理与操作笔记", "l": "work/ddc/index.html", "t": "整理中"}, "kong": {"n": "AI研习社频道观察", "a": "从孔老師AI研習社的标题样本研究内容选题与呈现质量。展示个人分析方向，频道归原作者。", "b": "60条标题阶段分析", "l": "work/kong/index.html", "t": "研究"}, "zero": {"n": "零度解说视频与模型索引", "a": "以原频道公开内容为参考，建立检索索引并整理工具部署线索。索引条数只说明资料范围。", "b": "1141条视频记录", "l": "work/zero/index.html", "t": "研究"}, "news": {"n": "AI晨间简报", "a": "将信息采集、筛选与整理放在同一个晨间流程里，保留脚本作为实作记录。", "b": "简报脚本与自动化", "l": "work/news/index.html", "t": "实验"}, "drive": {"n": "驾校灯光与路线学习", "a": "把容易混淆的提示与先后顺序分开，做成个人复习资料。", "b": "操作顺序记录", "l": "work/drive/index.html", "t": "学习笔记"}}
const k=document.body.className,$=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),url=i=>add[i]?.l||(({ai:'personal-ai',eq:'eq',linggan:'linggan'}[i]||'project/'+i)+'/index.html')
const extra={tech:[[],['zero'],['ddc'],['news']],mind:[['tree'],['kong']],tools:[[],['drive']]}[k]
const query=$('#query'),filter=$('#progress'),blocks=rooms[k][5].map(([title,g],i)=>[title,[...new Set([...g.split(' '),...extra[i]])]]),ids=blocks.flatMap(a=>a[1])
const progress=i=>add[i]?.t||stageOf(i)
const pics=Object.fromEntries(Object.keys(add).map(id=>[id,'<img src="tgroup-'+id+'.svg" loading="lazy" alt="">']))
const aliases={ai:'系统实录 模拟视频 录像 操作视频',eq:'自编 情境训练 老梁情商课',models:'本地模型 量化 pi-H3 蒸馏',h3:'H3 视频演示 MLX 部署',linggan:'灵感App 联想 便笺 创业 试用',zero:'模型索引 频道研究',brain:'记忆 偏好',travel:'旅行app 旅游',ddc:'SOP 得到 AI学习圈',tree:'感受 期待'}
for(const s of new Set(ids.map(progress)))filter.add(new Option(s,s))
$('#results').innerHTML=blocks.map(([title,group])=>'<section><h3>'+title+'</h3><div>'+group.map(i=>{
 const p=add[i]||P[i]
 return '<a data-project="'+i+'" href="'+url(i)+'">'+(add[i]?'<span aria-hidden="true" class="tSpec">'+pics[i]+'</span>':'<img loading="lazy" src="covers/'+i+'.jpg" alt="">')+'<div><small>'+progress(i)+'</small><strong>'+p.n+' ↗</strong><p>'+p.a+'</p></div></a>'
}).join('')+'</div></section>').join('')
function draw(){
 let n=0
 all('[data-project]').forEach(a=>{
 const i=a.dataset.project,p=add[i]||P[i]
 a.hidden=!!((filter.value&&progress(i)!==filter.value)||![p.n,p.b,p.a,p.l,term[i],aliases[i],progress(i)].join(' ').toLowerCase().replace(/\s/g,'').includes(query.value.toLowerCase().replace(/\s/g,'')))
 n+=!a.hidden
 })
 all('#results section').forEach(s=>s.hidden=!s.querySelector('a:not([hidden])'))
 $('#total').textContent=n?n+' / '+ids.length+' 项':'没有匹配的项目，请重置或换个关键词。'
}
const stateURL=new URL(location.href)
query.value=stateURL.searchParams.get('find')||''
filter.value=Array.from(filter.options).some(o=>o.value===stateURL.searchParams.get('phase'))?stateURL.searchParams.get('phase'):''
function storeQuery(){draw();try{const u=new URL(location.href);for(const [key,val]of [['find',query.value],['phase',filter.value]])val?u.searchParams.set(key,val):u.searchParams.delete(key);history.replaceState(history.state,'',u)}catch{}}
query.oninput=filter.onchange=storeQuery;$('#clear').onclick=()=>{query.value=filter.value='';storeQuery();query.focus()};draw()
function choose(group,fn){
 const btns=all(group+' button')
 btns.forEach((b,i)=>b.onclick=()=>{btns.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)})
 window.sampleState={capture:()=>({selected:btns.findIndex(x=>x.getAttribute('aria-pressed')==='true')}),restore:s=>btns[s.selected]?.click()}
}
if(k==='tech'){
 const roles=[['总管','上次已经确定了什么？','继承目标、已通过的屏幕与还需要测试的操作。'],['产品','使用者在哪里停下来了？','记录首次播放的步骤，找出要验证的障碍。'],['营销','谁会在什么场合用到它？','对通勤学习者和坐在桌边听写的人分别介绍。'],['销售','对方究竟问过什么？','把实际问题和我的推测分开，准备下一次沟通。'],['内容运营','哪些镜头能讲清操作？','拿出实机录屏，再配一条可以跟做的例句。'],['小说生产','如果把体验写成故事呢？','先确认主人公的难处，再安排他第一次使用产品的场景。'],['研究情报','哪些功能还需要核实？','回查测试记录，区分已经运行的版本与设想。']]
 $('#roles').innerHTML=roles.map(a=>'<button>'+a[0]+'</button>').join('')
 choose('#roles',i=>{const [name,q,r]=roles[i];$('#seat').textContent='0'+(i+1)+'  /  '+name;$('#brief').textContent=q;$('#out').textContent=r;$('#desk img').style.rotate=(i*32)+'deg'})
 const detail=document.createElement('a')
 $('#out').after(detail)
 all('#roles button').forEach((button,i)=>button.addEventListener('click',()=>{
  const id=['review','pm','marketing','sales','sop','brain','radar'][i]
  detail.href=url(id);detail.textContent='对照项目　/　'+P[id].n+' ↗'
 }))
 $('#roles button').click()
 const v=$('#screen'),toggle=$('#startFilm')
 const prior=window.sampleState,media=all('video')
 window.sampleState={
  capture:()=>({...prior.capture(),times:media.map(m=>m.currentTime)}),
  restore:s=>{
   prior.restore(s)
   media.forEach((m,i)=>{
    const time=s.times?.[i]
    if(!Number.isFinite(time)||time<=0)return
    m.pause()
    const cue=()=>{m.currentTime=Math.min(m.duration,time)}
    if(m.readyState)cue()
    else{m.addEventListener('loadedmetadata',cue,{once:true});m.preload='metadata'}
   })
  }
 }
 addEventListener('pagehide',()=>media.forEach(m=>m.pause()))
 v.addEventListener('seeked',()=>{if(v.paused&&v.currentTime>0)toggle.textContent='▶ 从 '+v.currentTime.toFixed(1)+' 秒继续'})
 toggle.onclick=()=>v.paused?v.play().catch(()=>toggle.textContent='请用画面内控件播放'):v.pause()
 v.onplay=()=>toggle.textContent='Ⅱ 暂停';v.onpause=()=>toggle.textContent='▶ 观看系统演示'
 all('video').forEach(video=>video.addEventListener('play',()=>all('video').forEach(o=>{if(o!==video)o.pause()})))
}
if(k==='mind'){
 const reacts=[['你试着解释原因。朋友或许还想讲自己当时的感受。','看到那一幕时，你在想什么？'],['你问到了他投入的心力。可以留一点时间，听他说下去。','能带我看看你花心思最多的地方吗？'],['你给了方法。也许可以先问，他此刻想要建议还是倾听。','你希望我先听你讲，还是一起想想下一次怎么说？']]
 choose('#responses',i=>{$('#effect').textContent=reacts[i][0];$('#after').textContent=reacts[i][1];$('#bank').style.translate=(i-1)*7+'px 0'})
}
if(k==='tools'){
 const decks=[['雨伞','灯塔','车票','纸箱','旧照片','风铃','茶杯','橡皮','地图'],['公交站','旧书店','楼梯间','厨房','天台','轮渡','学校门口','小公园','候车室'],['留言','等待','重逢','交换','倒数','记忆','迷路','好奇','守约']]
 let words=decks.map(d=>d[0])
 const update=()=>{$('#picked').textContent=words.join('  /  ');$('#words').replaceChildren(...words.map(s=>{const x=document.createElement('span');x.textContent=s;return x}))}
 $('#roll').onclick=()=>{words=decks.map((d,i)=>{const pool=d.filter(w=>w!==words[i]);return pool[Math.floor(Math.random()*pool.length)]});update()}
 const key='linggan-parallax-ideas-v1'
 function read(){const a=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(a))throw new Error('unavailable');return a.filter(o=>typeof o?.text==='string'&&Array.isArray(o.words))}
 function render(items){const box=$('#saved');box.replaceChildren(...items.map(item=>{const note=document.createElement('p');note.textContent=item.text;const small=document.createElement('small');small.textContent=item.words.join(' · ');note.append(small)
 const restore=document.createElement('button')
 restore.type='button';restore.textContent='用这条接着写'
 restore.onclick=()=>{
 const input=$('#thought')
 if(input.value.trim()&&input.value!==item.text){$('#notice').textContent='先保存正在编辑的文字，再取用以前的便笺。';input.focus();return}
 input.value=item.text
 if(item.words.length===3&&item.words.every((w,i)=>decks[i].includes(w))){words=item.words;update()}
 $('#notice').textContent='已取回本地便笺。再次保存会另存一份。';input.focus()
 }
 note.append(restore);return note}));if(!items.length)box.textContent='写下的第一句话，会留在这里。'}
 $('form').onsubmit=e=>{e.preventDefault();const input=$('#thought'),text=input.value.trim()
 if(!text){$('#notice').textContent='请写下一句想法。';return}
 try{const items=[{words,text},...read()];localStorage.setItem(key,JSON.stringify(items));render(items);input.value='';$('#notice').textContent='已保存到这里的本地便笺。'}catch{$('#notice').textContent='浏览器限制存储，请自行复制保留。'}}
 try{render(read())}catch{$('#saved').textContent='此浏览器未开放本地存储。'}
 addEventListener('pageshow',()=>{try{render(read())}catch{}});update()
 window.sampleState={capture:()=>({words}),restore:s=>{if(s.words?.length===3&&s.words.every((w,i)=>decks[i].includes(w))){words=s.words;update()}}}
}
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const stage=$('main>section')
function scrollArt(){stage.style.setProperty('--offset',reduce.matches?0:Math.min(1,scrollY/stage.offsetHeight))}
addEventListener('scroll',scrollArt,{passive:true});reduce.onchange=scrollArt;scrollArt()
if(!reduce.matches){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);if(!reduce.matches)e.target.animate([{opacity:.5,transform:k==='tools'?'rotate(-3deg) translateY(18px)':k==='tech'?'translateX(-20px)':'translateY(32px)'},{opacity:1,transform:'none'}],{duration:540})}}))
 all('#desk article,#results img,#method li,#revisit,.outside img').forEach(e=>io.observe(e))
}
})()
;(()=>{
 if(!document.body.classList.contains('tech'))return
 const routes=[
 ['找回上次的决定','先看系统如何交接，再看个人偏好、复盘记录和定时唤醒。'],
 ['做一段本地视频','从已生成的原片回查设备、模型版本和工作流。'],
 ['把产品讲给别人','从听写工具出发，试着验收、介绍、跟进，再整理成手册。'],
 ['给明天排优先级','排工作次序，归拢便笺，从技术简报中找出需要复查的事。']
 ]
 const groups=Array.from(document.querySelectorAll('#results section'))
 const chooser=document.createElement('div')
 chooser.className='pathPicker'
 chooser.innerHTML='<strong>今天要做哪件事？</strong><nav aria-label="按任务看项目"></nav><p aria-live="polite"></p>'
 document.getElementById('results').before(chooser)
 const nav=chooser.querySelector('nav'),hint=chooser.querySelector('p')
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const buttons=groups.map((g,i)=>{
  const title=g.querySelector('h3'),button=document.createElement('button')
  title.insertAdjacentHTML('afterend','<h4>'+routes[i][0]+'</h4><p>'+routes[i][1]+'</p>')
  title.textContent='0'+(i+1)+'　/　'+title.textContent
  g.tabIndex=-1
  button.textContent=routes[i][0]
  button.onclick=()=>{
   document.getElementById('clear').click()
   g.focus({preventScroll:true});g.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})
  }
  nav.append(button)
  return button
 })
 function active(){
  const visible=groups.filter(g=>!g.hidden)
  const near=visible.filter(g=>g.getBoundingClientRect().top<=Math.max(130,innerHeight*.41)).at(-1)||visible[0]
  if(hint.dataset.position===String(groups.indexOf(near)))return
  hint.dataset.position=groups.indexOf(near)
  buttons.forEach((b,i)=>b.setAttribute('aria-current',groups[i]===near?'step':'false'))
  hint.textContent=near?routes[groups.indexOf(near)][1]:''
 }
 function filter(){chooser.hidden=!!(document.getElementById('query').value.trim()||document.getElementById('progress').value);active()}
 document.getElementById('query').addEventListener('input',filter)
 document.getElementById('progress').addEventListener('change',filter)
 document.getElementById('clear').addEventListener('click',filter)
 addEventListener('scroll',active,{passive:true});addEventListener('resize',active);filter()
})()
