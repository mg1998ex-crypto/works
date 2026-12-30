(()=>{
'use strict';
const $=s=>document.querySelector(s),audio=$('audio'),play=$('#play'),scrub=$('#scrub'),queue=$('#queue'),dial=$('#dial'),wave=$('#wave');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const blobs=new Map();
let lastPaint="",item,slot=0,moving=!motion.matches,pending=0,duration=20,frame=0;
const pi=Math.PI,tau=2*pi,fmt=x=>'00:'+String(Math.max(0,Math.round(x||0))).padStart(2,'0');
const activeIcon='<svg width="23" height="21" viewBox="0 0 23 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M2 10v3m5-7v10M12 2v17m5-11v6m4-5v2"/></svg>';
tracks.forEach((t,i)=>{
 const b=document.createElement('button');b.type='button';b.dataset.track=t.id;
 const n=document.createElement('em'),label=document.createElement('span'),time=document.createElement('small');
 label.textContent=t.title;time.textContent=fmt(t.samples.length/25);b.append(n,label,time);
 b.onclick=()=>{if(item===t){toggle();return}select(i,true,true)};
 queue.append(b);
});
function fit(c){
 const dpr=Math.min(2,devicePixelRatio||1);
 const w=c.clientWidth,h=c.clientHeight;
 c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const ctx=c.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);
}
function drawWave(q){
 const c=wave.getContext('2d'),w=wave.clientWidth,h=wave.clientHeight;
 c.clearRect(0,0,w,h);
 const n=Math.max(30,Math.round(w/4)),s=item.samples,len=s.length;
 for(let i=0;i<n;i++){
   let a=Math.floor(i/n*len),b=Math.floor((i+1)/n*len),v=0;
   for(let j=a;j<b;j++)v+=s[j];
   let bar=Math.max(3,Math.min(h-2,Math.pow(v/Math.max(1,b-a)/40,2.9)*(h-1)));
   c.fillStyle=(i/n<=q)?'#fbce82':'#94afcb';
   c.fillRect(i*w/n,(h-bar)/2,Math.max(2,w/n*.62),bar)
 }
 c.fillStyle='#fff6cf';c.fillRect((w-2)*q,0,2,h);
}
function ring(q,phase){
 const ctx=dial.getContext('2d'),d=dial.clientWidth,r=d/2;
 ctx.clearRect(0,0,d,d);ctx.save();ctx.translate(r,r);ctx.scale(r/350,r/350);
 function circle(radius,color,width=1,start=0,end=tau){ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.arc(0,0,radius,start,end);ctx.stroke()}
 circle(247,'#f5d59874',1);circle(252,'#e6ae6866',1);
 circle(252,'#ffdc93',2.6,-pi/2,-pi/2+q*tau);
 circle(312,'#cba97669',.65);
 ctx.fillStyle='#ffdd9c';ctx.beginPath();ctx.arc(252*Math.sin(q*tau),-252*Math.cos(q*tau),4.5,0,tau);ctx.fill();
 const data=item.samples,n=data.length,offset=Math.min(n-1,Math.floor(phase*25)),level=(data[offset]||0)/52;
 for(let i=0;i<172;i++){
   let idx=(offset+Math.floor(i*n/172))%n;
   const a=i/172*tau-pi/2;
   const scale=i%4===0?1:.63;
   const length=5+scale*Math.pow(data[idx]/41,2.3)*(32+Math.min(28,level*37));
   const radial=(dist)=>[Math.cos(a)*dist,Math.sin(a)*dist];
   ctx.beginPath();ctx.moveTo(...radial(261));ctx.lineTo(...radial(261+length));
   ctx.strokeStyle=i%4===0?'#ffdb9c':'#d2e5fe97';ctx.lineWidth=i%4===0?1.7:1;ctx.stroke();
 }
 ctx.restore();
}
/* Each floating glyph is a little vector silhouette. The ribbons are seeded
   decorative paths; only their motion borrows loudness from the preview. */
const drift=$('#drift');
let shimmer=0,clock=0,last=0,nudge=0,level=0,coasting=0,seen=false,inSight=true;
const c=drift.getContext('2d');
const shades=[['#ffcd77','#fff6cb','#9edde8'],['#9cdbfd','#edfcff','#f5cfab'],['#ffad6d','#fff3bc','#a9efde']];
const flag=new Path2D('M4 -22 L7 -22 C7 -17 19 -15 13 -2 C13 -11 7 -10 4 -15 Z');
const beam=new Path2D('M-7 -17 L13 -23 L13 -17 L-7 -11 Z');
const flare=new Path2D('M0 -7 Q1 -1 5 0 Q1 1 0 7 Q-1 1 -5 0 Q-1 -1 0 -7Z');
function symbol(pair){
 const bulb=(x,y)=>{c.beginPath();c.ellipse(x,y,7,4.95,-.46,0,tau);c.fill()};
 if(pair){c.fill(beam);c.fillRect(-7,-16,2.8,31);c.fillRect(10.2,-20,2.8,30);bulb(-10.5,15);bulb(6.7,10)}
 else{c.fill(flag);c.fillRect(4,-22,2.9,35);bulb(.3,13.5)}
}
const sat=a=>Math.min(1,Math.max(0,a));
function drawDrift(){
 if(!item||!drift.width)return;
 const w=drift.clientWidth,h=drift.clientHeight,s=w/854;
 const [gold,pale,blue]=shades[slot%3],small=innerWidth<=720;
 const crest=(.25+level*.75)*nudge, u=clock, span=small?397:innerWidth<=920?330:374;
 c.clearRect(0,0,w,h);c.save();c.translate(w*.5,h*.5);c.scale(s,s);
 const cloud=(x,y,r,col,o)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);g.addColorStop(1,col+'00');
  c.fillStyle=g;c.globalAlpha=o;c.fillRect(x-r,y-r,r*2,r*2);
 };
 for(const up of [true,false]){
  const movingTime=u*(up?.75:1),a=up?.33:1.7;
  const onArc=(p,lane=0)=>{
   const x=span*(2*p-1),arc=1-Math.pow(Math.abs(2*p-1),2.2);
   const ripple=Math.sin(9*p+u*.8+a)*(26+crest*13)+Math.cos(14*p-u*.5+a)*9;
   const z=up?-1:1;
   const edge=(up?55:74)+arc*(up?243:211)+ripple;
   const y=z*(edge-Math.max(0,edge-272)*.53)+lane*(7+Math.sin(9*p+u+a)*2.3);
   return [x,y]
  };
  // Fading sides and warm and cool highlights; a floating rhythm, not a score.
  const grad=c.createLinearGradient(-span,0,span,0);
  for(const [k,col] of [[0,gold+'00'],[.18,blue],[.38,gold],[.65,pale],[.83,gold],[1,blue+'00']])grad.addColorStop(k,col);
  c.strokeStyle=grad;
  for(let l=-2;l<=2;l++){
   c.beginPath();
   for(let i=0;i<=72;i++){
    const [x,y]=onArc(i/72,l);
    if(i)c.lineTo(x,y);else c.moveTo(x,y)
   }
   c.globalAlpha=(up?.22:.29)*(l===0?1.55:1)+crest*.19;c.lineWidth=(l===0?1.65:.8)*(small?1.55:1);c.stroke()
  }
  for(let i=0;i<36;i++){
   const p=(i*.618033+movingTime*(.053+i%3*.01)+a)%1;
   const [x,y]=onArc(p,3.25*Math.sin(2.3*i+movingTime*.4));
   c.globalAlpha=sat(Math.sin(p*pi)*(.55+.38*Math.sin(2*i+u*2)+crest*.2));
   c.fillStyle=i%3?gold:blue;
   const size=.9+1.4*Math.cos(7*i+u)**2;
   c.beginPath();c.arc(x,y,size,0,tau);c.fill();
   if(i%7===2){c.save();c.translate(x,y);c.fill(flare);c.restore()}
  }
  const num=up?5:6;
  for(let i=0;i<num;i++){
   const p=(i/num+movingTime*(up?.048:.054)+(up?.128:.069))%1;
   const angle=i*2.07+a+u,depth=.55+.45*Math.sin(angle*.52);
   const [x,y0]=onArc(p,.8*Math.cos(i*3));const y=y0+Math.sin(angle*1.4)*(11+crest*8);
   const opacity=sat(Math.min(p,1-p)*(small?7:9))*(.72+.28*depth);
   const size=(small?1.2:.86)*(.92+depth*.58+crest*.25);
   const col=i%3===0?blue:gold;
   cloud(x,y,44*size,col,(.2+.12*crest)*opacity);
   c.save();c.translate(x,y);c.rotate(Math.sin(angle*.7)*.28+.125);c.scale(size,size);
   const tint=c.createLinearGradient(0,-23,1,21);
   tint.addColorStop(0,pale);tint.addColorStop(.53,col);tint.addColorStop(1,pale);
   c.translate(.7,1.4);c.globalAlpha=opacity*.75;c.fillStyle='#462827';symbol(i%2===1);c.translate(-.7,-1.4);
   c.globalAlpha=opacity;c.fillStyle=tint;symbol(i%2===1);c.restore()
  }
 }
 c.restore()
}
function shiver(now){
 if(document.hidden||!moving||!inSight)return;
 const dt=last?Math.min(.066,(now-last)*.001):0;
 if(dt<.033&&last){shimmer=requestAnimationFrame(shiver);return}
 last=now;
 const live=!audio.paused&&!audio.ended&&audio.readyState>=2;
 if(live){seen=true;coasting=.85}
 else coasting=Math.max(0,coasting-dt);
 const target=live?1:0;
 const index=Math.min(item.samples.length-1,Math.floor((audio.currentTime||0)*25));
 const sample=sat(((item.samples[index]||0)-23)/14);
 level+=(sample-level)*(1-Math.exp(-dt*14));
 nudge+=(target-nudge)*(1-Math.exp(-dt*5.5));
 const driftSpeed=live?.67+.64*nudge+.3*level:seen?nudge*.84:.35;
 clock+=dt*driftSpeed;
 drawDrift();
 if(!seen||live||coasting>0)shimmer=requestAnimationFrame(shiver)
}
function updateDrift(){
 cancelAnimationFrame(shimmer);last=0;
 if(!moving){nudge=0;level=0;coasting=0}
 drawDrift();
 if(moving&&!document.hidden&&inSight)shimmer=requestAnimationFrame(shiver)
}
function paint(){
 if(!item)return;
 const t=audio.currentTime||0,q=Math.max(0,Math.min(1,t/duration));
 const signature=[item.id,t,duration,moving,dial.width,wave.width,wave.height,audio.paused].join('-');
 if(lastPaint===signature)return;
 lastPaint=signature;
 $('#now').textContent=fmt(t);scrub.value=t;scrub.setAttribute('aria-valuetext',fmt(t)+' / '+fmt(duration));
 drawWave(q);ring(q,moving?t:0);
 $('.ink').style.transform='rotate('+(moving?t*32:0)+'deg)';
 $('#arm').style.transform='rotate('+(moving?(!audio.paused||t>0?2+q*20:-19):0)+'deg)';
}
function schedule(t){
 if(!moving||document.hidden||audio.paused)return;
 if(t-frame>31){paint();frame=t}
 pending=requestAnimationFrame(schedule);
}
function run(){
 cancelAnimationFrame(pending);if(!audio.paused)seen=true;updateDrift();
 document.body.classList.toggle('running',!audio.paused);
 const action=audio.paused?'播放':'暂停';play.setAttribute('aria-label',action);play.title=action;
 paint();if(!audio.paused&&moving&&!document.hidden)pending=requestAnimationFrame(schedule);
}
async function start(){
 const which=item;
 try{await audio.play();if(item===which)$('#notice').textContent=audio.loop?'已开启单曲循环':''}
 catch(e){if(which!==item||e.name==='AbortError')return;$('#notice').textContent=e.name==='NotAllowedError'?'浏览器暂停了声音，请再点一次播放。':'当前音频暂时无法加载，请重试或查看音乐档案。';run()}
}
function toggle(){if(!audio.getAttribute('src')){audio.dataset.want='play';$('#notice').textContent='正在加载…';return}if(!audio.paused){audio.pause();run()}else{if(audio.ended)audio.currentTime=0;start()}}
function select(j,manual=false,auto=false){
 audio.pause();slot=j<0?0:j;item=tracks[slot];
 document.body.dataset.record=item.id;document.title=item.title+' · 星海唱片室 · 大海火焰';
 $('#number').textContent='0'+(slot+1)+' / 0'+tracks.length;
 $('#trackTitle').textContent=item.title;$('#intro').textContent=item.desc;$('.ink').style.setProperty('--art','url("'+item.id+'.svg")');
 $('#notice').textContent=audio.loop?'已开启单曲循环':'';const videos=$('#videos');videos.replaceChildren();
 for(const [bv,title]of item.clips){
   const a=document.createElement('a');a.href='https://www.bilibili.com/video/'+bv+'/';a.target='_blank';a.rel='noopener noreferrer';a.textContent='MV · '+title.replace(item.title+' · ','')+' ↗';videos.append(a);
 }
 if(!item.clips.length){let a=document.createElement('a');a.href='../project/songlab/index.html';a.textContent='走进歌曲写作 ↗';videos.append(a)}
 for(const [i,b]of [...queue.children].entries()){b.setAttribute('aria-current',slot===i);b.querySelector('em').innerHTML=slot===i?activeIcon:'0'+(i+1)}
 if(manual)history.replaceState(history.state,'',location.pathname+location.search+'#'+item.id);
 duration=item.samples.length/25;scrub.max=duration;$('#duration').textContent=fmt(duration);
 const path='../media/'+item.id+'.mp3';
 if(location.protocol==='file:'||blobs.has(path)){
  audio.src=blobs.get(path)||path;audio.load();run();if(auto)start();
 }else{
  const selected=item;delete audio.dataset.want;
  audio.removeAttribute('src');audio.load();run();
  const setSource=(s)=>{if(selected!==item)return;audio.src=s;audio.load();run();if(auto||audio.dataset.want==='play')start();delete audio.dataset.want};
  fetch(path).then(r=>{if(!r.ok)throw Error('missing');return r.blob()}).then(a=>{if(!blobs.has(path))blobs.set(path,URL.createObjectURL(a));setSource(blobs.get(path))}).catch(()=>setSource(path));
 }
}
function resize(){fit(dial);fit(wave);fit(drift);lastPaint="";paint();updateDrift()}
function label(){$('#motion').textContent=moving?'关闭动效':'开启动效';$('#motion').setAttribute('aria-pressed',!moving)}
motion.addEventListener?.('change',e=>{moving=!e.matches;label();run()});
$('#motion').onclick=()=>{moving=!moving;label();run()};
$('#again').onclick=()=>{audio.loop=!audio.loop;$('#again').setAttribute('aria-pressed',audio.loop);$('#notice').textContent=audio.loop?'已开启单曲循环':''};
play.onclick=toggle;
audio.onloadedmetadata=()=>{if(Number.isFinite(audio.duration)&&audio.duration>0){duration=audio.duration;scrub.max=duration;$('#duration').textContent=fmt(duration);paint()}};
audio.onplaying=audio.onplay=audio.onpause=audio.onended=run;
audio.ontimeupdate=()=>{if(audio.paused||!moving)paint()};
audio.onerror=()=>{if(!audio.getAttribute('src'))return;$('#notice').textContent='音频暂时不可用，仍可查看音乐档案。';run()};
audio.onseeked=paint;
scrub.oninput=()=>{if(!audio.getAttribute('src'))return;audio.currentTime=+scrub.value;paint()};
document.addEventListener('visibilitychange',run);
window.addEventListener('pagehide',()=>audio.pause());
window.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.target.closest('button,input,a')&&!e.repeat){e.preventDefault();toggle()}});
const fromHash=()=>select(tracks.findIndex(i=>i.id===location.hash.slice(1)));
window.addEventListener('hashchange',fromHash);
window.addEventListener('resize',resize);
resize();label();fromHash();
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
 if(inSight!==entry.isIntersecting){inSight=entry.isIntersecting;updateDrift()}
}).observe(drift);
})();
