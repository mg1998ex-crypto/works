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
   root.innerHTML=`<div class="sa-box ${cl}">${html}</div>`;
   const b=q('button:not([aria-pressed=true])')||q('button');
   if(b)b.dataset.act='';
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
     display(`<div class="sa-pair"><div class="sa-vocab">${tag('一字三读')}<div class="sa-cross">生<sup>${reads[i]}</sup></div>${tag('用例 '+(i+1)+' / 3')}</div>
     <div>${tag('读音随语境变化')}${big(words[i].replace('生','<em>生</em>'))}${line(kana[i]+'　·　'+mean[i])}${choose(words)}</div></div>`,'sa-paper');return;
   }
   if(id==='cards'||id==='star'){
     const words=[['海','うみ','大海','sea/bow.webp'],['星','ほし','星星','sea/stars.webp'],['船','ふね','船','sea/deck.webp']],w=words[i],grade=s.g||{};
     const star=id==='star';
     display(`${tag(star?'界面试验　/　滑动切换词卡':'图像记忆　/　自编演示词组')}
     <div class="sa-memory">${btn(pic(w[3],w[0])+`<span>${s.flip?w[1]+'　'+w[2]:w[0]}</span>`,()=>go({flip:!s.flip}),false,'sa-flip',s.flip?'返回正面':'翻面看读音')}${star?`<b class="sa-star" aria-hidden="true">★</b>`:''}</div>
     ${row(btn(s.flip?'看正面':'翻卡',()=>go({flip:!s.flip})),...(star?[btn(s.night?'切回日间':'试试夜间',()=>go({night:!s.night}))]:['再练','记得','跳过'].map(t=>btn(t,()=>go({g:{...grade,[i]:t},i:(i+1)%3,flip:false})))),btn('下一张 →',()=>go({i:(i+1)%3,flip:false})))}
     ${line(star?(s.night?'夜间':'日间')+'　/　'+(i+1)+'　星星停在卡面外侧，中央留给文字。':words.map((w,z)=>w[0]+' · '+(grade[z]||'未评')).join('　'))}`,star&&s.night?'sa-violet':'sa-paper');return;
   }
   if(id==='verbs'){
     const [a,b,c,d]=[['読みます','読む','よむ','读'],['食べます','食べる','たべる','吃'],['出ます','出る','でる','出去']][i];
     const face=(t,n,reveal)=>pane(t,reveal?big(n):'<span class="sa-hide">先想一想</span>');
     display(`${tag('双面回忆　/　遮住一面，试说另一面')}<div class="sa-split">${face('礼貌形',a,!s.reverse||s.see)}${face('辞书形',b,s.reverse||s.see)}</div>${line(s.see?c+'　·　'+d:'用已知的一边，说出另一种形式。')}${row(btn(s.see?'遮住答案':'揭开答案',()=>go({see:!s.see})),btn('反向复问',()=>go({reverse:!s.reverse,see:false})),btn('换一词',()=>go({i:(i+1)%3,see:false})))}`,'sa-paper');return;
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
     <div class="sa-machine">${big(word[0])}${tag('词 '+seq[pos]+'　 /　'+word[1]+'　·　'+word[2])}<div class="sa-bars">${Array.from({length:39},(_,z)=>`<i style="height:${20+(z*29%77)}%;opacity:${Math.floor(z/13)===pos?1:0.19}"></i>`).join('')}</div>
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
     display(tag('联想实验　/　临时示例')+`<div class="sa-slip">${sets[i].map((t,z)=>`<b style="--r:${(z-1)*9}deg">${s.open?t:'？'}</b>`).join('')}</div>`+row(btn(s.open?'再抽一次':'抽三枚词签',()=>go({open:true,i:s.open?(i+1)%3:i})),...(s.open?[btn('暂存题面',()=>go({file:i}))]:[]),...(s.file!=null?[btn('找回题面',()=>go({open:true,i:s.file}))]:[]))+line(s.file!=null?'暂存 · '+sets[s.file].join(' ／ '):'抽一组词，给自己五分钟把它们连成一个故事。')+link('linggan/index.html','进入灵感 · 计时与写作'),'sa-rust');return;
   }
   if(id==='travel'||id==='portfolio'||id==='filmideas'){
     const [title,paths,opts,notes,bg]=({
       travel:['旅行愿望　·　参考路线示意',[['清晨 · 港口','午后 · 书店','日落 · 海堤'],['第一天 · 港口','第二天 · 书店','第三天 · 海堤']],['一天走完','想慢一点'],['把三处停留放在同一天。','每天只留一处主要目的地，给散步留白。'],'sea/bow.webp'],
       portfolio:['找一款练读音的工具',[['项目分类','App · 日语学习','日语汉字词卡'],['学习与训练','语言学习 · 日语','日语汉字词卡']],['从作品找','从能力找'],['类别入口通往同一件作品。','学习分支的词汇与活用也能找到这件作品。'],'sea/map.webp'],
       filmideas:['飞行汽车　/　车队首稿的路线推演',[['起跑','弯道','交接区'],['起飞','气流','空中会合']],['地面赛道','空中航线'],['道路决定行驶方向。','离开道路，怎样让队友在空中找到彼此？接力规则尚未确定。'],'covers/filmideas.jpg']
     })[id];
     display(tag(title)+`<div class="sa-map">${pic(bg)}${svg(trail(i?'M26 133 Q75 -24 199 55 T350 31':'M26 133 Q125 56 195 107 T350 98')+dot(26,133)+dot(i?199:195,i?55:107)+dot(350,i?31:98))}</div>`+choose(opts)+`<div class="sa-road">${paths[i].map((v,z)=>btn(v,()=>go({j:z}),j===z)).join('')}</div>`+line(paths[i][j]+'　／　'+notes[i]+(id==='travel'?' 示意地点，未核实路线。':''))+(id==='portfolio'?link('#piece/kanji','核对终点 · 日语汉字词卡'):''),'sa-radio');
return;
   }
   if(id==='newsreader'){
     const pool=[['影像','本地','试拍记录'],['工具','本地','词卡原型'],['工具','海外','产品观察']],found=pool.filter(a=>a[0]===['影像','工具'][i]&&a[1]===['本地','海外'][j]);
     display(tag('版面构想　/　自拟样例')+big('航海日报')+choose(['影像','工具'])+choose(['本地','海外'],'j')+line(found.length?found[0].join('　/　')+'　·　署名与原文链接待接入':'此交集暂时没有稿件。'),'sa-paper');return;
   }
   const films=[["BV1fTUxzVEXd", "灵魂 · 录音棚演唱版", "04:10", "音乐视频", "从录音棚里的独唱切回雪地上的足迹，指间的白花在记忆中开成花冠。"], ["BV17gUWzeEJH", "灵魂 · 安娜斯塔夏", "04:18", "游戏剪辑", "把至冬女皇的故事剪进一首歌。歌声停下后，还留了八秒，陪她在树下坐一会儿。"], ["BV1bkCyzeEnP", "布衣浩荡 · 拉萨独行", "03:25", "动画 MV", "一本旅行书引出一段独行。穿过八廓街，沿着白墙登上山顶，终于看见地图上的那条河。"], ["BV1sSCyzfEXN", "特别的人", "04:23", "动画混剪", "以《你的名字。》中的错身与寻找回应歌里的提问。彼此看不见的时候，对方也在找我吗？"], ["BV1zgkezQE2X", "云开见阳", "04:40", "动画混剪", "把《天气之子》里的阴雨、光线和晴空重新编排，跟着旋律等待云开。"], ["BV1rAkazUEXb", "众生执", "04:07", "游戏剪辑", "九种人格，九种放不下。借《原神》人物的不同选择，试着从群像里读出各自的执念。"], ["BV1pv15zyErd", "布衣浩荡 · 平视古今帝王", "03:25", "动画 MV", "下夜班的女工在早班车上翻开秦汉图册。后来，她亲手磨出镜片，抬头望向古人头顶的星空。"], ["BV1Nh15zEEyX", "初めて", "04:03", "动画 MV", "婚宴上推开一扇门，林砚舟回到十七岁的夏天。故事取材参考《夏洛特烦恼》。"], ["BV19UySzZEwn", "孤独", "02:51", "动画 MV", "人鱼寻找旧城里的一点回声，云上的夸父追着太阳。海面把两个神话世界隔开。"], ["BV1n6yhzpEoL", "再见北京", "05:02", "音乐视频", "离开一座生活过的城市，也要给下一段路留出位置。一首写给北京的告别曲。"], ["BV1Gxsn6VEJN", "天赋异禀", "04:19", "音乐视频", "当身边的人都在问你飞得多高，还有谁会停下来，问你累不累？"], ["BV1ecsH6EEks", "歌曲", "04:34", "早期投稿", "保留最初投稿时的名字，回听这段早期音乐。"], ["BV1k1sn68Ey5", "消愁酒馆", "04:34", "早期投稿", "从《消愁酒馆》听起，回到这个账号最早的一批创作。"]];
   if(id==='music'){
     const tracks=[['buyi','布衣浩荡'],['hajimete','初めて'],['chaoshan','全景潮汕 · 第一声鼓']];
     const [src,title]=tracks[i];
     const asTime=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
     display(`${tag('累计创作 117 首　/　本站试听 3 首')}<div class="sa-pair"><div class="sa-deck"><div class="sa-disc">${pic('listen/'+src+'.svg','唱片标签')}</div><div class="sa-arm"></div>${[0,1,2,3,4].map(z=>`<i style="--n:${z}">${z%2?'♪':'♫'}</i>`).join('')}</div><div>${big(title)}<div class="sa-time" aria-live="off">片段载入中</div><audio preload="metadata" controls playsinline src="media/${src}.mp3"></audio>${row(btn('试听片段',()=>{},true,'sa-play'),btn('换一首 →',()=>go({i:(i+1)%3,t:0})))}</div></div>${chooseTracks()}`,'sa-radio');
     function chooseTracks(){return row(...tracks.map((t,z)=>btn(t[1],()=>go({i:z,t:0}),i===z)))}
     const audio=q('audio'),deck=q('.sa-deck'),toggle=q('.sa-play'),time=q('.sa-time');
     toggle.removeAttribute('aria-pressed');
     const sync=()=>{deck.classList.toggle('turning',!audio.paused);toggle.textContent=audio.paused?'试听片段':'暂停试听'};
     events[toggle.dataset.sa]=()=>{audio.paused?audio.play().catch(()=>time.textContent='请使用下方播放器重试'):audio.pause()};
     const progress=()=>{if(!Number.isFinite(audio.duration)||!audio.duration)return;time.textContent=asTime(audio.currentTime)+' / '+asTime(audio.duration);deck.style.setProperty('--tick',audio.currentTime/audio.duration);if(Math.floor(s.t||0)!==Math.floor(audio.currentTime))remember({t:Math.floor(audio.currentTime)})};
     audio.onloadedmetadata=()=>{if(s.t&&s.t<audio.duration)audio.currentTime=s.t;progress()};audio.ontimeupdate=progress;audio.onplaying=audio.onpause=sync;audio.onerror=()=>time.textContent='片段未载入，请从音乐页重试';return;
   }
   if(id==='demos'){
     display(tag('档案规模　/　11 个题名 · 16 份试听')+`<div class="sa-lp">${Array.from({length:11},(_,z)=>btn(pad(z+1),()=>go({i:z}),i===z)).join('')}</div>`+pane('题签 '+pad(i+1)+'　·　版本对照示意',row(btn('视角 A',()=>go({j:0}),!j),btn('视角 B',()=>go({j:1}),!!j))+line(j?'旁观者 · 看得见他转身，听不见他心里说的话。':'当事人 · 有哪些感受只有叙述者自己能说？'))+line('仅示意比较方式，未公开的版本不播放。')+link('listen/index.html','听已公开片段'),'sa-rust');return;
   }
   if(['film','souls','isolated'].includes(id)){
     const iso=id==='isolated',souls=id==='souls',z=iso?8:i;const [bv,name,len,cat,detail]=films[z];
     const gallery=souls?films.slice(0,2):films;
     const nav=iso?choose(['封面与开场','眨眼的切点','下一镜头']):`<div class="sa-reel">${gallery.map(([key,title,dt,type],n)=>btn(pic('media/'+key+'.webp')+`<b>${title}</b>${tag(type+' · '+dt)}`,()=>go({i:n}),n===i)).join('')}</div>`;
     display(tag(iso?'重制分镜　/　54 张原画 · 仅展示已公开海报':souls?'《灵魂》　/　两版公开影像':'大海火焰　/　13 条 B 站投稿　·　左右滑动选片')+`<div class="sa-cinema">${pic('media/'+bv+'.webp',name)}<div>${tag(cat+'　/　'+len)}${big(name)}${line(iso?['先辨认海面上下的两个世界。','用眨眼观察开场动作如何连接下一格。','转到下一镜，检查人物轮廓和画风是否延续。'][i]:detail)}${link('https://www.bilibili.com/video/'+bv+'/', '到 B 站观看',true)}</div></div>`+nav+(souls?line(i?'游戏剪辑 · 歌声结束后保留片尾停顿。':'录音棚演唱 · 让独唱和记忆镜头互相接续。'):''),'sa-black');
     const reel=q('.sa-reel'),chosen=q('.sa-reel [aria-pressed=true]');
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
     display(tag(code==='town-story'?'故事过场　/　《第一碗》':label)+(id==='games'?row(...titles.map((t,n)=>btn(t,()=>go({i:n,j:0,t:null}),i===n))):'')+`<div class="sa-movie"><video playsinline controls muted preload="metadata" aria-label="${safe(label)}" poster="cuts/${code}-${j%3}.jpg" src="media/${code}.mp4"></video><div class="sa-slots">${cues.map(([start,title],n)=>btn(pic('cuts/'+(n===3?'town-story':game)+'-'+n%3+'.jpg')+`<span>${title}</span>`,()=>go({j:n,t:null}),n===j)).join('')}</div></div>`+line('◷ '+at+' 秒　·　'+name+'　/　'+info),'sa-black');
     const v=q('video');v.onloadedmetadata=()=>{if(pos<v.duration)v.currentTime=pos};
     v.ontimeupdate=()=>{if(!dead&&v.isConnected&&Math.floor(v.currentTime)!==Math.floor(s.t??at))remember({t:Number(v.currentTime.toFixed(1))})};
     v.onerror=()=>{if(v.isConnected)v.replaceWith(Object.assign(document.createElement('div'),{className:'sa-lost',textContent:'录像未载入，仍可点击各帧阅读片段说明。'}))};return;
   }
   if(id==='mechanic'){
     display(tag('环境信号　/　对照《潮灯镇》')+`<div class="sa-cinema">${pic('cuts/light-'+i+'.jpg','实机片段截图')}<div>${plate(['看见灯光','靠近街灯','转向远景'][i],['灯架标出近处的边界。','接近时，玩家能否判断点灯距离？','远处灯塔接替近处街灯，玩家是否会自然转向仍待观察。'][i])}${link('#piece/light','在实机片段里核对')}</div></div>`+choose(['环境','行动','反馈']),'sa-radio');
return;
   }
   if(id==='thaw'){
     const y=[30,64,99][i];
     display(tag('玩法草案　/　示意剖面')+svg(`<path fill="#6ddced66" stroke="#a2e3ef" d="M40 86 H${i===2?148:340} ${i===2?'Q190 173 232 86 H340':''}V156 H40 Z"/>${dot(190,y,34,'#ff642533')}${dot(190,y,23,'#f67832')}${dot(183,y-8,10,'#ffd989')}${trail('M24 31v119 M17 57h14 M17 85h14 M17 114h14','#82ccda')}`)+choose(['接触前','接触','停止'])+line(['先给铁球一个可辨认的起点。','冰层首次变化时，该用什么告诉玩家？','球停在哪里，下一次选择才有意义？仅为玩法草图。'][i]),'sa-radio');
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
     const table=['table','murder','ten'].includes(id), a=i===1?'#779caa':'#ffe4a0',b=i===0?'#779caa':'#9ce7d6';
     const diagram=table?svg(`<ellipse cx="190" cy="105" rx="138" ry="42" fill="#835139" stroke="#d6ab7f"/>${fig(90,56,a)}${fig(290,56,b)}<g transform="translate(${[94,227,161][i]},76)"><rect width="59" height="43" rx="4" fill="#fff7df"/><path d="M0 0L30 27L59 0" stroke="#966640"/></g>`):
     svg(trail(id==='quest'?'M55 125L190 79L325 34':'M48 44 L190 118 L332 44','#8eaab5')+[0,1,2].map(z=>{const X=id==='quest'?55+z*135:[48,332,190][z],Y=id==='quest'?[125,79,34][z]:[44,44,118][z];return dot(X,Y,z===i?34:21,z===i?'#eeb874':'#254854')+`<text x="${X}" y="${Y+6}" font-size="18" text-anchor="middle" fill="${z===i?'#2e2922':'white'}">${pad(z+1)}</text>`}).join(''));
     display(tag(label)+`<div class="sa-pair">${diagram}<div>${plate(cards[i],notes[i])}</div></div>`+choose(choices)+(id==='catgame'&&i?link(i===1?'#piece/cat':'#piece/town','查看关联档案'):'')+(id==='ten'?choose(['二维试拍','真人试拍'],'j')+line(j?'观察面部识别和年龄变化。':'对照两个角色的轮廓与朝向。'):''),table?'sa-rust':'sa-violet');return;
   }
   if(id==='bound'){
     const pages=['扫码进入','答题页','结束提示','后续入口'];
     display(`<div class="sa-pair"><div class="sa-phone">${tag(pad(i+1)+'　/　流程示意')}${plate(pages[i],['扫码演示入口占位','在报告重要决定之前，有没有先问过对方的想法？','所选答复 · '+(s.answer||'未选择')+'。只演示流程，不生成评估结论。','联系区域留空，不采集个人信息。'][i])}${i===1?row(...['有','暂时没有'].map(a=>btn(a,()=>go({i:2,answer:a})))):next(['进入示例','下一步','查看后续','再看一次'])}</div>${line('亲子沟通问卷原型　/　沿着手机页查看答题过程。')}</div>`,'sa-violet');return;
   }
   if(id==='logo'||id==='fashion'){
     const logo=id==='logo';
     const title=logo?['标志原稿','单色预览','圆形头像','缩小预览']:['整体','外套','鞋履','配饰'];
     const choices=logo?['方向一','方向二','方向三']:['驼色通勤','橄榄工装','藏蓝层次'];
     const images=choices.map((a,z)=>btn(`<span class="sa-window">${pic(logo?'media/sign'+z+'.webp':'looks/001'+'ABC'[z]+'.webp',a)}</span><b>${a}</b>`,()=>go({j:z}),j===z)).join('');
     const explain=['驼色大衣、深棕短靴与托特包　·　候选','橄榄棕短外套、黑色工装靴与邮差包　·　待确认','藏蓝长大衣、深棕皮鞋与围巾　·　候选'];
     display(tag(logo?'大海火焰　/　三份提案':'配色 001　/　76 组 · 228 套')+`<div class="sa-sets sa-cut${i}">${images}</div>`+choose(title)+line(choices[j]+'　/　'+title[i]+'　'+(logo?['对照海、火焰与剑的轮廓。','去掉色彩后，还能读出主要形状吗？','看圆形边界有没有截断标志。','缩到头像尺寸，比较负形与笔画。'][i]:explain[j])),'sa-paper');return;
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
     const head=fig(95,45,'#eecb9e',.83),ghost=`<rect x="${[58,30,36][i]}" y="${[10,58,18][i]}" width="${[78,130,120][i]}" height="${[40,74,137][i]}" stroke="#f9cd77" stroke-dasharray="4 4"/>`;
     const art=svg(`${head}${cloth}${id==='oc'?ghost:''}${[0,1,2].map(z=>`<rect x="${z*25+60}" y="163" width="25" height="5" fill="${colors[z]}"/>`).join('')}`,190,180);
     display(tag(label)+`<div class="sa-pair"><div class="sa-dress">${art}</div><div>${choose(blocks,'j')}${plate(opts[i],blocks[j]+'　·　'+(id==='dictionary'&&j?['夹克','夹克 · 棉布','夹克 · 棉布 · 工装感'][i]:notes[i])+(id==='mirror'&&j?' 门店配合属于待验证设想。':''))}${choose(opts)}</div></div>`,'sa-violet');return;
   }
   if(id==='fabric'){
     display(tag('布边与绳结　/　连接设想')+svg(`<path fill="#daac72" d="M25 14H144L152 158H25Z"/><path fill="#68b8b5" d="M355 14H236L228 158H355Z"/>${[39,84,129].map((y,z)=>trail('M125 '+y+'q40 -29 65 0t65 0M125 '+y+'q40 29 65 0t65 0',i===z?'#fff7c9':'#9aaeb6',i!==z)+dot(190,y,i===z?9:4)).join('')}`)+choose(['上缘','中段','下摆'])+line(['拉近上缘后，布面会不会起褶？','中段收紧时，左右布边要留多大活动空间？','下摆留开口是否更利于走动？'][i]+'　材料与承重均未试验。'),'sa-radio');
return;
   }
   if(id==='screen'||id==='weiping'){
     const screen=id==='screen';
     display(tag(screen?'循环试验　/　原创风景示意':'镜头重制　/　首尾构图示意')+`<div class="sa-window sa-sweep ${j?'sa-narrow':''}">${screen?svg(`<path fill="#98ced1" d="M0 0H380V172H0Z"/>${dot(310,45,22,'#ffefd5')}<path fill="#649985" d="M0 70 Q130 135 230 104T380 70V172H0Z"/>${Array.from({length:17},(_,z)=>dot((z*67)%370,22+z*7,3,'#ffe5ed')).join('')}`):svg(fig(125,104,'#e6b566',2.8)+fig(214,104,'#649baa',2.8)+trail('M0 121H380','#eeeeee',true))}<div class="sa-divider"></div></div>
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
     display(tag(glyph?'字形对位示意　/　非字典原件':sword?'暂停档案　/　姿态复核示意':'相邻镜头　/　末帧与起帧')+`<div class="sa-grid">${svg(art)}</div>`+choose(labels)+line(explanation[i]),'sa-radio');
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
     const art={life:trail('M32 32H178Q259 32 340 88',i===1?'#6e917d':'#fed293')+trail('M32 143H178Q259 143 340 88',i===0?'#6e917d':'#6ad3d5')+dot(340,88,i===2?13:4),
       animate:[0,1,2].map((z)=>trail('M96 89L294 '+(34+z*54),i===z?'#ffda90':'#7699aa',z!==0)+dot(294,34+z*54,i===z?12:5)).join('')+dot(96,89,10),
       door:'<rect x="152" y="13" width="77" height="145" stroke="#ecb772" stroke-width="4"/>'+fig(i===0?83:286,96)+`<path fill="#e3bb74" d="M152 13L${[229,171,199][i]} 40V132L152 158Z"/>`,
       virtual:fig(190,87,'#ffca90',2)+trail('M29 138H351 M82 149H298','#bee9ee')+dot(52,39,6,'#f78d85')};
     const visual=art[id]?svg(art[id]):id==='daily'?`<div class="sa-month">${Array.from({length:21},(_,z)=>`<i>${pad(z+1)}</i>`).join('')}</div>`:`<div class="sa-script">${[0,1,2].map((z)=>btn(tag(pad(z+1))+'　'+labels[z],()=>go({i:z}),i===z)).join('')}</div>`;
     display(tag(title)+`<div class="sa-pair">${visual}<div>${plate(labels[i],notes[i])}</div></div>`+((art[id]||id==='daily')?choose(labels):next(['翻到第二栏','翻到第三栏','回到第一栏'])),look);return;
   }
   if(['short','mvwork','songlab','cat'].includes(id)){
     const [title,rows,notes]={
       short:['制作工单　/　《孤独》原画记录',['意象','首帧','尾帧','审核'],['把一句歌词留下的画面放进镜头。','确认动作从哪里发起。','保留原来剪点，确认动作停在哪里。','54 张原画是材料量，每镜仍须单独核对。']],
       mvwork:['剪辑台　/　制作顺序示意',['歌曲段落','故事转折','分镜编号','剪点'],['先找情绪开始变化的段落。','确定谁的决定带来变化。','同一镜的首尾原画要在生成之前审核。','更换制作工具后仍看原剧情与剪点有没有保留。']],
       songlab:['故事与节奏　/　叙述视角示例',['出发','离别','回望'],j?['送行人看得见车门关闭。','他只能从玻璃外看见一只挥动的手。','车开走以后，站台慢慢空了。']:['乘客听见发车铃。','他从车窗里看见送行的人。','沿途的灯影替换了站台。']],
       cat:['分格检查　/　橘猫初到北京',['进站','相遇','跟上'],['第一格先交代角色从哪里进入。','第二格检查两位角色的相对位置。','跟随动作要接住上一格，前期试稿尚未正式连载。']]
     }[id];
     const strip=id==='cat'?`<div class="sa-frames">${rows.map((r,n)=>btn(svg(`<path d="M58 55L62 17L85 37L112 20L118 64Q80 108 58 55Z" fill="#f6a953"/>${dot(74,56,4,'#202f43')}${dot(96,56,4,'#202f43')}${n>0?fig(n===1?174:143,63):''}`,208,104)+r,()=>go({i:n}),i===n)).join('')}</div>`:
     `<div class="sa-edit">${rows.map((r,n)=>btn(tag(r)+`<span>${[5,8,11,4].slice(n%2).map((a,z)=>`<i style="flex:${a+z}"></i>`).join('')}</span>`,()=>go({i:n}),i===n)).join('')}<i class="sa-pin" style="left:${34+i*17}%"></i></div>`;
     display(tag(title)+(id==='songlab'?choose(['乘客讲述','送行人讲述'],'j'):'')+strip+line(rows[i]+'　/　'+notes[i]),id==='cat'?'sa-rust':'sa-violet');return;
   }
   throw Error('缺少互动设计 '+id);
 }
 paint();
 return ()=>{dead=true;release();root.removeEventListener('click',tap);root.removeEventListener('touchstart',touch);root.removeEventListener('touchend',endTouch)};
}
(window.TideStudios ||= []).push({ids,render});
})();
