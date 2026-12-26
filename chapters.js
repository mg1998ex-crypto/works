(()=>{
const k=homeOf[id],room=rooms[k],cfg=editions[id],content=$('#content')
if(!room)return
const rep=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
const pad=n=>String(n).padStart(2,'0'),img=(s,c='')=>`<img src="${s}" alt="" class="${c}">`
const ids=roomIds(k),n=ids.indexOf(id)
let others=[...new Set([...(connected[id]||'').split(' '),ids[(n+1)%ids.length],...(related[id]||[]),ids[(n+ids.length-1)%ids.length]])].filter(j=>j&&j!==id&&P[j])
document.body.dataset.book=k
document.body.style.setProperty('--room',room[4])
$('.navindex').insertAdjacentHTML('beforebegin',`<a class="upstream" href="${roomUrl(k)}">←　${room[0]}</a>`)
$('.rubric').innerHTML=`<a href="${roomUrl(k)}">${room[0]}　 /　 ${stageOf(id)}</a>`
const gate=others[0]
html('#related',`<a class="nextWork" href="${url(gate)}">${img('covers/'+gate+'.jpg')}<div><small data-qa-text>${rooms[homeOf[gate]][0]}　/　${stageOf(gate)}</small><h2>${P[gate].n}　↗</h2><p>${P[gate].a}</p></div></a><div class="family"><a href="${roomUrl(k)}">←　${room[0]}</a>${others.slice(1,5).map(j=>`<a href="${url(j)}">${P[j].n}</a>`).join('')}<a href="archive/index.html">全部主题　☰</a></div>`)
const clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>t*t*(3-2*t),reduced=()=>reduceMotion.matches||params.has('reducedMotion')
const anim=[],register=(el,f)=>{if(el)anim.push([el,f])}
const put=(e,o)=>Object.assign(e.style,o)
register($('.nextWork'),(e,r)=>put(e.firstChild,{transform:'scale('+(1+.22*(1-r))+') translateX('+(1-r)*6+'%)'}))
const scenes={
campus:'street',ice:'dive',wind:'fly',talent:'bloom',robot:'memory',clock:'hours',models:'bits',radar:'sweep',pm:'kanban',brain:'archive',review:'sun',workflows:'wires',marketing:'ads',sales:'talk',n5:'fill',travel:'trail',bugs:'microscope',kana:'flip',jl:'karaoke',weiping:'rush',cat:'roofs',door:'doors',life:'chat',short:'cuts',sword:'slash',alch:'fire',police:'parcel',bio:'letter',tarot:'deal',stories:'page',filmideas:'drive',magic:'temple',food:'plate',ways:'wheel',fabric:'loom',eq:'listen',transcript:'tape',sop:'manual',holmes:'clue',myth:'earth',studio:'threads',mckee:'beats',learning:'sprout',mind:'focus',culture:'tower',business:'scales',world:'atlas',feel:'colours',mentor:'whisper',meaning:'brush',onehundred:'counts',table:'tabletop',murder:'suspects',cardsbiz:'wish',ecom:'delivery',leader:'balance',virtual:'broadcast',pitch:'cost',manage:'schedule',language:'ink',culturelab:'sampling',songlab:'lyric',fiction:'tunnel',animate:'loupe',notes:'notes',routes:'path',bookplans:'collect',reflections:'ripples',detect:'palm',screen:'petals',essay:'voice',star:'night',workshop:'target',mechanic:'beacon'}
const scene=scenes[id],is=(...a)=>a.includes(scene)
const print=(svg,i)=>svg.replaceAll('id="','id="c'+i+'-').replaceAll('url(#','url(#c'+i+'-')
const svg=h=>`<svg aria-hidden="true" viewBox="0 0 1200 750" preserveAspectRatio="none" class="stageLine">${h}</svg>`
const line=(d,w=3)=>`<path d="${d}" stroke="currentColor" stroke-width="${w}" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="calc(1 - var(--p))"/>`
const graph=()=>svg(rep(4,i=>line('M-5 '+(180+i*115)+'H230L420 386H820L1000 '+(160+i*140)+'H1210',i===2?7:2)))
function episode(){
 let shell=$('.journal'),memo=$('.next')
 const chapter=document.createElement('section')
 chapter.className='chapter '+scene
 const art=i=>print(drawing(id,cfg.obj,i,cfg.opts[i]),i)
 const land=print(landscape(id,cfg.env,n+14),'city')
 const stack=(f)=>rep(3,i=>`<div class="plane face${i}">${f(i)}</div>`)
 const all=stack(art),tag=(x,c='')=>`<div class="mark ${c}">${x}</div>`
 const rings=m=>rep(m,i=>`<i class="ring" style="--i:${i}"></i>`)
 const paper=()=>stack(i=>`<div class="sceneNote"><em>${pad(i+1)}</em><b>${cfg.opts[i]}</b><span>${cfg.desc[i]}</span></div>`)
 let visual=all,sky='',layout='west',motion,accent='#ffc976',base='#18233a',a=cfg.opts,d=cfg.desc
 const film={rush:'hajimete',beats:'town-story',slash:'light',cuts:'lhasa',cost:'ferry',beacon:'fold',loupe:'h3',tape:'ferry',sampling:'ferry'}
 const stills=()=>stack(i=>img('cuts/'+film[scene]+'-'+i+'.jpg'))
 const title=cfg.label
 switch(scene){
 case 'street':sky=land;visual=all;layout='skyline';motion=(e,p)=>put(e,{transform:`translateX(${(1-2*p)*30}vw) scale(1.53)`});break
 case 'dive':base='#052e40';sky='<div class="water"></div>'+rings(7);layout='east';motion=(e,p)=>put(e,{transform:`translateY(${(0.5-p)*(innerWidth<761?19:54)}vh) scale(${innerWidth<761?1:1.45})`});break
 case 'fly':sky=land+svg(line('M0 540 Q340 50 630 405 T1250 215',4));layout='skyline';visual=tag('42')+all;motion=(e,p)=>put(e,{transform:`translate(${(p-.5)*61}vw,${-Math.sin(p*Math.PI*2)*11}vh) rotate(${-16*Math.cos(p*6.28)}deg) scale(.68)`});break
 case 'bloom':case 'sprout':sky=land;layout=scene==='bloom'?'east':'west';visual=tag(scene==='bloom'?'生':'知')+all;motion=(e,p)=>put(e,{transform:`translateY(${(1-p)*22}%) scale(${.55+p*.65}) rotate(${(1-p)*-14}deg)`});break
 case 'memory':base='#062e32';accent='#87fcde';sky=graph();visual=all+tag('小海','recall');layout='east';break
 case 'bits':case 'counts':{
 let binary=scene==='bits';base=binary?'#071b28':'#611e23';layout=binary?'west':'east';visual='<div class="array">'+rep(binary?128:100,i=>`<i style="--i:${i}">${binary?i%2:pad(i+1)}</i>`)+'</div>';break}
 case 'sweep':case 'hours':case 'schedule':case 'wheel':case 'target':case 'ripples':case 'colours':case 'focus':case 'earth':case 'atlas':case 'plate':
 base=({sweep:'#002d29',hours:'#06213b',schedule:'#573624',wheel:'#792628',earth:'#673e18',atlas:'#20395c',colours:'#553248',focus:'#3f3553',ripples:'#183936',plate:'#283a2b'})[scene]||'#61342a'
 layout=is('hours','atlas','wheel','focus','plate')?'east':'west'
 visual=rings(is('sweep','ripples','plate')?9:4)+all
 if(is('hours','schedule'))visual+=rep(12,i=>`<b class="hour" style="--i:${i}">${i||12}</b>`)
 if(is('sweep','target'))visual+='<div class="scanner"></div>'
 motion=(e,p)=>put(e,{transform:`scale(${(is('focus','atlas','plate')?1.55-p*.65:.68+p*.37)}) rotate(${is('ripples','earth','wheel','colours')?p*150:0}deg)`});break
 case 'fire':case 'night':case 'petals':case 'sun':case 'roofs':case 'drive':case 'temple':case 'tower':
 sky=land+rep(scene==='sun'?1:38,i=>`<i class="fleck" style="--dx:${i*37%103}%;--dy:${i*i*7%99}%;--run:${(1+i%5)*19}vh"></i>`)
 layout=is('roofs','drive','sun')?'skyline':is('night','tower')?'east':'west'
 motion=(e,p)=>put(e,{transform:is('drive','roofs')?`translate(${(p-.5)*70}vw,${(1-p)*14-8}vh) rotate(${scene==='drive'?-p*20:0}deg) scale(.7)`:is('temple','fire')?`scale(${.7+p*.73}) translateY(${10-p*13}%)`:`translateY(${(p-.5)*28}%) rotate(${(p-.5)*25}deg)`});break
 case 'path':case 'delivery':case 'trail':case 'parcel':case 'wires':case 'threads':
 sky=is('wires','threads')?graph():land+svg(line('M-20 440 Q300 690 620 400 T1250 415',4));layout=is('delivery','threads')?'west':'skyline';visual=all
 motion=(e,p)=>put(e,{transform:`translate(${(p-.5)*(layout==='west'?28:69)}vw,${Math.sin(p*Math.PI*2)*9}vh) scale(${is('parcel','delivery')?.54:.86}) rotate(${(p-.5)*(is('threads')?0:40)}deg)`});break
 case 'talk':case 'chat':case 'whisper':case 'broadcast':case 'listen':
 base=({chat:'#61361e',whisper:'#534560',broadcast:'#242036',listen:'#0a3b47',talk:'#243f33'})[scene]
 layout=is('talk','whisper')?'west':'east';visual=scene==='broadcast'?all+tag('● REC'):paper();break
 case 'rush':case 'beats':case 'slash':case 'cuts':case 'cost':case 'beacon':case 'loupe':case 'tape':case 'sampling':
 base='#0b0f18';layout=is('cost','beats','tape')?'east':is('cuts','sampling')?'west':'filmwide';visual=stills()
 if(is('beacon','slash','loupe'))visual+=tag(scene==='slash'?'剑':scene==='beacon'?'灯':'◎')
 if(is('tape','sampling'))sky=waves();break
 case 'lyric':case 'voice':case 'karaoke':
 sky=waves();layout=is('karaoke')?'skyline':scene==='voice'?'east':'west';base=scene==='karaoke'?'#14564f':scene==='voice'?'#632e27':'#221935';visual=stack(i=>tag(a[i]));break
 case 'flip':case 'fill':case 'brush':case 'ink':
 base=is('brush','fill')?'#762619':'#133f45';visual=stack(i=>tag(a[i]));layout=is('fill','ink')?'east':'west'
 sky=svg(rep(14,i=>line('M'+i*95+' 0V750',.6))+rep(8,i=>line('M0 '+i*95+'H1200',.6)));break
 case 'loom':sky=rep(22,i=>`<u style="--i:${i}"></u>`);visual=all;layout='east';break
 case 'doors':case 'tunnel':case 'microscope':case 'clue':sky=land;visual=all;layout=is('tunnel','clue')?'east':'west';motion=(e,p)=>put(e,{transform:`scale(${.48+p*1.1}) rotate(${scene==='microscope'?p*-65:0}deg)`,clipPath:`circle(${20+p*51}%)`});break
 case 'scales':case 'balance':sky=svg(line('M0 375H1200',4));visual=all;layout=scene==='balance'?'west':'east';motion=(e,p)=>put(e,{transform:`rotate(${Math.sin(p*6.28)*23}deg)`});break
 default:
 visual=is('deal','tabletop','palm')?stack(i=>`<div class="cardface">${art(i)}<b>${a[i]}</b></div>`):paper()
 layout=is('suspects','kanban','ads','collect')?'skyline':is('deal','letter','notes','archive','wish')?'east':'west'
 base=({notes:'#345449',kanban:'#652e22',archive:'#142c4a',palm:'#4a1e47',deal:'#2e1844',tabletop:'#114d3c',wish:'#9d3942',suspects:'#231f1b',collect:'#2d4265',letter:'#724132',page:'#40332d',manual:'#1b3940'})[scene]||'#613e22'
 }
 function waves(){return '<div class="signals">'+rep(108,i=>`<i style="--i:${i};height:${Math.abs(6+Math.sin(i*15)*56*Math.sin(i*.25))}%"></i>`)+'</div>'}
 chapter.classList.add(layout)
 chapter.style.setProperty('--deep',base);chapter.style.setProperty('--lit',accent)
 chapter.innerHTML=`<div class="camera"><div class="sky">${sky}</div><div class="props" aria-hidden="true">${visual}</div><div class="voiceover"><small>${title}　 /　 ${film[scene]?'关联镜头示例':'演示'}</small><div class="takes">${rep(3,i=>`<div><strong>${a[i]}</strong><p>${d[i]}</p></div>`)}</div></div><div class="scrubber">${rep(3,i=>`<button type="button">${a[i]}</button>`)}</div></div>`
 content.before(chapter)
 const prop=chapter.querySelector('.props'),frames=Array.from(prop.querySelectorAll('.plane')),takes=chapter.querySelectorAll('.takes>div'),controls=chapter.querySelectorAll('button'),bits=chapter.querySelectorAll('.array i')
 let last=-1
 function set(p){
 let i=p<.3?0:p<.7?1:2
 chapter.style.setProperty('--p',p.toFixed(4))
 if(motion)motion(prop,p)
 if(i!==last){
  last=i
  takes.forEach((t,j)=>{t.classList.toggle('live',i===j);controls[j].setAttribute('aria-pressed',i===j)})
  if(scene==='memory')prop.querySelector('.recall').textContent=['小海','阿海','已清除'][i]
 }
 frames.forEach((f,j)=>{
 let x=j-2*p,angle=0,zoom=1,X=0,Y=0,opacity=clamp(1.85-Math.abs(x)*2.7),extra=''
 if(!film[scene]&&!prop.querySelector('.sceneNote,.cardface')&&!is('flip','fill','brush','ink','lyric','karaoke','voice'))opacity=i===j?1:0
 if(is('kanban','ads','suspects','collect','notes','archive','wish','page','letter','manual','talk','chat','whisper','listen','deal','tabletop','palm')){
  opacity=i===j?1:.57
  if(is('talk','chat','whisper','listen')){X=(j%2?1:-1)*8;Y=(j-1)*29;opacity=j>i?0:opacity}
  else if(is('kanban','ads','suspects','collect')){X=(j-1)*69;angle=(j-1)*(scene==='kanban'?0:10);Y=i===j?-7:3;zoom=i===j?1:.81}
  else {X=x*36;Y=8*Math.abs(x);angle=x*(is('manual','archive')?0:13);zoom=1-.2*Math.abs(x)}
  f.style.zIndex=i===j?'3':'1'
 }else if(film[scene]){
  zoom=1.1+.24*p
  if(is('cuts','cost','tape','beats','rush')){X=x*(scene==='rush'?79:14);Y=x*(scene==='rush'?0:47);angle=x*(scene==='beats'?10:0);opacity=1-Math.abs(x)*.44}
  if(scene==='slash')extra=`skewX(${x*9}deg)`
  if(scene==='beacon')f.style.filter='brightness('+(.32+.84*p)+')'
 }else if(is('ink','brush','flip','fill','karaoke','lyric','voice')){Y=x*46;extra=is('flip','fill')?`rotateY(${x*90}deg)`:'';angle=scene==='brush'?x*45:0}
 put(f,{opacity,transform:`translate(${X}%,${Y}%) rotate(${angle}deg) scale(${zoom}) ${extra}`})
 })
 bits.forEach((e,j)=>{e.style.opacity=scene==='bits'?(j<128*(1-p*.75)?1:.09):(j<16?1:.19);e.style.transform='translateY('+((1-clamp(p*2-j/bits.length))*20)+'px)'})
 }
 controls.forEach((b,j)=>b.onclick=()=>{if(reduced()||chapter.offsetHeight<=innerHeight)set(j/2);else scrollTo({top:scrollY+chapter.getBoundingClientRect().top+(chapter.offsetHeight-innerHeight)*j/2,behavior:'instant'})})
 set(0)
 const scrubber=chapter.querySelector('.scrubber')
 register(chapter,(e,r,p)=>{
  // Fade controls as they pass under the fixed navigation.
  const y=scrubber.getBoundingClientRect().top
  scrubber.style.opacity=clamp((y-66)/36)
  if(!reduced()&&e.offsetHeight>innerHeight)set(p)
 })
}

// V9 uses the project-specific scenes instead.
// Keep input controls, manuscript readers and media players mounted.
let shell=$('.journal')
if(shell){
 const text=shell.querySelector('div:not(.seal)')
 const label=stageOf(id),evidence=text.querySelector('h2').innerText,body=text.querySelector('p').innerText
 const record=document.createElement('section')
 record.className='recordText'
 const no=$('.next')
 record.innerHTML=`<div><small>${label}　 /　 ${room[0]}</small><h2>${evidence}</h2></div><section><p>${body}</p>${no?`<aside>${no.innerHTML}</aside>`:''}</section>`
 no?.remove();shell.replaceWith(record)
 if(!cfg||['venture','tech','jp'].includes(k))content.prepend(record)
 else if(k==='novels'||k==='mind')content.append(record)
}
const cases=$('.casebook')
if(cases)cases.classList.add('examples')
if(cfg){
 let target={campus:'.casebook',robot:'.bench',models:'.bench',clock:'.bench',cardsbiz:'.bench',business:'.bench',ecom:'.bench',pitch:'.bench',manage:'.bench',eq:'.exercise',n5:'#nq',travel:'#where',stories:'#readChoice',ways:'#readChoice'}[id]
 if(target&&$(target)&&$('.jump'))$('.jump').onclick=()=>$(target).scrollIntoView({behavior:reduced()?'instant':'smooth'})
}
const labs={cards:['どこ','哪里','位置疑问词'],verbs:['書きます','書く','ます形 → 辞书形'],train:['静かです','静かでした','现在 → 过去'],kanji:['今日','きょう','汉字 → 读音'],listen:['朝ご飯','朝食','あさごはん　／　ちょうしょく']}
if(labs[id]){
 const [q,a,t]=labs[id],panel=document.createElement('div')
 panel.className='lesson'
 panel.innerHTML=`<div><small>${t}</small><strong lang="ja">${q}</strong></div><span aria-hidden="true">${rep(40,i=>`<i style="height:${15+Math.abs(81*Math.cos(i*3.8)*Math.sin(i*.13))}%"></i>`)}</span><b lang="ja">${a}</b>`
 const centre=panel.querySelector('span')
 if(id==='kanji')centre.innerHTML='<em>今</em><em>日</em>'
 if(id==='train')centre.innerHTML='<em>です</em> → <em>でした</em>'
 if(id==='verbs')centre.innerHTML='<em>き</em> → <em>く</em>'
 if(id==='cards')centre.innerHTML='<em>？</em>'
 if(id==='listen')panel.lastChild.insertAdjacentHTML('beforeend','<small>ちょうしょく</small>')
 content.before(panel);register(panel,(e,r)=>{e.style.setProperty('--progress',clamp((r-.15)*2.4))})
}
const movies={games:'town-story',light:'light',town:'town',fold:'fold',h3:'h3',film:'lhasa',ferry:'ferry',glyphfilm:'h3'}
if(movies[id]&&!cfg){
 const m=movies[id],el=document.createElement('div')
 el.className='stills'
 el.innerHTML=rep(3,i=>`<button aria-label="查看画面 ${i+1}">${img('cuts/'+m+'-'+i+'.jpg')}</button>`)
 content.append(el)
 el.querySelectorAll('button').forEach((e,i)=>{e.onclick=()=>openPages([0,1,2].map(j=>({src:'cuts/'+m+'-'+j+'.jpg',label:P[id].n+'　/　'+(j+1)})),i);register(e,(t,r)=>t.firstChild.style.transform=`scale(${1.55-r*.55}) translateY(${(i-1)*(r-.5)*20}%)`)})
}
if(id==='music'){
 let tracks=$$('.track'),side=document.createElement('aside'),crate=document.createElement('div'),queue=document.createElement('div')
 side.className='now';crate.className='crate';queue.className='playlist'
 content.prepend(crate);crate.append(side,queue);queue.append(...tracks)
 let prev=-1
 side.innerHTML='<div class="platter"></div><small></small><h2></h2>'
 register(crate,()=>{
 let i=tracks.findIndex(e=>e.getBoundingClientRect().bottom>innerHeight*.42)
 if(i<0)i=tracks.length-1
 let t=tracks[i],src=t.querySelector('img')?.src||'media/sea.webp'
 if(prev!==i){prev=i;side.firstChild.style.backgroundImage='url("'+src+'")';side.children[1].textContent='创作记录　/　'+pad(i+1);side.lastChild.textContent=t.querySelector('h3')?.innerText||songs[i][0];tracks.forEach((e,j)=>e.classList.toggle('litTrack',j===i))}
 side.firstChild.style.transform='rotate('+scrollY*.087+'deg)'
 })
}
for(let [i,el] of $$('.volume,.swatches button,.duo.single,.stats b,.example,.sign,.recordText>div').entries()){
 register(el,(e,r)=>{let t=ease(clamp((r-.04)*2.3))
 e.style.translate=(i%2?1:-1)*(1-t)*6+'% '+(1-t)*30+'px'
 if(e.matches('.volume'))e.querySelector('.cover').style.transform=`perspective(800px) rotateY(${(1-t)*(i%2?-64:64)}deg)`
 })
}
let pending=false
function repaint(){pending=false
 for(const [el,f] of anim){
 let box=el.getBoundingClientRect()
 if(box.top>innerHeight+80||box.bottom< -80)continue
 let r=clamp((innerHeight-box.top)/(box.height+innerHeight)),p=clamp(-box.top/Math.max(1,box.height-innerHeight))
 if(!reduced())f(el,r,p)
 }
}
function queueFrame(){if(!pending){pending=true;requestAnimationFrame(repaint)}}
for(let ev of ['scroll','resize','pageshow','load'])addEventListener(ev,queueFrame,{passive:true})
repaint()
})()
