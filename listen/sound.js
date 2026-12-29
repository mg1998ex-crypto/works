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
 const ctx=dial.getContext('2d'),d=dial.clientWidth,r=d/2,phi=phase*tau/6;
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
 let syms=['♪','✦','♫','✧','♩','✦','♩','♪'];
 for(let j=0;j<syms.length;j++){
   let theta=tau*j/syms.length+phi*.18-.25;
   let e=data[(offset+41*j)%n]/47,rho=317+6*Math.sin(phi+j)+e*4;
   ctx.save();ctx.translate(rho*Math.cos(theta),rho*Math.sin(theta));
   ctx.fillStyle=j%2?'#e7edff':'#ffd091';ctx.globalAlpha=Math.min(1,.62+.38*e);ctx.shadowColor='#ffbe74';ctx.shadowBlur=9;
   ctx.font=(j%2?14+e*8:17+e*8)+'px Georgia, serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(syms[j],0,0);ctx.restore();
 }
 ctx.restore();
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
 cancelAnimationFrame(pending);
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
function resize(){fit(dial);fit(wave);lastPaint="";paint()}
function label(){$('#motion').textContent=moving?'关闭动效':'开启动效';$('#motion').setAttribute('aria-pressed',!moving)}
$('#motion').onclick=()=>{moving=!moving;label();run()};
$('#again').onclick=()=>{audio.loop=!audio.loop;$('#again').setAttribute('aria-pressed',audio.loop);$('#notice').textContent=audio.loop?'已开启单曲循环':''};
play.onclick=toggle;
audio.onloadedmetadata=()=>{if(Number.isFinite(audio.duration)&&audio.duration>0){duration=audio.duration;scrub.max=duration;$('#duration').textContent=fmt(duration);paint()}};
audio.onplay=audio.onpause=audio.onended=run;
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
})();
