// A separate, playable opening for each project. Existing source records stay intact.
;(()=>{
const root=document.createElement('section'),k=document.body.dataset.id,d=P[k]
root.id='lead39';root.dataset.work=k
const family=homeOf[k],one=s=>root.querySelector(s),many=s=>Array.from(root.querySelectorAll(s))
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const btn=(s,t='')=>'<button type="button" '+t+'>'+s+'</button>', art=(f,c='')=>'<img class="'+c+'" src="'+f+'" alt="">'
const local=(i,s)=>'<a href="'+url(i)+'">'+s+' ↗</a>'
const range=(n,v=0)=>'<input aria-label="调整演示" type="range" min="0" max="'+n+'" value="'+v+'">'
const strip=(n,cap)=>'<div class="matrix39">'+rep(n,i=>'<i title="'+cap+(i+1)+'"></i>')+'</div>'
const ring=(n,t)=>'<div class="dial39">'+rep(n,i=>'<b style="--a:'+360*i/n+'deg">'+(i%3?'·':i)+'</b>')+'<em>'+t+'</em></div>'
const choices=a=>a.map((s,i)=>btn(s,'data-option="'+i+'"')).join('')
const fold=(q,a)=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>'
const jump=(s,t)=>'<a href="'+s+'">'+t+' ↗</a>'
const deck=(a)=>'<div class="deck39">'+choices(a)+'</div>'
const readers=JSON.parse(JSON.stringify(typeof readings==='undefined'?{}:readings)).stories
let init=()=>{},count=0
const answer=s=>{const e=one('output');e.textContent=s;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)e.animate([{opacity:.4,translate:'0 5px'},{}],{duration:220})}
function options(fn,initial=-1){
 const a=many('[data-option]')
 a.forEach((b,i)=>b.onclick=()=>{a.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i,b)})
 if(initial>=0)a[initial].click()
}
const knob=fn=>{const r=one('input[type=range]');r.oninput=()=>fn(+r.value);r.oninput()}
function draw(layout,base,accent,lead,main,caption,fn){
 root.className=layout;root.style.setProperty('--bg',base);root.style.setProperty('--accent',accent)
 root.innerHTML='<div class="pre39"><small>'+rooms[family][0]+'　 /　 '+stageOf(k)+'</small><h1>'+d.n+'</h1><p>'+lead+'</p></div><div class="device39">'+main+'<output aria-live="polite">'+caption+'</output></div>'
 init=fn||init
}
const interact=s=>'<strong class="main39">'+s+'</strong>'
const bars=(n)=>'<div class="bars39">'+rep(n,i=>'<i style="height:'+(10+Math.abs(Math.sin(i*11)*Math.cos(i/6))*90)+'%"></i>')+'</div>'
switch(k){
case 'listen':
 draw('sound39','#073631','#ffcca0','听到最后，记下表示「写」的动词。',bars(50)+btn('听一句','id="hear39"')+btn('从头复听','id="repeat39"')+btn('慢速 0.8×','id="speed39"')+'<form id="check39"><label lang="ja">私は毎朝、手紙を<input aria-label="填写最后的动词" lang="ja" placeholder="动词" maxlength="26" autocomplete="off">。</label><button>核对</button></form>'+fold('展开自编原句','私は毎朝、手紙を書きます。　我每天早晨写信。')+jump('project/verbs/index.html','练习「書きます」的原形'),'自编听写 · 也可输入罗马字',()=>{
 const synth=window.speechSynthesis,voice=()=>synth?.getVoices().find(v=>/^ja([-_]|$)/i.test(v.lang))
 let slow=false,run=0,playing=false
 const t='私は毎朝、手紙を書きます。',button=one('#hear39')
 const hint=()=>{if(!voice()){button.textContent='看文字提示';answer('当前设备没有日语音色。根据意思补出动词「写」的礼貌形。')}else if(!playing){button.textContent='听一句';answer('自编听写 · 设备日语朗读，可用假名或罗马字作答。')}}
 hint();synth?.addEventListener('voiceschanged',hint)
 function play(reset){
 if(!synth||!voice()){answer('文字提示　「写」的礼貌形以 か 开头。');one('input').focus();return}
 if(playing&&!reset){if(synth.paused){synth.resume();button.textContent='暂停'}else{synth.pause();button.textContent='继续'}return}
 const token=++run;synth.cancel();synth.resume()
 const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.voice=voice();u.rate=slow?.8:1
 const progress=n=>many('.bars39 i').forEach((b,i)=>b.classList.toggle('lit',i<50*n/t.length))
 progress(0);playing=true;button.textContent='暂停';answer('听最后一个词。')
 u.onboundary=e=>{if(run===token)progress(e.charIndex)}
 u.onend=()=>{if(run===token){button.textContent='再听';playing=false;progress(t.length)}}
 u.onerror=()=>{if(run===token){playing=false;button.textContent='重试';answer('设备朗读未就绪，可用文字练习。')}}
 synth.speak(u)}
 button.onclick=()=>play(false);one('#repeat39').onclick=()=>play(true)
 one('#speed39').onclick=e=>{slow=!slow;e.currentTarget.textContent=slow?'恢复正常语速':'慢速 0.8×';if(playing)play(true);else answer(slow?'下一次慢速朗读。':'已恢复正常语速。')}
 addEventListener('pagehide',()=>{run++;synth?.cancel();playing=false;hint()})
 one('form').onsubmit=e=>{e.preventDefault();let ok=['書きます','かきます','カキマス','kakimasu'].includes(one('input').value.normalize('NFKC').trim().toLowerCase());answer(ok?'写对了。書きます　·　写':'请再试一次。开头是 か，词尾是 ます。');one('details').open=ok}
});break
case 'jl':
 draw('types39','#532a25','#ffda83','一口气读不下来，先找句子的停顿。',interact('朝、駅で友達に会いました。')+range(2,1),'',()=>knob(n=>{one('strong').textContent=['朝、駅で友達に会いました。','朝、／駅で／友達に／会いました。','あさ、／えきで／ともだちに／あいました。'][n];answer(['连读','按意思停顿','假名慢读'][n]+'　·　自编例句，早上在车站见到了朋友。')}));break
case 'cards':
 draw('post39','#244764','#ffe6af','看到正面的词，你能读出来吗？',art('media/cards-1.webp','phone39')+'<article>'+interact('手紙')+btn('翻面看读音')+btn('下一张')+'</article>','自编词卡 · 先回忆，再核对',()=>{let flipped=false;const a=[['手紙','てがみ · 信'],['花','はな · 花'],['山','やま · 山']];let [f,n]=many('button');function turn(){one('strong').textContent=a[count][+flipped];f.textContent=flipped?'翻回正面':'翻面看读音';one('article').classList.toggle('turned39',flipped);answer('自编词卡　'+(count+1)+' / 3')}f.onclick=()=>{flipped=!flipped;turn()};n.onclick=()=>{count=(count+1)%3;flipped=false;turn()}});break
case 'kanji':
 draw('brush39','#263529','#ffa78e','同一个「生」字，在下面三个词里怎么念？',interact('生')+deck(['学生','生まれる','生ビール']),'',()=>options(i=>{one('strong').dataset.read=['せい','う','なま'][i];answer(['がくせい · 学生','うまれる · 出生','なまビール · 生啤酒'][i])},0));break
case 'kana':
 draw('paper39','#674535','#ffe19f','在同一张纸上，翻背时怎样让正反面对齐？','<div class="kana39 sheet39">'+choices('あいうえおかきくけこ'.split(''))+'</div>'+btn('沿虚线分卡','id="cut39"')+btn('整张翻背','id="turn39"')+btn('重排','id="reset39"'),'双面排版示意　·　点一张，核对读音。',()=>{
 let back=false,cut=false;const block=one('.sheet39')
 const update=()=>{block.classList.toggle('openCut',cut);many('[data-option]').forEach((b,i)=>{let j=back?Math.floor(i/5)*5+4-i%5:i;let f='あいうえおかきくけこ'[j],r='a i u e o ka ki ku ke ko'.split(' ')[j]
 b.textContent=back?r:f;b.dataset.index=j+1;b.classList.toggle('turned39',back)
 b.onclick=()=>{b.textContent=b.classList.toggle('turned39')?r:f;answer('第 '+(j+1)+' 张　'+f+'　／　'+r)}
 });one('#cut39').textContent=cut?'合成整版':'沿虚线分卡';one('#turn39').textContent=back?'翻回正面':'整张翻背'}
 one('#turn39').onclick=()=>{back=!back;update();answer(back?'沿长边翻转，背面每行左右反排，编号一一对应。':'对照正面，从左到右读。')}
 one('#cut39').onclick=()=>{cut=!cut;update();answer(cut?'十张卡已分开，挑一张核对读音。':'整版连排，虚线标出裁切方向。')}
 one('#reset39').onclick=()=>{back=cut=false;update();answer('双面排版示意　·　点一张，核对读音。')};update()
});break
case 'verbs':
 draw('lex39','#133c4d','#a8e0d6','看到礼貌形，先在心里说一遍原形。','<button id="turnVerb" aria-label="翻开动词卡"><small></small><strong lang="ja"></strong><span lang="ja"></span><em></em></button><div class="grade39">'+btn('还要练','id="retry39"')+btn('记住了','id="know39"')+btn('重新开始','id="start39"')+'</div>','',()=>{
 let deck=[['書きます','かきます','写','書く','かく'],['帰ります','かえります','回','帰る','かえる'],['食べます','たべます','吃','食べる','たべる'],['来ます','きます','来','来る','くる']],queue=[...deck],side=0,learned=0
 const card=one('#turnVerb')
 function refresh(){
 const a=queue[0];card.disabled=!a
 one('#retry39').disabled=one('#know39').disabled=!a||!side
 card.querySelector('small').textContent=a?(side?'背面  ·  辞书形':'正面  ·  ます形'):'复习完成'
 card.querySelector('strong').textContent=a?a[side?3:0]:'四张'
 card.querySelector('span').textContent=a?a[side?4:1]:'已自评'
 card.querySelector('em').textContent=a?(side?'翻回正面':a[2]+'　·　翻面'):''
 answer(a?'自编卡组　已掌握 '+learned+' / 4　'+(side?'选「还要练」将这张放回队尾。':'点击翻面再自评。'):'本轮结束。错误标记的词已随队列重练。')
 }
 card.onclick=()=>{side=1-side;refresh();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)card.animate([{transform:'perspective(700px) rotateY(85deg)'},{transform:'none'}],280)}
 one('#retry39').onclick=()=>{queue.push(queue.shift());side=0;refresh()}
 one('#know39').onclick=()=>{queue.shift();learned++;side=0;refresh()}
 one('#start39').onclick=()=>{queue=[...deck];side=learned=0;refresh()};refresh()
});break
case 'train':
 draw('pair39','#3d344e','#ffc47e','两边各选一个词，把现在和过去接起来。','<div class="pairGrid39">'+deck(['静かです','暑いです','行きます'])+deck(['行きました','静かでした','暑かったです'])+'</div>','先点左边，再点右边。',()=>{let n=-1;many('[data-option]').forEach((b,i)=>b.onclick=()=>{if(i<3){n=i;many('button').forEach(x=>x.setAttribute('aria-pressed',b===x));answer('选择「'+b.textContent+'」的过去式。')}else answer(n<0?'先选左边的词。':i===3+(n+1)%3?'配对正确。'+many('button')[n].textContent+' → '+b.textContent:'词的意思变了，再试一次。')})});break
case 'n5':
 draw('exam39','#233f59','#ffdb7f','具体时间前后，助词该放在哪儿？','<article><small>01　/　自编单选练习</small><strong class="main39" lang="ja">毎朝、<mark>七時</mark>（<span>　</span>）起きます。</strong>'+choices(['を','に','で','が'])+'</article>'+btn('清空重试','id="clear39"'),'四选一　/　作答后看解析',()=>{
 document.querySelector('#nq')?.closest('.exercise')?.remove()
 options((i,b)=>{one('article').dataset.graded=i===1?'ok':'retry';one('strong span').textContent=b.textContent;answer(i===1?'答对了。「七時に」标明起床的具体时间。':['「を」常标记动作涉及的对象。再看时间。','','「で」可标记动作进行的场所。再看时间。','「が」在这里不能标记起床的时间。'][i])})
 one('#clear39').onclick=()=>{one('strong span').textContent='　';delete one('article').dataset.graded;many('[data-option]').forEach(x=>x.removeAttribute('aria-pressed'));answer('请选择标记动作时间的助词。')}
});break
case 'language':
 draw('planner39','#325950','#ffeaac','给自己留一小段不被打断的时间。',ring(60,'15 分钟')+range(8,2),'',()=>knob(i=>{let t=(i+1)*5;one('em').textContent=t+' 分钟';one('.dial39').style.setProperty('--turn',t*6+'deg');answer('示例安排　听写 '+Math.ceil(t/2)+' 分钟，核对与复习 '+Math.floor(t/2)+' 分钟。')}));break
case 'star':
 draw('sky39','#151d46','#ffcf6d','让陪伴学习的小星星，随练习时间改变。','<div class="night39">'+rep(28,i=>'<i style="left:'+i*29%98+'%;top:'+i*37%97+'%">·</i>')+interact('★')+'</div>'+btn('试试白天'),'夜间界面 · 网页配色实验',()=>one('button').onclick=()=>{const day=root.classList.toggle('day39');one('button').textContent=day?'回到夜晚':'试试白天';answer(day?'日间界面 · 提高纸面亮度':'夜间界面 · 降低背景亮度')});break
case 'wind':
 draw('ridge39','#163541','#ffdfa2','同一部长篇，保留两种编排。',deck(['42 章候选稿','序章、前篇与 129 章'])+'<div class="matrix39"></div>'+range(41,41),'',()=>{
 const slider=one('input')
 options(i=>{let total=i?136:42;one('.matrix39').innerHTML=rep(total,n=>'<i></i>');one('.matrix39').classList.toggle('long39',!!i);slider.max=total-1;slider.value=i?0:41;knob(n=>{many('.matrix39 i').forEach((e,j)=>e.classList.toggle('lit',j===n));answer((i?(n===0?'序章':n<=6?'前篇 '+n:'第 '+(n-6)+' 章')+'　／　序章、6 个前篇、129 章':'第 '+(n+1)+' 章　／　42 章候选稿')+'　·　完稿待改，正文未公开。')})},0)
});break
case 'alch':
 draw('kiln39','#451f21','#ffd394','如果王朝能召回所有神明，谁还握有配方？','<div class="kiln39">'+interact('神')+'</div>'+deck(['炼制','垄断','召回']),'',()=>options(i=>{one('strong').textContent=['炼','权','令'][i];answer(['神明可以炼制，配方由谁保管？','当配方被垄断，谁能决定供给？','所有神明被召回，普通人要怎样生活？'][i])},0));break
case 'police':
 draw('signal39','#082938','#8cdad4','寄件时间与收件时间，能不能同时成为不在场证明？',interact('T + 3')+range(10,3),'',()=>knob(i=>{one('strong').textContent='T + '+i;answer('时间线模拟　今天寄出，'+(i?i+' 天后':'当天')+'抵达。收到包裹能证明寄件人当时在场吗？')}));break
case 'tarot':
 draw('oracle39','#231736','#edd199','失去连接以后，预言还会继续吗？',deck(['机械黎明','库房','黑街']),'选择一张场景牌，读一个写作问题。',()=>options(i=>answer(['黎明到来时，机器如何感知断联？','库房里有什么能让莉莉改变决定？','到了黑街，谁还会相信预言？'][i])));break
case 'stories':
 draw('shelf39','#143d38','#ffe1a1','一张缺了一半的纸币。一只没有人来领的钟。','<div class="twins39">'+[0,1].map(i=>'<button data-option="'+i+'">'+art('novels-'+i+'.svg')+'</button>').join('')+'</div>'+jump('novels.html#shelf','回书房翻阅选段'),'点选封面，读开头。',()=>options(i=>answer(readers[i][i===0?1:2]),0));break
case 'magic':
 draw('gate39','#57282c','#ffd699','一所中式魔法学校，先从哪条规矩写起？','<div class="gate39">'+choices(['入门','授业','出师'])+'</div>','构想练习　推开一扇门。',()=>options(i=>answer(['谁能跨过门槛，谁来作决定？','如果本领只能口传，第一课会怎么教？','学生如何证明自己可以独当一面？'][i])));break
case 'detect':
 draw('call39','#183c49','#b8e6d3','一次手机占卜，能撑起怎样的世界规则？','<article>早期设定　/　序列之主'+interact('一则预言')+btn('展开设定问题')+'</article>','创作档案 · 问题演示',()=>one('button').onclick=()=>answer(['是谁发出了预言？','收到预言的人可以拒绝吗？','如果预言落空，规则还成立吗？'][count++%3]));break
case 'fiction':
 draw('drawer39','#302842','#ffbe90','有些故事还在生长，有些已经搁笔。',deck(['孵化中','已停止'])+interact('')+jump('work/robin/index.html','另看《AI时代的鲁滨逊漂流记》20章全本项目'),'点标签查题名。',()=>options(i=>{one('strong').textContent=i?'《灾难维修局》　《我在神明世界拆神迹》':'《人类曾拥有夜晚》';answer(i?'停止推进，只保留档案。':'早期构想，暂未开放正文。')},0));break
case 'studio':
 draw('grid39','#243544','#a9e7c8','前一章的秘密，下一章谁已经知道？',fold('世界规则','先确定事件是否违背已知约束。')+fold('人物所知','标出角色何时、从谁口中获得消息。')+fold('伏笔回收','回到首次出现的段落，核对物件和措辞。'),'工作台方法示例 · 展开检查项');break
case 'mckee':
 draw('lens39','#2e2925','#ffc885','把一段戏推到发生变化的那一刻。',bars(35)+range(2),'',()=>knob(i=>{one('.bars39').style.setProperty('--pos',i*47+2+'%');answer(['起点　小满开口要钱。','阻力　贺师傅拉不动提包。','转折　小满正踩着带子另一头。'][i])}));break
case 'holmes':
 draw('records39','#4a3323','#ffe3b2','检索时，先分清原著、扫描件与辅助译稿。',strip(60,'索引 ')+deck(['原文对照','AI 辅助译稿']),'',()=>options(i=>{many('.matrix39 i').forEach((e,j)=>e.classList.toggle('lit',i?j>=44:j<44));answer(i?'另 16 篇 · AI 辅助中文译稿，保留核对记录。':'前 44 案 · 扫描资料与英文原著对照。')},0));break
case 'myth':
 draw('sky39','#192f47','#e5c389','先定母题，再找不同地区的讲法。',ring(12,'水')+deck(['洪水','变形','远行']),'',()=>options(i=>{one('em').textContent='水变行'[i];answer(['洪水过后，最先被重建的是什么？','人变成鸟，还记得旧名字吗？','远行归来，家乡还有谁认得他？'][i]+'　·　自拟检索问题')},0));break
case 'bookplans':
 draw('post39','#183f49','#f5d69b','一个写作者什么时候需要三个随机词？',art('media/linggan-1.webp','phone39')+deck(['卡在开头','积累灵感','回看旧稿'])+local('linggan','打开独立演示'),'产品假设',()=>options(i=>answer(['给自己五分钟，用三个词写出第一句。','先把联想归档，再补上分类。','从旧条目中挑一条，看看还想不想写下去。'][i])));break
case 'robot':
 draw('bot39','#142c43','#94e1e2','如果我纠正了一次称呼，下一次它还记得吗？',interact('◉　◉')+deck(['叫我小川','改叫阿海','忘记称呼']),'网页模拟 · 没有连接设备',()=>options(i=>{one('strong').textContent=['◡　◡','◕　◕','◉　◉'][i];answer(['小川，早上好。','好的，阿海。原来的称呼已替换。','称呼已清除。请问该怎么称呼你？'][i])}));break
case 'mirror':
 draw('drape39','#45332c','#fedcae','同一组颜色，穿去哪里合适？','<div class="fits39">'+['A','B','C'].map((s,i)=>btn(art('looks/001'+s+'.webp'),'data-option="'+i+'" aria-label="造型 '+s+'"')).join('')+'</div>'+local('fashion','进入穿搭图鉴'),'穿搭资料 · 选择一套做观察',()=>options(i=>answer('造型 '+'ABC'[i]+'　'+['先比较上装与下装的明度。','想象站在窗边，哪里最显眼？','换成通勤场合，你会先换掉哪一件？'][i])));break
case 'cardsbiz':
 draw('mail39','#733630','#ffe4ab','一句祝福，应该先写给谁？','<article><small>生日快乐</small>'+interact('致朋友')+'<p></p></article>'+deck(['朋友','家人','自己']),'自拟贺卡 · 交付流程试样',()=>options((i,b)=>{one('strong').textContent='致'+b.textContent;one('article p').textContent=['下一次吹蜡烛，我还要坐在你旁边。','今天轮到我们给你下一碗长寿面。','这一年，你又学会了几件喜欢的事。'][i]},0));break
case 'campus':
 draw('street39','#22314e','#ffc383','同一间空铺，三间不同的教室。',deck(['法律书店','经济学书店','公共课堂'])+jump('venture.html#walk','走进模拟街区'),'点亮一扇店窗。',()=>options(i=>answer(['先核对优先续租的条款。','多卖多少本书能抵掉涨租？','把铺面交给谁，街坊也可以讨论。'][i])));break
case 'meaning':
 draw('brush39','#413e33','#e7c693','把抽象的价值观说成一件看得见的事。',interact('信')+deck(['信','敬','和']),'',()=>options((i,b)=>{one('strong').textContent=b.textContent;answer('访谈示例　'+['上次答应的事没按时完成，你是何时告诉对方的？','一次意见分歧里，谁先听完了对方的话？','两个部门抢同一份资源，最后怎么分？'][i])},0));break
case 'leader':
 draw('steps39','#203f3b','#e4dcb4','三天，怎样把一句拒绝说清楚？',deck(['第一天 · 辨认','第二天 · 表达','第三天 · 回看']),'体验营草案 · 示范情境',()=>options(i=>answer(['对方提出临时加班，先问哪些事情必须今晚完成。','“今天只能完成校对，排版明早交，可以吗？”','双方理解的范围相同吗？下次需要提前约定什么？'][i])));break
case 'table':
 draw('felt39','#15473d','#f6ce8b','桌面练习，试着换一种说法。','<article>'+interact('场景牌')+'<p>对方迟到了二十分钟。</p></article>'+btn('抽一张情境')+btn('翻看回应'),'概念演示 · 自拟场景',()=>{const [a,b]=many('button'),t=one('article p');a.onclick=()=>{count=(count+1)%3;t.textContent=['对方迟到了二十分钟。','同事打断了你的发言。','朋友又取消了约定。'][count];answer('先说一次你的回应。')};b.onclick=()=>answer(['我等了二十分钟。下次能提前告诉我吗？','我想把刚才那句话说完。','我们能不能挑一个都确定有空的晚上？'][count])});break
case 'murder':
 draw('records39','#372632','#ffaba0','三份证词，各缺一角。',fold('店员　/　打烊','我锁门时，伞还在门口。')+fold('司机　/　雨夜','上车的人没拿伞。')+fold('邻居　/　清晨','我捡到伞的时候，伞面是干的。'),'自拟线索交换示例 · 谁最后见过这把伞？');break
case 'virtual':
 draw('signal39','#402949','#ffac9e','一位数字讲述者，怎样接住一句难回答的话？',bars(42)+deck(['开场','还原现场','留个问题']),'',()=>options(i=>answer(['节目构想　“你是不是又没听我说话？”','两个人同时开口，又同时停住。','如果再来一次，你想先问什么？'][i]),0));break
case 'onehundred':
 draw('paper39','#513f32','#eed0ac','一条早期线索，离可写的案例还差什么？',strip(16,'线索 ')+fold('核对之前先问','谁在场？这句话来自本人、旁观者，还是又一次转述？')+fold('感受留给当事人','已有材料只说明发生了什么。对方怎样理解它，需要另行核实。'),'16 条早期索引 · 不展示当事人信息');break
case 'pitch':
 draw('lens39','#273245','#f8c37a','多改一轮，剪辑台上会多出多少工作？',strip(12,'镜头 ')+range(4,1),'',()=>knob(n=>{many('.matrix39 i').forEach((e,i)=>e.classList.toggle('lit',i<3*n));answer('模拟　每轮复看三个镜头，'+n+' 轮共 '+3*n+' 次。未计重新制作。')}));break
case 'routes':
 draw('grid39','#133d4d','#cfdd8c','先问手头有什么，再选一次最小验证。',interact('26 条路径')+deck(['只有时间','已有样品','有人询价']),'',()=>options(i=>answer(['先访谈一个潜在使用者，记录具体困难。','请一个人独立试用，记下第一处卡点。','写清一份服务的交付边界，再确认需求。'][i]+'　·　验证示例')));break
case 'ecom':
 draw('compare39','#353955','#f6d398','同一件商品，换个渠道要多准备什么？',deck(['独立站','平台店铺'])+strip(6,'步骤 '),'选择一种渠道。',()=>options(i=>{many('.matrix39 i').forEach((e,j)=>e.classList.toggle('lit',i?j>=3:j<3));answer(i?'平台开店　核对入驻条件、类目和售后规则。':'独立站　准备站点、订单流程和用户支持。')}));break
case 'business':
 draw('dialect39','#522e38','#f7c49d','使用者和付费者，会是同一个人吗？',deck(['孩子使用','家长购买','学校采购']),'以学习工具为例。',()=>options(i=>answer(['看孩子愿不愿意开始第二次练习。','家长想知道孩子到底学会了什么。','班级管理需要怎样的反馈和权限？'][i])));break
case 'culture':
 draw('grid39','#2b3838','#e0b876','用一条行为证据，核对一句文化口号。',strip(36,'载体 ')+deck(['制度','故事','行为']),'36 类载体 · 选择一种观察角度',()=>options(i=>{many('.matrix39 i').forEach((e,j)=>e.classList.toggle('lit',j%3===i));answer('观察举例　'+['谁能提出不同意见？','团队反复讲起哪一次决定？','上一次异议得到怎样的回应？'][i])}));break
case 'workshop':
 draw('steps39','#344253','#fece8f','把一个练习产品带进第一次沟通。',deck(['需求访谈','产品演示','约定回访']),'岗位模拟 · 点选练习环节',()=>options(i=>answer(['上一次遇到这个问题时，你用什么办法处理？','只演示对方刚才提到的那个动作。','一周后再问，哪一步仍需要帮助？'][i])));break
default:return
}
const nav=document.createElement('div')
nav.className='tail39'
nav.innerHTML='<span>'+d.l+'</span><a href="project/'+k+'/index.html#content">查看项目资料 ↓</a>'
root.append(nav)
const previous=document.querySelector('.sequence')||document.querySelector('.exhibit')
previous.before(root)
const scene=document.createElement('details')
scene.className='illustration39'
scene.innerHTML='<summary>查看演示</summary>'
previous.before(scene);scene.append(previous)
scene.ontoggle=()=>{if(scene.open)window.dispatchEvent(new Event('resize'));else scene.querySelectorAll('video,audio').forEach(e=>e.pause())}
init()
if(k==='wind')scene.remove()
if(k==='wind')one('.pre39 small').textContent='小说　 /　 完稿待改'
if(k==='n5')document.querySelector('#nq')?.closest('.exercise')?.remove()
const jumpTo={
 listen:['project/verbs/index.html','翻动词卡'],jl:['jp.html#listen','听写对照'],cards:['jp.html#index','比较五款工具'],kanji:['project/kana/index.html','练习假名'],kana:['project/kanji/index.html','试认汉字'],verbs:['project/train/index.html','连线变形'],train:['project/verbs/index.html','回看动词'],n5:['project/language/index.html','安排练习'],star:['project/cards/index.html','再翻一张词卡'],language:['jp.html#dictation','开始听写'],
 wind:['novels.html#shelf','查看书架进度'],alch:['project/magic/index.html','对照另一种规则'],police:['project/studio/index.html','怎样检查时间线'],tarot:['project/detect/index.html','另一份占卜设定'],detect:['project/tarot/index.html','对照塔罗牌章节'],magic:['project/myth/index.html','查找文化母题'],stories:['novels.html#workshop','去修表铺读原段'],fiction:['novels.html#shelf','回到全部书目'],mckee:['novels.html#workshop','对照提包原段'],studio:['project/wind/index.html','看长篇候选稿'],myth:['project/magic/index.html','看学校构想'],holmes:['project/police/index.html','看推理连载档案'],
 campus:['venture.html#walk','参与租约讨论'],mirror:['design.html#cut','看穿搭细节'],bookplans:['linggan/index.html','实际抽词'],robot:['venture.html?resume=robot','试着记住称呼'],cardsbiz:['project/ecom/index.html','比较交付渠道'],culture:['project/meaning/index.html','从品质追问行为'],meaning:['project/culture/index.html','看文化载体'],leader:['project/table/index.html','换一种回应'],table:['mind.html','去做情商练习'],murder:['project/police/index.html','试推时间线'],onehundred:['project/transcript/index.html','复核资料的方法'],virtual:['project/life/index.html','看生活频道'],pitch:['project/ferry/index.html','看试镜片段'],business:['project/bookplans/index.html','从应用看计划'],routes:['project/workshop/index.html','开始模拟沟通'],ecom:['project/cardsbiz/index.html','看产品交付'],workshop:['project/sales/index.html','到销售岗位练习']
}
const [ref,label]=jumpTo[k]
const host=document.getElementById('related')
if(k==='stories'){
 const a=one('a')
 const change=()=>{const j=many('[data-option]').findIndex(x=>x.getAttribute('aria-pressed')==='true')
 a.href='novels.html?read='+j;a.textContent='继续读《'+(j?'大雨前收摊':'最后一扇借门')+'》 ↗'}
 change();root.addEventListener('click',change)
}
if(k==='myth')root.addEventListener('click',()=>{one('.dial39').style.rotate=(['水','变','行'].indexOf(one('em').textContent)*120)+'deg';one('em').style.rotate='-'+one('.dial39').style.rotate})
if(k==='kanji')one('.main39').setAttribute('lang','ja')
if(k==='police'){
 const plane=document.createElement('div');plane.className='package39';plane.setAttribute('aria-hidden','true');plane.innerHTML='<b>▣</b><i>寄出</i><i>抵达</i>';one('input').after(plane)
 const set=()=>plane.style.setProperty('--delay',one('input').value*9.3+'%')
 one('input').addEventListener('input',set);set()
}
if(k==='tarot'||k==='magic')root.addEventListener('click',()=>{root.dataset.chosen=String(many('button').indexOf(one('[aria-pressed=true]')))})
if(k==='pitch')one('input').step='1'
if(k==='onehundred'){
 many('.matrix39 i').forEach((el,i)=>el.textContent=i+1)
}
if(k==='robot'){
 const chip=one('.main39')
 root.addEventListener('click',()=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)chip.animate([{scale:'1 1'},{scale:'1 .72'},{scale:'1 1'}],{duration:280})})
}
if(k==='wind')one('input').setAttribute('aria-label','查看章节在全稿中的位置')
if(k==='cards'||k==='bookplans'){
 const img=one('.phone39');img.alt=k==='cards'?'语言词卡界面':'灵感应用界面'
 const media=img.parentElement
 media.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return
 const n=k==='cards'?count:many('button').indexOf(b)
 if(n>=0&&n<3)img.src='media/'+(k==='cards'?'cards':'linggan')+'-'+(n+1)+'.webp'
 })
}
// Keep the old artwork reachable after the evidence, with a direct way back to each vignette.
const evidence=document.getElementById('content')
if(scene.isConnected){
 evidence.after(scene)
 const stage=scene.querySelector('.exhibit')
 scene.querySelector('.jump')?.addEventListener('click',()=>{scene.open=false})
 document.querySelectorAll('.casebook button').forEach((b,j)=>b.onclick=()=>{
   scene.open=true
   scene.querySelectorAll('.step')[j]?.click()
   ;(stage||scene).scrollIntoView({block:'center'})
 })
}
// Additional experiments use only public project summaries or made-up examples.
const spreads={
 jl:'<b>会话拆句</b><span>从哪一段开始，听着就跟不上了？</span><div lang="ja">'+['朝、','駅で','友達に','会いました。'].map((s,i)=>btn(s+'<small>'+['何时','何处','和谁','做什么'][i]+'</small>')).join('')+'</div><output>点词组，按意思核对句子。</output>',
 kana:'<div aria-hidden="true"><big>あ<sub>1</sub></big><big>い<sub>2</sub></big><big>う<sub>3</sub></big><big>え<sub>4</sub></big><big>お<sub>5</sub></big></div>'+btn('模拟翻纸')+'<output>正面从左向右，先找到编号 1。</output>',
 n5:'<b>练习卷的长度</b><p>按题量对照，每格代表一道题。只显示卷面结构。</p>'+[67,91].map(n=>'<div><strong>'+n+' 题</strong><section>'+rep(n,()=>'<i></i>')+'</section></div>').join(''),
 language:'<small>用上面选的时间，完成一轮练习</small><div><a href="project/listen/index.html"></a><a href="project/verbs/index.html"></a></div><p>短一些也可以。先练听写，剩下的时间复习一个动词。</p>',
 star:'<small>滑卡手势试用　/　网页示意</small><div><b>★</b><span lang="ja">ほし</span></div>'+btn('← 还想再练')+btn('已经记住 →')+'<output>也可以左右滑动星星卡。</output>',
 wind:'<div><small>同一部作品的两种编排</small><section><b>42</b> 章候选稿</section></div><div><em>序章</em><em>6 个前篇</em><section><b>129</b> 章</section></div><p>稿本各自保留，不能把章数相加，也不能单凭章节编号判断两版情节的对应关系。</p>',
 alch:'<small>从规则到长篇</small><div>'+rep(8,i=>'<span>卷'+'一二三四五六七八'[i]+'</span>')+'</div><b>568 章细纲</b><p>细纲先铺开，正文回到第一章修订。读者在开头能否看清，召回神明会改变谁的生活？</p>',
 police:'<small>证据核对　/　自拟时间线</small><div><span>寄出</span><span>签收</span></div><b></b><p>一个签收时间，能证明的是包裹到了。寄件人在哪里，还得另找证据。</p>',
 tarot:'<small>从稿件中取出三个场景词</small><b>机械黎明</b><b>库房</b><b>黑街</b><span>故事里的莉莉，和预言之间还隔着什么？</span>',
 magic:'<small>设定练习　/　择一条校规，试写后果</small><div>'+btn('口传')+btn('授书')+'</div><output>知识由人保管，还是由书保管？</output>',
 detect:'<small>虚构通知　/　设定推演</small><blockquote>明天，你会收到第二条消息。</blockquote><div>'+btn('关闭提醒')+btn('等到明天')+'</div><output>如果没有第二条消息，预言还能成立吗？</output>',
 fiction:'<b>单独成书的世界</b><p>《AI时代的鲁滨逊漂流记》从孵化档案中单独列出。现在已有 20 章全本和试拍记录。</p>'+jump('work/robin/index.html','去看这本书'),
 studio:'<small>连续性检查　/　自拟片段</small><ol><li>雨夜　甲把钥匙藏在花盆下面。</li><li>清晨　乙直接从花盆下面拿出钥匙。</li></ol>'+btn('查看人物所知')+'<output>甲和乙的动作都说得通，中间还少了什么？</output>',
 holmes:'<small>资料来源　/　60 项</small><div><b>44<small>扫描与英文原著对照</small></b><b>16<small>AI 辅助中文译稿</small></b></div><p>找到相同的案名后，仍需分开核对版本、篇目和来源。辅助译稿单独标记。</p>',
 myth:'<b>查找同一母题的不同讲法</b><div>'+['洪水','变形','远行'].map(t=>'<em>'+t+'</em>').join('')+'</div><p>从故事里抽出一个动作，先找同题材料，再比较地区和讲述方式。借来的材料保留出处。</p>',
 bookplans:'<small>产品演示　/　带着三个词回到写作</small><section>'+rep(3,i=>'<img loading="lazy" src="media/linggan-'+(i+1)+'.webp" alt="灵感应用界面 '+(i+1)+'">')+'</section>'+jump('linggan/index.html','打开灵感，亲手写一句'),
 meaning:'<small>在访谈里追问一件具体的事</small><div>“<b>信</b>”</div><blockquote></blockquote><p>保留一个行动、一句话和当时的选择，再看有没有反例。</p>',
 leader:'<b>同一句临时要求，两种说法</b><div><span>“今晚一起交吧。”</span><span>“我尽量。”</span></div>'+btn('改成清楚的约定')+'<output>练习示例。对方现在知道你能做到哪一步吗？</output>',
 murder:'<small>证词交换　/　自拟线索</small><div><i>雨夜</i><b>一把伞</b><i>清晨</i></div>'+btn('把三人的话放在一起')+'<output>打烊和天亮之间，谁在什么时间见过这把伞？</output>',
 virtual:'<small>试读台词　/　插入停顿</small><blockquote>你是不是<span></span>又没听我说话？</blockquote><label>停顿长度　'+range(8,3)+'</label><output></output>',
 onehundred:'<b>从一条记录到一篇非虚构</b><section><strong>发生了什么</strong><p>先找一份能回查的原始资料，确认发生的时间、地点和在场者。</p></section><section><strong>这个人怎么想</strong><p>区分亲口陈述和旁人的解释。不能核实时，先把这一行留白。</p></section>',
 routes:'<small>验证路径练习　/　把时间分给两类工作</small><label>一周只有十小时，可以给制作留几小时？'+range(10,6)+'</label><div><b></b><b></b></div><output></output>',
 workshop:'<small>岗位练习　/　第一次回访</small><p>“上次试用后，你又打开过这个产品吗？”</p><div>'+btn('用过一次')+btn('没来得及')+'</div><output>对方的回答，会改变你的下一句。</output>'
}
if(spreads[k]){
 const sheet=document.createElement('section')
 sheet.className='workbook39';sheet.innerHTML=spreads[k]
 evidence.prepend(sheet)
 const find=s=>sheet.querySelector(s),title=()=>one('[aria-pressed=true]')?.textContent||'信'
 const react=fn=>sheet.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{find('output').textContent=fn(i,b)})
 const link=fn=>{root.addEventListener('input',fn);root.addEventListener('click',fn);fn()}
 const slide=fn=>{const r=find('input');r.oninput=()=>find('output').textContent=fn(+r.value);r.oninput()}
 let flip=false
 switch(k){
 case 'jl':react((i,b)=>{sheet.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',t===b));return ['早上　あさ','在车站　えきで','和朋友　ともだちに','见面了　あいました'][i]});break
 case 'kana':react(()=>{flip=!flip;find('div').classList.toggle('inverse',flip);sheet.querySelectorAll('big').forEach((b,i)=>b.firstChild.nodeValue=(flip?'aiueo':'あいうえお')[i]);return flip?'反面把 1 排到右侧，翻纸后两面才会重合。':'正面从左向右，先找到编号 1。'});break
 case 'language':link(()=>{const t=(+one('input').value+1)*5;find('a').textContent='听写　'+Math.ceil(t/2)+' 分钟 ↗';find('a+a').textContent='核对　'+Math.floor(t/2)+' 分钟 ↗'});break
 case 'star':{let start=0;let card=find('div');react(i=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)card.animate([{transform:'none'},{transform:'translateX('+(i?1:-1)*54+'px) rotate('+(i?9:-9)+'deg)',opacity:.25},{transform:'none'}],{duration:460});return i?'星　ほし　·　右划标记为已记住。':'星　ほし　·　左划留待复习。'});card.onpointerdown=e=>{start=e.clientX;card.setPointerCapture(e.pointerId)};card.onpointerup=e=>{const x=e.clientX-start;if(Math.abs(x)>20)sheet.querySelectorAll('button')[+(x>0)].click()};break}
 case 'wind':link(()=>sheet.dataset.edition=one('[data-option="1"]').getAttribute('aria-pressed'));break
 case 'police':link(()=>{const n=+one('input').value;find('b').textContent=n?'两次记录相差 '+n+' 天':'两条记录落在同一天';find('div').style.setProperty('--gap',n*7+'%')});break
 case 'tarot':link(()=>sheet.querySelectorAll('b').forEach(b=>b.classList.toggle('highlight',title()===b.textContent)));break
 case 'magic':react(i=>i?'如果书被带出学校，没有老师还能学会吗？':'老师失声时，学生如何接着学下去？');break
 case 'detect':react(i=>i?'第二天，屏幕空白。是预测错了，还是发消息的人失约了？':'消息被拦截了。发出和收到，哪个才算预言应验？');break
 case 'studio':react(()=>{flip=!flip;find('ol').classList.toggle('gap',flip);return flip?'乙是怎么知道钥匙位置的？先回查目击、转述或人物原先的习惯。':'甲和乙的动作都说得通，中间还少了什么？'});break
 case 'myth':link(()=>sheet.querySelectorAll('em').forEach(b=>b.classList.toggle('highlight',title()===b.textContent)));break
 case 'meaning':link(()=>{find('b').textContent=title();find('blockquote').textContent=one('output').textContent.replace('访谈示例　','')});break
 case 'leader':react((i,b)=>{flip=!flip;find('span+span').textContent=flip?'“今晚交校对稿，明早补排版，可以吗？”':'“我尽量。”';b.textContent=flip?'回看原话':'改成清楚的约定';return flip?'分别确认时间和交付内容，给对方留下回应的机会。':'练习示例。对方现在知道你能做到哪一步吗？'});break
 case 'murder':react((i,b)=>{flip=!flip;many('details').forEach(d=>d.open=flip);b.textContent=flip?'收起证词':'把三人的话放在一起';return flip?'店员说门口有伞，司机只见到空手的乘客，邻居捡到干伞。三个人说的是同一把吗？':'打烊和天亮之间，谁见过这把伞？'});break
 case 'virtual':slide(n=>{find('span').style.width=n*.33+'em';return n?'试着停 '+(n/4).toFixed(2)+' 秒。重心会落在后半句吗？':'连续读完，不在句中停顿。'});break
 case 'routes':slide(n=>{find('div').style.setProperty('--hours',n*10+'%');find('b').textContent='制作 '+n+' h';find('b+b').textContent='沟通 '+(10-n)+' h';return n==10?'没有留出沟通时间，怎样知道样品是否有用？':!n?'还没有时间制作样品，先用访谈找出具体困难。':'制作和沟通的时间都已保留。这只是时间安排示例。'});break
 case 'workshop':react(i=>i?'“当时是什么打断了你？你原本打算用它做什么？”':'“你用它完成了哪一步？能从那里带我走一遍吗？”');break
 }
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const see=new IntersectionObserver(rows=>rows.forEach(row=>{if(row.isIntersecting){see.unobserve(sheet);[...sheet.children].forEach((part,i)=>part.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:480,delay:Math.min(i,5)*58,fill:'backwards',easing:'ease-out'}))}}),{threshold:.18})
 see.observe(sheet)
 }
}

// The scroll continues from the active object. Keep the old playable scenes, without a second hero.
const keyColor=root.style.getPropertyValue('--bg')
const main=evidence.parentElement
document.body.classList.add('leaf39')
document.body.style.setProperty('--press39',keyColor)
document.body.style.setProperty('--mark39',root.style.getPropertyValue('--accent'))
const get=s=>evidence.querySelector(s),all=s=>Array.from(evidence.querySelectorAll(s))
const finish={
 listen:'锁屏后也能接着听',jl:'慢一点，把整句听清',cards:'先想起来，再看答案',kanji:'把字放回词里',kana:'裁开前再对一遍',verbs:'把不熟的词留给下一轮',train:'再换一个时间说',n5:'下一题，从错处开始',language:'为下一轮留五分钟',star:'把手势带进词卡',
 wind:'两份稿本，分别审改',alch:'召回之后，谁先失去神明？',police:'从签收记录回到人物所知',tarot:'预言在断联处停下',stories:'再看一次提包的位置',magic:'谁有资格传授本领？',detect:'从一条消息到一套规则',fiction:'保留构想，也记录停笔',studio:'回到前文找出信息差',mckee:'从动作回看对白',holmes:'循着编号找回原文',myth:'同一母题，还有别的讲法',
 bookplans:'三个词之后，愿不愿意回来？',robot:'纠正一次，再见面时呢？',mirror:'把衣服放进生活场合',cardsbiz:'检查信封里的那句话',campus:'从书店的案例走回街区',meaning:'同一件事，谁有不同看法？',leader:'回到约定的那一刻',table:'把座位让给另一方',murder:'一件物品，三份证词',virtual:'让对方有开口的时间',onehundred:'让当事人保留自己的说法',pitch:'把工时还原成镜头',routes:'从一条路径开始验证',ecom:'样品还没有上架',business:'每多交付一件，能留下多少？',culture:'找出与口号不一致的地方',workshop:'把答案带回岗位练习'}
const labels={
 listen:'切换随身听实机画面',jl:'看慢读拆句图',cards:'看词卡界面',kanji:'看识字界面',kana:'对照纸卡图',verbs:'看词卡设置',train:'切换变形界面',n5:'查看选卷方式',language:'展开学习日程',star:'查看日夜配色',
 alch:'查看炼制过程图',police:'查看时序示意',tarot:'展开场景牌',stories:'回看场景物件',magic:'查看校园设想',detect:'展开占卜设定',fiction:'打开题材索引',studio:'查看写作工作流',mckee:'看分镜拆解',holmes:'查阅案卷图示',myth:'打开故事地图',
 bookplans:'对照产品规划',robot:'查看性格设想',mirror:'换一组造型',cardsbiz:'打开寄语卡',campus:'回到书店街景',meaning:'查阅访谈图解',leader:'再看三日安排',table:'翻开情境牌',murder:'交换人物线索',virtual:'查看栏目草图',onehundred:'对照案例归类',pitch:'打开制作示意',routes:'对照路径',ecom:'查看交付路径',business:'查看模式图',culture:'看团队观察图',workshop:'查看训练图解'}
const next=document.createElement('a');next.className='next39';next.href=ref;next.textContent=label+' ↗'
const rec=get('.recordText')
const note=document.createElement('div');note.className='note39'
const title=document.createElement('strong');title.textContent=finish[k];note.append(title)
if(rec){
 const original=rec.querySelector('section p')
 if(original&&!['wind','fiction','magic','holmes','kana','alch'].includes(k))note.append(original)
 const follow=rec.querySelector('aside p')
 if(follow){const line=document.createElement('small');line.textContent='待验证　'+follow.textContent;note.append(line)}
 rec.remove()
}
const work=get('.workbook39')
if(work){
 const wide=['n5','alch','kana','police','tarot','bookplans','meaning','onehundred','routes','virtual','wind','holmes'].includes(k)
 evidence.classList.add(wide?'book39':'pairEnd39')
 if(['jl','star','myth','fiction','routes','onehundred','detect','bookplans','leader'].includes(k))evidence.classList.add('invert39')
 if(k==='wind'){title.textContent='两种编排分别保留，均待审改。';work.lastElementChild.replaceWith(note);note.append(next)}
 else if(k==='bookplans'){work.lastElementChild.remove();work.after(note);note.append(next)}
 else if(k==='fiction'){note.firstElementChild.textContent='《人类曾拥有夜晚》仍在孵化';note.insertAdjacentHTML('beforeend','<p>《灾难维修局》《我在神明世界拆神迹》已停止推进，保留题名和状态。</p>');work.after(note);note.append(next)}
 else {work.after(note);note.append(next)}
}else if(get('.app')){
 const app=get('.app'),desc=get('#desc'),toy=get('#toy'),shot=get('#phone')
 const old=main.querySelector('.lesson')
 old?.remove()
 note.append(next)
 desc.querySelector('h3').textContent=finish[k]
 note.firstElementChild.remove()
 const credit=get('.credits'),right=document.createElement('details');right.className='use39';right.innerHTML='<summary>界面、语音与资料来源</summary>';credit.replaceWith(right);right.append(credit)
 const pos={listen:[desc,shot,toy],cards:[toy,shot,desc],kanji:[shot,toy,desc],verbs:[shot,desc,toy],train:[toy,desc,shot]}
 app.append(...pos[k]);desc.append(next)
 if(k==='listen')toy.insertAdjacentHTML('afterbegin','<div aria-hidden="true" class="fade39">'+rep(48,i=>'<i style="height:'+(10+Math.abs(Math.sin(i*8)*Math.cos(i/9))*87)+'%"></i>')+'</div>')
 if(k==='cards')toy.insertAdjacentHTML('afterbegin','<big>？</big>')
 if(k==='kanji')toy.insertAdjacentHTML('afterbegin','<div class="today39"><i>今</i><i>日</i></div>')
 if(k==='verbs')toy.insertAdjacentHTML('afterbegin','<div lang="ja" class="suffix39">書<em>きます</em> ⟶ 書<em>？</em></div>')
 if(k==='train')toy.insertAdjacentHTML('afterbegin','<div lang="ja" class="tense39"><span>今日</span>⟵<span>昨日</span></div>')
 toy.addEventListener('click',e=>{
 if(!e.target.closest('.choice'))return
 const ok=get('#feedback').textContent.startsWith('答对')
 toy.dataset.ruling=ok?'yes':'no'
 const found={listen:'あさごはん　／　ちょうしょく',cards:'どこ　／　询问位置',kanji:'今日　／　きょう',verbs:'書く　／　かく',train:'静かでした　／　过去式'}
 if(ok)get('#feedback').textContent='答对了。'+found[k]
 if(k==='verbs')get('.suffix39 em:last-child').textContent=ok?'く':'？'
 if(k==='cards')get('#toy big').textContent=ok?'哪里':'？'
 })
}else{
 if(['mirror','stories','mckee','campus','robot','pitch','business'].includes(k))evidence.append(note)
 else evidence.prepend(note)
 note.append(next)
 if(['pitch','cardsbiz','business','ecom'].includes(k)){
  const bench=get('.bench'),meter=document.createElement('div')
  meter.className='measure39';meter.setAttribute('aria-hidden','true');bench.querySelector('output').before(meter)
  const drawMeter=()=>{
   const [n,t,r]=all('.bench input').map(e=>+e.value)
   if(k==='pitch'){meter.innerHTML=rep(n,i=>'<i>'+String(i+1).padStart(2,0)+'</i>');meter.style.setProperty('--ratio',t/(t+r)*100+'%')}
   if(k==='business'){meter.innerHTML='<span>收入　'+n+' 元</span><span>变动成本　'+t+' 元</span><b>每件贡献　'+(n-t)+' 元</b>';meter.style.setProperty('--price',n/120*100+'%');meter.style.setProperty('--cost',t/120*100+'%')}
   if(k==='ecom'){meter.innerHTML=rep(12,i=>'<i></i>');meter.style.setProperty('--pack',n>t?Math.min(100,(n-t)*12/r*100)+'%':0);meter.title='按 12 件样品估算覆盖的比例'}
   if(k==='cardsbiz')meter.textContent='寄给　'+get('.bench select').value+'　　　✉'
  }
  bench.addEventListener('input',drawMeter);drawMeter()
  if(k==='ecom'){get('.bench h3').textContent='寄出 12 件样品，能覆盖多少开支？';meter.insertAdjacentHTML('afterend','<p class="quota39"></p>');const labelCost=()=>{const [a,b,c]=all('.bench input').map(e=>+e.value);get('.quota39').textContent='按 12 件试算，扣除变动成本后剩 '+((a-b)*12)+' 元，固定开支 '+c+' 元。'};bench.addEventListener('input',labelCost);labelCost()}
  if(k==='business')get('.bench h3').textContent='每一件的收入，怎样覆盖成本？'
 }
 if(k==='stories'){
 const act=get('#readChoice')
 if(act)root.addEventListener('click',e=>{const t=e.target.closest('[data-option]');if(t)act.querySelectorAll('button')[+t.dataset.option]?.click()})
 }
}
if(scene.isConnected){
 const s=scene.querySelector('summary');s.textContent=labels[k]||'看项目图解'
 // Native details retain the scene controls. No post-scroll entrance strip.
 main.append(scene)
}
const returnURL=document.querySelector('a.upstream')?.getAttribute('href')
const familyLink=host.querySelector('.family a')
if(familyLink&&returnURL)familyLink.href=returnURL
const shortcuts=[...host.querySelectorAll('a')].filter(a=>a!==familyLink&&a.getAttribute('href')!==ref&&!a.href.includes('archive/index.html'))
const destinations=shortcuts.map(a=>[a.getAttribute('href'),a.querySelector('h2')?.textContent||a.textContent])
const related=document.createElement('details')
related.className='routes39'
related.innerHTML='<summary>相关项目</summary><div>'+destinations.map(([h,t])=>'<a href="'+h+'">'+t.replace('　↗','')+' ↗</a>').join('')+'</div>'
if(familyLink){host.replaceChildren(familyLink);if(destinations.length)host.append(related)}
else host.replaceChildren(related)
if(scene.isConnected)host.prepend(scene)
if(get('.use39'))host.prepend(get('.use39'))
main.append(host)

root.dataset.ready='1'
})()
