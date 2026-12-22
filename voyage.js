const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],qs=new URLSearchParams(location.search)
const plates=all('.plate'),scenes=all('section'),wipes=all('.wipe'),dots=all('nav button'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches||qs.has('reducedMotion'),mobile=()=>innerWidth<=760||innerWidth/innerHeight<=.8
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),dist=()=>document.documentElement.scrollHeight-innerHeight
let raf=0,px=0,py=0,scroll=0
function animate(){
 raf=0;const s=clamp(scrollY/dist())*4,idx=Math.round(s),m=mobile(),x=reduce?0:px,y=reduce?0:py
 $('header').inert=s<.06; dots.forEach((d,i)=>d.setAttribute('aria-current',i===idx))
 scenes.forEach((el,i)=>{
 let u=s-i,incoming=reduce?Number(u>=-.5):smooth((u+.78)/.56),out=reduce?Number(u>=.5):smooth((u-.22)/.56)
 const on=(i===0||incoming>0)&&(i===4||out<1)
 el.style.visibility=on?'visible':'hidden';el.inert=i!==idx
 if(i<4){
 let v=wipes[i],n=out*165-33,theta=[-11,8,-5,12][i]
 v.style.visibility=out>0&&out<1?'visible':'hidden';v.style.width=(i===0?'16':'9')+'vw'
 v.style.left=n+'%';v.style.transform='translateX(-50%) rotate('+theta+'deg)'
 }
 if(!on)return
 if(i&&incoming<1&&incoming>0){let a=incoming*165-33,tilt=Math.tan([ -11,8,-5,12 ][i-1]*Math.PI/180)*innerHeight/innerWidth*50
 el.style.clipPath='polygon(0 0,'+(a+tilt)+'% 0,'+(a-tilt)+'% 100%,0 100%)'}else el.style.clipPath='none'
 const t=reduce?0:u,move=(q,trans)=>$(q).style.transform=trans
 plates[i].style.transform=`translate(${x*1.1}%,${y*1.2}%) scale(${1.055+t*.068})`
 let box=el.querySelector('.storytext')
 if(box)box.style.transform=`translate(${-t*14}%,${(m?0:-50)-t*16}%)`
 if(i===0){
 move('.boat',`translate(${-50+x*3+t*50}%,${y*3+t*28}%) scale(${1+1.28*t*t})`)
 move('.title',`translateY(${-t*87}%)`);$('.title').style.opacity=1-smooth(t/.46)
 move('.surf',`translateX(${-t*12}%)`);move('.birds',`translate(${t*180-x*5}%,${-t*100}%)`)
 $('.launch').style.opacity=1-smooth(t/.4)
 }
 if(i===1){move('.screen',`translate(${x*3-22*t}%,${-50+y*3+t*8}%) scale(${1+t*.29})`);move('.globe',`translateX(${-48*t+7*x}%) rotate(${t*10}deg)`)}
 if(i===2){move('.bulb',`translate(${x*4-t*23}%,${t*16}%) rotate(${t*12}deg)`);move('.solids',`translateX(${x*6-36*t}%)`)
 all('.deck span').forEach((b,j)=>b.style.transform=`perspective(700px) translate(${(j-1)*7+x*6-t*45}%,${(j===1?-12:7)+t*(j-1)*78}%) rotate(${(j-1)*12-t*35}deg) rotateY(${Math.max(-80,Math.min(80,t*(120+30*j)))}deg)`)}
 if(i===3)move('.strip',`translateX(${-t*29+x*3}%) rotate(${-6+t*5}deg)`)
 if(i===4){move('.folio',`translate(${-t*14+x*3}%,${-50+y*3}%)`);move('.page',`rotateY(${-165*smooth((t+.51)/.49)}deg)`);move('.swatch',`translateY(${-t*52}%) rotate(${8-t*15}deg)`)}
 })
 const video=$('video');if(idx===3&&!reduce&&!qs.has('screenshot')&&!document.hidden){if(video.paused)video.play().catch(()=>{})}else if(!video.paused)video.pause()
}
function update(){if(!raf)raf=requestAnimationFrame(animate)}
function go(i){scrollTo({top:dist()*i/4,behavior:reduce?'instant':'smooth'})}
dots.forEach((e,i)=>e.onclick=()=>go(i));$('#explore').onclick=()=>go(1)
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);document.addEventListener('visibilitychange',update)
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;update()}})
if(reduce) $('.ship').style.animation='none'
animate()
addEventListener('load',async()=>{if(qs.has('p'))scrollTo(0,Number(qs.get('p'))*dist());await Promise.allSettled(all('img').map(a=>a.decode()));animate();document.body.id='screenshot-ready'})
