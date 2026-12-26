;(()=>{
const scene=document.querySelector('#lead39')
if(!scene)return
const k=scene.dataset.work,q=s=>scene.querySelector(s),r=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
let seed=37;const rand=()=>((seed=seed*48271%2147483647)/2147483647)
const dot=(x,y,a,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+a+'" fill="'+c+'"/>'
const b=(x,y,w,h,c,t='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" '+t+'/>'
const p=(d,c,l='none',w=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+l+'" stroke-width="'+w+'"/>'
const g=(x,y,body,t='')=>'<g transform="translate('+x+' '+y+') '+t+'">'+body+'</g>'
const W='#ffedc3',D='#101d31',Y='#edb36c',T='#1f565b',R='#c5553c'
const peaks=(z,a,c)=>p('M-20 840 '+r(132,i=>'L'+(i*10-20)+' '+(z+a*(Math.sin(i*.07)+.32*Math.cos(i*.2))+(rand()-.5)*27))+'V840Z',c)
const stars=r(115,()=>dot(rand()*1290,rand()*550,rand()*1.9,W))
const city=(y,c)=>r(50,i=>{let w=14+rand()*25,h=rand()*165+60;return g(i*26,y-h,b(0,0,w,h+200,c)+r(5,j=>b(5,j*11+7,w*.54,3,rand()>.65?Y:'#ffffff16')))})
const sea=r(95,()=>b(rand()*1300,590+rand()*208,100*rand(),1.4,'#ffebbd59'))
const wing=(x,y,s=1)=>g(x,y,p('M0 40L140 0 78 66 54 45 42 72 40 38Z',W)+p('M40 38L140 0 54 45 42 72Z',R)+p('M54 45L140 0 78 66Z',Y),'scale('+s+')')
const paper=(x,y,t)=>g(x,y,b(0,0,172,224,'#f7d398')+r(8,i=>b(15,24+i*20,90+(rand()*50),2,'#a25737'))+b(123,186,26,26,R),'rotate('+t+')')
const ray=r(54,i=>g(860,360,p('M0 150V670','none',i%3?'#ffc87356':'#ffd697',1),'rotate('+i*360/54+')'))
const wire=p('M-10 550Q380 713 720 522T1300 430','none',D,5)+p('M-10 560Q380 723 720 532T1300 440','none',D,3)
const petals=r(56,i=>g(rand()*1320,rand()*850,p('M0 0 Q18 -3 15 11Q6 20 0 0',i%2?Y:'#e89580'),'rotate('+i*39+')'))
const pine=(x,y,s)=>g(x,y,p('M0 0L-18 65 -9 64 -29 115 -12 113 -39 153 40 153 12 113 29 115 9 64 18 65Z',D)+b(-4,150,8,90,D),'scale('+s+')')
const tree=r(25,i=>pine(i*55,590+rand()*90,rand()+.53))
const rolls=r(3,i=>g(i*320,0,b(0,570,242,290,'#352826')+b(-10,542,262,33,Y)+b(0,591,242,33,D)+r(4,j=>b(14+j*57,644,44,159,i%2?'#f2b773':'#964334'))))
const wall=r(7,j=>r(15,i=>b(i*104-j%2*48,535+j*44,98,40,j%2?'#2f161a78':'#8649327a')))
const fold=r(10,i=>g(620,399,b(-38,197,76,370,'#fae9ce3d'),'rotate('+i*36+')'))
const compass=g(850,350,r(18,i=>g(0,0,p('M0 0L-90 -190 0 -330 90 -190Z','none','#ffd99670',2),'rotate('+i*20+')')))
const night=stars+dot(929,240,155,Y)+city(773,'#293045')
const fields=r(20,i=>p('M-20 '+(712+i*7)+'Q320 '+(447+i*20)+' 909 '+(675+i*9)+'T1300 '+(780+i*8),'none','#e9c481',2))
const slides={
listen:dot(989,342,182,'#db653b')+peaks(430,56,'#76ada2')+peaks(522,69,'#19544f')+sea+wire,
jl:dot(346,208,172,Y)+city(793,'#682c2d')+wire+g(0,30,wire),
cards:peaks(505,39,'#83a8a0')+peaks(586,52,T)+r(62,i=>dot(rand()*1300,675+rand()*100,rand()*8+2,i%2?Y:W)),
kanji:r(34,i=>g(i*57-135,-40,b(0,0,14,1000,'#afc99c39')+r(5,j=>b(-2,194*j,18,6,'#aec39a7b')),'rotate('+(12*rand()-6)+')')),
kana:petals+g(340,547,wing(0,0,1.4),'rotate(13)'),
verbs:fields+wing(404,543,1.15)+r(9,i=>dot(300+i*15,653-i*5,i*.31,W)),
train:r(7,i=>p('M0 '+(90+i*90)+'Q400 '+(800-i*52)+' 640 420 T1280 '+(110+i*93),'none','#ffce8f99',2)),
n5:paper(85,595,-15)+paper(210,594,7)+paper(310,601,-7)+r(23,i=>b(660+28*i,0,1,800,'#f8c98d49')),
language:fields+dot(940,380,252,'#83b9a3a8')+tree,
star:stars+peaks(661,50,'#373569')+tree,
wind:stars+dot(447,512,129,W)+peaks(546,56,'#648487')+peaks(614,47,'#28535e')+tree+wing(333,485,1.6),
alch:ray+wall+r(89,i=>dot(rand()*1270,800-Math.pow(rand(),3)*480,rand()*4,Y)),
police:night+wire+g(0,-25,wire)+b(0,696,1280,114,D)+sea,
tarot:stars+compass+dot(316,131,74,'#ecad71')+dot(343,111,75,'#231736'),
stories:paper(14,167,-11)+paper(925,410,-17)+p('M15 720Q522 200 715 590T1330 156','none','#e3b9787d',2),
magic:peaks(457,68,'#a65543')+peaks(586,30,'#66352c')+g(710,30,p('M-280 200Q-62 245 180 62Q421 240 634 191L562 256H-210Z',D)+b(-144,267,58,550,R)+b(461,267,58,550,R))+petals,
detect:city(721,'#335271')+city(838,'#142236')+r(90,i=>b(i*16,rand()*790,1,38,'#a2cad4a1')),
fiction:stars+dot(1028,452,382,'#826b93')+dot(1108,420,365,'#39314c')+peaks(708,42,'#1a1a34'),
studio:paper(484,615,12)+paper(565,644,-8)+r(8,i=>b(i*180,0,1,840,'#fbebd937')),
mckee:r(2,j=>g(0,j?677:43,b(0,0,1300,60,D)+r(39,i=>b(i*35,18,19,23,W)))),
holmes:r(17,i=>paper(i*135-115,625+rand()*64,rand()*50-25))+p('M0 140L544 61L983 221L1123 14','none',R,6),
myth:stars+compass+peaks(610,60,T)+sea,
bookplans:wing(442,90,1.6)+city(823,T)+fields,
robot:r(16,i=>p('M'+i*32+' 800v-'+(40+i*7)+'H'+(528+i*36)+'V128h300','none','#89d3cd5c',2)+dot(528+i*36,138+i*16,5,Y)),
mirror:r(6,i=>p('M'+i*267+' 0l-337 800h111L'+(i*267+108)+' 0Z','#f7d6b423')),
cardsbiz:petals+paper(914,187,-14)+wing(264,550,1.95),
campus:night+g(0,50,rolls)+g(951,50,rolls),
meaning:fold+peaks(598,33,'#856b46')+fields,
leader:dot(420,424,184,Y)+peaks(520,77,T)+tree,
table:r(6,i=>g(310,671,b(0,0,120,186,i%2?W:Y,'rx="9"')+dot(60,54,27,R),'rotate('+(i*13-42)+' 60 160)')),
murder:city(810,D)+r(45,i=>p('M'+rand()*1300+' 0l-130 800','none','#e7d4e16b')),
virtual:night+g(0,10,wire),onehundred:paper(90,645,-11)+paper(320,585,16)+paper(1060,77,22),
pitch:city(805,'#314464')+r(39,i=>b(i*35,690,19,23,Y)),
routes:fields+wing(458,499,1.5)+city(870,D),
ecom:g(655,35,rolls)+r(23,i=>b(580+32*i,0,32,134,i%2?W:R)),
business:fold+city(832,'#441f26'),culture:r(120,i=>g(i%20*69,606+Math.floor(i/20)*36,b(0,0,63,32,i%4?T:Y))),
workshop:wire+g(903,0,p('M0 0V113L-70 172H70L0 113',D)+dot(0,175,21,W)+p('M-61 171L-560 800H410L61 171','#fbeac937'))
}
scene.insertAdjacentHTML('afterbegin','<svg class="etch39" aria-hidden="true" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">'+slides[k]+'</svg>')
const f=scene.querySelector('svg')
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 let raf=0
 const move=()=>{raf=0;if(scrollY<scene.offsetHeight)f.style.translate='0 '+Math.min(72,scrollY*.13)+'px'}
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(move)},{passive:true})
}
})()
;(()=>{
const zone=document.querySelector('#lead39')
if(!zone)return
const k=zone.dataset.work
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
const play=(e,frames,time=450)=>e?.animate(frames,{easing:'cubic-bezier(.19,.7,.18,1)',duration:time})
const a=zone.querySelector.bind(zone)
zone.addEventListener('click',e=>{
 const b=e.target.closest('button,summary')
 if(!b)return
 if(['kana','cards','table','cardsbiz','tarot'].includes(k))play(k==='kana'||k==='tarot'?b:a('article'),[{transform:'perspective(850px) rotateY(-72deg)'},{transform:'perspective(850px) rotateY(0)'}])
 if(['kanji','meaning','verbs','alch'].includes(k))play(a('strong'),[{clipPath:'inset(0 0 95% 0)'},{clipPath:'inset(0)'}],650)
 if(k==='star')play(a('.night39'),[{rotate:'-9deg',scale:.7},{rotate:'0deg',scale:1}])
 if(k==='virtual')zone.querySelectorAll('.bars39 i').forEach((e,i)=>play(e,[{scale:'1 0.15'},{scale:'1 1.1'},{scale:'1 1'}],250+i*12))
})
})()
