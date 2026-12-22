const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),html=(s,v)=>$(s).innerHTML=v
function tabs(s,labels,activate){html(s,labels.map(a=>'<button>'+a+'</button>').join(''));const btn=$$(s+' button');btn.forEach((b,i)=>b.onclick=()=>{btn.forEach(c=>c.setAttribute('aria-pressed',c===b));activate(i)});btn[0].click()}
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
const id=document.body.dataset.id,P=Object.fromEntries(list.map(x=>[x.id,x])),current=P[id],byId=x=>P[x],url=k=>({ai:'personal-ai',linggan:'linggan',shelf:'books',film:'cinema',games:'games',music:'music',eq:'eq',fashion:'fashion',archive:'archive',apps:'apps',about:'about'}[k]||'project/'+k)+'/index.html',params=new URLSearchParams(location.search)
const bvid=b=>'https://www.bilibili.com/video/'+b+'/',external=(u,t)=>`<a class="more" href="${u}" target="_blank" rel="noopener">${t} ↗</a>`,goTo=(k,t)=>`<a class="more" href="${url(k)}">${t||(k==='apps'?'应用工作室':P[k].n)} ↗</a>`
const player=(k,label)=>`<video controls playsinline preload="none" poster="media/${k}.webp" src="media/${k}.mp4" aria-label="${label}"></video>`
const match={'技术':'AI 工作流','知识':'知识整理','书写':'写作与编辑','设计':'视觉设计','影像':'音乐与影像','游戏':'交互开发','创业':'商业策划','应用':'应用开发','研究':'调研分析'}
const heads=(e,t,p)=>`<div class="heads"><div><small>${e}</small><h1>${t}</h1></div><p>${p}</p></div>`
const chip=(k,t)=>`<a href="${url(k)}" class="chip">${t||(k==='apps'?'应用工作室':P[k].n)} ↗</a>`
function intro(k){let a=P[k];return heads(a.c+'　 /　 '+a.t,a.n,a.a)}
function rows(a){return a.map(q=>`<a class="entry" href="${url(q.id)}"><em>${q.c}</em><div><h3>${q.n}</h3><p>${q.l}</p></div><small>${q.t}</small><span>↗</span></a>`).join('')}
function extras(a){return '<div class="tags">'+a.map(x=>chip(x)).join('')+'</div>'}
function grid(keys){const img={ferry:'ferry',ai:'studio',h3:'h3',linggan:'linggan-scene',games:'light',film:'lhasa',music:'hajimete',shelf:'linggan-chapter',town:'town',light:'light',fold:'fold',eq:'personal-ai-chapter',models:'personal-ai-scene',glyphfilm:'h3'}
 return '<div class="grid">'+keys.map((k,i)=>{let a=P[k];return `<a class="tile" href="${url(k)}"><div class="th"><img src="media/${img[k]||'sea'}.webp" alt="">${k==='linggan'?'<img class="float" src="media/linggan-mid.webp" alt="">':k==='shelf'?'<img class="float" src="media/yuanyuan-cover.webp" alt="">':k==='ai'?'<img class="float" src="media/workspace.webp" alt="">':''}</div><small>${a.c}　 /　 ${a.t}</small><h3>${a.n} ↗</h3><p>${a.a}</p></a>`}).join('')+'</div>'}
const out=s=>html('#content',s),header=(t)=>'<h2>'+t+'</h2>',select=(s,arr,caption)=>`<select id="${s}" aria-label="${caption}"><option value="">${caption}</option>${arr.map(x=>'<option>'+x+'</option>').join('')}</select>`
const unique=x=>[...new Set(x)]
function archive(){
 out(heads('PORTFOLIO　/　2026','项目档案','从一个问题到一件作品。这里也保留了尚在试验的方向、暂停的选题和我走过的弯路。')+
 `<div class="features"><a href="personal-ai/index.html"><img src="media/studio.webp" alt=""><strong>个人 AI 系统</strong></a><a href="linggan/index.html"><img src="media/linggan-scene.webp" alt=""><img class="obj" src="media/linggan-mid.webp" alt=""><strong>灵感</strong></a><a href="games/index.html"><img src="media/light.webp" alt=""><strong>游戏试玩</strong></a><a href="fashion/index.html"><img src="looks/001A.webp" alt=""><img class="obj" src="looks/001B.webp" alt=""><strong>穿搭图鉴</strong></a></div>
 <div class="filters"><input type="search" aria-label="搜索项目" placeholder="搜索名称、能力或成果" id="q">${select('state',unique(list.map(x=>x.t)),'全部状态')}<button id="mode"></button></div>
 <div id="cats" class="tags"></div><div class="subline"><small id="count" aria-live="polite"></small><button id="reset">清空筛选</button></div><div id="results"></div>`)
 let q=$('#q'),state=$('#state'),c=params.get('c')||'',mode=params.get('mode')||'area';q.value=params.get('q')||'';state.value=params.get('state')||''
 function draw(){
 let a=list.filter(x=>(!c||x.c===c)&&(!state.value||state.value===x.t)&&([x.n,x.a,x.l,x.b,x.t,x.c,match[x.c]].join(' ')).toLowerCase().includes(q.value.trim().toLowerCase()))
 let u=new URL(location.href);u.search='';Object.entries({c,mode,q:q.value,state:state.value}).forEach(([k,v])=>{if(v)u.searchParams.set(k,v)});if(location.protocol!=='file:')history.replaceState(null,'',u.href)
 $('#count').textContent=a.length+' / '+list.length+'　项记录（含专题与构想）'
 $('#mode').textContent=mode==='area'?'按能力看 ⇄':'按领域看 ⇄'
 html('#cats',['',...Object.keys(match)].map(k=>`<button aria-pressed="${k===c}" data-cat="${k}">${k?(mode==='area'?k:match[k]):'全部'}</button>`).join(''))
 $$('#cats button').forEach(b=>b.onclick=()=>{c=b.dataset.cat;draw()})
 html('#results',a.length?(mode==='area'?rows(a):Object.entries(match).map(([k,v])=>a.some(x=>x.c===k)?header(v)+rows(a.filter(x=>x.c===k)):'').join('')):'<p>没有匹配的项目。换一个关键词，或清空筛选。</p>')
 }
 $('#mode').onclick=()=>{mode=mode==='area'?'skill':'area';draw()};$('#reset').onclick=()=>{c=q.value=state.value='';draw()};q.oninput=state.onchange=draw;draw()
}
function cinema(){
 out(heads('FILMS　 /　 13','影像片库','我把歌词拆成镜头，选择视角、安排人物动作，再用节拍决定什么时候切到下一幅画面。')+`<div class="duo">${['lhasa','hajimete'].map((k,i)=>`<article>${player(k,i?'初めて':'布衣浩荡')}<h3>${i?'初めて':'布衣浩荡 · 拉萨独行'}</h3><p>${i?'从婚宴推门，回到十七岁的教室。按原剪辑清单和原曲复原的无字幕片段。':'从八廓街走向山路，在河湾上方回望拉萨。项目修订片段。'}</p>${external(bvid(vids[i?7:2].bv),'看完整 MV')}</article>`).join('')}</div>
 <div class="subline"><h2>全部投稿</h2>${external('https://space.bilibili.com/44464210','大海火焰 · B 站主页')}</div>
 <div class="tags" id="filmfilters"></div><div class="grid" id="video-list"></div>`)
 tabs('#filmfilters',['全部 13 条',...unique(vids.map(v=>v.category))],i=>{let all=i?vids.filter(v=>v.category===unique(vids.map(v=>v.category))[i-1]):vids;html('#video-list',all.map(v=>`<a class="tile" target="_blank" rel="noopener" title="${v.title}" href="${bvid(v.bv)}"><div class="th"><img loading="lazy" alt="${v.short}" src="media/${v.cover}"><b>▶　${v.duration}</b></div><small>${v.category}　 /　 ${v.coverType}</small><h3>${v.title} ↗</h3><p>${v.desc}</p></a>`).join(''))})
}
function songshelf(){
 out(heads('MUSIC　/　25','音乐与词曲实验','我用 Suno 和未音累计生成过 117 首歌。这里选入能对照工程或投稿的 25 条创作、选曲及练习记录，包含 3 段本地试听。')+songs.map((a,j)=>`<article class="track"><em>${('0'+(j+1)).slice(-2)}</em><div><small>${a.status}</small><h3>${a.title}</h3><p>${a.desc}</p>${a.bvs.map(b=>external(bvid(b),vids.find(v=>v.bv===b)?.short||'去 B 站观看')).join('　')}</div>${a.audio?`<audio controls preload="none" src="media/${a.audio}"></audio>`:''}</article>`).join(''))
}
function book(a,i){return `<article class="volume"><button onclick="reader(${i})" class="cover"><img loading="lazy" src="${a.cover}" alt="${a.coverLabel}"></button><div><small>${a.role}　 /　 ${a.status}</small><h2>${a.title}</h2><p>${a.summary}</p><button class="chip" onclick="reader(${i})">阅读 ${a.pages.length} 页选稿　↗</button></div></article>`}
function fashion(){
 out(heads('LOOKBOOK　/　76 × 3','男士穿搭图鉴','同一组配色，三种穿法。从原始配色转译为男装，逐套写下场合和单品。图像为 AI 搭配实验，待重做的初稿也单独标记。')+`<div class="filters"><input id="fq" type="search" placeholder="搜驼色、外套、通勤…" aria-label="搜索穿搭">${select('fc',unique(looks.map(a=>a[2])),'全部分组')}${select('fs',['春','夏','秋','冬'],'全部季节')}<button id="fr">重置</button></div><div class="subline"><span id="fcount"></span><span>点任一造型，同组对照</span></div><div id="pair" hidden></div><div id="looks"></div>`)
 let f=()=>{let a=looks.filter(x=>(!$('#fc').value||x[2]===$('#fc').value)&&x[4].includes($('#fs').value)&&x.join('').includes($('#fq').value.trim()))
 $('#fcount').textContent=a.length+' / 228 套'
 $('#pair').hidden=true;html('#looks',a.map(r=>`<button data-look="${r[0]}"><img loading="lazy" src="looks/${r[0]}.webp" alt="${r[1]}"><small>${r[0]} · ${r[6]==='否'?r[2]:'待重做'}</small><strong>${r[1]}</strong></button>`).join('')||'没有匹配的方案')
 $$('#looks button').forEach(b=>b.onclick=()=>show(b.dataset.look))}
 function show(code){let a=looks.filter(x=>x[0].slice(0,3)===code.slice(0,3));$('#pair').hidden=false;html('#pair','<div class="subline"><h2>第 '+code.slice(0,3)+' 组</h2><button id="fcancel">收起 ×</button></div><div class="grid">'+a.map(r=>`<div><img src="looks/${r[0]}.webp" alt=""><small>${r[0]}　/　${r[2]}</small><h3>${r[1]}</h3><p>${r[3]}</p><p>${r[4]} · ${r[5]}</p></div>`).join('')+'</div>');$('#fcancel').onclick=()=>{$('#pair').hidden=true;let el=$('[data-look="'+code+'"]');if(el)el.focus()};$('#pair').scrollIntoView({block:'start'})}
 $('#fr').onclick=()=>{$('#pair').hidden=true;$('#fq').value=$('#fc').value=$('#fs').value='';f()};$('#fq').oninput=$('#fc').onchange=$('#fs').onchange=f;f()
}
const lessons=[
['自我意识','你发去的方案，朋友只回了一句“再看看”。你意识到自己有点生气。先做什么？','先写下自己原本期待听到的回应','马上追问他到底哪里不满意','“再看看”是原话，“他瞧不上我”是推测。把期望说清，才知道委屈从哪来。'],
['自我激励','你刚中断了三天的日语听写。今晚只剩十分钟。','今晚做三道听写，记下明天的起点','等到周末一次补足四天','缩小下一步，能让你今天就重新开始。下次也更容易找到入口。'],
['控制情绪','合作者在群里说你的文件有问题，语气很重。','先确认是哪一版文件，再约时间谈语气','把他上一次的失误也列出来','分开处理文件与语气，给情绪留一点时间，同时让问题有解。'],
['了解他人情绪','同事改完三次方案，忽然不再接话。','问问他想歇一下还是一起对一遍要求','告诉他不用这么敏感','沉默有很多种原因。先给选择，让对方表达自己的需要。'],
['沟通和谐关系','朋友希望你今晚替他完成整份提案，你只能帮半小时。','说明能给半小时，问他哪一页最需要意见','先答应整份，做不完再说','具体的边界能让对方重新安排剩余工作。']]
function eq(){out(intro('eq')+`<div class="stats"><b>155<small>分课整理</small></b><b>5<small>能力维度</small></b><b>3,875<small>训练题号</small></b></div><p>我从老梁情商课的学习笔记出发，把“听懂一个道理”拆成辨认情境、选择行动、预测后果与开放复盘。每份题库 25 题。课程归原作者，以下是为访客另写的五个练习。</p><section class="exercise"><div class="tags" id="lt"></div><div id="ex"></div></section>`)
 tabs('#lt',lessons.map(x=>x[0]),i=>{let [t,q,a,b,why]=lessons[i];html('#ex','<h3>'+q+'</h3>'+((i%2)?[a,b]:[b,a]).map(x=>'<button>'+x+'</button>').join('')+'<p role="status"></p>');$$('#ex button').forEach(el=>el.onclick=()=>{$$('#ex button').forEach(c=>c.setAttribute('aria-pressed',c===el));$('#ex p').textContent=(el.textContent===a?'这个回应更合适。':'可以换个角度。')+why})})
}

const booksIds=['yuanyuan','oracle','daughter','aiessay'],gam=['light','fold','town']
const sample={
 campus:['一条街的课程表','上午 · 法律书店｜读一则案例，在书架旁展开小组讨论。','下午 · 经济学书店｜换个角度分析同一问题的激励与代价。','学期末 · 共同汇报｜把个人阅读带回讨论小组，交换不同专业的解释。'],
 mirror:['一次风格探索','输入｜先确定场合、可接受的改变和个人偏好。','试验｜一次只改变一个因素，例如外套轮廓。','回顾｜比较真实体验与预期，再决定是否寻求专业服务。'],
 robot:['拟验证的三件事','记忆｜机器人下次能否想起约定？','性格｜相同要求下，表达方式能否保持一致？','边界｜使用者能否更正记录、撤回偏好？'],
 table:['情境卡 · 示例','事件｜队友在截止时间前提出要重写方案。','挑战｜用一句话同时说清你听到的需求和能承担的范围。','交换｜换到对方的位置，复述刚才你听见的承诺。'],
 bugs:['第七天 · 观察日记示例','事实｜它在什么地方停留最久？写下动作和时间。','问题｜换个时段还能观察到相同行为吗？','回看｜孩子讲述，家长试着只记录，暂不纠正。'],
 travel:['参考行程示例','偏好｜想看海，喜欢步行，不想把行程排满。','上午｜从海岸步道开始，沿途保留两次停靠。','下午｜把博物馆和海边咖啡馆设为二选一，按体力决定。'],
 world:['资料核对路径','按国家和领域找入口，区分机构数据和媒体报道。','对齐指标的定义、时间范围与统计单位。','保留相互矛盾的报道，列出尚需回查的原始材料。'],
 talent:['访谈片段 · 示例','回忆一次自己愿意重复去做的事。你当时具体做了什么？','当时有什么环境或关系在支持你？','换一个情境做一次小任务。哪些能力还在发挥作用？'],
 models:['三条不同的技术路径','已有成片｜MLX INT8 主模型和 4-bit 编码器用于本地视频生成。','本机留有文件｜pi-H3 四步适配器与推理配置，尚缺对应成片的完整记录。','仍在研究｜HyperFlow H3 Flash 轻量模型与蒸馏方法。尚无自行训练完成的记录。'],
 eq:[],
 culture:['观察一项组织品质','访谈｜请讲一次团队为了这项原则而改变决定的经历。','找证据｜对照制度、时间分配和最后的奖励方式。','找反例｜遇到进度压力时，同样的原则还成立吗？'],
 review:['一天的复盘问题','今天原本要交付什么，最后实际拿到了什么？','哪些动作亲自跑通过，哪些只做了结构检查？','明天重新开始时，第一件能做的事是什么？'],
 notes:['从一页便签到一个项目','拆出便签里可以直接行动的内容与待查问题。','找回同主题已有资料，合并重复项。','把产品构想与已有成品分开，记录下一个验证动作。']}
function sampleBox(k){return sample[k]?.length?'<section class="exercise"><h3>'+sample[k][0]+'</h3>'+sample[k].slice(1).map(s=>'<p>'+s+'</p>').join('')+'</section>':''}
function tech(){return `<div class="duo"><div>${player('h3','H3 本地验收原片')}<p>2026.09.11　/　字形生成测试 · 含原生双声道</p></div><div><h2>一次本地出片</h2><p>Apple M5 Pro，24GB 统一内存。MLX INT8 主模型，4-bit 文本编码器与 Turbo 适配器。网页、REST 与 MCP 分别做过生成测试。</p><p>这次横屏测试生成 124 帧，768 × 448，24 fps，约 5.17 秒，耗时约 8.8 分钟。H.264 与 AAC 双声道完整解码。生成的字形只用于动作测试。</p>${chip('models','轻量化探索')}</div></div>`}
const license='<p class="credits">界面与网页例题分别展示。汉字资料含 OpenJLPT、EDRDG、Tomoshi（CC BY-SA 4.0）、KanjiVG（CC BY-SA 3.0）、Tatoeba（CC BY 2.0 FR）。应用语音 VOICEVOX Nemo 女声1。安装包保留个人使用。</p>'
function detail(){
 let bi=booksIds.indexOf(id),ap=apps.findIndex(x=>x.id===id)
 let first=intro(id)
 if(ap>0){out(first+'<div class="app"><div id="phone"></div><div id="desc"></div></div>'+license);demo(ap);return}
 if(bi>=0){out(first+book(books[bi],bi));return}
 if(id==='h3'){out(first+tech());return}
 if(gam.includes(id)){out(first+`<div class="duo single"><div>${player(id,current.n)}</div><div><small>${current.l}</small><h2>试玩实录</h2><p>${current.b}</p>${goTo('games','回到试玩室')}</div></div>`+(id==='town'?header('第一碗 · 游戏内过场')+player('town-story','第一碗'):''));return}
 out(first+`<div class="folio"><div><small>${match[current.c]}　 /　 ${current.t}</small><h2>${current.l}</h2><p>${current.b}</p></div><div class="glyph" data-domain="${current.c}" aria-hidden="true">${current.c.slice(0,1)}<i>${String(1+list.indexOf(current)).padStart(2,'0')}</i></div></div>`+sampleBox(id))
 if(id==='n5')$('#content').insertAdjacentHTML('beforeend','<div class="exercise"><h3>自编练习　毎朝、七時（　）起きます。</h3><div class="tags" id="nq"></div><p id="nr"></p></div>'),tabs('#nq',['选助词','を','に','で'],i=>$('#nr').textContent=!i?'':i===2?'正确。用「に」表示具体时间。':'再看看表示具体时间的助词。')
 if(id==='glyphfilm')$('#content').insertAdjacentHTML('beforeend',header('本地字形实验 · 验收样片')+player('h3','字形实验'))
}
const related={film:['music','short','weiping','ferry','cat','animate'],music:['film','songlab','ferry'],games:['mechanic','sword','cat'],eq:['transcript','talent','feel'],fashion:['dictionary','style','fabric','mirror'],linggan:['bookplans'],apps:['kana','jl','star'],h3:['ai','models','workflows'],models:['h3','ai'],dictionary:['fashion','style'],style:['fashion','dictionary'],short:['film','music'],shelf:['glyphfilm','talent'],n5:['cards','listen','kanji'],brain:['ai','review','clock'],travel:['bugs','apps'],sword:['light','games'],bookplans:['linggan','campus']}
switch(id){
case 'archive':archive();break
case 'film':cinema();break
case 'music':songshelf();break
case 'fashion':fashion();break
case 'eq':eq();break
case 'games':out(intro(id)+gam.map((k,i)=>`<article class="duo single"><div>${player(k,P[k].n)}</div><div><small>${P[k].l}　 /　 ${['00:41','00:38','00:21'][i]}</small><h2>${P[k].n}</h2><p>${P[k].b}</p>${goTo(k,'项目页')}</div></article>`).join('')+'<article class="duo single"><div>'+player('town-story','第一碗')+'</div><div><small>回味城　/　00:33</small><h2>第一碗</h2><p>老街上的第一次相遇。此段展示游戏过场，经营操作见上方试玩录像。</p></div></article>');break
case 'shelf':out(intro(id)+books.map(book).join('')+header('小说与更多写作')+rows(list.filter(x=>x.c==='书写'&&!booksIds.includes(x.id)&&x.id!=='shelf')));break
case 'apps':out(heads('SOFTWARE　/　ANDROID & WEB','应用工作室','我把写作和学习中反复遇到的问题拆开，为每个问题设计一件趁手的工具。')+`<a class="lg" href="linggan/index.html"><small>独立体验</small><h2>灵感</h2><p>用三个词写个故事 ↗</p><img src="media/linggan-mid.webp" alt=""></a><div class="applist">${apps.slice(1).map(a=>`<a href="${url(a.id)}"><img src="media/${a.images[0]}" alt=""><h3>${P[a.id].n} ↗</h3><small>v${a.version}</small></a>`).join('')}</div>`+header('网页实验')+rows(['n5','travel','bugs'].map(byId)));break
case 'about':out(heads('ABOUT　/　大海火焰','从好奇开始','我是大海火焰。我用 AI 开发学习软件、搭建个人工作系统，也写作、做音乐、拍动画和设计游戏。')+`<div class="folio"><div><small>2026　/　从日语学习到创作</small><h2>先把自己的问题解决。</h2><p>返乡后，我把主要时间用来学日语。听写时总要看手机，我就把分组复听和锁屏控制做进随身听。写长篇时怕丢掉前几章埋的线索，我开始整理人物档案和连续性检查。</p><p>我提出问题、设计体验、挑选版本和检查结果。AI 参与资料归类、代码编写、原画与音视频生成。这里也保留了还没有走到成品的实验。</p>${external('https://space.bilibili.com/44464210','在 B 站找到我')}</div><img src="media/sail-s.webp" alt="红帆书船"></div>`+header('按能力看作品')+Object.entries(match).map(([k,v])=>`<a class="entry" href="archive/index.html?c=${k}&mode=skill"><em>${k}</em><div><h3>${v}</h3><p>${list.filter(x=>x.c===k).slice(0,3).map(x=>x.n).join(' · ')}</p></div><small>查阅</small><span>↗</span></a>`).join('')+header('项目时间线 · 2026')+rows(['bugs','fashion','eq','h3','mirror','alch','listen','film'].map(byId)).replace(/<em>.*?<\/em>/g,(()=>{let j=0;return ()=>'<em>'+['7月','8月','8月','9月','10月','秋季','12月','12月'][j++]+'</em>'})()));break
default:detail()
}
if(current&&id!=='archive')html('#related',header('接着看')+extras(related[id]||list.filter(a=>a.c===current.c&&a.id!==id).slice(0,4).map(x=>x.id))+goTo('archive','全部项目'))
document.addEventListener('play',e=>$$('video,audio').forEach(x=>{if(x!==e.target)x.pause()}),true)
document.body.id='screenshot-ready'
function openBoards(){openPages(Array.from({length:16},(_,i)=>({src:'looks/board'+i+'.webp',label:'穿搭设计 · 第 '+(i*5+1)+(i==15?'':' 至 '+(i+1)*5)+' 组'})))}
function extend(s){$('#content').insertAdjacentHTML('beforeend',s)}
if(id==='fashion')$('.heads').insertAdjacentHTML('afterend','<div class="tags"><button onclick="openBoards()">翻阅 16 张设计总览 ↗</button>'+chip('style','配色方法')+chip('dictionary','服装词库')+'</div>')
if(id==='style')extend('<button class="chip" onclick="openBoards()">阅读 16 张总览 ↗</button>')
if(id==='bugs')$('.heads').insertAdjacentHTML('afterend','<div class="tags"><a class="chip" href="camp/index.html">进入观察营原型　↗</a></div>')
if(id==='ferry')out(intro(id)+'<div class="duo"><div>'+player('ferry','末班渡船 · S03')+'</div><div><small>试镜　 /　 00:05</small><h2>最后一次拉铃</h2><p>渡口即将关停，值班老人要给最后一班船送行。我把这个动作拆成三镜，挑出最后一镜做测试。先用 Seedream 5.0 Flash 定下老人和值班室，再用 Seedance 2.0 Fast 生成动作。</p><p>红绳、灯和人物位置延续得比较好。手抬得过早，铃的摆动太小，下一版要让人看清绳子绷紧的一刻。</p></div></div>')
if(id==='film')$('#video-list').insertAdjacentHTML('afterend',header('镜头实验')+grid(['ferry','glyphfilm','games']))
if(id==='travel'){
 out(intro(id)+'<div class="folio"><div><small>交互演示　 /　 一日游</small><h2>把向往的旅行，慢慢变成计划。</h2><p>按旅行规划师原型重新设计的简版。选择主题和步调，组合成一份行程。此处使用预设路线，方案只存当前浏览器。</p></div><div class="glyph" aria-hidden="true">游</div></div><section class="exercise"><h3>今天想去哪里？</h3><div id="where" class="tags"></div><h3>想怎样过这一天？</h3><div id="pace" class="tags"></div><div id="trip" aria-live="polite"></div><button class="chip" id="keep">收藏方案</button><p id="saved"></p></section>')
 let w=0,d=0,plan='',key='sea-plan-1'
 const draw=()=>{const r=[['海边栈道','渔港老街','灯塔日落'],['地方博物馆','老城街巷','听一场小剧场演出'],['林间步道','溪边野餐','观景台远眺']][w];plan='上午 · '+r[0]+'　/　'+(d?'午后 · '+r[1]+'　/　':'留两小时休息　/　')+'傍晚 · '+r[2];html('#trip','<p>'+plan+'</p>')}
 tabs('#where',['海岸','城市','山林'],i=>{w=i;draw()});tabs('#pace',['慢一点','多走几处'],i=>{d=i;draw()})
 function saved(){try{let s=localStorage.getItem(key);$('#saved').textContent=s?'上次收藏　'+s:''}catch{}}
 $('#keep').onclick=()=>{try{localStorage.setItem(key,plan);saved()}catch{$('#saved').textContent='浏览器没有开放存储权限。'}};saved()
}
if(id==='h3')extend(header('三种配置，三种进度')+'<div class="grid"><article><small>01　/　已生成</small><h3>H3 · MLX</h3><p>用 INT8 表示主模型权重，文本编码器使用 4-bit，给生成过程留出内存。配合 Turbo 加速，先用短片验证声音与画面。</p></article><article><small>02　/　留有配置</small><h3>pi-H3</h3><p>四步推理适配器。保留了文件和配置，尚未找到能确认由它生成的独立样片。</p></article><article><small>03　/　研究中</small><h3>HyperFlow H3 Flash</h3><p>研究蒸馏模型能否缩短试镜等待时间。还需要用相同首帧对比动作、细节和耗时。</p></article></div>')
if(id==='eq')extend(header('从一节课到一份题库')+'<div class="grid"><article><small>01　/　归档</small><h3>155 份文稿与学习报告</h3><p>逐课对照原始编号，保留缺号与末课的特殊编号，给日后回看留出路径。</p></article><article><small>02　/　提取</small><h3>五个观察角度</h3><p>区分自己的期待、行动与情绪，也观察对方的处境和双方的沟通方式。</p></article><article><small>03　/　练习</small><h3>155 份分课题库</h3><p>同一情境分别练习判断、选择和表达。最后再问自己，换一句话，对方听到的承诺会改变吗？</p></article></div>')
if(id==='archive')$('.features').insertAdjacentHTML('afterend','<div class="tags">'+chip('shelf','书房')+chip('apps')+chip('music')+chip('film','片库')+chip('eq','情商题库')+chip('h3','本地 AI')+'<a href="archive/index.html?c=创业" class="chip">创业与实验 ↗</a></div>')
if(current?.c==='创业'){
 const review={
 robot:'与使用者一起测试记忆的删除、更正和拒绝记录。',mirror:'邀请使用者用两种搭配赴同类场合，隔一周回看选择。',campus:'先在一间书店做一次跨学科讨论，记录有多少人愿意继续参加。',meaning:'找一次团队有分歧的决策，检查成员对同一原则的理解。',onehundred:'回查首批案例的上下文，分清可见事实和作者的推断。',table:'让两位参与者交换身份，看看哪条规则让人更愿意开口。',murder:'用纸面线索试跑一轮，观察玩家在哪条信息上卡住。',cardsbiz:'测量从填写需求到收到样卡的时间，并记录返工原因。',ecom:'用同一件样品比较上架、沟通、交付和售后所需的时间。',leader:'先试一场边界练习，回访参加者能否把它用在一次真实沟通中。',virtual:'用同一段脚本比较真人旁白与数字人讲解的理解效果。',pitch:'选一个已完成的镜头，把试算工时与实际制作记录作对照。',routes:'挑出可独立交付的最小服务，试算一次从接单到售后的工作量。',bookplans:'跟踪使用者一周后是否还会打开保存的词卡，继续完成原来的构思。'}
 extend('<div class="next"><small>下一步设想</small><p>'+review[id]+'</p></div>')
}

if(id==='logo'){
 let labels=['海火负形剑','大海火焰字标','诗性徽记系统']
 let panels=labels.map((label,i)=>({label,src:'media/sign'+i+'.webp'}))
 out(intro(id)+'<div class="grid">'+panels.map((x,i)=>'<button class="sign"><img src="'+x.src+'" alt=""><small>方案 0'+(i+1)+'　/　放大 ↗</small><h3>'+x.label+'</h3></button>').join('')+'</div><p>图形、文字、徽记各走一条路。第一种把剑留在海浪与火焰之间的白色空隙里。第二种让名字在片头和封面上更容易读清。第三种以罗盘为骨架，试验适合动态片头的圆形构图。三张图为设计过程稿。</p>')
 $$('.sign').forEach((el,i)=>el.onclick=()=>openPages(panels,i))
}
if(id==='glyphfilm'){
 let v=$('#content video');v.insertAdjacentHTML('beforebegin','<p>项目经历了三镜试验和十段人物动作制作，已合成为 116 秒内部审片版。这里展示的是早期本机生成测试。</p>')
}
if(id==='h3')extend(header('试镜时遇到的问题')+'<p>《渊源》里有一镜要表现人物俯身查资料。第一版桌面出现了伪文字，外套也从深色变成了米色。我把构图改为从人物肩后看桌面，只留两张空白纸，重新生成后再检查服装和文字。后来这一镜用在了内部审片版里。</p>'+goTo('glyphfilm','字形影像项目'))
if(id==='games')extend(header('从原型到镜头')+rows(['sword','mechanic','cat'].map(byId)))
if(id==='apps')extend(header('更多学习实验')+rows(['star','kana','jl','language'].map(byId)))
const readings={"stories": [["最后一扇借门 · 半张五块钱", "孟平把笔尖挪到“屋内无人”那一栏，十二号门底下就吐出半张五块钱。", "纸币擦着他的鞋尖滑过去，停在黄线上。纸上有个小三角，是拿针线缝的。小时候他用他妈的钱折过青蛙，撕了一个角，怕挨打，把它缝好又塞回去。他妈拿那张钱买葱，卖葱的只肯收一半价。她就带回来，说等哪天孟平有了孩子，再给孩子买葱。", "她死了九天。孟平昨天清了她的抽屉，以为这钱早就丢了。", "他蹲下去捡。钱是湿的，断口露出一排细白的纸毛。上头还有一根短短的黑线，只剩一个线结。", "“唐姐，”他叫了一声，“先别盖章。”", "柜台后面，唐秀已经把印章举起来了。她看看墙上的钟，又看看他。"], ["大雨前收摊 · 修表铺内", "老邱，开三轮车收旧货。", "柜台上一只蓝铁壳大钟，前后都有表盘。提环上挂着纸牌，上写「未领」。门玻璃上贴着一张手写告示「今日搬走，四点前取件」。从玻璃望出去，街上的光一阵比一阵暗。", "贺师傅把一块红砖端上买菜小拉车，套上带子，猛地将车往后一仰。砖掉下来，正砸在门槛上。", "小满　怎么，县城那边连砖都没有？", "贺师傅把带子又缝低一截，再试。车轮从门槛蹦过去。砖没掉。", "他从拆下来的蓝篷布上剪一块，剪出个指头宽的洞。又回到柜台边，用小方钥匙给大钟上弦。钟壳上贴着一条起翘的胶布。他用指腹把它按实，钟摆还在一下一下地走。贺师傅把小钥匙揣进口袋，拖出门后那只鼓鼓的帆布提包。", "小满　我帮你把包拎去车站。包拎起来之前，六百八。", "贺师傅拉着包带，没拉动。小满踩着带子另一头。", "贺师傅　老邱一来，一手交柜子，一手给你钱。", "小满　这句上个月能买六百八。今天我拿去问过了，买不了米。", "门外喇叭响两声。小满松脚。贺师傅带着剪剩的篷布出门，把门口打包好的纸箱盖住。"]], "ways": [["第 1 章 不是所有痛都能靠想开", "很多人在人生里最常听见的一句话，是“你想开一点”。", "这句话有时候有用。", "一个人因为一条消息没被回复，开始想“他是不是不在乎我了”；因为一篇文章没人看，开始想“我是不是没有才华”；因为一次失败，开始想“我这个人是不是就这样了”。这时候，如果他能停下来，把事实和解释分开，痛苦确实会松一点。", "可是这句话也常常没有用。"], ["第 5 章 本相　你真正从哪里发心", "很多人解释自己时，最先说出口的，通常不是本相。", "他说：“我想辞职，是因为这个公司没有前途。”", "他说：“我想做账号，是因为现在自媒体还有机会。”", "他说：“我不想再回消息，是因为对方太烦了。”"], ["第 17 章 合实相　在因缘际会中行动", "很多人最怕的，不是没有努力。", "而是努力了很久，事情还是没有成。", "一个人准备做一门课程。他有愿望，也有经验，甚至已经写好了大纲。他相信这门课可以帮到人，于是改标题，改文案，改价格，改海报，改了一轮又一轮。", "可是报名的人很少。"]]}
if(readings[id]){
 let choices=readings[id]
 extend('<section class="exercise"><small>写作选段　 /　 草稿</small><div class="tags" id="readChoice"></div><div class="excerpt"></div></section>')
 tabs('#readChoice',choices.map(x=>x[0]),i=>{let el=$('.excerpt');el.replaceChildren(...choices[i].slice(1).map(s=>{let p=document.createElement('p');p.textContent=s;return p}))})
}
if(id==='stories')extend(header('更多剧本练习')+'<p>原创试稿　《投过一次了》《抖三下》《留半张》《已领》《影子辞职》《最后一件》</p><p>改编与支线练习　《门口签收》《鹿尾港》</p><p>我用 143 条公开视频做编剧学习笔记，记录每一场戏里人物的选择和结尾。写《大雨前收摊》时，我尝试让一只快了七分钟的钟，先后改变顾客、师傅和学徒的决定。</p>')
if(id==='world')extend(header('全球国家信息雷达 · 原型')+'<div class="stats"><b>140<small>词库条目</small></b><b>5 / 6<small>本次接通来源</small></b><b>7B<small>本地模型规格</small></b></div><p>2026 年 10 月 17 日的测试简报记录了 5 个成功来源。用 Python 采集公开条目，与上次结果比较，再交给 Ollama 上的 Qwen 2.5 整理。词库由 16 个参考例子和 124 个扩展词组成。相同通稿被多家转载时，只保留一条独立线索。</p>')
if(id==='shelf')$('.heads').insertAdjacentHTML('afterend','<div class="tags">'+chip('stories','小说与剧本试读')+chip('ways','三万六千法门 · 三章选段')+chip('glyphfilm','看字形动画')+'</div>')
// Page introductions use artwork from the selected work.
const platesById={
 archive:['sea-s','sail-s','九个方向，共有 100 条记录。可以按作品、能力或进度查找。'],
 shelf:['linggan-chapter','yuanyuan-cover'],film:['film.jpg'],games:['fold'],music:['hajimete'],eq:['personal-ai-chapter'],fashion:['looks/board5.webp'],apps:['linggan-chapter','kanji-1'],about:['studio-s'],h3:['h3']
}
function pathFor(name){return name.includes('/')?name:'media/'+name+(name.includes('.')?'':'.webp')}
let wide=platesById[id]
if(wide){
 const hero=$('.heads')
 hero.classList.add('panorama')
 const picture=document.createElement('div')
 picture.className='vista'
 picture.innerHTML='<img class="back" src="'+pathFor(wide[0])+'" alt="">'+(wide[1]?'<img class="over" src="'+pathFor(wide[1])+'" alt="">':'')
 hero.prepend(picture)
 if(wide[2])hero.querySelector('p').textContent=wide[2]
}
const exhibit={
 '技术':['ai','studio-s','进入个人 AI 系统'], '应用':['apps','linggan-scene','浏览应用工作室'], '知识':['eq','personal-ai-chapter','试做一道情商练习'], '书写':['shelf','linggan-chapter','翻阅书房样章'], '游戏':['games','light','看游戏实机演示'], '影像':['film','film.jpg','浏览影片与试镜'], '研究':['world','personal-ai-scene','查看新闻分析项目'], '设计':['fashion','looks/board0.webp','逛穿搭图鉴'], '创业':['linggan','linggan-scene','试用灵感原型']
}
const cross={
 models:['h3','h3','看本地视频实验'],workflows:['h3','h3','看 H3 实测'],short:['film','lhasa','看歌曲与影像'],sword:['light','light','看晴岚的实机片段'],bookplans:['linggan','linggan-scene','试用灵感'],world:['radar','studio-s','看 AI 全景认知雷达'],glyphfilm:['yuanyuan','linggan-chapter','翻阅《渊源》'],songlab:['music','hajimete','听词曲小样'],mirror:['fashion','looks/board2.webp','看服装搭配实验'],studio:['ai','studio-s','看小说工作台'],language:['cards','linggan-scene','试试语言词卡'],talent:['oracle','linggan-chapter','读甲骨文词典'],travel:['apps','sea-s','浏览其他应用'],star:['apps','linggan-scene','看学习应用']
}
let placeholder=$('.glyph')
if(placeholder&&current){
 let [target,scene,caption]=cross[id]||exhibit[current.c]
 if(current.c==='创业'&&!cross[id]){
  target='archive';caption='浏览创业与实验'
 }
 let art=document.createElement('a');art.className='gateway'
 art.href=url(target)+(target==='archive'?'?c=创业':'')
 let obj={shelf:'yuanyuan-cover',ai:'workspace',linggan:'linggan-mid',yuanyuan:'yuanyuan-cover',apps:'sail-s',oracle:'oracle-8',cards:'cards-1',radar:'personal-ai-mid'}[target]
 art.innerHTML='<img class="back" alt="" src="'+pathFor(scene)+'">'+(obj?'<img class="detail d-'+target+'" alt="" src="'+pathFor(obj)+'">':'')+'<span><small>延伸阅读</small>'+caption+'　↗</span>'
 if(target==='archive'){
  art.querySelector('small').textContent='14 个方向'
  art.insertAdjacentHTML('beforeend','<img class="detail d-sail" alt="" src="media/sail-s.webp">')
 }
 placeholder.replaceWith(art)
}
if(id==='archive'){
 let key=$('#q'),filters=$('.filters')
 key.addEventListener('keydown',e=>{if(e.key==='Enter'){key.blur();filters.scrollIntoView({block:'start'})}})
 for(let sel of ['#cats','#mode','#state','#reset'])$(sel).addEventListener(sel==='#state'?'change':'click',e=>{
  if(sel==='#cats'&&!e.target.closest('button'))return
  if(innerWidth<=760&&filters.getBoundingClientRect().top>innerHeight*.23)filters.scrollIntoView({block:'start'})
 })
}
if(current&&$('#related h2')){
 let adjacent=list.filter(p=>p.c===current.c),index=adjacent.indexOf(current)
 let next=adjacent[(index+1)%adjacent.length],prev=adjacent[(index+adjacent.length-1)%adjacent.length]
 $('#related').insertAdjacentHTML('afterend','<nav aria-label="同类作品" class="adjacent"><a href="'+url(prev.id)+'"><small>←　上一项</small>'+prev.n+'</a><a href="'+url(next.id)+'"><small>下一项　→</small>'+next.n+'</a></nav>')
}
const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)')
if(!reduceMotion.matches){
 const photo=$('.vista'),near=$('.vista .over')
 let pending=false
 function drift(){
  pending=false
  const f=Math.min(1,Math.max(0,scrollY/480))
  if(photo){photo.querySelector('.back').style.translate='0 '+(f*9)+'%';if(near)near.style.translate='0 '+(-f*15)+'%'}
 }
 if(photo){addEventListener('scroll',()=>{if(!pending)requestAnimationFrame(drift);pending=true},{passive:true});drift()}
 const appear=new IntersectionObserver(entries=>{
  for(const item of entries)if(item.isIntersecting){
   appear.unobserve(item.target)
   if(item.boundingClientRect.top>innerHeight*.52)item.target.animate([{opacity:.64,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,easing:'cubic-bezier(.2,.65,.3,1)'})
  }
 },{threshold:.04})
 $$('.volume,.duo,.features a,.tile,.applist a,.track,.exercise,.adjacent,.stats').forEach(t=>appear.observe(t))
}
