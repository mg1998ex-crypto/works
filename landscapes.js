// Original cut-paper scenery. The planes are separately composited so the horizon can stay fixed.
function landscape(key,env,seed){
 const colors={
 night:'090e2b 29316b b786a1 ffd790 090f27',dusk:'482841 d0573e ffbb6c ffe191 221628',sea:'19335b 3288a0 f7dec2 fdecc4 0a233e',dawn:'63415d ed947b fbd3a1 fff2c2 341f39',forest:'082f3b 22847d ebbf69 ffd37d 071f2b',city:'101334 5d4780 f9a270 ffbe69 140f29',grid:'061320 0c3746 175563 5ffadc 05111c',paper:'7c392c b65439 f5b873 ffe6ae 3b1822'
 }
 let c=colors[env].split(' ').map(x=>'#'+x),[deep,med,mist,gold,ink]=c
 let n=seed*339+517;const rand=()=>((n=n*16807%2147483647)/2147483647)
 const num=(m)=>Math.round(rand()*m),rep=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join(''),sin=Math.sin
 function layer(h,cl){return `<svg class="land ${cl}" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">${h}</svg>`}
 function mountain(y,r,col){
 let a=num(140),p=rep(201,i=>{let u=i*8;return u+','+Math.round(y+r*(.6*sin(u/132+a)+.32*sin(u/47+a/2)+.1*sin(u/16)+rand()*.115))+' '})
 return `<polygon fill="${col}" points="0,940 ${p}1600,940"/>`}
 function town(y,s){
 let x=0,out=''
 while(x<1610){
 let width=(26+num(72))*s,ht=(65+num(282))*s,top=y-ht
 out+=`<g transform="translate(${x.toFixed()} ${top.toFixed()})"><path d="M0 0H${width}V600H0Z" fill="${ink}"/><path d="M0 0h3v500H0Z" fill="${med}"/><path d="M12 0v-${num(40)}" stroke="${ink}" stroke-width="3"/><g fill="${gold}">${rep(Math.floor(ht/18),j=>rep(Math.floor((width-5)/10),i=>rand()>.67?`<rect x="${7+i*10}" y="${9+j*18}" width="5" height="8" opacity="${rand().toFixed(2)}"/>`:''))}</g></g>`;x+=width-1}
 return out}
 let sun=key==='ice'?180:128+num(88)
 let sky=`<defs><linearGradient id="day" x2="0" y2="1"><stop stop-color="${deep}"/><stop offset=".47" stop-color="${med}"/><stop offset=".72" stop-color="${mist}"/><stop offset="1" stop-color="${ink}"/></linearGradient>
 <radialGradient id="shine"><stop stop-color="${gold}" stop-opacity=".66"/><stop offset="1" stop-color="${gold}" stop-opacity="0"/></radialGradient>
 <pattern width="62" height="62" patternUnits="userSpaceOnUse" id="ruler"><path d="M62 0H0V62" stroke="white" fill="none" opacity=".32"/><path d="M4 0H0V4" stroke="white" stroke-width="3" fill="none"/></pattern></defs>
 <rect width="1600" height="900" fill="url(#day)"/>
 <circle cx="1150" cy="462" r="515" fill="url(#shine)" opacity="${env==='grid'?.16:.75}"/>
 ${env==='grid'||env==='paper'?'':`<circle class="solar" cx="${1100+num(300)}" cy="${220+num(140)}" r="${sun}" fill="${gold}" opacity=".8"/>`}
 <g fill="#fffbea">${rep(140,()=>`<circle cx="${num(1600)}" cy="${num(540)}" r="${.45+rand()*1.6}" opacity="${rand()}"/>`)}</g>`
 let mid='',fore=''
 if(env==='grid'||env==='paper'){
 sky+='<rect width="1600" height="900" fill="url(#ruler)" opacity=".27"/>'
 mid=`<g transform="translate(1160 430)" stroke="${gold}" fill="none"><circle r="345" opacity=".32" stroke-dasharray="1 9" stroke-width="13"/><circle r="378" opacity=".35"/><circle r="327" opacity=".3"/><circle r="444" opacity=".25"/>${rep(24,i=>`<path transform="rotate(${i*15})" d="M0 350v${i%3?12:87}" opacity=".56"/>`)}</g>`
 fore=`<g stroke="${gold}" stroke-width="1.4" fill="none">${rep(26,i=>`<path d="M-50 ${470+i*18} Q550 ${1060-i*8} 990 ${810+i*12} T1710 ${565+i*12}" opacity=".25"/>`)}</g>`
 }else{
 sky+=`<g fill="${mist}" opacity=".45">${rep(30,()=>`<ellipse cx="${num(1600)}" cy="${150+num(370)}" rx="${25+num(230)}" ry="${1+num(5)}"/>`)}</g>`
 mid=mountain(565,92,med)+`<g opacity=".47">${env==='city'?town(725,.93):mountain(629,112,deep)}</g>`
 if(env==='sea'){
 mid+=`<rect y="641" width="1600" height="290" fill="${deep}"/><g fill="${gold}">${rep(185,()=>`<rect x="${num(1600)}" y="${644+num(260)}" width="${20+num(164)}" height="${num(3)}" opacity="${.04+rand()*.25}"/>`)}</g>`
 fore=mountain(901,95,ink)
 }else if(env==='city')fore=town(948,.91)
 else{
 mid+=mountain(769,91,deep)
 fore=mountain(849,109,ink)
 if(env==='forest'||env==='night'||env==='dawn')fore+=`<g fill="${ink}">${rep(94,i=>{let x=num(1700),z=x<240||x>1480?2.4:.55;return `<path transform="translate(${x} ${904+num(94)}) scale(${(z*(.45+rand())).toFixed(2)})" d="M-4 0v-35h-35l23-34h-15l21-31h-11l21-47 21 47H10l21 31H16l23 34H4V0Z"/>`})}</g>`
 }
 }
 return layer(sky,'faraway')+layer(mid,'ridge')+layer(fore,'bank')
}

function drawing(key,obj,u,tag){
 const A='#fff2ce',B='#ffad49',C='#e15130',D='#131c30',E='#338597',F='#87eadb',W='#fffaf0',T='none'
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const rect=(x,y,w,h,f,r=0,extras='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extras}/>`
 const dot=(x,y,r,f,s=T,v=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${v}"/>`
 const path=(d,f=T,s=T,v=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${v}" stroke-linejoin="round" stroke-linecap="round"/>`
 const g=(t,inner,c='')=>`<g class="${c}" transform="${t}">${inner}</g>`
 const txt=(x,y,t,n,color=D)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${n}" font-family="'Songti SC',STSong,serif" font-weight="700" fill="${color}">${t}</text>`
 const rot=(d,inner)=>g('rotate('+d+' 320 280)',inner)
 const spokes=(n,r,len,color)=>rep(n,i=>rot(i*360/n,path('M320 '+(280-r)+' v'+(i%5?len*.5:len),T,color,i%5?1.4:4)))
 const ring=(r,s,v=1)=>dot(320,280,r,T,s,v)
 const group=(el,cl)=>g('',el,cl),metal='url(#brass)',ice='url(#aqua)'
 let a='',b='',z=''
 switch(obj){
 case 'radar':case 'clock':case 'dial':case 'target':case 'wheel':
 a=dot(320,280,241,metal)+dot(320,280,227,D)+ring(215,B,2)+spokes(120,209,19,A)
 if(obj==='radar'){
 b=rep(5,i=>ring(40*(i+1),E))+rep(12,i=>rot(i*30,path('M320 85V280',T,E)))+group(path('M320 280V79A201 201 0 0 1 520 280Z','url(#sweep)')+path('M320 280H520',T,F,3),'spin')
 z=rep(3,i=>dot([232,398,440][i],[171,255,363][i],u===i?12:6,u===i?B:F)+dot([232,398,440][i],[171,255,363][i],u===i?27:12,T,F))
 }else if(obj==='clock'||obj==='dial'){
 b=rep(12,i=>txt(320+154*Math.sin(i*.524),290-154*Math.cos(i*.524),i||12,28,A))+rot(60+u*122,path('M320 305V158',T,B,12))+rot(u*98-33,path('M320 327V100',T,A,5))+dot(320,280,14,C)
 }else if(obj==='target'){
 b=rep(5,i=>dot(320,280,180-i*34,i%2?A:C))
 z=g('translate('+[105,48,0][u]+' 0)',path('M320 280L501 99',T,D,9)+path('M456 144v-40l70-65v44h46l-66 61Z',B))
 }else b=group(rep(18,i=>rot(i*20,path('M320 277Q268 159 320 93Q372 159 320 277Z',i%2?C:E,A,2))),'spin slow')+dot(320,280,66,metal)+txt(320,291,tag.slice(-2),33)
 break
 case 'lattice':case 'brain':case 'patch':
 a=group(spokes(90,237,17,F)+ring(212,E),'spin slow')
 if(obj==='lattice'){
 let count=[10,7,5][u]
 b=rep(3,j=>g('translate(320 '+(166+j*107)+') scale(1 .52) rotate(45)',rect(-151,-151,302,302,D,6,'stroke="'+F+'" stroke-width="3"')+rep(count*count,i=>rect(-141+(i%count)*282/count,-141+Math.floor(i/count)*282/count,260/count,260/count,(i*17+j*9)%7<3?[F,C,B][j]:E,3))))
 }else if(obj==='patch'){
 b=rep(3,i=>rect(82,86+i*136,474,116,D,15,'stroke="'+E+'" stroke-width="3"')+txt(197,154+i*136,['IMAGE','MUSIC','VOICE'][i],27,i===u?B:F)+rep(6,j=>dot(302+j*40,143+i*136,13,i===u?B:E,D,2)))
 z=path('M382 '+(143+u*136)+'C370 560 633 404 502 143',T,C,11)+dot(502,143,14,A)
 }else{
 let points=Array.from({length:58},(_,i)=>[320+Math.sin(i*2.4)*Math.sqrt(i)*29,281+Math.cos(i*2.4)*Math.sqrt(i)*25])
 b=points.map(([x,y],i)=>path('M'+x+' '+y+'L'+points[(i+8)%58].join(' ')+'L'+points[(i+13)%58].join(' '),T,i%3===u?B:E,1.8)+dot(x,y,i%3===u?8:4,i%3===u?B:F)).join('')
 }break
 case 'atlas':
 a=dot(320,280,209,D,F,4)+ring(238,A)+spokes(120,233,11,A)
 b=g('rotate(-19 320 280)',rep(8,i=>`<ellipse cx="320" cy="280" rx="${15+i*26}" ry="208" stroke="${E}" fill="none"/>`)+rep(7,i=>`<ellipse cx="320" cy="280" rx="${Math.sqrt(43264-(i-3)**2*3025)}" ry="12" stroke="${E}" fill="none" transform="translate(0 ${(i-3)*55})"/>`)+path('M136 218L188 145L251 132L270 169L237 208L249 242L215 244L221 278L191 251ZM224 274L287 295L312 334L256 414L239 380L250 344L221 323ZM302 188L344 157L409 137L482 190L479 227L434 252L414 292L376 247L339 246L385 302L355 374L328 342L314 294L290 267L296 241L335 213Z',F))
 z=rot(-30+u*44,`<ellipse cx="320" cy="280" rx="290" ry="61" stroke="${B}" stroke-width="4" fill="none"/>`+dot(582,252,13,B))
 break
 case 'sound':case 'frames':
 a=rect(40,110,560,340,D,14,'stroke="'+E+'" stroke-width="3"')
 b=rep(2,j=>rep(21,i=>rect(57+i*26,128+j*292,13,11,A,2)))
 if(obj==='sound')b+=rep(68,i=>{let h=(5+Math.abs(Math.sin(i*5)+Math.sin(i*.36))*41)*(1+.3*Math.sin(i+u*22));return rect(58+i*7.7,280-h,5,2*h,i<22+u*19?F:C,2)})
 else b+=rep(3,i=>g('translate('+(59+i*177)+' 165)',rect(0,0,165,220,i===u?B:E)+dot(41+i*37,94-i*19,36,A)+path('M0 172Q60 102 165 166V220H0Z',D)+path('M0 198Q111 130 165 178V220H0Z',i===u?C:'#17566d')+txt(84,208,'0'+(i+1),18,A)))
 z=path('M'+(140+u*176)+' 78v405',T,W,3)+path('M'+(125+u*176)+' 78h30l-15 27Z',C)
 break
 case 'robot':
 a=path('M320 153V81',T,B,9)+dot(320,67,21,C,A,5)+rect(64,210,512,133,metal,44)
 b=rect(96,120,448,294,ice,108,'stroke="'+D+'" stroke-width="9"')+rect(121,153,398,215,D,86)+rect(230,414,180,53,metal,24)+rect(168,446,304,54,ice,27)
 z=rep(2,i=>rect(205+i*173,220+u*12,53,77-u*22,F,26,'class="blink"'))+path(['M287 310Q320 340 353 310','M293 309H347','M298 303Q320 322 342 303'][u],T,F,7)
 break
 case 'iceberg':
 a=path('M49 232L198 196L300 40L361 144L434 97L512 212L593 232Z',W)+path('M300 40L230 231H130L200 197ZM434 97L355 233H487Z',F)
 b=path('M49 232H593L423 425L365 517L263 388L206 433Z',ice)+path('M180 232L364 516L291 233ZM370 233L425 420L538 233Z',E)+path('M49 232L205 430L194 232Z',F)
 z=path('M10 231H630',T,A,3)+path('M80 '+[179,287,400][u]+'h335',T,B,4)+dot(415,[179,287,400][u],11,B)
 break
 case 'seed':case 'blossom':
 a=path('M270 510Q351 334 314 128',T,D,11)
 b=rep(2+u*2,i=>g('translate(315 '+(388-i*38)+') scale('+(i%2?1:-1)+' 1) rotate('+(i*-6)+')',path('M0 0Q13 -142 197 -109Q167 19 0 0Z',i%3?E:F)+path('M0 0Q93 -81 197 -109Q168 19 0 0Z',i%2?'#14504b':'#173a3c')+path('M0 0Q80 -71 175 -102',T,A,2)))
 if(obj==='blossom'||u===2)z=g('translate(310 137)',rep(7,i=>g('rotate('+i*51.43+')',path('M0 0Q-107 -90 -21 -120L0 -109L18 -124Q96 -83 0 0Z',u===2?C:'#ffc4aa',A,2)))+dot(0,0,33,B))
 else z=path('M314 172Q232 111 313 52Q369 119 314 172Z',B)
 break
 case 'shops':case 'tower':case 'gate':
 for(let i=0;i<3;i++){
 const x=32+i*191,y=165+(u===i?-48:23),col=i===u?B:[E,C,'#58728c'][i]
 b+=g('translate('+x+' '+y+')',rect(0,0,191,480-y,col)+rect(8,10,175,478-y,D)+rect(16,17,159,450-y,col)+rep(3,k=>rect(22+51*k,36,43,71,D)+rect(26+51*k,41,35,58,i===u?A:E)+path('M'+(44+51*k)+' 41v60',T,D,3))+rect(8,125,175,51,D)+txt(96,158,obj==='shops'?['法律','经济','课堂'][i]:obj==='gate'?['山门','书院','试炼'][i]:['学习','复盘','交付'][i],25,A)+rect(61,192,69,288-y,D)+rect(73,204,46,257-y,i===u?B:E)+(obj==='gate'?path('M-31 -34Q96 -8 222 -34L175 11H16Z',D)+path('M6 -21L95 -68L185 -21Z',D):rep(11,j=>path('M'+(1+j*17)+' 113h17l5 16h-25Z',j%2?C:A))))
 }
 z=path('M7 488H635',T,D,10)+path('M34 499H608',T,A,4);break
 case 'route':case 'sail':case 'car':
 a=`<path d="M17 392C57 39 341 184 409 332S521 473 606 113" stroke-dasharray="6 14" fill="none" stroke="${W}" stroke-width="4"/>`+rep(3,i=>dot([31,309,592][i],[330,215,175][i],13,C,A,5))
 if(obj==='car')b=g('rotate('+[0,-9,-21][u]+' 320 280)',path('M65 316L142 291L248 202H409L480 282L563 302L604 362H50Z',C,D,7)+path('M177 281L256 217H320V281ZM337 217H399L451 281H337Z',D)+path('M65 319H202L220 338H56ZM518 310H558L576 334H511Z',B)+rep(2,j=>dot(179+j*278,357,43,D,A,5)+dot(179+j*278,357,20,F))+path('M123 424H248M364 456H523',T,F,5))
 else if(obj==='sail'||u===0)b=path('M83 355L564 341L464 428L169 449Z',D)+path('M302 347V76L489 332Z',A)+path('M289 338L258 134L123 322Z',C)+path('M302 76L419 101L302 129Z',C)+path('M66 461Q215 437 323 457T564 454',T,A,6)
 else b=path(u===1?'M116 398V226H203V393H232V117H340V398H372V176H457V314H531V398Z':'M41 398L245 131L347 269L459 190L610 398Z',D)+path(u===1?'M268 156V355M311 156V355':'M164 237L245 131L325 241L263 218L223 244L218 214Z',u===1?T:A,B,6)
 break
 case 'beetle':
 b=g('rotate('+(-28+28*u)+' 320 280)',rep(2,i=>g(i?'translate(640 0) scale(-1 1)':'',path('M300 103Q175 11 171 64',T,D,9)+dot(172,64,10,u===0?B:D)+rep(3,j=>path('M313 '+(211+j*71)+'l-135 '+(j*42-47)+' l-55 '+(j*62-60)+' l-61 21',T,u===2?B:D,16))))+dot(320,170,86,D)+dot(285,118,10,B)+dot(355,118,10,B)+rep(2,i=>g(i?'translate(640 0) scale(-1 1)':'',path('M320 205Q220 139 195 234Q147 437 320 493Z',u===1?B:C,D,8)+dot(254,247,26,D)+dot(277,328,34,D)+dot(239,381,15,D)+path('M263 192Q198 203 209 309',T,A,5))))
 break
 case 'blade':case 'lens':
 if(obj==='blade')b=rot([-43,62,111][u],path('M320 15L348 110L334 368H306L292 110Z',A,D,4)+path('M320 15L348 110L334 368H320Z',E)+rect(223,357,194,22,metal,8)+rect(302,379,36,133,D,7)+rep(6,i=>path('M303 '+(383+i*20)+'l34 17',T,B,6))+dot(320,515,18,metal))
 else{
 a=rep(3,i=>g('rotate('+(i*14-14)+' 320 280)',rect(139,67,362,425,i===2?A:'#b48d6d',5)+rep(13,n=>rect(187,134+24*n,193+n%4*22,4,n===u*3?C:'#bb986f'))))
 b=g('translate('+[-53,50,-12][u]+' '+[-47,9,34][u]+')',path('M367 333L506 463',T,D,44)+path('M353 320L419 381',T,metal,48)+dot(278,232,126,'#f9f3d3c9',D,18)+dot(278,232,120,T,B,7)+txt(278,243,tag,tag.length<4?44:28))
 }break
 case 'slips':case 'board':
 a=rect(47,82,546,399,'#6a372b',17,'stroke="#eeb979" stroke-width="9"')
 b=rep(8,i=>g('translate('+(80+124*(i%4))+' '+(i<4?137:300)+') rotate('+((i*33+u*4)%20-10)+' 50 75)',rect(0,0,107,137,[A,B,'#d3e8d1'][Math.floor((u+i)/3)%3],3)+txt(49,70,'0'+(i+1),33)+rep(3,k=>rect(16,91+k*10,72-k*12,2,E))+dot(52,9,6,C)))
 z=path(['M130 148L379 310L507 144','M379 147L257 305L509 310','M255 144L130 310L383 147L505 312'][u],T,C,5)
 break
 case 'chat':
 b=rep(3,i=>g('translate('+(i%2?164:35)+' '+(55+i*148)+')',rect(0,0,423,121,i===u?B:A,47)+path(i%2?'M399 68Q393 112 427 142Q350 133 328 101Z':'M21 68Q27 112 0 142Q71 133 97 101Z',i===u?B:A)+ (i===u?txt(212,74,tag,35):rep(3,j=>dot(165+46*j,61,11,D)))))
 break
 case 'letter':case 'slip':case 'exam':case 'glyph':case 'cards':
 if(obj==='letter')a=path('M78 230L321 45L562 230V477H78Z',C,D,4)
 if(obj==='cards'){
 b=rep(3,i=>rot(-28+i*28,rect(201,118,240,371,i===u?A:'#253956',16,'stroke="#c99e66" stroke-width="4"')+rect(217,134,208,339,T,10,'stroke="#dd9a49" stroke-width="2"')+dot(321,231,59,B)+dot(346,215,50,i===u?A:'#253956')+txt(321,393,['Ⅰ','Ⅱ','Ⅲ'][i],42,B)))
 z=rect(209,428,221,59,C,4)+txt(320,467,tag,30,A)
 }else if(obj==='slip'){
 a=rect(108,49,424,417,D)+rect(127,72,385,316,'#614534')+txt(320,168,'十二',55,A)
 b=g('translate(0 '+(0-u*32)+') rotate(-9 320 378)',path('M89 304H542V489H89L114 447L78 399L103 339Z','#a3c8a2',D,4)+dot(311,394,77,T,D,4)+txt(311,431,'伍',91,D)+path('M113 343l32 43m-35-18 34-17m-23 32 33-15',T,C,4))
 }else{
 b=g('rotate('+(-10+u*8)+' 320 280)',rect(135,80,350,444,metal,6)+rect(138,59,350,444,A,6)+rect(155,76,316,406,T,3,'stroke="#cc8549" stroke-width="2"')+txt(207,141,'0'+(u+1),31,C)+txt(320,303,obj==='exam'?['毎朝','七時','起きます'][u]:tag,tag.length===1&&obj!=='exam'?138:52)+path('M220 365H420M264 384H376',T,C,3))
 if(obj==='letter')z=path('M78 222L320 367L562 222V477H78Z',B)+path('M78 477L320 309L562 477Z','#f9b759',C,2)+dot(320,368,30,C)
 }break
 case 'portal':
 a=group(ring(245,B)+spokes(90,235,22,A),'spin slow')
 b=rect(172,56,296,448,metal,144)+rect(172,222,296,287,metal)+rect(188,77,264,430,ice,132)+rect(188,222,264,280,E)+path('M189 415L264 273L351 397L417 312L452 395V502H189Z',D)+dot(342,203,43,B)
 z=g('translate(176 0) scale('+[.93,.49,.18][u]+' 1)',rect(0,75,280,431,C,9)+rect(18,99,242,386,T,5,'stroke="#9f3128" stroke-width="9"')+dot(234,302,14,B))
 break
 case 'elixir':
 a=group(spokes(120,221,35,B)+ring(226,A)+ring(202,B),'spin slow')
 b=path('M251 78H389V212Q599 379 416 471H224Q41 379 251 212Z',ice,A,7)+path('M183 316Q272 277 347 319T456 316Q513 390 411 456H231Q133 412 183 316Z',[E,C,D][u])+rect(237,62,166,58,metal,9)+rep(8,i=>dot(221+i*26,361+38*Math.sin(i+u),6+i,A))
 break
 case 'parcel':
 b=path('M90 174L338 71L554 183L305 300Z',A)+path('M90 174L305 300V512L90 364Z','#ba6037')+path('M554 183L305 300V512L554 382Z',B)+path('M198 129L236 111L449 234V466L411 486V251Z',C)+rect(143,269,84,77,A,3)+txt(183,318,'0'+(u+1),28)
 z=rot(u*22-30,`<ellipse cx="320" cy="280" rx="305" ry="66" stroke="${F}" stroke-width="4" fill="none"/>`+dot(611,261,16,A))
 break
 case 'cat':
 a=path('M376 433Q549 494 521 344T587 231',T,B,48)
 b=path('M163 247L155 86L253 149Q310 136 358 152L456 91L439 259Q431 319 390 328Q524 478 306 476Q104 480 232 330Q173 311 163 247Z',B,D,6)+path('M203 254Q261 204 303 273Q355 204 408 255Q384 343 303 337T203 254Z',A)+dot(302,258,10,C)+rep(2,i=>dot(241+i*127+u*4,211,12,D))+path('M299 146V182M266 153L272 176M334 153L328 176',T,C,11)+path('M241 332Q306 354 380 332',T,C,15)+dot(305,361,19,metal)
 z=rep(3,i=>path('M230 '+(259+i*9)+'l-124 '+(i*22-24)+'M376 '+(259+i*9)+'l123 '+(i*22-24),T,A,3))
 break
 case 'balance':
 a=path('M320 69V471M195 470H445',T,metal,23)
 b=rot(13-13*u,path('M104 181H536',T,B,12)+dot(320,181,28,C,A,4)+rep(2,i=>g('translate('+(132+i*376)+' 180) rotate('+(13*u-13)+')',path('M0 0L-109 177H109Z',T,A,4)+path('M-109 177Q0 333 109 177Z',metal))))
 break
 case 'plate':
 a=dot(320,280,226,W,B,12)+ring(188,E,3)+ring(178,E,1)
 b=rot(u*44,rep(7,i=>rot(i*50, path('M320 276Q183 182 320 130Q441 157 320 276Z',i%2?C:E)+dot(310,186,17,A)))+dot(320,280,62,B))
 break
 case 'weave':
 a=rep(13,i=>path('M'+(96+i*37)+' 63v445',T,i%2?A:B,24))
 b=rep(11,i=>path('M65 '+(85+i*39)+'H583',T,i%2?E:C,24)+rep(6,j=>path('M'+(96+j*74+(i+u)%2*37)+' '+(70+i*39)+'v30',T,(i+u)%2?B:A,24)))
 break
 case 'star':
 b=path('M320 49L397 195L567 226L444 346L470 514L320 433L164 510L201 345L73 219L244 191Z',B,A,12)+dot(261,266,14,D)+dot(379,266,14,D)+path(u===1?'M302 309H338':'M293 303Q320 337 347 303',T,D,8)+rep(2,i=>dot(218+i*204,309,17,C))
 break
 case 'beacon':
 a=path('M146 484H495M187 467H453M209 453L251 339H389L437 453Z',D,D,12)+dot(320,261,80,[E,B,A][u])
 b=path('M154 174Q260 151 320 61Q371 147 491 174Z',D)+path('M205 177H436M223 184L244 344H396L417 184M316 191V339',T,D,17)+dot(320,68,21,metal)
 z=dot(320,267,44+u*83,'url(#aura)');break
 default:throw Error('Unknown artwork '+obj)
 }
 // Individual visual metaphors for projects that share the same family.
 const label=(x,y,t)=>txt(x,y,t,28,A)
 const page=(title,i,x=0,y=0)=>g('translate('+x+' '+y+')',rect(0,0,272,356,i===u?A:'#edcd95',4)+rect(17,18,238,320,T,1,'stroke="#966343"')+txt(132,72,title,27)+rep(7,j=>rect(48,123+24*j,174-j%3*15,4,'#ae9169')))
 const ribbon=(t)=>rect(191,438,258,56,D,27)+label(320,476,t)
 if(key==='animate'){
  a=rep(3,j=>g('translate('+(j*63-40)+' '+(30-j*32)+')',rect(120,162,361,246,'#369ba590',6,'stroke="#d5fffb" stroke-width="3"')+path('M158 378L274 214L341 305L400 254L459 378Z',[D,E,F][j])+dot(389,211,29,B)))
  b=rot(12,rect(87,94,449,318,T,8,'stroke="white" stroke-width="3" stroke-dasharray="7 8"'))
  z=ribbon(tag)
 }
 if(key==='manage'){
  a=dot(320,280,237,D,A,2)+spokes(96,216,24,A)
  b=rep(3,j=>rot(120*j-30,path('M320 96A184 184 0 0 1 480 372L376 313A65 65 0 0 0 320 215Z',j===u?B:[E,'#6a568f',C][j],D,7)))
  z=rot(120*u+28,path('M320 290V93',T,A,8))+dot(320,280,64,metal)+txt(320,292,tag,32)
 }
 if(key==='sop'){
  a=rect(133,58,375,461,D,19)+rect(149,74,343,430,A,8)
  b=rep(3,j=>rect(181,162+j*102,55,55,T,9,'stroke="#296a6e" stroke-width="3"')+rect(261,174+j*102,186,12,D)+rect(261,198+j*102,127,6,E)+(j<=u?path('M188 '+(187+j*102)+'l21 23 38-56',T,C,9):''));z=rect(242,39,154,72,metal,12)
 }
 if(key==='studio'){
  a=g('rotate(-7 320 280)',page('人物',0,82,96)+page('伏笔',1,326,96))
  b=path('M143 389Q319 110 503 230T288 297T503 131',T,C,5)+dot([143,324,503][u],[388,269,131][u],15,metal)
  z=g('rotate(36 320 280)',rect(383,18,21,309,D,5)+path('M383 320L394 369L404 320Z',metal))
 }
 if(key==='murder'){
  a=path('M320 79L102 433H538Z',T,C,5)
  b=rep(3,j=>g('translate('+[320,119,517][j]+' '+[121,378,378][j]+')',dot(0,0,96,D,j===u?B:A,5)+dot(0,-21,35,j===u?B:E)+path('M-66 51Q-56 -5 0 0Q52 -5 66 51Z',j===u?B:E)+txt(0,136,['值班人','旅客','店主'][j],26,A)))
  z=txt(319,358,'?',96,B)
 }
 if(key==='workshop'){
  a=path('M86 307H562',T,A,7)
  b=rep(3,j=>rect(57+j*183,186-j*37,158,209+j*37,j===u?B:E,14)+txt(137+183*j,334,['用户','产品','运营'][j],32)+dot(137+j*183,238-j*37,23,A))
  z=path('M83 138L247 61L397 78L528 22L503 61M528 22L485 19',T,F,6)
 }
 if(key==='life'){
  a=path('M25 404H614',T,D,14)
  b=rep(2,j=>g('translate('+(145+292*j)+' 313)',path('M51 0Q166 -19 139 41Q128 63 80 62',T,A,18)+path('M-85 -44H85Q86 85 24 85H-24Q-88 80 -85 -44Z',j===u?B:A)+path('M-38 -72C-94 -146 42 -135 0 -203M27 -68C-20 -121 76 -126 30 -169',T,A,5)))
  z=ribbon(tag)
 }
 if(key==='mentor'){
  a=rep(6,i=>dot(299,263,70+i*28,T,i===u+2?A:E,i===u+2?8:2))
  b=path('M247 201C262 73 467 80 461 228C458 312 384 309 379 397C377 468 247 465 239 392L234 360',T,B,28)+path('M320 354C398 344 334 245 298 272C243 219 369 144 393 221',T,A,18)
  z=rep(4,i=>rect(68+i*27,264-Math.abs(Math.sin(i+u))*69,12,51+Math.abs(Math.sin(i+u))*102,F,6))
 }
 if(key==='sales'){
  a=g('rotate(7 320 280)',page('需求记录',0,193,78))
  b=rect(35,115,296,118,D,29)+txt(183,185,'“ 学习工具 ”',32,A)+path('M258 218l38 48 1-53Z',D)
  z=rect(284,281,296,114,B,29)+txt(432,351,['原话','哪里不方便？','确认场景'][u],33,D)
 }
 if(key==='routes'){
  a=rep(3,i=>path('M315 492Q306 338 '+(113+i*197)+' 203',T,u===i?B:A,11))
  b=rep(3,i=>dot(113+i*197,162,78,i===u?B:D,W,3)+txt(113+i*197,176,['独立','协作','维护'][i],37,i===u?D:A))
  z=dot(315,479,35,C,A,6)
 }
 if(key==='meaning'){
  a=rect(124,73,392,395,C,44,'stroke="#ffdfa8" stroke-width="9"')
  b=rect(144,93,352,355,T,29,'stroke="#ffeec0" stroke-width="4"')+txt(320,367,tag,270,A)
  z=''
 }
 if(key==='language'){
  a=path('M71 102Q192 61 320 114Q434 61 569 102V461Q430 416 320 468Q191 416 71 461Z',A,D,6)
  b=path('M320 123V451',T,B,3)+txt(194,337,tag,169)+rep(7,j=>rect(359,148+j*38,159-j%3*14,6,j===u?C:'#997d6b'))
  z=path('M473 85V269L494 242L516 264V78Z',C)
 }
 if(key==='transcript'){
  a=rect(43,107,554,366,D,11,'stroke="#8fdbda" stroke-width="3"')
  b=rep(53,j=>rect(65+j*9.7,213-51*Math.cos(j*22)**2,6,11+91*Math.cos(j*22)**2,Math.floor(j/18)===u?B:E))+rep(3,i=>rect(66,296+i*45,413+42*(i%2),22,i===u?A:E,4))
  z=path('M'+(139+u*165)+' 88v198',T,B,4)
 }
 if(key==='songlab'){
  a=rep(5,i=>path('M36 '+(184+i*42)+'q173 146 290 0t279 0',T,A,2))
  b=rep(3,i=>g('translate('+(132+i*181)+' '+[336,259,198][i]+') rotate(-11)',dot(-28,15,36,i===u?B:D)+path('M6 12V-143Q76 -83 91 -67Q40 -82 6 -69',i===u?B:D,i===u?B:D,8)))
  z=ribbon(tag)
 }
 if(key==='essay'){
  a=rect(238,42,164,314,metal,82)+rep(11,i=>rect(256,111+16*i,128,8,D,4))
  b=path('M187 209V278A133 133 0 0 0 453 278V209M320 422V486M202 487H438',T,A,15)
  z=rep(2,i=>g(i?'translate(640 0) scale(-1 1)':'',rep(3,j=>path('M'+(152-j*43)+' '+(151-j*32)+'q-58 '+(59+j*22)+' 0 '+(130+j*49),T,u>=j?A:E,8))))
 }
 if(key==='culturelab'){
  a=rect(47,139,546,329,D,32,'stroke="#fdd398" stroke-width="6"')
  b=rect(82,178,476,181,B,20)+rep(2,i=>dot(197+238*i,267,[36,61,81][i?2-u:u],D,W,5)+dot(197+238*i,267,18,A))
  z=path('M141 467L172 388H465L493 467Z',E)+label(320,440,tag)
 }
 if(key==='short'){
  a=rect(92,186,456,269,D,15,'stroke="#9acbca" stroke-width="5"')+txt(320,365,tag,65,A)
  b=rep(6,i=>path('M'+(99+76*i)+' 232l31-45h40l-31 45Z',A))
  z=g('rotate('+(-17+8*u)+' 90 187)',rect(90,132,459,55,D)+rep(6,i=>path('M'+(94+76*i)+' 133l31 51h40l-31-51Z',A)))
 }
 if(key==='pitch'){
  a=rect(156,41,330,478,D,28,'stroke="#46b5b9" stroke-width="6"')
  b=rect(182,74,276,106,ice,12)+txt(319,142,['× 1','× 2','+ 1'][u],62)+rep(12,i=>rect(181+i%3*96,205+70*Math.floor(i/3),82,56,i%3===u?B:E,8))
  z=''
 }
 if(key==='mckee'){
  a=path('M89 108V444H575',T,A,4)
  b=path('M102 384L253 284L372 343L540 118',T,F,9)+rep(3,j=>dot([253,372,540][j],[284,343,118][j],j===u?29:16,j===u?B:A))
  z=label(328,501,tag)
 }
 if(key==='fiction'){
  a=group(ring(224,A)+spokes(80,211,14,B),'spin slow')
  b=path('M204 101H436Q420 236 337 277Q431 355 436 457H204Q215 352 302 275Q213 216 204 101Z',D,A,5)+path('M245 '+(155+u*47)+'H395L320 282Z',B)+path('M218 442L320 '+(398-u*40)+'L422 442Z',B)
  z=rect(170,71,300,37,metal,12)+rect(170,456,300,37,metal,12)
 }
 if(key==='ecom'){
  a=path('M42 111H113L181 374H500L564 170H140',T,A,14)
  b=rep(u+1,j=>rect(167+j*112,189,97,137,[B,E,C][j],3)+rect(204+j*112,189,22,137,A))
  z=dot(224,433,33,D,A,6)+dot(456,433,33,D,A,6)
 }
 if(key==='bio'){
  a=g('rotate(7 320 280)',page('回忆',1,249,72))
  b=g('rotate(-14 320 280)',rect(92,138,291,316,A)+rect(108,154,259,221,D)+dot(278,228,40,B)+path('M108 351L190 244L232 311L280 283L367 345V375H108Z',E)+txt(237,424,tag,26))
  z=''
 }
 if(key==='table'){
  a=dot(320,280,235,D,A,6)+ring(211,E,8)
  b=rep(3,j=>rot(120*j,rect(259,79,122,172,j===u?B:A,6)+txt(320,146,'0'+(j+1),42)))
  z=dot(320,280,61,C)+label(320,291,tag)
 }
 if(key==='detect'){
  a=rect(194,43,252,472,D,32,'stroke="#ebc16d" stroke-width="8"')+rect(214,93,212,364,'#422761',19)
  b=rot(u*40,ring(84,A)+rep(8,i=>rot(45*i,path('M320 208L351 280L320 352L289 280Z',T,B,2))))
  z=dot(320,484,12,A)+label(320,157,tag)
 }
 if(key==='feel'){
  a=dot(320,280,201,B,A,9)
  b=rep(2,j=>dot(245+j*150,248,21,D)+path('M'+(207+j*150)+' 220l62 '+(-18+u*16),T,D,11))+path(['M250 379Q318 301 390 379','M267 352H373','M255 352q20-28 40 0t40 0t40 0'][u],T,D,13)
  z=u===0?path('M232 280Q179 357 232 360Q270 359 232 280Z',F):''
 }
 if(key==='reflections'){
  a=rep(3,i=>`<ellipse cx="320" cy="416" rx="${121+i*73}" ry="${16+i*18}" stroke="${F}" opacity=".65" fill="none"/>`)
  b=rep(9,j=>g('rotate('+((j-4)*(14+4*u))+' 320 401)',path('M320 404Q194 279 320 87Q445 271 320 404Z',j%2?A:'#ffae94',C,2)))
  z=dot(320,392,33,B)
 }
 if(key==='mind'){
  a=rep(3,j=>dot([235,404,320][j],[191,191,339][j],142,['#e7ac4588','#e5526c88','#63d6ed88'][j],j===u?W:F,j===u?8:2))
  b=dot(320,249,52,A)+txt(320,261,tag,32)
  z=''
 }
 if(key==='onehundred'){
  a=g('rotate(8 320 280)',page('观察',2,188,79))
  b=rect(87,203,457,149,D,14)+txt(317,301,'0'+String(u+1).padStart(2,'0'),82,A)
  z=label(320,412,tag)
 }
 if(key==='myth'){
  a=path('M55 138L235 72L404 149L586 63V418L408 501L235 417L55 477Z',A)
  b=path('M235 72L404 149L408 501L235 417Z','#dca15d')+path('M82 266Q141 410 249 244T471 253T550 138',T,E,8)
  z=dot([121,281,519][u],[296,215,247][u],24,C,D,4)
 }
 if(key==='learning'){
  a=rep(3,j=>rect(95+j*153,359-j*116,150,104+j*116,j===u?B:E,5))
  b=dot(170+u*153,319-u*116,38,A,D,4)
  z=path('M67 472H573',T,D,13)
 }
 if(key==='leader'){
  a=dot(320,267,201,T,A,4)+dot(320,267,169,'#153756b5',F,2)
  b=rep(2,i=>g('translate('+(i?455+u*51:212)+' 224)',dot(0,0,45,i?B:A)+path('M-70 151V109A70 64 0 0 1 70 109V151Z',i?B:A)))
  z=path('M362 123V435',T,B,5)
 }
 if(key==='virtual'){
  a=rect(76,93,488,327,D,19,'stroke="#82dbc7" stroke-width="5"')+rep(15,i=>rect(90,110+i*20,460,1,E))
  b=dot(320,216,67,ice)+path('M191 382Q196 293 320 292Q439 294 448 382Z',ice)
  z=dot(118,130,11,C)+rep(24,j=>rect(145+j*15,459+Math.sin(j)*12,8,13+Math.sin(j+u)*12,F,3))
 }
 if(key==='bookplans'){
  a=rep(3,i=>rot(23*(i-1),rect(211,128,212,336,[B,A,'#f5d4b4'][i],9)+txt(315,192,['词','句','篇'][i],41)))
  b=dot(320,295,82,D)+txt(320,316,tag,52,A)
  z=path('M390 413V513L411 489L431 513V413Z',C)
 }
 if(key==='review'){
  a=rect(86,85,470,387,A,24)+rect(86,85,470,96,C,16)+rep(5,j=>rect(135+j*87,57,20,65,D,10))
  b=rep(21,j=>rect(117+j%7*60,220+Math.floor(j/7)*65,43,48,j===8+u?C:'#e9c697',6)+txt(139+j%7*60,251+Math.floor(j/7)*65,j+1,22,j===8+u?W:D))
  z=txt(320,448,tag,28)
 }
 if(key==='wind'){
  a=rep(4,i=>path('M63 '+(128+i*40)+'q87-57 177 0t314-13',T,A,5))
  b=g('rotate('+(-14+u*14)+' 326 264)',path('M29 133L590 212L205 451L250 267Z',A)+path('M205 451L260 346L590 212L250 267Z',E)+path('M205 451L268 294L590 212Z',C))
  z=ribbon('42 章')
 }
 if(key==='pm'){
  a=rect(48,74,544,407,D,11)+rect(68,96,504,362,'#f0d6ac',3)
  b=rep(3,j=>txt(154+j*166,151,['需求','假设','验收'][j],31)+rep(3,k=>rect(87+j*166,183+k*83,138,64,j===u?[C,E,B][k]:'#fff0cd',4)))
  z=path('M320 481V510M231 510H409',T,D,23)
 }
 return `<svg class="engraving" aria-hidden="true" viewBox="0 0 640 560"><defs>
 <linearGradient id="brass" x2=".9" y2="1"><stop stop-color="#fff3cf"/><stop offset=".32" stop-color="#e99649"/><stop offset=".5" stop-color="#ffdf9a"/><stop offset="1" stop-color="#a04421"/></linearGradient>
 <linearGradient id="aqua" x2=".72" y2="1"><stop stop-color="#fffceb"/><stop offset=".4" stop-color="#8ae1d4"/><stop offset="1" stop-color="#135a7a"/></linearGradient>
 <linearGradient id="sweep" x2="0" y2="1"><stop stop-color="#4ee2d4" stop-opacity="0"/><stop offset="1" stop-color="#4ee2d4" stop-opacity=".7"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#fffedb"/><stop offset="1" stop-color="#ffbc33" stop-opacity="0"/></radialGradient>
 </defs><g class="rear">${a}</g><g class="subject">${b}</g><g class="tips">${z}</g></svg>`
}
