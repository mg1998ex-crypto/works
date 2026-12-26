const P=Object.fromEntries(list.map(a=>[a.id,a]));
(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),set=(s,v)=>$(s).innerHTML=v
const shops=['法律书店','经济学书店','公共课堂'],positions=[-444,0,444]
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
let seed=463
const r=n=>(seed=seed*16807%2147483647)%n
const g=(x,y,content)=>`<g transform="translate(${x} ${y})">${content}</g>`
const box=(x,y,w,h,c,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${extra}/>`
const dot=(x,y,z,c)=>`<circle cx="${x}" cy="${y}" r="${z}" fill="${c}"/>`
const path=(d,c='none',s='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
const label=(y,str,size,c,space=0)=>`<text x="0" y="${y}" fill="${c}" font-size="${size}" font-family="Songti SC, STSong, serif" font-weight="700" text-anchor="middle" letter-spacing="${space}">${str}</text>`
const night='#141c32',cream='#ffe6ab',dark='#221b2e',gold='#ffb859'
function blocks(i){
 return rep(40,j=>g(j*64,-r(144)-20,box(0,0,49+r(50),650,['#ad6079','#713e61','#342747'][i])+box(13,-18,17,23,['#ad6079','#713e61','#342747'][i])+box(18,-28,2,12,'#693356')+rep(26,q=>box(8+q%4*14,14+Math.floor(q/4)*19,6,10,r(5)?'#2e2c493d':'#ffb657'))))
}
set('#distant',`<div id="sun"></div><svg aria-hidden="true" viewBox="0 0 2000 960" preserveAspectRatio="none">${rep(142,i=>dot(r(2000),r(430),r(3)*.65+.33,'#fff4c1b8'))}${rep(32,i=>box(r(2140)-240,210+r(270),40+r(330),r(3)+1,'#ffc99466'))}${rep(3,i=>g(-125+i*10,533+i*66,blocks(i)))}${rep(7,j=>path('M'+(1190+r(265))+' '+(160+r(105))+'q12 -1 16 7q5 -14 19 -12','none','#43233d',2.8))}</svg>`)
function tree(scale){
 let leaves=rep(182,i=>{let t=i*.876,rad=r(60);return dot(Math.cos(t)*rad,-124+Math.sin(t)*rad*.83,8+r(21),['#13283b','#183945','#254541','#243748','#5e5445'][r(5)])})
 return `<g transform="scale(${scale})">${box(-6,-130,12,130,dark)+leaves+path('M-2 0V-89L-38 -125M0 -53L39 -102M-11 -96L16 -145','none',night,5)}</g>`
}
function shelf(x,y){
 let colors=['#813f36','#7a392d','#282746','#484135','#72413d','#eba152','#1c4856','#99432e']
 return g(x,y,rep(4,i=>g(0,19*i,rep(14,j=>{let h=10+r(8);return box(5.5*j,19-h,4.7,h,colors[r(8)])+box(j*5.5,14,4,1,'#f6f7c379')})+box(-1,18,80,3,dark))))
}
function lamp(x,y=0){
 return g(x,y,box(-3,-196,6,196,night)+box(-9,-9,18,9,night)+box(-6,-34,12,26,night)+dot(0,-194,8,night)+path('M-12 -229H12L9 -198H-9Z',cream,night,3)+path('M-18 -229L0 -244L18 -229Z',night)+dot(0,-245,4,night)+dot(0,-215,66,'url(#halo)'))
}
function shop(i){
 const wall=['#a84337','#176467','#c17742'][i],trim=['#ffcc82','#71bca7','#ffd48e'][i],ink=['#4a2230','#123645','#612b32'][i]
 let top=[-342,-412,-332][i]
 let s=box(-203,top,406,-top,wall)+box(-203,top,406,15,ink)+box(-204,top,408,4,trim)
 s+=rep(24,h=>box(-202,top+17+12*h,404,1,'#00000024'))
 if(i!==1)s+=rep(60,j=>box(-199+(j%10)*41+(Math.floor(j/10)%2)*14,top+17+17*Math.floor(j/10),17+r(17),9,'#ffe09221'))
 if(i===0)s+=path('M-217 -355L0 -440L217 -355Z',ink,trim,4)+path('M-170 -364L0 -426L170 -364Z',wall,trim,2)+g(0,-390,dot(0,0,22,ink)+label(8,'⚖',25,cream))
 if(i===1)s+=path('M-211 -419L-163 -464H163L211 -419Z',night)+rep(14,j=>path('M'+(-185+j*27)+' -419l'+(8-j)+' -42','none','#4b5160',2))+box(-35,-487,70,64,ink)+dot(0,-460,28,night)+dot(0,-460,22,cream)+path('M-13 -467L0 -460V-477','none',ink,3)+path('M-43 -486L0 -513L43 -486Z',night)
 if(i===2)s+=box(-180,top-20,360,19,ink)+box(-135,top-40,270,19,wall)+box(-140,top-43,280,4,trim)+rep(9,j=>box(-116+j*28,top-35,7,11,ink))
 s+=rep(i===1?5:4,j=>{
 let x=(j-(i===1?2:1.5))*(i===1?73:94), y=top+42,h=-y-202
 return g(x,y,box(-29,-5,58,h+10,ink)+box(-22,0,44,h,'url(#glass)')+path('M-22 0L-4 0L-22 '+(h-3)+'Z',wall)+path('M22 0H5L22 '+(h-3)+'Z',wall)+box(-2,0,4,h,ink)+box(-25,h*.4,50,4,ink)+box(-32,h,64,6,trim)+box(-21,h-14,42,14,ink)+rep(10,n=>dot(-20+r(40),h-15-r(11),r(5)+2,['#133c39','#365138','#cc5a40'][r(3)])))
 })
 s+=box(-210,-188,420,9,night)+box(-204,-179,408,178,ink)+box(-191,-173,382,49,wall)+box(-187,-169,374,41,ink)+label(-139,shops[i],26,cream,5)+rep(2,j=>g(j?156:-156,-149,dot(0,0,9,trim)+dot(0,0,6,ink)))
 const windows=[-180,63].map(x=>g(x,-108,box(0,0,118,86,'url(#glass)')+(i===2?box(10,13,96,33,'#28534c')+box(15,18,57,2,cream)+box(15,24,83,2,cream)+box(15,29,70,2,cream)+box(3,67,112,19,dark)+rep(3,j=>g(25+j*32,58,dot(0,0,8,night)+dot(0,15,11,night))):shelf(3,6)+shelf(79,6))+box(79,0,6,86,ink)+box(0,0,118,86,'#ffad4326')+box(0,0,118,13,'#ffce76b8')+rep(4,j=>box(j*38.5,0,4,86,ink))+box(0,50,118,3,ink)+box(-5,85,128,6,trim))).join('')
 s+=windows+box(-44,-118,88,118,wall)+box(-35,-106,70,103,ink)+box(-30,-101,60,78,'url(#glass)')+box(-2,-102,4,82,ink)+box(-31,-61,62,4,ink)+dot(10,-41,4,gold)+box(-54,-4,108,6,trim)
 if(i===0)s+=g(-192,-125,rep(24,j=>g(j*16,0,box(0,0,16,23,j%2?'#c14638':cream)+dot(8,22,8,j%2?'#c14638':cream))))
 if(i===1)s+=rep(2,j=>g(j?111:-111,-119,path('M-70 0H70L80 17H-80Z',trim)+box(-80,17,160,6,'#0b3138')))
 if(i===2)s+=rep(4,j=>g(-171+j*114,-123,box(-1,0,2,23,dark)+dot(0,23,11,'#d7392d')+dot(0,23,8,'#ff8f44')+dot(0,23,29,'url(#halo)')))
 s+=rep(2,j=>g(j?191:-191,0,box(-9,-176,18,176,trim)+box(-7,-174,14,171,wall)+box(-17,-22,34,22,ink)+box(-20,-12,40,12,night)))
 for(let x of [-161,82])s+=g(x,-28,rep(14,j=>dot(-12+r(30),-5-r(18),r(8)+4,['#18333a','#264849','#446334'][r(3)]))+path('M-18 0H18L13 28H-13Z','#994b36')+box(-19,0,38,5,trim))
 s+=g(-82,-52,path('M-17 56L-15 1H18L21 56Z',night,'#e99656',4)+label(23,'OPEN',9,cream)+box(-8,30,20,2,cream)+box(-8,35,15,2,cream))
 return s
}
let wire=path('M-1050 -573Q0 -245 1050 -573','none',night,3)+rep(45,j=>{let x=j*47-1034;return g(x,-409-x*x*.000149,box(-1,0,2,13,night)+dot(0,14,4,cream)+dot(0,14,23,'url(#halo)'))})
let buildings=positions.map((x,i)=>g(x,0,'<g class="frontShop" data-open="'+i+'">'+shop(i)+'</g>')).join('')
let edges=rep(2,j=>g(j?660:-1300,0,box(0,-296,640,300,'#592f41')+rep(7,i=>box(i*90+14,-268,48,70,'url(#glass)')+box(i*90+14,-134,60,103,'url(#glass)'))+box(0,-165,640,33,night)+box(0,-308,640,16,night)))
set('#facades',`<svg viewBox="-1400 -640 2800 1280" width="2800" height="1280"><defs>
<linearGradient id="glass" x2="0" y2="1"><stop stop-color="#e98a4f"/><stop offset=".45" stop-color="#ffdd83"/><stop offset="1" stop-color="#ffac4d"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#fffacc"/><stop offset=".2" stop-color="#ffb753" stop-opacity=".68"/><stop offset="1" stop-color="#ff9332" stop-opacity="0"/></radialGradient>
</defs>${box(-1400,-6,2800,646,'#171a30')+box(-1400,0,2800,28,'#574051')+box(-1400,27,2800,6,'#c57250')+rep(700,i=>box(r(2700)-1350,r(185)+35,r(90)+1,r(5)+1,['#96505355','#e8944c33','#82535844'][r(3)]))+edges+buildings+wire+rep(4,j=>g(-666+444*j,0,lamp(0)))+g(-696,8,tree(1.7))+g(705,8,tree(1.9))}</svg>`)
set('#foreground',`<svg viewBox="-1300 -570 2600 1140" width="2600" height="1140">${rep(2,j=>g(j?783:-783,110,tree(2.8)+lamp(j?-116:116)))+g(314,51,rep(2,i=>dot(i*66,0,23,'none').replace('/>',' stroke="#11172b" stroke-width="5"/>'))+path('M0 0L26 -32L37 0H0M37 0L61 -29L66 0M-1 0L24 -31H60L56 -43H72M26 -29V-40H13','none','#ef9868',4))}</svg>`)

set('#mapline',positions.map((x,i)=>'<button data-open="'+i+'"><svg viewBox="-240 -525 480 550" aria-hidden="true">'+shop(i)+'</svg><span>'+['核对约定','试算月租','交换判断'][i]+' ↗</span></button>').join(''))
const short=matchMedia('(max-height:540px) and (min-width:500px)')
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),tiny=matchMedia('(max-width:780px)')
let active=0,center=positions[0],anim,done=false
const clamp=x=>Math.min(1,Math.max(0,x))
function draw(){
 const cam=$('#camera'),w=cam.clientWidth,h=cam.clientHeight,flat=short.matches,m=tiny.matches&&!flat
 const max=flat?h*.84:$('#walk').offsetHeight-h
 const p=clamp(-$('#walk').getBoundingClientRect().top/Math.max(1,max)),v=reduce.matches?+(p>.48):p*p*(3-2*p)
 const zoom=flat?Math.min(w/1140,h/960):Math.min(w/(m?475:950),h/(m?1520:750)),base=flat?Math.min(w/2280,h/850):Math.min(w/(m?1150:1460),h/(m?980:1090))
 const scale=base+(zoom-base)*v
 if(Math.abs(positions[active]-center)>.03){center=reduce.matches?positions[active]:center+(positions[active]-center)*.13;queue()}
 const x=(flat?.179*w*(1-v):0)+(flat?-.292*w:m?0:-.266*w)*v-center*v*scale
 const y=(flat?.818:m?.709:.83)*h*(1-v)+(flat?.741:m?.378:.688)*h*v
 $('#facades').style.transform=`translate(${x}px,${y}px) scale(${scale})`
 $('#foreground').style.transform=`translate(${x*1.18}px,${y}px) scale(${scale*1.045})`
 $('#distant').style.transform='translate('+(-center*v*.013)+'%,'+(-v*(m?21:1))+'%)'
 $('#walk').style.setProperty('--move',v)
 $('#walk').classList.toggle('inside',v>.48)
 }
function queue(){if(!anim)anim=requestAnimationFrame(()=>{anim=null;draw()})}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue)
reduce.addEventListener('change',queue)
function choose(i,move=true){
 active=i
 all('#stations article').forEach((e,j)=>e.hidden=i!==j)
 all('.frontShop').forEach((store,j)=>store.classList.toggle('current',i===j))
 all('.route button').forEach((e,j)=>e.setAttribute('aria-pressed',i===j))
 $('#prev').textContent=i?'← '+shops[i-1]:'← 街口'
 $('#next').textContent=i===2?'查看课堂回执 ↓':shops[i+1]+' →'
 if(move){
  const end=scrollY+$('#walk').getBoundingClientRect().bottom-$('#camera').offsetHeight
  const start=scrollY+$(short.matches?'#stations':'#classroom').getBoundingClientRect().top-(short.matches?46:76)
  scrollTo({top:Math.min(end,start),behavior:reduce.matches||$('#walk').classList.contains('inside')?'instant':'smooth'})
  $('#stations article:not([hidden]) h3').focus({preventScroll:true})
 }
 queue()
}
all('[data-open]').forEach(el=>el.onclick=()=>choose(+el.dataset.open))
$('#prev').onclick=()=>active?choose(active-1):$('#walk').scrollIntoView({behavior:reduce.matches?'instant':'smooth'})
$('#next').onclick=()=>{
 if(active!==2)return choose(active+1)
 $('#decisionTitle').focus({preventScroll:true})
 $('#receipt').scrollIntoView({behavior:reduce.matches?'instant':'smooth'})
}
choose(0,false)
set('#cartons',rep(40,()=>'<i></i>'))
const cartons=all('#cartons i')
let law=''
function update(){
 let v=+$('#rent').value
 $('#value').textContent=v.toLocaleString()+' 元'
 $('#rent').setAttribute('aria-valuetext',v.toLocaleString()+' 元')
 cartons.forEach((el,n)=>el.classList.toggle('packed',n<(v-3000)/150))
 $('#cost').textContent='与原租金相比，每月需多卖 '+((v-3000)/15)+' 本书。'
 $('#review').textContent=(law||'先考虑原租户的续租条件。')+' 若月租调整到 '+v+' 元，书店每月需额外卖出 '+(v-3000)/15+' 本书来补足差额。'
}
$('#rent').oninput=update;update()
function respond(selector,fn){
 all(selector).forEach((el,j)=>el.onclick=()=>{all(selector).forEach(a=>a.setAttribute('aria-pressed',a===el));fn(j)})
}
respond('.verdict',i=>{
 law=i?'你想先核对两份报价。':'你希望书店能优先续租。'
 $('#lawAnswer').textContent=i?'你抓住了“同等条件”。除了月租，再比较租期、用途与装修成本。':'还有个前提没有问清。两家提出的租期、租金和用途都一样吗？'
 update()
})
respond('.vote',i=>$('#decision').textContent=['书店留下来了。谁愿意为留住一处公共阅读空间承担差价？','业主的收入增加了。街坊原来的读书会去哪里？','咖啡馆和书店共享空间。安静阅读和接待客人的时段怎样协调？'][i])

const added=[{"id": "bound", "n": "亲子边界测评", "a": "以亲子关系中的边界为切入点，整理问题与页面原型。现阶段作为互动设计探索。", "b": "以亲子关系中的边界为切入点，整理问题与页面原型。现阶段作为互动设计探索。", "l": "H5原型", "t": "原型", "link": "work/bound/index.html"}, {"id": "chance", "n": "AI商机日报", "a": "把零散的行业线索收进日报，作为进一步研究的起点。线索不代表成交。", "b": "把零散的行业线索收进日报，作为进一步研究的起点。线索不代表成交。", "l": "线索整理脚本", "t": "实验", "link": "work/chance/index.html"}, {"id": "shop", "n": "小商品创意", "a": "从日常能用到的小物件出发，记录尚未验证的产品方向。", "b": "从日常能用到的小物件出发，记录尚未验证的产品方向。", "l": "初稿", "t": "构想", "link": "work/shop/index.html"}, {"id": "newsector", "n": "新行业研究工作台", "a": "按问题梳理新行业，留存资料与比较过程，作为进入陌生领域的研究工具。", "b": "按问题梳理新行业，留存资料与比较过程，作为进入陌生领域的研究工具。", "l": "工作资料", "t": "研究", "link": "work/newsector/index.html"}]
for(const x of added)P[x.id]=x
const groups=rooms.venture[5].map(([k,ids],i)=>[k,[...new Set((ids+[' bound shop','','',' chance newsector'][i]).split(' '))].join(' ')])
const keys=groups.flatMap(g=>g[1].split(' '))
const trial={bound:'用两个同类情境对照问题是否清楚。',shop:'带着草图，记录实际使用者的第一个困惑。',chance:'对照原始出处，判断一条线索是否可复核。',newsector:'在新行业中找出三家可互相对照的样本。',
 robot:'请使用者纠正一个称呼，再测试删除。下一次回复会怎样变化？',mirror:'拟让使用者用两种搭配参与相似场合，隔一周回访穿着体验。',campus:'先在一间书店办一场跨学科讨论，记录多少人愿意再来。',meaning:'选一次团队分歧，听不同成员分别解释同一条组织原则。',onehundred:'回查首批案例的上下文，区分当事人原话与作者判断。',table:'试着让两个人交换角色，观察哪条规则让人更愿意开口。',murder:'试跑纸面线索，记录参与者在哪条信息上卡住。',cardsbiz:'用一张样卡测量交付时间，记录需要返工的地方。',ecom:'用同一样品对照两种渠道的上架、沟通和售后耗时。',leader:'先试一次边界练习，回访参加者能否把它用在真实沟通中。',virtual:'用相同脚本比较真人与数字人两个版本，观察观众能否复述要点。',pitch:'选一个已完成的镜头，把试算工时与实际记录作对照。',routes:'拆出一次可以独立交付的服务，逐项估算接单到维护的时间。',bookplans:'一周后回访，看看使用者会不会重开保存的词卡继续创作。',business:'找出一个用户喜欢却不愿付费的例子，回看成本和付款人。',culture:'把一次公开表彰与实际资源分配放在一起，核对两者是否一致。',workshop:'用同一件产品模拟两次初次沟通，比较能否找出具体需求。'}
const extras={
 bookplans:'<a href="linggan/index.html">打开「灵感」独立站 ↗</a>',mirror:'<a href="fashion/index.html">对照穿搭成果 ↗</a>',campus:'<button data-visit>进入微型大学区 ↑</button>',pitch:'<a href="cinema/index.html">查看影像作品 ↗</a>',robot:`<div class="memory"><label for="robotName">称呼记忆 · 网页模拟</label><div><input maxlength="12" autocomplete="off" id="robotName" value="小海"><button id="remember">记住或更正</button><button id="forget">清除</button></div><output id="reply">只在当前页面演示，请用虚构称呼。</output></div>`}
let filter=0
set('#state',$('#state').innerHTML+[...new Set(keys.map(k=>stageOf(k)))].map(t=>'<option>'+t+'</option>').join(''))
set('#categories',['全部',...groups.map(x=>x[0])].map(t=>'<button>'+t+'</button>').join(''))
// Four shopfronts link the case study to the catalogue. Each window is a project.
function district(i){
 const facade=['#af5041','#22716a','#6b527d','#a6622f'][i]
 const sign=['产品工坊','街角书屋','放映厅','研究室'][i]
 const roof=[
   path('M-88 -116v-24l62 -26v26l58 -26v26l56 -26v50Z',facade)+box(-77,-173,13,40,dark),
   path('M-100 -119L0 -180L100 -119Z',dark,cream,2)+path('M-77 -123L0 -171L77 -123Z',facade)+dot(0,-145,13,cream)+path('M-7 -146L0 -144v-10','none',dark,2),
   box(-85,-147,170,28,facade)+box(-49,-158,98,14,facade)+box(-33,-167,66,14,facade)+rep(13,i=>dot(i*12-72,-133,2.5,cream)),
   box(-77,-152,154,38,facade)+box(-84,-154,168,7,dark)+rep(8,i=>box(i*17-65,-142,10,17,dark))
 ][i]
 const objects=[
  dot(0,0,11,dark)+box(-17,-11,34,24,dark,'rx="4"')+dot(6,-1,3,cream)+dot(-6,-1,3,cream)+box(-1,-19,2,10,dark)+dot(0,-19,3,dark),
  rep(6,n=>box(-20+7*n,-10+(n%3)*4,6,26-(n%3)*4,n%2?facade:dark))+box(-22,16,44,4,dark),
  box(-23,-12,46,28,dark)+path('M-4 -6V10L9 2Z',cream)+rep(6,n=>dot(-17+7*n,-9,1,cream)),
  box(-14,-17,28,35,dark,'rx="2"')+box(-10,-13,20,8,cream)+rep(9,n=>box(-9+n%3*7,-1+Math.floor(n/3)*6,4,4,cream))
 ][i]
 const building=box(-90,-120,180,120,facade)+roof+
  box(-98,-119,196,5,dark)+box(-82,-110,164,32,dark)+label(-88,sign,18,cream,3)+
  rep(2,j=>g(j?53:-53,-37,box(-31,-29,62,58,dark)+box(-28,-26,56,51,'url(#glass)')+objects))+
  box(-18,-66,36,66,dark)+box(-14,-63,28,47,'url(#glass)')+box(-15,-45,30,3,dark)+dot(10,-10,2,gold)+
  rep(12,n=>g(n*16-88,-76,box(-8,0,16,9,n%2?facade:cream)+dot(0,9,8,n%2?facade:cream)))
 return '<svg aria-hidden="true" viewBox="-148 -201 296 218">'+box(-146,0,292,6,night)+building+
 '<g transform="translate(-115 0) scale(.48)">'+lamp(0)+'</g><g transform="translate(115 0) scale(.38)">'+lamp(0)+'</g></svg>'
}
set('#register',groups.map(([title,ids],j)=>{
 return `<section class="district" aria-labelledby="district${j}"><div class="shopSign"><div class="lit">${district(j)}</div><h3 id="district${j}">${title}</h3><small>0${j+1} 号街区　/　<span></span></small></div><div class="windows">`+
 ids.split(' ').map(k=>{
 let i=keys.indexOf(k)
 let a=P[k]
 return `<details data-id="${k}"><summary><i>${String(i+1).padStart(2,'0')}</i><span>${a.n}</span><em>${a.l}</em><small>${stageOf(k)}</small></summary><div class="detail"><div><h3>${a.a}</h3><p>${a.b}</p><a data-project="${k}" href="${a.link||("project/"+k+"/index.html")}">项目介绍 ↗</a> ${extras[k]||''}</div><dl><dt>已有材料</dt><dd>${a.l}</dd><dt>可尝试的验证</dt><dd>${trial[k]}</dd></dl></div></details>`
 }).join('')+'</div></section>'
}).join('')+'<p id="empty" hidden>没有找到相关记录。可重置后再搜索。</p>')
$('[data-visit]').onclick=()=>choose(0)
$('#remember').onclick=()=>{let s=$('#robotName').value.trim();$('#reply').textContent=s?'你好，'+s+'。修改称呼后再点一次即可更正。':'请先写一个虚构称呼。'}
$('#forget').onclick=()=>{$('#robotName').value='';$('#reply').textContent='已清除称呼，重新认识一下吧。'}
const compact=t=>t.normalize('NFKC').toLowerCase().replace(/\s/g,'')
function search(){
 let n=0,s=$('#state').value,q=compact($('#q').value)
 all('details').forEach((el,i)=>{
 let k=el.dataset.id,a=P[k]
 let keep=(!filter||groups[filter-1][1].split(' ').includes(k))&&(!s||stageOf(k)===s)&&[a.n,a.a,a.b,a.l,stageOf(k),trial[k],el.closest('.district').querySelector('h3').textContent].some(txt=>compact(txt).includes(q))
 el.hidden=!keep
 if(keep)n++
 })
 all('.district').forEach(d=>{
   const count=d.querySelectorAll('details:not([hidden])').length
   d.hidden=!count
   d.querySelector('.shopSign span').textContent=count+' 项记录'
 })
 $('#total').textContent=n+' / '+keys.length
 $('#empty').hidden=!!n
}
respond('#categories button',i=>{filter=i;search()})
$('#state').onchange=$('#q').oninput=search
$('#clear').onclick=()=>{$('#q').value=$('#state').value='';$('#categories button').click()}
$('#categories button').click()
const end=()=>{
 const price=+$('#rent').value,chosen=all('.vote').findIndex(b=>b.getAttribute('aria-pressed')==='true')
 $('#clause').textContent=$('.verdict[aria-pressed="true"]')?.textContent||'还未判断'
 $('#rentCopy').textContent=price.toLocaleString()+' 元'
 $('#extraBooks').textContent=(price-3000)/15+' 本'
 $('#choiceCopy').textContent=chosen<0?'尚未选择':all('.vote')[chosen].textContent
 $('#followup').textContent=chosen<0?'如果这条街也是你每天回家的路，你希望街角留下什么？带着租金这笔账，回到公共课堂投一票。':[
 '你想保留书店。假如每月需要再卖 '+(price-3000)/15+' 本书，你愿意加入怎样的读书会，让它有机会留下来？',
 '你选择提高租金。原来每周来读书的人，还能去街上哪一个地方相聚？',
 '你把同一间店交给两种生意。让咖啡馆和书店各自选半天，谁会先开门？'
 ][chosen]
}
for(const e of all('.verdict,.vote'))e.addEventListener('click',end)
$('#rent').addEventListener('input',end)
end()
// Follow the visitor. Never drive the scroll position from an observer.
if ('IntersectionObserver' in window) {
 const lights=new IntersectionObserver(events=>{
  for(const e of events)e.target.classList.toggle('visible',e.isIntersecting)
 },{threshold:.12})
 for(const el of all('.shopSign,.stub'))lights.observe(el)
}
for(const el of all('.verdict,.vote')){
 el.addEventListener('click',()=>{
  const note=el.closest('article').querySelector('output')
  if(!reduce.matches&&note.animate)note.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})
 })
}
// Persist only the choices required to resume this tour. Never capture text from the robot demo.
const pressed=s=>all(s).findIndex(b=>b.getAttribute('aria-pressed')==='true')
window.sampleState={
 capture:()=>({filter,rent:+$('#rent').value,verdict:pressed('.verdict'),vote:pressed('.vote'),active}),
 restore(data){
  if(!data)return
  const {filter:f,rent,verdict,vote,active:station}=data
  if(Number.isInteger(f)&&f>=0&&f<=groups.length)all('#categories button')[f].click()
  if(Number.isInteger(rent)&&rent>=3000&&rent<=9000&&rent%150===0)$('#rent').value=rent
  if([0,1].includes(verdict))all('.verdict')[verdict].click()
  if([0,1,2].includes(vote))all('.vote')[vote].click()
  if([0,1,2].includes(station))choose(station,false)
  update();end()
 }
}
draw()
document.body.id='screenshot-ready'
})()
