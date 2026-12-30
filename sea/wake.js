(()=>{
'use strict'
const $=x=>document.querySelector(x),$$=x=>Array.from(document.querySelectorAll(x)),ocean=$('#ocean'),frames=$$('.frame'),drawer=$('#drawer'),hold=$('#hold'),stage=$('#theatre');
const html=s=>String(s??'').replace(/[&<"'>]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
if(!window.TideData||!window.ArchiveData){safeHarbour();return}
const {nodes:oldN,items:meta,extra}=window.TideData;
const N=window.LocalHoldings?.labels||window.HarbourTree?.labels||oldN;
const formsOfWork={film:'影像片库',eq:'互动练习',feel:'词卡',short:'制作流程',filmideas:'影像构想',songlab:'歌曲创作',sop:'手册',ddc:'学习笔记',brain:'知识系统',review:'复盘工具',clock:'自动化工具',workflows:'创作流程',pm:'工作台',marketing:'智能体',sales:'智能体',manage:'管理系统',notes:'笔记',radar:'认知工具',transcript:'资料整理',drive:'学习练习',life:'频道策划',essay:'写作与影像'};
const source=window.ArchiveData.list.map(x=>({...x,...meta[x.id],kind:formsOfWork[x.id]||x.kind})).concat(extra);
const byId=Object.fromEntries(source.map(x=>[x.id,x])),names=['sail','deck','constellation','map','chosen'],zh=['碧海蓝天','书船甲板','能力星图','世界海图','代表作'];
const primary=['01','02','03','04','05','06'],skills=['编著研究','方法研究','文学创作','影音创作','学习设计','应用开发','产品设计','AI 实践','游戏设计','视觉设计'];
const month=m=>m?m.slice(0,4)+' 年 '+Number(m.slice(5))+' 月':'日期待考';
const directions=window.HarbourTree?.extraPaths||{};
for(const x of source)x.paths=Array.from(new Set([...x.paths,...(directions[x.id]||[])]));
const near=(x,n)=>x.paths.some(p=>p===n||p.startsWith(n+'.'));
const children=k=>Object.keys(N).filter(n=>n.split('.').slice(0,-1).join('.')===k).sort();
const seq=n=>n.split('.').map((_,i,t)=>t.slice(0,i+1).join('.'));
const crumb=n=>'<div class="crumb"><a href="#map">海图</a>'+seq(n).map(k=>`<i>›</i><a href="#tree/${k}">${html(N[k])}</a>`).join('')+'</div>';
const displayLinks={shelf:'book/index.html',campus:'shop/index.html',music:'listen/index.html'};
const skillFor=x=>x.skill||({'01':'方法研究','02':'学习设计','03':'文学创作','04':'产品设计','05':'AI 实践','06':'产品设计'})[x.paths[0].slice(0,2)];
const params=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches||params.has('reducedMotion'),shots=params.has('screenshot');
const oldTarget={index:'archive',archive:'cinema',film:'cinema',system:'personal-ai',demo:'apps',apps:'apps',games:'games',books:'books',music:'music',research:'archive/index.html?c=研究',talent:'project/talent'};
if(Object.hasOwn(oldTarget,location.hash.slice(1))){const path=oldTarget[location.hash.slice(1)];location.replace(path+(path.includes('?')?'':'/index.html'));return}
if('scrollRestoration'in history)history.scrollRestoration='manual';
let active=-1,ride=0,scrollJob=0,paintJob=0,unit=0,savedFocus,hash='',depth=0,term='',filter='',page=1,hits=[],state;
const fit=(n)=>Math.min(1,Math.max(0,n)),curve=x=>x*x*(3-2*x);
const step=n=>n<4?n*unit:ocean.offsetHeight;
const pathLink=(x,y,a,b)=>`<path vector-effect="non-scaling-stroke" pathLength="1" d="M${x} ${y} L${a} ${b}"/>`;
function maps(){
 const portrait=innerWidth/innerHeight<=1.2;
 const pos=portrait?[[22,9],[77,6],[48,24],[15,37],[80,39],[42,52],[79,63],[12,69],[35,87],[78,91]]:[[12,26],[38,12],[61,29],[88,13],[30,51],[55,60],[84,52],[8,75],[39,87],[77,85]];
 const arcs=[[0,1],[0,4],[1,2],[2,3],[2,4],[2,5],[3,6],[4,5],[4,7],[5,6],[5,8],[6,9],[7,8],[8,9]];
 $('#stars').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+arcs.map(([a,b])=>pathLink(...pos[a],...pos[b])).join('')+(reduced||shots?'':[[1,4],[4,5],[5,6]].map(([a,b],j)=>'<circle class="flare" r=".39"><animateMotion dur="3.7s" begin="-'+j+'s" repeatCount="indefinite" path="M'+pos[a].join(' ')+' L'+pos[b].join(' ')+'"/></circle>').join(''))+'</svg>'+pos.map(([x,y],i)=>`<a class="star" style="left:${x}%;top:${y}%" href="#skill/${i}"><i>✦</i><span class="starname">${skills[i]}</span></a>`).join('');
 const spots=portrait?[[26,29],[72,29],[26,52],[72,52],[26,75],[72,75]]:[[16,32],[50.5,27],[82,32],[16.5,72],[49.5,77],[81,73]];
 $('#islands').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+spots.map(([x,y])=>`<path vector-effect="non-scaling-stroke" d="M50.7 45 Q${(50+x)/2+(y<50?-5:4)} ${(45+y)/2+6} ${x} ${y}"/>`).join('')+'</svg>'+primary.map((n,i)=>`<a class="area" href="#tree/${n}" style="left:${spots[i][0]}%;top:${spots[i][1]}%"><em>${n}</em>${N[n]}</a>`).join('');
}
$('#steps').innerHTML=names.slice(0,4).map((z,j)=>`<a href="#${z}" aria-label="${zh[j]}"><i></i></a>`).join('');
const prev=$('#prev'),next=$('#next'),auto=$('#autoRide');
function switchTo(i){
 if(i===active)return;active=i;
 document.body.classList.toggle('day',!i);
 frames.forEach((f,j)=>f.inert=j!==i);
 $$('#steps a').forEach((b,k)=>b.classList.toggle('sel',i===k));
 $$('nav a').forEach(a=>a.classList.toggle('at',a.hash==='#'+names[i]));
 prev.href='#'+names[Math.max(i-1,0)];prev.textContent='↑ '+zh[Math.max(i-1,0)];
 next.href='#'+names[Math.min(4,i+1)];next.textContent=['向下启航　↓','仰望星空　↓','俯瞰群岛　↓','看代表作　↓',''][i];
 prev.hidden=i===0||ride!==0;auto.hidden=i>0&&!ride;
}
function paint(){
 paintJob=0;const p=scrollY/unit;
 const i=scrollY>=ocean.offsetHeight-65?4:Math.min(3,Math.max(0,Math.floor(p+.41)));
 switchTo(i);
 frames.forEach((f,k)=>{
  const d=p-k;
  let a=k===0?1:curve(fit((d+.8)/.76));if(k!==3&&d>.97)a=0;
  if(reduced)a=k===Math.min(i,3)?1:0;
  f.dataset.active=k===i?"yes":"no";f.style.opacity=a;f.style.visibility=a>0?'visible':'hidden';
  if(!a)return;
  f.style.setProperty('--d',reduced?0:Math.max(-1,Math.min(d,1)));
  f.style.setProperty('--zoom',reduced?1:1+Math.abs(d)*(k===0?.22:.095));
 });
 if(i===2){
  const v=reduced?1:fit((p-1.5)*2.2);$('#stars').style.setProperty('--unlit',1-v);
  $$('.star').forEach((t,j)=>t.classList.toggle('lit',v>(j+1)/11&&[1,4,5,6].includes(j)));
 }
 window.voyage?.({p,i,unit,reduced,shots,w,h});
}
function renderScroll(){if(!paintJob)paintJob=requestAnimationFrame(paint)}
function slide(to,animate=true){
 cancelAnimationFrame(scrollJob);
 if(!animate||reduced||shots){scrollTo(0,to);paint();return}
 let t=performance.now(),from=scrollY,d=to-from,ms=ride?2380:Math.min(1660,Math.max(580,650+Math.abs(d)*.73));
 function run(now){let v=fit((now-t)/ms);scrollTo(0,from+curve(v)*d);if(v<1)scrollJob=requestAnimationFrame(run);else {scrollJob=0;paint()}}
 scrollJob=requestAnimationFrame(run);
}
const air=$('#air'),ctx=air.getContext('2d');
let w,h,last=0;
function resize(){
 w=stage.clientWidth;h=stage.clientHeight;unit=ocean.offsetHeight/4;air.width=w;air.height=h;maps();
 const lamp=$('.lamp'),far=$('.far'),ow=Math.max(w,h*16/9),oh=ow*9/16,c=w/h<=1.2?.62:.5;
 lamp.style.left=(ow*.68-(ow-w)*c)+'px';lamp.style.top=(oh*.62-(oh-h)*.5)+'px';
 if(w/h>1.2){far.style.left=Math.min(w*.87,ow*.886-(ow-w)*.5)+'px';far.style.top=(oh*.43-(oh-h)*.5)+'px'}else{far.style.left=far.style.top=''}
 paint();
}
function glints(t){
 if(!reduced&&!shots&&ctx)requestAnimationFrame(glints);
 if(!ctx||t-last<42||drawer.open||document.hidden||active===4||stage.classList.contains("in-voyage"))return;
 last=t;ctx.clearRect(0,0,w,h);
 if(active===3)return;
 let a=t*.001;
 for(let j=1;j<= (active===0?88:active===1?31:76);j++){
  let u=((j*941)%103)/103, q=((j*67)%97)/97, r=(.5+.5*Math.sin(a*1.8+j*9)),x,y;
  if(!active){x=u*w+Math.sin(a+j*8)*9;y=(.76+q*.24)*h+Math.sin(a+j)*4;if(u>.36&&u<.72&&q<.5)continue;
  ctx.fillStyle='rgba(255,255,222,'+(r*.85)+')';ctx.fillRect(x,y,1.3+r*5,1.3);if(r>.94)ctx.fillRect(x+3,y-2,1,5)}
  else {let g=active===1;let lamp=$('.lamp');let life=(a*.23+q)%1;
  x=g?parseFloat(lamp.style.left)+(u-.5)*(12+life*95)+Math.sin(a*2+j)*8:w*u;
  y=g?parseFloat(lamp.style.top)-life*125:q*h*.94;ctx.beginPath();ctx.fillStyle=g?'rgba(255,192,91,'+(1-life)+')':'rgba(255,255,224,'+r*.76+')';ctx.arc(x,y,g?1.4:1.25*r,0,Math.PI*2);ctx.fill()}
 }
}
function stop(){cancelAnimationFrame(scrollJob);scrollJob=0;clearInterval(ride);ride=0;auto.textContent='▷ 自动航行';active=-1;paint()}
addEventListener('touchmove',()=>{if(ride||scrollJob)stop()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(ride||scrollJob))stop()});
auto.onclick=()=>{if(ride){stop();return}let v=0;auto.textContent='Ⅱ 暂停航行';ride=setInterval(()=>{if(++v>3){stop();return}slide(step(v))},4100);slide(0)};
for(let ev of ['wheel','touchstart','pointerdown','keydown'])addEventListener(ev,e=>{if((ev==='wheel'||(ev==='keydown'&&!['Enter',' '].includes(e.key))||!e.target.closest?.('#autoRide'))&&(ride||scrollJob)){stop();scrollJob=0}},{passive:true});
addEventListener('scroll',renderScroll,{passive:true});addEventListener('resize',resize);
function item(x){
 const pict=x.img?`<img class="${x.kind==='应用'?'app-shot':''}" src="${html(x.img)}" loading="lazy" alt="">`:`<div class="sigil">${html(x.kind?.slice(0,1)||'册')}</div>`;
 return `<a class="row" href="#piece/${x.id}">${pict}<div><small>${html(x.kind)}　·　${html(x.stage||x.s)}</small><strong>${html(x.n)}</strong><p>${html(x.note||x.l)}</p></div><em>↗</em></a>`;
}
const grid=(k,txt)=>`<a href="#${k}">${txt}</a>`;
function brief(x){
 const dest=displayLinks[x.id]||x.link, group=skillFor(x);
 const act=({campus:'进入三维书店',music:'听音乐',shelf:'翻开作品集',fold:'查看实机录像',ai:'查看系统演示',linggan:'进入灵感 App',film:'打开放映室',eq:'试做一道题'})[x.id]||({'试读':'打开试读','看视频':'观看影片','练习':'打开练习','试听':'听作品','互动':'进入体验'})[x.action?.[0]]||'查看项目';
 let related=source.filter(v=>v.id!==x.id&&v.paths.some(p=>x.paths.some(z=>z.split('.').slice(0,2).join('.')===p.split('.').slice(0,2).join('.')))).sort((a,b)=>Number(skillFor(b)===group)-Number(skillFor(a)===group)).slice(0,3);
 return `<article class="summary" data-id="${html(x.id)}"><h2>${html(x.n)}</h2><small>${html(x.kind)}　/　${html(x.stage||x.s)}${x.date?'　·　'+month(x.date):''}</small>${x.img?`<img src="${html(x.img)}" class="cover ${x.kind==='应用'?'app-shot':''}" alt="">`:''}${!x.link && window.noteView?window.noteView(x):''}<p>${html(x.a)}</p>${x.note?`<p class="note">${html(x.note)}</p>`:''}<div class="controls">${dest?`<a class="prime" href="${html(dest)}">${act}　→</a>`:''}${displayLinks[x.id]&&x.link?`<a class="tag" href="${html(x.link)}">原项目　↗</a>`:''}</div><h3>${html(x.l)}</h3><div class="subnav">${grid('skill/'+skills.indexOf(group),group+'　✦')}${x.isWork?grid('works','成果库'):''}${x.isIdea?grid('ideas','灵感库'):''}</div>${x.paths.map(crumb).join('')}<h3>沿这条路径继续</h3>${related.map(item).join('')}</article>`;
}
let portion=3;
function narrow(){
 let q=term.toLowerCase().trim().split(/[\s，。]+/).filter(Boolean);
 const forms=raw=>raw.toLowerCase().normalize('NFKC').replaceAll(/日本[語语]|日語/g,'日语').replaceAll(/磁卡/g,'词卡').replaceAll(/警探|警察|警视厅/g,'警').replaceAll(/听力/g,'听').replaceAll(/软件|应用程序/g,'应用');
 const split=raw=>forms(raw).replace(/^(我想|想要|我记得|找一找|查找|寻找|打开|找|练一练|练习|练|想看|关于)/,'').replace(/的?(故事|那个|有关|作品|项目)$/,'').split(/(日语|日本|汉字|动词|随身听|词卡|书店|个人|甲骨文|动画|游戏|小说|视频|歌曲|音乐|课堂|学习|应用|模型|练习|原型|ai|app|的|与|和)/).filter(w=>w&&!['的','与','和'].includes(w));
 let keys=q.flatMap(split);if(!keys.length)keys=q.map(forms);
 const match=raw=>{const text=forms(raw);return q.every(w=>text.includes(forms(w)))||keys.every(v=>text.includes(v))};
 if(hash==='find'&&!q.length&&!filter){
  $('#num').textContent='';$('#direct').innerHTML='';$('#direct').hidden=true;
  hold.querySelector('.branch-search')?.remove();
  $('#rows').innerHTML='<div class="aside snug">输入作品名称或线索，也可以从分类开始。</div><div class="pick">'+window.ProjectShelves.map(c=>grid('projects/'+c.id,html(c.name))).join('')+'</div>';return
 }
 const scope=new Set(hits.filter(x=>!filter||x.stage===filter).map(x=>x.id));
 const pieces=q.length?(ArchiveData.works||[]).filter(w=>scope.has(w.orig)&&match(w.n+' '+w.tags+' '+w.kind+' '+w.l)).sort((a,b)=>Number(forms(b.n).includes(forms(term.trim())))-Number(forms(a.n).includes(forms(term.trim())))):[];
 const parents=new Set(pieces.map(w=>w.orig));
 const direct=$('#direct');
 let found=hold.querySelector('.branch-search');if(found)found.remove();
 if((hash==='find'||hash==='all')&&q.length&&!filter&&page===1){
   const matches=Object.keys(N).filter(t=>match(N[t])).sort((a,b)=>Number(N[b]===term)-Number(N[a]===term));
   const link=t=>grid('tree/'+t,seq(t).map(z=>html(N[z])).join(' › '));
   if(matches.length)direct.insertAdjacentHTML('beforebegin','<div class="branch-search"><h3>结构分支　·　'+matches.length+'</h3>'+matches.slice(0,3).map(link).join('')+(matches.length>3?'<details><summary>展开其他分支</summary>'+matches.slice(3).map(link).join('')+'</details>':'')+'</div>');
 }
 direct.hidden=!pieces.length||page!==1;
 direct.innerHTML=direct.hidden?'':`<h3>直接看作品　·　${pieces.length}</h3>`+pieces.slice(0,portion).map(w=>{
 const ext=w.link.startsWith('https://www.bilibili.com/');
 return `<div class="take"><a href="${html(w.link)}" ${ext?'target="_blank" rel="noopener noreferrer"':''}><span>${html(w.n)}　↗</span><small>${html(w.kind)}　${html(w.l)}${ext&&!/B\s*站/i.test(w.l)?'　·　B 站':''}</small></a><a class="origin" href="#piece/${html(w.orig)}">所属项目</a></div>`}).join('')+(portion<pieces.length?'<button class="moreTitle" data-also>更多匹配作品 ↓</button>':'')+'<h3>相关项目</h3>';
 let a=hits.filter(x=>scope.has(x.id)&&(!q.length||parents.has(x.id)||match(x.tokens)));
 if(q.length){const score=x=>keys.reduce((v,k)=>v+(forms(x.n).includes(k)?4:0),forms(x.n).includes(forms(term.trim()))?12:0);a.sort((x,y)=>score(y)-score(x))}
 const count=Math.ceil(a.length/6);page=Math.min(Math.max(1,count),Math.max(1,page));
 $('#num').textContent=a.length+' 项';
 $('#rows').innerHTML=a.slice((page-1)*6,page*6).map(item).join('')+(!a.length&&!hold.querySelector('.branch-search')?'<p class="aside snug">没有匹配的记录。换一个词，或从全部项目查找。</p>':'')+(count>1?`<div class="pg"><button data-dir="-1" ${page===1?'disabled':''}>← 上一页</button><span>${page} / ${count}</span><button data-dir="1" ${page===count?'disabled':''}>下一页 →</button></div>`:'');
}
source.forEach(x=>{x.tokens=[x.id,x.n,window.ProjectShelves?.find(c=>c.groups.some(g=>g.ids.includes(x.id)))?.name,x.a,x.l,x.note,x.tags,skillFor(x),x.kind,x.stage,ArchiveData.topics[x.g]||'',...x.paths.flatMap(seq).map(v=>N[v])].join(' ').toLowerCase()});
const browse=window.makeProjectBrowser({byId,h:html,hold,drawer,displayLinks});
const treeUI=window.makeHarbourMap?.({browse,source,byId,N,seq,children,near,html,skills,skillFor,displayLinks,reduced:reduced||shots,hold,drawer,grid,crumb});
function catalog(m,k){
 let title='全部项目',before='',label='按名称、领域或作品查找';hits=source;
 if(m==='tree'&&N[k]){
  title=N[k];hits=source.filter(x=>near(x,k));
  before=crumb(k)+'<div class="subnav">'+children(k).map(n=>grid('tree/'+n,html(N[n])+'<b>'+hits.filter(x=>near(x,n)).length+' ›</b>')).join('')+'</div>';
  label='这条分支上的项目';
 }else if(m==='skill'&&skills[k]){
  title=skills[k];hits=source.filter(x=>skillFor(x)===title);before='<div class="subnav">'+grid('constellation','✦　返回星图')+grid('map','世界海图')+'</div>';label='能力关联作品'
 }else if(m==='timeline'){
  title='航海日志';label='按材料记录月份查找';
  let times=[...new Set(source.map(x=>x.date).filter(Boolean))].sort().reverse();
  let key=times.includes(k)?k:times[0];hits=source.filter(x=>x.date===key);
  before='<p class="aside">只列有月份记录的作品，未标日期的项目可在项目分类中找到。</p><div class="subnav">'+times.map(v=>`<a href="#timeline/${v}" class="${v===key?'cur':''}">${month(v)}</a>`).join('')+'</div>'
 }else{
  if(m==='works'){title='成果库';hits=source.filter(x=>x.isWork)}
  if(m==='ideas'){title='灵感库';hits=source.filter(x=>x.isIdea)}
  if(m==='find'){title='搜索项目';label='按作品名或线索查找'}
  before='<div class="subnav">'+[['projects','按项目分类'],['works','成果'],['ideas','灵感'],['timeline','时间轴'],['projects/apps','App 专区']].map(([n,t])=>`<a class="${m===n?'cur':''}" href="#${n}">${t}</a>`).join('')+'</div>';
 }
 return `<h2>${html(title)}</h2>${before}<div id="start-list" class="snug"><div class="nav-index"><strong>${label}</strong><span id="num"></span></div><div class="find"><input type="search" value="${html(term)}" aria-label="检索当前范围" placeholder="${m==='find'?'试试“动词”或“日本警察”':'输入关键词'}" id="query"><select id="filter" aria-label="按进度筛选"><option value="">全部进度</option>${[...new Set(hits.map(x=>x.stage))].filter(Boolean).map(t=>`<option ${t===filter?'selected':''}>${html(t)}</option>`).join('')}</select></div></div><section id="direct" hidden></section><div id="rows"></div>`;
}


function showPage(t,s={}){
 window.stageWorks?.clear();
 hash=t;
 const [m,k]=t.split('/');const i=names.indexOf(m);
 if(i>=0||!m){
  if(drawer.open)drawer.close();treeUI?.clear();browse.mount('');depth=0;
  slide(s.y??step(Math.max(i,0)),!s.restore);if(s.focus)requestAnimationFrame(()=>{
   const target=document.getElementById(s.focus)||Array.from(document.links).find(x=>x.getAttribute('href')===s.focus&&!x.closest('dialog,[inert]')&&x.getClientRects().length);
   target?.focus({preventScroll:true})
  });return;
 }
 depth=s.depth||0;term=s.term||'';filter=s.filter||'';page=s.page||1;portion=s.portion||3;
 let v='';
 if(browse.isType(t))v=browse.front(t);
 else if(m==='menu')v='<h2>大海火焰</h2><div class="pick">'+[['projects','项目分类'],['projects/apps','App 专区'],['atlas','结构总图'],['map','世界海图'],['constellation','能力星图'],['chosen','代表作'],['works','成果库'],['ideas','灵感库'],['timeline','航海日志'],['find','搜索项目']].map(([z,title],j)=>grid(z,'<i>0'+(j+1)+'</i>'+title)).join('')+'<a href="about/index.html">关于我　↗</a></div><h3>沿领域探索</h3><div class="pick">'+primary.map(n=>grid('tree/'+n,'<i>'+n+'</i>'+N[n])).join('')+'</div><h3>进入作品</h3><div class="subnav"><a href="book/index.html">翻阅书稿</a><a href="shop/index.html">三维书店</a><a href="listen/index.html">音乐</a><a href="cinema/index.html">影像</a><a href="games/index.html">游戏</a><a href="personal-ai/index.html">个人系统</a></div>';
 else if(m==='piece'&&Object.hasOwn(byId,k))v=brief(byId[k]);
 else if(treeUI&&treeUI.accepts(m,k))v=treeUI.standalone(m,k);
 else if(m==='tree'&&Object.hasOwn(N,k)&&!source.some(x=>near(x,k)))v='<h2>'+html(N[k])+'</h2>';
 else v=catalog(m,k);
 hold.innerHTML=`<div class="topline"><button data-prev>←　${depth?'返回上一步':browse.isType(t)?browse.norm(t).includes('/')?'上一级':'首页':'返回海图'}</button><a href="#projects">项目分类</a><button class="close" aria-label="关闭" data-exit>×</button></div>${v}`;
 treeUI?.mount(m,k,s);browse.mount(t);
 if(m==='piece'&&Object.hasOwn(byId,k))window.stageWorks?.mount({drawer,hold,x:byId[k],browse,displayLinks,s});
 if(framed&&!depth)$('[data-prev]').textContent='←　返回作品';
 if($('#rows'))narrow();
 if(!reduced&&!shots&&!s.restore&&hold.animate){
   const trace=hold.querySelector('.summary .crumb,.crumb');
   if(trace)Array.from(trace.querySelectorAll('a')).forEach((a,i)=>a.animate([{opacity:.6,transform:'translateX(-6px)',color:'#ffdf93'},{opacity:1,transform:'none'}],{delay:i*68,duration:255,easing:'ease-out'}));
 }
 if(!drawer.open)drawer.showModal();treeUI?.ready();
 drawer.scrollTop=s.top||0;
 if(s.focus){const a=hold.querySelectorAll('a');for(let x of a)if(x.getAttribute('href')===s.focus){x.focus({preventScroll:true});break}}
 else if(m==='find')$('#query').focus({preventScroll:true});else $('[data-prev]').focus({preventScroll:true});
 document.dispatchEvent(new CustomEvent('harbour',{detail:{id:m==='piece'?k:''}}))
}
function snap(focus){return {...treeUI?.snap(),depth,term,filter,page,portion,y:scrollY,top:drawer.scrollTop,focus,restore:true}}
const framed=window.parent!==window&&params.has('embedded'), frameHistory=[];
function illuminate(t,from){
 if(reduced||shots||!drawer.open||!from||!drawer.animate)return;
 const heading=hold.querySelector('.tideChain span,.joint,.strand i,.degree,.sunmark,.star,.globheader h2');
 if(!heading)return;
 const b=heading.getBoundingClientRect(),a=drawer.getBoundingClientRect();
 let x=from.left+from.width/2-a.left,y=from.top+from.height/2-a.top;
 let x2=b.left+b.width*.5-a.left,y2=b.top+b.height*.5-a.top;
 if(x2<0||x2>a.width||y2<0||y2>a.height)return;
 const orb=document.createElement('i');orb.className='courseLight';orb.ariaHidden='true';drawer.appendChild(orb);
 const journey=orb.animate([{transform:'translate('+x+'px,'+y+'px) scale(.2)',opacity:0},{opacity:1,offset:.20},{transform:'translate('+((x+x2)/2+14)+'px,'+((y+y2)/2-28)+'px) scale(1)',opacity:.86,offset:.56},{transform:'translate('+x2+'px,'+y2+'px) scale(.45)',opacity:0}],{duration:622,easing:'cubic-bezier(.2,.45,.33,1)'});
 journey.onfinish=journey.oncancel=()=>orb.remove();
}
function open(t,focus,from){
 if(framed&&names.includes(t)){parent.postMessage({type:'wake:work',link:new URL('index.html#'+t,location.href).href},'*');return}
 if(t===hash&&drawer.open)return;
 stop();history.replaceState(snap(focus),'',location.href);
 const s={...treeUI?.carry(t),depth:drawer.open?depth+1:1};
 if(t.startsWith('piece/')&&browse.isType(hash)){s.atlas.medium=browse.norm(hash).split('/')[0];s.atlas.via=undefined}
 if(t.startsWith('piece/')&&hash.startsWith('piece/')){
    const sibling=Array.from(hold.querySelectorAll('.jrSeed[data-from]')).find(el=>el.hash==='#'+t);
    if(sibling){s.atlas.medium=sibling.dataset.from;s.atlas.via=undefined}
 }
 if(framed){frameHistory.push({t:hash,s:history.state});history.replaceState(s,'','#'+t)}
 else history.pushState(s,'','#'+t);showPage(t,s);illuminate(t,from)
}
function back(close=false){
 if(framed){
   if(close||!frameHistory.length){parent.postMessage({type:'wake:exit'},'*');return}
   let p=frameHistory.pop();history.replaceState(p.s,'','#'+p.t);showPage(p.t,p.s);return
 }
 if(depth>0)history.go(close?-depth:-1);
 else{const normal=browse.norm(hash);const to=!close&&browse.isType(hash)&&normal.includes('/')?normal.slice(0,normal.lastIndexOf('/')):browse.isType(hash)?'sail':'map';history.replaceState({},'','#'+to);showPage(to)}
}
drawer.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing&&!e.repeat){e.preventDefault();e.stopPropagation();back(true)}},true);
drawer.addEventListener('cancel',e=>{e.preventDefault();back(true)});
document.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented||e.button)return;
 let el=e.target.closest('a,button');
 if(!el){if(e.target===drawer)back(true);return}
 const d=el.dataset;
 if('prev'in d){back();return}if('exit'in d){back(true);return}
 if('also' in d){const before=portion;portion+=6;narrow();$('#direct').querySelectorAll('.take a:first-child')[before]?.focus({preventScroll:true});return}
 if(d.dir){page+=+d.dir;narrow();drawer.scrollTop+= $('#start-list').getBoundingClientRect().top-20;return}
 let href=el.getAttribute('href');
 if(href?.startsWith('#')){e.preventDefault();open(href.slice(1),drawer.open?href:el.id||href,el.getBoundingClientRect())}
 else if(href&&el.target!=='_blank'){
 if(window.parent!==window&&params.has('embedded')){e.preventDefault();parent.postMessage({type:'wake:work',link:el.href},'*');return}
 history.replaceState(snap(href),'',location.href);try{sessionStorage.setItem('tideReturn',JSON.stringify({url:location.href,to:el.pathname,scope:location.pathname,via:history.state?.atlas?.via,medium:history.state?.atlas?.medium,key:window.navigation?.currentEntry?.key,length:history.length,back:true}))}catch{}}
});
hold.addEventListener('input',e=>{if(e.target.id==='query')term=e.target.value;else if(e.target.id==='filter')filter=e.target.value;else return;page=1;portion=3;narrow()});
function restore(){
 const st=history.state||(framed?{atlas:{via:params.get('via'),medium:params.get('medium')}}:{});
 if(st.y!=null)scrollTo(0,st.y);
 showPage(location.hash.slice(1)||'sail',{...st,restore:true})
}
addEventListener('popstate',restore);
addEventListener('hashchange',()=>{if(location.hash&&location.hash.slice(1)!==hash)restore()});
addEventListener('pageshow',e=>{if(e.persisted)restore()});
addEventListener('keydown',e=>{if(e.key==='/'&&!drawer.open&&!e.metaKey&&!e.ctrlKey){e.preventDefault();open('find')}});
if(shots||reduced)document.documentElement.classList.add('still');
resize();restore();if(!reduced&&!shots)requestAnimationFrame(glints);

function lettering(){
 const out=[],tree=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 for(let n=tree.nextNode();n;n=tree.nextNode()){
  const txt=n.nodeValue.trim(),owner=n.parentElement;if(!txt||owner.closest('script,style,svg,dialog:not([open])'))continue;
  const cs=getComputedStyle(owner);if(cs.visibility!=='visible')continue;
  let op=1;for(let ep=owner;ep;ep=ep.parentElement)op*=Number(getComputedStyle(ep).opacity);
  if(op<.25)continue;
  const range=document.createRange();range.selectNodeContents(n);
  const single=owner.children.length===0&&owner.getClientRects().length===1;
  const rects=single?owner.getClientRects():range.getClientRects();
  for(const q of rects){
   let x0=Math.max(0,Math.floor(q.x)),x1=Math.min(innerWidth,Math.ceil(q.right)),y0=Math.max(0,Math.floor(q.y)),y1=Math.min(innerHeight,Math.ceil(q.bottom));
   if(x1-x0<3||y1-y0<3)continue;
   out.push({label:owner.tagName+' '+txt.slice(0,27),color:cs.color,opacity:op,fontSize:parseFloat(cs.fontSize),fontWeight:parseInt(cs.fontWeight)||400,x0,y0,x1,y1})
  }
 }
 window.__QA_TEXT_BOXES__=out
}


const ready=async()=>{
 if(shots){for(let im of document.images)im.loading='eager'}
 if(params.has('p')){slide(fit(+params.get('p'))*(ocean.offsetHeight-unit),false)}
 await document.fonts.ready;
 await Promise.all(frames.filter(x=>!x.inert).map(x=>x.querySelector('img').decode().catch(()=>{})));
 if(shots)await Promise.all([...document.images].map(im=>im.decode().catch(()=>{})));
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(shots)lettering();document.body.id='screenshot-ready'}))
};
ready();
})();
