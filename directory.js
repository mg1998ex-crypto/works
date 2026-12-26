(()=>{
const all=Object.keys(rooms),key=all.includes(params.get('topic'))?params.get('topic'):''
const room=rooms[key], sub={jp:'あ　い　う　え　お',novels:'书架　/　长短篇',venture:'研究与验证',film:'声音与画面'}
const hints={jp:'从五十音到听懂一句话',novels:'从一个设定到四十二章',venture:'一个想法，先弄清谁会用它',tech:'我怎样和 AI 分工',film:'一首歌怎样变成一条短片',games:'走进三座不同的小镇',design:'拆开一套穿搭',writing:'读一个字，也读一封信',mind:'把听过的课变成能做的练习',tools:'把日常需要的工具做出来'}
const art=i=>`<img src="covers/${i}.jpg" alt="">`
const alias={cards:'背单词 · 语言词卡',kanji:'汉字词卡',verbs:'动词词卡',train:'动词与形容词变形',bookplans:'灵感 · 产品与投资计划',detect:'从手机占卜开始 · 序列之主',games:'三款试玩录像与过场',eq:'老梁情商课 · 训练题库',fiction:'科幻故事构想',pitch:'影像与创作成本'}
const notes={wind:'42 章候选稿，约十万字。已做一轮表达修订，待审读。',fiction:'孵化中　《AI时代的鲁滨逊漂流记》《人类曾拥有夜晚》<br>已停稿　《灾难维修局》《我在神明世界拆神迹》',stories:'《大雨前收摊》《已领》《最后一扇借门》',police:P.police.l,bookplans:P.bookplans.l,robot:P.robot.l,meaning:P.meaning.l,campus:P.campus.l}
const shelf=(i,k)=>`<article class="work"><a data-project="${i}" href="${url(i)}">${art(i)}<div><small>${stageOf(i)}</small><h3>${alias[i]||P[i].n}</h3><p>${notes[i]||(k==='venture'?P[i].l:P[i].a)}</p></div></a>${(connected[i]||'').split(' ').filter(j=>j&&homeOf[j]!==k).map(j=>`<a class="also" href="${url(j)}">${P[j].n} ↗</a>`).join('')}</article>`
const section=(k,items,search)=>rooms[k][5].map(([label,ids],i)=>{
 let a=ids.split(' ').filter(j=>items.includes(j))
 return a.length?`<section class="batch" id="row${k}${i}"><h2>${search?`<a href="${roomUrl(k)}">${rooms[k][0]} ↗</a>　/　`:''}${label}</h2><div>${a.map(j=>shelf(j,k)).join('')}</div></section>`:''
}).join('')
const hero=k=>`<a href="${roomUrl(k)}" class="portal" style="--accent:${rooms[k][4]}">${art(rooms[k][2])}<div><b>${rooms[k][0]}</b><span>${rooms[k][1]}</span></div><i>↗</i></a>`
document.body.classList.add('directory',key||'overview')
document.querySelector('.breadcrumb').remove()
if(room)document.title=room[0]+' · 大海火焰'
out((room?`<div class="atlasBanner" style="--accent:${room[4]}">${art(room[2])}<a href="archive/index.html">←　全部主题</a><h1>${room[0]}</h1><p>${hints[key]}</p></div><div class="anchors">${room[5].map(([l],i)=>`<button data-row="row${key}${i}">${l}</button>`).join('')}${key==='novels'?'<a href="books/index.html">非虚构书架 ↗</a>':key==='jp'?'<a href="apps/index.html">应用演示 ↗</a>':''}</div>`:'<div class="dirTitle"><h1>作品目录</h1><small>10 个主题　/　100 条记录</small></div>')+
`<div class="finder"><input id="q" type="search" aria-label="搜索项目" placeholder="${room?'在本主题内搜索':'搜索作品、工具或成果'}">${select('state',unique(list.flatMap(x=>[stageOf(x.id),x.t])),'全部进度')}<button id="layout"></button><button id="reset">重置</button></div>
<div id="count" aria-live="polite"></div><div id="results"></div><div class="allrooms">${familyLinks()}</div>`)
let dense=params.get('view')==='list',cat=Object.hasOwn(match,params.get('c'))?params.get('c'):'',skill=params.get('mode')==='skill'
let q=$('#q'),s=$('#state')
q.value=params.get('q')||'';s.value=params.get('state')||''
function draw(){
 let query=q.value.trim().toLowerCase().replace(/日语\s*(app|应用|软件)/g,'日语').replace('创业想法','创业构想'),active=query||cat||s.value||skill||dense
 let items=list.filter(o=>(!key||homeOf[o.id]===key)&&(!cat||o.c===cat)&&(!s.value||[o.t,stageOf(o.id)].includes(s.value))&&[rooms[homeOf[o.id]][0],o.n,homeOf[o.id]==='novels'&&['detect','magic','fiction'].includes(o.id)?'小说构想':'',o.id==='film'?vids.map(v=>v.title).join(' '):o.id==='music'?songs.map(v=>v.title).join(' '):'',term[o.id],alias[o.id],o.c,match[o.c],o.a,o.b,o.l,o.t,stageOf(o.id)].join(' ').normalize('NFKC').toLowerCase().replace(/\s/g,'').includes(query.normalize('NFKC').replace(/\s/g,''))).map(x=>x.id)
 $('#layout').innerText=dense?'图册':'列表'
 $('#results').className=dense?'dense':''
 $('#count').innerText=active?((cat?match[cat]+' · ':'')+items.length+' 条记录'):''
 html('#results',!items.length?'<p>没有找到匹配的记录。<a href="archive/index.html">回到全部主题 ↗</a></p>':room?section(key,items,false):active?all.map(k=>section(k,items,true)).join(''):`<div class="portals">${all.map(hero).join('')}</div>`)
 let u=new URL(location.href);u.search=''
 for(let [k,v] of Object.entries({topic:key,q:q.value,state:s.value,c:cat,view:dense?'list':'',mode:skill?'skill':''}))if(v)u.searchParams.set(k,v)
 if(location.protocol!=='file:')history.replaceState(null,'',u)
}
$('#layout').onclick=()=>{dense=!dense;draw()}
$('#reset').onclick=()=>{q.value=s.value=cat='';skill=false;dense=false;draw()}
q.oninput=s.onchange=draw
$$('[data-row]').forEach(b=>b.onclick=()=>{$('#reset').click();document.getElementById(b.dataset.row).scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'})})
draw()
})()
