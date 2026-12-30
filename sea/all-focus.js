/* The same work across the type tree and detail page. Local view state only. */
(()=>{
'use strict';
const create=(tag,cls,label)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(label!=null)n.textContent=label;return n};
const art={apps:'sea/shelf.webp',music:'covers/music.jpg',video:'media/film.jpg',novels:'sea/library.webp',books:'covers/oracle.jpg',games:'media/fold.webp',websites:'sea/bow-s.webp',systems:'media/system.webp',design:'covers/fashion.jpg',ventures:'sea/shop.webp',learning:'covers/eq.jpg',research:'sea/deck-s.webp'};
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('still');
const focusAt=new Map();
let active=null;
const pad=n=>String(n).padStart(2,'0');

const plays={apps:'应用操作',music:'曲目与试听',video:'镜头与片段',games:'原型与玩法',books:'书页与手稿',novels:'故事与草稿',websites:'页面与入口',systems:'系统运转',design:'设计取舍',ventures:'经营设想',learning:'学习练习',research:'推演依据'};
function startMotion(el,from,to,ms=500){
 if(!el?.animate||reduce())return;
 return el.animate([from,to],{duration:ms,easing:'cubic-bezier(.19,.87,.28,1)'})
}
function branch(box,t,{byId,book,path,label}){
 const root=box.querySelector('.rose'),items=[...box.querySelectorAll('.twign')],mode=box.dataset.mode,cat=box.dataset.id;
 if(!root||!items.length)return;
 const big=cat==='root',key=t==='all'?'projects':t==='cabin'?'projects/apps':t;
 const hold=root.querySelector('.roseText'),canvas=create('div','jrGlass');canvas.ariaHidden='true';
 root.insertBefore(canvas,hold);
 const compass=create('div','jrCompass');compass.ariaHidden='true';canvas.before(compass);
 const legend=create('span','jrDrop');hold.append(legend);
 const rows=items.map((item,i)=>{
   const href=item.getAttribute('href').slice(1),k=item.dataset.project;
   const catId=big?href.split('/')[1]:cat,cluster=book.find(c=>c.id===catId);
   let raw=k||cluster?.groups.find(g=>g.id===href.split('/').at(-1))?.ids.find(v=>byId[v]?.img);
   const src=(!big&&raw&&byId[raw]?.img)||art[catId]||'sea/map-s.webp';
   return {href,k,src,catId,i,title:item.querySelector('b:not(.typeGem b)')?.textContent||item.querySelector('.twigname')?.textContent,el:item}
 });
 let record=focusAt.get(key);
 if(!record)try{record=sessionStorage.getItem('harbour.focus.'+location.pathname+'|'+key)}catch{}
 const recall=rows.find(row=>row.href===record);
 const keep=row=>{
   focusAt.set(key,row.href);
   try{sessionStorage.setItem('harbour.focus.'+location.pathname+'|'+key,row.href)}catch{}
 };
 let chosen;
 function point(row,solid){
   if(!box.isConnected||row===chosen)return;
   const old=chosen;chosen=row;
   for(const z of rows)z.el.classList.toggle('jrOn',z===row);
   box.dataset.picked=String(row.i);
   box.querySelectorAll('.loom path').forEach((p,i)=>p.classList.toggle('jrTrack',i===row.i));
   const pic=new Image();pic.alt='';pic.decoding='async';
   const picture=()=>{
     if(chosen!==row||!box.isConnected)return;
     canvas.replaceChildren(pic);
     startMotion(pic,{opacity:.3,transform:'scale(1.12)'},{opacity:1,transform:'none'},640);
   };
   pic.onload=picture;
   pic.onerror=()=>{if(chosen===row)canvas.replaceChildren()};
   pic.src=row.src;
   const target=(row.i+.5)/items.length*360;
   compass.style.transform='rotate('+target+'deg)';
   legend.textContent=row.title;
   root.classList.add('jrSelected');
   if(!solid&&old!==row)startMotion(legend,{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'},260)
 }
 for(const row of rows){
    const item=row.el;
    item.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')point(row)});
    item.addEventListener('focus',()=>point(row));
    item.addEventListener('click',()=>keep(row));
    item.addEventListener('keydown',e=>{
       if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(e.key))return;
       const next=e.key==='Home'?0:e.key==='End'?rows.length-1:(rows.length+row.i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1))%rows.length;
       rows[next].el.focus();e.preventDefault();
    });
 }
 if(recall){recall.el.classList.add('jrReturn');point(recall,true)}
 else if(!big)point(rows[0],true);
 // A beam follows the selected branch after the tree has been laid out.
 const sync=()=>{if(!box.isConnected||!chosen)return;box.querySelectorAll('.loom path').forEach((p,i)=>p.classList.toggle('jrTrack',chosen.i===i))};
 const loom=box.querySelector('.loom');if(loom)new MutationObserver(sync).observe(loom,{childList:true});
 const grow=()=>{if(root.isConnected)startMotion(hold,{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'none'},480)};
 requestAnimationFrame(grow);
}
function detail({id,top,summary,x,cat,drawer,stage,chain,aim,hold,storage}){
 active?.();active=null;
 const bar=hold.querySelector('.graphbar'),folio=top.querySelector('.folio'),trail=top.querySelector('.tideChain'),leaf=top.querySelector('.tideHead h1');
 if(!bar||!folio||!trail)return;
 const prefix=chain[0][0],parent=chain.at(-1)[0],group=chain[2][1];
 const steps=create('div','jrWalk');steps.setAttribute('aria-label','本页位置');steps.setAttribute('role','group');
 const toTree=()=>aim(summary.querySelector('.typepath')||summary.querySelector('.realm'));
 const buttons=[];
 for(const [str,fn] of [['互动',()=>aim(top)],['细看',()=>aim(folio)],['归属',toTree]]){
    const b=create('button','',str);
    b.type='button';b.append(create('i'));b.addEventListener('click',fn);steps.append(b);buttons.push(b)
 }
 bar.querySelector('.tideUp')?.before(steps);
 const track=create('div','jrCourse');track.ariaHidden='true';
 const dot=create('i');track.append(dot);bar.append(track);
 const product=create('div','jrIndex');
 const caption=create('small','',plays[cat]||'作品');
 const back=create('a','jrBack','回到「'+group+'」');back.href='#'+parent;
 const mark=create('div','jrBackLabel');mark.append(caption,back);
 const branches=window.ProjectShelves.find(c=>c.id===cat)?.groups;
 const siblings=branches?.find(g=>g.id===parent.split('/').at(-1))?.ids||[];
 const sequence=siblings.filter(k=>prefix==='projects'||(window.TideData?.items?.[k]||window.TideData?.extra?.find(o=>o.id===k))?.[prefix==='works'?'isWork':'isIdea']);
 const idx=sequence.indexOf(id),n=sequence.length;
 const rail=create('div','jrNeigh');rail.setAttribute('role','group');rail.setAttribute('aria-label','同组作品');
 const links=window.ArchiveData?.list||[];
 if(n>1&&idx>=0){
   sequence.forEach((key,i)=>{
    const elem=links.find(o=>o.id===key)||window.TideData?.extra?.find(o=>o.id===key);
    const el=create(key===id?'span':'a','jrSeed');
    el.append(create('i','',pad(i+1)),create('span','',elem?.n||window.TideData?.items?.[key]?.n||'同组作品'));
    if(key===id){el.setAttribute('aria-current','page')}else {el.href='#piece/'+key;el.dataset.from=prefix}
    rail.append(el);
   })
 }
 product.append(mark,rail);folio.after(product);
 const firstBtn=top.querySelector('.peekNext');if(firstBtn)firstBtn.title='向下查看刚才的选择与原有材料';
 let frame=0,live=-1;
 function tick(){
   frame=0;if(!top.isConnected||!drawer.open)return;
   const limit=Math.max(1,drawer.scrollHeight-drawer.clientHeight);
   const b=folio.getBoundingClientRect(),y=drawer.clientHeight;
   const depth=Math.min(1,Math.max(0,drawer.scrollTop/limit));
   const tree=(summary.querySelector('.typepath')||summary.querySelector('.realm'))?.getBoundingClientRect();
   const act=(tree?.top<y*.57||depth>.994)?2:b.top<y*.58?1:0;
   if(live!==act){live=act;buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===act)))}
   dot.style.transform='scaleX('+depth+')';
   const z=reduce()?1:Math.max(0,Math.min(1,(y-product.getBoundingClientRect().top)/(y*.45)));
   product.style.setProperty('--grow',z.toFixed(3))
 }
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(tick)};
 drawer.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
 schedule();
 const release=()=>{drawer.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame);document.removeEventListener('harbour',follow);if(active===release)active=null};
 active=release;
 const follow=()=>{
   if(!top.isConnected){release();document.removeEventListener('harbour',follow)}
 };
 document.addEventListener('harbour',follow);
 if(!reduce())startMotion(leaf,{opacity:.35,transform:'translateX(-14px)'},{opacity:1,transform:'none'});
}
window.TideJourney={branch,detail};
})();


;
/* A second view on the same choice: diagrams and captions are generated from
   the active experiment, never from a user's private catalogue or journal. */
(()=>{
'use strict';
const ink='#132638', gold='#ffdb91', water='#88e2dd', snow='#edf4f3', dim='#a2b8c2', ember='#fda68b';
const esc=x=>String(x??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const seq=(n,fn)=>Array.from({length:n},(_,m)=>fn(m)).join('');
const txt=(x,y,t,size=18,c=snow,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="${size}">${esc(t)}</text>`;
const line=(d,c=water,w=2,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash||'none'}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const shape=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const dot=(x,y,r,c=gold,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const box=(x,y,w,h,c=ink,r=3,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
const group=(x,y,body,angle=0,opacity=1)=>`<g transform="translate(${x} ${y}) rotate(${angle})" opacity="${opacity}">${body}</g>`;
const pad=v=>String(v).padStart(2,'0');
const arrow=(x,y,len,c=water)=>line(`M${x} ${y}h${len}l-7 -6m7 6l-7 6`,c);
const pair=(a,b,t,n=0)=>line('M36 65H364',dim,1,'2 6')+dot(200,65,17,ink,dim)+txt(200,71,t,16,gold)+txt(85,56,a,20,n!==1?gold:dim)+txt(315,56,b,20,n!==0?water:dim);
const memo=(x,y,t,selected=true,w=112)=>box(x-w/2,y-20,w,40,selected?gold:'#1c394b',3,selected?gold:'#668091')+txt(x,y+6,t,18,selected?ink:snow);
const people=(x,y,c=gold)=>dot(x,y-11,10,c)+shape(`M${x-22} ${y+21}q2-39 44 0z`,c);
const strip=(labels,n,dash=true)=>line('M33 57H367',dim,1.5,dash?'3 6':'')+seq(labels.length,z=>{const x=200+(z-(labels.length-1)/2)*(380/labels.length);return dot(x,57,n===z?13:6,n===z?gold:ink,water)+txt(x,n===z?30:95,labels[z],n===z?21:17,n===z?gold:dim)});
const gfx=(body,h)=>`<svg class="a14-drawing" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${h}">${body}</svg>`;
const norm=t=>String(t).replace(/\s/g,'');
const plates=new WeakMap();
window.Tide14A=function({id,state={},stage,visual,copy,section,mode,go,first}){
 const s=state,{i=0,j=0,k=0}=s;
 let node=plates.get(section);
 let title='',diagram='',buttons=[],h=110,photo=-1,skin='ink';
 const key=(label,selector=label)=>buttons.push([label,selector]);
 const rotate=(list,pos=i)=>key(list[(pos+1)%list.length]);
 const set=(read,art,theme='ink',height=110)=>{title=read;diagram=art;skin=theme;h=height};
 const get=css=>stage.querySelector(css);
 const tag=css=>get(css)?.textContent.trim()||'';
 const col=n=>n===i?gold:dim;
 switch(id){
 case 'kanji':{
  const words=['学生','生まれる','生ビール'],read=['せい','う','なま'];
  set(words[i]+'　·　生读作「'+read[i]+'」',box(0,0,400,124,'#f4ebd7')+
  line('M0 30H400M0 90H400M128 0V124M264 0V124','#dfceb2',1)+seq(3,z=>group(65+134*z,62,
    (z===i?box(-57,-50,114,100,'#fbf6e9',2,'#b75a35'):'')+txt(0,-9,read[z],19,z===i?'#a43f23':'#697068')+
    txt(0,24,words[z],24,z===i?'#122837':'#575d5a'))),'paper',124);
  rotate(words);break
 }
 case 'cards':{
  const list=['海','星','船'],marks=s.g||{};
  set(list[i]+(s.flip?' · '+['うみ','ほし','ふね'][i]:' · 看图回忆')+'　/　再练 '+list.filter((_,n)=>marks[n]==='再练').length,
   seq(3,n=>group(67+n*132,64,box(-48,-45,96,92,i===n?'#f0e6cc':'#26485c',6,marks[n]==='再练'?ember:'none')+
    txt(0,-2,list[n],32,n===i?ink:snow)+txt(0,28,marks[n]||'未评',17,n===i?ink:water),n===i?0:6*(n-1))), 'card',128);
  key(s.flip?'看正面':'翻卡');key('再练');key('记得');break
 }
 case 'verbs':{
  const forms=[['読みます','読む'],['食べます','食べる'],['出ます','出る']][i];
  const sides=forms.map((t,n)=>!!n===!!s.reverse||s.see?t:'？');
  set((s.reverse?'由辞书形回忆':'由礼貌形回忆')+(s.see?'　·　已揭开':'　·　先试着说'),txt(91,26,'礼貌形',17,dim)+txt(309,26,'辞书形',17,dim)+
   memo(91,69,sides[0],sides[0]!=='？',154)+memo(309,69,sides[1],sides[1]!=='？',154)+group(200,69,arrow(-20,0,40),s.reverse?180:0));
  key(s.see?'遮住答案':'揭开答案');key('反向复问');break
 }
 case 'train':case 'n5':{
  const exam=id==='n5',a=s.choice,opts=exam?(i?['へ','で','と']:['に','を','で']):(i?['いでした','かった','くて']:['って','いて','して']),
   answer=exam?i:1,v=opts[a]||'？',result=a==null?'待选':a===answer?'吻合':'再想想';
  const prompt=exam?(i?'駅':'七時'):(i?'寒':'書');
  if(exam){
   set('卷 '+(i?'B':'A')+' 自编例题　·　'+result,box(0,0,400,111,'#f4ead0')+line('M22 87H378','#be9674',1)+
    txt(94,65,prompt,27,ink,'end')+box(110,31,71,47,a==null?'#efe0c4':a===answer?water:ember,4,'#986a54')+
    txt(145,63,v,26,ink)+txt(192,65,i?'新聞を買います。':'起きます。',23,ink,'start')+txt(384,24,'例题',15,'#8b5537','end'),'paper',111);
  }else{
   set((i?'寒い · 过去式':'書く · て形')+'　/　'+result,
    txt(200,24,i?'保留「寒」，换下「い」':'保留「書」，换下「く」',18,snow)+box(54,42,101,52,water)+
    txt(104,78,prompt,29,ink)+shape('M157 42H345V94H157V79q26-11 0-22Z',a==null?'#d2d6ce':a===answer?gold:ember)+txt(249,77,v,25,ink),'chalk');
  }
  if(a==null||a!==answer)opts.forEach(t=>key(t));else key(exam?(i?'卷 A · 67 题':'卷 B · 91 题'):(i?'动词':'形容词'));break
 }
 case 'listen':{
  const labels=i?['本棚','手紙','窓']:['海','帆','港'],a=s.a||0,b=s.b??2,skip=s.sk||{},num=n=>pad(1+n+3*i);
  const on=n=>!skip[num(n)]&&n>=a&&n<=b;
  set('复听顺序　'+(labels.filter((_,n)=>on(n)).join(' → ')||'已跳过全部')+'　·　停在 '+num(j),
   line('M66 73H334','#456278',3)+line(`M${66+a*134} 73H${66+b*134}`,water,4)+seq(3,n=>group(66+134*n,73,
     dot(0,0,j===n?12:7,on(n)?(j===n?gold:water):ink,dim)+txt(0,-23,labels[n],22,on(n)?snow:dim)+txt(0,33,skip[num(n)]?'跳过':num(n),16,n===j?gold:dim)+
     (j===n?shape('M-6-60H6L0-51Z',gold):'')+(skip[num(n)]?line('M-27-43L27-22',ember):''))), 'radio',118);
  key('下一词 ↻');key(skip[num(j)]?'取消跳过':'标记跳过');photo=j;break
 }
 case 'listen-pair':{
  const a=i?['朝（あさ）','船（ふね）','風（かぜ）']:['朝、港に着きました。','白い船が見えます。','風が強くなりました。'];
  const b=i?['早晨','船','风']:['早上到了港口。','可以看见一艘白船。','风变大了。'];
  set((i?'词汇':'课文')+' '+pad(k+1)+'　·　'+['仅日文','仅中文','逐句对照'][j],
    line('M26 31V272',water,1.2)+seq(3,z=>group(26,60+z*90,dot(0,0,z===k?17:13,z===k?gold:ink,dim)+txt(0,6,pad(z+1),16,z===k?ink:snow)+
    box(33,-35,324,73,z===k?'#153d47':'#0e2534',5,z===k?water:'none')+txt(55,j===2?-4:6,j===1?b[z]:a[z],22,z===k?snow:dim,'start')+
    (j===2?txt(55,24,b[z],18,water,'start'):''))), 'pair',294);
  key('换到下一行',()=>stage.querySelectorAll('.sa-dual button')[(k+1)%3]);rotate(['仅日文','仅中文','逐句对照'],j);break
 }
 case 'linggan':{
  const slips=[['船票','橡皮','昨天'],['大海','灯塔','风筝'],['玻璃','信封','回声']][i];
  set(s.open?slips.join(' · ')+(s.file===i?'　已暂存':''):'三枚词签　·　先抽签再写',
   line('M12 60Q105 20 190 68T385 43',gold,2,'3 6')+seq(3,n=>group(70+n*130,56,box(-44,-42,88,87,'#f3dfb5',1)+dot(0,-29,4,ink)+txt(0,12,s.open?slips[n]:'？',25,ink),(n-1)*8)), 'ticket',116);
  key(s.open?'再抽一次':'抽三枚词签');if(s.open){key('暂存题面');key('复制词签',{clip:slips.join('、')})}break
 }
 case 'travel':{
  const places=['港口','书店','海堤'];
  set((i?'三日慢行':'一日行程')+'　·　'+places[j]+'（路线示意）',
   seq(3,n=>box(9+n*130,10,122,90,n===j?'#205059':'#153244')+txt(70+n*130,39,i?'第'+(n+1)+'天':['清晨','午后','日落'][n],17,n===j?gold:dim)+
   txt(70+n*130,77,places[n],23,snow))+(i?'':line('M18 99H380',gold,3)), 'itinerary');
  key(i?'一天走完':'想慢一点');key('下一站',()=>stage.querySelectorAll('.sa-road button')[(j+1)%3]);break
 }
 case 'mirror':{
  const a=['探索','试穿','记录'];
  set((j?'门店设想':'个人搭配')+'　/　'+a[i],box(140,3,120,106,'#244855',48,water)+
    shape('M177 26l-18 17 9 19 8-7-4 35h56l-5-35 10 7 8-19-18-17-15 6H192Z',['#d2a778','#becace','#a98e7d'][i])+
    line('M191 29l9 25 9-25M200 52v38',ink)+txt(61,57,['场合','搭配','感受'][i],20,j?dim:gold)+txt(337,57,['选款','试穿','待验证'][i],20,j?gold:dim)+
    line(j?'M206 55H286':'M113 55H172',gold,1.5,'2 4'));
  key(j?'个人':'门店');rotate(a);break
 }
 case 'newsreader':{
  const row=i?(j?2:1):j?-1:0;
  set(['影像','工具'][i]+' × '+['本地','海外'][j]+'　·　'+(['试拍记录','词卡原型','产品观察'][row]||'暂缺稿件'),
   box(0,0,400,265,'#efe4c9')+line('M16 58H384M16 62H384',ink,1)+txt(200,41,'航 海 日 报　 /　 样 刊',23,ink)+
   seq(3,n=>group(68+n*132,136,box(-56,-58,112,126,n===row?'#f1bd75':'#e1d2b8',1)+txt(0,-31,['影像','工具','工具'][n],17,ink)+
   txt(0,3,['试拍记录','词卡原型','产品观察'][n],21,ink)+txt(0,37,n===2?'海外':'本地',16,ink),0,n===row?1:.51))+
   txt(200,238,row<0?'此交集没有稿件':'署名与原文仍待接入',18,ink), 'paper',265);
  key(i?'影像':'工具');key(j?'本地':'海外');break
 }

 case 'music':{
  const a=get('audio'),t=a?.currentTime||s.t||0,d=a?.duration||0;
  if(!a){
    const record=(window.ArchiveData?.works||[]).filter(w=>w.orig==='music')[i];
    if(!record)return;
    set(record.n+'　·　本站未提供这首歌的试听',
      box(8,10,94,90,'#132130',2,'#9b7a61')+txt(55,60,pad(i+1),34,gold)+
      txt(249,47,record.l,20)+txt(249,81,'切换到可试听的曲目',17,water),'tape');
    ['布衣浩荡','初めて','全景潮汕 · 第一声鼓'].forEach(t=>key(t));
    break
  }
  const song=['布衣浩荡','初めて','全景潮汕 · 第一声鼓'][i];
  set(song+'　·　'+(a?.paused?'试听片段':'试听中')+' '+Math.floor(t)+' 秒',
    dot(57,53,45,'#071824',dim)+seq(5,z=>dot(57,53,25+z*4,'none','#22394a'))+dot(57,53,19,[gold,water,ember][i])+dot(57,53,3,ink)+
    seq(5,z=>line(`M120 ${z*9+34}H384`,'#476274',1))+
    group(133+(d?t/d:0)*230,58,txt(0,0,'♫',38,gold)+line('M0 10v13',gold))+
    txt(249,99,'本站可试听三段',16,dim),'disc');
  key(a?.paused?'试听片段':'暂停试听',()=>get('.sa-play'));key('换一首 →');break
 }
 case 'demos':{
  const r=j?'旁观者':'当事人';
  set('题签 '+pad(i+1)+'　·　'+r+'视角示例',
    box(13,9,163,92,'#c98858',8)+box(24,20,141,68,ink,3)+
    [48,139].map((x,z)=>dot(x,55,19,'none',water,2)+dot(x,55,6,water)).join('')+line('M48 74H139',water)+txt(94,62,j?'B':'A',25,gold)+
    txt(279,49,j?'眼前的动作':'心里的感受',21,snow)+txt(279,81,'未公开录音不播放',16,dim),'tape');
  key(j?'视角 A':'视角 B');break
 }
 case 'earth':{
  const a=['意象','讲述者','副歌落点'];
  set(a[i]+'　·　副歌尚未定稿',box(4,3,392,104,'#f5ecd8')+seq(3,z=>line(`M31 ${27+30*z}h${140-z*18}`,i===z?'#b04028':'#9e9b8f',3,z===2?'4 8':''))+
   line(`M186 ${27+30*i}Q218 46 232 54`,'#af4220')+txt(304,60,['看见什么？','谁在承受？','落在哪一句？'][i],20,'#9b3d20'),'paper');rotate(a);break
 }
 case 'songlab':{
  const a=['出发','离别','回望'];
  set(a[i]+'　·　'+(j?'送行人':'乘客'),box(3,5,193,100,'#193d54',8)+box(204,5,193,100,'#432d30',8)+
   [0,1].map(n=>group(100+n*200,48,txt(0,-9,n?'站台':'车窗',18,n?ember:water)+txt(0,25,[['发车铃','看见送行人','沿途灯影'],['车门关闭','手在挥动','站台空了']][n][i],21,snow),0,n===j?1:.58)).join(''),'rail');
  key(j?'乘客讲述':'送行人讲述');key('后一段',()=>stage.querySelectorAll('.a-lyrics button')[(i+1)%3]);break
 }
 case 'film':{
  const title=tag('.a-info .sa-big'),cat=tag('.a-info .sa-tag');
  const list=[...stage.querySelectorAll('.sa-reel button')],z=list.findIndex(t=>t.getAttribute('aria-pressed')==='true');
  set((['全部','动画 MV','音乐视频','动画混剪','游戏剪辑','早期投稿'][j])+'　/　'+title,
   box(5,17,390,76,'#111b23',2,'#7a6449')+seq(21,n=>box(n*18+15,22,10,7,dim,1)+box(n*18+15,81,10,7,dim,1))+
   txt(200,61,cat,20,gold)+seq(list.length,n=>box(10+n*380/list.length,102,375/list.length-2,3,z===n?gold:'#43505d')),'cinema');
  if(list.length>1)key('下一部',()=>list[(z+1)%list.length]);else key('全部');break
 }
 case 'souls':{
  set(i?'游戏剪辑 · 04:18　片尾停留八秒':'录音棚演唱 · 04:10　记忆与独唱交替',
   txt(8,25,'演唱版',17,i?dim:gold,'start')+txt(8,75,'剪辑版',17,i?water:dim,'start')+line('M81 18H340',i?dim:gold,6)+line('M81 68H340',i?water:dim,6)+
   line('M340 6V92',dim,1,'3 3')+txt(335,48,'04:10',16,snow,'end')+line('M346 68h40',ember,6)+txt(386,101,'片尾留白示意',16,ember,'end'),'cinema');
  key('换看另一版',()=>stage.querySelectorAll('.a-duet button')[1-i]);break
 }
 case 'isolated':{
  const a=['封面与开场','眨眼的切点','下一镜头'];
  set('切点示意　·　'+a[i],seq(3,z=>group(66+134*z,54,
   box(-57,-41,114,80,'#123143',3,i===z?gold:'#37627d')+line(z===1?'M-37 0Q0 25 37 0':'M-37 0Q0 -33 37 0Q0 33 -37 0',col(z),2)+
   (z!==1?dot(z?9:-9,0,10,col(z)):'')+txt(0,31,['前','切','后'][z],15,col(z)))),'cinema');
  rotate(a);break
 }
 case 'weiping':case 'screen':{
  const screen=id==='screen',bar=22+3.56*(s.at??50);
  set((screen?(j?'手机裁切':'桌面裁切'):(j?'重画位置':'参考位置'))+'　·　分界 '+(s.at??50)+'%',
   box(18,11,364,84,'#17354a',0)+
   (screen?shape('M18 81Q101 32 202 74T382 81V95H18Z','#507f70')+dot(289,42,16,gold)+
   box(j?170:22,12,j?56:356,82,'none',2,water):line('M26 37H369M26 79H369',dim,1,'2 4')+
   group(0,0,people(193,58,dim)+people(j?215:193,58,water),0,.85))+
   line(`M${bar} 4V103`,gold,2)+dot(bar,10,5,gold),'cinema');
  key((screen?['手机裁切','桌面裁切']:['重画位置','参考位置'])[j]);break
 }
 case 'ten':{
  const a=['过去的座位','现在的座位','看全桌'];
  set(a[i]+'　·　'+(j?'真人试拍':'二维试拍'),dot(200,55,44,'none','#7c8f9a')+seq(12,n=>group(200,55,line('M0 -37V-42',dim),n*30))+
   group(200,55,line('M0 0V-34',gold,3),[270,90,360][i])+dot(200,55,4,gold)+txt(74,41,'十年前',18,i===1?dim:gold)+txt(74,73,'当时的选择',20)+txt(326,41,'今天',18,i===0?dim:water)+txt(326,73,'后来的结果',20));
  rotate(a);key(j?'二维试拍':'真人试拍');break
 }
 case 'games':case 'light':case 'fold':case 'town':case 'ferry':{
  const g=id==='games'?['light','fold','town'][i]:id;
  const cuts={light:['沿街前行','接近街灯','海边眺望'],fold:['旧站入口','屏障','回声'],town:['走进店内','营业提示','补货清单','过场 · 第一碗'],ferry:['片头','中段','片尾']}[g];
  const moments={light:[2,20,35],fold:[4,19,30],town:[4,10,17,0],ferry:[0,2,4.8]}[g];
  if(id==='games')photo=i;
  const title={light:'潮灯镇 · 脚本实录',fold:'鹤川镇 · 暂停档案',town:j===3?'回味城 · 故事过场':'回味城 · 营业存档',ferry:'末班渡船 · 试镜'}[g];
  set(title+'　/　'+cuts[j],
   seq(cuts.length,n=>{
    const w=380/cuts.length,X=10+n*w;
    return group(X,6,box(0,0,w-7,65,'#0b1521',2,n===j?gold:'#394d63')+
     `<image x="3" y="3" width="${w-13}" height="59" preserveAspectRatio="xMidYMid slice" href="cuts/${n===3?'town-story':g}-${n%3}.jpg"/>`+
     txt(w/2,91,n===3?'过场':moments[n]+' 秒',18,n===j?gold:snow),0,n===j?1:.68)
   }), 'cinema');
  key(j===cuts.length-1?'回到片头':'下一段',()=>stage.querySelectorAll('.sa-slots button')[(j+1)%cuts.length]);
  if(id==='games')rotate(['潮灯镇','鹤川镇','回味城']);break
 }
 case 'glyphfilm':{
  const a=['字形','镜头','描边'],d='M51 7V76L83 101M22 28Q53 57 87 24';
  set('示意折点　/　'+a[i],line(d,dim,2,'3 4')+group(i*12,0,line(d,gold,3))+dot(51,76,4,water)+arrow(104,76,53)+txt(257,77,['固定位置','整字平移','重叠复核'][i],20,water)+txt(258,39,'非字典原件',16,dim));
  rotate(a);break
 }
 case 'sword':{
  const a=['闪避','低架','错步'];
  set('历史姿态图　·　'+a[i],line('M20 98H230',dim)+seq(3,n=>line('M125 48L216 '+[9,92,48][n],n===i?water:'#45617b',n===i?4:1))+
    dot(79,18,11)+line('M79 30L68 62L27 96M68 62L110 96M52 57L79 43L125 48',gold,4)+
    dot(...[[216,9],[125,48],[27,96]][i],7,ember)+txt(306,61,['剑尖距离','手腕角度','支撑脚'][i],22,ember));
  rotate(a);break
 }
 case 'essay':{
  const a=['资料','判断','镜头'];
  set(a[i]+'　·　'+['能证明什么','个人解释','朗读与剪辑'][i],seq(3,n=>group(0,23+n*33,txt(15,6,a[n],18,col(n),'start')+line('M76 0H'+[268,330,381][n],col(n),i===n?6:2,n?'6 5':'')))+line('M269 5V104',ember,1.5,'2 3'));
  rotate(a);break
 }
 case 'life':{
  const a=['第一条线','另一条线','交汇'];
  set(a[i]+'　·　'+['转折在哪','条件变了什么','什么前提相同'][i],line('M20 23H106Q159 23 185 55T309 55',i===1?dim:gold,3)+line('M20 88H106Q159 88 185 55T309 55',i===0?dim:water,3)+dot(185,55,10,i===2?gold:dim)+txt(352,61,'前提？',20,water));
  rotate(a);break
 }
 case 'door':{
  const a=['通勤的人','异地亲友','新的疑问'];
  set('广告分镜　·　'+a[i],shape('M169 101V8H231V101Z',gold)+shape('M171 10L209 24V94L171 101Z','#994437')+dot(202,58,3)+txt(80,60,['拥挤路口','空房间','两人开门'][i],20)+txt(314,60,['办公室','家人餐桌','去哪里？'][i],20,gold));rotate(a);break
 }
 case 'virtual':{
  const a=['讲述','提问','复述'];set('试讲　·　'+a[i],people(48,54,water)+box(86,15,300,81,'#173c4d',11)+txt(238,63,['没听明白时怎么办？','真的听懂了吗？','先听完，再讲意见？'][i],21,gold));rotate(a);break
 }
 case 'channel':{
  const a=['选题','动机','抽去设定'];
  set(a[i]+'　·　'+(s.omit?'约定已抽去':'保留约定'),line('M34 50H366',dim,2,'3 5')+memo(65,50,'赶路',!i)+memo(200,50,s.omit?'？':'见面约定',i===1&&!s.omit)+memo(335,50,s.omit?'为何急？':'怕迟到',i===2));
  key(s.omit?'还原设定':'抽去设定',()=>[...stage.querySelectorAll('button')].at(-1));break
 }
 case 'filmideas':{
  const p=i?['起飞','气流','空中会合']:['起跑','弯道','交接区'];
  set((i?'空中航线':'地面赛道')+'　·　'+p[j],line('M28 87Q106 48 200 87T372 87',i?dim:gold,3)+line('M28 87Q175 -52 372 30',i?gold:dim,2,'4 5')+
    dot([28,200,372][j],i?[87,7,30][j]:87,7,water)+txt(203,57,i?'会合规则待定':'弯道后交接',18));
  key(i?'地面赛道':'空中航线');break
 }
 case 'short':{
  const a=['意象','首帧','尾帧','审核'];set('《孤独》示例　·　'+a[i],strip(a,i)+line('M153 60V74H248V60',water,2));key('看下一项',()=>stage.querySelectorAll('.a-job button')[(i+1)%4]);break
 }
 case 'shot-continuity':{
  const a=['外观','朝向','动作'];
  set('相邻镜头　·　'+a[i],
    seq(2,z=>group(12+z*196,15,box(0,0,180,175,'#122938',3,dim)+txt(90,29,z?'下镜起帧':'上镜末帧',18,z?gold:water)+
      group(90,101,dot(0,-19,22,z?gold:water)+shape('M-48 48Q-44 -12 0 8Q44 -12 48 48Z',z?gold:water)+dot(12,-18,4,ink))+
      (i===0?line('M9 61H170M9 109H170',snow,1,'4 3'):i===1?arrow(116,83,49):line('M79 119L126 143L155 '+(z?102:128),ember,6))))+
    txt(200,225,['头顶与肩线的高度','相邻两镜的视线','从低处抬起的手臂'][i],20,snow),'pair',248);
  rotate(a);break
 }
 case 'animate':{
  const a=['主创披露','制作教程','观众评论'];
  set(a[i]+'　·　'+['核对工序','方法可行','仍待核实'][i],txt(54,61,'来源',20)+seq(3,n=>line(`M92 55L246 ${20+35*n}`,col(n),i===n?3:1,['','6 4','2 6'][n])+txt(315,26+n*35,a[n],18,col(n))));
  rotate(a);break
 }
 case 'mvwork':{
  const a=['歌曲段落','故事转折','分镜编号','剪点'];
  set('制作顺序示意　·　'+a[i],seq(4,n=>txt(8,22+25*n,a[n],17,col(n),'start')+
    seq(n+2,k=>box(100+k*290/(n+2),9+n*25,283/(n+2)-4,14,n===i?gold:'#40677c',2)))+line('M235 4V105',ember,3));
  key('下一轨',()=>stage.querySelectorAll('.sa-edit button')[(i+1)%4]);break
 }


 case 'catgame':{
 set(['生活游戏构想','关联漫画分格','另一原型的过场'][i],strip(['等待','漫画','第一碗'],i));rotate(['原构想','关联漫画','关联实机']);break
 }
 case 'thaw':{
 set(['悬停','初次接触','停点示意'][i],shape('M0 65H150'+(i===2?' Q197 145 250 65':' H250')+'H400V110H0Z','#3594ae')+dot(200,[22,44,80][i],20,ember)+line('M145 12V96',water,1,'3 5')+txt(305,44,['空隙','冰面','凹陷'][i]));
 rotate(['接触前','接触','停止']);break
 }
 case 'decision':{
 set('提前出发　·　'+['时间余量','同行约定','两个条件都要核对'][i],pair('有空余吗','能一起走吗','?',i));rotate(['看时间','看同行者','并排回看']);break
 }
 case 'couple':{
 set('你先去吧　·　'+['体谅','疑虑','确认会合地点'][i],people(38,52,i===1?dim:gold)+people(360,52,i===0?dim:water)+txt(200,66,['怕你等太久','想一个人去？','那在哪儿会合？'][i],23));rotate(['左边的理解','右边的理解','两边对照']);break
 }
 case 'quest':{
 set('下一句　·　'+['说出事实','表达担心','提前发消息'][i],seq(3,n=>memo(75+n*125,78-n*24,['失约','失落','约定'][n],n<=i)));rotate(['第一关','接上这句话','下一场']);break
 }
 case 'table':{
 set('换位　·　'+['见面迟到','路上还顺利吗？','关心或催促？'][i],people(55,53,i===1?gold:dim)+people(345,53,i===2?water:dim)+group([200,138,261][i],54,memo(0,0,['场景卡','回应卡','理解卡'][i]),[0,-8,8][i]));rotate(['发场景','交给说者','交给听者']);break
 }
 case 'murder':{
 set(['甲知道时刻','乙知道入口','合看行动顺序'][i],pair(i===1?'？':'何时抵达',i===0?'？':'哪扇门','＋',i));rotate(['看甲的线索','看乙的线索','交换']);break
 }
 case 'mechanic':{
 set('灯光引导　·　'+['近处边界','判断距离','是否转向远方？'][i],line('M20 91H380')+dot([72,165,242][i],79,10)+line('M195 90V44M330 90L340 19L350 90',snow,3)+dot(195,44,9,i===2?dim:gold)+dot(340,19,7,i===2?gold:dim)+shape('M340 19L236 37V6Z',i===2?'#f3ce8a90':'#ffffff12'));rotate(['环境','行动','反馈']);break
 }
 case 'portfolio':{
 const paths=[['项目分类','日语 App','汉字词卡'],['学习与训练','语言学习','汉字词卡']];
 set((i?'能力':'作品')+'入口　·　'+paths[i][j]+(s.doubt?'　犹豫处 · '+s.doubt:''),seq(2,n=>group(0,27+55*n,line('M45 0H355',i===n?water:dim)+seq(3,m=>memo(68+132*m,0,paths[n][m],n===i&&j===m)),0,n===i?1:.56))+line('M332 48v12',gold));
 key(i?'从作品找':'从能力找');key('下一步',()=>stage.querySelectorAll('.sa-road button')[(j+1)%3]);break
 }
 case 'bound':{
 const a=['入口','题面','结束','后续'];set('问卷示意　·　'+a[i],strip(a,i));if(i!==1)key(['进入示例','','查看后续','再看一次'][i]);break
 }
 case 'fashion':{
 const a=['原图','外套','鞋履','配饰'],g=tag('.a-hanger').match(/\d{3}/)?.[0]||'001',locked=s.lock||[];
 const active=Number(get('.sa-box')?.dataset.look??s.activeLook??0);
 const record=(window.ArchiveData?.works||[]).filter(w=>w.orig==='fashion')[active];
 set((record?.n||g+'ABC'[active%3])+'　/　'+['全部','通勤','约会','户外','周末','商务'][s.occ||0]+' · '+a[i]+(locked.length?'　锁定 '+locked.map(n=>'ABC'[n]).join(' / '):''),
 seq(3,n=>memo(72+128*n,54,g+'ABC'[n],active%3===n)+(locked.includes(n)?txt(72+128*n,98,'锁定',15,water):'')));
 rotate(a);key('下组 →');key('比较两套');break
 }
 case 'style':{
 const a=['面积','明暗','场合'],c=j?['#33506b','#8eabb6','#ebd2a5']:['#9d603c','#e4c8a4','#4d3846'];let x=10;
 set((j?'冷调':'暖调')+'　·　'+a[i],seq(3,n=>{const w=[3,5,2][(n+i)%3]*38;x+=w;return box(x-w,14,w-3,49,c[n])+txt(x-w/2,89,c[n],15)}));key(j?'暖调':'冷调');rotate(a);break
 }
 case 'dictionary':{
 const a=j?['夹克','棉布','工装感']:['外套','斜纹','简约感'];set((j?'户外':'通勤')+'　·　'+a.slice(0,i+1).join(' / '),seq(3,n=>memo(72+n*128,55,n<=i?a[n]:['品类','材质','风格'][n],n<=i)));key(j?'通勤':'户外');rotate(['品类','材质','风格']);break
 }
 case 'fabric':{
 const a=['上缘','中段','下摆'];set('布边连接设想　·　'+a[i],box(10,4,115,100,'#835d49')+box(275,4,115,100,'#286c71')+seq(3,n=>line('M104 '+(22+33*n)+'q48 -22 96 0t96 0M104 '+(22+33*n)+'q48 22 96 0t96 0',col(n),i===n?4:1)));rotate(a);break
 }
 case 'oc':{
 const a=['面部中心','肩宽','身形'];set('造型 '+(j+1)+'　·　'+a[i],seq(2,n=>group(113+n*174,0,dot(0,24,16,'#dfb694')+shape('M-14 39L-44 50V92H44V50L14 39Z',n?'#618eb2':'#b07447'),0,n===j?1:.54))+line('M30 '+[24,49,90][i]+'H370',gold,2,'5 5'));rotate(['看面部','看服饰','看身形']);key(j?'造型一':'造型二');break
 }
 case 'cat':{
 const a=['进站','相遇','跟上'];set('分格　·　'+a[i],seq(3,n=>box(8+130*n,7,122,94,ink,1,col(n))+dot(36+154*n,64,9,col(n))+txt(68+130*n,38,a[n],18,col(n))));key('下一格',()=>stage.querySelectorAll('.sa-frames button')[(i+1)%3]);break
 }
 case 'daily':{
 const a=['选题','分格','检查'];set('流程框架　·　'+a[i]+'　未排期',strip(a,i));rotate(a);break
 }
 case 'logo':{
 const a=['原稿','单色','头像','缩小'];set('第 '+(j+1)+' 案　·　'+a[i],strip(['轮廓','去色','圆形边界','负形'],i));rotate(a);key(['方向一','方向二','方向三'][(j+1)%3],()=>stage.querySelectorAll('.sa-sets button')[(j+1)%3]);break
 }
 case 'star':{
 const a=['海','星','船'];set((s.night?'夜间':'日间')+'　·　'+a[i]+(s.flip?'　读音':'　回忆'),box(0,0,400,110,s.night?ink:'#c7d9dc')+txt(200,68,s.flip?['うみ','ほし','ふね'][i]:a[i],38,s.night?gold:ink));key(s.flip?'看正面':'翻卡');key(s.night?'切回日间':'试试夜间');break
 }
 default:return
 }
 if(!node){
 node=document.createElement('div');node.className='a14-panel';plates.set(section,node);
 if(mode==='diagram')visual.replaceChildren(node);else copy.insertBefore(node,copy.querySelector('.folioLink'));
 }
 if(section.dataset.readout===title&&['games','light','fold','town','ferry'].includes(id)&&node.querySelector('svg'))return;
 section.dataset.readout=title;
 const previous=[...node.querySelectorAll('button')].indexOf(document.activeElement);
 const controls=document.createElement('div');
 node.dataset.plate=skin;
 node.innerHTML='<span class="a14-cap">'+esc(title)+'</span>'+gfx(diagram,h);
 for(const [name,sel] of buttons){
 const resolve=()=>typeof sel==='function'?sel():sel.clip?sel:[...stage.querySelectorAll('button')].find(b=>norm(b.textContent)===norm(sel));
 if(!resolve())continue;
 const b=document.createElement('button');b.type='button';b.textContent=name;
 b.onclick=async()=>{const source=resolve();if(!source)return;if(source.clip){try{await navigator.clipboard.writeText(source.clip);b.textContent='已复制'}catch{b.textContent='请手动复制'}}else source.click()};
 controls.append(b)
 }
 if(id==='fashion'){
  const clothes=get('.sa-box')?.a14Looks?.()||[];
  if(clothes.length){
    const grid=document.createElement('div');grid.className='a14-looks sa-fashion';
    grid.innerHTML=clothes.map(item=>'<figure class="sa-cut'+i+'">'+item.markup+'<figcaption>'+esc(item.name)+'<small>'+esc(item.desc)+'</small></figcaption></figure>').join('');
    node.append(grid);
    section.dataset.readout+=' · '+clothes.map(c=>c.name.split('　')[0]).join(' + ')
  }
 }
 if(id==='bound'&&i===1){
  const back=document.createElement('button');back.textContent='回到题面';back.onclick=()=>stage.scrollIntoView({block:'center'});controls.append(back)
 }
 if(controls.childElementCount)node.append(controls);
 controls.children[previous]?.focus({preventScroll:true});
 if(!first&&photo>=0&&node.dataset.photo!==String(photo))go(photo);node.dataset.photo=String(photo);
};
})();


;
/* Read the public exhibit selection. The reading pane never infers personal progress. */
(()=>{
'use strict';
const esc=s=>String(s??'').replace(/[<>"&']/g,c=>'&#'+c.charCodeAt(0)+';');
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pad=i=>String(i+1).padStart(2,'0');
const milk='#f7e7bf',gold='#fbc174',mint='#99d6ca',dark='#102834',blue='#254659',ink='#293341',rust='#b04b32',dim='#637d87',red='#e88164';
const box=(x,y,w,h,c=blue,r=4,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${more}/>`;
const dot=(x,y,r,c=gold,more='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${more}/>`;
const wire=(d,c=dim,w=2,f='none',attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" ${attr}/>`;
const mark=(x,y,t,c=milk,size=21,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${c}">${esc(t)}</text>`;
const move=(x,y,draw,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${draw}</g>`;
const layer=(art,dx=0,dy=0)=>`<g class="b14-enter" style="--b14x:${dx}px;--b14y:${dy}px">${art}</g>`;
const trail=d=>wire(d,gold,3,'none','class="b14-ink" pathLength="1"');
const count=(n,lit,y=243)=>series(n,a=>box(44+a*452/n,y,452/n-4,8,lit(a)?gold:blue,1));
const strips=(labels,at,y=204)=>labels.map((x,n)=>{const u=494/labels.length;return move(23+n*u,y,box(0,0,u-6,48,n===at?gold:blue)+mark(u/2-3,32,x,n===at?ink:milk))}).join('');
const dotline=(x,y,z,w)=>wire(`M${x} ${y}L${z} ${w}`,mint,1,'none','stroke-dasharray="3 5"');
const add=(el,name,cl)=>{const n=document.createElement(name);n.className=cl;el.appendChild(n);return n};
const ring=(x,y,r,c=dim)=>dot(x,y,r,'none',`stroke="${c}" stroke-width="1.5"`);
const radial=(n,r,fn)=>series(n,j=>{const t=Math.PI*2*j/n;return fn(270+Math.sin(t)*r,138-Math.cos(t)*r,j)});
const art=(name,draw)=>`<svg viewBox="0 0 540 276" role="img" aria-label="${esc(name)}" class="b14-svg">${draw}</svg>`;
function chapter(id,s,stage){
 const {i,j,k}=s;
 switch(id){
 case 'robin':return [i?'未公开试拍':'改写目录',i?(s.movie?'真人电影风格':'二维试拍')+' · 15.07 秒':'第 '+(j+1)+' 章　/　20',i?[s.movie?1:0,2]:[j,20]];
 case 'machine':{const a=[0,70,146,222,298,365];return [j?'修订稿章次':'第 '+(i+1)+' 部','本部 '+(k+1)+'　／　全书第 '+(a[i]+k+1)+' 章',[a[i]+k,365]]}
 case 'wind':return [i?'另一编排':'候选稿',`书签　${j+1} / 42　·　${k+1} / 136`,i?[k,136]:[j,42]];
 case 'fiction':return ['题签 '+pad(i),['人类曾拥有夜晚 · 构想','鲁滨逊 · 改写稿待审','灾难维修局 · 停稿'][i],[i,3]];
 case 'police':return [['寄出','失踪','抵达'][i],['寄出和签收分开查','包裹在途，签收未明','包裹到了，人呢？'][i],[i,3]];
 case 'alch':return ['首章修订中',['炼制规则','召回令改变归属','交还是保留？'][i],[i,3]];
 case 'tarot':return ['断线之后',['预示与选择尚未揭开','已见预示，选择未揭开','人物会改变选择吗？','预示在前，决定仍在手中'][s.faces??i],[s.faces??i,4]];
 case 'magic':return ['开篇设问',['山门 · 入学条件','课堂 · 道具的限制','试炼 · 规则的代价'][i],[i,3]];
 case 'detect':return ['序列之主',['小屏幕里的预言','预言影响选择','仅有投稿准备记录'][i],[i,3]];
 case 'fantasy':return ['设问 '+pad(i),stage.querySelector('.sb-leaf .sb-title')?.textContent||'回看世界规则',[i,12]];
 case 'rain':case 'lastdoor':{const reading=stage.querySelector('.sb-excerpt');return [id==='rain'?'四点前取件':'半张纸币',reading?'选段第 '+(i+1)+' 页':i?'选段第 '+i+' 页':'在门外',[i,Math.max(3,i+1)]]}
 case 'flash':{const notes=['已领','影子辞职','投过一次了','抖三下','掌声先欠着','最后一件','留半张','门口签收'];return ['钉选对照',i===j?notes[i]:notes[j]+' ／ '+notes[i],[i,8]]}
 case 'port':return ['开篇存档',i?'设定纸 · 规则未公开':'读者先看见什么？',[i,2]];
 case 'stories':return ['三稿对照',['小车　／　笔尖','大钟　／　纸币','六百八　／　半张五块钱'][i],[i,3]];
 case 'repair-story':return ['已停止',i?'场景如何牵动人物？':'人物知道什么？',[i,2]];
 case 'myth-story':return ['只读选题',i?'神话设定 · 交点待核':'调查线 · 问题留档',[i,2]];
 }
}

function reader(id,s){
 const {i,j,k}=s;
 switch(id){
 case 'shelf':return ['书架选读位置',['渊源','甲骨文词典','女儿，我想对你说','AI 与未来社会'][i]+' · 选页 '+(j+1),i];
 case 'yuanyuan':return ['成对校样',(i?'采 · 146 与 147 页':'人 · 20 与 21 页')+['',' · 字形',' · 动作'][j],i*2+Math.max(0,j-1)];
 case 'oracle':return [['字形','词义','个人解读'][j],['人生','山川','光明'][i]+'　/　'+['人生','山川','光明'][i][k],i];
 case 'daughter':return [['生活册','公共上册','公共下册'][i],i?'此册未开放，下方仅为生活册选页':'生活册 · 章末文章选页 '+(j+1),i?0:j];
 }
}

// Each diagram is rendered from the very same displayed example, even when the original stays private.
function volume(id,s,stage){
 const {i,j}=s, note=()=>stage.querySelector('.sb-leaf .sb-title')?.textContent;
 switch(id){
 case 'ways':{
   const cut=[1,5,17][i],x=53+(cut-1)*27;
   return ['第 '+cut+' 章',['感受','动机','行动'][i],layer(box(25,46,490,182,'#d3ad72',1)+box(39,40,462,183,milk,1)+series(17,n=>wire(`M${53+n*27} 40v183`,'#c4af85',1))+series(3,n=>{const off=[53,161,485][n];return move(off,61,box(-11,-21,22,140,n===i?rust:'#bd9866',0)+mark(0,27,['感','动','行'][n],milk,19)+mark(0,60,['受','机','动'][n],milk,19)+mark(0,129,[1,5,17][n],ink,17))}),54)+dot(x,221,7,rust)+dotline(x,224,270,254)]}
 case 'aiessay':return ['延伸提问',i?'共同判断分歧':'谁替我选择？',series(28,n=>box(32+n%7*31,44+Math.floor(n/7)*39,26,31,n%3?mint:'#65938d',1))+mark(137,244,'访谈索引  /  28')+wire('M280 24V249',dim,1)+layer(mark(394,161,'？',gold,148)+mark(397,220,i?'社会协作':'个人生活'),i?36:-36)];
 case 'bio':return ['虚构采访',['我记得搬过家','先搬了什么？','日期与地点待核'][i],series(3,n=>layer(move(116+152*n,145,box(-74,-90,148,178,n<=i?milk:blue,1)+mark(0,-38,['回忆','追问','待核'][n],n<=i?rust:dim)+mark(0,19,n<=i?['搬家','哪件东西','＿＿＿＿'][n]:'…',n<=i?ink:dim)+dot(0,-82,6,rust),n===i?-6:4),0,32*(n+1)))];
 case 'reflections':return [j?'对照视角':'同一处境',['发生了什么？','从对方处境看','我能给予什么？'][i],series(11,n=>layer(move(270,201,wire('M0 0 Q-80 -90 0 -166Q80 -90 0 0',n===i*3+2?gold:mint,1,n===i*3+2?'#f4bc70c9':'#63a59f35'),n*16-80),0,18+n*3))+strips(['情境','慈悲','布施'],i,219)];
 case 'notes8':return ['题名 '+pad(i),note(),series(8,n=>layer(move(100+112*(n%4),80+126*Math.floor(n/4),box(-44,-54,88,105,n===i?gold:milk,1)+mark(0,0,pad(n),ink,26)+wire('M-24 21h48m-48 8h27',rust),n===i?-8:0),14*n,0))];
 case 'food':{
   const zoom=s.zoom??(i?87:15),r=201-zoom*1.24;
   return ['取景 '+zoom+'%',i?'只追问食物的来路':'保留跨领域比较',series(12,n=>dot(54+n*39,144,17,Math.abs(54+n*39-270)<r?mint:blue))+box(270-r,54,2*r,177,'none',2,`stroke="${gold}" stroke-width="3"`)+dot(270,144,43,dark)+mark(270,151,'食品',gold,24)]}
 case 'onehundred':return ['早期索引 '+pad(i),['动作待核','出处待核','感受待核'][j],series(16,n=>move(38+n%4*55,36+Math.floor(n/4)*55,box(0,0,48,48,n===i?gold:blue)+mark(24,32,pad(n),n===i?ink:milk)))+layer(box(287,33,215,218,milk,1)+series(3,n=>mark(394,80+n*64,['事实背景','原始出处','当事人感受'][n],n===j?rust:dim)+wire(`M319 ${95+n*64}H470`,dim,1)),0,-68)];
 case 'holmes':{const n=s.column||0,k=(i?s.k:j)+1,exists=i?[1,0,1]:[1,1,0];return [(i?'另16篇':'前44案')+' · '+k,['原著','扫描','译稿'][n]+(exists[n]?' · 有组别记录':' · 缺位'),series(3,v=>layer(move(96+v*174,139,box(-72,-92,144,184,exists[v]?(v===n?gold:milk):'none',2,`stroke="${v===n?gold:dim}" stroke-dasharray="4 4"`)+mark(0,-36,['原著','扫描','译稿'][v],exists[v]?ink:mint)+mark(0,38,exists[v]?'✓':'—',exists[v]?rust:dim,48)),0,v*33))]}
 case 'ice':case 'tree':{
  const tree=id==='tree',y=[75,139,211][i],titles=tree?['叶 · 感受','枝 · 期待','根 · 渴望']:['行为','感受','期待'];
  return [tree?'两种观察图':j?'自我欣赏':'冰山心得',titles[i]+' · '+note(),box(0,106,540,170,'#124663')+move(tree?383:270,0,wire('M-127 106L-34 24 12 69 40 44 116 106 43 205 -27 253 -89 163Z',mint,1,'#98cded69')+wire('M-34 24L-72 113 43 205 12 69 -89 163 -27 253',milk,1))+ (tree?move(129,121,series(6,n=>dot(53*Math.cos(n),-48+23*Math.sin(n),40,'#76c4a778'))+wire('M0 -51v113m0-44-56-53M0 20l63-66M0 57l-41 57M0 57l12 76M0 57l53 42',milk,4)): '')+wire(`M15 ${y}H525`,gold,3,'none','stroke-dasharray="7 7"')+dot(tree?383:270,y,7,gold)+(tree?dot(129,y,7,gold):'')]}
 }
}

function study(id,s,stage){
 const {i,j,k}=s;
 switch(id){
 case 'kana':case 'paper':{
   const a=id==='kana';
   const chars=a?[...'あいうえおか']:[...'駅窓花雲川森'];
   const back=a?[...'aiueo'].concat('ka'):['えき','まど','はな','くも','かわ','もり'];
   const cols=a&&k?[2,1,0,5,4,3]:[0,1,2,3,4,5];
   return [(a?(k?'印版背面':'印版正面'):'裁切格')+' '+pad(i),chars[i]+(j?'　/　'+back[i]:'　·　先试读'),
    box(32,42,288,190,'#d5d1b9',1)+cols.map((n,t)=>move(80+t%3*96,90+94*Math.floor(t/3),box(-46,-45,92,90,n===i?(a?gold:dark):milk,1)+mark(0,10,n===i&&!a?'✂':k&&a?back[n]:chars[n],n===i&&!a?mint:ink,33)+mark(-30,-24,pad(n),n===i&&!a?gold:rust,14))).join('')+layer(move(425,137,box(-72,-104,144,208,j?gold:milk,5)+mark(0,9,j?back[i]:chars[i],ink,38)+mark(0,81,(j?'反面':'正面')+' '+pad(i),ink,17),a?0:-5),-68,0)];
 }
 case 'assoc':{
   const ch='あいう'[i],hint='安以宇'[i];
   return ['联想提示',j?hint+'　→　'+ch:ch+'　·　先独立认读',
     layer(move(182,138,box(-98,-122,196,244,'#ece6cc',1)+wire('M-94 0H94M0 -115V115','#bfad87',1,'none','stroke-dasharray="4 4"')+mark(0,46,ch,ink,135),-4),-60)+layer(move(370,136,box(-90,-112,180,224,j?gold:blue,3)+mark(0,39,j?hint:'？',j?ink:dim,112)+mark(0,88,j?'记忆线索':'稍后揭开',j?ink:milk,18),7),56)];
 }
 case 'deck':{
  const v=[['曖昧','あいまい','含糊'],['補う','おぎなう','补足'],['見通し','みとおし','展望']][i];
  return ['词频样卡 '+pad(i),v[0]+(j?'　·　'+v[2]:'　·　等待读音'),
   series(3,n=>move(144,139,box(-96,-109,192,218,[dim,mint,milk][n],8),-12+n*6))+mark(144,151,v[0],ink,42)+series(3,n=>layer(move(290,58+n*75,box(0,-26,220,52,n===2?dark:blue,6)+mark(110,8,n===2?'音频仅供自用':j?v[n+1]:['读音　···','中文　···'][n],n===2?mint:gold)),(n+1)*24))]}
 case 'jl':{
   const chunks=[...stage.querySelectorAll('.sb-ink>.sb-row button')].map(e=>e.textContent);
   const term=stage.querySelector('.sb-leaf .sb-title')?.textContent;
   return ['句 '+pad(k)+'　·　第 '+(i+1)+' 段',term+(j?' · 已揭示读音':' · 文字练习'),
     mark(270,64,'分　段　朗　读',mint,23)+chunks.map((v,n)=>layer(move(96+174*n,138,box(-82,-39,164,78,n===i?gold:blue)+mark(0,9,v,n===i?ink:milk,24)),0,(n+1)*24)).join('')+trail(`M${36+i*174} 196h120`)+mark(270,242,j?term:'读完一段，连成整句',gold,25)]}
 case 'language':{
   const tool=['随身听','汉字词卡','变形训练','N5 模拟'][i];
   return ['练习去向',['听写','识字','变形','模拟'][i]+' → '+tool,series(4,n=>{const y=44+62*n;return mark(89,y+7,['听写','识字','变形','模拟'][n],i===n?gold:dim)+dot(136,y,5,n===i?gold:dim)+wire(`M136 ${y}C227 ${y} 228 136 304 136`,n===i?gold:blue,n===i?4:1)})+layer(box(301,36,195,201,milk,18)+box(373,50,51,5,ink)+mark(399,140,tool,ink,27)+mark(399,184,['腾出双手','放回例词','换一个问法','回看错题'][i],rust),56)]}
 case 'eq': {
   const a=['轮到你回应','暂时结束','让对方多说','补充解释'];
   return ['回应示例',j&&j!==i?a[j]+' ／ '+a[i]:a[i],box(94,20,355,65,milk,28)+mark(272,62,'这个方案，我们再看看。',ink,24)+series(3,n=>layer(wire(`M270 85Q270 139 ${100+170*n} 151v30`,n===i-1?gold:n===j-1?mint:dim,2)+box(22+170*n,181,157,58,n===i-1?gold:n===j-1?mint:blue,23)+mark(100+170*n,217,a[n+1],n===i-1||n===j-1?ink:milk),0,n*29))]}
 case 'feel':{
   const w=['委屈','失落','不安'],q=['付出被看见','原来的希望','未来的把握'];
   return ['词义比较',i===j?w[i]:w[j]+' ／ '+w[i],
     layer(dot(182,142,115,'#82415c')+mark(157,138,w[i],milk,34)+mark(157,182,q[i]),-44)+layer(dot(356,142,115,'#598595ba')+mark(379,138,i===j?'？':w[j],milk,34)+mark(379,182,i===j?'再选一词':q[j]),44)+mark(270,33,'不舒服',gold)]}
 case 'ddc':return ['暂停 · 方法回看',['定位原笔记','找回页码','归纳要点','试一个动作','重做查漏'][i],layer(box(42,26,206,229,milk,1)+mark(145,72,'原始页码',ink,26)+series(6,n=>wire(`M72 ${100+n*22}h${126+n%2*23}`,n===i?rust:'#b9ae91',3)),-35)+series(4,n=>move(293,51+58*n,dot(0,0,9,n===i-1?gold:blue)+mark(22,8,['定位','提炼','尝试','查漏'][n],n===i-1?gold:milk,22,'start')))+dotline(238,100+22*i,293,i?51+(i-1)*58:51)];
 case 'zero':return ['检索演示',['核对模型名','确认工具版本','对照硬件要求'][i],series(60,n=>box(25+n%12*23,59+Math.floor(n/12)*33,18,24,n%(i+2)?blue:mint,2))+layer(move(364,109,ring(0,0,84,gold)+wire('M59 60l78 78',gold,15)+mark(0,8,['模型','版本','硬件'][i],gold,33)),0,-40)+mark(154,248,'亮格仅示意筛选',milk,19)];
 case 'sop':return ['案例审阅 · 暂停',['输入','工具','动作','输出','核验'][i]+'　·　接收量不变',ring(270,116,85,blue)+dot(270,116,85,'none','stroke="'+mint+'" stroke-width="15" stroke-dasharray="98.43 535" transform="rotate(-90 270 116)"')+mark(270,124,'47 / 255',milk,31)+strips(['输入','工具','动作','输出','核验'],i,217)];
 case 'drive':return [i?'路线记忆':'灯光提示',j?'核对先后顺序':'先回忆，再看提示',i?wire('M65 205H159V69H330V205H478',blue,33)+trail(j?'M65 205H159V69H330V205H478':'M65 205H159V69')+dot(65,205,13,mint)+dot(478,205,13,j?gold:dim)+mark(246,160,j?'再核对转折点':'下一个位置？'):wire('M304 48Q505 42 483 154Q474 239 304 228Z',mint,4,blue)+series(4,n=>layer(wire(`M263 ${58+54*n}L47 ${35+62*n}`,j?gold:dim,7),45))+dot(392,139,57,j?gold:dim)];
 }
}


function research(id,s,stage){
 const {i,j}=s, selected=q=>stage.querySelector(q)?.textContent?.trim();
 const words=(a,slot=i)=>a.split(' ')[slot];
 switch(id){
 case 'learning':{
  const terms=['层级认知','结构','目标','方式方法手段','应用','趣味性'];
  const pts=terms.map((t,n)=>[270+191*Math.sin(n*Math.PI/3),136-102*Math.cos(n*Math.PI/3)]);
  const h=(Array.isArray(s.path)?s.path:[i]).filter(x=>Number.isInteger(x)&&x>=0&&x<6).slice(-8);
  return ['查阅轨迹',h.slice(-3).map(x=>terms[x]).join(' → '),
   wire('M'+[...pts,pts[0]].join('L'),blue,4)+(h.length>1?trail('M'+h.map(v=>pts[v]).join('L')):'')+
   pts.map(([x,y],n)=>move(x,y,box(-78,-22,156,44,n===i?gold:blue,22)+mark(0,7,terms[n],n===i?ink:milk))).join('')+mark(270,144,'会话反馈',mint,22)]}
 case 'mind':return ['打断复习的原因',words('先固定同一情境 是否忘记提醒？ 是否受环境干扰？ 只换环境再观察'),layer(dot(178,138,108,i&1?'#639f99':'#254659')+mark(144,146,'记忆',milk,26),-68)+layer(dot(349,138,108,i&2?'#b77457b0':'#334e68a8')+mark(392,146,'环境',milk,26),68)+mark(265,149,i===3?'？':'·',milk,40)];
 case 'study-create':return ['将文字改成场景',words('观察动作 试写对话 核对意图'),series(3,n=>layer(move(98+n*171,135,box(-76,-100,152,209,n<=i?milk:blue,3)+mark(0,-54,pad(n),n<=i?rust:dim,25)+mark(0,14,words('动作 对话 意图',n),n<=i?ink:milk,32)+wire('M-39 52h78m-78 14h56',dim),n===i?-6:0),n*32,16))+trail(`M31 259h${147+171*i}`)];
 case 'decision-aid':return ['空白决策纸',words('判断依赖什么？ 出处和日期在哪里？ 事实相反时如何判断？'),series(3,n=>layer(move(n*156+36,74+(n%2?24:0),wire('M0 0l156 '+(n%2?-24:24)+'v154L0 154Z',n===i?gold:dim,1,n===i?milk:n<=i?'#c2b59c':blue)+mark(78,n%2?37:62,words('判断 事实 条件',n),n<=i?ink:mint,25)+wire('M23 96h110m-110 17h84',dim,2)),42*n,0))];
 case 'talent':return ['从「生」提问',words('生长的环境 具体做过什么？ 换个地方再试'),layer(wire('M36 186H504',mint)+wire('M143 186V110Q148 46 80 44Q82 105 143 110M143 148Q153 88 224 95Q214 157 143 148',mint,4,'#39755f')+wire('M143 186l-58 41m58-41 4 61m-4-61 51 44',dim,3),0,26)+series(3,n=>move(366,51+n*70,dot(-60,0,8,n===i?gold:dim)+mark(0,7,words('环境 行动 检验',n),n===i?gold:milk)))+trail(`M146 184Q254 184 306 ${51+i*70}`)];
 case 'behavior-lexicon':return [j?'情境已撤去':'观察窗',words('等待 打断 复述')+(j?' · 不推断意图':' · 留意交接时刻'),mark(68,100,'对方',milk)+mark(68,184,'自己',milk)+series(44,n=>box(121+8*n,92-23*Math.abs(Math.sin(n*2)),5,Math.abs(Math.sin(n*2))*48+2,n<22&&!j?mint:blue))+series(44,n=>box(121+8*n,176-23*Math.abs(Math.cos(n*3)),5,Math.abs(Math.cos(n*3))*46+2,n>[27,14,23][i]&&!j?gold:blue))+(!j?trail(`M${121+8*[27,14,23][i]} 35V225`):mark(270,142,'缺少前后文',gold))+mark(271,250,'对话时序示意',dim)];
 case 'novel-review':return ['自编片段',words('计划中的目标 找到犹豫的动作 回查改变计划的瞬间'),layer(move(273,135,box(-221,-110,442,222,milk,2)+series(3,n=>mark(-175,-50+n*61,['被退回的信','在门口停了很久。','他抬手，把地址划掉了。'][n],n===i?rust:ink,25,'start')+dot(-194,-57+n*61,6,n===i?rust:'#c7b998'))+wire(`M-174 ${-40+i*61}h${[125,202,273][i]}`,rust,2,'none','pathLength="1" class="b14-ink"'),-3),-35)];
 case 'mckee':case 'edit-lexicon':{
  const edit=id==='edit-lexicon',frames=[...stage.querySelectorAll('.sb-cine')];
  const strip=frames.map((svg,n)=>move(edit?18+257*n:118,edit?53:13,`<svg width="${edit?246:304}" height="${edit?144:177}" viewBox="0 0 300 175">${svg.innerHTML}</svg>`)).join('');
  return [edit?words('建立空间 衔接动作 交代反应'):words('寄信 受阻 转折'),edit?selected('.sb-cutrail + .sb-title')||words('剪点提前 对齐动作 剪点延后',j):words('远景 ·中景 近景').replace('·','')+' · '+words('方向被交代 手挡住去路 行动改变结果'),edit?strip+wire('M55 230H485',dim,6)+dot(55+j*215,230,12,gold)+trail(`M${55+j*215} 224L270 194V51`)+mark(270,30,['剪点前','对齐剪点','剪点后'][j],gold):strip+trail('M56 248L134 242 270 191 406 225 478 205')+dot(134+i*136,[242,191,225][i],10,gold)+mark(270,269,'阻力示意',mint,17)]}
 case 'myth':return ['跨地域检索示意',words('考验 ·禁令 归返').replace('·','')+' · 回查讲述者',series(3,n=>layer(move(48+148*n,44+24*(n%2),wire(`M0 0L148 ${n%2?-24:24}V${n%2?145:193}L0 169Z`,mint,1,n===i?'#4b8371':blue)+series(6,k=>wire(`M0 ${45+k*22}q40 -28 71 -5t77 -3`,'#edf7df38',1))),33*n))+trail('M118 114Q199 212 267 148T416 110')+series(3,n=>dot(118+n*149,[114,148,110][n],n===i?13:7,n===i?gold:milk))];
 case 'method-lab':{
   const order=[[0,1,2],[2,1,0],[1,0,2]][i];
   return [words('原句 问答 重排'),['先看动作','先问为何坐下','先看到信'][i],mark(272,51,'同一封信，改变阅读顺序',mint)+order.map((n,y)=>layer(move(270,100+y*63,box(-163,-24,326,49,[milk,gold,mint][n])+mark(0,8,['他打算走','桌边的信','他又坐下了'][n],ink,24)),60*(n-y),0)).join('')]}
 case 'film-language':{
   const order=[2,0,1],n=order[i],titles=['写信','投递','拆信'];
   return ['银幕第 '+(i+1)+' 镜',titles[n]+' · '+['笔尖划过纸面','邮筒合上','撕纸声先出现'][n],mark(270,33,'事件发生顺序',mint)+strips(titles,n,53)+series(3,t=>wire(`M${102+165*order[t]} 101V131L${102+165*t} 154V177`,t===i?gold:dim,t===i?4:1))+strips(order.map(v=>titles[v]),i,177)+mark(270,259,'观众看见的顺序',mint)]}
 case 'culturelab':{
   const a=words('起因 在场者 变化 例外',j);
   return ['虚构访谈',words('来访者 主持人')+' · '+a,series(2,n=>mark(49,111+n*86,['来访者','主持人'][n],n===i?gold:dim))+series(4,x=>mark(151+x*105,52,words('起因 在场者 变化 例外',x),x===j?mint:dim)+series(2,y=>dot(151+x*105,103+y*86,x===j&&y===i?17:6,x===j&&y===i?gold:blue)))+trail(`M85 ${103+i*86}H${151+j*105}V69`)+mark(270,253,'回查原话与情境',milk)]}
 case 'kong':{
  const step=[1,3,5][i];
  return [j?'标题表达':'选题角度',60/step+' 条可见　/　60 条标题',series(60,n=>layer(box(44+46*(n%10),28+34*Math.floor(n/10),40,24,n%step?blue:j?mint:gold,3),0,n%10*4))+mark(270,260,i?'每 '+step+' 条抽取一条':'全部标题',milk)]}
 case 'source-check':return ['证据追溯',words('能推广到每个人？ 谁说过这句话？ 缺少原始记录'),series(3,n=>layer(move(48+76*n,32+81*n,box(0,0,286,55,n===2?'none':n===i?gold:blue,3,n===2?'stroke="#f39c75" stroke-dasharray="5 5"':'')+mark(143,35,['推断 · 人人都能省时间','转述 · 他说用起来快','缺少任务与用时对照'][n],n===2?red:n===i?ink:milk)+dot(-17,27,6,n===i?gold:dim)),28*n))];
 case 'transcript':{
   const t=[6,19,42][i],x=135+t*8;
   return ['模拟时间码',words('听写 清理稿 字幕 笔记',j)+' · '+[6,19,42][i]+' 秒',series(4,n=>mark(68,86+49*n,words('听写 清理稿 字幕 笔记',n),n===j?gold:mint)+series(7,z=>box(134+52*z,67+49*n,47,24,n===j?mint:blue,2)))+wire(`M${x} 53V250`,red,4)+mark(x,39,'00′'+String(t).padStart(2,'0')+'″',gold)]}
 case 'world':{
   const names=['人口','教育','就业','出行','文化','产业','能源','环境','城市','科技','贸易','生活'];
   return [j?'媒体回查':'指标口径',names[i]+' · '+['年龄结构','入学人数','统计周期','单程耗时','场馆数量','产业占比','能源种类','观测地点','城市边界','研究投入','计价单位','家庭支出'][i],ring(270,138,93)+series(4,n=>`<ellipse cx="270" cy="138" rx="${n*20+16}" ry="93" fill="none" stroke="#8ac4a7" opacity=".5"/>`)+radial(12,117,(x,y,n)=>move(x+(x-270)*.68,y,mark(0,6,names[n],n===i?gold:dim,18)+dot((270-x)*.99,(138-y)*.28,5,n===i?gold:dim)))+box(213,117,114,40,dark)+mark(270,144,j?'来源':'范围',milk,22)]}
 case 'country-study':return ['虚构街区',words('通告发布 试行当天 一月之后')+(j?' · 事后回看':' · 当时可知'),wire('M35 91H504M35 178H504',blue,11)+series(3,n=>move(96+175*n,91,dot(0,0,9,n<=i||j?gold:dim)+dot(0,87,9,n<=i||j?mint:dim)+mark(0,-29,words('公告 试行 记录',n),n<=i||j?gold:dim)+mark(0,139,n<=i||j?words('预期 通勤 回访',n):'？',mint)))+trail(`M${96+i*175} 90v88`)];
 case 'needs-ai':return [words('长期需求 成本假设 待核问题',j),words('找资料 学语言 做样片'),series(3,n=>layer(move(270,60+76*n,wire('M-208 -25H208L179 24H-180Z',dim,1,n===j?gold:blue)+mark(0,8,[['找回原文','日常表达','预演镜头'],['检索更快？','反馈更及时？','试错更便宜？'],['核对来源耗时？','能否独立表达？','修正是否更久？']][n][i],n===j?ink:milk,23)),0,38*(n-1)))];
 }
}


window.Tide14B=({id,state,stage,visual,copy,section,mode,go,first})=>{
 const s={i:0,j:0,k:0,...state};
 const novel=chapter(id,s,stage),pages=reader(id,s),drawing=volume(id,s,stage)||study(id,s,stage)||research(id,s,stage);
 const [kind,result,value]=novel||pages||drawing;
 const signature=kind+'　/　'+result;
 section.dataset.readout=signature;
 let unit=section.querySelector('.b14-unit');
 if(!unit){
  if(mode==='diagram')visual.replaceChildren();
  
  unit=document.createElement('div');unit.className='b14-unit';
  if(novel)copy.insertBefore(unit,copy.querySelector('.folioLink'));
  else visual.prepend(unit);
  section.classList.add(novel?'b14-story':pages?'b14-proof':'b14-scene');
  const pane=add(unit,'div','b14-pane');
  const controls=add(unit,'div','b14-controls');
  const legend=add(controls,'div','b14-caption');
  legend.setAttribute('aria-live','polite');
  add(legend,'span','b14-kind');
  add(legend,'span','b14-value');
  const btn=add(controls,'button','b14-action');
  btn.type='button';
  btn.onclick=()=>{
    const t=btn._action;if(!t?.isConnected)return;
    t.click();btn.focus({preventScroll:true})
  };
 }
 const q=c=>unit.querySelector('.b14-'+c);
 q('kind').textContent=kind;q('value').textContent=result;
 if(pages){
   // In a set of manuscript pages there is only one active folio.
   go(value);
   const heading=copy.querySelector('h2');
   if(id==='oracle')heading.textContent=[
    '从人的侧影和幼芽破土的形象，重读“人生”。',
    '山峰的起伏，流水的走向，怎样写进“山川”？',
    '读“光明”时，字形、词义和个人联想各说了什么？'
   ][s.i];
   if(id==='shelf')heading.textContent=['《渊源》从一个字追索它的来路。','《甲骨文词典》把字形、词义和解读分开。','《女儿，我想对你说》从问答中整理出书稿。','《AI 真的会毁灭人类吗》从访谈进入问题。'][s.i];
   section.dataset.b14Index=value;
 }else if(novel){
   const [position,size]=value;
   unit.style.setProperty('--b14pos',size<=1?'0%':(100*position/(size-1))+'%');
   const line=section.querySelector('.folioSceneName');
   if(id==='fantasy')line.textContent='插画　/　设问 02';
   const phase=size<=1?0:position/(size-1);
   visual.style.setProperty('--b14p',phase);
   visual.style.setProperty('--b14gear',(s.i*42+s.k*5)+'deg');
   visual.style.setProperty('--b14cut',s.i);
   const stack={fiction:'.f13-index',stories:'.f13-pane',flash:'.f13-cards',tarot:'.q13-card'}[id];
   if(stack){
     const items=visual.querySelectorAll(stack);
     items.forEach((el,n)=>{
       const lit=id==='tarot'?!!(position&(1<<n)):s.i%items.length===n;
       el.classList.toggle('b14-chosen',lit);
     });
   }
 }else{
   q('pane').innerHTML=art(signature,value);
 }
 // Delegate to the original, accessible control. Neither the gallery nor the caption keeps a second practice state.
 const group=stage.querySelector('.sb');
 const pick=sel=>[...group.querySelectorAll(sel)].filter(t=>t.getClientRects().length);
 const after=sel=>{
   const all=pick(sel),at=all.findIndex(t=>t.getAttribute('aria-pressed')==='true');
   return all[(at+1)%all.length]
 };
 const by=(sel,n)=>pick(sel)[n];
 const next={
  robin:()=>by('.sb-go',0), machine:()=>after('.sb-strip'),wind:()=>after('.sb-tome'),fiction:()=>after('.sb-pin'),police:()=>after('.sb-row button'),tarot:()=>by('.sb-card',s.i===1?1:0),fantasy:()=>by('.sb-questions button',(s.i+1)%12),
  flash:()=>after('.sb-pin'),'repair-story':()=>after('.sb-files button'),shelf:()=>after('.sb-strip'),yuanyuan:()=>after('.sb-row button'),oracle:()=>after('.sb-row:first-of-type button')||by('.sb-row button',(s.i+1)%3),daughter:()=>after('.sb-strip'),ways:()=>after('.sb-strip'),bio:()=>after('.sb-bound'),notes8:()=>after('.sb-pin'),onehundred:()=>by('.sb-go',0),holmes:()=>after('.sb-bound'),
  kana:()=>by('.sb-go',0),paper:()=>by('.sb-go',0),deck:()=>by('.sb-go',0),jl:()=>by('.sb-go',0),eq:()=>by('.sb-row button',s.i%3),ddc:()=>by('.sb-tracks button',s.i%4),sop:()=>by('.sb-nav',1),learning:()=>by('.sb-compass button',(s.i+1)%6),mind:()=>by('.sb-lenses button',s.i===1||s.i===2?1:0),'study-create':()=>after('.sb-chain button'),'decision-aid':()=>after('.sb-paperfold'),'behavior-lexicon':()=>by('.sb-go',0),mckee:()=>after('.sb-frame'),'film-language':()=>by('.sb-frame',3+(s.i+1)%3),'edit-lexicon':()=>by('.sb-cutrail button',(s.j+1)%3),culturelab:()=>after('.sb-grid2 button'),transcript:()=>after('.sb-row button'),world:()=>by('.sb-dial button',(s.i+1)%12),'needs-ai':()=>after('.sb-strip')
 };
 const target=next[id]?.()||after('.sb-row button')||by('.sb-go',0)||by('button[data-act]',0);
 const btn=q('action');
 btn.hidden=!target;btn._action=target;
 const title=target?.textContent.trim()||'';
 const label={
  robin:s.i?'回到目录':'查看试拍',machine:'换一部',wind:'切换稿本',fiction:'抽下一签',police:'推移时间',tarot:'翻一张牌',fantasy:'下一设问',flash:'换便笺',shelf:'换一册',yuanyuan:'换一个字',oracle:'换词条',daughter:'换一册',ways:'换章签',bio:'翻到下一栏',notes8:'换题签',onehundred:'换核查栏',holmes:'换来源',kana:s.k?'翻回正面':'反排印版',paper:'翻卡',deck:s.j?'折起字段':'显示字段',jl:s.j?'遮住读音':'核对整句',eq:'换种回应',feel:'换个词',ddc:'下一步',sop:'下一环',learning:s.i===5?'下一轮 · 层级认知':'下一步 · '+title,mind:'切换镜片','study-create':'查下一环','decision-aid':'换一栏','behavior-lexicon':s.j?'恢复情境':'撤去情境',mckee:'换镜头','film-language':'后一个镜头','edit-lexicon':'移动剪点',culturelab:'换话题',transcript:'换时间点',world:'下一维度','needs-ai':'换一层'
 }[id];
 btn.textContent=label||(title.length>10?'换个视角':title)+'　↗';
};
})();

;
/* Diagrams and instruments for the second view. Read from the same example as the first view. */
(()=>{
'use strict';
const ink='#10283b',gold='#f9cc83',chalk='#f8f1d8',aqua='#80e2d8',clay='#fa9877',slate='#305269',dusk='#7e97af',none='none',glass='#163245';
const rep=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join(''),
 box=(x,y,w,h,c=glass,edge=none,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}"/>`,
 dot=(x,y,r,c=aqua,edge=none)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}"/>`,
 txt=(x,y,s,c=chalk,z=21)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="middle" dominant-baseline="central">${s}</text>`,
 ln=(d,c=aqua,w=2,fill=none,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`,
 route=(d,c=aqua,w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" pathLength="1" class="c14Trace"/>`,
 g=(markup,transform='',attrs='')=>`<g transform="${transform}" ${attrs}>${markup}</g>`,
 at=(x,y,m,r=0)=>g(m,`translate(${x} ${y}) rotate(${r})`),
 fly=(m,x=0,y=27)=>g(m,'',`class="c14Fly" style="--cx:${x}px;--cy:${y}px"`),
 tilt=(m,n)=>g(m,'',`class="c14Turn" style="--turn:${n}deg"`),
 faint=(m,o=.4)=>g(m,'',`opacity="${o}"`),
 stroke=(x,y,w,c=dusk)=>ln(`M${x} ${y}h${w}`,c,2),
 pin=(x,y,c=gold)=>dot(x,y,9,ink,c)+dot(x,y,4,c),
 node=(x,y,name,on,w=107)=>box(x-w/2,y-22,w,44,on?gold:glass,on?gold:dusk,22)+txt(x,y,name,on?ink:chalk,20),
 letter=(x,y,c=chalk)=>at(x,y,box(-46,-30,92,60,c)+ln('M-45 -29L0 7L45 -29M-45 29l33-30M45 29L12 -1',slate)),
 leaf=(x,y,t,c=chalk,r=0)=>at(x,y,box(-59,-77,118,154,c,ink)+ln('M-45 -32H45M-45 32H45M-45 42H33M-45 52H39',slate,1.3)+txt(0,0,t,ink,20),r),
 person=(x,y,c=gold)=>at(x,y,dot(0,-22,16,c)+ln('M-31 19Q0-24 31 19Z',c,2,c)),
 ticks=(y,total=24)=>rep(total+1,k=>ln(`M${32+456*k/total} ${y}v${k%4?8:16}`,dusk,1.4)),
 mark=(x,y,c)=>at(x,y,ln('M-11 0l7 7 15-16',c||aqua,4)),
 icon=(m,on)=>on?fly(m,0,20):faint(m,.58);
function composition(id,s){
 const i=+s.i||0,j=+s.j||0;
 // Title is also used for automated checks and by screen readers.
 const show=(head,sub,svg,tint=aqua)=>({head,sub,svg,tint});
 switch(id){
 case 'ai':{
  const names=['唤醒','目标','条件','交接','分镜','生成','核验'];
  const frame=Math.min(51,Math.floor(Number(s.time)||[0,12,22,27,32,37,42][i]));
  return show('宣传片 · '+names[i]+'　'+frame+' 秒',['从原型录屏的开场开始。','确认要交付一条宣传片。','制作条件交给下一席。','旧稿是否沿用，仍须本人决定。','定位画面、动作与声音。','录屏只展示生成入口。','生成镜头仍待人工判断是否采用。'][i],
    stroke(44,125,432,slate)+route('M44 125H'+(44+72*i),gold,4)+rep(7,k=>pin(44+k*72,125,k<=i?gold:dusk)+txt(44+k*72,167,names[k],k===i?gold:chalk,20))+fly(letter(44+72*i,66,gold),-25,0)+ticks(198,48),gold)
 }
 case 'h3':{
  const n=Math.min(124,Math.max(1,Math.floor((s.time??[0,61/24,123/24][i])*24+.001)+1)),x=44+432*(n-1)/123;
  return show(['网页','REST','MCP'][j]+' 入口 · 第 '+n+' 帧','样片共 124 帧。游标定位画面，没有触发本机生成。',box(17,52,486,108,'#080f15')+rep(24,k=>box(26+20*k,60,9,6,dusk)+box(26+20*k,144,9,6,dusk))+rep(3,k=>box(38+150*k,75,144,62,k===i?gold:slate)+txt(110+150*k,105,['开场','中间','末帧'][k],k===i?ink:chalk))+ticks(168,40)+ln('M'+x+' 28v172',clay,3)+dot(x,28,8,clay)+txt(260,219,'24 fps   /   768 × 448',chalk),clay)
 }
 case 'brain':
 return show('稿件 '+(i?'C':'B')+' · '+(j?'局部批注':'长期约定'),i?'语气约定带到 C，删除第二段的批注留在 B。':j?'这一处删除只作用于 B。':'改稿时保留原句语气。',at(260,122,box(-162,-87,324,174,'#695040')+box(-154,-80,152,160,i?'#ad9a87':chalk)+box(2,-80,152,160,i?chalk:'#ad9a87')+txt(-76,-50,'稿件 B',ink)+txt(76,-50,'稿件 C',ink)+rep(5,k=>stroke(-128,k*17-15,96,slate)+stroke(30,k*17-15,96,slate))+ln('M-135 2h110',clay,5)+fly(ln('M-112 -91v58l13-8 13 8v-58z',gold,2,'#aa4938'),0,-32)+fly(at(i?146:-5,-91,ln('M-32 0v66l15-13 17 13V0z',aqua,2,'#227672')),i?-150:125,0))+txt(260,231,'红签留稿　绿签随行',chalk,19));
 case 'agent-core':
 return show(i?'交给负责人':'手册内可查',i?'改交稿时间需确认，原期限仍有效。':'先核对项目号，再按版本查交接单。',ln('M99 123H260V53H419M260 123V192H419',slate,3)+route('M99 123H260V'+(i?192:53)+'H419')+node(99,123,i?'申请改期':'查找位置',1,138)+node(408,53,'查交接单',!i,140)+node(408,192,'保留原期',i,140)+pin(260,123)+txt(259,91,'权限',aqua,18)+fly(dot(313,i?192:53,7,gold),-49,0));
 case 'agent-roles':{
 const seats=['总管','产品','营销','销售','内容','小说','研究'],dest=[1,2,3,0,5,4,1][j],piece=['需求背景','产品试用范围','授权沟通条件','确认过的需求','作者授权的选段','作者确认的版本','原始材料出处'][j];
 return show(seats[j]+' → '+seats[dest],(i?'已补入':'还缺')+piece+'，'+(i?'接收席可核对范围。':'任务停在接收席前。'),rep(7,k=>txt(45+71*k,37,seats[k],j===k?gold:dest===k?aqua:dusk,20)+dot(45+71*k,66,6,j===k?gold:dest===k?aqua:slate))+route(`M${45+71*j} 75V103H260V141`,gold)+(i?route(`M260 142V115H${45+71*dest}V75`):ln('M247 118h26',clay,5))+fly(box(135,146,250,69,glass,i?aqua:clay)+txt(260,180,(i?'核对 · ':'缺 · ')+piece,i?aqua:clay)),gold)
 }
 case 'studio':
 return show(['第一场 · 读者先看到信','第二场 · 暗号从何而来','第三场 · 倒查拆信时间'][i],['读者看到了信，人物尚未拆信。','说出暗号，早于他第一次拆信。','可以调整顺序或补充来源，取舍留给作者。'][i],txt(66,91,'读者')+txt(66,180,'人物')+stroke(127,91,330)+stroke(127,180,330)+rep(3,k=>txt(142+k*148,32,['埋线','暗号','拆信'][k],i===k?gold:dusk)+ln(`M${142+k*148} 56v159`,i===k?gold:slate,1,none,'5 6'))+at(142,91,g(letter(0,0),'scale(.66)'))+pin(289,180,clay)+pin(438,180,aqua)+(i?route('M289 175Q363 48 438 175',clay,3)+txt(365,91,'提前？',clay):''));
 case 'manage':{
 const total=[60,35,90][j],live=[2,1,3][j],a=['主线','轮换','储备'];
 return show(total+' 分钟 · '+a[i],i>=live?'这段安排暂时移到待选区。':['校对稿件保留完整的 35 分钟。','轮换可用 25 分钟听一段日语。','还余 30 分钟，可以读新资料。'][i],ticks(62,18)+txt(115,31,'35′')+txt(272,31,'25′')+txt(414,31,'30′')+rep(3,k=>{let x=[32,209,336][k],w=[175,125,151][k],y=k<live?95:166;return fly(box(x,y,w,55,k<live?[aqua,gold,'#cca9dd'][k]:glass,k===i?chalk:slate)+txt(x+w/2,y+28,a[k]+(k<live?'':'待选'),k<live?ink:chalk,19),0,k<live?30:-40)})+ln(`M${32+total*456/90} 56v101`,clay,3))
 }
 case 'review':
 return show(i?'次日 00:05 · 待复测':'当日 23:55 · 封面已交',i?'接回原稿，试着翻到第二页。':'要求是一册能翻阅的书，内页还没交。',leaf(120,115,'封面',gold,-5)+ln('M261 22v188',dusk,2,none,'4 6')+txt(261,224,'午夜',dusk,18)+box(325,39,125,157,ink,dusk)+txt(388,120,i?'试翻页':'内页？',i?aqua:dusk,24)+(i?route('M180 98Q266 53 324 103',gold,4)+fly(pin(322,102),-130,0):''));
 case 'clock':
 return show(i?'06:00 · 已交任务':'02:00 · 空唤醒',i?'交出任务后，还要等待运行回执。':'检查结束，没有到期任务。',at(138,125,dot(0,0,89,glass,slate)+rep(12,k=>at(0,0,ln('M0 -72V-81',gold),30*k))+at(0,0,ln('M0 0V-57',aqua,5),i?180:60)+ln('M0 0V-70',dusk,3)+pin(0,0))+stroke(229,124,49)+rep(3,k=>node(380,53+71*k,['触发',i?'交出任务':'无需执行','等待回执'][k],k===1,159))+txt(138,122+108,i?'06:00':'02:00',aqua,18));
 case 'notes':{
 const t=['平台','访谈','游戏','书店'],alt=(j+1+(j>3?1:0))%4;
 return show('原签 '+(j+1)+' · '+t[j%4],i?'另有'+t[alt]+'旁线，保留原签编号。':'对照已有项目，保留这张原签的出处。',rep(8,k=>at(53+k%4*61,75+88*Math.floor(k/4),box(-25,-31,50,62,j===k?gold:'#8aadae')+txt(0,0,k+1,ink,22),k%2?3:-5))+route(`M${53+j%4*61} ${75+88*Math.floor(j/4)}H296V68H349`,gold)+node(414,68,t[j%4]+'主线',1,139)+(i?route('M296 108V175H349')+node(414,175,t[alt]+'待查',0,139):''))
 }
 case 'study-log':
 return show(['封存 · 初答','封存 · 订正','封存 · 复测缺页'][i],['看例句能认读。','遮住注音后犹豫，主动说出仍待核。','缺少隔天新题，不能从订正推断掌握。'][i],icon(leaf(101,123,'有提示',chalk,-6),i===0)+icon(leaf(260,123,'遮住读音',gold,4),i===1)+box(359,47,120,153,none,i===2?clay:dusk)+ln('M371 63H466V184H371Z',dusk,1,none,'5 4')+txt(420,123,'待查',i===2?clay:dusk)+txt(260,226,'同日　　　　　　　　　隔日',dusk,17));
 case 'models':
 return show(['部署 · 留有样片','量化 · 核规格','适配 · 文件已留存','蒸馏 · 缺少训练记录'][i],['本地推理有可查看的样片。','核对配置和内存，不能据此认定重新训练。','pi-H3 文件是否成功加载仍待查。','缺少训练过程与前后对照，尚不能认定。'][i],at(260,121,rep(4,k=>at(0,0,route('M0 0H95L132 33',k===i?gold:slate),[198,312,135,15][k]))+dot(0,0,43,ink,gold)+txt(0,0,'H3',gold,31))+rep(4,k=>node(k%2?404:116,k>1?204:39,['样片','规格','文件','待证'][k],k===i,135)),gold)
 case 'workflows':
 return show(['图像权重','声音模型','识别模型'][i],['图片工作区引用，视频工作区可能复用。','音乐工作区使用，同名文件还要比对。','转写使用，其他目录的配置尚未试跑。'][i],rep(3,k=>node(99,46+76*k,['图像','声音','识别'][k],k===i,130))+rep(4,k=>node(428,32+60*k,['图片','视频','音乐','转写'][k],k===[0,2,3][i],115))+route(`M164 ${46+i*76}C274 ${46+i*76} 237 ${[32,152,212][i]} 370 ${[32,152,212][i]}`,gold,4)+(i===0?ln('M167 50L370 92',aqua,2,none,'4 5'):''));
 case 'pm':
 return show(['需求 · 找回上次练习','假设 · 位置丢失','验收 · 核对词与音'][i],['离开之前先记下这张词卡。','还缺一次真实离开与返回的操作记录。','返回列表不够，还须检查词条与读音是否对应。'][i],leaf(139,122,'词条 A',chalk,-4)+txt(140,158,'读音 A',ink,18)+route('M205 106Q260 53 317 106')+fly(leaf(379,119,i===2?'词条 A？':i?'位置？':'离开',i===2?gold:'#a0b6bc',5),84,0)+txt(380,155,i===2?'读音 A？':'',ink,18))
 case 'marketing':
 return show(i?'复习者 · 圈出站名':'初学者 · 先看翻译',i?'遮住译文，注意「東京」。无声分镜。':'将下一站与东京对应。无声分镜。',rep(18,k=>box(22+k*27,17,13,8,dusk)+box(22+k*27,221,13,8,dusk))+box(21,35,478,177,'#14212b',slate)+txt(260,92,'次は東京です。',chalk,37)+(i?route('M204 124h77',clay,5)+box(135,149,250,31,slate):txt(260,163,'下一站是东京。',gold,23)),clay);
 case 'sales':
 return show(['人数待核','时间待核','预算待核'][i],['全组使用，还需问清预计席位。','下周演示，尚未确认购买日期。','没有批准金额，保留范围问题。'][i],rep(3,k=>icon(box(32,27+k*69,219,53,chalk)+txt(141,53+k*69,['想给全组用','下周要演示','预算还没定'][k],ink),k===i))+route(`M251 ${53+i*69}Q304 123 329 123`)+node(408,123,['几个人？','演示什么？','何时确认？'][i],1,156));

 case 'marketing-flow':
 return show(i?'示例许可 · 交人复核':'缺联系许可 · 暂停','购买凭据单独保留。'+(i?'仍需核对目的与撤销状态，未发送。':'信件留在门内。'),ln('M29 162H501',slate,4)+box(73,58,112,87,chalk)+txt(129,86,'已购买',ink)+rep(3,k=>stroke(93,106+10*k,73,slate))+at(289,162,ln('M0 0V-33',dusk,13)+at(0,-35,ln('M0 0H156',i?aqua:clay,9),i?-44:0)+pin(0,-35))+fly(letter(i?421:224,i?181:98,gold),i?-130:-26,0)+txt(130,206,'购买记录')+txt(305,207,'许可',i?aqua:clay));
 case 'client-life':
 return show(['首次了解','试用之后','关系结束'][i]+' · 未寄',['尚无后续联系许可。','核对试用问题与允许回复的范围。','缺少再次联系的依据，保留封签。'][i],rep(3,k=>at(92+168*k,143,icon(box(-39,k===i?-90:-36,78,k===i?88:40,slate)+txt(0,k===i?-62:-20,['了解','试用','结束'][k])+letter(0,0,k===i?gold:chalk)+dot(0,2,10,clay),k===i),[8,-4,5][k]))+txt(260,216,'三封信，三种核对条件',chalk,19));
 case 'field-research':
 return show(i?'外部试用 · 记录为空':'内部材料 · 阅读工具',i?'首次使用能否自己找到原页？还没有行为记录。':'样稿数量只说明投入，外部观察另列。',rep(2,k=>at(133+255*k,119,ln('M-99 89H99M-99 -89H99',i===k?gold:dusk)+txt(0,55,k?'外部试用':'内部样稿',i===k?gold:chalk)))+(!i?rep(4,k=>fly(box(65+k*7,76-k*9,119,61,k===3?gold:chalk,slate)+stroke(98+k*7,93-k*9,60,slate),-12,12*k)):'')+ln('M318 50H459V136H318Z',dusk,1,none,'6 6')+txt(389,93,'？',i?gold:dusk,31));
 case 'news':
 return show('旧报 · '+['采集','筛选','整理'][i],['只看封存的采编流程。','查事件发生日与引用出处。','核对摘要范围，不恢复采编。'][i],box(39,16,442,213,chalk)+txt(260,54,'晨　报　　　2026.10',ink,25)+stroke(57,82,403,ink)+rep(3,k=>box(58+k*136,99,125,110,i===k?gold:'#e2dbc9')+txt(121+k*136,128,['采集','出处','后记'][k],ink)+rep(4,r=>stroke(77+k*136,155+11*r,r===3?54:85,slate))),gold);
 case 'chance':
 return show(['观察 · 席位已满','解释 · 名额有限','核对 · 没有订单'][i],['只能确认示例座位已满。','限定免费名额也会出现相同结果。','加入明确费用后，是否还会参加？'][i],rep(12,k=>at(59+54*(k%4),65+58*Math.floor(k/4),box(-17,-17,34,28,gold)+box(-20,13,40,9,gold)))+fly(box(293,40,180,169,ink,i===2?clay:dusk)+txt(383,84,i===1?'免费？':'票价待查',i===1?gold:chalk)+ln('M305 117H459',slate,2,none,'4 6')+txt(382,161,i===2?'订单空白':'付款未知',i===2?clay:dusk),39,0));
 case 'radar':
 return show(['首日 · 原公告','次日 · 两份转载','合并 · 补充试用'][i],['目前只有来源 A。','B 与 C 指向同一原文，仍是一条消息。','转载归并回 A，独立试用另挂。'][i],rep(3,k=>dot(139,123,45+29*k,none,slate))+at(139,123,tilt(ln('M0 0l52-87A101 101 0 0 1 99-20Z',none,0,'#8af4b538'),-54))+dot(139,123,22,aqua)+txt(139,123,'A',ink)+(i===1?rep(2,k=>route('M164 123Q270 '+(k?190:56)+' 371 '+(k?190:56))+node(411,k?190:56,k?'C 转载':'B 转载',0)):i===2?route('M164 123H320',gold)+node(391,123,'独立试用',1,139):txt(367,124,'原始公告',aqua)));
 case 'market-watch':
 return show(i?'同一位置 · 未见入口':'旧页 · 有试用入口',i?'位置可能改变，缺少连续观察。仅回看暂停记录。':'虚构的历史页面，只对照同一区域。',box(61,26,396,196,glass,dusk,10)+rep(3,k=>dot(83+18*k,46,5,dusk))+stroke(64,64,390,dusk)+rep(3,k=>box(90,86+40*k,133,19,slate))+(i?ln('M292 113H425V163H292Z',clay,1,none,'6 5')+txt(358,136,'未见',clay):node(359,137,'试用入口',1,137))+fly(ln('M'+(i?263:442)+' 9V235',aqua,4),i?155:-155,0));
 case 'brief-maker':{
 const cols=['阅读工具','更新记录','一页简报','周末'];
 return show(i?'缺少'+['','研究对象','观察范围','输出内容','触发时机'][i]:'四项齐全 · 未启用',['只检查任务草图。','跟踪什么？','观察哪些变化？','交出什么？','在什么时候检查？'][i],rep(4,k=>at(71+k*126,123,box(-56,-76,112,152,ink,i===k+1?clay:dusk)+txt(0,-47,['对象','范围','输出','时机'][k],dusk)+fly(box(-48,-16,96,68,i===k+1?glass:gold)+txt(0,17,k+1===i?'？':cols[k],k+1===i?clay:ink,20),0,k*14+10))))
 }
 case 'qa-research':
 return show(i?'每周都有读书会？':'书店有地图吗？',i?'地图无法回答频率问题，仍缺活动记录。':'网页原型中能看到地图与门厅。',at(219,122,box(-151,-89,302,178,'#244c52',aqua)+ln('M-83 -89V-23H-150M-43 88V15H29V-88M70 88V-18H151',dusk,3)+route('M-115 61H-17V-46H71V16H99',gold)+pin(99,16)+fly(at(i?186:99,16,dot(0,0,53,'#0b1e2ac9',i?clay:gold)+txt(0,0,i?'频率？':'门厅',i?clay:gold)+ln('M36 38L77 83',gold,9)),i?-90:90,0)));
 case 'process-library':
 return show(['审稿 · 指定版本','章节稿 · 谁在场','场次表 · 何时知情','人物卡 · 缺原文位置'][i],['锁定本次审读问题。','找出当时知道秘密的人。','再往前找首次获知的情节。','装订线停在缺页处，暂不能复原出处。'][i],stroke(55,49,407,slate)+rep(4,k=>at(74+k*124,119,icon(box(-52,-62,104,133,k===0?'#e3b8a7':chalk)+dot(0,-55,4,slate)+ln('M0 -51v-25',gold,3)+txt(0,-13,['人物卡','场次表','章节稿','审稿'][k],ink)+rep(3,r=>stroke(-34,17+10*r,k?68:20,k?slate:clay)),3-i===k)))+route('M448 216H'+(448-i*124),gold,4)+pin(448-i*124,216));
 case 'method-audit':
 return show(['打开 ≠ 实际操作','网址 ≠ 原来位置','减动 · 未测试'][i],['补查打开后能否完成一次操作。','还要核对已展开的层级和选择。','只有静态对照，不能判定功能可用。'][i],box(115,52,341,169,'#21516c',dusk)+fly(box(67,20,339,166,'#94ead921',aqua)+txt(224,55,'原要求',aqua)+txt(222,115,['打开后操作','原位返回','关动效仍可操作'][i],chalk,25),-43,31)+route('M163 144H288',clay)+txt(363,202,['仅页面','仅网址','未测'][i],clay,19));
 case 'quality-check':
 return show(['过程已记录 · 使用待验','首次失败 · 无法打开','返工 · 重新导出后再测'][i],['拿到文件还要亲自翻一页。','停在打开动作，页序尚未验证。','再从打开、翻页到页序逐一检查。'][i],box(99,24,322,164,'#101d2a',dusk,9)+ln('M260 188v21M202 210h116',slate,6)+rep(3,k=>txt(201,62+k*44,['排版','导出','打开'][k])+((k!==2)?mark(324,62+k*44):i===1?ln('M314 141l20 20m0-20l-20 20',clay,4):txt(324,149,'?',gold,24)))+(i===2?route('M350 149Q408 106 356 105',gold):''));
 case 'campus':{
 const a=+s.a||0,b=+s.b||0,r=+s.r||0,choice=['老书店','新租客','再商量'],why=['租金与修缮','免费读书会','等待的代价','原有约定'][r];
 return show('租约 · '+['门厅','架前','架背','讨论桌','对照','归架'][i],[ '先在门厅读完双方的条件。','初选「'+choice[a]+'」，再读优先续租条款。',['房东的来信','街坊的便笺','新租客的回信'][a]+'改变了哪些条件？','你在比较「'+why+'」。','从「'+choice[a]+'」到「'+choice[b]+'」，依据是'+why+'。','归架的批注仍指向'+why+'。'][i],rep(2,k=>box(114,70+67*k,173,32,'#634630',gold)+rep(10,u=>box(120+16*u,76+67*k,11,20,[clay,gold,slate][u%3])))+dot(395,121,52,'#69482f',gold)+txt(395,121,'讨论桌')+ln('M63 121H310V37H68V199H314L394 169',slate,2,none,'4 6')+rep(4,k=>pin([63,209,209,395][k],[121,121,37,169][k],Math.min(3,i)===k?gold:dusk))+txt(208,215,'借阅与讨论 · 示意路线',chalk,18),gold)
 }
 case 'bugs':
 return show('第 '+(j+1)+' 日 · '+['看见','想问','感受','回应'][i],['空白日记，只记观察到的动作。','和上次观察到的有什么不同？','哪一点最意外？','先保留孩子的描述。'][i],rep(15,k=>at(41+k*31,194,box(-10,0,20,18,k===j?gold:slate)))+ln('M36 166Q181-39 333 54Q219 194 36 166Z',aqua,2,'#336952')+route('M26 171L322 58',aqua)+at(213,101,dot(0,0,25,clay,ink)+dot(0,-22,10,ink)+ln('M0-14V25',ink)+rep(4,k=>dot(k%2?11:-11,k<2?-7:9,4,ink)),54)+txt(414,87,'第 '+(j+1)+' 日',gold,25)+txt(414,128,'观察留白',chalk));
 case 'leader':
 return show(['相识','分工','调整'][i]+' · '+(j?'移近':'原位'),['距离应由谁决定？','谁可以更改原约定？','哪些变化需要再确认？'][i],dot(150,117,95,none,slate)+fly(dot(j?283:373,117,95,none,dusk)+person(j?283:373,117,aqua),j?75:-75,0)+person(150,117)+ln('M214 34V208',gold,1.5,none,'6 4')+txt(260,228,'靠近仍须确认',chalk,18));
 case 'shop':
 return show(['中断阅读','哪一行？','页边夹 · 用途草图'][i],['合上书以后能找到这一页吗？','页码没有留下行位。','纸夹标出一行，是否压伤纸张仍待试验。'][i],box(45,21,415,199,chalk)+ln('M253 21V220',slate,2)+rep(11,k=>stroke(68,49+13*k,157,slate)+stroke(276,49+13*k,k===9?96:151,k===5&&i===2?clay:slate))+txt(392,202,'24',ink,17)+(i===1?dot(397,113,38,none,clay)+txt(397,114,'？',clay,32):i===2?fly(ln('M485 89h-16l-33 25 33 23h16Z',ink,2,clay),50,0):''));
 case 'cardsbiz':
 return show((i?'互动测试':'生日折卡')+' · '+['输入','内容','样稿'][j],(i?['雨天想去哪里？','选书店或美术馆。','对照两个选择的反馈，不能推断人格。']:['保留称呼位置。','放入同一份表单的共同回忆。','核对回忆和收件人是否对应。'])[j],rep(3,k=>icon(leaf(104+k*157,122,(i?['情境题','两个选择','反馈页']:['称呼','共同回忆','生日卡'])[k],[chalk,gold,'#e1c1a7'][k],i?[2,-4,4][k]:[7,2,-6][k]),j===k)));
 case 'bookplans':
 return show(i?'拟议 · 一周后回看':'已有应用 · 三词练习',i?'仍缺一周后主动回来整理的使用记录。':'抽出三个词，写下它们之间的关联。',rep(3,k=>node([102,256,406][k],[92,44,108][k],['云','邮筒','岛屿'][k],!i,115))+route('M133 112Q221 207 260 72L360 113')+(i?fly(box(145,162,232,55,none,gold)+txt(261,188,'回看记录待补',gold),0,32):dot(260,190,5,aqua)));
 case 'robot':
 return show((i?'记忆开':'记忆关')+' · '+(j?'独立服务':'整机内置'),(i?'提及上次的游记。':'先问想读的类别。')+(j?'跨设备授权待查。':'核对本机保存范围。'),at(132,118,box(-77,-58,154,120,slate,aqua,32)+box(-58,-35,116,62,ink,aqua,22)+dot(-25,-5,7,aqua)+dot(25,-5,7,aqua)+ln('M-13 8q13 10 26 0',aqua)+ln('M0 -58v-17',gold,3)+pin(0,-75))+rep(3,k=>node(370,49+k*72,[i?'记得游记':'没有偏好','温和语气',j?'跨设备':'本机'][k],k===0&&i,158))+route('M208 118H290'));
 case 'mentor':
 return show(['先听一句','给出计划','确认本意','尊重结束'][i],['忙了一周，只想空出一个晚上。','对方还没有决定怎么做。','对方确认想自己做主。','停在这里，不替对方安排行动。'][i],person(93,115,gold)+person(427,115,aqua)+fly(box(155,30,227,62,glass,gold,25)+txt(270,61,'想空出一个晚上',gold),-26,0)+(i?fly(box(137,142,229,62,glass,aqua,25)+txt(251,173,['','替你安排？','自己做主？','先停在这里。'][i],aqua),31,0):''));

 case 'meaning':
 return show(['信 · 现代字形','信 · 个人解释','信 · 访谈问题'][i],['古文字出处另查。','把信暂时解释为对约定有回应。','上次发现不能按时交付时，谁通知了谁？'][i],box(60,42,158,158,'#903e32',gold,13)+box(70,52,138,138,none,chalk,8)+txt(139,119,'信',chalk,105)+route('M219 123H283',gold)+rep(3,k=>icon(txt(385,56+68*k,['字源待查','履行约定','行为记录？'][k],i===k?gold:chalk,24),i===k)),gold);
 case 'culture':{
 const label=['守信','分享','诚实'][i],subject=['制度','故事','行为'][j];
 return show(label+' × '+subject,'找相反线索，例如'+['延期却未通知','经验没有传开','只保留成功案例'][i]+'。这里只演示选格。',rep(3,k=>txt(204+k*107,36,['制度','故事','行为'][k],k===j?gold:chalk)+txt(89,81+k*52,['守信','分享','诚实'][k],k===i?gold:chalk))+rep(9,k=>box(155+107*(k%3),60+52*Math.floor(k/3),98,42,k===i*3+j?gold:(Math.floor(k/3)===i||k%3===j?slate:glass),slate))+txt(204+107*j,82+52*i,'？',ink,26))
 }
 case 'resilience':
 return show(['桥面 · 两处依赖','缺少需求单','缺交付权限'][i],['谁确认需求，谁有权交付？','停在接收，先核对委托版本。','可制作，交付前仍须授权。'][i],ln('M15 120H505M88 82V197M432 82V197',slate,6)+rep(2,k=>at(88+k*172,120,ln('M0-39Q86 29 172-39',dusk,3)+at(0,0,box(0,-8,172,16,k===i-1?clay:gold),k===i-1?26:0)))+rep(3,k=>txt(88+172*k,37,['接收','制作','交付'][k]))+fly(pin([432,88,260][i],111),-54,0)+ln('M12 217q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0',aqua));
 case 'routes':
 return show('图文与活动 · 比'+['投入','协作','前提'][i],['校对用时与场地占用分开记。','插图合作与现场带领需要不同伙伴。','素材授权与场地可用性分别核实。'][i],at(260,210,rep(26,k=>at(0,0,ln('M0 0V-162',k===6||k===19?gold:slate,k===6||k===19?6:1.5),-72+5.76*k))+dot(0,0,13,gold))+node(93,56,['校对','插图','授权'][i],1,123)+node(427,56,['场地','带领','排期'][i],1,123)+txt(261,139,'26 选 2',chalk,20),gold);
 case 'ecom':
 return show('历史研究 · '+['开店','维护','供货'][i],['同一商品，准备路径分别检查。','只列维护事项，不估算金额。','两边都缺供货凭据，研究暂停。'][i],rep(2,k=>at(134+251*k,133,box(-94,-58,188,136,ink,dusk)+rep(7,n=>box(-103+n*29,-68,30,40,n%2?chalk:k?aqua:gold,ink,6))+txt(0,-96,k?'淘宝':'独立站')+txt(0,17,(k?['上架条件','商品更新','供货待查']:['页面准备','站点维护','供货待查'])[i],i===2?clay:chalk)+stroke(-65,46,130,dusk))));
 case 'pitch':
 return show(['短片','动画','游戏'][i]+(j?' · 追加修改':' · 原工序'),j?['重剪后核对相邻剪点。','动作调整后复查前后镜头。','玩法改变后重新测试操作。'][i]:'未填单价和工时，色块只表示范围。',rep(3,k=>txt(75,53+k*68,['短片','动画','游戏'][k],i===k?gold:dusk)+rep(6,u=>box(146+u*55,34+k*68,47,40,k===i?(j&&[u===2||u===3,u>=2&&u<=4,u>=1][k]?clay:gold):slate)))+(j?route(`M197 ${79+i*68}h241`,clay):''),clay);
 case 'business-choice':
 return show((j?'定制':'标准')+' · '+['需求待核','仅有一次','撤去需求'][i],i===2?'回到这个困扰是否存在。':i?'不能由一次需要推出重复需求。':j?'确认单次交付范围。':'先核对同规格能否满足需求。',rep(3,k=>ln(`M49 123H174Q232 123 270 ${48+75*k}H343`,slate,3)+node(410,48+75*k,['小范围验证','调整','暂停'][k],i===k,144))+route(`M49 123H174Q232 123 270 ${48+75*i}H340`,gold,4)+pin(49,123)+txt(121,86,j?'定制品':'标准品',aqua));
 case 'strategy-studio':
 return show((i?'缺场地':'三项资源')+(j?' · 试验计划':' · 方案比较'),(i?'到场活动暂缓。':'到场活动具备示例条件。')+'线上阅读仍待验证。',rep(2,k=>at(143+233*k,145,box(-103,-60,206,125,glass,i&&k===0?clay:dusk)+txt(0,-31,k?'线上阅读':'到场活动')+rep(3-k,u=>dot(-55+56*u+26*k,23,22,i&&u===2?ink:gold,dusk)+txt(-55+56*u+26*k,23,i&&u===2?'×':['人','书','场'][u],i&&u===2?clay:ink))+((!i||k)&&j?pin(0,-91):'')))+stroke(138,55,242,slate));
 case 'business':
 return show(i?'没有购买安排':'假设组织者付款',i?'参与仍然存在，物料仍有消耗。':'组织者承担活动费，读者参与。',person(110,99)+person(410,99,aqua)+txt(110,151,'读者')+txt(410,151,'组织者')+route('M135 75Q260-9 390 75',gold)+txt(260,70,'参与',gold)+(!i?route('M378 116Q260 209 145 115'):'')+dot(260,151,25,i?clay:aqua)+txt(260,151,i?'×':'¥',ink,26)+txt(260,215,'物料成本另计',dusk,19));
 case 'business-cases':
 return show(['个人复购 · 示例','团体采购 · 反例','未知用户 · 待证'][i],['个人选择不能代表其他人。','使用者未必有采购权限。','缺少材料，不能归为失败。'][i],rep(3,k=>at(96+k*164,100,icon(box(-69,-39,138,78,i===k?gold:chalk)+txt(0,0,['用了','就会','再次购买'][k],ink,25),k===i),[-6,3,-4][k]))+(i===1?route('M197 115L327 87',clay,6):'')+txt(260,195,['范围限个人','采购权归谁？','未观察'][i],i?clay:aqua,24));
 case 'product-chain':
 return show((j?'按先后看':'按组合看')+' · '+['答疑','练习纸','示范课'][i],j?'先上示范课，再用练习纸，后续答疑可选。':'三项也可以组合，实际交付需另核对。',(j?route('M50 167H260L444 75',gold):box(133,18,254,212,none,dusk))+rep(3,k=>at(j?418-158*k:260,j?(k?167:75):63+61*k,fly(box(j?-71:-102,-25,j?142:204,50,k===i?gold:slate)+txt(0,0,['答疑','练习纸','示范课'][k],k===i?ink:chalk),j?(k-1)*60:0,k*8))));
 case 'newsector':
 return show(['问题 01 · 谁在用','材料 01 · 区分来源','比较 · 仍缺行为记录'][i],['让问题跟着材料走。','分开实际使用者和宣传对象。','两个出处不足以替代使用记录。'][i],rep(3,k=>at(91+k*169,115-(i===k?17:0),icon(ln('M-71 65V-60H-23L-9 -45H72V65Z',dusk,1.5,k===i?gold:slate)+txt(0,8,['问题','资料','比较'][k],k===i?ink:chalk,23),k===i)))+txt(260,218,'01　谁在使用？',gold));
 case 'workshop':
 return show('同一张签 · '+['产品','推广','沟通'][i],['能否再次定位原来的页码？','先验证，再演示从书架到原页。','找不到的是书名，还是那一页？'][i],rep(3,k=>box(29+k*164,99,131,99,k===i?slate:glass,dusk)+txt(94+k*164,169,['产品','推广','沟通'][k]))+fly(at(94+164*i,87,box(-65,-43,130,86,gold)+txt(0,0,'哪一页？',ink),-6),-53,0)+txt(260,225,'找不到昨天读到哪儿',chalk,18));
 case 'acquisition':
 return show(['远处','中段','近处'][i]+' · '+(j?'用途说明':'品类招牌'),i===2?'还缺首次使用演示与访客反馈。':j?'能说出离开后怎样回来吗？':'能认出这属于哪一类工具吗？',rep(8,k=>ln(`M${20+k*69} 232L260 93`,slate,1.2))+at(260,96,g(box(-164,-51,328,102,ink,gold)+txt(0,0,j?'回到上次读的页':'阅读工具',gold,30)+ln('M-145 52V128M145 52V128',gold,4),'scale('+[.6,.82,1.12][i]+')')),gold);
 case 'consulting-flow':
 return show(['先听困扰','跳过确认','回去复述','假设已确认'][i],['哪些资料需要整理？','用途尚未明确，费用无从讨论。','下次改稿时要立即找回旧版本吗？','只讨论交付范围，无实际报价。'][i],stroke(61,163,393,slate)+rep(4,k=>pin(66+129*k,163,k<=[0,0,1,2][i]?gold:dusk)+txt(66+129*k,201,['困扰','复述','确认','范围'][k]))+(i===1?route('M66 153Q258-86 453 152',clay,4)+txt(260,87,'费用？',clay):fly(letter(66+129*[0,0,1,2][i],89,gold),-37,0)));
 case 'customer-view':
 return show(['同看入口','首次分歧 · 书名','模拟访客停住'][i],['双方都认出“继续阅读”。','继续的是哪本书？','先补书名页码，尚待真人复测。'][i],rep(2,k=>txt(79,74+k*89,k?'访客':'设计者')+ln('M148 '+(74+k*89)+'h300',slate,3)+route('M148 '+(74+k*89)+'h'+(k?Math.min(1,i):i)*149,k?clay:aqua,5)+pin(148+(k?Math.min(1,i):i)*149,74+k*89,k?clay:aqua))+rep(3,k=>txt(148+149*k,34,['继续','书名','原页'][k],dusk,19))+(i?txt(303,207,'哪一本？',clay):''));
 }
}
window.Tide14C=function({id,state={},stage,visual,copy,section,mode}){
 if(id==='campus')visual.followEntry?.([0,1,1,2,2,1][state.i||0]);
 const data=composition(id,state);
 if(!data)return;
 const {head,sub,svg,tint}=data;
 section.dataset.readout=head+' · '+sub;
 const direct=mode==='diagram',keep=['ai','h3','campus'].includes(id);
 let plate=visual.querySelector('.c14Panel');
 if(!plate){
   if(direct)visual.replaceChildren();
   visual.classList.add('c14View',direct?'c14Wide':keep?'c14Media':'c14Spread');
   plate=document.createElement('div');
   plate.className='c14Panel';
   plate.innerHTML='<div class="c14Surface"></div><div class="c14Status"><b></b><span></span></div><button class="c14Next" type="button"></button>';
   if(keep)visual.append(plate);else visual.prepend(plate);
   const button=plate.querySelector('button');
   button.addEventListener('click',()=>{
     const target=stage.querySelector('button[data-act],button.sc-primary');
     if(id==='campus'||!target){stage.scrollIntoView({block:'center',behavior:'instant'});return}
     const drawer=stage.closest('#drawer'),y=drawer?.scrollTop||0;
     const lock=button.getBoundingClientRect().top;
     target.click();
     if(!button.isConnected)return;
     button.focus({preventScroll:true});
     if(drawer){drawer.scrollTop=y;drawer.scrollTop+=button.getBoundingClientRect().top-lock}
   });
 }
 plate.style.setProperty('--c14ink',tint);
 const next=plate.querySelector('.c14Next');
 const action=stage.querySelector('button[data-act],button.sc-primary');
 next.textContent=id==='campus'||!action?'回到上方场景 ↑':action.innerText.trim()+' →';
 const label=plate.querySelector('b');
 label.textContent=head;
 plate.querySelector('span').textContent=sub;
 const surface=plate.querySelector('.c14Surface');
 if(surface._art!==svg){
   surface.innerHTML=`<svg viewBox="0 0 520 246" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${head}">${svg}</svg>`;
   surface._art=svg
 }
};
})();
