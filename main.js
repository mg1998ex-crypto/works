const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),html=(s,v)=>$(s).innerHTML=v
const names=['音乐创作','视频制作及自媒体运营','个人 AI 系统开发','软件及 App 开发','书籍编写及文学创作','游戏及动画开发','心理咨询及个人天赋研究','其他研究']
html('.idx',['music','film','system','apps','books','games','talent','research'].map((id,i)=>`<a href="#${id}"><small>0${i+1}</small>${names[i]}<span>↘</span></a>`).join(''))
const vs=`04:10 BV1fTUxzVEXd 【原神】《灵魂》至冬女皇录音棚演唱版｜若有来生，不必为王
04:18 BV17gUWzeEJH 【原神】《灵魂》安娜斯塔夏个人MV｜若有来生，不必为王
03:25 BV1bkCyzeEnP 布衣浩荡｜拉萨独行 · 原创动画MV
04:23 BV1sSCyzfEXN 《特别的人》｜你也在寻找我吗？【你的名字。混剪MV】
04:40 BV1zgkezQE2X 《云开见阳》｜《天气之子》动画混剪 MV
04:07 BV1rAkazUEXb 【原神群像】众生执｜九种人格，九种放不下
03:25 BV1pv15zyErd 《布衣浩荡》MV｜站在今天，平视古今帝王
04:03 BV1Nh15zEEyX 如果能回到十七岁，你会去见谁？｜大海火焰《初めて》动画MV
02:51 BV19UySzZEwn 【原创歌曲MV】《孤独》｜如果连神话也会沉默
05:02 BV1n6yhzpEoL 《再见北京》｜结束一段路，然后再开始【原创歌曲·电影感MV】
04:19 BV1Gxsn6VEJN 《天赋异禀》｜他们只关心你飞得多高，却不允许你哭泣
04:34 BV1ecsH6EEks 歌曲
04:34 BV1k1sn68Ey5 消愁酒馆`
html('#videos',vs.split('\n').map(v=>`<a href="https://www.bilibili.com/video/${v.slice(6,18)}/"><small>${v.slice(0,5)}</small>${v.slice(19)}<span>↗</span></a>`).join(''))
$$('video').forEach(v=>v.onplay=()=>$$('video').forEach(w=>w!==v&&w.pause()))
const roles=[
['个人 AI 总管','找回中断前的工作','从最近一次确认的版本开始，列出已经完成的事，把尚待决定的选项留给我，按优先级安排下一步。'],
['产品','把猜测变成一次测试','把用户描述拆成场景、困难和当前做法。以学习软件为例，分别检查听不清读音和找不到播放入口两种原因。'],
['营销','为创意选择受众','对照使用场景、过往反馈和渠道特征，为同一个产品写出不同角度的选题，设计小范围测试。'],
['销售','追踪一次沟通','从对方的原话里提取明确需求，标出尚未回答的问题，起草下一次沟通的内容，由我决定是否使用。'],
['内容运营','把长材料编排成图文','为长访谈建立主题索引，选出适合改写的片段，保留出处，再组织标题、正文和配图。'],
['小说创作','让人物记得上章的事','恢复角色所知、未解的伏笔与时间线，拟定场景，再将新章节与既有设定逐项核对。'],
['研究情报','为判断保留依据','围绕具体问题寻找原始资料，对照不同来源，区分已有证据、个人推断和需要实测的部分。']]
function tabs(s,labels,activate){html(s,labels.map(a=>'<button>'+a+'</button>').join(''));const btn=$$(s+' button');btn.forEach((b,i)=>b.onclick=()=>{btn.forEach(c=>c.setAttribute('aria-pressed',c===b));activate(i)});btn[0].click()}
tabs('#roles',roles.map(x=>x[0]),i=>html('#role','<h3>'+roles[i][1]+'</h3><p>'+roles[i][2]+'</p>'))
const dialog=$('dialog'),sheet=$('#sheet'),pic=$('#sheet img');let turn
function openPages(pages,start=0){
 let j=start;turn=(delta)=>{j=(j+delta+pages.length)%pages.length;let a=pages[j];pic.src=a.src;pic.alt=a.label;sheet.className='';sheet.scrollTo(0,0);$('.bar span').textContent=a.label
 html('#controls',`<button onclick="turn(-1)" ${pages.length===1?'disabled':''}>← 上一页</button><button onclick="zoom()">${j+1} / ${pages.length}　放大</button><button onclick="turn(1)" ${pages.length===1?'disabled':''}>下一页 →</button>`)}
 turn(0);dialog.showModal()
}
function zoom(){let on=sheet.classList.toggle('zoom');let b=$('#controls button:nth-child(2)');b.textContent=b.textContent.slice(0,-2)+(on?'缩小':'放大')}
pic.onclick=zoom;$('#close').onclick=()=>dialog.close()
dialog.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)}
function reader(i){openPages(books[i].pages)}
html('#shelf',books.map((b,i)=>`<article><button class="cover" onclick="reader(${i})"><img loading="lazy" width="${[981,1450,989,1491][i]}" height="${[1517,2051,1404,672][i]}" src="${b.cover}" alt="${b.coverLabel}"></button><div><small>${b.role}　 /　 ${b.status}</small><h3>${b.title}</h3><p>${b.summary}</p><button class="text" onclick="reader(${i})">${['读「人」「采」','读三个词条','读章末文章','读札记节选'][i]}　·　${b.pages.length} 页 ↗</button></div></article>`).join(''))
const games=[['light','侠女游戏','3D 动作探索 · 0.2.3 试玩版','让晴岚沿着潮灯镇的街道走到灯旁，点亮灯火，再眺望小镇。用这段短流程检查角色动作、交互距离和镜头。'],['fold','折境','第一人称探索 · 教程迭代中','在鹤川镇扫描回声，辨认信标与路线。用三个信标串起新手流程，反复调整玩家在街口看到的第一处提示。'],['town','回味城：一起生活吧','生活经营 · 试玩原型','把第一碗食物送给街边的橘猫，再去小店补货营业。把经营动作与关系变化放在同一条日常路线里，测试相遇如何影响下一次选择。']]
const frames=games.map(a=>({src:'media/'+a[0]+'.webp',label:a[1]+' · 试玩画面'}))
html('#scenes',games.map((g,i)=>`<article><button onclick="openPages(frames,${i})"><img loading="lazy" src="${frames[i].src}" alt="${frames[i].label}"></button><small>${g[2]}</small><h3>${g[1]}</h3><p>${g[3]}</p></article>`).join(''))
html('#studies',[
['多元思维模型与知识库','从学科清单和知识导图入手，按能解决的问题整理模型。为同一个案例保留几种解释，记录各自的假设、证据与反例，形成可检索的模型资料库和智能体设计方案。'],
['企业文化与组织行为','把组织倡导的品质和实际制度、故事、日常行为放在一起观察。用六个维度、36 类文化载体建立分类框架，归纳 14 组品质，比较口号与具体行为的距离。'],
['商业模式与产品评估','从需求、使用者和付费者出发，梳理收入与成本，制作案例卡、新项目评估表和收益估算模型。另设失败案例库，用反例检查判断是否过于乐观。'],
['认知世界 · 新闻分析系统','设计十二个观察维度，整理 149 项指标与 180 家媒体条目，按国家和领域制作来源清单与可缩放导图。目前完成的是研究架构和资料索引。'],
['个人能力评估与学习方法','把一次学习任务拆成理解、回忆、运用和反馈，记录具体表现，再设计对应练习。题库与训练方案仍在研究，日语词卡已经用到分项复习和自评。']
].map((a,i)=>`<details ${i?'':'open'}><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join(''))
const quiz=[null,['どこ','哪里','谁','什么时候'],['朝ご飯 → 朝食','早餐','晚餐','午餐'],['今日も晴れです。　「今日」','きょう','あした','きのう'],['書きます 的辞书形','書く','書いて','書いた'],['静かです 的过去式','静かでした','静かかったです','静かくて']]
let pick=-1
function demo(i){
 let a=apps[i], pages=a.images.map((x,j)=>({src:'media/'+x,label:a.name+' · '+a.captions[j]}))
 html('#phone','<button id="screen" aria-label="查看大图"><img alt=""></button><div class="tabs" id="shots"></div>')
 tabs('#shots',a.captions,j=>{let p=$('#screen img');p.src=pages[j].src;p.alt=pages[j].label;$('#screen').onclick=()=>openPages(pages,j)})
 html('#desc',`<small>ANDROID　 /　 ${a.version}　 ·　 ${a.status}</small><h3>${a.name}</h3><p>${a.description}</p><div id="toy"><small>试一试　 /　 ${['三词构思','词义回忆','听读练习','辨读汉字','动词还原','形容词变形'][i]}</small><div id="task"></div></div>`)
 if(!i){
 const words=['邮筒','雨夜','猫','末班车','一把旧钥匙','旅馆','彩虹','瓷碗','一封信','月亮','小学生','窗台','旅行箱','红围巾','向日葵']
 function roll(){let w=words.slice(),out=[];for(let j=0;j<3;j++)out.push(w.splice(Math.floor(Math.random()*w.length),1)[0]);$('#words').textContent=out.join('　·　')}
 html('#task','<strong id="words"></strong><button id="roll">再抽三个词 ↻</button><textarea placeholder="用这三个词写一句故事，离开示例后不保存。" aria-label="我的故事"></textarea>');$('#roll').onclick=roll;roll()
 }else{
 let [q,...opts]=quiz[i],key=opts[0];opts.splice((i+1)%3,0,opts.shift())
 html('#task','<strong lang="ja">'+q+'</strong>'+(i===2?'<button id="hear">▷ 听日语</button>':'')+opts.map(x=>'<button class="choice">'+x+'</button>').join('')+'<p id="feedback" aria-live="polite"></p>')
 $$('.choice').forEach(b=>b.onclick=()=>$('#feedback').textContent=b.textContent===key?'答对了。'+q+'　→　'+key:'再想一想，换个选项试试。')
 if(i===2)$('#hear').onclick=()=>{let err=()=>$('#feedback').textContent='设备未提供日语语音。读作「あさごはん、ちょうしょく」。';if(!window.speechSynthesis)return err();let u=new SpeechSynthesisUtterance('あさごはん。ちょうしょく。');u.lang='ja-JP';u.onerror=err;speechSynthesis.cancel();speechSynthesis.speak(u)}
 }}
tabs('#choose',apps.map((x,i)=>i===5?'变形练习':x.name),demo)
$$('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
const params=new URLSearchParams(location.search),still=matchMedia('(prefers-reduced-motion: reduce)').matches||params.has('reducedMotion')
const menu=$('#menu')
html('#menu nav',$('.idx').innerHTML)
$('#menuButton').onclick=()=>menu.showModal()
$('#exit').onclick=()=>menu.close()
menu.onclick=e=>{if(e.target.closest('a'))menu.close()}
let px=0,py=0,raf=0
function paint(){raf=0;$('header').classList.toggle('show',scrollY>90)
$('header').inert=scrollY<=90;if(still)return
$$('.stage').forEach(s=>{const r=s.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return
const depth=Math.max(0,Math.min(1,-r.top/r.height)),caption=s.querySelector('.wrap')
caption.style.transform='translateY('+depth*70+'px)'
caption.style.opacity=Math.min(1,Math.max(0,(.78-depth)*3.5))
Array.from(s.querySelectorAll('.plane')).forEach((p,i)=>p.style.transform='translate3d('+((i*12+5)*px)+'px,'+((i*10+6)*py-Math.min(1,Math.max(-1,r.top/r.height))*[30,6,-30][i])+'px,0)')})}
function frame(){if(!raf)raf=requestAnimationFrame(paint)}
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;frame()}})
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);paint()
if(location.hash==='#archive')$('#archive').open=true
addEventListener('load',async()=>{if(params.has('p')){document.documentElement.style.scrollBehavior='auto';scrollTo(0,+params.get('p')*(document.documentElement.scrollHeight-innerHeight));await Promise.allSettled($$('img').map(img=>{img.loading='eager';return img.decode()}))}paint();document.body.id='screenshot-ready'})

addEventListener('load',()=>{
 if(params.has('p'))return
 const target=document.getElementById(location.hash.substring(1))
 if(target)target.scrollIntoView({behavior:'instant'})
 if(!still)document.documentElement.style.scrollBehavior='smooth'
})
