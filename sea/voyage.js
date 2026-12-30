/* 大海火焰 · 四幕航程
 * One reversible camera coordinate, measured in chapters by wake.js.
 * No scroll handlers, timers for transitions, focus moves or remote assets.
 * Illustration coordinates use the approved 800 × 450 artboard. */
(()=>{
'use strict';
const $=s=>document.querySelector(s), stage=$('#theatre');
if(!stage||!window.Path2D)return;
const frames=['sail','deck','constellation','map'].map(k=>$('#'+k));
const art=frames.map(k=>k?.querySelector('.photo'));
if(art.some(k=>!k))return;
const lamp=$('#deck .lamp'),far=$('#deck .far'),drawer=$('#drawer');
const pi=Math.PI,τ=2*pi,clamp=n=>Math.max(0,Math.min(1,n)),lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const css=(el,k,v)=>el.style.setProperty('--voy'+k,v);
function panel(name){
 const c=document.createElement('canvas');c.className='voy-layer voy-'+name;c.setAttribute('aria-hidden','true');stage.insertBefore(c,frames[0]);
 return c.getContext('2d');
}
const back=panel('sky'),sea=panel('sea'),fx=panel('wind');
if(!back||!sea||!fx)return;
let state,W=0,H=0,R=1,portrait=false,compact=false,running=0,previous=-100;
let hull,sky,deck,skyline,boat,regular,links,areas,stars,starCoords;
let stopped=false,enabled=false,mapPrepared=false,queued=false;
function prepare(){
 if(queued||!state||stopped||document.hidden)return;
 queued=true;
 const build=()=>{
  queued=false;
  if(!state||stopped||document.hidden)return;
  try{
   if(!deck&&art[1].complete&&art[1].naturalWidth)deckMasks();
   else if(!mapPrepared&&areas?.length===6&&art[3].complete&&art[3].naturalWidth)seaPlate();
   else return;
   prepare();
  }catch(e){stopped=true;disable();console.warn('航行保留静态原画',e)}
 };
 if('requestIdleCallback' in window)requestIdleCallback(build);
 else setTimeout(build,64);
}
const basis=800/450;
const cover=(height=H,px=.5,py=.5)=>{let w=Math.max(W,height*basis),h=w/basis;return [(W-w)*px,H-height+(height-h)*py,w,h]};
function project(box,x,y,zoom=1,dx=0,dy=0){
 let [a,b,w,h]=box;
 return [a+(w-w*zoom)*x+dx,b+(h-h*zoom)*y+dy,w*zoom,h*zoom];
}
const pt=(b,u,v)=>[b[0]+b[2]*u,b[1]+b[3]*v];
function source(a,b,c,w=1568){
 const e=document.createElement('canvas');e.width=w;e.height=Math.round(w/basis);
 const g=e.getContext('2d');g.scale(e.width/800,e.height/450);
 if(b)g.clip(new Path2D(b));
 g.drawImage(a,0,0,800,450);
 if(c)c(g,a);
 return e;
}
function slice(g,a,x,y,w,h,u,v,l,m){g.drawImage(a,x*a.naturalWidth/800,y*a.naturalHeight/450,w*a.naturalWidth/800,h*a.naturalHeight/450,u,v,l,m)}
function masks(){
 // The outline follows the pennant, mast, both sails, stays, lamp, rail and keel.
 // The ship moves as one rigid object. A short fringe of broken water hides
 // the seam at the waterline. The sky and distant lighthouse stay behind it.
 const n=Math.min(art[0].naturalWidth,1700);
 hull=source(art[0],
 'M581 6 L589 45 L608 89 Q622 109 701 205 L714 201 L718 209 L692 226 Q667 245 649 286 L630 331 Q626 342 616 350 Q581 373 514 388 Q432 391 358 379 L326 361 Q304 339 289 287 L294 281 L293 267 Q297 257 342 256 L344 249 Q371 226 441 252 L444 262 L501 255 L505 243 L341 232 L338 225 L350 216 Q386 165 428 118 Q468 72 576 28 L573 25 Q559 16 540 29 Q525 40 499 34 Q480 30 451 55 Q430 71 402 49 Q364 20 337 54 Q321 75 302 54 Q288 41 268 52 Q252 59 236 39 Q259 51 270 44 Q292 31 309 46 Q317 54 325 35 Q339 12 381 22 Q399 25 420 42 Q439 46 461 26 Q479 8 509 23 Q519 25 542 14 Q558 10 575 18 L576 7 Z',
 (g,a)=>{
  // Keep the sky in the rigging open. Alpha is computed only on the two
  // triangular gaps, once, from this same-origin painting.
  try{
   const s=g.canvas.width/800,b=Math.round(586*s),t=Math.round(44*s);
   let u=g.getImageData(b,t,Math.round(115*s),Math.round(189*s)),d=u.data;
   for(let y=0;y<u.height;y++)for(let x=0;x<u.width;x++){
    const i=(y*u.width+x)*4;if(d[i+2]>d[i]+10&&d[i+2]>147)d[i+3]=0;
   }
   g.putImageData(u,b,t);
  }catch{}
 },n);
 sky=source(art[0],null,(g,a)=>{
  // Continue the actual distant sky and the sea behind the moving silhouette.
  g.save();g.translate(472,0);g.scale(-1,1);slice(g,a,0,0,236,238,0,0,236,238);g.restore();
  slice(g,a,0,0,228,238,472,0,247,238);
  g.save();g.translate(571,0);g.scale(-1,1);slice(g,a,0,236,286,164,0,236,286,164);g.restore();
  slice(g,a,0,236,111,164,571,236,89,164);
  // Match the two small feathered boundaries of the moving wake.
  g.save();g.beginPath();g.moveTo(644,306);g.lineTo(708,205);g.lineTo(641,224);g.closePath();g.clip();
  slice(g,a,0,205,73,104,640,205,72,104);g.restore();
 },n);
 // Preserve the original view around the ship. Only a narrow blurred silhouette
 // is filled behind the moving ship. The shore and clouds never move with it.
 const patch=sky;
 let c=patch.getContext('2d');
 // A softer rim on the wake, a hard core behind the moving pennant.
 const m=document.createElement('canvas');
 m.width=patch.width;m.height=patch.height;
 const u=m.getContext('2d');u.scale(m.width/800,m.height/450);
 u.filter='blur(6px)';u.drawImage(hull,0,0,800,450);u.filter='none';
 u.drawImage(hull,0,0,800,450);
 const feather=u.createLinearGradient(0,65,0,95);feather.addColorStop(0,'black');feather.addColorStop(1,'#0000');
 u.fillStyle=feather;u.fillRect(229,0,352,95);
 c.globalCompositeOperation='destination-in';
 c.drawImage(m,0,0,800,450);
 m.width=m.height=0;
 sky=source(art[0],null,(g,a)=>{
  g.drawImage(patch,0,0,800,450);
  g.drawImage(patch,0,0,800,450);
  g.drawImage(patch,0,0,800,450);
 },n);
}
function deckMasks(){
 // Use a horizon shared by the two projections. The mast and rigging in
 // front of the sunset are part of the moving deck along with the lamp.
 let n=Math.min(art[1].naturalWidth,1700);
 deck=source(art[1],null,g=>{
  const alpha=g.createLinearGradient(0,190,0,229);
  alpha.addColorStop(0,'#0000');alpha.addColorStop(.83,'#0008');alpha.addColorStop(1,'black');
  g.globalCompositeOperation='destination-in';g.fillStyle=alpha;g.fillRect(0,0,800,450);
  const mask=g.createLinearGradient(242,0,337,0);
  mask.addColorStop(0,'black');mask.addColorStop(1,'#0000');
  const mast=source(art[1],null,z=>{
   z.globalCompositeOperation='destination-in';z.fillStyle=mask;z.fillRect(0,0,800,450);
  },n);
  g.globalCompositeOperation='destination-over';g.drawImage(mast,0,0,800,450);mast.width=mast.height=0;
 },n);
 skyline=source(art[1],null,g=>{
  const l=g.createLinearGradient(0,6,0,149);l.addColorStop(0,'#0000');l.addColorStop(1,'black');
  g.globalCompositeOperation='destination-in';g.fillStyle=l;g.fillRect(0,0,800,450)
 },n);
}
function layout(){
 portrait=W/H<=1.2; compact=W<=650;
 regular=cover( (compact?.64:portrait?.74:1)*H,compact?.6:portrait?.62:W<=1090?.47:.5,portrait&&!compact?.55:.5);
 boat=cover(H,portrait?.62:.5);
 links=Array.from(stage.querySelectorAll('#stars path'));
 areas=Array.from(stage.querySelectorAll('#islands .area'));
 stars=Array.from(stage.querySelectorAll('#stars .star'));
 let box=$('#stars'),chart=$('.chart');
 starCoords=stars.map(t=>[chart.offsetLeft+box.offsetLeft+t.offsetLeft,chart.offsetTop+box.offsetTop+t.offsetTop]);
 mapPrepared=false;
}
function glow(g,x,y,r,colour,alpha){
 if(alpha<.003||r<=0)return;
 g.save();g.globalAlpha*=alpha;
 let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#fffde8');q.addColorStop(.12,colour);q.addColorStop(.48,colour+'55');q.addColorStop(1,colour+'00');
 g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore();
}
function wave(g,b,t,d){
 // Specular ridges in perspective. Their projected width increases near the
 // viewer. A pair of gravity waves modulates the phase of each reflection.
 let [x,y,w,h]=b;
 g.save();g.beginPath();g.rect(0,y+h*.67,W,H);g.clip();
 const time=t*.87+d*4;
 g.strokeStyle='#e8ffff';g.lineCap='round';
 for(let i=0;i<70;i++){
  const u=((i*271)%839)/839,z=((i*379)%113)/113;
  const f=(z+.025*time)%1,depth=.12/(1-.87*f),k=Math.sin(4*τ*(u+depth)+time*1.84),v=depth*(.9+.04*k);
  let sx=W*(.55+(u-.55)*(.73+depth)),sy=y+h*(.666+.42*v);
  if(sy>H||sy<0||sx<0||sx>W||((sx-x)/w>.382&&(sx-x)/w<.8&&sy<y+.87*h))continue;
  let wv=Math.sin(sx*.014+18*v+time),zv=Math.pow((1+wv)*.5,3);
  if(zv<.12)continue;
  let l=(2+wv)*v*W*.013;
  g.globalAlpha=.7*zv*Math.sin(f*pi);
  g.lineWidth=.7+1.6*v;
  g.beginPath();g.moveTo(sx-l,sy+k*v);g.quadraticCurveTo(sx,sy-2*v,sx+l*.6,sy+v*k);g.stroke();
 }
 g.restore();
}
const bookPin=$('.placeBook'),lanternPin=$('.placeLantern');
function day(g,p,t){
 const a=smooth(.01,.72,p),d=smooth(0,.6,p),base=project(regular,.86,.54,1.003+.056*a,0,0);
 g.fillStyle='#83c7ff';g.fillRect(0,0,W,H);
 g.drawImage(sky,...base);
 let dx=-regular[2]*(portrait?.018:.044)*a,dy=regular[3]*(.17*a)+Math.sin(t*1.15)*H*.0034;
 const ship=project(regular,.632,.61,1.003+1.25*a*a,dx+Math.sin(t*.65)*W*.0015,dy);
 g.drawImage(hull,...ship);
 for(const [node,u,v] of [[bookPin,.588,.73],[lanternPin,.814,.485]]){
   if(!node)continue;
   let [px,py]=pt(ship,u,v);
   node.style.left=px+'px';node.style.top=py+'px';
   node.style.visibility=px>24&&px<W-30&&py>80&&py<H-74&&p<.34?'visible':'hidden'
 }
 wave(g,base,t,p);
 const [x,y]=pt(base,.908,.562);
 glow(g,x,y,Math.min(W,H)*.075,'#ffd16b',.14+.61*d);
 if(d>0){let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2a123b8f');q.addColorStop(.61,'#ff82222d');q.addColorStop(1,'#1023408c');g.fillStyle=q;g.globalAlpha=d;g.fillRect(0,0,W,H);g.globalAlpha=1}
}
function twilight(g,p,t){
 let entry=1-smooth(.17,1,p),lift=smooth(1,1.83,p),rise=smooth(1.16,1.87,p);
 let delta=H*(.428*lift+.11*rise);
 const bg=project(boat,.874,.508,1+.16*entry+.017*lift,0,delta);
 const fg=project(boat,.664,.508,1+.41*entry+.16*lift,0,delta);
 if(lift>0)night(g,p,t);
 // The film of sea air meets the top edge of the setting sun.
 if(lift<.999){
  g.save();g.globalAlpha=1-smooth(1.31,1.79,p);
  let skyGap=smooth(0,.14,lift);
  if(skyGap<1){g.save();g.globalAlpha*=1-skyGap;g.drawImage(art[1],...bg);g.restore()}
  g.drawImage(skyline,...bg);
  g.restore();
 }
 if(rise<1){
  if(lift<.999){g.save();g.globalAlpha=1-smooth(1.31,1.7,p);g.drawImage(deck,...fg);g.restore()}
  const [x,y]=pt(fg,.677,.624),f=.7+.09*Math.sin(8*t)+.04*Math.sin(19*t);
  glow(g,x,y,H*(.096+.074*lift),'#ffa023',f);
  if(p>1.025)ignition(g,p,t,x,y);
  if(state.i===1){
   const auth=pt(boat,.68,.62);
   const lx=Math.min((compact?.88:.84)*W,Math.max(.17*W,x));
   css(lamp,'x',lx-(compact?.75*W:auth[0])+'px');
   css(lamp,'label',Math.min(0,W-lx-(compact?76:110))+'px');
   css(lamp,'y',Math.min(.8*H,Math.max(.18*H,y))-(compact?.617*H:auth[1])+'px');
   css(far,'y',Math.min(.24*H,delta)+'px');
  }
 }else if(p<2)ignition(g,p,t,W*.72,H);
}
function ignition(g,p,t,x,y){
 let u=smooth(1.04,1.87,p),q=starCoords[1]||[W*.6,H*.24],b=starCoords[4]||[W*.5,H*.55];
 if(u===0||p>1.97)return;
 let pos=k=>{
  let v=clamp(k/.74),d=clamp((k-.74)/.26);
  return [lerp(lerp(x,q[0],v)+Math.sin(v*τ)*W*.067,b[0],d),lerp(lerp(y,q[1],v)-Math.sin(v*pi)*H*.25,b[1],d)]
 };
 let [a,j]=pos(u);g.save();g.globalAlpha=1-smooth(1.84,1.97,p);
 for(let k=0;k<24;k++){
  const v=1-k/24,d=Math.max(0,u-k*.011);
  g.strokeStyle='rgba(255,219,143,'+v*v+')';g.lineWidth=.4+v*2.5;g.beginPath();g.moveTo(...pos(d));g.lineTo(...pos(Math.max(0,d-.011)));g.stroke()
 }
 sparkle(g,a,j,Math.min(W,H)*.036,1,'#ff990b');g.restore();
}
function sparkle(g,x,y,r,a,c){
 glow(g,x,y,2.5*r,c,a*.88);
 g.save();g.translate(x,y);g.scale(r,r);g.globalAlpha*=a;g.fillStyle='#fffbe1';
 g.beginPath();g.moveTo(-1,0);g.quadraticCurveTo(0,-.025,0,-1.2);g.quadraticCurveTo(.05,0,1.28,0);g.quadraticCurveTo(0,.04,0,1.2);g.quadraticCurveTo(-.02,0,-1,0);g.fill();g.restore()
}
function night(g,p,t){
 const down=smooth(2,2.91,p),u=1-smooth(1,2,p);
 let b=project(cover(),.885,.89,1+.17*u+.21*down,0,-H*.56*down);
 g.fillStyle='#02172d';g.fillRect(0,0,W,H);g.drawImage(art[2],...b);
 const [x,y]=pt(b,.887,.886);
 glow(g,x,y,H*.045,'#ffa83e',.7+.21*Math.sin(t*2));
 if(p>1.62&&p<2.68){
  // Small sharply focused stars; no free-floating particle field.
  for(let i=0;i<14;i++){
   let u=(i*23+11)%47/47,v=(i*311+22)%79/94;
   let source=pt(b,u,v),scale=1+.15*Math.sin(i)*down;
   sparkle(g,(source[0]-W*.5)*scale+W*.5,source[1]-down*H*(.08+i*.011),1.5+Math.sin(23*i)*1.1,.5+.46*Math.sin(.8*t+i*3),'#91c9ff')
  }
 }
}
function crossing(g,p,t){
 // A curved, sewn edge of the actual red sail occludes the cut to the deck.
 let u=smooth(.19,.7,p),sw=Math.min(W*.7,Math.max(W*.26,H*.43)),pad=H*.26+sw*.57;
 let x=lerp(W+pad,-pad,u);
 function arc(d){g.moveTo(x+d+H*.21,0);g.bezierCurveTo(x+d+H*.09,H*.28,x+d-H*.21,H*.73,x+d-H*.17,H)}
 function band(a,b){
  g.beginPath();arc(a);g.lineTo(x+b-H*.17,H);g.bezierCurveTo(x+b-H*.21,H*.73,x+b+H*.09,H*.28,x+b+H*.21,0);g.closePath();
 }
 if(u>0){g.save();g.beginPath();arc(0);g.lineTo(W,H);g.lineTo(W,0);g.closePath();g.clip();twilight(g,p,t);g.restore()}
 if(u<=0||u>=1)return;
 g.save();band(-sw*.48,sw*.52);g.clip();
 g.fillStyle='#831619';g.fillRect(0,0,W,H);
 // Passage beneath the cloth. Its seam and the rope move with the occluder.
 let left=x-sw*.6-.24*H,size=sw*1.2+H*.48;
 slice(g,art[0],445+u*14,129,110,94,left,-.05*H,size,H*1.12);
 let q=g.createLinearGradient(left,0,left+size,0);
 ['#280212d9','#3e000381','#ff520e25','#11031455','#3d0205de'].forEach((s,i)=>q.addColorStop(i/4,s));
 g.fillStyle=q;g.fillRect(0,0,W,H);
 g.save();
 g.strokeStyle='#ffa57c34';g.lineWidth=.9;
 for(let z=0;z<4;z++){
  g.beginPath();g.moveTo(x+sw*.8,H*(.09+z*.23));g.quadraticCurveTo(x,H*(.31+z*.23),x-sw,H*(.37+z*.22));g.stroke()
 }
 g.restore();
 for(let i=0;i<2;i++){
  let z=i?sw*.52:-sw*.48;g.beginPath();arc(z);g.strokeStyle='#40160c';g.lineWidth=14;g.stroke();
  g.strokeStyle='#e19544';g.lineWidth=8;g.stroke();
  g.setLineDash([1.6,4]);g.strokeStyle='#fff099';g.lineWidth=6;g.stroke();g.setLineDash([]);
  g.beginPath();arc(z+(i?-11:11));g.strokeStyle='#ffa3419e';g.lineWidth=1.2;g.stroke();
 }
 g.restore()
}
function seaPlate(){
 let g=sea,a=art[3];
 g.clearRect(0,0,W,H);
 // A phone cannot fit the six-island arc in landscape. The same six land
 // masses are placed on two meridians, in the order of the live links.
 if(!portrait){g.drawImage(a,0,0,W,H)}
 else{
  g.fillStyle='#042746';g.fillRect(0,0,W,H);
  slice(g,a,293,149,87,79,0,0,W,H);
  const crops=[[0,0,265,207],[253,0,292,153],[531,4,269,206],[0,203,273,202],[251,229,302,210],[516,205,284,211]];
  let wide=Math.min(W*.6,H*.32);
  crops.forEach(([x,y,w,h],j)=>{
   let area=areas[j];if(!area)return;
   let cx=W*parseFloat(area.style.left)/100,cy=H*parseFloat(area.style.top)/100-H*.041;
   let l=wide,m=wide*h/w;
   let c=document.createElement('canvas');c.width=500;c.height=Math.round(500*h/w);let z=c.getContext('2d');
   slice(z,a,x,y,w,h,0,0,c.width,c.height);
   z.globalCompositeOperation='destination-in';z.translate(c.width/2,c.height/2);z.scale(c.width*.5,c.height*.5);
   let q=z.createRadialGradient(0,0,0,0,0,1);q.addColorStop(.7,'black');q.addColorStop(1,'#0000');z.fillStyle=q;z.fillRect(-1,-1,2,2);
   g.drawImage(c,cx-l/2,cy-m/2,l,m)
  });
  let v=Math.min(H*.063,W*.11);
  let b=document.createElement('canvas');b.width=144;b.height=144;let z=b.getContext('2d');
  slice(z,a,387,175,39,39,0,0,144,144);
  let q=z.createRadialGradient(72,72,0,72,72,72);q.addColorStop(.67,'black');q.addColorStop(1,'#0000');
  z.globalCompositeOperation='destination-in';z.fillStyle=q;z.fillRect(0,0,144,144);
  const anchorX=49.7,anchorY=38.8;
  g.drawImage(b,W*anchorX/100-v*.5,H*anchorY/100-v*.5,v,v);
  // Mobile places the small vessel between two rows. Anchor the six
  // route origins to its actual wake, preserving each original destination.
  stage.querySelectorAll('#islands>svg path').forEach((path,j)=>{
   let island=areas[j];if(!island)return;
   let x=parseFloat(island.style.left),y=parseFloat(island.style.top);
   if(!Number.isFinite(x+y))return;
   let cx=(anchorX+x)/2+(x<anchorX?-1:1)*(j<4?3:-4);
   let cy=(anchorY+y)/2+(j<4?2:5);
   path.setAttribute('d','M'+anchorX+' '+anchorY+' Q'+cx+' '+cy+' '+x+' '+y)
  })
 }
 mapPrepared=true;
}
function atlas(p,t){
 if(!mapPrepared)seaPlate();
 const f=sea.canvas, u=smooth(2.08,2.96,p),d=1-u;
 f.style.transform='perspective('+H*1.28+'px) translateY('+H*.79*d+'px) translateZ('+H*.34*d+'px) rotateX('+d*58+'deg) scale('+(1+.68*d)+')';
 f.style.maskImage=d<.01?'none':'linear-gradient(0deg,#000 0%,#000 '+(100-d*24)+'%,transparent 100%)';
 if(p>=3)return;
 // A mariner’s sight ring settles over the actual red boat. Its rotation,
 // tilt and diameter are all functions of the reversible scroll coordinate.
 let a=smooth(2.11,2.43,p)*(1-smooth(2.66,2.94,p));
 if(a<=0)return;
 let g=fx,r=Math.min(W,H)*(.075+d*.66);
 g.save();g.translate(W*.507,H*(.44+.24*d));g.scale(1,1-.28*d);g.rotate(-.86*d);g.globalAlpha=a;g.strokeStyle='#eac18e';g.lineWidth=1.35;
 for(let l of [1,.98,.85,.26]){g.beginPath();g.arc(0,0,r*l,0,τ);g.stroke()}
 for(let i=0;i<96;i++){
  g.rotate(τ/96);let major=i%12===0;
  g.beginPath();g.moveTo(0,r*.98);g.lineTo(0,r*(major?.85:i%3?.951:.917));g.stroke();
  if(major){
   let v=i%24?.51:.82;
   g.beginPath();g.moveTo(0,r*v);g.lineTo(-r*.05,r*.095);g.lineTo(0,0);g.lineTo(r*.05,r*.095);g.closePath();
   g.fillStyle='#0d304f94';g.fill();g.stroke();
   g.beginPath();g.moveTo(0,r*v);g.lineTo(-r*.05,r*.095);g.lineTo(0,0);g.fillStyle='#ffe6a68c';g.fill()
  }
 }
 sparkle(g,0,0,Math.min(23,r*.13),1,'#ffc853');g.restore()
}
function labels(p,i){
 // Never remove or replace the live controls. Only the chapter already chosen
 // by the site's hit-test and keyboard router can receive input.
 const frame=frames[i];if(!frame)return;
 const off=p-i,alpha=1-.22*smooth(.24,.54,Math.abs(off));
 css(frame,'copy',i===0?1:alpha);if(!i)css(frame,'halo',smooth(.3,.485,p));css(frame,'line',Math.round(-.1*H*off)+'px');
 css(frame,'veil',i===0?1-smooth(.29,.54,p):1);
 if(i===2){
  const u=smooth(1.53,1.99,p)*(1-smooth(2.13,2.62,p));
  links.forEach((n,j)=>css(n,'dash',1-smooth((j%5)*.06,.74+(j%5)*.06,u)));
  css(frame,'links',.2+.8*u);
  stars.forEach((n,j)=>{
   const d=smooth(.02*(j%5),.72+.02*(j%5),u);
   css(n,'scale',.74+.26*d);css(n,'ink',.62+.38*d)
  });
 }
 if(i===3){
  let u=smooth(2.56,2.97,p);css(frame,'links',u);
  areas.forEach((a,j)=>{
   let k=smooth(j*.057,.7+j*.057,u);
   css(a,'line',H*(1-k)*.036+'px');css(a,'ink',.68+.32*k)
  })
 }
}
function disable(){stage.classList.remove('in-voyage');enabled=false;cancelAnimationFrame(running);running=0}
function render(now){
 if(!state||stopped||document.hidden||drawer?.open)return;
 let {p,i,w,h}=state;p=Math.max(0,Math.min(3,p));
 if(i===4)return;
 if(!(w>1&&h>1))return;
 const ready=j=>art[j].complete&&art[j].naturalWidth>0;
 const need=p<.7?[0]:[];if(p>.19&&p<1.88)need.push(1);if(p>1&&p<2.96)need.push(2);if(p>2.08)need.push(3);
 if(!need.every(ready)){disable();return}
 if(W!==w||H!==h||stars?.[0]!==stage.querySelector('.star')){
  W=w;H=h;R=Math.min(devicePixelRatio||1,1.5,Math.sqrt(2100000/W/H));
  for(let g of [back,sea,fx]){
   g.canvas.width=Math.round(W*R);g.canvas.height=Math.round(H*R);g.setTransform(R,0,0,R,0,0)
  }
  layout();
 }
 if(!hull&&need.includes(0))masks();
 if(!deck&&need.includes(1))deckMasks();
 if(!enabled){stage.classList.add('in-voyage');enabled=true}
 if((!deck&&art[1].naturalWidth)||(!mapPrepared&&art[3].naturalWidth))prepare()
 const g=back,t=now*.001;
 fx.clearRect(0,0,W,H);
 sea.canvas.hidden=p<=2.08;
 if(p<.7){day(g,p,t);crossing(g,p,t)}
 else if(p<1.88)twilight(g,p,t);
 else if(p<2.96)night(g,p,t);
 else {g.fillStyle='#052442';g.fillRect(0,0,W,H)}
 if(p>2.08)atlas(p,t);
 labels(p,i);
 previous=now;
}
function draw(now){
 try{render(now)}catch(e){stopped=true;disable();console.warn('航行保留静态原画',e)}
}
function tick(now){
 running=0;if(!state||document.hidden||drawer?.open||state.i===4||stopped)return;
 // No off-screen or hidden draw loop. Avoid redrawing the settled map.
 if(state.p>=3)return;
 if(now-previous>52)draw(now);
 if(enabled)running=requestAnimationFrame(tick);
}
function resume(){
 if(!state||stopped)return;
 draw(performance.now());
 if(enabled&&!running&&state.p<3)running=requestAnimationFrame(tick)
}
window.voyage=info=>{
 if(stopped)return;
 if(info.reduced||info.shots){state=null;disable();return}
 state=info;resume();
};
document.addEventListener('visibilitychange',resume);
drawer?.addEventListener('close',resume);
art.forEach(a=>a.addEventListener('load',()=>{
 if(a===art[0])hull=sky=null;
 if(a===art[1])deck=skyline=null;
 if(a===art[3])mapPrepared=false;
 resume()
}));
})();
