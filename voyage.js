const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),qs=new URLSearchParams(location.search)
const bay=$('.bay'),room=$('.room'),word=$('.word'),motion=$('.motion'),reading=$('.reading'),movie=$('.reel'),deck=$('.deck'),cards=all('.deck span'),dots=all('nav button'),header=$('header')
const fore=document.createElement('div');fore.className='studio-fore'
fore.append($('.screen'),$('.globe'),room.querySelector('.storytext'));room.after(fore)
const layers=[bay,fore,word,motion,reading],copy=all('.storytext'),narrow=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)'),reduced=matchMedia('(prefers-reduced-motion:reduce)'),qa=qs.has('screenshot')
const reduce=()=>reduced.matches||qs.has('reducedMotion'),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),mix=(x,y,t)=>x+(y-x)*t,dist=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight)
// The opening two seconds contain titles cropped in portrait. Keep the full cut in the film library.
movie.addEventListener('loadedmetadata',()=>{if(movie.duration>4)movie.currentTime=2})
movie.addEventListener('timeupdate',()=>{if(movie.duration>4&&movie.currentTime>=movie.duration-.32)movie.currentTime=2})
let x=0,y=0,dx=0,dy=0,frame=0,w=0,h=0,water=0,prev=-1,playPending=false,heroActive=false
const portrait=()=>narrow.matches&&!matchMedia('(max-height:500px) and (min-aspect-ratio:13/10)').matches
const canvas=$('.sea-light'),ctx=canvas.getContext('2d'),sail=$('.ship img')
const show=(el,v)=>{
 if(el.hidden!==!v)el.hidden=!v
 if(v&&el.style.visibility!=='visible')el.style.visibility='visible'
},pose=(el,t)=>el.style.transform=t
function reflect(now){
 water=0
 if(!heroActive||document.hidden)return
 if(now-prev>45||!now){
 prev=now;const C=canvas.width,H=canvas.height,t=now*.0016,small=portrait(),sw=Math.min(w*(small?1.00:.54),h*(small?.66:.77))*C/w,bottom=small?.30:.226
 const line=H*(1-(bottom+sw/C*w*.666*.066/h)/(small?.37:.28))
 ctx.clearRect(0,0,C,H)
 if(sail.naturalWidth)for(let j=0;j<H-line;j+=2){
   const a=j/(H-line),q=Math.sin(1.3*j+t)*.7+Math.sin(j*.54-t*1.48)*.5+Math.sin(.16*j+t)
   ctx.globalAlpha=(1-a)*.36;let src=Math.min(.93,Math.max(0,.943-a*.83+.022*q))
   ctx.drawImage(sail,0,src*sail.naturalHeight,sail.naturalWidth,3,(C-sw)/2+q*(5+a*16),line+j,sw,2.1)
 }
 ctx.fillStyle='#fff6cb'
 for(let j=0;j<118;j++){
   let a=(j*.618)%1,b=(j*.7113)%1
   ctx.globalAlpha=Math.max(0,Math.sin(t*1.9+42*j))**6*.8*(1-a*.8)
   ctx.fillRect(b*C+3*Math.cos(j+t),a*H,2+(j%7)*1.4,.6+a*.6)
 }
 ctx.globalAlpha=1
 }
 if(!reduce()&&!qa)water=requestAnimationFrame(reflect)
}
function paint(){
 frame=0
 const m=portrait(),still=reduce(),raw=clamp(scrollY/dist())*4,s=still?Math.round(raw):raw,idx=Math.round(s)
 if(!w||!h)return
 x+=(dx-x)*.12;y+=(dy-y)*.12
 if(still||qa)x=y=dx=dy=0
 const span=(a,b)=>ease((s-a)/(b-a)),windowT=span(.11,.85),desk=span(1.22,1.86),turn=span(2.23,2.47),unfold=span(2.47,2.84),roll=span(3.22,3.86),open=span(3.64,3.99)
 const on=[s<1.86,s>.1&&s<1.86,s>1.21&&s<2.85,s>2.46&&s<3.86,s>3.14]
 layers.forEach((el,j)=>{show(el,on[j]);el.inert=j!==idx})
 show(room,on[1]);show(deck,s>1.15&&s<2.84);deck.inert=idx!==2
 header.inert=s<.84;header.classList.toggle('sun',s>1.46&&s<2.73||s>3.31)
 dots.forEach((d,i)=>{d.setAttribute('aria-current',idx===i);})
 const sh=(w/1.777>h?w/1.777:h)*1.045,sw=sh*1.777
 const drop=0
 if(on[0]){
  const ww=sw*.312,hh=sh*.682,wx=(w-sw)*(m?.72:.50)+sw*.574,wy=(h-sh)*.5+sh*.015
  const r=windowT,bw=mix(w,ww,r),bh=mix(h,hh,r)
  bay.style.width=bw+'px';bay.style.height=bh+'px'
  pose(bay,`translate3d(${r*wx}px,${r*wy-drop}px,0)`)
  bay.style.borderRadius=`${r*50}% ${r*50}% 0 0 / ${r*Math.min(50,bw/bh*50)}% ${r*Math.min(50,bw/bh*50)}% 0 0`
  bay.style.boxShadow=r>0?`0 0 0 ${6*r}px #28150f,0 0 0 ${8*r}px #be7533,0 0 0 ${15*r}px #271a12,0 20px 60px #1c110961`:'none'
  $('.glass').style.setProperty('--shine',((1-r)*100+x*12)+'%')
  $('.glass').style.opacity=span(.20,.72)
  pose($('.bay .plate'),`translate3d(${x*1.8}%,${y}%,0) scale(${1.04+r*.1})`)
  $('.bay .plate').style.height=m?mix(87,94,r)+'%':'100%';const launch=$('.launch'),title=$('.title'),fade=1-span(.01,.25)
  launch.style.opacity=fade;launch.inert=fade<.38;title.style.opacity=1-span(.04,.36)
  pose(title,`translateY(${-span(0,.42)*92}%)`)
  pose($('.birds'),`translate(${s*210}%,${-s*199}%)`)
  const boat=$('.boat')
  boat.style.width=mix(Math.min((m?1.00:.54)*w,(m?.66:.77)*h),ww*.52,r)+'px'
  boat.style.bottom=mix(m?30:22.6,24,r)+'%'
  pose(boat,`translate3d(${-50+x*5+Math.sin(Math.min(1,s)*Math.PI)*10}%,${y*4}%,0) scale(${1+.15*Math.sin(r*Math.PI)})`)
  pose($('.paper-a'),`translate3d(${x*15-112*span(0,.42)}%,${y*9-220*span(0,.48)}%,0) rotate(${12-68*span(0,.45)}deg) scale(${1+s*1.6})`)
  pose($('.paper-b'),`translate3d(${x*11+225*span(0,.53)}%,${y*8-200*span(0,.6)}%,0) rotate(${-6+s*40}deg) scaleX(-1)`)
  canvas.style.opacity=1-span(.06,.43)
 }
 const need=s<.44
 if(need&&(!heroActive||prev<0)){heroActive=true;if(!water)reflect(0)}
 heroActive=need
 function letter(el,t,progress){
  el.style.opacity=progress;el.style.visibility=progress<.014?'hidden':'visible';el.inert=progress<.35
  pose(el,`translate3d(0,${(m?0:-50)+t}%,0)`)
 }
 if(on[1]){
  pose(room,`translateY(${-drop}px)`);pose($('.room .plate'),'scale(1.045)')
  $('.sunlight').style.opacity=span(.16,.74)*(.48+desk*.45)
  pose($('.sunlight'),`translateX(${x*2-windowT*4}%) skew(-24deg)`)
  const rise=m?span(.33,.72):span(.40,.89);fore.style.setProperty('--shadow',span(.26,.61)*(1-desk))
  pose($('.screen'),`translate3d(${(m?50:0)+x*3}%,${-50+(1-rise)*170+y*3}%,0) translateY(${-desk*h*.36}px) perspective(1400px) rotateY(${m?0:-6+x*3}deg) rotateX(${(1-rise)*18}deg) scale(${.84+.16*rise})`)
  pose($('.globe'),`translate3d(${x*10+95*(1-rise)}%,${(1-rise)*120+y*7}%,0) translateY(${-desk*h*.32}px) rotate(${-desk*23}deg)`)
  letter(copy[0],16*(1-rise)-45*desk,(m?span(.32,.64):span(.45,.81))*(1-span(1.1,1.47)))
  $('.screen').style.visibility=rise>0?'visible':'hidden'
 }
 if(on[2]){
  const u=1-desk
  const beam=span(1.24,1.80), cx=m?.50:.29,cy=m?.59:.43
  const radius=Math.hypot(w*(1-cx),h*Math.max(cy,1-cy))
  word.style.clipPath=beam===1?'none':`circle(${beam*radius*1.08}px at ${cx*100}% ${100*cy}%)`
  $('.beam').style.opacity=Math.sin(beam*Math.PI)*.8
  $('.bulb').style.setProperty('--bloom',.35+.53*(1-beam))
  word.style.filter=beam===1?'none':`brightness(${1+1.15*Math.pow(1-beam,3)}) saturate(${1-beam*(1-beam)})`
  pose(word,`scale(${1+.14*u})`)
  pose($('.word .plate'),`translate3d(${x*1.6}%,${y*1.2}%,0) scale(${-1.06-unfold*.11},${1.06+unfold*.11})`)
  pose($('.bulb'),`translate3d(${(m?-50:0)+x*4}%,${(1-desk)*6+y*3-10*unfold}%,0) rotate(${(1-desk)*12+unfold*8}deg)`)
  pose($('.solids'),`translate3d(${x*12-42*(1-desk)}%,${(1-desk)*51+y*8+48*unfold}%,0)`)
  letter(copy[1],(1-desk)*33-26*turn,span(1.55,1.89)*(1-span(2.14,2.51)))
 }
 const cw=m?Math.min(w*.205,h*.125):Math.min(w*.098,h*.166),ch=cw*1.47,ax=w*(m?.5:.29)+x*17,ay=h*(m?.66:.543)+y*15
 if(s>1.15&&s<2.84){
  cards.forEach((el,j)=>{
   const k=j-1,draw=span(1.16+j*.045,1.88+j*.037),a=span(2.06,2.46),scatter=span(2.33,2.69)
   let X=mix(w*.62,ax+k*(cw*1.11+scatter*w*.21),draw),Y=mix(h*1.24,ay+Math.abs(k)*ch*.17,draw)
   if(!k){X=mix(X,w/2,turn);Y=mix(Y,h/2,turn)}else Y+=ch*.86*scatter
   el.style.setProperty('--flight',1-draw+(!k?a*.66:0))
   el.style.width=cw+'px';el.style.height=ch+'px'
   el.style.visibility=(!k&&turn===1||k&&scatter===1)?'hidden':'visible'
   el.style.opacity=k?1-scatter:1
   const arc=Math.sin(draw*Math.PI)*(j-1)*w*.053, lift=Math.sin(draw*Math.PI)*h*(.11-j*.013)
   pose(el,`translate3d(${X-cw/2+arc}px,${Y-ch/2-lift}px,0) rotate(${(1-draw)*(-20+6*j)+k*(12+34*scatter)}deg) perspective(900px) rotateY(${k?15*scatter:90*turn}deg) scale(${1+(k?0:a*.62)})`)
  })
 }
 if(on[3]){
  let grow=span(2.55,2.84),back=span(2.47,2.65),aw=mix(cw*1.62,w,grow),ah=mix(ch*1.62,h,grow)
  motion.style.width=aw+'px';motion.style.height=ah+'px'
  const print=span(3.15,3.57),away=span(3.51,3.86),size=1-print*(m?.57:.52)
  const tx=w*((m?-.15:-.218)*print-away*(m?.76:.72)),ty=h*((m?-.17:-.03)*print-away*.26)
  pose(motion,`translate3d(${(w-aw)/2+tx}px,${(h-ah)/2+ty}px,0) perspective(1450px) rotateY(${-90*(1-back)}deg) rotate(${-print*8-away*26}deg) scale(${size})`)
  motion.style.borderRadius=(1-grow)*14+'px'
  motion.style.outline=`${(1-grow)*8+print*Math.min(h,w)*.04}px solid #fffaf1`
  motion.style.boxShadow=print?`0 24px 65px ${print*Math.min(h,w)*.05}px #31191288`:'0 6px 28px #1a152655'
  motion.style.setProperty('--shade',1-print*.95);const amp=span(2.78,2.96)
  letter(copy[2],(1-amp)*25-28*roll,amp*(1-span(3.08,3.38)))
  const strip=$('.strip')
  show(strip,s>2.76)
  pose(strip,`translate3d(${x*3+(1-amp)*52-roll*13}%,${(1-amp)*180-roll*14}%,0) rotate(${-6+roll*8}deg) scale(${1+roll*(m?.09:.23)})`)
  pose(movie,`translate(${x*1.25}%,${y*.7}%) scale(${1.035+roll*.12})`)
 }
 const canPlay=s>=2.83&&s<3.82&&!still&&!qa&&!document.hidden
 if(canPlay&&movie.paused&&!playPending){playPending=true;movie.play().catch(()=>{}).finally(()=>playPending=false)}
 if(!canPlay&&!movie.paused)movie.pause()
 if(on[4]){
  pose($('.reading .plate'),`translate(${x*1.25}%,${y+(1-roll)*7}%) scale(${1.045+(1-roll)*.19})`)
  pose($('.folio'),`translate3d(${(m?50:0)+x*3-18*(1-open)}%,${-50+(1-roll)*60+y*3}%,0) rotate(${(1-roll)*14}deg)`)
  const curl=Math.sin(Math.PI*open)
  $('.book').style.setProperty('--fold',curl)
  pose($('.page'),`perspective(1800px) rotateY(${-180*open}deg) skewY(${-4*curl}deg)`)
  $('.book>img:first-child').style.visibility=open>=.5?'visible':'hidden'
  pose($('.swatch'),`translate3d(${x*9+24*(1-open)}%,${y*5+117*(1-open)}%,0) rotate(${9+(1-open)*22}deg)`)
  letter(copy[3],(1-roll)*36,span(3.71,3.95))
 }
 if(Math.abs(dx-x)+Math.abs(dy-y)>.002)update()
}
function update(){if(!frame)frame=requestAnimationFrame(paint)}
function measure(){w=innerWidth;h=innerHeight;canvas.width=Math.min(w,1100);canvas.height=Math.round(h*(portrait()?.37:.28)*canvas.width/w);prev=-100;update()}
function go(i){scrollTo({top:dist()*i/4,behavior:reduce()?'instant':'smooth'})}
dots.forEach((el,i)=>el.onclick=()=>go(i));$('#explore').onclick=()=>go(1)
addEventListener('scroll',update,{passive:true});addEventListener('resize',measure)
addEventListener('pageshow',measure);document.addEventListener('visibilitychange',()=>{heroActive=false;update()})
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!reduce()){dx=e.clientX/w-.5;dy=e.clientY/h-.5;update()}})
document.documentElement.addEventListener('pointerleave',()=>{dx=dy=0;update()})
reduced.addEventListener('change',()=>{heroActive=false;update()})
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let k=e.key;if(!['PageUp','PageDown','ArrowLeft','ArrowRight'].includes(k))return;e.preventDefault();go(Math.max(0,Math.min(4,Math.round(4*scrollY/dist())+(['PageUp','ArrowLeft'].includes(k)?-1:1))))})
measure()
addEventListener('load',async()=>{if(qs.has('p'))scrollTo(0,Number(qs.get('p'))*dist());if(qa)await Promise.allSettled(all('img').map(a=>a.decode()));await document.fonts.ready;measure();requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.id='screenshot-ready'))})
