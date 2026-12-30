// Interactive exhibits. All media paths refer to the existing public collection.
(()=>{
'use strict';
const ids='kanji cards verbs train listen listen-pair linggan travel mirror newsreader music demos earth songlab film souls isolated weiping ten ferry glyphfilm sword essay life door virtual channel filmideas short shot-continuity animate mvwork games light fold town catgame thaw decision couple quest table murder mechanic portfolio n5 bound fashion style dictionary fabric oc cat daily logo star screen'.split(' ');
const safe=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pic=(src,alt='',cl='')=>`<img alt="${safe(alt)}" src="${safe(src)}" class="${cl}" draggable="false">`;
const svg=(body,w=380,h=172)=>`<svg viewBox="0 0 ${w} ${h}" fill="none" aria-hidden="true" class="sa-svg" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const trail=(d,color='#fed293',dash=false)=>`<path class="sa-trace" d="${d}" stroke="${color}" stroke-width="2" stroke-linecap="round" ${dash?'stroke-dasharray="4 6"':''}/>`;
const dot=(x,y,r=6,c='#f7d896')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const tag=t=>`<span class="sa-tag">${t}</span>`;
const pane=(title,body='',cl='')=>`<div class="sa-pane ${cl}">${tag(title)}<div class="sa-display">${body}</div></div>`;
const line=t=>`<div class="sa-note" aria-live="polite">${t}</div>`;
const big=t=>`<strong class="sa-big">${t}</strong>`;
const row=(...items)=>`<div class="sa-row">${items.join('')}</div>`;
const pad=t=>String(t).padStart(2,'0');
const fig=(x,y,shade='#cef3f3',size=1)=>`<g transform="translate(${x},${y}) scale(${size})">${dot(0,-22,9,shade)}<path d="M-23 20 Q-23 -10 0 -10 T23 20" fill="${shade}"/></g>`;
const link=(to,text,external=false)=>`<a class="sa-link" href="${to}" ${external?'target="_blank" rel="noopener noreferrer"':''}>${text} ↗</a>`;
const wrap=(cl,m)=>`<div class="${cl}">${m}</div>`;
const panel=(visual,controls,cl='')=>wrap('sa-pair '+cl,wrap('a-plate',visual)+wrap('a-info',controls));
const marker=(t,cl='')=>`<span class="a-label ${cl}">${t}</span>`;
const rule=(n,idx)=>wrap('a-track',Array.from({length:n},(_,i)=>`<i style="--step:${i}" class="${i<=idx?'hit':''}"></i>`).join(''));
const mobileSrc={listen:3,train:3};
let lookPromise;
function wardrobe(){
 if(!lookPromise)lookPromise=new Promise(resolve=>{
  if(typeof looks!=='undefined'&&Array.isArray(looks)){resolve(looks);return}
  const script=document.createElement('script');
  script.src='looks.js';
  script.onload=()=>resolve(typeof looks==='undefined'?null:looks);
  script.onerror=()=>resolve(null);
  document.head.append(script);
 });
 return lookPromise
}
function render({id,x,root,state,save}){
 let s={...state},events=[],disposing=[],dead=false;
 const q=sel=>root.querySelector(sel);
 const release=()=>{disposing.splice(0).forEach(fn=>fn());root.querySelectorAll('video,audio').forEach(v=>{v.ontimeupdate=v.onpause=v.onerror=v.onloadedmetadata=v.onplaying=null;v.pause()})};
 root.classList.add('sa','sa-'+id);
 function btn(name,action,selected=false,cl='',label=''){
   const i=events.push(action)-1;
   return `<button type="button" data-sa="${i}" ${selected?'aria-pressed="true"':''} ${label?'aria-label="'+safe(label)+'"':''} class="sa-b ${cl}">${name}</button>`;
 }
 const remember=o=>{s={...s,...o};save({...s})};
 const go=o=>{remember(o);paint()};
 function display(html,cl=''){
   const count=mobileSrc[id];
   const ix=Number(s.i||0);
   // The neighbouring screenshot gallery is the source of record. A still
   // showing 日 beside a live exercise on 生 suggests a false reading pair.
   if(['kanji','cards','verbs'].includes(id)){
     const scope=wrap('a-scope',marker('独立示例')+tag('原应用界面见下方实拍'));
     html=wrap('a-exercise',scope+wrap('a-task',html));
   }
   if(count){
     const at=id==='listen'?s.j||0:ix;
     const screen=pic('media/'+id+'-'+(at%count+1)+'.webp','原应用界面留样');
     const compare=pic('media/'+id+'-'+((at+1)%count+1)+'.webp','另一处原型画面');
     html=wrap('a-device',wrap('a-phones',wrap('a-ghost',compare)+wrap('a-front',screen)+marker('原应用界面'))+wrap('a-task',marker('独立示例')+html));
   }
   root.innerHTML=`<div class="sa-box ${cl}" data-scene="${ix}" data-layer="${Number(s.j||0)}">${html}</div>`;
   const b=q('button:not([aria-pressed=true])')||q('button');
   if(b)b.dataset.act='';
   if(id==='verbs'){
     const cover=q('.sa-hide');
     if(cover){
       let sx,sy;
       const reset=()=>{sx=undefined;cover.style.translate=''};
       cover.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;cover.setPointerCapture(e.pointerId)};
       cover.onpointermove=e=>{if(sx!=null)cover.style.translate=Math.max(-60,Math.min(60,e.clientX-sx))+'px'};
       cover.onpointercancel=reset;
       cover.onpointerup=e=>{
         if(sx!=null&&Math.abs(e.clientX-sx)>22&&Math.abs(e.clientX-sx)>Math.abs(e.clientY-sy))go({see:true});
         else reset();
       };
     }
   }
   root.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{const node=document.createElement('span');node.className='sa-lost';node.textContent=im.alt||'画面未载入';im.replaceWith(node)}));
 }
 function choose(labels,k='i'){
   const i=s[k]||0;
   return row(...labels.map((t,j)=>btn(t,()=>go({[k]:j}),i===j)));
 }
 const tap=e=>{
   const el=e.target.closest('button[data-sa]');if(!el||!root.contains(el))return;
   const n=Number(el.dataset.sa);
   events[n]?.();
   if(!el.isConnected&&root.isConnected) (q(`button[data-sa="${n}"]`)||q('[data-act]'))?.focus({preventScroll:true});
 };
 root.addEventListener('click',tap);
 // Only the shared catalogues have a direct one-to-one correspondence.
 // A selection is a request to browse, never a request to start a recording.
 const musicEntries=id==='music'?(window.ArchiveData?.works||[]).filter(w=>w.orig==='music'):[];
 const selectEntry=event=>{
   const index=event.detail?.index;
   if(dead||!Number.isInteger(index)||index<0)return;
   if(id==='music'){
     if(!musicEntries[index]||index===(s.i||0))return;
     go({i:index,t:0,playing:false});
   }else if(id==='film'||id==='souls'){
     if(index>=(id==='film'?13:2)||index===(s.i||0))return;
     // Keep the filter if this item is already part of the reel.
     const item=(window.ArchiveData?.works||[]).filter(w=>w.orig==='film')[index];
     const keep=[...root.querySelectorAll('.sa-reel img')].some(el=>el.getAttribute('src')===item?.img);
     go({i:index,j:keep?s.j||0:0});
   }else if(id==='games'){
     if(index<3&&index!==(s.i||0))go({i:index,j:0,t:null});
   }else if(id==='fashion'&&index<228){
     // The browsed piece and the two pinned for comparison are independent.
     const set=Math.floor(index/3);
     const viewed=q('.a-hanger .sa-tag')?.textContent.match(/\d{3}/)?.[0];
     const previous=viewed?Number(viewed)-1:s.set||0;
     const pins=s.pins||(s.lock||[]).map(n=>previous*3+n);
     const lock=pins.filter(v=>Math.floor(v/3)===set).map(v=>v%3);
     go({set,j:index%3,occ:0,pins,lock,activeLook:index,zoom:false});
   }
 };
 root.addEventListener('tide-select-entry',selectEntry);
 let start;
 const touch=e=>start=e.touches[0];
 root.addEventListener('touchstart',touch,{passive:true});
 const endTouch=e=>{
   if(!start||!['cards','star'].includes(id))return;
   const dx=e.changedTouches[0].clientX-start.clientX;
   if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY))go({i:((s.i||0)+(dx<0?1:2))%3,flip:false});
 };
 root.addEventListener('touchend',endTouch,{passive:true});
 const range=(title,key,min,max,val,change)=>{const control=q('input[type=range]');control.setAttribute('aria-label',title);control.min=min;control.max=max;control.value=val;control.oninput=()=>{remember({[key]:Number(control.value)});change(+control.value)};change(val)};
 function paint(){
   if(dead)return;
   release();events=[];
   const i=s.i||0,j=s.j||0,k=s.k||0;
   const next=(arr,key='i')=>btn(arr[s[key]||0],()=>go({[key]:((s[key]||0)+1)%arr.length}));
   const plate=(title,desc)=>`<div class="sa-title">${title}</div>${desc?line(desc):''}`;
   if(id==='kanji'){
     const words=['学生','生まれる','生ビール'],reads=['せい','う','なま'],kana=['がくせい','うまれる','なまビール'],mean=['学生','出生','生啤酒'];
     display(`<div class="sa-pair"><div class="sa-vocab">${tag('一字三读')}<div class="sa-cross">生<sup class="a-read">${reads[i]}</sup></div>${tag('用例 '+(i+1)+' / 3')}</div>
     <div>${tag('读音随语境变化')}${big(words[i].replace('生','<em>生</em>'))}${line(kana[i]+'　·　'+mean[i])}${rule(3,i)}${choose(words)}</div></div>`,'sa-paper');return;
   }
   if(id==='cards'||id==='star'){
     const words=[['海','うみ','大海','media/sea-s.webp'],['星','ほし','星星','sea/stars.webp'],['船','ふね','船','sea/bow-s.webp']],w=words[i],grade=s.g||{};
     const star=id==='star';
     display(`${star?wrap('a-sky',pic(s.night?'sea/stars-s.webp':'media/sea-s.webp')):''}${tag(star?'界面试验　/　滑动切换词卡':'图像记忆　/　自编演示词组')}
     <div class="sa-memory">${btn(pic(w[3],w[0])+`<span>${s.flip?w[1]+'　'+w[2]:w[0]}</span>`,()=>go({flip:!s.flip}),false,'sa-flip',s.flip?'返回正面':'翻面看读音')}${star?`<b class="sa-star" aria-hidden="true"><i>★</i><small>••</small></b>`:''}</div>
     ${row(btn(s.flip?'看正面':'翻卡',()=>go({flip:!s.flip})),...(star?[btn(s.night?'切回日间':'试试夜间',()=>go({night:!s.night}))]:['再练','记得','跳过'].map(t=>btn(t,()=>go({g:{...grade,[i]:t},i:(i+1)%3,flip:false})))),btn('下一张 →',()=>go({i:(i+1)%3,flip:false})))}
     ${line(star?(s.night?'夜间':'日间')+'　/　'+(i+1)+'　星星停在卡面外侧，中央留给文字。':words.map((w,z)=>w[0]+' · '+(grade[z]||'未评')).join('　'))}`,star?(s.night?'sa-violet a-night':'sa-radio a-day'):'sa-paper');return;
   }
   if(id==='verbs'){
     const [a,b,c,d]=[['読みます','読む','よむ','读'],['食べます','食べる','たべる','吃'],['出ます','出る','でる','出去']][i];
     const face=(t,n,reveal)=>pane(t,reveal?big(n):'<span class="sa-hide">先想一想</span>');
     display(`${tag('双面回忆　/　先说答案，再拖开遮条或点揭开')}<div class="sa-split">${face('礼貌形',a,!s.reverse||s.see)}${face('辞书形',b,s.reverse||s.see)}</div>${line(s.see?c+'　·　'+d:'用已知的一边，说出另一种形式。')}${row(btn(s.see?'遮住答案':'揭开答案',()=>go({see:!s.see})),btn('反向复问',()=>go({reverse:!s.reverse,see:false})),btn('换一词',()=>go({i:(i+1)%3,see:false})))}`,'sa-paper');return;
   }
   if(id==='train'||id==='n5'){
      const exam=id==='n5';
      const [prompt,stem,options,answer,detail]=exam?[['毎朝、七時（　）起きます。','',['に','を','で'],0,'「七時」是起床的具体时刻，用 に。'],['駅（　）新聞を買います。','',['へ','で','と'],1,'买报纸的动作发生在车站，用 で。']][i]:
      [['動詞　·　書く → て形','書',['って','いて','して'],1,'書く 的词尾 く 变为 いて。'],['い形容詞　·　寒い → 过去式','寒',['いでした','かった','くて'],1,'去掉 い，接 かった。']][i];
      const labels=exam?['卷 A · 67 题','卷 B · 91 题']:['动词','形容词'],selected=s.choice,miss=s.miss||{};
      display(tag(exam?'原卷规模　/　以下为单独自编的例题':'拼合词尾　/　自编练习')+row(...labels.map((n,z)=>btn(n,()=>go({i:z,choice:null}),z===i)))+pane(exam?'助词填空':'保留词干，选出右侧缺少的词尾',plate(prompt)+(!exam?big('<span class="sa-stem">'+stem+'</span><em class="sa-ending">'+(options[selected]||'？')+'</em>'):''))+row(...options.map((opt,z)=>btn(opt,()=>go({choice:z,miss:z===answer?miss:{...miss,[i]:1}}),z===selected)))+line((selected==null?'选一个答案':(selected===answer?'✓ 选对了。':'再想一想。')+detail)+(!exam&&Object.keys(miss).length?'　回看 · '+Object.keys(miss).map(z=>labels[z]).join('、'):'')),'sa-paper');return;
   }
   if(id==='listen'){
     const seq=i?['04','05','06']:['01','02','03'],first=s.a||0,last=s.b??2,pos=Math.min(Math.max(j,first),last),skip=s.sk||{},order=seq.filter((v,z)=>z>=first&&z<=last&&!skip[v]);
     const words=[['海','うみ','大海'],['帆','ほ','船帆'],['港','みなと','港口'],['本棚','ほんだな','书架'],['手紙','てがみ','信'],['窓','まど','窗户']];
     const word=words[(i?3:0)+pos];
     display(`${tag('选段复听　/　自编两组词 · 不含教材录音')}
     <div class="sa-machine" style="--cursor:${(pos+.5)*100/3}%">${big(word[0])}${tag('词 '+seq[pos]+'　 /　'+word[1]+'　·　'+word[2])}<div class="sa-bars">${Array.from({length:39},(_,z)=>`<i style="height:${20+(z*29%77)}%;opacity:${Math.floor(z/13)===pos?1:0.19}"></i>`).join('')}</div>
     ${row(...seq.map((v,z)=>btn((skip[v]?'跳过 · ':'')+v,()=>go({j:z,a:Math.min(first,z),b:Math.max(last,z)}),pos===z)))}</div>
     <div class="hearIt"></div>${row(btn('下一词 ↻',()=>{const z=order.find(t=>t>seq[pos])||order[0];go(z?{j:seq.indexOf(z),loop:(s.loop||0)+1}:{sk:{}})}),btn('从此开始',()=>go({a:pos})),btn('到此结束',()=>go({b:pos})),btn(skip[seq[pos]]?'取消跳过':'标记跳过',()=>go({sk:{...skip,[seq[pos]]:!skip[seq[pos]]}})),btn('换组',()=>go({i:1-i,j:0,a:0,b:2})))}
     ${line('复听顺序　'+(order.join(' → ')||'本段已全跳过，按下一词重置')+'　·　断点 '+seq[pos]+'　·　步进 '+(s.loop||0))}`,'sa-radio');
     const host=q('.hearIt');
     const voice=()=>window.speechSynthesis?.getVoices().find(v=>v.localService&&/^ja[-_]/i.test(v.lang));
     function reader(){
       const v=voice();
       host.replaceChildren();if(!v){host.textContent='本机暂无日语语音，仍可练习选段、跳过和恢复。';return}
       const b=document.createElement('button');b.className='sa-b';b.textContent='▷　用本机日语语音朗读';
       b.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word[1]);u.lang='ja-JP';u.voice=v;u.rate=.86;u.onstart=()=>b.textContent='朗读中　'+word[1];u.onend=()=>b.textContent='再听一次　↻';u.onerror=()=>b.textContent=word[1]+'　·　朗读不可用';speechSynthesis.speak(u)};
       host.append(b)
     }
     reader();window.speechSynthesis?.addEventListener('voiceschanged',reader);
     disposing.push(()=>{window.speechSynthesis?.removeEventListener('voiceschanged',reader);if(window.speechSynthesis?.speaking)speechSynthesis.cancel()});return;
   }
   if(id==='listen-pair'){
     const jp=i?['朝（あさ）','船（ふね）','風（かぜ）']:['朝、港に着きました。','白い船が見えます。','風が強くなりました。'];
     const cn=i?['早晨','船','风']:['早上到了港口。','可以看见一艘白船。','风变大了。'];
     display(tag('自编对照练习　/　不含教材音源')+choose(['课文','词汇'])+`<div class="sa-dual">${Array.from({length:3},(_,z)=>btn(`<b>${pad(z+1)}</b><span>${j===1?'—':jp[z]}</span><span>${j===0?'—':cn[z]}</span>`,()=>go({k:z}),k===z)).join('')}</div>`+choose(['仅日文','仅中文','逐句对照'],'j')+line('已定位到'+(i?'词条':'句子')+' '+pad(k+1)+'，切换语言时位置不变。'),'sa-paper');return;
   }
   if(id==='linggan'){
     const sets=[['船票','橡皮','昨天'],['大海','灯塔','风筝'],['玻璃','信封','回声']];
     display(wrap('a-lamp',pic('media/linggan-scene.webp')+pic('media/linggan-mid.webp')+pic('media/linggan-near.webp'))+tag('联想实验　/　临时示例')+`<div class="sa-slip">${sets[i].map((t,z)=>`<b style="--r:${(z-1)*9}deg">${s.open?t:'？'}</b>`).join('')}</div>`+row(btn(s.open?'再抽一次':'抽三枚词签',()=>go({open:true,i:s.open?(i+1)%3:i})),...(s.open?[btn('暂存题面',()=>go({file:i}))]:[]),...(s.file!=null?[btn('找回题面',()=>go({open:true,i:s.file}))]:[]))+line(s.file!=null?'暂存 · '+sets[s.file].join(' ／ ')+'。独立页不会自动带入，可在下方复制词签。':'抽一组词，给自己五分钟把它们连成一个故事。')+link('linggan/index.html','进入灵感 · 计时与写作'),'sa-rust');return;
   }
   if(id==='travel'||id==='portfolio'||id==='filmideas'){
     const [title,paths,opts,notes,bg]=({
       travel:['旅行愿望　·　参考路线示意',[['清晨 · 港口','午后 · 书店','日落 · 海堤'],['第一天 · 港口','第二天 · 书店','第三天 · 海堤']],['一天走完','想慢一点'],['把三处停留放在同一天。','每天只留一处主要目的地，给散步留白。'],'sea/bow.webp'],
       portfolio:['找一款练读音的工具',[['项目分类','App · 日语学习','日语汉字词卡'],['学习与训练','语言学习 · 日语','日语汉字词卡']],['从作品找','从能力找'],['类别入口通往同一件作品。','学习分支的词汇与活用也能找到这件作品。'],'sea/map.webp'],
       filmideas:['飞行汽车　/　车队首稿的路线推演',[['起跑','弯道','交接区'],['起飞','气流','空中会合']],['地面赛道','空中航线'],['道路决定行驶方向。','离开道路，怎样让队友在空中找到彼此？接力规则尚未确定。'],'covers/filmideas.jpg']
     })[id];
     const xy=i?[[26,133],[199,55],[350,31]]:[[26,133],[195,107],[350,98]];
     const road=i?'M26 133 Q75 -24 199 55 T350 31':'M26 133 Q125 56 195 107 T350 98';
     const [tx,ty]=xy[j];
     const pin=`<g class="a-pin" transform="translate(${tx} ${ty})"><circle r="13" stroke="#ffe1a1" stroke-width="2"/><path d="M-6 0L7-6 1 7Z" fill="#fff5dc"/></g>`;
     const guide=id==='travel'?['01　出发','02　停留','03　收尾']:id==='portfolio'?['01　入口','02　选择','03　直达']:['01　起点','02　轨迹','03　会合'];
     display(tag(title)+`<div class="sa-map">${pic(bg)}${svg(trail(road)+xy.map(v=>dot(...v,4)).join('')+pin)}${marker(guide[j])}</div>`+choose(opts)+`<div class="sa-road">${paths[i].map((v,z)=>btn(v,()=>go({j:z}),j===z)).join('')}</div>`+line(paths[i][j]+'　／　'+notes[i]+(id==='travel'?' 示意地点，未核实路线。':''))+(id==='portfolio'?row(btn(s.doubt===paths[i][j]?'清除标记':'标记犹豫处',()=>go({doubt:s.doubt===paths[i][j]?null:paths[i][j]})),link('#piece/kanji','核对终点 · 日语汉字词卡'))+(s.doubt?line('上次犹豫在 '+s.doubt):''):''),'sa-radio');
return;
   }
   if(id==='newsreader'){
     const pool=[['影像','本地','试拍记录'],['工具','本地','词卡原型'],['工具','海外','产品观察']],found=pool.filter(a=>a[0]===['影像','工具'][i]&&a[1]===['本地','海外'][j]);
     const sheet=wrap('a-paperline',big('航 海 日 报')+tag('栏目交集　/　自拟样例'))+row(choose(['影像','工具']),choose(['本地','海外'],'j'))+wrap('a-news',pool.map((a,z)=>wrap('a-column'+(found.includes(a)?' a-selected':''),tag(a[0]+'　·　'+a[1])+big(a[2])+wrap('a-copy',''))).join(''));
     display(sheet+line(found.length?found[0].join('　/　')+'　·　署名与原文链接待接入':'此交集暂时没有稿件。'),'sa-paper');return;
   }
   const films=[["BV1fTUxzVEXd", "灵魂 · 录音棚演唱版", "04:10", "音乐视频", "从录音棚里的独唱切回雪地上的足迹，指间的白花在记忆中开成花冠。"], ["BV17gUWzeEJH", "灵魂 · 安娜斯塔夏", "04:18", "游戏剪辑", "把至冬女皇的故事剪进一首歌。歌声停下后，还留了八秒，陪她在树下坐一会儿。"], ["BV1bkCyzeEnP", "布衣浩荡 · 拉萨独行", "03:25", "动画 MV", "一本旅行书引出一段独行。穿过八廓街，沿着白墙登上山顶，终于看见地图上的那条河。"], ["BV1sSCyzfEXN", "特别的人", "04:23", "动画混剪", "以《你的名字。》中的错身与寻找回应歌里的提问。彼此看不见的时候，对方也在找我吗？"], ["BV1zgkezQE2X", "云开见阳", "04:40", "动画混剪", "把《天气之子》里的阴雨、光线和晴空重新编排，跟着旋律等待云开。"], ["BV1rAkazUEXb", "众生执", "04:07", "游戏剪辑", "九种人格，九种放不下。借《原神》人物的不同选择，试着从群像里读出各自的执念。"], ["BV1pv15zyErd", "布衣浩荡 · 平视古今帝王", "03:25", "动画 MV", "下夜班的女工在早班车上翻开秦汉图册。后来，她亲手磨出镜片，抬头望向古人头顶的星空。"], ["BV1Nh15zEEyX", "初めて", "04:03", "动画 MV", "婚宴上推开一扇门，林砚舟回到十七岁的夏天。故事取材参考《夏洛特烦恼》。"], ["BV19UySzZEwn", "孤独", "02:51", "动画 MV", "人鱼寻找旧城里的一点回声，云上的夸父追着太阳。海面把两个神话世界隔开。"], ["BV1n6yhzpEoL", "再见北京", "05:02", "音乐视频", "离开一座生活过的城市，也要给下一段路留出位置。一首写给北京的告别曲。"], ["BV1Gxsn6VEJN", "天赋异禀", "04:19", "音乐视频", "当身边的人都在问你飞得多高，还有谁会停下来，问你累不累？"], ["BV1ecsH6EEks", "歌曲", "04:34", "早期投稿", "保留最初投稿时的名字，回听这段早期音乐。"], ["BV1k1sn68Ey5", "消愁酒馆", "04:34", "早期投稿", "从《消愁酒馆》听起，回到这个账号最早的一批创作。"]];
   if(id==='music'){
     const tracks=[['buyi','布衣浩荡'],['hajimete','初めて'],['chaoshan','全景潮汕 · 第一声鼓']];
     if(!tracks[i]){
       const record=musicEntries[i];
       if(!record){go({i:0,t:0,playing:false});return}
       const cover=wrap('a14-cover',pic(safe(record.img),safe(record.n)+' · 曲目档案')+marker('曲目 '+pad(i+1)+' / '+musicEntries.length));
       const info=tag(safe(record.l))+big(safe(record.n))+line('这首歌未提供本站试听。下方三首可听片段。')+link('music/index.html?track='+i,'查看本曲档案');
       display(tag('累计创作 117 首　/　本站试听 3 首')+wrap('sa-pair',cover+wrap('a-info',info))+chooseTracks(),'sa-radio');
       return;
     }
     const [src,title]=tracks[i];
     const asTime=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
     display(`${tag('累计创作 117 首　/　本站试听 3 首')}<div class="sa-pair"><div class="sa-deck">${wrap("a-sleeve",pic("listen/"+src+".svg","封套图"))}<div class="sa-disc">${pic('listen/'+src+'.svg','唱片标签')}</div><div class="sa-arm"></div>${[0,1,2,3,4].map(z=>`<i style="--n:${z}">${z%2?'♪':'♫'}</i>`).join('')}</div><div>${marker("试 听　/　"+pad(i+1))}${big(title)}<div class="sa-time" aria-live="off">片段载入中</div><audio preload="metadata" controls playsinline src="media/${src}.mp3"></audio>${row(btn('试听片段',()=>{},true,'sa-play'),btn('换一首 →',()=>go({i:(i+1)%3,t:0,playing:false})))}</div></div>${chooseTracks()}`,'sa-radio');
     function chooseTracks(){return row(...tracks.map((t,z)=>btn(t[1],()=>go({i:z,t:0,playing:false}),i===z)))}
     const audio=q('audio'),deck=q('.sa-deck'),toggle=q('.sa-play'),time=q('.sa-time');
     toggle.removeAttribute('aria-pressed');
     const sync=()=>{deck.classList.toggle('turning',!audio.paused&&!audio.ended);toggle.textContent=audio.paused?'试听片段':'暂停试听';if(!dead&&audio.isConnected&&s.playing!==!audio.paused)remember({playing:!audio.paused})};
     events[toggle.dataset.sa]=()=>{audio.paused?audio.play().catch(()=>time.textContent='请使用下方播放器重试'):(audio.pause(), sync())};
     const progress=()=>{if(!Number.isFinite(audio.duration)||!audio.duration)return;time.textContent=asTime(audio.currentTime)+' / '+asTime(audio.duration);deck.style.setProperty('--tick',audio.currentTime/audio.duration);deck.style.setProperty('--clock',audio.currentTime+'s');if(Math.floor(s.t||0)!==Math.floor(audio.currentTime))remember({t:Math.floor(audio.currentTime)})};
     audio.onloadedmetadata=()=>{if(s.t&&s.t<audio.duration)audio.currentTime=s.t;progress()};audio.ontimeupdate=progress;audio.onplaying=audio.onpause=audio.onended=sync;
     const stalled=()=>deck.classList.remove('turning');
     audio.onseeking=audio.onwaiting=stalled;
     audio.onseeked=()=>{progress();if(!audio.paused&&audio.readyState>=3)sync()};
     audio.onerror=()=>{stalled();time.textContent='片段未载入，请从音乐页重试'};
     disposing.push(()=>audio.onwaiting=audio.onseeking=audio.onseeked=audio.onended=null);return;
   }
   if(id==='demos'){
     const versions=row(btn('视角 A',()=>go({j:0}),!j),btn('视角 B',()=>go({j:1}),!!j));
     const side=wrap('a-tape',marker('TAPE　'+pad(i+1)+'　/　'+(j?'B':'A'))+wrap('a-spool','<i></i><b></b><i></i>')+wrap('a-notch',''));
     display(tag('档案规模　/　11 个题名 · 16 份试听')+panel(side,plate('题签 '+pad(i+1),j?'旁观者 · 看得见他转身，听不见他心里说的话。':'当事人 · 有哪些感受只有叙述者自己能说？')+versions+line('演示比较方式，不代表每题都有两个版本。未公开录音不播放。')+link('listen/index.html','听已公开片段'))+`<div class="sa-lp">${Array.from({length:11},(_,z)=>btn(pad(z+1),()=>go({i:z}),i===z)).join('')}</div>`,'sa-rust');return;
   }
   if(['film','souls','isolated'].includes(id)){
     const iso=id==='isolated',souls=id==='souls',z=iso?8:i;const [bv,name,len,cat,detail]=films[z];
     const gallery=souls?films.slice(0,2):films;
     const tab=['全部','动画 MV','音乐视频','动画混剪','游戏剪辑','早期投稿'];
     const list=gallery.map((item,n)=>({item,n})).filter(({item})=>!j||item[3]===tab[j]);
     const nav=iso?choose(['封面与开场','眨眼的切点','下一镜头']):`<div class="sa-reel">${list.map(({item:[key,title,dt,type],n})=>btn(pic('media/'+key+'.webp')+`<b>${title}</b>${tag(type+' · '+dt)}`,()=>go({i:n}),n===i)).join('')}</div>`;
     const catalog=id==='film'?wrap('a-curator',row(...tab.map((t,n)=>btn(t,()=>go({j:n,i:n?films.findIndex(v=>v[3]===t):0}),j===n)))):'';
     const fold=souls?wrap('a-duet',gallery.map(([key,title],n)=>btn(pic('media/'+key+'.webp')+tag(n?'02　游戏剪辑':'01　录音棚'),()=>go({i:n}),i===n)).join('')):wrap('a-poster',pic('media/'+bv+'.webp',name)+(iso?wrap('a-viewline','<i></i><i></i>'):''));
     const line2=souls?line(i?'游戏剪辑 · 歌声结束后保留片尾停顿。':'录音棚演唱 · 让独唱和记忆镜头互相接续。'):iso?rule(3,i):'';
     const who=souls?['演唱','片尾留白'][i]:iso?['开场','眨眼','接镜'][i]:name;
     const credits=tag(cat+'　/　'+len)+big(who)+line(iso?['先辨认海面上下的两个世界。','用眨眼观察开场动作如何连接下一格。','转到下一镜，检查人物轮廓和画风是否延续。'][i]:detail)+line2+link('https://www.bilibili.com/video/'+bv+'/', '到 B 站观看',true);
     display(tag(iso?'重制分镜　/　54 张原画 · 仅展示已公开海报，切点为示意':souls?'《灵魂》　/　两版公开影像 · 选一幅封面':'大海火焰　/　13 条 B 站投稿　·　左右滑动选片')+catalog+wrap('sa-cinema',fold+wrap('a-info',credits))+(souls?'':nav),'sa-black');

     const reel=q('.sa-reel'),chosen=q('.sa-reel [aria-pressed=true]');
     if(id==='film'&&reel){
       const selected=()=>q('.sa-reel [aria-pressed=true]');
       const focus=e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
         e.preventDefault();const n=selected()?.closest('button'),next=e.key==='ArrowRight'?n?.nextElementSibling:n?.previousElementSibling;
         if(next){next.click();selected()?.focus({preventScroll:true})}
       };reel.onkeydown=focus;
     }
     if(reel&&chosen)reel.scrollLeft=Math.max(0,chosen.offsetLeft-reel.offsetLeft-(reel.clientWidth-chosen.offsetWidth)/2);
     return;
   }
   if(['games','light','fold','town','ferry'].includes(id)){
     const titles=['潮灯镇','鹤川镇','回味城'],names=['light','fold','town'],game=id==='games'?names[i]:id,code=game==='town'&&j===3?'town-story':game;
     const data={
       light:['实机　/　脚本控制录制',[[2,'沿街前行','留意晴岚和街道尽头的相对位置。'],[20,'接近街灯','近处的灯光把道路边界标了出来。'],[35,'海边眺望','视野打开，远处的塔成了新的目标。']]],
       fold:['暂停档案　/　鹤川镇旧站实录',[[4,'旧站入口','先比较路口提示和真正看得见的通道。'],[19,'屏障','准星和命中反馈集中在中央，装甲与补给平衡仍是设想。'],[30,'回声','从战斗切到波形谜题，回看解谜反馈。']]],
       town:['原型存档　/　营业片段',[[4,'走进店内','从老街进入店铺，看店员与柜台的位置。'],[10,'营业提示','交互提示暂时移到店面前方。'],[17,'补货清单','清单里出现需要准备的商品。'],[0,'过场 · 第一碗','转到故事过场，看看橘猫在街上遇见了谁。']]],
       ferry:['5 秒试镜　/　助手制作的流程测试',[[0,'片头','第一眼能辨认出空间吗？'],[2,'中段','画面里哪些信息发生了变化？'],[4.8,'片尾','试镜到这里结束。完整故事仍要另行判断。']]]
     };
     const [label,cues]=data[game];const [at,name,info]=cues[j];
     const pos=Number.isFinite(s.t)?s.t:at;
     const cueArt={light:['寻路','接近','眺望'],town:['入店','营业','补货','过场'],fold:['观察','命中','转场'],ferry:['片头','中段','片尾']}[game];
     const shelf=wrap('a-scene-'+game,rule(cues.length,j)+tag(cueArt[j]+'　/　'+pad(j+1)+' · '+pad(cues.length)));
     const still=`<div class="a-monitor">${pic('cuts/'+code+'-'+j%3+'.jpg','选段画面','a-still')}<video playsinline controls muted preload="metadata" aria-label="${safe(label)}" poster="cuts/${code}-${j%3}.jpg" src="media/${code}.mp4"></video></div>`;
     display(tag(code==='town-story'?'故事过场　/　《第一碗》':label)+(id==='games'?row(...titles.map((t,n)=>btn(t,()=>go({i:n,j:0,t:null}),i===n))):'')+`<div class="sa-movie a-${game}">${still}<div class="a-timebar">${shelf}<div class="sa-slots">${cues.map(([start,title],n)=>btn(pic('cuts/'+(n===3?'town-story':game)+'-'+n%3+'.jpg')+`<span>${title}</span>`,()=>go({j:n,t:null}),n===j)).join('')}</div></div></div>`+line('◷ '+at+' 秒　·　'+name+'　/　'+info),'sa-black');
     const v=q('video'),monitor=q('.a-monitor');
     const show=()=>monitor.classList.add('a-loaded');
     v.addEventListener('loadeddata',show,{once:true});
     v.addEventListener('playing',show,{once:true});
     v.onloadedmetadata=()=>{if(pos<v.duration)v.currentTime=pos};
     v.ontimeupdate=()=>{
       if(dead||!v.isConnected)return;
       const t=v.currentTime;
       let index=0;
       if(code==='town-story')index=3;
       else for(let n=1;n<Math.min(3,cues.length);n++)if(t>=cues[n][0]-.01)index=n;
       if(index!==(s.j||0)){
         const [sec,title,caption]=cues[index];
         root.querySelectorAll('.sa-slots button').forEach((button,n)=>n===index?button.setAttribute('aria-pressed','true'):button.removeAttribute('aria-pressed'));
         root.querySelectorAll('.a-timebar .a-track i').forEach((el,n)=>el.classList.toggle('hit',n<=index));
         q('.a-timebar .sa-tag').textContent=cueArt[index]+'　/　'+pad(index+1)+' · '+pad(cues.length);
         q('.sa-note').textContent='◷ '+sec+' 秒　·　'+title+'　/　'+caption;
       }
       if(index!==(s.j||0)||Math.floor(t)!==Math.floor(s.t??at))remember({t:Number(t.toFixed(2)),j:index});
     };
     v.onerror=()=>{monitor.classList.add('a-broken');if(v.isConnected)v.replaceWith(Object.assign(document.createElement('div'),{className:'sa-lost',textContent:'录像未载入，仍可点击各帧阅读片段说明。'}))};return;
   }
   if(id==='mechanic'){
     display(tag('环境信号　/　对照《潮灯镇》')+`<div class="sa-cinema">${wrap('a-beacon',pic('cuts/light-'+i+'.jpg','实机片段截图')+'<span></span>')}<div>${plate(['看见灯光','靠近街灯','转向远景'][i],['灯架标出近处的边界。','接近时，玩家能否判断点灯距离？','远处灯塔接替近处街灯，玩家是否会自然转向仍待观察。'][i])}${link('#piece/light','在实机片段里核对')}</div></div>`+choose(['环境','行动','反馈']),'sa-radio');
return;
   }
   if(id==='thaw'){
     const y=[30,64,99][i];
     display(tag('玩法草案　/　示意剖面')+svg(`<path fill="#6ddced66" stroke="#a2e3ef" d="M40 86 H${i===2?148:340} ${i===2?'Q190 173 232 86 H340':''}V156 H40 Z"/>${'<g class="a-drop">'+dot(190,y,34,'#ff642533')}${dot(190,y,23,'#f67832')}${dot(183,y-8,10,'#ffd989')+'</g>'}${trail('M24 31v119 M17 57h14 M17 85h14 M17 114h14','#82ccda')}`)+choose(['接触前','接触','停止'])+line(['先给铁球一个可辨认的起点。','冰层首次变化时，该用什么告诉玩家？','球停在哪里，下一次选择才有意义？仅为玩法草图。'][i]),'sa-radio');
return;
   }
   if(['table','murder','couple','ten','quest','decision','catgame'].includes(id)){
     const [label,cards,notes,choices]={
      table:['桌游规则设想　/　一次沟通',['场景卡','回应卡','理解卡'],['原定见面时间已过。抽到这张卡，你会怎样开口？','“路上还顺利吗？”交换位置，把这句话交给听的人。','对方听到关心，还是听到催促？尚未制作实体卡牌。'],['发场景','交给说者','交给听者']],
      murder:['剧本草案　/　交换线索的动机',['信封甲 · 时刻','信封乙 · 地点','交换桌'],['甲知道抵达时间，却不知道是哪扇门。','乙知道入口，却缺少时间。','两条线索交叠，人物的行动顺序仍待推演。这里只演示信息关系。'],['看甲的线索','看乙的线索','交换']],
      couple:['互动情境示例　/　“你先去吧”',['说的人','听的人','再确认'],['“我还有一点事，怕你在这里等太久。”','“她是不是更想一个人去？”','同一句话，可能把体谅听成疏远。试着问清下一次在哪里会合。'],['左边的理解','右边的理解','两边对照']],
      ten:['一小时会面　/　试拍构图',['十年前','现在','两人同框'],['过去的位置还不知道结果，手边只有当时的选择。','今天的位置能回看当初，也能说出后来发生了什么。','同一张桌子连住两个年龄，分别用人物轮廓和面部细节帮助辨认。'],['过去的座位','现在的座位','看全桌']],
      quest:['情商剧情构想　/　前一句留下什么',['错过约定','表达失落','商量下次'],['“你昨天没来。” 对方还不知道你最在意什么。','“没有收到消息，我很着急。” 下一关可以接住这份担心。','“那以后临时有变，我们先发条消息？”后续关卡留白。'],['第一关','接上这句话','下一场']],
      decision:['决策情境示例　/　临时改变行程',['空余时间','共同约定','再比较'],['提前出发能多留一点机动时间。','同行的人能否同步变更安排？','同样的出发时间，切换观察角度后要核对的信息变了，尚无结果判定。'],['看时间','看同行者','并排回看']],
      catgame:['生活游戏档案　/　同源构想',['猫的日常','漫画构图','老街小店'],['把一次等待、靠近或进食变为可参与的日常，玩法仍是设想。','漫画需要在相邻格保持角色动作与位置。','《回味城》的过场保留了第一碗食物这一段，属于另一份原型。'],['原构想','关联漫画','关联实机']]
     }[id];
     const mark=(x,y,label,on)=>`<text x="${x}" y="${y}" font-family="serif" font-size="17" text-anchor="middle" fill="${on?'#ffe7a1':'#d9ecf0'}">${label}</text>`;
     const seat=(n,w)=>wrap('a-player'+(i===n?' speaking':''),w);
     const deck=()=>{
       switch(id){
         case 'catgame':return wrap('a-window',pic(i===2?'cuts/town-story-0.jpg':'covers/cat.jpg','关联项目示意')+(i===1?wrap('a-frameGrid','<b>01</b><b>02</b><b>03</b>'):'')+marker(['玩法构想','漫画分格示意','关联过场 · 回味城'][i]));
         case 'ten':return wrap('a-clock',svg(Array.from({length:60},(_,n)=>`<path transform="rotate(${n*6} 190 111)" d="M190 8v${n%5?3:10}" stroke="#f0ca88" opacity="${n%5?.45:1}"/>`).join('')+`<g class="a-hand"><path d="M190 111V29" stroke="#ffba74" stroke-width="2"/>${dot(190,111,4)}</g>`+`<ellipse cx="190" cy="149" rx="125" ry="21" fill="#a66f45"/>${fig(97,111,i===1?'#916b65':'#f8d7a4',.92)}${fig(283,109,i===0?'#776b62':'#c9dfdc',1.16)}${mark(97,197,'十年前',i!==1)}${mark(283,197,'今天',i!==0)}`,380,210)+marker('限时一小时'));
         case 'couple':return wrap('a-dialog',marker('你先去吧')+wrap('a-chat a-left','怕你等太久。')+wrap('a-chat a-right',i===0?'……':'想一个人去？')+(i===2?wrap('a-chat a-answer','那我们在哪儿会合？'):''));
         case 'decision':return wrap('a-crossway',marker('提前出发？')+svg(trail('M190 25V54Q190 78 130 78T70 124',i===1?'#699688':'#f5d591',i===1)+trail('M190 25V54Q190 78 250 78T310 124',i===0?'#699688':'#c7f6dc',i===0)+dot(190,25,6)+[0,1].map((n)=>`<g opacity="${i===2||i===n?'1':'.55'}"><circle cx="${n?310:70}" cy="106" r="25" stroke="#fff9d5"/><path d="M${n?310:70} 89v17l${n?'-15 5':'12 -5'}" stroke="#fff9d5" stroke-width="2"/>${mark(n?310:70,159,n?'同行者':'余量',i===2||i===n)}</g>`).join('')));
         case 'quest':return wrap('a-doors',choices.map((_,n)=>wrap('a-door'+(n<=i?' a-unlocked':'')+(n===i?' a-current':''),wrap('a-slab',pad(n+1))+marker(['失约','失落','约定'][n]))).join('')+wrap('a-reply',i===0?'从第一句话开始':'上一句　'+notes[i-1].split('”')[0]+'”'));
         case 'table':return wrap('a-table',seat(1,'说者')+seat(2,'听者')+wrap('a-noteCard',marker('轮 次　'+pad(i+1))+big(cards[i])));
         case 'murder':return wrap('a-case',wrap('a-evidence left',tag('甲　·　线索纸')+big(i===1?'？':'时刻')+marker('何时抵达'))+wrap('a-evidence right',tag('乙　·　线索纸')+big(i===0?'？':'入口')+marker('哪一扇门'))+wrap('a-thread',''));
       }
     };
     const paths=id==='catgame'&&i?link(i===1?'#piece/cat':'#piece/town','查看关联档案'):'';
     const timer=id==='ten'?choose(['二维试拍','真人试拍'],'j')+line(j?'观察面部识别和年龄变化。':'对照两个角色的轮廓与朝向。'):'';
     display(tag(label)+panel(deck(),plate(cards[i],notes[i])+choose(choices)+paths+timer),['ten','table','murder'].includes(id)?'sa-rust':'sa-violet');return;
   }
   if(id==='bound'){
     const pages=['扫码进入','答题页','结束提示','后续入口'];
     display(`<div class="sa-pair"><div class="sa-phone">${tag(pad(i+1)+'　/　流程示意')}${plate(pages[i],['扫码演示入口占位','在报告重要决定之前，有没有先问过对方的想法？','所选答复 · '+(s.answer||'未选择')+'。只演示流程，不生成评估结论。','联系区域留空，不采集个人信息。'][i])}${i===1?row(...['有','暂时没有'].map(a=>btn(a,()=>go({i:2,answer:a})))):next(['进入示例','下一步','查看后续','再看一次'])}</div>${line('亲子沟通问卷原型　/　沿着手机页查看答题过程。')}</div>`,'sa-violet');return;
   }
   if(id==='fashion'){
     const labels=['全部','通勤','约会','户外','周末','商务'];
     const idFor=n=>String(n+1).padStart(3,'0');
     const size=['原图','外套','鞋履','配饰'];
     const exists=typeof looks!=='undefined'&&Array.isArray(looks);
     const data=exists?looks:[];
     const filter=s.occ||0,on=s.lock||[],set=s.set||0;
     const groups=Array.from({length:76},(_,n)=>n).filter(n=>!filter||!exists||data.slice(n*3,n*3+3).some(a=>a[5]?.includes(labels[filter])));
     const group=groups.includes(set)?set:groups[0]||0;
     const pos=groups.indexOf(group);
     const shift=d=>{
       const set=groups[(pos+d+groups.length)%groups.length];
       const lock=pins.filter(v=>Math.floor(v/3)===set).map(v=>v%3);
       const j=lock.at(-1)??0;
       go({set,lock,j,i:0,pins,zoom:false,activeLook:set*3+j});
     };
     const pins=s.pins||on.map(z=>group*3+z);
     const toggle=z=>{
       const current=group*3+z;
       const next=pins.includes(current)?pins.filter(n=>n!==current):[...pins,current].slice(-2);
       go({lock:next.filter(n=>Math.floor(n/3)===group).map(n=>n%3),j:z,pins:next,activeLook:current});
     };
     const selected=s.zoom&&on.length===2;
     const activeIndex=Number.isInteger(s.activeLook)&&Math.floor(s.activeLook/3)===group?s.activeLook:group*3+(on.at(-1)??0);
     const activeSlot=activeIndex%3;
     // The contact sheets have different row heights. Crop against their own
     // separators rather than reusing the thumbnails, which sometimes omit shoes.
     const cuts=[
       [887,1774,295,590,382,750,1099,1429],
       [1024,1536,340,682,337,666,978,1269],
       [1024,1536,342,683,340,677,992,1289],
       [1024,1536,346,678,330,652,974,1288],
       [969,1624,340,640,340,679,999,1299],
       [1254,1254],
       [972,1619,324,637,354,706,1032,1362],
       [887,1774,293,588,365,732,1085,1431],
       [887,1774,295,588,379,757,1126,1490],
       [971,1619,323,646,351,702,1051,1384],
       [971,1619,322,644,347,684,1016,1350],
       [971,1619,325,644,353,709,1049,1371],
       [971,1619,324,646,354,696,1019,1338],
       [971,1619,319,638,339,665,1001,1323],
       [971,1619,323,646,335,673,1006,1332],
       [1440,790,482,956]
     ];
     function fitting(z,name,groupIndex=group){
       const n=Math.floor(groupIndex/5),r=groupIndex%5;
       const [w,h,u,v,...levels]=cuts[n];
       const xx=n===5?(r===4?[0,373,722,w]:r%2?[722,917,1108,w]:[0,245,483,722]):[0,u,v,w];
       const yy=n===5?[0,439,875,h]:[0,...levels,h];
       const t=n===5?Math.floor(r/2):r;
       const x0=xx[z],y0=yy[t],cropW=xx[z+1]-x0,cropH=yy[t+1]-y0;
       return `<span class="sa-window"><span class="a-fit" style="--ratio:${cropW/cropH}"><span class="a-print"><img src="looks/board${n}.webp" alt="${safe(name)}" style="left:${-100*x0/cropW}%;top:${-100*y0/cropH}%;width:${w*100/cropW}%;height:${h*100/cropH}%"></span></span></span>`
     }
     const suits=[0,1,2].filter(z=>!selected||on.includes(z)).map(z=>{
       const number=idFor(group)+'ABC'[z],sample=data[group*3+z];
       const name=sample?.[1]||number;
       const caption=`${fitting(z,name)}${tag(number+' · '+(on.includes(z)?'已锁定':'选入'))}<b>${safe(name)}</b>`;
       return btn(caption,()=>toggle(z),on.includes(z),z===activeSlot?'a14-viewed':'');
     }).join('');
     const have=selected?on:[activeSlot,...on.filter(n=>n!==activeSlot)];
     const details=have.map(z=>{
       const sample=data[group*3+z];return sample?idFor(group)+'ABC'[z]+'　'+sample[2]+' · '+sample[3]:idFor(group)+'ABC'[z]+'　图录正在载入';
     });
     const select=tag('穿搭图录　/　'+idFor(group)+'　·　76 组 / 228 套')+row(btn('← 上组',()=>shift(-1)),btn('下组 →',()=>shift(1)),btn(selected?'查看三套':'比较两套',()=>go({lock:on.length===2?on:[0,1],pins:on.length===2?pins:[group*3,group*3+1],zoom:!selected,activeLook:group*3+(on.length===2?on.at(-1):1)})));
     const filters=exists?row(...labels.map((t,n)=>btn(t,()=>go({occ:n,set:0,lock:[],pins:[],zoom:false,i:0,j:0,activeLook:null}),filter===n))):'';
     display(wrap('a-hanger',select)+wrap('a-drawer',filters+choose(size))+`<div class="sa-sets sa-cut${i}">${suits}</div>`+line(on.length===1?'换组后仍可点另一套，在下方对照两组穿搭。':'点选任意两套锁定。局部按相同比例放大，缺失部位请参照搭配文字。')+wrap('a-fitNotes',details.map((v,n)=>tag(safe(v))).join('')),'sa-paper');
     q('.sa-box').dataset.look=activeIndex;
     q('.sa-box').a14Looks=()=>pins.map(n=>{
       const code=idFor(Math.floor(n/3))+'ABC'[n%3],sample=data[n];
       return {name:code+'　'+(sample?.[1]||''),desc:sample?.[3]||'',markup:fitting(n%3,code,Math.floor(n/3))};
     });
     if(!exists){const el=q('.sa-box');wardrobe().then(data=>{if(dead||!el.isConnected)return;if(data){paint();if(pins.length)remember({wardrobeReady:true})}else el.querySelector('.a-fitNotes').textContent='图录索引暂时不可用，仍可按款号换组和比较。'})}
     return;
   }
   if(id==='logo'){
     const title=['原稿','单色','头像','缩小'],words=['对照海、火焰与剑的轮廓。','去掉色彩后还剩哪些识别点？','圆形边界会截断图案吗？','缩小后检查负形与笔画。'];
     const images=['方向一','方向二','方向三'].map((a,z)=>btn(`<span class="sa-window">${pic('media/sign'+z+'.webp',a)}</span><b>${a}</b>`,()=>go({j:z}),j===z)).join('');
     display(tag('大海火焰　/　三份提案')+choose(title)+`<div class="sa-sets sa-cut${i}">${images}</div>`+line('第 '+(j+1)+' 案　/　'+words[i]),'sa-paper');return;
   }
   if(['mirror','dictionary','style','oc'].includes(id)){
     const [label,blocks,opts,notes]={
       mirror:['风格建议　/　产品草图',['个人','门店'],['探索','试穿','记录'],['先说出穿衣场景，再选一件想试的外套。','同一件外套，换个搭配看效果。','记录哪些部位合适，门店试穿流程还待验证。']],
       style:['配色试验　/　同一轮廓',['暖调','冷调'],['面积','明暗','场合'],['比较主色和内搭各占多少。','固定外套，改变内搭明度。','对照通勤和休闲的配色取向，仍需审美复核。']],
       dictionary:['描述索引　/　组合示例',['通勤','户外'],['品类','材质','风格'],['外套','外套 · 斜纹','外套 · 斜纹 · 简约感']],
       oc:['造型对照　/　轮廓示意',['造型一','造型二'],['看面部','看服饰','看身形'],['固定面部中心，核对发型和脸形。','衣服改变时，肩宽仍保留原比例。','沿肩线和腿长比较人物轮廓。']]
     }[id];
     const colors=j?['#33506b','#8eabb6','#ebd2a5']:['#9d603c','#e4c8a4','#4d3846'];
     const cloth=`<path d="M82 50L48 64 29 125 46 129 61 96 60 138H130L129 96 144 129 161 125 142 64 108 50" fill="${colors[0]}" stroke="#f9e5c0"/><path d="M81 51L${i===0?72:90} 137H${i===0?118:103}L107 51Z" fill="${colors[i===1?2:1]}"/>${trail('M82 50L72 66L95 94L117 66L108 50','#fbefd8')}`;
     const head=fig(95,45,'#eecb9e',.83),ghost=`<rect class="a-focus" x="${[58,30,36][i]}" y="${[10,58,18][i]}" width="${[78,130,120][i]}" height="${[40,74,137][i]}" stroke="#f9cd77" stroke-dasharray="4 4"/>`;
     const palette=colors.map((c,z)=>`<span style="background:${c};flex:${[3,5,2][(z+i)%3]}"></span>`).join('');
     const pieces=id==='dictionary'?['品类','材质','风格'].map((v,n)=>`<g opacity="${i>=n?1:.35}">${trail('M'+[126,116,123][n]+' '+[66,109,137][n]+'L175 '+(53+n*38)+'h50','#f4d092',i!==n)}<text x="232" y="${59+n*38}" fill="#fff3d7">${v}</text></g>`).join(''):'';
     const outline=svg(head+cloth+(id==='oc'?ghost:'')+pieces,id==='dictionary'?282:190,180);
     const silhouette=wrap('a-dressform',outline);
     const art=id==='mirror'?wrap('a-mirror',pic('looks/00'+(1+i)+'ABC'[j]+'.webp','原图录穿搭示意')+marker(['风格探索','搭配试验','留样记录'][i])):id==='style'?wrap('a-palette',silhouette+wrap('a-swatches',palette)+tag('明暗与面积示意')):id==='oc'?wrap('a-cast',silhouette+marker('观察线　/　'+pad(i+1))):wrap('a-pattern',silhouette+marker('样衣描述　·　逐层标注'));
     const intro=plate(opts[i],blocks[j]+'　·　'+(id==='dictionary'&&j?['夹克','夹克 · 棉布','夹克 · 棉布 · 工装感'][i]:notes[i])+(id==='mirror'&&j?' 门店配合属于待验证设想。':''));
     display(tag(label)+panel(art,choose(blocks,'j')+intro+choose(opts)),id==='dictionary'?'sa-radio':id==='mirror'?'sa-paper':'sa-violet');return;
   }
   if(id==='fabric'){
     display(tag('布边与绳结　/　连接设想')+svg(`<path fill="#daac72" d="M25 14H144L152 158H25Z"/><path fill="#68b8b5" d="M355 14H236L228 158H355Z"/>${[39,84,129].map((y,z)=>trail('M125 '+y+'q40 -29 65 0t65 0M125 '+y+'q40 29 65 0t65 0',i===z?'#fff7c9':'#9aaeb6',i!==z)+dot(190,y,i===z?9:4)).join('')}`)+choose(['上缘','中段','下摆'])+line(['拉近上缘后，布面会不会起褶？','中段收紧时，左右布边要留多大活动空间？','下摆留开口是否更利于走动？'][i]+'　材料与承重均未试验。'),'sa-radio');
return;
   }
   if(id==='screen'||id==='weiping'){
     const screen=id==='screen';
     display(tag(screen?'循环试验　/　原创风景示意':'镜头重制　/　首尾构图示意')+`<div class="sa-window sa-sweep ${j?'sa-narrow':''}">${screen?svg(`<path fill="#98ced1" d="M0 0H380V172H0Z"/>${dot(310,45,22,'#ffefd5')}<path fill="#649985" d="M0 70 Q130 135 230 104T380 70V172H0Z"/>${Array.from({length:17},(_,z)=>dot((z*67)%370,22+z*7,3,'#ffe5ed')).join('')}`):svg(fig(125,104,'#e6b566',2.8)+fig(214,104,'#649baa',2.8)+trail('M0 121H380','#eeeeee',true))}<div class="a-reference">${screen?svg(`<path fill="#fbc2a8" d="M0 0H380V172H0Z"/>${dot(320,61,22,'#ffefd5')}<path fill="#849985" d="M0 70 Q130 135 230 104T380 70V172H0Z"/>${Array.from({length:17},(_,z)=>dot((z*67+12)%370,22+z*7,3,'#ffe5ed')).join('')}`):svg(fig(100,98,'#e6b566',2.5)+fig(220,104,'#649baa',2.8)+trail('M0 121H380','#eeeeee',true))}</div><div class="sa-divider"></div></div>
     <input type="range" class="sa-seek">${screen?choose(['桌面裁切','手机裁切'],'j'):choose(['参考位置','重画位置'],'j')}<div class="sa-note sa-changed"></div>`,'sa-black');
     range('观察分界','at',0,100,s.at??50,t=>{q('.sa-sweep').style.setProperty('--at',t+'%');q('.sa-changed').textContent=(j?(screen?'手机 · ':'重画 · '):(screen?'桌面 · ':'参考 · '))+(screen?'检查循环边缘，草地和风向能否接回？':'沿分界看人物位置是否衔接。整片仍在重制。')+'　'+t+'%'});
     return;
   }
   if(id==='sword'||id==='shot-continuity'||id==='glyphfilm'){
     const glyph=id==='glyphfilm',sword=id==='sword';
     const labels=glyph?['字形','镜头','描边']:sword?['闪避','低架','错步']:['外观','朝向','动作'];
     const stroke='M49 23V131M17 64Q49 92 86 56M49 105L96 143';
     const pose=`${dot(120,42,15,'#f0d1a0')}${trail('M120 57L100 96L50 140 M100 96L151 140M76 87L113 73L171 78','#eac38d')}${trail('M170 78L256 '+[26,140,78][i],'#92fce2')}${dot(...[[238,36],[171,78],[50,140]][i],8,'#f28b6a')}`;
     const art=glyph?`<g transform="translate(137 0)">${trail(stroke)}<g transform="translate(${[0,8,14][i]} 0)">${trail(stroke,'#77d9d4',true)}</g>${dot(49,105,5)}</g>`:sword?pose:fig(100,100,'#7bbec7',2)+fig(278,100,'#edc994',2)+trail(['M30 77H350','M103 98H255L230 77','M100 138Q211 109 277 138'][i]);
     const explanation=glyph?['以固定转折点为定位，图中只画示意线。','镜头平移时，笔形整体随画面移动。','描边会暴露位置差异，回到书页对照原字。']:sword?['看剑尖与身体拉开的距离。','低架收势，检查手腕是否带动剑身。','对照支撑脚与重心。服饰漂移另记，旧方案未通过。']:['先对齐两镜的人物识别特征。','再看视线方向是否翻转。','最后检查上一镜末尾能否接上下一镜动作。'];
     display(tag(glyph?'字形对位示意　/　非字典原件':sword?'暂停档案　/　姿态复核示意':'相邻镜头　/　末帧与起帧')+wrap('sa-grid',svg(art)+marker(glyph?['固定折点','镜头偏移','笔形叠加'][i]:sword?['剑尖','手腕','支撑脚'][i]:['同一角色','看向哪里','动作接续'][i]))+choose(labels)+line(explanation[i]),'sa-radio');
return;
   }
   if(['earth','essay','life','channel','daily','animate','door','virtual'].includes(id)){
     const [title,labels,notes,look]={
       earth:['《人间苦》　/　副歌仍在打磨',['意象','讲述者','副歌落点'],['圈出最能看见人物处境的东西。','谁在看，谁在承受？换个讲述者，能说出的事情也会变化。','回到重复的那句话，画面是否足以承受它的分量？这里保留问题。'],'sa-paper'],
       essay:['文章与朗读　/　如何呈现一个观点',['资料','判断','镜头'],['先确认资料能支持哪一层陈述。','把自己的解释从材料中单独标出。','朗读靠停顿，剪辑靠画面并置。两者都不能补出缺失的证据。'],'sa-paper'],
       life:['两件小事　/　匿名结构示意',['第一条线','另一条线','交汇'],['先还原事情的先后，哪一刻出现了转折？','换到第二件事，比较当时的条件。','同样的做法需要哪些前提？原始个案留在私人记录。'],'sa-rust'],
       channel:['编剧室　/　栏目构想存档',['选题','动机','抽去设定'],['一个人想在天黑前赶到另一座城。题面仅为示例。','如果迟到，约好的见面会错过。人物因此有了行动理由。','去掉约定后，赶路还急迫吗？这一栏保留在构想阶段。'],'sa-paper'],
       daily:['刊期留白　/　已搭框架',['选题','分格','检查'],['故事方向待定，发布日期留空。','有了故事才分配每格的动作。','检查角色连续性和阅读顺序。尚未开始正式生产。'],'sa-paper'],
       animate:['动画制作调查　/　从镜头追到工序',['主创披露','制作教程','观众评论'],['先核对参与者和具体工序，能定位的记录才作为直接依据。','教程回放能证明一种做法可行，仍不能确认作品采用过它。','评论只提供线索，工具名称和版本未核前保持待证。'],'sa-radio'],
       door:['广告故事板　/　虚构道具',['通勤的人','异地亲友','新的疑问'],['从上班前的拥挤路口切到安静办公室。','推门之前是空房间，另一侧是家人的餐桌。','两个人同时开门会走到哪里？这一层还在技术追问阶段。'],'sa-rust'],
       virtual:['虚拟演播室　/　试讲题面',['讲述','提问','复述'],['“今天聊一聊没听明白的时候，我们会怎么做。”','“你上一次说‘我懂了’，真的听懂了吗？”','“你希望我先听完，再讲我的意见，对吗？” 角色设想仍待试讲。'],'sa-violet']
     }[id];
     const paper=()=>wrap('a-proof',marker('副歌　/　未定稿')+
         '<i></i><i></i><i></i>'+
         wrap('a-redline','')+wrap('a-margin',labels[i])+'<i></i><i></i>');
     const diagram=()=>wrap('a-lineage',svg([0,1,2].map((z)=>trail('M96 89L294 '+(34+z*54),i===z?'#ffda90':'#7699aa',z!==0)+dot(294,34+z*54,i===z?12:5)).join('')+dot(96,89,10))+marker(['核实姓名与工序','可行的方法','未经核实的线索'][i]));
     const visual={
      earth:paper,
      essay:()=>wrap('a-essay',pic('covers/essay.jpg','朗读示意')+wrap('a-tracks',marker('朗读')+rule(7,[0,4,6][i])+marker('剪辑')+rule(5,[0,1,4][i]))),
      life:()=>wrap('a-coffee',pic('covers/life.jpg','生活中的两种观察')+svg(trail('M32 32H178Q259 32 340 88',i===1?'#6e917d':'#fed293')+trail('M32 143H178Q259 143 340 88',i===0?'#6e917d':'#6ad3d5')+dot(340,88,i===2?13:4))),
      channel:()=>wrap('a-story',labels.map((t,n)=>wrap('a-cel'+(i===n?' a-take':''),marker(pad(n+1))+big(t))).join('')+rule(3,i)),
      daily:()=>wrap('sa-month',Array.from({length:21},(_,z)=>`<i class="${z<=i?'a-pending':''}">${z<3?labels[z]:pad(z+1)}</i>`).join(''))+tag('空白处待决定 · 非排期'),
      animate:diagram,
      door:()=>wrap('a-portal',pic('covers/door.jpg','道具故事板示意')+wrap('a-entry',wrap('a-gate',''))+marker(['通勤路上','晚餐桌旁','如果同时开门'][i])),
      virtual:()=>wrap('a-broadcast',pic('covers/virtual.jpg','虚拟形象示意')+marker('试讲　·　'+labels[i])+wrap('a-prompter',notes[i].split('”')[0]+'”'))
     }[id]();
     let extra='';
     if(id==='channel')extra=row(btn(s.omit?'还原设定':'抽去设定',()=>go({omit:!s.omit})))+line(s.omit?'如果失去这个前提，人物还会面临同样的选择吗？':'先保留设定，再看选择是否成立。');
     const commands=choose(labels);
     display(tag(title)+panel(visual,plate(labels[i],notes[i])+commands+extra),look+(id==='channel'&&s.omit?' a-omitted':''));return;
   }
   if(['short','mvwork','songlab','cat'].includes(id)){
     const [title,rows,notes]={
       short:['制作工单　/　《孤独》原画记录',['意象','首帧','尾帧','审核'],['把一句歌词留下的画面放进镜头。','确认动作从哪里发起。','保留原来剪点，确认动作停在哪里。','54 张原画是材料量，每镜仍须单独核对。']],
       mvwork:['剪辑台　/　制作顺序示意',['歌曲段落','故事转折','分镜编号','剪点'],['先找情绪开始变化的段落。','确定谁的决定带来变化。','同一镜的首尾原画要在生成之前审核。','更换制作工具后仍看原剧情与剪点有没有保留。']],
       songlab:['故事与节奏　/　叙述视角示例',['出发','离别','回望'],j?['送行人看得见车门关闭。','他只能从玻璃外看见一只挥动的手。','车开走以后，站台慢慢空了。']:['乘客听见发车铃。','他从车窗里看见送行的人。','沿途的灯影替换了站台。']],
       cat:['分格检查　/　橘猫初到北京',['进站','相遇','跟上'],['第一格先交代角色从哪里进入。','第二格检查两位角色的相对位置。','跟随动作要接住上一格，前期试稿尚未正式连载。']]
     }[id];
     const reel=()=>`<div class="sa-edit">${rows.map((r,n)=>btn(tag(r)+`<span>${[5,8,11,4].slice(n%2).map((a,z)=>`<i style="flex:${a+z}"></i>`).join('')}</span>`,()=>go({i:n}),i===n)).join('')}<i class="sa-pin" style="left:${34+i*17}%"></i></div>`;
     const strip=()=>{
       if(id==='cat'){
         const comic=rows.map((r,n)=>btn(svg(`<path d="M0 86H208M0 91H208" stroke="#fff3c169" stroke-width="1"/><g class="a-cat" transform="translate(${n*8},0)"><path d="M58 55L62 17L85 37L112 20L118 64Q80 108 58 55Z" fill="#f6a953"/><path d="M69 66l9 2m20 0 9-2" stroke="#743921"/>${dot(74,56,4,'#202f43')}${dot(96,56,4,'#202f43')}</g>${n>0?fig(n===1?174:152,63,'#699ea9'):''}`,208,104)+r,()=>go({i:n}),i===n)).join('');
         return wrap('a-catbook',wrap('a-catcover',pic('covers/cat.jpg','原创漫画 · 项目封面')+marker('分格示意 · 非原画'))+wrap('sa-frames',comic));
       }
       if(id==='short'){
         const cells=rows.map((t,n)=>btn(marker('0'+(n+1))+t,()=>go({i:n}),n===i)).join('');
         return panel(wrap('a-shot',pic('media/BV19UySzZEwn.webp','《孤独》公开海报')+marker('公开海报 · 非过程原画')),wrap('a-job',cells)+rule(4,i));
       }
       if(id==='songlab'){
         const plots=rows.map((t,n)=>btn(marker(pad(n+1))+t,()=>go({i:n}),n===i)).join('');
         return panel(wrap('a-trainwindow',pic('covers/songlab.jpg')+wrap('a-passing','')+marker(j?'站台 · 送行人':'车窗 · 乘客')),choose(['乘客讲述','送行人讲述'],'j')+wrap('a-lyrics',plots)+rule(3,i));
       }
       return wrap('a-post',marker('段落　/　'+pad(i+1))+rule(16,i*4+3)+reel()+tag('故事转折 → 分镜审核 → 首尾原画 → 制作'));
     };
     display(tag(title)+strip()+line(rows[i]+'　/　'+notes[i]),id==='cat'?'sa-rust':id==='short'?'sa-black':id==='songlab'?'sa-paper':'sa-violet');return;
   }
   throw Error('缺少互动设计 '+id);
 }
 paint();
 return ()=>{dead=true;release();root.removeEventListener('tide-select-entry',selectEntry);root.removeEventListener('click',tap);root.removeEventListener('touchstart',touch);root.removeEventListener('touchend',endTouch)};
}
(window.TideStudios ||= []).push({ids,render});
})();
