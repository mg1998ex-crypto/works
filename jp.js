(()=>{
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const voice={playbackRate:1,currentTime:0},play=$('#play'),state=$('#soundstate'),loop=$('#repeat')
const data=[87, 92, 49, 50, 80, 66, 42, 39, 59, 59, 87, 93, 89, 22, 10, 9, 7, 79, 97, 94, 72, 57, 75, 80, 71, 40, 71, 87, 87, 25, 9, 9, 7, 12, 11, 71, 71, 47, 86, 85, 53, 59, 58, 73, 74, 60, 26, 78, 69, 17, 35, 60, 46, 66, 49, 32, 37, 32, 22, 11, 7, 7, 7, 7, 7]
$('#wave').innerHTML=data.map(a=>'<i style="height:'+a+'%"></i>').join('')
const bars=all('#wave i')
const speedButtons=[$('#slow'),$('#speed')]
const synth=window.speechSynthesis, sentence="私は毎朝、手紙を書きます。"
let playing=false,paused=false,session=0,wasSpeech=false
function voiceJa(){return synth?.getVoices().find(v=>/^ja([-_]|$)/i.test(v.lang))}
function label(msg,status){
 state.textContent=msg;$('#lessonStatus').textContent=status
 play.setAttribute('aria-label',playing&&!paused?'暂停':wasSpeech?'播放日语例句':'看文字练习')
 play.firstChild.innerHTML=playing&&!paused?'<path d="M5 2h5v20H5z M14 2h5v20h-5z"/>':'<path d="M6 2L22 12 6 22Z"/>'
 loop.textContent=playing&&!paused?'Ⅱ 暂停':paused?'▶ 继续':wasSpeech?'▶ 播放':'查看文字练习'
}
const progress=x=>{bars.forEach((b,i)=>b.classList.toggle('on',i/bars.length<x));$('#lessonProgress').value=x;$('#clock').textContent=Math.round(100*x)+'%'}
const hint=()=>{if(!playing){wasSpeech=!!voiceJa();label(wasSpeech?'点播放，听一遍日语':'无日语音色，点此练习文字',wasSpeech?'待播放':'文字模式')}}
function missing(){
 playing=paused=wasSpeech=false
 label('改用文字练习 · 末尾动词是「写」','文字模式')
 $('#dictation').scrollIntoView({block:'start'});$('#attempt').focus({preventScroll:true})
}
function start(reset){
 if(!voiceJa()||!window.SpeechSynthesisUtterance)return missing()
 if(!reset&&playing){if(paused)synth.resume();else synth.pause();paused=!paused;label(paused?'已暂停，点播放继续':'正在播放',paused?'已暂停':'播放中');return}
 const run=++session
 synth.cancel();synth.resume()
 const u=new SpeechSynthesisUtterance(sentence)
 u.lang='ja-JP';u.voice=voiceJa();u.rate=voice.playbackRate
 playing=wasSpeech=true;paused=false;label('正在播放　·　听最后一个动词','播放中');progress(0)
 u.onboundary=e=>{if(session===run)progress(e.charIndex/sentence.length)}
 u.onend=()=>{if(session!==run)return;playing=false;progress(1);label('听完了，试着写下来','已听完')}
 u.onerror=()=>{if(session===run)missing()}
 synth.speak(u)
}
function setSpeed(rate){
 voice.playbackRate=rate
 for(const b of speedButtons){b.setAttribute('aria-pressed',rate===.8);b.textContent=rate===.8?'恢复 1×':'慢速 0.8×'}
}
play.onclick=loop.onclick=()=>start(false)
$('#again').onclick=$('#fromBeginning').onclick=()=>start(true)
for(const b of speedButtons)b.onclick=()=>{setSpeed(voice.playbackRate===1?.8:1);if(playing)start(true);else state.textContent=voice.playbackRate===1?'已恢复原速':'下次以 0.8 倍速朗读'}
synth?.addEventListener('voiceschanged',hint)
hint()
addEventListener('pagehide',()=>{++session;synth?.cancel();playing=paused=false;hint()})
function reveal(on){
 $('#mask').textContent=on?'書きます':'＿＿＿＿'
 $('#transcript').hidden=!on
 $('#answer').setAttribute('aria-expanded',on)
 $('#answer').textContent=on?'收起原句':'看原句与译文'
}
$('#answer').onclick=()=>reveal($('#transcript').hidden)
const correct=['書きます','かきます','カキマス','kakimasu']
function checkAnswer(){
 const value=$('#attempt').value.normalize('NFKC').trim().toLowerCase().replace(/[。\s.]/g,'')
 const ok=correct.includes(value)
 $('#feedback').textContent=ok?'写对了。書きます，意思是「写」。':value?'再听一次，动词从「か」开始。':'先试着输入一个动词。'
 if(ok)reveal(true)
}
$('#practice').onsubmit=e=>{e.preventDefault();checkAnswer()}
$('#attempt').oninput=()=>{$('#feedback').textContent='';reveal(false)}
const target=$('.target')
function formChange(right,animate=true){
 target.classList.remove('correct','perform')
 if(right&&animate&&!motion.matches){
  void target.offsetWidth
  target.classList.add('perform')
 }
 target.classList.toggle('correct',right)
 target.querySelector('h2').setAttribute('aria-label',right?'書く':'書きます')
 $('#yomi').textContent=right?'かく　 /　 写':'かきます　 /　 写'
 $('#replay').hidden=!right
}
$('#watch').onclick=()=>{
 const box=target.getBoundingClientRect()
 if(box.top<60||box.bottom>innerHeight)target.scrollIntoView({block:'center',behavior:'instant'})
 formChange(true)
}
all('.options button').forEach((el,i)=>el.onclick=e=>{
 formChange(i===1,e.isTrusted)
 all('.options button').forEach(b=>b.setAttribute('aria-pressed',b===el))
 $('#reason').textContent=['这是过去式。把「書きます」中的「きます」换成「く」试试。','对了。先去掉「ます」，再把五段动词的「き」换成「く」。','这是て形。字典里的词尾是「く」。'][i]
})
const panels=$('#zoom')
all('[data-zoom]').forEach(b=>b.onclick=()=>{panels.querySelector('img').src=b.querySelector('img').src;panels.showModal()})
$('#close').onclick=()=>panels.close()
panels.onclick=e=>{if(e.target===panels)panels.close()}
const dataMap=new Map(list.map(x=>[x.id,x]))
const set=[
 ['听写','listen','随身听 听力 朗读 复听'],['慢读','jl','听力'],['背单词','cards','背词 记单词'],['汉字','kanji','背词 词汇'],['假名','kana','五十音'],['动词','verbs','背词 词形'],['变形','train','活用 动词'],['测试','n5','考试'],['计划','language','学习'],['界面','star','UI']
].map(([label,id,extra],n)=>({...dataMap.get(id),id,label,extra,numeral:String(n+1).padStart(2,'0')}))
set.push(...[{"id": "paper", "n": "日语高频实体卡", "a": "把高频词排成可以双面打印、裁切和随手抽练的纸卡。纸张和屏幕承担不同的复习任务。", "b": "把高频词排成可以双面打印、裁切和随手抽练的纸卡。纸张和屏幕承担不同的复习任务。", "l": "2121词双面裁切稿", "t": "完成", "link": "work/paper/index.html"}, {"id": "deck", "n": "N1目标词频卡组", "a": "为长期词汇复习编整词频和中文音频。已核对本地卡组结构，学习包仅供个人使用。", "b": "为长期词汇复习编整词频和中文音频。已核对本地卡组结构，学习包仅供个人使用。", "l": "10641词学习包", "t": "已制成卡组", "link": "work/deck/index.html"}, {"id": "assoc", "n": "五十音的汉字联想", "a": "从熟悉的汉字入手，为假名寻找记忆线索，和直接认读的双面纸卡配合使用。", "b": "从熟悉的汉字入手，为假名寻找记忆线索，和直接认读的双面纸卡配合使用。", "l": "假名联想材料", "t": "资料稿", "link": "work/assoc/index.html"}].map((x,i)=>({...x,numeral:String(i+11),extra:x.l,label:'日语学习资料'})))
const filter=$('#stageFilter'),q=$('#query')
for(const t of new Set(set.map(x=>x.t)))filter.add(new Option(t,t))
function draw(){
 const norm=v=>v.normalize('NFKC').toLowerCase().replace(/\s+/g,'').replaceAll('日文','日语').replaceAll('应用程序','app').replaceAll('软件','app')
 const query=norm(q.value)
 let count=0
 all('#catalog a').forEach(el=>{
  const x=set.find(tool=>tool.id===el.dataset.project)
  const show=(!filter.value||filter.value===x.t)&&norm([x.label,x.n,x.a,x.b,x.extra,x.t,'日语学习', ['listen','cards','kanji','verbs','train'].includes(x.id)?'日语APP 日语应用 日语软件 安卓软件':'',x.id==='listen'?'听力训练 听写训练':''].join(' ')).includes(query)
  el.style.display=show?'':'none'
  if(show)count++
 })
 all('.task').forEach(block=>block.hidden=![...block.querySelectorAll('a')].some(a=>a.style.display!=='none'))
 $('#total').textContent=count?count+' / '+set.length+' 项　·　应用、纸本与学习记录':'没有符合的记录。清空搜索词，或切换到全部进度。'
}
// One sentence, four ways to practise. Each project retains its own direct link.
const tasks=[
 ['听出一句话','听音',['listen','jl']],
 ['记住一个词','认读',['cards','kanji','kana','paper','deck','assoc']],
 ['换一个词形','活用',['verbs','train']],
 ['测一测，再复习','复习',['n5','language','star']]
]
const diagrams=[
 '<div class="track">'+data.slice(0,56).map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div><span>手紙を　…</span>',
 '<ruby>手<rt>て</rt></ruby><ruby>紙<rt>がみ</rt></ruby><span>信　／　名词</span>',
 '書<span class="suffix">きます</span><div>↓</div>書<em>く</em>',
 '<div class="review"><span>読む</span><span>聞く</span><span>書く</span></div>'
]
const taskLinks = ids => set.filter(x=>ids.includes(x.id)).map(x=>'<a data-project="'+x.id+'" href="'+(x.link||'project/'+x.id+'/index.html')+'"><i>'+x.numeral+'</i><h3>'+x.n+'</h3><p>'+x.a+'</p><small>'+x.t+'</small><b aria-hidden="true">↗</b></a>').join('')
$('#catalog').innerHTML=tasks.map(([title,label,ids],i)=>'<section class="task task-'+i+'"><div class="diagram" lang="ja" aria-hidden="true">'+diagrams[i]+'</div><div class="task-body"><h2><span>'+label+'</span>'+title+'</h2>'+taskLinks(ids)+'</div></section>').join('')
q.oninput=filter.onchange=draw
draw()
const motion=matchMedia('(prefers-reduced-motion:reduce)')
const diagramsOnPage=all('.diagram')
let scheduled=false
function drawScroll(){
 scheduled=false
 const ratio=Math.max(0,Math.min(1,scrollY/innerHeight))
 $('.hero').style.setProperty('--t',motion.matches?0:ratio)
 const entered=el=>Math.max(0,Math.min(1,(innerHeight-el.getBoundingClientRect().top)/(innerHeight*.48)))
 target.style.setProperty('--r',motion.matches?1:entered(target))
 diagramsOnPage.forEach(diagram=>{
  if(!diagram.parentElement.hidden)diagram.style.setProperty('--in',motion.matches?1:entered(diagram))
 })
}
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(drawScroll)}}
for(const ev of ['scroll','resize','pageshow'])addEventListener(ev,refresh,{passive:true})
motion.addEventListener('change',refresh)
q.addEventListener('input',refresh)
filter.addEventListener('change',refresh)
new ResizeObserver(refresh).observe(document.querySelector('main'))
drawScroll()
if(!motion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){
  observer.unobserve(e.target)
  if(!motion.matches)e.target.animate([{transform:'translateY(18px)',opacity:.5},{transform:'translateY(0)',opacity:1}],{duration:520,easing:'ease-out'})
 }
 }),{threshold:.08})
 all('.details,.process h2,.verb h2').forEach(el=>observer.observe(el))
}
// No typed text in storage. Persist only the index of a recognised answer.
const activeIndex=q=>all(q).findIndex(b=>b.getAttribute('aria-pressed')==='true')
window.sampleState={
 capture(){
  return {
   time:voice.currentTime,slow:voice.playbackRate===.8,
   answer:correct.indexOf($('#attempt').value.normalize('NFKC').trim().toLowerCase().replace(/[。\s.]/g,'')),
   checked:!!$('#feedback').textContent,shown:!$('#transcript').hidden,
   verb:activeIndex('.options button'),app:activeIndex('.shortcuts button')
  }
 },
 restore(data){
  if(!data)return
  if(Number.isInteger(data.app))all('.shortcuts button')[data.app]?.click()
  if(Number.isInteger(data.verb))all('.options button')[data.verb]?.click()
  if(Number.isInteger(data.answer)&&correct[data.answer]){
   $('#attempt').value=correct[data.answer]
   if(data.checked)checkAnswer()
  }
  reveal(data.shown===true)
  setSpeed(data.slow===true?.8:1)

 }
}
document.body.id='screenshot-ready' 
})()
;(()=>{
const list=[
 ['cards','背词','用一张图想起一个词。','我想先试着回忆，再翻面核对。练完可以标出熟悉程度，把难词留给下一轮。'],
 ['kanji','汉字','一个字，放回词里读。','同一个字遇到不同的词，读音也会变。我把例词、释义和读音放在一处。'],
 ['verbs','动词','从礼貌形回到辞书形。','把两种词形放在同一张卡的正反面，既能从「書きます」找回「書く」，也能反过来练。'],
 ['train','变形','同一个词，换一种问法。','用选择、手输、翻卡与连线分别练习动词和形容词的变化。'],
 ['listen','听写','把一组词留在耳边。','反复听一组词的时候，可以锁屏操作，写完再看手机。']
]
const el=document.querySelector('#screens'),bar=el.querySelector('.shortcuts'),button=el.querySelector('.snapshot'),image=button.querySelector('img')
const dialog=document.querySelector('#zoom')
function select(i){
 const [id,label,h,p]=list[i]
 Array.from(bar.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 image.src='media/'+id+'-1.webp';image.alt=label+'应用截图'
 el.querySelector('#notes').innerHTML='<h3>'+h+'</h3><p>'+p+'</p><a href="project/'+id+'/index.html">进入'+label+'演示　↗</a>'
 button.onclick=()=>{let full=dialog.querySelector('img');full.src=image.src;full.alt=image.alt;dialog.showModal()}
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)image.animate([{transform:'translateY(22px) rotate(4deg)',opacity:.4},{transform:'none',opacity:1}],{duration:350})
}
list.forEach((row,j)=>{let b=document.createElement('button');b.textContent=row[1];b.onclick=()=>select(j);bar.append(b)})
select(0)
for (const b of document.querySelectorAll('[data-zoom]'))b.addEventListener('click',()=>dialog.querySelector('img').alt='日语随身听应用截图')
const update=()=>{el.hidden=!!(document.querySelector('#query').value.trim()||document.querySelector('#stageFilter').value)}
document.querySelector('#query').addEventListener('input',update)
document.querySelector('#stageFilter').addEventListener('change',update)
})()
document.querySelector('footer a[href="#listen"]').addEventListener('click',()=>document.getElementById('again').click())
