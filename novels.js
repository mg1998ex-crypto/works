// Verbatim selections from the public readings.stories in pages.js.
const passages=[["最后一扇借门 · 半张五块钱", "孟平把笔尖挪到“屋内无人”那一栏，十二号门底下就吐出半张五块钱。", "纸币擦着他的鞋尖滑过去，停在黄线上。纸上有个小三角，是拿针线缝的。小时候他用他妈的钱折过青蛙，撕了一个角，怕挨打，把它缝好又塞回去。他妈拿那张钱买葱，卖葱的只肯收一半价。她就带回来，说等哪天孟平有了孩子，再给孩子买葱。", "她死了九天。孟平昨天清了她的抽屉，以为这钱早就丢了。", "他蹲下去捡。钱是湿的，断口露出一排细白的纸毛。上头还有一根短短的黑线，只剩一个线结。", "“唐姐，”他叫了一声，“先别盖章。”", "柜台后面，唐秀已经把印章举起来了。她看看墙上的钟，又看看他。"], ["大雨前收摊 · 修表铺内", "老邱，开三轮车收旧货。", "柜台上一只蓝铁壳大钟，前后都有表盘。提环上挂着纸牌，上写「未领」。门玻璃上贴着一张手写告示「今日搬走，四点前取件」。从玻璃望出去，街上的光一阵比一阵暗。", "贺师傅把一块红砖端上买菜小拉车，套上带子，猛地将车往后一仰。砖掉下来，正砸在门槛上。", "小满　怎么，县城那边连砖都没有？", "贺师傅把带子又缝低一截，再试。车轮从门槛蹦过去。砖没掉。", "他从拆下来的蓝篷布上剪一块，剪出个指头宽的洞。又回到柜台边，用小方钥匙给大钟上弦。钟壳上贴着一条起翘的胶布。他用指腹把它按实，钟摆还在一下一下地走。贺师傅把小钥匙揣进口袋，拖出门后那只鼓鼓的帆布提包。", "小满　我帮你把包拎去车站。包拎起来之前，六百八。", "贺师傅拉着包带，没拉动。小满踩着带子另一头。", "贺师傅　老邱一来，一手交柜子，一手给你钱。", "小满　这句上个月能买六百八。今天我拿去问过了，买不了米。", "门外喇叭响两声。小满松脚。贺师傅带着剪剩的篷布出门，把门口打包好的纸箱盖住。"]];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const shelfData=[
 ['wind','完稿待改','#395d62','✧','一版为 42 章候选稿，另一版为序章、6 个前篇与 129 章。两份稿本分别保留，尚未定稿。'],
 ['alch','细纲与首章','#984326','☼','八卷、568 章细纲，首章仍在打磨。'],
 ['police','连载稿','#223451','◈'],['tarot','章节稿','#6a3a4b','☾'],['stories','短篇与开篇','#2d5140','✳','《最后一扇借门》《大雨前收摊》有试读选段。《已领》只收录篇名。'],
 ['magic','故事构想','#915629','☆'],['detect','早期设定','#45334a','◇','早期题名《序列之主》。'],
 ['fiction','孵化中','#375550','◎','孵化中　《人类曾拥有夜晚》']
].map(([key,stage,color,seal,note])=>({...list.find(x=>x.id===key),stage,color,seal,note}))
const added=[{"id": "robin", "n": "AI时代的鲁滨逊漂流记", "a": "从一段关于未来生存的设定写成长篇，再尝试把其中一个场景《走出残骸》变成影像。完整改写稿已成文，未定稿。", "b": "从一段关于未来生存的设定写成长篇，再尝试把其中一个场景《走出残骸》变成影像。完整改写稿已成文，未定稿。", "l": "20章全本与场景试拍", "t": "全本待审", "link": "work/robin/index.html"}, {"id": "machine", "n": "智械共生时代的刺杀事件", "a": "将长篇拆到卷、章和场景，保留初版与修订版以便回看叙事结构。当前为修订稿。", "b": "将长篇拆到卷、章和场景，保留初版与修订版以便回看叙事结构。当前为修订稿。", "l": "5部48卷365章", "t": "修订稿", "link": "work/machine/index.html"}, {"id": "ten", "n": "与十年前的自己对话", "a": "让不同年龄的自己坐在一张桌前。故事构想已有两种画面处理的短镜头，也留下互动叙事的方向。", "b": "让不同年龄的自己坐在一张桌前。故事构想已有两种画面处理的短镜头，也留下互动叙事的方向。", "l": "两种画面版本", "t": "试拍", "link": "work/ten/index.html"}, {"id": "lastdoor", "n": "最后一扇借门", "a": "从一扇门进入一段短篇故事，已有可阅读选段。", "b": "从一扇门进入一段短篇故事，已有可阅读选段。", "l": "公开选段", "t": "试稿", "link": "work/lastdoor/index.html"}, {"id": "rain", "n": "大雨前收摊", "a": "在雨来之前，跟着人物把眼前的事做完。保留短篇开篇与试读。", "b": "在雨来之前，跟着人物把眼前的事做完。保留短篇开篇与试读。", "l": "公开选段", "t": "试稿", "link": "work/rain/index.html"}, {"id": "flash", "n": "短篇试写集", "a": "用一件有时限的小事作为开场，留下不同场景的写作尝试。", "b": "用一件有时限的小事作为开场，留下不同场景的写作尝试。", "l": "开篇与场景试写", "t": "试稿", "link": "work/flash/index.html"}, {"id": "port", "n": "鹿尾港", "a": "同一份创作记录分开保存世界设定与开篇，便于从读者看到的第一幕回到故事背景。", "b": "同一份创作记录分开保存世界设定与开篇，便于从读者看到的第一幕回到故事背景。", "l": "世界观底稿与开篇", "t": "试稿", "link": "work/port/index.html"}, {"id": "fantasy", "n": "异世大陆的十二个设问", "a": "从一个反常的世界规则出发，再看谁会受到影响。收录早期设问，其中有的已延伸到具体作品。", "b": "从一个反常的世界规则出发，再看谁会受到影响。收录早期设问，其中有的已延伸到具体作品。", "l": "题材档案", "t": "构想", "link": "work/fantasy/index.html"}]
shelfData.push(...added.map((a,i)=>({...a,stage:['lastdoor','rain'].includes(a.id)?'选段可读':a.t,color:['#286273','#7f392a','#465336','#695035'][i%4],seal:['⚓','◇','◯','✧'][i%4],note:a.l})))
const booklink=(key)=>added.find(a=>a.id===key)?.link||'project/'+key+'/index.html'
function putStory(n){
 const [name,...parts]=passages[n],title=name.split(' · ')[0]
 $('#genre').textContent=n?'剧本试稿':'小说开篇'
 $('#excerpt').innerHTML=`<h2>${title}</h2><p>${n?parts[1].split('门玻璃')[0]:parts[0]}</p>`
 $('#reading').innerHTML=`<button class="pickRead" data-read="${n}">试读《${title}》　↗</button>`
 $('#cover').innerHTML='<img src="novels-'+n+'.svg" alt="">'
 $('#edition').setAttribute('aria-label','翻开《'+title+'》');$('#edition').dataset.read=n
 $$('.titleTab').forEach((e,j)=>e.setAttribute('aria-pressed',n===j))
 if(!reduced()){
 $('#cover').animate([{transform:'rotateY(-45deg)',opacity:.4},{transform:'rotateY(0)',opacity:1}],{duration:480,easing:'ease-out'})
 $('#excerpt').animate([{transform:'translateY(12px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:360})
 }
}
$$('.titleTab').forEach((e,i)=>e.onclick=()=>putStory(i))
putStory(0)
const reader=$('#reader')
let origin,index,page,fontSize=20,marker=0
function writePage(n){
 page=n
 const [name,...bits]=passages[index],cut=index?5:3
 $('#paperTitle').textContent='《'+name.split(' · ')[0]+'》　 /　 '+(index?'剧本试稿':'小说开篇')
 $('#pageName').textContent=name.split(' · ')[1]+(page?' · 续':'')
 $('#prose').innerHTML=(page?bits.slice(cut):bits.slice(0,cut)).map((x,i)=>`<p${marker===i+1+(n?cut:0)?' class="traced"':''}>${x}</p>`).join('')
 $('#counter').textContent=(page+1)+' / 2'
 $('.end').hidden=page===0
 $('#prev').disabled=page===0
 $('#next').disabled=page===1
 const traced=$('#prose .traced'),leaf=$('#leaf')
 leaf.scrollTop=0
 if(traced)leaf.scrollTop=traced.offsetTop-32

 if(!reduced()&&!traced)$('.content').animate([{opacity:.1,transform:`perspective(900px) rotateY(${n?-24:18}deg)`},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-read]')
 if(!b)return
 origin=b;index=+b.dataset.read
 document.body.classList.add('locked')
 marker=Number(b.dataset.mark)||0;reader.showModal();writePage(marker>5?1:0)
})
function change(delta){
 fontSize=Math.max(16,Math.min(32,fontSize+delta));$('#prose').style.fontSize=fontSize+'px'
 $('#smaller').disabled=fontSize===16;$('#larger').disabled=fontSize===32
}
$('#larger').onclick=()=>change(2);$('#smaller').onclick=()=>change(-2);change(0)
$('#next').onclick=()=>{writePage(1);$('#leaf').focus()}
$('#prev').onclick=()=>{writePage(0);$('#leaf').focus()}
reader.onkeydown=e=>{
 if(e.key==='ArrowRight'&&!page)$('#next').click()
 if(e.key==='ArrowLeft'&&page)$('#prev').click()
}
reader.onclose=()=>{document.body.classList.remove('locked');origin?.focus({preventScroll:true});origin=null}
$('#back').onclick=()=>reader.close()
$('#returnShelf').onclick=()=>{origin=null;reader.close();$('#search').focus({preventScroll:true});$('#shelf').scrollIntoView()}
reader.onclick=e=>{if(e.target===reader)reader.close()}
const options=$('#progress'),search=$('#search')
let selected='wind'
shelfData.forEach(a=>{
 for(const label of (a.id==='stories'?['选段可读','仅收篇名']:[a.stage]))if(!Array.from(options.options).some(z=>z.value===label))options.add(new Option(label,label))
})
options.add(new Option('已停','已停'))
function selectBook(k){
 selected=k
 const item=shelfData.find(a=>a.id===k)
 const tab=$('.volume[data-book="'+k+'"]')
 if(tab)$('#row').scrollLeft=tab.offsetLeft-$('#row').clientWidth/2+tab.offsetWidth/2
 const {stage,note}=entry(item)
 $$('.volume').forEach(e=>e.setAttribute('aria-pressed',e.dataset.book===k))
 $('#ticket').innerHTML=`<div class="ticketHead"><span>${stage}</span><em>藏书票　/　${String(shelfData.indexOf(item)+1).padStart(2,"0")}</em></div><h3>${item.n}</h3><p>${item.a}</p><p>${note}</p>${k==='stories'?readButtons()+'<a href="'+booklink(k)+'">查看创作记录 ↗</a>':`<a href="${booklink(k)}">查看${k==='wind'?'创作记录':'项目介绍'} ↗</a>`}`
 if(['lastdoor','rain'].includes(k))$('#ticket').insertAdjacentHTML('beforeend','<button class="fastRead" data-read="'+(k==='rain'?1:0)+'">试读《'+item.n+'》</button>')
 if(!reduced())$('#ticket').animate([{opacity:.35,transform:'rotate(-3deg) translateY(-12px)'},{opacity:1,transform:'none'}],{duration:300})
}
const stories=[
 {stage:'选段可读',text:'《最后一扇借门》',read:0,keys:'半张五块钱 小说开篇'},
 {stage:'选段可读',text:'《大雨前收摊》',read:1,keys:'修表铺 剧本试稿'},
 {stage:'仅收篇名',text:'《已领》',keys:'题名'}
]
const fiction=[
 {stage:'孵化中',text:'《人类曾拥有夜晚》',keys:'早期探索'},
 {stage:'已停',text:'《灾难维修局》《我在神明世界拆神迹》',keys:'已停止推进 停稿'}
]
const normalize=s=>s.normalize('NFKC').replace(/[\s《》]+/g,'').toLowerCase()
const matches=(stage,words)=> (!options.value || stage===options.value||options.value==='完稿待改'&&['全本待审','修订稿'].includes(stage)) && normalize([...words,stage,stage==='选段可读'?'可试读 样章':'',['全本待审','修订稿','完稿待改'].includes(stage)?'全稿待审改 完稿待改':''].join(' ')).includes(normalize(search.value))
function subgroups(a){
 const groups=a.id==='stories'?stories:a.id==='fiction'?fiction:null
 return groups?.filter(g=>matches(g.stage,[a.n,a.a,g.text,g.keys]))
}
function readButtons(){
 const rows=subgroups(shelfData.find(a=>a.id==='stories')).filter(g=>g.read!=null)
 return rows.length?'<div class="sreads">'+rows.map(g=>'<button data-read="'+g.read+'">试读'+g.text+'</button>').join('')+'</div>':''
}
function entry(a){
 const subset=subgroups(a)
 if(!subset)return {stage:a.stage,note:a.note||a.l,line:a.note||a.a}
 const stages=[...new Set(subset.map(g=>g.stage))]
 const note=stages.map(s=>s+'　'+subset.filter(g=>g.stage===s).map(g=>g.text).join('')).join('　')
 return {stage:stages.length>1?(a.id==='stories'?'开篇与短篇':'科幻存档'):stages[0],note,line:a.id==='stories'?subset.filter(g=>g.read==null).map(g=>g.text+'仅收录篇名。').join(''):note}
}
function filter(){
 const books=shelfData.filter(a=>a.id==='stories'&&(['试读','样章','半张五块钱','修表铺内'].includes(normalize(search.value))||options.value==='选段可读')?false:subgroups(a)?.length??matches(a.stage,[a.n,a.b,a.a,a.l,a.note||'',a.id==='lastdoor'?'半张五块钱':a.id==='rain'?'修表铺内':'']))
 $('#row').innerHTML=books.map(a=>`<button class="volume" aria-label="${a.n}" data-book="${a.id}" style="--cloth:${a.color};--drop:${[6,2,5,0,11,3,8,6][shelfData.indexOf(a)%8]}%"><em>${a.seal}</em><span>${a.id==='tarot'?'我的 AI 塔罗牌':a.n}</span><i>${String(shelfData.indexOf(a)+1).padStart(2,"0")}</i></button>`).join('')
 $$('.volume').forEach(btn=>btn.onclick=()=>selectBook(btn.dataset.book))
 $('#hits').textContent='显示 '+books.length+' / '+shelfData.length+' 条书架记录'
 $('.catalog').hidden=!books.length
 if(books.length)selectBook(books.some(a=>a.id===selected)?selected:books[0].id)
 else $('#ticket').replaceChildren()
 const group=books.length<=3?[books]:[books.slice(0,Math.ceil(books.length/2)),books.slice(Math.ceil(books.length/2))]
 $('#titles').classList.toggle('bound',!!books.length)
 $('#titles').classList.toggle('single',group.length===1)
 $('#titles').innerHTML=books.length?group.map((set,i)=>`<div class="folio">
  <div class="running"><span>大海火焰　·　小说书房</span><i>${i?'II':'I'}</i></div>
  ${set.map(a=>{
   const {stage,line}=entry(a)
   return `<article style="--tint:${a.color}"><a data-project="${a.id}" href="${booklink(a.id)}"><i>${String(shelfData.indexOf(a)+1).padStart(2,"0")}</i><b>${a.n}</b><span>${stage} ↗</span>${line?'<p>'+line+'</p>':''}</a>${a.id==='stories'?readButtons():['lastdoor','rain'].includes(a.id)?'<button class="fastRead" data-read="'+(a.id==='rain'?1:0)+'">试读《'+a.n+'》</button>':''}</article>`
  }).join('')}</div>`).join(''):'<p>没有找到对应的篇名或进度。试试其他关键词，或重置书架。</p>'
}
search.oninput=options.onchange=filter
$('#reset').onclick=()=>{search.value=options.value='';selected='wind';filter()}
filter()
$('#research').innerHTML=['studio','mckee','holmes','myth'].map(id=>{
 const a=list.find(x=>x.id===id)
 return `<a data-project="${id}" href="${booklink(id)}"><b>${a.n} ↗</b><p>${a.a}</p></a>`
}).join('')
// The window light follows the scroll. Once a leaf is open it remains still.
const rack=$('#row'),register=$('#titles'),propsDesk=$('.objects')
const clamp=t=>Math.min(1,Math.max(t,0))
let pending=0
function displayPosition(){
 pending=0
 if(reader.open)return
 const still=reduced(),h=innerHeight
 const t=still?0:clamp(-$('.desk').getBoundingClientRect().top/h)
 const light=still?.65:clamp((h-rack.getBoundingClientRect().top)/(h+rack.offsetHeight))
 const entered=still?1:clamp((h-register.getBoundingClientRect().top)/Math.min(350,h*.48))
 const deskY=propsDesk.getBoundingClientRect().top
 $('.shafts').style.translate=(t*12)+'% 0'
 $('.table').style.translate='0 '+(t*32)+'px'
 rack.style.setProperty('--light',(-64+light*185)+'%')
 register.style.setProperty('--bend',Math.round(39*(1-entered)**2)+'deg')
 if(deskY<h-60&&deskY>-propsDesk.offsetHeight&&!propsDesk.classList.contains('awake')){
  propsDesk.classList.add('awake')
  if(currentProp===0)windClock()
 }
}
function requestPosition(){
 if(!pending)pending=requestAnimationFrame(displayPosition)
}
addEventListener('scroll',requestPosition,{passive:true})
addEventListener('resize',requestPosition)
reader.addEventListener('close',requestPosition)
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',requestPosition)
new ResizeObserver(requestPosition).observe($('#shelf'))
requestPosition()
$('#row').onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
 const cards=$$('.volume'),p=cards.indexOf(e.target)
 if(p<0)return
 e.preventDefault()
 const next=e.key==='Home'?0:e.key==='End'?cards.length-1:(p+(e.key==='ArrowLeft'?-1:1)+cards.length)%cards.length
 cards[next].focus();cards[next].click()
}
document.body.id='screenshot-ready'

const props=[
 [2,'谁来取这只钟？','纸牌上只有“未领”两个字。再看门上的告示，就知道留给钟主的时间只到四点。'],
 [3,'搬家，为什么先搬一块砖？','红砖砸在门槛上，贺师傅没有解释，把带子又缝低一截。再试一次，砖没掉。'],
 [8,'谁在门口拦住了谁？','小满嘴上说要帮忙，脚却踩着包带。那六百八，师傅今天能不能给？']
]
$('#hourmarks').innerHTML=repeat(12,i=>`<text x="${88+48*Math.sin(i*Math.PI/6)}" y="${135-48*Math.cos(i*Math.PI/6)}">${i||12}</text>`)
function windClock(){
 if(reduced())return
 for(const [id,angle] of [['#fast',42],['#hourHand',3.5]]){
  const hand=$(id)
  hand.getAnimations().forEach(a=>a.cancel())
  hand.animate([{transform:'rotate(0deg)'},{transform:'rotate('+angle+'deg)'}],{duration:1450,delay:90,fill:'backwards',easing:'steps(7,end)'})
 }
}
let currentProp=0
function inspect(n){
 if(!props[n])return
 currentProp=n
 const [line,title,note]=props[n]
 $$('.objects button').forEach((e,i)=>e.setAttribute('aria-pressed',i===n))
 $('#readingMark').textContent=n===0?'创作设定　/　快了七分钟':'道具细读　/　'+(n===1?'红砖':'帆布提包')
 if(propsDesk.classList.contains('awake')&&n===0)windClock()
 $('#propName').textContent=title
 $('#propLine').textContent=passages[1][line]
 $('#propNote').textContent=note
 $('#locate').dataset.mark=line
 if(!reduced()){
  $('#propLine').animate([{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%'}],{duration:610,easing:'ease-out'})
  $('#propNote').animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:360})
 }
}
$$('.objects button').forEach((b,i)=>b.onclick=()=>inspect(i))
inspect(0)
window.sampleState={capture:()=>({prop:currentProp}),restore:data=>{if(Number.isInteger(data?.prop))inspect(data.prop)}}

;(()=>{
 const requested=new URLSearchParams(location.search).get('read')
 if(!['0','1'].includes(requested))return
 document.querySelector('[data-story="'+requested+'"]').click()
 document.querySelector('.pickRead').click()
})()
