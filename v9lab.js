;(()=>{
const k=document.body.dataset.id, $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],stage=$('.stage')
const db=window.ArchiveData.list,by=id=>db.find(q=>q.id===id)
const word=(q,z=1)=>'<span style="--z:'+z+'">'+q+'</span>',rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const svg=s=>'<svg viewBox="0 0 640 440" aria-hidden="true">'+s+'</svg>'
const box=(x,y,w,h,c,rd=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rd+'" fill="'+c+'"/>'
const disc=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const path=(s,c='none',b='none',w=3)=>'<path d="'+s+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>'
const glyph=(x,y,t,size,c)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="middle" font-family="serif">'+t+'</text>'
const group=(s,c)=>'<g class="'+c+'">'+s+'</g>'
const ivory='#fff4d5',red='#b54634',ink='#153846',lime='#b8e4a4',gold='#f4ba49'
const btns=(items)=>'<div class="answers">'+items.map((v,i)=>'<button data-choice="'+i+'">'+v+'</button>').join('')+'</div>'
const range=(label,max,start=0)=>'<label>'+label+'<input type="range" min="0" max="'+max+'" value="'+start+'"></label>'
const prompt=s=>'<h2>'+s+'</h2>', stamp=s=>'<small class="mark">'+s+'</small>', out=s=>'<output aria-live="polite">'+s+'</output>'
const call=(q,txt)=>'<a class="next" href="'+by(q).link+'">'+txt+'　↗</a>'
const ani=(el,props={opacity:.5,translate:'0 12px'})=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)el?.animate([props,{}],{duration:440,easing:'cubic-bezier(.16,.7,.18,1)'})}
const say=t=>{$('output').textContent=t;ani($('output'))}
const select=(fn)=>all('[data-choice]').forEach((b,i)=>b.onclick=()=>{all('[data-choice]').forEach(e=>e.setAttribute('aria-pressed',e===b));fn(i,b)})
const slide=fn=>{let el=$('input');(el.oninput=()=>fn(+el.value))()}
const page=(visual,body)=>{stage.innerHTML=visual;document.querySelector('main').insertAdjacentHTML('beforeend','<section class="notes">'+body+'</section>')}
switch(k){
case 'paper':{
 const ls=[['駅','えき','车站'],['窓','まど','窗户'],['花','はな','花'],['雲','くも','云'],['川','かわ','河'],['森','もり','森林']]
 page('<div class="press">'+rep(6,i=>'<button class="ticket" aria-label="翻看第 '+(i+1)+' 张"><small>0'+(i+1)+'</small><strong lang="ja">'+ls[i][0]+'</strong></button>')+'</div><button id="snip">✂　沿线裁开</button>',stamp('自编排版试样　/　6 张')+prompt('抽出一张，先想读音。')+out('直接点卡片，翻背核对。')+call('kana','比较五十音纸卡的反排'))
 $('#snip').onclick=e=>{const split=$('.press').classList.toggle('cut');e.currentTarget.textContent=split?'↶　合回整页':'✂　沿线裁开';say(split?'卡片可以单独翻看了。':'还原印刷版。')}
 all('.ticket').forEach((b,i)=>b.onclick=()=>{let show=b.classList.toggle('back');b.querySelector('strong').textContent=ls[i][show?1:0];ani(b,{transform:'perspective(900px) rotateX(-93deg)'});say('第 '+(i+1)+' 张　'+(show?ls[i].join('　·　'):'翻回正面，换一张试试。'))});break}
case 'deck':{
 const items=[['曖昧','あいまい','含糊'],['補う','おぎなう','补足'],['見通し','みとおし','展望']]
 page('<div class="stack">'+rep(5,i=>'<i style="--i:'+i+'"></i>')+'<section><small>自编复习示例</small><h2 lang="ja"></h2><button id="peek">核对读音</button></section></div>',stamp('练习记录　/　仅限本页')+'<div class="ledger"></div>'+out('试着读出第一张卡。')+btns(['再来一遍','已经掌握'])+call('verbs','转到礼貌形词卡'))
 let queue=[0,1,2],ok=[]
 const render=()=>{let t=items[queue[0]];$('.stack h2').textContent=t?t[0]:'完成';$('#peek').textContent=t?'核对读音':'再练一轮';all('[data-choice]').forEach(b=>b.disabled=true);$('.ledger').innerHTML=items.map(([s],i)=>'<div>'+s+'<b>'+(ok.includes(i)?'记住了':queue[0]===i?'练习中':'待练习')+'</b></div>').join('');ani($('.stack section'),{rotate:'-5deg',translate:'16px 0'})}
 $('#peek').onclick=()=>{let t=items[queue[0]];if(!t){ok=[];queue=[0,1,2];render();say('新一轮复习开始。');return}$('#peek').textContent=t[1]+' · '+t[2];say('对照读音，决定它是否留在队列里。');all('[data-choice]').forEach(b=>b.disabled=false)}
 select(i=>{(i?ok:queue).push(queue.shift());render();say(queue.length?'队列还剩 '+queue.length+' 张。':'本次示例已复习完毕。')});render();break}
case 'assoc':{
 page('<div class="practice">'+svg(box(114,22,412,395,'#e8dcca')+group(path('M114 220H526M320 22V417M114 22L526 417M526 22L114 417','none','#cba88b',1)+glyph(320,314,'安',272,'#a55644'),'inkGrid')+group(glyph(320,313,'あ',245,'#172e34'),'kanaGlyph'))+'</div>'+range('将汉字淡出，看看能否认出假名。',100,33),stamp('自拟字形联想 · 记忆辅助')+prompt('把轮廓留在脑海里。')+btns(['安 → あ','以 → い','宇 → う'])+out('')+call('kana','回到纸卡认读'))
 const render=i=>{$('.inkGrid').style.opacity=1-i/100;$('.kanaGlyph').style.opacity=i/100;say(i<50?'先看汉字的轮廓。':'再单看假名，试着读出来。')};slide(render)
 select(i=>{$('.inkGrid text').textContent='安以宇'[i];$('.kanaGlyph text').textContent='あいう'[i];$('input').value=65;render(65);say('自拟记忆提示　'+['像安字，下方绕一道弯。','像以字，留下两边的提笔。','像宇字，顶上的一点还在。'][i])});break}
case 'bound':{
 const person=(x,y,c)=>disc(x,y,23,c)+box(x-22,y+26,44,90,c,19)
 page(svg(box(5,15,630,405,'#f0e5cb',25)+box(6,16,296,402,'#c3d4c6',22)+box(129,77,78,102,ivory)+disc(168,125,23,gold)+box(450,130,72,37,'#99c0b5')+box(404,270,170,22,'#c2784c')+box(420,292,10,96,'#974a26')+box(542,292,10,96,'#974a26')+person(507,221,ink)+person(193,266,red)+path('M315 32V412','none',ink,9)+group(box(313,83,110,312,'#35726b')+box(322,94,93,288,'#46867e')+disc(401,245,8,gold),'door'))+stamp('自编对话　/　仅作交互示例'),prompt('孩子写作业时关上了门。')+'<p>大人想提醒他休息。你会怎样开口？</p>'+btns(['开门直接提醒','敲门，先等回应'])+out('从门外开始，换一种说法，观察留给对方的空间。')+call('table','试试对话桌游'))
 select(i=>{$('.door').style.transform='scaleX('+(i?.84:.12)+')';say(i?'“等我把这一题算完，好吗？”　回应里出现了孩子自己的时间安排。':'门开了，笔停了。试着先问一句“现在方便吗？”')});break}
case 'chance':{
 page('<div class="news">'+stamp('样刊　 /　 虚构线索')+'<h2>一条消息的分量</h2><div class="column"><b>“最近大家都在用自动整理工具。”</b><span>清单、体验报告和交易凭证，能支持相同的结论吗？</span></div>'+btns(['口头转述','试用记录','付费凭证'])+'</div>',stamp('线索筛选实验')+'<div class="printout"><b>查证便签</b>'+out('选择一类来源，查看还需要追问什么。')+'</div>'+call('newsector','去研究一个行业'))
 select(i=>{say(['回到第一位使用者，核实他究竟完成了什么。','查看失败记录和放弃原因。试用次数无法直接推出收入。','检查是否为一次性付款、是否退款，以及下一次续费的条件。'][i]);ani($('.printout'),{clipPath:'inset(0 0 95% 0)'})});break}
case 'shop':{
 page(svg(rep(22,i=>path('M15 '+(10+20*i)+'h610','none','#6388a8',.6))+rep(32,i=>path('M'+(12+i*20)+' 10v420','none','#6388a8',.5))+path('M94 320L340 271 540 324 297 379Z','#1d425e',ivory)+path('M297 379L540 324 540 306 297 360Z','#386d8b',ivory)+group(path('M159 285L399 237 352 50 111 98Z','#db8764',ivory)+path('M159 285L399 237 393 213 153 260Z',gold,ivory),'plate')+path('M75 95V337M64 95H86M64 337H86M295 408L555 348','none',ivory,1)+glyph(59,220,'h',26,ivory)+glyph(443,402,'w',26,ivory))+range('展开倾角　/　草图',80,43),stamp('网页示意 · 新绘的折叠支架')+prompt('摊开有多稳，收起有多薄？')+out('')+'<p>用日常收纳的例子检验产品问题。尚待实物打样。</p>'+call('ecom','对照销售渠道'))
 slide(i=>{$('.plate').style.transform='skewX('+(40-i)*.38+'deg) scaleY('+(.15+i/94)+')';say(i<24?'接近收拢，先检查两片的厚度。':i<64?'斜撑形成了，再确认接触面是否防滑。':'接近直立，试想重心会落在哪里。')});break}
case 'newsector':{
 page('<div class="map">'+svg(rep(5,i=>disc(320,230,48+i*39,'none').replace('fill','stroke="#356870" fill'))+path('M132 299L302 78 515 295Z','none','#91b7b0',2)+group(path('M320 230L446 68','none','#b7e2ad',5)+disc(446,68,11,gold),'needle'))+btns(['谁使用','谁付费','谁交付'])+'</div>',prompt('为陌生行业画一张关系图。')+out('从任意一端开始提问。')+'<div class="ledger"></div>'+call('chance','回查日报线索'))
 const seen=new Set();select(i=>{seen.add(i);$('.needle').style.rotate=[-58,22,169][i]+'deg';say(['记录一次使用场景，谁最先遇到困难？','询价和付款由谁决定，预算来自哪里？','产品出了问题，谁实际承担返工成本？'][i]);$('.ledger').innerHTML=['使用记录','真实订单','售后记录'].map((t,j)=>'<div>'+t+'<b>'+(seen.has(j)?'待收集':'未展开')+'</b></div>').join('')});break}
case 'thaw':{
 page(svg('<defs><radialGradient id="heat"><stop stop-color="#ffea79"/><stop offset=".67" stop-color="#ff7112"/><stop offset="1" stop-color="#ac2321"/></radialGradient><linearGradient id="ice" x2=".6" y2="1"><stop stop-color="#e7ffff"/><stop offset="1" stop-color="#3293b5"/></linearGradient></defs>'+rep(32,i=>disc((i*141+31)%632,(i*53+11)%420,1+i%4,'#b5ebe989'))+path('M72 219L228 170 558 186 475 253Z','#c9ffff')+path('M72 219L475 253V411L72 370Z','url(#ice)')+path('M558 186L475 253V411L558 327Z','#469cac')+group(box(249,199,129,186,'#065073cc',60),'channel')+group(disc(312,124,98,'#f25c271c')+disc(312,124,77,'#f56b2324')+disc(312,124,63,'url(#heat)')+disc(292,107,13,'#ffdf8e'),'sphere'))+range('拖动分镜，看铁球和冰面的相对位置',100,8),stamp('玩法草图　·　非温度模拟')+prompt('冰会在何时让开？')+out('')+'<button id="again">回到冰面上方</button>')
 slide(i=>{$('.sphere').style.transform='translateY('+i*1.97+'px)';$('.channel').style.transform='scaleY('+Math.max(0,(i-11)/89)+')';say(i<11?'还未接触。先看球底与冰块之间的缝。':i<64?'接触面向下推移，冰面出现凹口。':'球身下沉。接下来，玩家要控制落点还是等待时间？')})
 $('#again').onclick=()=>{$('input').value=0;$('input').oninput();say('已回到起点。向右拖动，再看一次融冰分镜。')};break}
case 'decision':{
 page(svg(path('M239 430Q180 330 301 258T178 132L112 10H0V440Z','#c4d5ac')+path('M425 430Q389 328 477 283T425 80L579 10H640V440Z','#bddad9')+rep(19,i=>path('M'+(9+i*34)+' 354l11 -'+(i%4*9+19)+'l12 33Z',i%2?'#93b0ac':'#729f8c'))+group(path('M315 395Q387 330 311 253T132 100','none',red,8)+disc(132,100,17,red),'forkA')+group(path('M315 395Q356 339 347 255T511 100','none',ink,8)+disc(511,100,17,ink),'forkB')+disc(315,395,15,gold)+glyph(132,64,'快线',23,ink)+glyph(511,64,'绕道',23,ink))+stamp('情境练习　 /　 纸上路线'),prompt('还有半小时，怎样赴约？')+'<p>近路在修桥，绕行会多花十分钟。你只有一次打听路况的机会。</p>'+btns(['走近路','先问路况','立即绕行'])+out('你打算先确认哪件事？'))
 select(i=>{$('.forkA').style.opacity=i===2?.17:1;$('.forkB').style.opacity=i===0?.17:1;say(['赌的是桥还通行，走到半路再折返会损失多少时间？','得知修桥只留人行道。如果步行，时间还够吗？','你锁定了绕行成本，路上还有多少余量？'][i])});break}
case 'couple':{
 page('<div class="letters"><button><small>来信一</small><strong>“我以为你想安静一下。”</strong></button><button><small>来信二</small><strong>“我只是等你先说话。”</strong></button></div>',stamp('互动叙事设想　/　自拟情境')+prompt('两个人的同一段沉默。')+out('点开一封信，看看它没有写出的那一行。')+'<button id="fold">把信纸放回去</button>')
 let read=new Set();all('.letters button').forEach((b,i)=>b.onclick=()=>{read.add(i);b.classList.add('active');b.querySelector('small').textContent=['我怕追问让你更累。','我想有人陪我走一段。'][i];say(read.size===2?'两个人都在等。把猜测说成一个可以回答的问题，会怎样？':'另一封信里，发生的是同一件事吗？')})
 $('#fold').onclick=()=>{read.clear();all('.letters button').forEach((b,i)=>{b.classList.remove('active');b.querySelector('small').textContent=['来信一','来信二'][i]});say('选择另一封信先读。')};break}
case 'quest':{
 page('<div class="speech">'+stamp('情境试写　/　门外的两个人')+'<h2>“你怎么又迟到了？”</h2><div id="trace"></div></div>',prompt('下一句话，轮到你了。')+btns(['先说自己遇到的事','先确认对方等了多久'])+out('这段对话有两次选择。')+'<button id="reset">重新开始</button>')
 let step=0,first
 const rebuild=()=>{step=0;$('#trace').replaceChildren();$('.answers').outerHTML=btns(['先说自己遇到的事','先确认对方等了多久']);say('这段对话有两次选择。');select(next)}
 function next(i,b){$('#trace').insertAdjacentHTML('beforeend','<p>'+b.textContent+'</p>');if(step===0){step=1;first=i;let reply=i?'“二十分钟，我有点担心。”':'“你总有理由。”';$('#trace').insertAdjacentHTML('beforeend','<b>'+reply+'</b>');$('.answers').outerHTML=btns(['解释交通情况','约定下次提前发消息']);say('听到这句回应，再选一次。');select(next)}else{all('.answers button').forEach(q=>q.disabled=true);say(i?(first?'你们确认了担心的缘由，也约定了下一次的做法。':'下次有了安排，但这一次的等待还没被看见。'):'解释了缘由。下一次，对方该怎样知道你到哪里了？')}}
 select(next);$('#reset').onclick=rebuild;break}
case 'catgame':{
 page(svg(box(8,5,624,422,'#c78056',26)+box(37,27,566,315,'#ebbc8c',20)+box(189,36,291,251,ink,12)+box(203,49,263,225,'#98d1d6',5).replace('<rect','<rect class="sky"')+group(disc(279,111,46,'#ffdd76'),'sun')+path('M203 230L296 172 392 249 466 176V274H203Z','#689682')+box(328,40,12,247,ink)+box(188,139,291,12,ink)+group(path('M115 310Q105 177 215 230Q257 253 244 333H111Z','#f19232')+path('M144 240L146 175 185 200 227 175 235 236Q210 291 144 240Z','#f19232')+path('M114 318Q33 320 82 256','none','#f19232',25)+disc(172,228,5,ink)+disc(207,228,5,ink),'cat')+group(disc(447,287,88,ivory)+path('M386 269L368 172 415 203 497 202 528 167 512 272Z',ivory)+disc(448,281,72,ivory)+disc(421,263,6,ink)+disc(471,263,6,ink)+disc(448,280,9,ink)+path('M427 294Q448 310 469 294','none',ink,4),'pup')+box(21,346,594,18,'#a95636',8))+btns(['清早','午后','入夜']),stamp('角色日常　/　情境示意')+prompt('窗边的三个时刻。')+out('替这间屋子选一个时刻。')+call('cat','去看同题材的内容企划'))
 select(i=>{$('.sun').style.translate=[0,94,142][i]+'px '+[32,-22,184][i]+'px';$('.cat').style.translate=i===1?'66px 8px':'0 0';$('.pup').style.rotate=[-3,0,7][i]+'deg';$('.sky').style.fill=['#c1e7ef','#72b4d3','#4d5176'][i];say(['天亮了。是先去门口散步，还是等猫醒来？','窗边晒暖了。把哪块地方留给它们午睡？','太阳落下去，窗帘还留着一条缝。今晚由谁最后关灯？'][i])});break}
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const obj=stage.querySelector('svg,.letters,.news,.speech,.stack,.press')
 if(obj)ani(obj,{opacity:.3,scale:.95,translate:'0 13px'})
}
document.body.id='screenshot-ready'
})()
