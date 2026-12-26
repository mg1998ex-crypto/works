;(()=>{
const id=document.body.dataset.experiment
const panel=document.createElement('section')
panel.className='micro m-'+id
const $=s=>panel.querySelector(s),all=s=>Array.from(panel.querySelectorAll(s))
const layout=(label,title,body)=>{
 panel.innerHTML='<div><small>交互示例　 /　 '+label+'</small><h2>'+title+'</h2></div><div class="trial">'+body+'<output aria-live="polite"></output></div>'
}
const response=text=>$('output').textContent=text
function bind(fn){
 all('button').forEach((b,i)=>b.onclick=()=>{
  all('button').forEach(o=>o.setAttribute('aria-pressed',o===b))
  fn(i,b)
 })
}
function rows(labels){return labels.split('|').map((s,i)=>'<button><small>0'+(i+1)+'</small> '+s+'</button>').join('')}
function dial(title,label,min,max,fn){
 layout(label,title,'<strong></strong><input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" value="'+min+'">')
 const slider=$('input')
 slider.oninput=()=>{const n=Number(slider.value);panel.style.setProperty('--level',(n-min)/(max-min));const [value,summary]=fn(n);$('strong').textContent=value;response(summary)}
 slider.oninput()
}
function checklist(title,words,done){
 const a=words.split('|')
 layout('逐项核对',title,a.map(s=>'<label><input type="checkbox"> '+s+'</label>').join('')+'<progress aria-label="核对进度" max="'+a.length+'" value="0"></progress>')
 panel.onchange=()=>{const n=all('input:checked').length;$('progress').value=n;response(n===a.length?done:'还需核对 '+(a.length-n)+' 项。')}
 panel.onchange()
}
function route(label,title,choices,answers,context=''){
 layout(label,title,'<p>'+context+'</p><div class="answers">'+rows(choices)+'</div>')
 bind(i=>response(answers[i]));response(answers[0]);$('button').setAttribute('aria-pressed','true')
}
switch(id){
case 'ai':
 checklist('暂停工作前，留下什么？','这一轮确认过的成品|接手时应打开的版本|还需要我判断的问题','交接信息已齐。下一次先打开同一版本，再继续未决事项。');break
case 'brain':
 layout('把一条意见放回原处','“这一章先别动。”','<div class="pockets">'+rows('长期偏好|当前项目')+'</div>')
 bind(i=>response(i?'留在这本书的修订记录里。切到别的书时不带过去。':'这条意见只说了这一章。给所有作品套用，会误停其他修订。'));response('选一个存放位置。');break
case 'review':
 layout('跨日接续','今天的返工，明天接哪一项？','<article><s>已修正原型里的错字</s><p>待确认　·　听写后能否原位继续？</p><button>转入明天的复测</button></article>')
 $('button').onclick=()=>{$('article').hidden=true;response('明日第一项　/　暂停听写，打开词卡，返回后核对播放进度。')};break
case 'clock':
 dial('几点触发这一轮？','定时模拟',0,23,n=>[String(n).padStart(2,'0')+':00','每天 '+n+' 点发出唤醒信号。实际执行要等后续任务反馈。此处不创建定时任务。']);break
case 'h3':
 layout('核对本地原片','停在一个字形上。','<video src="media/h3.mp4" controls playsinline preload="metadata" poster="media/h3.webp"></video><div>'+rows('开头|中段|结尾')+'</div>')
 bind(i=>{const v=$('video');v.pause();v.currentTime=[0,2.5,5][i];response('已定位至 '+v.currentTime.toFixed(1)+' 秒。')});break
case 'models':
 layout('按证据层级拆解','三条路线，走到了哪里？','<details open><summary>MLX　／　运行</summary>本机已生成并核对过视频。</details><details><summary>pi-H3　／　适配</summary>现有四步适配器文件。持有文件不能说明完成了训练。</details><details><summary>自行蒸馏　／　学习</summary>仍在探索教师与学生模型的训练方法，尚无自训成果可展示。</details>');break
case 'workflows':
 layout('路径演示','接通一条本地工作流。','<select aria-label="选择创作任务"><option>图像节点</option><option>配乐创作</option><option>语音转写</option></select><span> → </span><b></b>')
 $('select').onchange=()=>{const n=$('select').selectedIndex;$('b').textContent=['ComfyUI','ACE-Step','转写工具'][n];response(['核对模型目录和节点读取的具体文件。','模型资源与生成作品分开管理。','逐段保留时间坐标，方便回听。'][n])};$('select').onchange();break
case 'pm':checklist('怎样验收“继续听”？','暂停后记录时间点|打开相关的动词词卡|返回后不自动播放|按继续，从同一位置开始','这四步给出了可以复测的验收条件。');break
case 'marketing':route('受众切换','同一款听写工具，两句介绍。','通勤者|桌边听写的人',['屏幕锁上以后，也能反复听刚才那组词。','笔不用放下，给刚听完的句子留一点书写时间。'],'点击受众，改写海报上的一句话。');break
case 'sales':route('沟通批注','“再考虑一下。”','已知|还不清楚|跟进草稿',['客户尚未决定。','价格、时间还是使用方式？都还没有证据。','您想先看一次实际操作，还是先了解使用条件？'],'点选批注，检查一次跟进。');break
case 'sop':checklist('一篇案例够清楚吗？','写明要准备的输入|列出工具|拆开操作步骤|给出实际输出|写明怎样核验','可以交给下一位读者试做。仍需实际复跑。');break
case 'manage':
 layout('今日排序练习','哪件事先做？','<ol>'+['核对小说修订','日语听写','整理研究材料'].map(t=>'<li><button>'+t+'</button></li>').join('')+'</ol>')
 all('button').forEach(b=>b.onclick=()=>{$('ol').prepend(b.parentElement);b.focus({preventScroll:true});response('主线　/　'+b.textContent)});response('点击一项，将它移到最前面。');break
case 'notes':
 layout('便笺归档练习','把纸片分成待查和待做。','<div class="stickies">'+['访谈提纲','书店选址','游戏机制','平台观察'].map(s=>'<button>'+s+'</button>').join('')+'</div>')
 function recount(){response('待查 '+all('button:not([aria-pressed=true])').length+'　 /　 已转待做 '+all('button[aria-pressed=true]').length+'　 ·　 点击切换')}
 all('button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');recount()});recount();break
case 'radar':route('情报扫描','“新模型更快了。”','找源头|看改变|留一项实测',['先定位官方发布说明与测试条件。','区分推理步数变化与整段生成耗时。','保留同一输入、尺寸与设备，把加载时间也记下来。'],'把一句未经核对的消息，变成下一次研究任务。');break
case 'eq':route('自编对话','“这次我不想再讲了。”','接着问|留一点空间',['“可是为什么？”可能让对方觉得需要继续解释。','“好，等你想说时我们再聊。”尊重刚刚表达的边界。'],'两种回应，试着比较各自给对方留下的选择。');break
case 'feel':dial('给“不舒服”找一个近义词。','三种感受',0,2,n=>[['失望','委屈','忐忑'][n],['我原本期待的事没有发生。','我的付出好像没有被公平地看待。','我还不知道下一步会怎样。'][n]+'　↔　移动滑块比较措辞。']);break
case 'ice':dial('沿着冰山往下看。','换一个提问层次',0,2,n=>[['水面 · 行为','水下 · 感受','深处 · 期待'][n],['我把写好的消息又删掉了。','当时在犹豫什么？也许有一点紧张。','我希望自己的想法能被认真听完。'][n]]);break
case 'mentor':
 layout('倾听后的停顿','给对方五秒钟。','<button>开始留白</button><progress value="0" max="5" aria-label="留白时间"></progress>')
 $('button').onclick=()=>{let n=0;$('button').disabled=true;response('先别急着接话。');$('progress').value=0;const timer=setInterval(()=>{$('progress').value=++n;if(n===5){clearInterval(timer);response('再问一句，你现在最想让我听到的是什么？');$('button').disabled=false}},1000)};break
case 'learning':
 layout('回忆练习','把词放回一句话。','<p lang="ja">手紙を ＿＿＿。</p><button>翻面核对</button>')
 $('button').onclick=()=>{const back=$('button').textContent==='翻面核对';$('p').textContent=back?'手紙を 書きます。':'手紙を ＿＿＿。';$('button').textContent=back?'遮住重试':'翻面核对';response(back?'核对后，试着把「信」换成「日记」。':'只看前半句，回忆刚刚出现的动词。')};break
case 'mind':route('解释视角','为什么有人只来一次？','经济|心理|组织',['再次参与的时间、路程与费用有多高？','第一次体验中，有没有让人愿意继续的反馈？','结束时有人讲清下一次的时间和安排吗？'],'以微型大学区的一堂书店课为例。');break
case 'transcript':dial('从结论退回到原话。','自编时间轴',0,2,n=>[['00:00','00:08','00:16'][n],['“我把第一遍听到的内容写了下来。”','“第二遍发现自己漏了句尾。”','“所以这一次，我把停顿留在了句子后面。”'][n]+'　·　示意文本，非课程引文。']);break
case 'world':
 layout('指标与来源','同一条新闻，换个观察口径。','<select aria-label="数据口径"><option>总量</option><option>人均</option><option>同比</option></select> × <select aria-label="来源"><option>原始统计</option><option>媒体报道</option></select>')
 panel.onchange=()=>{const [a,b]=all('select');response(['范围是否一致？','人口基准是否同一年？','基期有没有异常波动？'][a.selectedIndex]+'　'+['查看发布机构的口径说明。','追溯引用出处，再与原表核对。'][b.selectedIndex])};panel.onchange();break
case 'travel':
 dial('今天想走多慢？','出行节奏',1,3,n=>[['留白','适中','紧凑'][n-1],['只去河边散步。','河边散步 → 旧书店。','河边散步 → 旧书店 → 傍晚市集。'][n-1]+'　行程示意，不含真实预订。']);break
case 'bugs':
 layout('观察示例','先记下亲眼看见的。','<p>“它沿着叶脉走了两次，大概在找朋友。”</p>'+rows('走了两次|在找朋友'))
 bind(i=>response(i?'这是一个猜想，可以另写在问题栏里。':'这是可以直接记录的动作与次数。'));response('哪一句可以放进观察日记的事实栏？');break
case 'linggan':route('第二次联想','如果把三个词的顺序反过来？','从物件开始|从事件开始',['一把伞留在站牌下，伞柄上系了一张小纸条。','有人写下一句告别，把它留在公交站最显眼的那把伞上。'],'雨伞　·　公交站　·　留言');break
}
if(document.querySelector('.exhibit'))document.querySelector('.exhibit').after(panel)
else document.querySelector('.finale').before(panel)
panel.addEventListener('play',e=>{for(const other of document.querySelectorAll('video,audio'))if(other!==e.target)other.pause()},true)
document.addEventListener('play',e=>{if(!panel.contains(e.target))$('video')?.pause()},true)
})()
;(()=>{
 const k=document.body.dataset.experiment
 const stage=document.querySelector('.exhibit'),micro=document.querySelector('.micro')
 const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
 if(!stage){
  const go=document.querySelector('.cover-content .primary')
  if(k==='ai'){
   const movie=document.querySelector('#movie video')
   go.addEventListener('click',()=>movie.play().catch(()=>{}))
  }else{
   const lineup=document.createElement('div')
   lineup.className='teaserWords'
   go.before(lineup)
   const cards=document.querySelector('.word-draw')
   const show=()=>{lineup.replaceChildren(...[...cards.children].map(card=>{const b=document.createElement('b');b.textContent=card.textContent;return b}))}
   new MutationObserver(show).observe(cards,{childList:true,subtree:true,characterData:true})
   show()
   const deal=document.createElement('button')
   deal.className='secondary';deal.textContent='换一组词 ↻';deal.onclick=()=>document.querySelector('#redraw').click()
   go.after(deal)
  }
  return
 }
 stage.before(micro)
 const intro=micro.firstElementChild,trial=micro.querySelector('.trial'),cfg=editions[k]
 const h=document.createElement('h1'),label=document.createElement('a')
 h.textContent=current.n;intro.prepend(h)
 label.textContent=rooms[homeOf[k]][0]+'　/　'+stageOf(k);label.href=roomUrl(homeOf[k]);label.className='microPath'
 h.before(label)
 const old=stage.querySelector('h1'),sub=document.createElement('h2')
 sub.textContent=cfg?cfg.label:'实验影像记录';sub.className='illustrationTitle';old.replaceWith(sub)
 const lead=document.createElement('div')
 lead.className='instrument'
 lead.setAttribute('aria-hidden','true')
 if(cfg){
  const redraw=i=>{
   lead.innerHTML=drawing(k,cfg.obj,i,cfg.opts[i]).replace(/id="/g,'id="cue-').replace(/url\(#/g,'url(#cue-')
   if(!reduced())lead.firstElementChild.animate([{transform:'translateY(6px) scale(.97)'},{transform:'none'}],{duration:330})
  }
  redraw(0)
  const operation=ev=>{
    const el=ev.target.closest('button,summary,select,input')
    if(!el)return
    let index=Array.from(trial.querySelectorAll(el.tagName)).indexOf(el)
    if(el.type==='range')index=Math.round(2*(el.value-el.min)/(el.max-el.min))
    if(el.tagName==='SELECT')index=el.selectedIndex
    redraw(Math.abs(index)%3)
  }
  trial.addEventListener('click',operation)
  trial.addEventListener('change',operation)
  micro.insertBefore(lead,trial)
 }
 const first=trial.querySelector('input[type=range]')
 if(k==='clock'){
  const base=document.querySelector('.bench input'),bench=base.closest('.bench')
  const stamp=document.createElement('p')
  stamp.className='runSchedule';trial.append(stamp)
  const refresh=()=>{
   const hour=Number(first.value)
   for(const dial of [lead,stage]){
    const hand=dial.querySelector('.subject path[d="M320 305V158"]')
    const minutes=dial.querySelector('.subject path[d="M320 327V100"]')
    hand?.parentElement.setAttribute('transform','rotate('+(hour%12)*30+' 320 280)')
    minutes?.parentElement.setAttribute('transform','rotate(0 320 280)')
   }
   const gap=Number(bench.querySelector('select').value)
   stamp.textContent='接下来四次　'+Array.from({length:4},(_,j)=>hour+gap*j).map(n=>['','明日 ','后日 '][Math.floor(n/24)]+String(n%24).padStart(2,'0')+':00').join(' → ')
   bench.querySelector('output').textContent='每隔 '+gap+' 小时触发一次。'+stamp.textContent
  }
  const sync=()=>{base.value=first.value;refresh()}
  first.addEventListener('input',sync)
  trial.addEventListener('click',refresh);trial.addEventListener('change',refresh)
  bench.addEventListener('input',()=>{first.value=base.value;first.oninput();refresh()})
  new MutationObserver(refresh).observe(stage.querySelector('.cutout'),{childList:true})
  first.value=base.value;first.oninput();refresh()
 }
 if(k==='travel'){
  const pace=document.querySelector('#pace')
  const sync=()=>pace.children[first.value==='3'?1:0].click()
  first.addEventListener('input',sync)
  sync()
 }
 if(['models','workflows','bugs','pm','sales','marketing','brain','sop','learning','review','eq','mind','radar','feel','ice','transcript','world'].includes(k)){
  const indicators=stage.querySelectorAll('.dialpad button')
  const correspondence={mind:[1,0,2],feel:[1,0,2],bugs:[2,1],brain:[1,2],eq:[1,2],review:[2],pm:[0,1,1,2],sop:[0,0,1,1,2]}
  trial.addEventListener('click',ev=>{
   const action=ev.target.closest('button,summary,input[type=checkbox],select')
   if(!action||action.matches('select'))return
   const n=Array.from(trial.querySelectorAll(action.tagName)).indexOf(action)
   indicators[correspondence[k]?.[n]??n]?.click()
  })
  trial.addEventListener('input',e=>{
   const n=e.target.tagName==='SELECT'?e.target.selectedIndex:Number(e.target.value)
   if(Number.isInteger(n))indicators[correspondence[k]?.[n]??n]?.click()
  })
 }
 if(k==='manage'){
   const fields=document.querySelectorAll('.bench input')
   trial.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>{
    fields.forEach((f,j)=>f.value=i===j?4:1)
    fields[0].dispatchEvent(new Event('input',{bubbles:true}))
    trial.querySelector('output').textContent='主线　/　'+b.textContent+'。示例按主线 4 小时，其余各 1 小时安排。下方可调整。'
   }))
 }
 if(k==='notes')lead.style.rotate='-7deg'
 if(k==='transcript'){
  const wave=document.createElement('div');wave.className='soundmark'
  wave.innerHTML=Array.from({length:80},(_,x)=>'<b style="height:'+Math.floor(20+Math.sin(x*.3)**2*(31+Math.cos(x*12.8)**2*48))+'%"></b>').join('')
  first.before(wave)
 }
 if(k==='mentor')micro.addEventListener('click',e=>{
  if(e.target.tagName==='BUTTON'&&!reduced())lead.animate([{scale:.7},{scale:1.05},{scale:.7}],{duration:5000})
 })
 stage.querySelectorAll('.casebook button').forEach(b=>b.addEventListener('click',()=>micro.scrollIntoView()))
 document.querySelectorAll('.casebook button').forEach(b=>b.addEventListener('click',()=>micro.scrollIntoView({behavior:'instant'})))
})()
;(()=>{
const id=document.body.dataset.experiment, $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)),lead=$('.micro'),trial=lead.querySelector('.trial'),one=s=>trial.querySelector(s),all=s=>Array.from(trial.querySelectorAll(s)),soft=matchMedia('(prefers-reduced-motion:reduce)')
const place=(el,html,where='beforeend')=>el.insertAdjacentHTML(where,html)
const refresh=(fn,el=trial)=>{fn();for(const type of ['click','input','change'])el.addEventListener(type,()=>queueMicrotask(fn))}
const chosen=()=>Math.max(0,all('button').indexOf(one('[aria-pressed=true]')))
const engage=(el,dx=0,dy=12)=>{if(!soft.matches)el.animate([{translate:dx+'px '+dy+'px',opacity:.4},{translate:'0 0',opacity:1}],{duration:380,easing:'ease-out'})}
const set=(el,text)=>{if(el.textContent!==text){el.textContent=text;engage(el)}}
const stage=$('.exhibit'), art=$('.instrument')
if(stage){
 const data=editions[id]
 if(data&&art){
  const fly=document.createElement('details')
  fly.className='marginal';fly.innerHTML='<summary>'+data.label+' · 补充图解</summary><dl>'+data.opts.map((s,i)=>'<dt>'+s+'</dt><dd>'+data.desc[i]+'</dd>').join('')+'</dl>'
  trial.after(fly)
  let carry=document.createElement('div')
  carry.className='tabsheet'
  trial.replaceWith(carry);carry.append(trial,fly)
  $$('.casebook button').forEach((b,i)=>b.addEventListener('click',()=>{
   fly.open=true
   Array.from(fly.querySelectorAll('dt')).forEach((s,j)=>s.classList.toggle('selected',i===j))
   fly.querySelector('summary').focus({preventScroll:true});fly.scrollIntoView({block:'center',behavior:'instant'})
  }))
 }
 stage.hidden=true
}
const pane=document.createElement('section');pane.className='t9 t-'+id;lead.after(pane)
const draw=h=>pane.innerHTML=h
const b=(text,name='action')=>'<button class="'+name+'">'+text+'</button>'
const metric=(list)=>'<ol>'+list.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
const tickmarks=n=>Array.from({length:n},(_,i)=>'<i style="--i:'+i+'"></i>').join('')
const link=(url,text)=>'<a href="'+url+'">'+text+' ↗</a>'
switch(id){
case 'ai':{
 const v=$('#movie video')
 v.preload='metadata'
 const frames=document.createElement('div')
 frames.className='filmmarkers'
 frames.innerHTML='<p>挑一处细看　／　操作录屏与生成片段</p>'+[0,10,20,30,40,48].map(t=>'<button data-cue="'+t+'">00:'+String(t).padStart(2,'0')+'</button>').join('')+'<progress max="51" value="0" aria-label="演示进度"></progress>'
 $('#movie>div').append(frames)
 frames.querySelectorAll('button').forEach(e=>e.onclick=()=>{v.currentTime=+e.dataset.cue;v.play().catch(()=>{frames.querySelector('p').textContent='请点击画面内的播放键。'})})
 v.ontimeupdate=()=>{frames.querySelector('progress').value=v.currentTime;frames.querySelectorAll('button').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.cue<=v.currentTime&&(!e.nextElementSibling?.dataset.cue||+e.nextElementSibling.dataset.cue>v.currentTime)))}
 draw('<strong>交接单</strong><div></div>'+link('../project/review/index.html','带进明日复盘'))
 refresh(()=>set(pane.querySelector('div'),['还没有写入交接事项。','交接未完，继续补齐项目和判断。','回看未勾选的一项。','成品、版本、未决问题都已有位置。'][all('input:checked').length]))
 break}
case 'linggan':{
 const list=$('#saved-ideas'),input=$('#idea-input'),status=$('#idea-status')
 function buttons(){
  Array.from(list.children).forEach(li=>{
   if(li.querySelector('button'))return
   const text=li.firstChild.textContent,words=li.querySelector('span').textContent.split(' · ')
   const restore=document.createElement('button')
   restore.type='button';restore.textContent='取回这条灵感'
   restore.onclick=()=>{
    if(input.value.trim()&&input.value!==text){status.textContent='先保存正在写的想法，再取回这一条。';input.focus();return}
    input.value=text;$$('.word-draw span').forEach((e,j)=>{if(words[j])e.textContent=words[j]});input.focus()
    status.textContent='已取回这句话和三个词。继续编辑后，保存为新的一条。'
   };li.append(restore)
  })
 }
 buttons();new MutationObserver(buttons).observe(list,{childList:true})
 place($('.saved'),'<nav class="idea-next">'+link('../project/bookplans/index.html','看看产品构想')+link('../venture.html?resume=bookplans','回到创业构想')+'</nav>','afterend')
 draw('<div><small>写作练习</small><strong>下一幕，交给这三个词。</strong></div><a href="#try">回到我的想法 ↑</a>')
 break}
case 'brain':
 draw('<div class="sleeve"><small>换到另一本书时</small><strong>写作偏好</strong><p></p></div><div class="sleeve"><small>回到这一章时</small><strong>章节批注</strong><p></p></div>')
 refresh(()=>{let sel=one('[aria-pressed=true]');pane.querySelectorAll('p').forEach((p,i)=>{p.parentNode.classList.toggle('filled',!!sel&&i===chosen());set(p,!sel?'等待上面的归档选择。':i!==chosen()?'没有带入这条批注。':i?'保留这一章。复核时再问是否继续。':'一条局部意见被错误地传给了别的书。')})})
 break
case 'review':{
 draw('<time>明日<br>第一件事</time><div><strong>再合上书试一次。</strong><p>还没有转入复测的事情。</p>'+b('撤回交接')+'</div>')
 const card=one('article'),undo=pane.querySelector('button'),guide=pane.querySelector('p')
 const sync=()=>{undo.hidden=!card.hidden;guide.textContent=card.hidden?'从词卡切回听写，检查有没有接着刚才的位置。':'在今天的记录里选一件没有完成的事。'}
 undo.onclick=()=>{card.hidden=false;sync();set(one('output'),'已放回今天。');one('button').focus()}
 one('button').addEventListener('click',()=>{sync();engage(guide,0,-24)});sync();break}
case 'clock':
 draw('<p>一次唤醒之后，什么时候再次触发？</p><div class="dayBar">'+tickmarks(24)+'</div><div class="dayLabels"><b>00</b><b>06</b><b>12</b><b>18</b><b>24</b></div><div class="dayValue"></div>')
 const day=()=>{const hh=+one('input').value,gap=+$('.bench select').value;pane.querySelectorAll('i').forEach((e,i)=>{const delta=(i+24-hh)%24;e.classList.toggle('on',delta%gap===0&&delta/gap<4);e.classList.toggle('future',i<hh)});set($('.dayValue'),'间隔 '+gap+' 小时，下一次在'+(hh+gap>=24?'次日 ':'今天 ')+String((hh+gap)%24).padStart(2,'0')+':00。')}
 refresh(day);refresh(day,$('.bench'));break
case 'h3':{
 const v=one('video')
 draw('<b>原片定位</b><div class="filmstrip">'+tickmarks(31)+'</div><strong>00 / 124</strong>')
 const frame=()=>{let n=Math.min(124,Math.floor(v.currentTime*24)+1);pane.querySelector('strong').textContent=String(n).padStart(3,'0')+' / 124 帧';pane.querySelectorAll('i').forEach((e,i)=>e.classList.toggle('seen',i*4<n))}
 frame();v.addEventListener('timeupdate',frame);v.addEventListener('seeked',frame);break}
case 'models':
 draw('<div><small>实测与假设分开</small><strong>只改精度，<br>能省多少？</strong></div><div class="weight"><div>16 位</div><div>8 位</div><p>同一参数量，仅计权重。模型实际运行还需要额外内存。</p>'+link('project/h3/index.html','看已有的本地出片')+'</div>')
 break
case 'workflows':
 draw('<div class="cable"><span></span><i></i><strong></strong><i></i><span></span></div><p></p>')
 refresh(()=>{let i=one('select').selectedIndex; ['span:first-child','strong','span:last-child','p'].forEach((q,j)=>set(pane.querySelector(q),[['节点图','ComfyUI','图像','先确认输入文件和实际加载的权重。'],['创作条件','ACE-Step','音频','把作品另存，重新打开检查音轨。'],['录音','转写','文字稿','抽查句尾和时间戳能否对应。']][i][j]))})
 break
case 'pm':
 draw('<div class="phoneBar">▶　01:16 <progress max="120" value="76"></progress> 02:00</div><div><small>产品验收模拟　／　下一步</small><strong></strong></div>')
 refresh(()=>set(pane.querySelector('strong'),one('input:not(:checked)')?.parentNode.textContent||'交给使用者再试一遍。'));break
case 'marketing':
 draw('<div class="poster"><div><small></small><strong></strong></div></div>')
 refresh(()=>{let i=chosen();pane.dataset.seat=i;set(pane.querySelector('small'),['在路上　／　日语随身听','回到书桌　／　日语随身听'][i]);set(pane.querySelector('strong'),['下一站之前，\n再听一遍。','放下手机，\n给笔留点时间。'][i])});break
case 'sales':
 draw('<div class="memo"><small>发送前的检查　／　模拟对话</small><strong>再考虑一下。</strong></div><blockquote></blockquote>')
 refresh(()=>set(pane.querySelector('blockquote'),['只记录“尚未决定”。','没有提到价格。不要替对方补上理由。','我可以发一段演示给您，方便时再看吗？　／　草稿未发出'][chosen()]));break
case 'sop':
 draw('<div><small>在交给另一个人之前</small><strong>还缺什么？</strong></div><ul></ul>')
 refresh(()=>{pane.querySelector('ul').replaceChildren(...all('input:not(:checked)').map(inp=>{let e=document.createElement('li');e.textContent=inp.parentNode.innerText;return e}));if(!one('input:not(:checked)'))pane.querySelector('ul').textContent='材料已齐。下一次核对实际复现结果。'});break
case 'manage':
 draw('<div class="taskDay"><span>创作</span><span>学习</span><span>研究</span></div><p></p>')
 const tasks=()=>{const h=$$('.bench input').map(x=>+x.value);pane.querySelectorAll('span').forEach((s,i)=>{s.style.flexGrow=h[i];s.textContent=['创作','学习','研究'][i]+' '+h[i]+'h'});set(pane.querySelector('p'),'示意安排共 '+h.reduce((a,b)=>a+b,0)+' 小时，可在下方调整。')}
 refresh(tasks);refresh(tasks,$('.bench'));break
case 'notes':
 draw('<div><small>从纸面进入待办</small><strong>下一次打开</strong></div><div class="toDo"></div>')
 refresh(()=>{let row=$('.toDo');row.replaceChildren(...all('[aria-pressed=true]').map(t=>{let e=document.createElement('mark');e.innerText=t.textContent;engage(e,18,0);return e}));if(!row.children.length)row.textContent='先选一张便笺。'});break
case 'radar':
 draw('<div class="echo"><i></i><i></i><i></i></div><div><small>信号辨认</small><strong></strong>'+link('work/news/index.html','AI 晨间简报')+'</div>')
 refresh(()=>{pane.style.setProperty('--rotation',(30+chosen()*105)+'deg');set(pane.querySelector('strong'),['谁说的？','快在哪儿？','如何比较？'][chosen()])});break
case 'eq':
 draw('<div class="chat"><span>朋友</span><p>我不想再讲了。</p><strong></strong></div><div><small>自编情境　／　换一次说法</small><p></p></div>')
 refresh(()=>{set(pane.querySelector('strong'),['可是为什么？','好，等你想说时我们再聊。'][chosen()]);set(pane.querySelector('div+div p'),['还在追问。试着让对方先停下来。','给对方保留要不要再谈的选择。'][chosen()])});break
case 'feel':
 draw('<small>说清那一刻的需要</small><strong></strong>'+link('work/tree/index.html','看感受与期待的关系'))
 refresh(()=>set(pane.querySelector('strong'),['我想知道，原本的约定还算数吗？','我希望有人看见我做过的事。','我想先弄清楚，明天会发生什么。'][+one('input').value]));break
case 'ice':
 draw('<div class="bergen"><span>行为</span><span>感受</span><span>期待</span></div><div><small>换一个深度</small><strong></strong></div>')
 refresh(()=>{pane.querySelectorAll('span').forEach((e,i)=>e.classList.toggle('lit',i===+one('input').value));set(pane.querySelector('strong'),['发生了什么？','那时我怎么了？','我最盼望什么？'][+one('input').value])});break
case 'mentor':{
 draw('<div class="pauseDots">'+tickmarks(5)+'</div><strong>让回应慢下来。</strong>')
 const pause=()=>{let v=one('progress').value;pane.querySelectorAll('i').forEach((e,i)=>e.classList.toggle('lit',i<v));if(v===5)set(pane.querySelector('strong'),'现在，轮到你听了。');else if(v===0)set(pane.querySelector('strong'),'让回应慢下来。')}
 new MutationObserver(pause).observe(one('progress'),{attributes:true});break}
case 'learning':
 draw('<small>试试迁移到另一个场景</small><strong lang="ja">日記を <span>＿＿＿</span>。</strong>'+b('核对这句话'))
 pane.querySelector('button').onclick=e=>{const show=e.target.innerText.startsWith('核');set(pane.querySelector('span'),show?'書きます':'＿＿＿');e.target.innerText=show?'再试一遍':'核对这句话'};break
case 'mind':
 draw('<div><small>书店课　／　一个可以反驳自己的问题</small><strong></strong></div>'+link('project/campus/index.html','去微型大学区'))
 refresh(()=>set(pane.querySelector('strong'),['如果课程免费，他还会来吗？','如果收到了反馈，他还会来吗？','如果明确收到邀请，他还会来吗？'][chosen()]));break
case 'transcript':
 draw('<small>回查句尾　／　自编稿</small>'+metric(['写下听到的内容。','发现遗漏。','在句尾留出停顿。']))
 refresh(()=>pane.querySelectorAll('li').forEach((e,i)=>e.classList.toggle('lit',+one('input').value===i)));break
case 'world':
 draw('<div class="proofHead"><small>核查前的资料请求</small><strong></strong></div><p></p>')
 refresh(()=>{let [a,b]=all('select');set(pane.querySelector('strong'),a.value+'　×　'+b.value);set(pane.querySelector('p'),['统计对象及地区边界','人口与统计时点','相同区间的上一年基数'][a.selectedIndex]+['，查看数据表注脚。','，先核对报道引用的原始表格。'][b.selectedIndex])});break
case 'travel':
 draw('<small>一日散步示意　／　与下方目的地试排分开</small>'+metric(['河边散步','旧书店','傍晚市集']))
 refresh(()=>pane.querySelectorAll('li').forEach((e,i)=>e.classList.toggle('lit',i<+one('input').value)));break
case 'bugs':
 draw('<div><small>观察日记　／　事实</small><strong></strong></div><div><small>明天　／　再查</small><strong></strong></div>')
 refresh(()=>{let sel=one('[aria-pressed=true]');pane.querySelectorAll('strong').forEach((e,i)=>set(e,!sel?'等待观察':i===chosen()?['沿着叶脉走了两次。','靠近同伴时，还会沿这条路走吗？'][i]:'留白'))});break
}
if(!pane.innerHTML)pane.remove()
const view=()=>{const r=pane.getBoundingClientRect(),fraction=(innerHeight-r.top)/(r.height+innerHeight);pane.style.setProperty('--focus',soft.matches?1:Math.max(0,Math.min(1,fraction*2.25)));pane.classList.toggle('shown',soft.matches||fraction>.07)}
addEventListener('scroll',view,{passive:true});soft.addEventListener('change',view);view()
})()
;(()=>{
const k=document.body.dataset.experiment,q=s=>document.querySelector(s),qa=s=>Array.from(document.querySelectorAll(s)),lead=q('.micro'),trial=q('.micro .trial'),tail=q('.t9'),content=q('#content')
const add=(host,html)=>host.insertAdjacentHTML('beforeend',html)
const make=(tag,cls,text='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;return el}
const hook=(target,fn)=>{for(const kind of ['input','change','click'])target.addEventListener(kind,()=>queueMicrotask(fn));fn()}
const intro=(host,html)=>host.insertAdjacentHTML('afterbegin',html)
const picked=()=>Math.max(0,Array.from(trial.querySelectorAll('button')).findIndex(b=>b.getAttribute('aria-pressed')==='true'))
const advance=(host,text,action)=>{const el=make('button','advance9',text);el.type='button';host.append(el);el.onclick=action;return el}
if(k==='ai'){
 const tracker=make('aside','receipt9');add(tracker,'<span>成品</span><span>版本</span><span>判断</span>');tail.prepend(tracker)
 hook(trial,()=>Array.from(tracker.children).forEach((s,i)=>s.classList.toggle('stamped',trial.querySelectorAll('input')[i].checked)))
 return
}
if(k==='linggan'){
 const caption=make('p','ready9');tail.firstChild.append(caption)
 const show=()=>caption.textContent=qa('.word-draw span').map(x=>x.textContent).reverse().join('　·　')
 show();new MutationObserver(show).observe(q('.word-draw'),{subtree:true,childList:true,characterData:true})
 return
}
if(!content)return
const old=q('.nextWork'),links=q('#related .family')
if(old&&links){
 const action=make('a','more9',old.querySelector('h2').textContent);action.href=old.getAttribute('href')
 action.title=old.querySelector('p').innerText;links.firstElementChild.after(action)
 old.remove()
}
const rec=q('.recordText'),sheet=make('section','last9 end-'+k),note=make('article','end-text')
if(rec){
 const heading=rec.querySelector('h2')
 if(heading)note.append(heading)
 const body=rec.querySelector('section');if(body)note.append(...Array.from(body.children))
 rec.replaceWith(sheet);sheet.append(note)
}
const line=(tag,text)=>{const el=make(tag,'end-mark',text);sheet.prepend(el);return el}
const value=text=>{const el=make('output','result9',text);sheet.append(el);return el}
const bench=q('.bench')
if(bench){bench.classList.add('adjust9');sheet.append(bench)}
const counter=()=>trial.querySelectorAll('input:checked').length
switch(k){
case 'brain':{
 const box=line('div','');box.className='folders9'
 for(let i=0;i<3;i++)box.append(make('b','','意见｜背景｜临时'.split('｜')[i]))
 const answer=value('归档后，换一次项目再试。')
 advance(sheet,'打开另一本书',()=>{
  const saved=trial.querySelector('[aria-pressed=true]')
  answer.textContent=!saved?'还没选这条意见的存放位置。':picked()?'另一本书没有暂停标记，可以按原进度继续。':'这本书也收到暂停标记。检查意见是不是放错了位置。'
  box.classList.toggle('open9',!!saved)
 })
 hook(trial,()=>{answer.textContent='归档后，换一次项目再试。';box.classList.remove('open9')});break}
case 'review':
 line('b','今夜 → 明早');sheet.append(q('.casebook'));break
case 'clock':
 note.innerHTML='<h2>云端已触发调度。</h2><p>工作流能按配置唤醒任务。下游是否执行、结果是否送达，仍需逐项核对。这里调节的是时间模拟。</p>'
 intro(note,'<div class="lights9"><b>已触发</b>→<span>执行待核</span>→<span>交付待核</span></div>');break
case 'h3':{
 const oldVideo=q('.duo video'),v=trial.querySelector('video')
 if(!oldVideo)break
 const scan=make('label','frame9','逐帧回看　／　124 帧')
 add(scan,'<input type="range" min="1" max="124" step="1" value="1" aria-label="原片帧号"><output></output>')
 oldVideo.replaceWith(scan);const range=scan.querySelector('input'),read=scan.querySelector('output')
 const sync=()=>{range.value=Math.min(124,Math.floor(v.currentTime*24)+1);read.textContent='第 '+range.value+' 帧　·　'+v.currentTime.toFixed(2)+' 秒'}
 range.oninput=()=>{v.pause();v.currentTime=(+range.value-.5)/24;sync()}
 v.addEventListener('timeupdate',sync);sync()
 advance(scan.parentNode,'回到原片画面',()=>v.scrollIntoView({block:'center'}))
 // Keep the scrubber next to the single player so a selected frame can be seen.
 v.after(scan);break}
case 'models':{
 const bars=qa('.weight>div')
 hook(bench,()=>{const n=+bench.querySelector('input').value,bits=+bench.querySelector('select').value;bars[0].textContent='16 位　'+(n*2).toFixed(1)+' GB';bars[1].textContent=bits+' 位　'+(n*bits/8).toFixed(1)+' GB';bars[1].style.width=bits/16*100+'%';bars[1].style.whiteSpace='nowrap'})
 break}
case 'workflows':{
 const item=line('b','');hook(trial,()=>{item.textContent=['图像　／　节点文件','声音　／　独立音轨','文字　／　时间索引'][trial.querySelector('select').selectedIndex]})
 break}
case 'pm':{
 const simulated=line('div','');simulated.className='mock9';add(simulated,'<time>01:16</time><div></div><span></span>')
 hook(trial,()=>{let n=counter();simulated.querySelector('div').textContent=['听写中','已暂停','查看词卡','回到暂停处','播放复测'][n];simulated.querySelector('span').textContent=n+' / 4　验收条件已标记';simulated.classList.toggle('cards9',n===2)})
 break}
case 'marketing':{
 const strip=line('div','');strip.className='proofs9'
 ;['在路上','在桌边'].forEach((label,i)=>advance(strip,label,()=>trial.querySelectorAll('button')[i].click()))
 hook(trial,()=>Array.from(strip.children).forEach((b,i)=>{b.setAttribute('aria-pressed',picked()===i);b.textContent=['下一站之前，再听一遍。','放下手机，给笔留点时间。'][i]}));break}
case 'sales':{
 const envelope=line('div','草稿箱');const letter=value('沟通前，先区分已知与假设。')
 const undo=advance(sheet,'暂存跟进草稿',()=>{const on=undo.textContent.startsWith('暂');undo.textContent=on?'撤回草稿':'暂存跟进草稿';letter.textContent=on?'“您想先看一次实际操作，还是先了解使用条件？”　仅本页模拟，未发送。':'草稿已撤回。';envelope.classList.toggle('saved9',on)});break}
case 'sop':{
 const dots=line('div','');dots.className='catalog9';dots.setAttribute('aria-hidden','true');dots.innerHTML='<i></i>'.repeat(255)
 intro(note,'<span class="folio-no">47 / 255</span>');break}
case 'manage':
 line('strong','24 项规划');break
case 'notes':
 line('mark','原稿 8 张　／　练习 4 张');sheet.append(q('.casebook'));break
case 'radar':{
 const route=line('div','');route.className='radar9'
 hook(trial,()=>{route.innerHTML=['<i>来源</i> 发布说明','<i>变动</i> 步数与耗时','<i>核验</i> 同一设备'][picked()]});break}
case 'eq':
 intro(q('.exercise'),'<p class="solo9">自编练习　／　换一个情境再试</p>');break
case 'feel':{
 const choice=line('div','');choice.className='fan9'
 ;['失望','委屈','忐忑'].forEach((t,i)=>advance(choice,t,()=>{const r=trial.querySelector('input');r.value=i;r.dispatchEvent(new Event('input',{bubbles:true}))}))
 hook(trial,()=>Array.from(choice.children).forEach((b,i)=>b.setAttribute('aria-pressed',+trial.querySelector('input').value===i)));break}
case 'ice':{
 const books=line('div','');books.className='two9'
 add(books,'<b>从自我欣赏到如何爱自己</b><b>冰山心得</b>')
 note.innerHTML='<h2>两项非虚构选题</h2><p>一本从欣赏自己出发，另一本把一次经历写成观察记录。两个方向都还在构想中。</p>';break}
case 'mentor':{
 const wait=line('div','倾听之前');const prog=trial.querySelector('progress');const update=()=>wait.textContent=['先停一下','一秒','两秒','三秒','四秒','你还想讲些什么？'][prog.value]
 new MutationObserver(update).observe(prog,{attributes:true});update();break}
case 'learning':{
 const leaf=line('div','手紙 → 日記');const ans=value('还记得两个句子共有的动词吗？')
 advance(sheet,'换成“写名字”',()=>{leaf.textContent='名前を＿＿＿。';ans.textContent='试着先说出完整一句。核对时读“名前を書きます”。'});break}
case 'mind':{
 const desk=line('div','');desk.className='lens9'
 hook(trial,()=>desk.textContent=['成本','反馈','安排'][picked()]);break}
case 'transcript':{
 const track=line('time','');hook(trial,()=>{track.textContent=['00:00','00:08','00:16'][+trial.querySelector('input').value]});break}
case 'world':
 line('strong','149 指标 × 12 维度');break
case 'travel':{
 note.innerHTML='<h2>旅行规划师　0.5.0</h2><p>安卓原型留作自用。网页用预设路线演示如何把行程排得松一点，收藏方案只保存在当前浏览器中。</p>'
 sheet.append(q('.exercise'));break}
case 'bugs':
 line('b','第 07 天');sheet.append(q('.casebook'));break
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&sheet.isConnected){
 const io=new IntersectionObserver(list=>{if(list[0].isIntersecting){sheet.classList.add('unfold9');io.disconnect()}})
 io.observe(sheet)
}
})()
;(()=>{
const back=document.querySelector('#returnFull'),top=document.querySelector('.toall')
if(back&&top){top.href=back.href;back.setAttribute('aria-label',back.textContent);back.textContent='← 返回主题';document.querySelector('.mast').append(back)}
})()
