/* 海上工作间 · 所有切换仅改变当前浏览器的示例。媒体取自原作品公开目录。 */
(()=>{
'use strict';
const presets={};
let kind='system';
function craft(id,title,draw,tag='交互示意'){presets[id]={kind,title,draw,tag}}
const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
line=(d,cls='')=>`<path d="${d}" class="${cls}"/>`,
circ=(x,y,r,cls='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`,
label=(x,y,l,cls='')=>`<text x="${x}" y="${y}" class="${cls}">${l}</text>`,
rect=(x,y,w,h,cls='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="${cls}"/>`,
rot=(a,x,y,s)=>`<g transform="rotate(${a} ${x} ${y})">${s}</g>`,
svg=(s,c='')=>`<svg class="sc-art ${c}" viewBox="0 0 300 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`,
t=(a,b,c='')=>`<div class="sc-message ${c}"><b>${a}</b><span>${b}</span></div>`,
duo=(a,b,c,d,i=-1)=>`<div class="sc-duo">${t(a,b,i===0?'sc-lit':'')}${t(c,d,i===1?'sc-lit':'')}</div>`,
flow=(a,i)=>`<div class="sc-flow">${a.map((v,n)=>`<span class="${n<=i?'sc-lit':''}">${v}</span>`).join('<i aria-hidden="true">›</i>')}</div>`,
paper=(words,i,fold='')=>`<div class="sc-folio ${fold}">${words.map((w,n)=>`<div class="${i===n?'sc-picked':''}"><small>${String(n+1).padStart(2,'0')}</small><b>${w}</b></div>`).join('')}</div>`,

ticks=(n,active)=>`<div class="sc-ticks">${list(n,i=>`<i class="${i<active?'sc-lit':''}"></i>`)}</div>`,
rings=(cx,cy,r,n,i)=>list(n,j=>rot(j*360/n,cx,cy,line(`M${cx} ${cy-r}v${j%3?5:10}`,j===i?'hot':''))),
ink=(words,i)=>`<div class="sc-manuscript">${words.map((w,j)=>j===i?`<mark>${w}</mark>`:w).join('　')}</div>`,
dial=(a,i)=>svg(circ(150,80,71,'thin')+rings(150,80,67,36,i*3)+circ(150,80,44)+circ(150,80,31,'halo')+rot(i*30,150,80,line('M150 80V24','hot'))+circ(150,80,5,'dot')+label(53,85,a[0])+label(247,85,a[1])),
stage=(drawing,info)=>`<div class="sc-pair"><div>${drawing}</div><div>${info}</div></div>`,
branches=(root,opts,i,note='')=>svg(rect(5,55,94,42,'panel')+label(52,81,root)+opts.map((v,j)=>{let y=80+(j-(opts.length-1)/2)*38;return line(`M99 76C150 76 128 ${y} 174 ${y}`,j===i?'hot':'thin')+circ(174,y,4,j===i?'dot':'')+rect(182,y-15,110,30,j===i?'halo':'')+label(237,y+5,v,j===i?'focus':'')}).join('')+label(53,128,note));
// 附图始终随对应选项更新。日期和输入均为本地示意。
function device(id,i,j){
 const outlines={
  'quality-check':()=>svg(rect(55,18,190,110,'panel')+rect(68,30,164,84,'thin')+line('M122 128L116 141H184L178 128')+line(i===1?'M134 40L166 72M166 40L134 72':i?'M98 45H202M98 57H174M98 69H192':'M123 55H177M150 35V75','hot')+label(150,99,['待打开','打不开','补测翻页'][i])),
  'method-audit':()=>svg(rect(29,12,109,135,'panel')+rect(162,12,109,135,'panel')+list(3,n=>line(`M42 ${50+n*32}H121M177 ${50+n*32}H252`,n===i?'hot':'thin'))+line(`M105 ${50+i*32}l39 -21M159 ${28+i*32}l40 22`,'thin')+label(83,32,'原方法')+label(216,32,'工具')+label(150,57+i*32,'?','focus')),
  'process-library':()=>svg(line('M27 115Q15 35 48 35H252Q282 35 272 115','thin')+list(4,n=>rect(21+n*66,51,56,70,n===3-i?'halo':'panel')+circ(49+n*66,49,6,n===3-i?'dot':'')+label(49+n*66,91,['人物','场景','章节','审稿'][n]))+line(`M${49+(3-i)*66} 49V34H47`,'hot')),
  'consulting-flow':()=>svg(line('M15 17H174V61H57L28 76V61H15ZM283 87H119V131H241L262 147V131H283Z','thin')+label(95,44,['想整理资料','还没说完','想找旧版本','是的'][i])+label(201,114,['为什么？','现在报价？','改稿时用？','确认版本'][i],'focus')+line(i===1?'M62 96L83 117M83 96L62 117':'M90 62L103 94H116','hot')),
  'customer-view':()=>svg(rect(55,3,83,152,'panel')+rect(162,3,83,152,'panel')+list(2,n=>rect(63+n*107,28,67,44,'thin')+line(`M67 ${84+n*3}h56M67 ${93+n*3}h36`)+rect(65+n*107,110,63,25,n===1&&i?'thin':'halo')+label(97+n*107,127,n===1&&i?'哪本书？':'继续'))+label(98,55,'书名')+label(205,55,i?'？':'封面')+(i===2?circ(205,53,29,'hot'):'')),
  'strategy-studio':()=>svg(list(3,n=>rot(6*(n-1),46+n*103,80,rect(11+n*103,28,74,104,i&&n===2?'thin':'panel')+circ(48+n*103,64,20,i&&n===2?'thin':'halo')+label(48+n*103,70,i&&n===2?'×':'◆','focus')+label(48+n*103,111,['人员','材料','场地'][n])))),
  'qa-research':()=>svg(rect(48,18,134,107,'panel')+list(4,n=>line(`M65 ${43+n*18}h${n===i?55:96}`,n===i?'hot':'thin'))+line('M193 116L232 151','hot')+circ(169,88,40,'panel')+label(169,95,i?'未知':'地图','focus')),
  'market-watch':()=>svg(rect(30,18,240,116,'panel')+rect(54,47,72,48,'halo')+label(90,76,'试用入口')+rect(179,47,70,48,'thin')+label(214,76,i?'未见':'待查')+line(i?'M150 11V143':'M264 11V143','hot')),
  'sales':()=>svg(list(3,n=>rect(n===1?58:14,8+n*51,226,40,n===i?'halo':'thin')+label(n===1?171:127,33+n*51,['想给全组用','下周要演示','预算还没定'][n]))+line(`M${i===1?26:250} ${27+i*51}h20`,'hot')),
  'ecom':()=>svg(list(2,n=>rect(20+n*142,46,119,88,'panel')+line(`M${14+n*142} 46h131l-16 -26h-99Z`,'hot')+rect(33+n*142,63,94,45,i===2?'thin':'halo')+label(80+n*142,89,n?'淘宝':'独立站'))+line(i===2?'M146 63L160 104M160 63L146 104':'M141 84H160','hot')),
  'review':()=>svg(list(2,n=>rect(7+161*n,31,126,111,'panel')+list(3,k=>line(`M${27+n*161+k*39} 19v22`))+label(70+161*n,83,n?'次日':'当天','focus')+label(70+161*n,113,n?(i?'补内页':'空白'):'封面'))+line(i?'M104 73H200L194 68':'M108 73H149L141 68','hot')),
 };
 return outlines[id]?`<div class="sc-figure">${outlines[id]()}</div>`:''
}
const tabsFor={brain:'j',manage:'i',notes:'j','study-log':'i',marketing:'i',news:'i','brief-maker':'i',cardsbiz:'j','business-cases':'i',newsector:'i',workshop:'i'};
function makeTabs(panel,id,model){
 const key=tabsFor[id];if(!key)return;
 panel.querySelectorAll('.sc-folio>div').forEach((el,n)=>{
   const k=id==='brief-maker'?n+1:n;if(id==='marketing'&&n!==0)return;
   const b=document.createElement('button');
   b.type='button';b.className='sc-tab';b.setAttribute('aria-pressed',String(model[key]===k));
   const dest=id==='marketing'?1-model.i:id==='brief-maker'&&model.i===k?0:k;
   b.dataset.scVal=JSON.stringify({[key]:dest});
   b.setAttribute('aria-label',id==='marketing'?'切换读者身份':el.innerText.trim().replace(/\n/g,' '));
   el.append(b);
 })
}


function render({id,x,root,state={},save}){
 const spec=presets[id],data={i:0,j:0,k:0,...state};
 root.classList.add('sc');root.dataset.sc=id;
 root.innerHTML=`<section class="sc-frame sc-${spec.kind}"><header class="sc-header"><span>${spec.title}</span><em>${spec.tag}</em></header><div class="sc-movie"></div><div class="sc-bench" aria-live="polite" aria-atomic="true"></div></section>`;
 const bench=root.querySelector('.sc-bench'),movie=root.querySelector('.sc-movie');
 let count=0,ended=false,release;
 const button=(txt,v,sel='',cls='')=>`<button type="button" data-sc-val='${JSON.stringify(v)}' ${!count++?'data-act':''} ${sel===''?'':`aria-pressed="${!!sel}"`} class="${cls}">${txt}</button>`;
 const buttons=(arr,key='i',cls='')=>`<div class="sc-controls ${cls}">${arr.map((v,k)=>button(v,{[key]:k},k===data[key])).join('')}</div>`;
 const act=(txt,val)=>`<div class="sc-controls">${button(txt,val,'','sc-primary')}</div>`;
 function draw(focus=false){
  const prev=bench.querySelector(':focus'), pos=[...bench.querySelectorAll('button')].indexOf(prev);
  count=0;
  const {i,j,k}=data;
  const cycle=(opts,key='i')=>act(opts[data[key]],{[key]:(data[key]+1)%opts.length});
  const range=(label,value,min,max,key='i')=>`<label class="sc-range"><span>${label}</span><input type="range" aria-label="${label}" min="${min}" max="${max}" value="${value}" data-range="${key}"></label>`;
  const args={i,j,k,button,buttons,act,cycle,range,data};
  const body=spec.draw(args);
  const oldRange=bench.querySelector('input:focus'),val=oldRange?.dataset.range;
  bench.innerHTML=device(id,i,j)+body;makeTabs(bench,id,data);
  if(val)bench.querySelector('input[data-range="'+val+'"]')?.focus({preventScroll:true});
  else if(focus&&pos>=0)bench.querySelectorAll('button')[pos]?.focus({preventScroll:true});
  
 }
 function update(part,focus=true){Object.assign(data,part);save({...data});draw(focus)}
 bench.addEventListener('click',e=>{const b=e.target.closest('button[data-sc-val]');if(b)update(JSON.parse(b.dataset.scVal))});
 bench.addEventListener('input',e=>{if(!e.target.dataset.range)return;const q=e.target.dataset.range;data[q]=+e.target.value;save({...data});const tmp=document.createElement('div');tmp.innerHTML=spec.draw({i:data.i,j:data.j,k:data.k,button,buttons,act,cycle:(opts,key='i')=>act(opts[data[key]],{[key]:(data[key]+1)%opts.length}),range:label=>'<label class="sc-range"><span>'+label+'</span></label>',data});[...tmp.children].forEach((el,n)=>{if(el.matches('.sc-range'))bench.querySelector('.sc-range span').textContent=el.textContent;else bench.children[n]?.replaceWith(el)})});
 if(id==='ai'||id==='h3'){
   const h=id==='h3',file=h?'h3':'system',marks=h?[0,61/24,123/24]:[0,12,22,27,32,37,42];
   movie.innerHTML=`<div class="sc-screen"><video src="media/${file}.mp4" preload="metadata" controls muted playsinline poster="media/${file}.webp" aria-label="${h?'字形动画实测':'个人 AI 原型演示'}"></video><div class="sc-fallback" hidden>此处无法播放，仍可使用下方标记查看内容。</div></div><label class="sc-scrub"><output>定位</output><input type="range" aria-label="逐帧定位" min="0" max="${h?123:1223}" value="0" step="1"/></label>`;
   const video=movie.querySelector('video'),slider=movie.querySelector('input'),out=movie.querySelector('output');
   video.addEventListener('error',()=>movie.querySelector('.sc-fallback').hidden=false);
   let pending=null,bufferURL='',fetching=false;
   const ctrl=new AbortController(), fallback=movie.querySelector('.sc-fallback');
   const announce=f=>{slider.value=String(f);out.textContent=h?`第 ${f+1} / 124 帧`:`00:${String(Math.floor(f/24)).padStart(2,'0')} / 00:51`};
   const at=s=>Math.max(0,Math.min(+slider.max,Math.floor(s*24+.001)));
   const apply=f=>{announce(f);data.time=f/24;const idx=marks.reduce((a,v,k)=>v<=data.time?k:a,0);if(idx!==data.i){data.i=idx;draw()}save({...data})};
   announce(at(data.time??marks[data.i]));
   // Some static servers answer 200 to a range request. Buffer only on explicit seek.
   async function buffer(){
     if(fetching||bufferURL||ended)return;
     fetching=true;
     try{
       const response=await fetch(video.src,{signal:ctrl.signal});
       if(!response.ok)throw Error('video');
       const blob=await response.blob();
       if(ended)return;
       bufferURL=URL.createObjectURL(blob);video.src=bufferURL;
     }catch(e){if(!ended){fallback.hidden=false;fallback.textContent='这次未能定位片段，先按标记阅读说明。'}}
     finally{fetching=false}
   }
   function seek(s){
     pending=s;apply(at(s));video.pause();
     if(video.readyState<1||ended)return;
     if(s>0&&/^https?:/.test(video.src)&&(!video.seekable.length||video.seekable.end(video.seekable.length-1)<s-.01)){buffer();return}
     video.currentTime=s;
     if(at(video.currentTime)===at(s))pending=null;
   }
   video.addEventListener('loadedmetadata',()=>{if(ended)return;const last=pending??data.time??marks[data.i];if(last>0)seek(last);else pending=null});
   slider.oninput=()=>seek(+slider.value/24);
   const time=()=>{if(ended||video.readyState===0||fetching)return;if(pending!==null){if(at(video.currentTime)!==at(pending))return;pending=null}apply(at(video.currentTime))};
   video.addEventListener('timeupdate',time);
   video.addEventListener('pause',time);
   video.addEventListener('seeked',time);
   video.addEventListener('play',()=>{if(!fetching)pending=null});
   release=()=>{ctrl.abort();video.pause();if(bufferURL)URL.revokeObjectURL(bufferURL)};
   bench.addEventListener('click',e=>{const b=e.target.closest('button[data-sc-val]');if(!b)return;const part=JSON.parse(b.dataset.scVal);if('i' in part)seek(marks[part.i])});

 }
 draw();
 return ()=>{ended=true;release?.()};
}
craft('ai','夜舱 · 任务交接',({i,cycle,buttons})=>flow(['结果','条件','任务包','镜头','人工核验'],[0,0,1,2,3,3,4][i])+t(...[
 ['工作台唤醒','先看一条宣传片的交接过程。下方可随时切到关键时刻。'],
 ['12 秒 · 明确产出','这次交付一条宣传片。旧稿只有在确认用于本次任务后才进入工作台。'],
 ['22 秒 · 确认条件','已有的设备与制作条件交给执行岗位，新增限制仍须本人确认。'],
 ['27 秒 · 看交接记录','上一版的制作约定与本次任务包一起核对。哪一稿继续用，由本人决定。'],
 ['32 秒 · 分镜','核对这一镜的画面、动作和声音，保留可回查的文字依据。'],
 ['37 秒 · 生成入口','镜头说明进入本地生成流程，录屏中的操作不会在这里执行。'],
 ['42 秒 · 人来拍板','看生成的镜头，人工判断是否采用。完成生成不能代替采用决定。']
][i])+cycle(['转到目标选择','看制作条件','定位交接处','查看分镜','对照生成入口','跳到人工核验','回到开场'])+buttons(['开场','目标','条件','交接','分镜','生成','核验']),'原型录屏 · 51 秒');
craft('h3','H3 · 样片检验台',({i,j,cycle,buttons})=>ticks(18,[1,9,18][i])+duo(['开场帧','中间帧','末帧'][i],['24 GB 统一内存的本机实验。拖动上方刻度逐帧看字形。','同一时刻检查画面和声音，采样时间不代表两轨时长相同。','公开文件可读到 124 帧。技术检查与画面评价分列。'][i],['网页','REST','MCP'][j]+' 入口',['从页面提交参数，看片段能否取回。','从接口传入同类参数，对照任务结果。','由工具发起任务，再核对生成文件。'][j])+cycle(['跳到第 62 帧','跳到第 124 帧','回到首帧'])+buttons(['网页','REST','MCP'],'j')+t('公开样片 · H.264 / AAC','768 × 448，24 帧/秒，视频 5.17 秒，音轨 5.15 秒。三个入口有测试记录，此页不运行生成。'),'实测样片 · 24 fps');


craft('brain','两个版本 · 一句改稿意见',({i,j,cycle,buttons})=>stage(paper(['长期约定','这篇手稿'],j,'sc-book'),t(j?'稿件 B · 批注 02':'通用 · 约定 01',j?'删去第二段场景。只适用于该稿。':'保持原句的语气。每次改稿都要核对。'))+cycle(['换到另一篇稿子','返回稿件 B'])+buttons(['长期约定','这篇手稿'],'j')+t(i?'下一次会话 · 稿件 C':'当前会话 · 稿件 B',i?(j?'批注留在 B。不能把这次删除套到 C 的第二段。':'沿用通用约定，逐句检查保留的语气。'):(j?'只在 B 的第二段标记待删。':'把原稿与修改稿并排，标出语气变化。')));
craft('agent-core','培训室 · 这道题交给谁',({i,cycle})=>stage(branches('运行手册',['直接回答','转交负责人'],i),t('提问签 '+(i+1),i?'交稿时间可以改到周五吗？':'上次交接单放在哪里？'))+cycle(['抽取下一张问题签','重看第一张'])+t(i?'超出手册权限':'可按手册回答',i?'手册只能指明谁可以确认延期。保留原截止时间，交负责人判断。':'交接单随项目版本存放。若版本未知，则先核对项目号。'));
craft('agent-roles','七席 · 交接会',({i,j,cycle,buttons})=>{
 const seats=['总管','产品','营销','销售','内容','小说','研究'],target=[1,2,3,0,5,4,1][j],item=['需求背景','产品试用范围','授权沟通条件','确认过的需求','作者授权的选段','作者确认的版本','原始材料出处'][j];
 const pos=n=>[150+102*Math.sin(n*2*Math.PI/7),81-64*Math.cos(n*2*Math.PI/7)],to=pos(target),from=pos(j);
 return svg(line(`M${from}Q150 80 ${to}`,i?'hot':'thin')+seats.map((v,n)=>{let [a,b]=pos(n);return rect(a-23,b-14,46,28,j===n?'halo':'panel')+label(a,b+5,v,target===n?'focus':'')}).join('')+label(150,86,i?'可接收':'缺输入'))+cycle(['补入'+item,'移走'+item])+buttons(seats,'j')+t(seats[j]+' → '+seats[target],(i?'可供接收席核对的材料为':'交接停在接收席前，缺少')+item+'。由'+seats[target]+'席核对适用范围。');
},'协作约定示意');
craft('studio','长篇校读 · 谁先知道',({i,cycle})=>stage(svg(line('M20 80H280')+['埋入线索','透露暗号','读到信'].map((v,n)=>label(50+n*100,n===1?142:31,v)+circ(50+n*100,80,9,i===n?'dot':'halo')+label(50+n*100,107,'场次 '+(n+1))).join('')+line(i===2?'M250 75Q200 1 150 75':'M50 75Q100 12 150 75','hot')),ink(['信放在窗边。','“暗号是潮汐。”','他第一次拆信。'],i))+cycle(['跳到下一场','回查首次获知','退到埋线处'])+t(['未回收的线索','知情疑点','校读建议'][i],['此时只有读者知道信的存在。','他还没拆信，怎么能说出信中的暗号？','把拆信场次提前，或交代另一个来源。作者尚未取舍。'][i]),'虚构场次');
craft('manage','本周 · 三段可用时间',({i,j,buttons,cycle})=>buttons(['60 分钟','35 分钟','90 分钟'],'j').replaceAll('data-act','')+ticks(18,[12,7,18][j])+paper([['主线 35′','轮换 25′','储备待选'],['主线 35′','轮换待选','储备待选'],['主线 35′','轮换 25′','储备 30′']][j],i)+cycle(['看轮换项','看储备项','回到主线']).replace('<button','<button data-act')+t('周三 · '+['主线','轮换','储备'][i],['校对稿件，优先保留完整时间。',j===1?'位置不够，暂留待选区。':'尚有时间听一段日语。',j===2?'余下 30 分可读新资料。':'新资料留待下一个空档，不占主线。'][i]),'临时试排');
craft('review','跨过午夜 · 留给明天',({i,cycle})=>duo('当日　23:55','交付要求为可翻阅的书册。已交一张封面图。','次日　00:05',i?'接回原稿，打开书册，翻到第二页检验。':'哪一项还没收尾？',i)+flow(['要求','交付','反馈','复测'],i?2:1)+cycle(['把未结项接到次日','回看当日反馈'])+t(i?'待复测':'反馈原句',i?'封面代替了整本书。检查可否连续翻阅，再核对对方是否需要打印。':'“我只能看到封面。” 对照原要求，仍欠内页。'));
craft('clock','双环 · 唤醒与执行',({i,cycle})=>stage(dial(['触发','回执'],i?6:2),t(i?'到期任务 · 06:00':'空唤醒 · 02:00',i?'内圈检查到任务，等待运行回执。':'触发成功，但当前没有需要执行的任务。'))+cycle(['切换到期时刻','回到空唤醒'])+flow(['已触发','已检查',i?'已交任务':'无需执行','结果待核'],i?2:1),'模拟调度');
craft('notes','纸角 · 一签多题',({i,j,cycle,buttons})=>{
 const themes=['平台观察','访谈想法','游戏机制','书店计划'],a=j%4,b=(j+1+(j>3?1:0))%4;
 return paper(Array.from({length:8},(_,n)=>'签 '+(n+1)),j,'sc-stack')+cycle(['拆出一条旁线','收回旁线'])+buttons(['一','二','三','四','五','六','七','八'],'j')+duo('原签 '+(j+1)+' · 主线',themes[a]+' → 对照已有项目',i?'旁线 · 待调研':'旁线',i?themes[b]+' → 另找一个可核对的例子。':'纸签可能同时指向第二个主题。',i);
},'归类示意');
craft('study-log','练习册 · 封存页',({i,cycle})=>paper(['初答','订正','复测'],i,'sc-book')+cycle(['揭开当日订正','查看延迟复测页','回到初答'])+t(['初答 · 原题','同轮订正','复测空页'][i],['看见例句就能认出读音。','遮住读音后犹豫。认得和能主动说出有差别。','缺少隔天新题记录，不能据本次订正标成掌握。'][i]),'暂停 · 结构示例');
craft('models','H3 · 产物谱系',({i,cycle,buttons})=>stage(branches('H3',['MLX 部署','量化','四步适配器','自行蒸馏'],i),t(['已留样片','配置核对','pi-H3','未证实'][i],['有本地推理和样片记录。','核对权重规格和内存占用，量化不等于重训。','已有适配器文件，需另查是否成功加载。','自行训练仍是学习方向，缺训练过程和前后样本。'][i]))+cycle(['查看量化','查看适配器','查看训练依据','回到部署'])+buttons(['部署','量化','适配','蒸馏']),'实验记录');
craft('workflows','共用文件架 · 依赖',({i,cycle})=>stage(branches(['图像权重','声音模型','识别模型'][i],['图像','视频','音乐','转写'],[0,2,3][i]),t('引用关系示例',['图片工作区使用，视频工作区可能复用。','音乐工作区使用，另一份同名文件待比对。','转写工作区使用，其他目录的配置尚未试跑。'][i]))+cycle(['查看声音模型','检查转写引用','回到图像权重'])+ticks(4,[2,3,4][i])+t('文件边界','同名文件仅作重复候选。引用关系需以实际配置为准。'));
craft('pm','描图纸 · 产品判断',({i,cycle})=>stage(paper(['岗位要求','用户行为','验收文档'],i,'sc-overlay'),ink(['定位问题','回看点击','返回练习'],i))+cycle(['揭开要求','翻到验收页','盖上描图纸'])+t(['需求分析','假设','验收动作'][i],['找出用户为何没能继续上次练习。','可能是返回位置丢失。还缺一次实际点击记录。','离开词卡后再回来，检查词条与读音是否仍对应。'][i]));
craft('marketing','三张透明片 · 谁在读',({i,cycle})=>paper([i?'复习者':'初学者','通勤','短视频'],0,'sc-overlay')+cycle(['换成复习者','换回初学者'])+duo('选题假设',i?'“昨天听错的那句还记得吗？”':'“第一句日语，从哪儿开始听？”','配图与待测反应',i?'换成历史片段，观察能否独自复听。':'显示首句和播放键，观察首次播放。')+t('反馈','尚未投放。'));
craft('sales','批注 · 说出口的需求',({i,cycle})=>ink(['“想给全组用。”','“下周要演示。”','“预算还没定。”'],i)+cycle(['标注下一句','查付款依据','回到第一句'])+duo('不能据此确认',['人数和席位','购买时间','已批准预算'][i],'待核对的草稿',['预计有几个人一起操作？','下周需要展示哪个环节？','何时方便确认可用范围？'][i]),'虚构对话 · 未发送');
craft('marketing-flow','联系许可 · 单独的一道门',({i,cycle})=>stage(svg(line('M10 85H125M175 85H290')+line(i?'M125 85L174 85':'M125 85L125 31','hot')+circ(125,85,6,'dot')+label(55,112,'首次购买')+label(235,112,'后续联系')+label(163,55,i?'已许可':'无许可')),t(i?'仅限许可范围':'线路暂停',i?'核对联系目的与撤销状态，交人工检查。':'完成首次购买不能替代联系许可。'))+cycle(['加入示例许可','撤掉许可'])+flow(['内容','购买','复核许可','人工检查'],i?3:2),'模拟 · 不发送');
craft('client-life','三封未寄出的信',({i,cycle})=>stage(svg(rect(48,28,204,102,'panel')+line(i?'M48 38L150 6L252 38M48 130L150 64L252 130':'M48 28L150 95L252 28','hot')+label(150,113,['首次了解','试用后','已结束'][i])),t('当前需要',['产品能否解决问题','试用中的具体疑问','是否还需要联系'][i]))+cycle(['打开试用信','切到结束阶段','回到首次了解'])+t('人工核对',['缺少联系许可，信封留在桌上。','需要对照本人反馈和允许回复的范围。','没有再次联系的依据，保持未寄。'][i]),'人工试点示意');
craft('field-research','证据天平 · 谁在使用',({i,cycle})=>stage(svg(line('M150 43V142M118 142H182')+rot(i?0:-9,150,54,line('M46 54H254','hot')+list(2,n=>`<g transform="translate(${n?236:64} 54)">${line('M0 0L-42 60Q0 87 42 60Z')}${label(0,54,n?'反馈':'材料')}</g>`))+circ(150,54,5,'dot')),t('课题 · 阅读工具',i?'外部试用记录仍为空。':'已有内容整理和内部样稿。'))+cycle(['单看外部依据','放回内部材料'])+t('下一处要观察',i?'第一次使用的人，能否自己找到原来读到的一页？':'内部样稿数量只能说明制作投入。'));
craft('news','晨报 · 二〇二六年十月',({i,cycle})=>paper(['采集','筛选','整理'],i,'sc-book')+cycle(['展开采编依据','查看未决问题','合起报纸'])+t(['归档 · 晨间流程','来源栏','后记'][i],['留有采编脚本，此处仅复原旧版报纸的阅读次序。','核对事件发生日与引用出处。未展示原始新闻正文。','摘要是否保留了原话的适用范围？此页不会重新启动采编。'][i]),'已暂停 · 历史版式');
craft('chance','商机日报 · 二〇二六年七月',({i,cycle})=>ink(['线索 01','活动座位很快约满','有人愿意付费吗？'],i)+cycle(['翻出机会假设','查付费依据','折回线索'])+t(['示例观察','可能的解释','仍待验证'][i],['这里只能确认示例中的座位已满。','也可能只是免费名额有限，需区分人数与需求强度。','改成有明确费用的活动后，是否还愿参加？未获得订单。'][i]),'虚构线索');
craft('radar','同一条消息 · 多个出处',({i,cycle})=>stage(svg(rings(150,80,74,36,6)+[24,45,62].map(r=>circ(150,80,r,'thin')).join('')+line('M150 80L201 30','hot')+circ(166,57,5,'dot')+circ(i===1?127:166,57,i===1?4:9,'halo')+(i===2?circ(178,111,5,'dot'):'')+label(32,84,['首日','次日','合并'][i])),t(['发布说明','两份转载','新增依据'][i],['示例源 A 提到新功能。','B 和 C 都引用了 A，暂不增加趋势数。','合并 A、B、C，另挂一次试用结果。']))+cycle(['拨到次日','收拢重复来源','还原首日'])+t('可查路径','原始公告 → 转载出处 → 独立试用。此处只演示归并方法。'),'来源示意');
craft('market-watch','观察册 · 前后两页',({i,cycle})=>duo('早期页','示意目录中有试用入口。','后期页',i?'截图缺少该入口。':'沿分界线揭开。',i)+cycle(['展开后期观察','盖回对照线'])+t(i?'推测与缺口':'历史模板',i?'入口可能移位，无法据此认定取消试用。缺连续观察。':'只对比同一位置的现象。'),'暂停 · 虚构案例');


craft('brief-maker','四槽任务单',({i,cycle})=>paper(['阅读工具','更新记录','一页简报','周末'].map((x,n)=>i===n+1?'空槽':x),i-1)+cycle(['抽走对象','抽走范围','抽走输出','抽走时机','还原四槽'])+t(['配置齐全','还缺对象','还缺范围','还缺输出','还缺时机'][i],['这是一张可检查的任务草图，未启用调度。','要跟踪什么？','观察哪些变化？','交出的内容是什么？','在什么时候检查？'][i]),'配置示意 · 未启用');
craft('qa-research','检索台 · 哪句有根据',({i,cycle})=>ink(['书店有地图吗？','每周都有读书会吗？'],i)+cycle(['试一个证据不足的问题','返回原问题'])+duo('材料签 · 网页原型','原型中可见店外地图与门厅。','可答范围',i?'材料未说明活动频次。需另外核对，保留未知。':'能回答有地图。不能据此判断实体店运营情况。',i));
craft('process-library','装订线 · 接手写作',({i,cycle})=>flow(['人物卡','场次表','章节稿','审稿'],3-i)+cycle(['倒查章节稿','倒查场次','倒查人物','回到审稿'])+t(['审稿 · 所需材料','章节稿 · 所需材料','场次 · 所需材料','人物卡 · 缺件'][i],['需要明确的稿件版本和本次审读问题。','先找该场谁在场、谁知道秘密。','找出首次获知信息的情节。','尚缺首次获知的原文位置。能否跨会话找回仍待验证。'][i]));
craft('method-audit','对光 · 遗漏的前提',({i,cycle})=>duo('原判断',['能打开','能按原路径返回','关掉动效后能操作'][i],'工具检查',['返回了页面','只记录了网址','未测试'][i],i===2?1:0)+ticks(3,i===2?0:1)+cycle(['叠上返回条件','检查减少动效','重新对照第一项'])+t('差异批注',['缺少打开后的实际操作。','还要核对展开位置与选择是否一致。','缺项。静态对照不能代替实测。'][i]));
craft('quality-check','终检 · 这一份能交吗',({i,cycle})=>duo('过程表','排版完成，导出完成。','实际委托','拿到一份能翻页的文档。',i?1:0)+cycle(['尝试打开示例','定位返工位置','清空试验'])+t(['等待使用验证','失败 · 文件无法打开','交付条件需补全'][i],['仅凭过程表不能评为通过。','交付停在打开动作，暂不判断内页。','重新导出后再次打开、翻页，核对内容和页序。'][i]),'失败示例');
kind='venture';
craft('bugs','十五日 · 观察日记',({i,j,cycle,act,buttons,range})=>stage(svg(line('M65 142Q140 60 247 22Q232 146 65 142M65 142L247 22','hot')+list(6,n=>line(`M${95+n*21} ${122-n*14}q29 5 43 -5`,'thin'))+`<g transform="translate(${113+j*5} ${94-j*3}) rotate(-30)">${circ(0,0,17,'halo')+circ(17,0,8,'dot')+line('M-12 -9l-10 -10M1 -16v-9M12 -11l9 -8M-12 10l-8 9M0 17v8M12 11l9 7M0 -17v34')}</g>`+label(59,40,`第 ${j+1} 日`)),t(['孩子 · 看见','孩子 · 想问','孩子 · 感受','家长 · 回应'][i],['用一句话记录看见的动作。','跟上一次看到的有什么不同？','哪一个小变化最意外？','先保留孩子的描述，问他下一次想看什么。'][i]))+range('翻到第 '+(j+1)+' 日',j,0,14,'j')+cycle(['揭开问题栏','翻到感受栏','看家长回应','回到观察栏'])+t(j===14?'第十五日 · 回顾':'下一页','留下同一观察点，日后按日期比较。示意昆虫的位置不代表生长数据。'),'受托活动原型 · 空白日记');
craft('leader','三天 · 站位练习',({i,j,cycle,buttons})=>stage(svg(rect(24,12,252,136)+line(`M${j?185:145} 12V148`,'thin')+circ(90,77,35,'halo')+circ(j?162:225,77,30,'panel')+label(90,82,'邀请者')+label(j?162:225,82,'伙伴')),t(['第一天 · 相识','第二天 · 分工','第三天 · 调整'][i],['谁决定靠近的距离？','移近以后，谁有权更改原约定？','哪句话能明确需要重新确认的边界？'][i]))+cycle(['把伙伴移近','恢复原距离'],'j')+buttons(['第一天','第二天','第三天'])+t(j?'已移近':'各在一侧',j?'站得更近后，还需要对方如何表达同意？':'两人分别描述自己能决定的事。'),'体验课程草案');
craft('shop','物件草图 · 留住这一页',({i,cycle})=>stage(svg(line('M149 132Q82 104 24 134V33Q85 8 149 30Q211 8 276 33V134Q213 104 149 132ZM149 30V132')+list(5,j=>line(`M42 ${45+j*14}q51 -15 85 0M170 ${45+j*14}q50 -15 83 0`,'thin'))+line('M204 23V88L217 76L232 88V23Z',i===2?'halo':'thin')+(i===1?circ(218,77,38,'hot'):'')),t(['阅读中断','不便之处','叠入书签夹'][i],['经常在看完一段时合上书。','下次找到页数，也未必记得读到哪一行。','沿页边固定指向某一行的纸夹。'][i]))+cycle(['找出不便的动作','加上设想中的小物件','收起轮廓'])+t('还需验证','能否留下阅读位置又不压坏纸张？这里是用途草图。'),'新情境示意 · 构想');
craft('cardsbiz','折页 · 从字段到样稿',({i,j,cycle})=>paper(i?['情境题','两个选择','反馈页']:['收件称呼','一句回忆','生日折卡'],j,'sc-book')+cycle(['换成互动测试','换回生日卡'])+cycle(['查看第二栏','折成样稿','拆回输入栏'],'j')+t(['示意输入','内容字段','人工核对'][j],(i?['想在雨天去哪里？','书店或美术馆。','确认两种选择的反馈各自对应，不作人格判断。']:['称呼位置保留空白。','去年一起看过的第一场雪。','核对称呼与回忆是否来自同一份表单。'])[j]),'脚本原型 · 未发货');
craft('bookplans','三词之外 · 长期工具',({i,cycle})=>stage(svg(circ(150,80,70,i?'hot':'thin')+circ(150,80,42,'thin')+label(150,30,'云')+label(112,109,'邮筒')+label(188,109,'岛屿')+label(150,76,i?'长期使用':'一次练习','focus')+(i?line('M74 76H10M226 76H290','thin'):'')),t(i?'拟议方向':'已有应用',i?'把零散词签接成能回看的创意档案。':'抽取三个词，再写下彼此的联系。'))+cycle(['拉远到计划书','回到三词练习'])+t('需求依据',i?'隔一周还会回来整理的人有多少？尚缺持续使用记录。':'一次有趣的体验无法直接证明长期需求。')+'<a class="sc-link" href="linggan/index.html">查看灵感应用 ↗</a>','产品设想');
craft('robot','三层反应 · 记得哪一件事',({i,j,cycle})=>stage(svg(rect(112,12,76,45,'panel')+circ(135,34,4,'dot')+circ(165,34,4,'dot')+rect(102,67,96,52,'panel')+line('M91 70L72 109L85 143M209 70L226 109L215 143M126 122L118 154M174 122L182 154','hot')+label(150,98,i?'记忆开':'记忆关')+label(48,37,'温和')+label(253,37,'提问')),t('同一句 · 选哪本书？',i?'“还想看看上次的游记吗？”':'“今天想读哪一类书？”'))+cycle(['接入示例偏好','撤去这条偏好'])+cycle(['换成独立服务','换回整机内置'],'j')+t(j?'独立服务':'整机内置',j?'需要确认跨设备授权。偏好变化不改变温和的语气。':'需要核对本机偏好的保存范围。语气保持一致。'),'情境推演 · 无实机验证');
craft('mentor','两张椅子 · 空出一句话',({i,cycle})=>stage(svg(line('M22 131H278','thin')+line('M37 26L52 92H115M56 93L46 131M104 94L114 131M263 26L248 92H185M244 93L254 131M196 94L186 131','hot')+label(150,48,['听','复述','确认','自选'][i],'focus')+circ(150,43,31,'thin')),t(['倾听','复述','确认','可选的小行动'][i],['留出一句话的空白。','“我听到的是……我这样理解对吗？”','对方可以纠正、补充或停在这里。','只有本人愿意时才写下一个尝试。也可以留白。'][i]))+cycle(['看复述提示','看确认提示','以本人愿意为例','回到倾听'])+t('练习提纲','不收集个人经历，也不代替对方作决定。'),'服务构想');
craft('meaning','信 · 从一个字到一件事',({i,cycle})=>stage(svg(rect(74,5,152,150,'thin')+line('M75 5L225 155M225 5L75 155M150 6V154M75 80H225','thin')+label(150,111,'信','large')),t(['材料索引','个人解释','访谈问题'][i],['这里展示的是现代字形，古文字出处另查。','把“信”暂时理解为对约定有明确回应。','上一次发现不能按时交付时，谁先通知了谁？'][i]))+cycle(['翻开个人旁注','改写成问题','回到字形'])+t('待验证','需要对照实际协作记录，不能从一个字推断组织效率。'),'释义示意');
craft('culture','品质 × 载体',({i,j,buttons,cycle})=>stage(svg(list(36,n=>rect(30+n%6*41,8+Math.floor(n/6)*25,35,19,n===i*6+j?'halo':n%6===j?'panel':'thin'))),t(['制度','故事','日常行为'][j],['规则里是否写明','同事讲过哪一次','遇到例外，是否仍能看见'][j]+['按约回应','分享经验','承认误差'][i]+'？'))+cycle(['换一种品质','看第三种品质','回到第一种'])+buttons(['制度','故事','日常行为'],'j')+duo('示意品质',['守信','分享','诚实'][i],'相反线索',['延期却无人告知','只分享结论','只保留成功案例'][i])+t('访谈空格','点亮处仅为提问位置。这里演示三项，其他格未判定。'),'六维框架 · 示例选格');
craft('resilience','断桥 · 谁能接手',({i,cycle})=>svg(line('M12 126Q74 27 150 126Q220 27 288 126','thin')+line('M10 73H88M119 73H179M212 73H290','hot')+line('M88 73H119',i===1?'thin':'hot')+line('M179 73H212',i===2?'thin':'hot')+label(49,56,'接收')+label(148,56,'制作')+label(251,56,'交付')+label([150,104,195][i],120,i?'缺口':'依赖'))+cycle(['抽走需求单','改抽交付权限','修复示意桥'])+t(['两个依赖点','制作与交付受阻','只能停在制作'][i],['谁确认需求，谁保管交付权限？','能否从原始委托中恢复并复核版本？','谁可在原负责人缺席时获准交付？'][i]),'情境推演');
craft('routes','二十六条路径 · 抽两条比较',({i,cycle})=>svg(list(26,n=>rot(-65+n*5.2,150,150,line('M150 150V15',n===5||n===20?'hot':'thin')))+label(45,42,'图文')+label(255,42,'活动')+circ(150,147,6,'dot'))+cycle(['比协作','比前提','比投入'])+duo('图文制作',['按写作和校对时间计算','插图可能需要合作','须有可公开的素材'][i],'活动组织',['另算场地与现场时长','场地与带领人要配合','须先核实场地安排'][i])+t('研究笔记','从 26 条路径的研究出发，用两类服务示范比较。实际工时与收入未计入。'),'对比示意');
craft('ecom','两间空店 · 同一件商品',({i,cycle})=>duo('独立站',['页面与维护','由站点维护方核对运行条件','缺供货凭据'][i],'淘宝',['开店与上架条件','平台规则与商品更新','同样缺供货凭据'][i])+cycle(['核对维护项目','追查供货依据','返回开店准备'])+t(['开店准备','成本边界','比较暂停'][i],['先固定同一种商品，再看各自准备什么。','费用项目有差别，本页未填金额。','开店准备与实际销售分别记，未验证成交。'][i]),'历史研究 · 暂停');


craft('pitch','创作试算 · 改一轮会怎样',({i,j,buttons,cycle})=>stage(svg(list(3,n=>label(46,36+n*45,['短片','动画','游戏'][n])+list([4,3,2][n]+(j&&n===i?1:0),k=>rect(90+k*40,15+n*45,32,34,k===[4,3,2][n]?'halo':i===n?'panel':'thin')))),t(['旅游短片','剧情动画','游戏原型'][i],['按剪辑段落看受影响的片段。','按镜头核对动作和连续性。','按可操作功能核对回归范围。'][i]))+cycle(['增加一轮修改','还原工序'],'j')+buttons(['短片','动画','游戏'])+t(j?'追加后':'试算口径',j?['重剪目标段，核对相邻剪点。','重做动作，核对前后镜头。','修改玩法后再测一次操作闭环。'][i]:'色块代表受影响工序，实际单价和工时未填。'),'假设试算');
craft('business-choice','分路 · 哪一步转向',({i,j,buttons,cycle})=>stage(branches(j?'定制品':'标准品',['小范围验证','调整','暂停'],i),t(['需求待复核','撤去持续性','撤去需求'][i],['设想有人愿意尝试。','只出现一次，无法说明下次仍有需要。','尚无证据说明这件事带来实际困扰。'][i]))+cycle(['拿走持续性假设','拿走需求假设','还原示意条件'])+buttons(['标准品','定制品'],'j')+t('判断手册',i===2?'先退回问题本身。':(j?'逐次确认交付范围。':'检查能否用同一种规格回应。')+(i?' 单次与重复需求分开观察。':' 暂不推断长期需求。')));
craft('strategy-studio','三枚筹码 · 两张策略纸',({i,j,cycle})=>ticks(3,i?2:3)+duo('甲 · 到场活动',i?'缺场地，暂缓。':'需要场地、材料和人员。','乙 · 线上阅读','需要材料和人员。',i)+cycle(['拿走场地筹码','放回场地筹码'])+cycle(['将可行假设送去验证','收回试验计划'],'j')+t(j?'仍待验证':'示例约束',j?(i?'线上阅读时，读者能独自完成一次互动吗？':'同一段材料，到场和线上阅读会出现什么差异？'):'可用资源为人员、材料'+(i?'。':'和场地。')),'构想推演');
craft('business','使用者与付款人',({i,cycle})=>stage(svg(circ(60,75,48,'panel')+circ(240,75,48,'panel')+label(60,81,'读者')+label(240,81,'组织者')+line('M109 65H191L181 58','hot')+line('M191 88H109L119 96',i?'thin':'hot')+label(150,119,i?'无支付':'有支付')),t(i?'反例':'正例假设',i?'读者喜欢活动，组织者没有购买安排。':'读者参与，组织者承担约定的活动费用。'))+cycle(['调入未付费案例','切回付费假设'])+t('同一张评估表',i?'物料仍有消耗，不能把参与人数记作收入。':'记录付款来源，另外核对场地和物料成本。'),'两组虚构案例');
craft('business-cases','反例 · 缩小判断的范围',({i,cycle})=>paper(['单人试用','团体采购','未知用户'],i,'sc-overlay')+ink(['用了','就会','再次购买'],i)+cycle(['换入反例','查看材料空缺','收回反例'])+t(['暂时支持','不成立','证据不足'][i],['单人体验后再次购买。尚不能推广到其他条件。','使用者没有采购权，结论至少要限定决策角色。','既没有后续行为，也不知道谁决定购买。保留未知。'][i]),'工具测试 · 虚构案例');
craft('product-chain','拆开一盒产品',({i,j,cycle})=>stage(svg(list(3,n=>rect(27+n*24,7+n*20,246-n*48,146-n*40,i===n?'halo':'thin')+label(150,22+n*21,['后续服务','工具','教学'][n]))+label(150,95,['答疑','练习纸','示范课'][i],'focus')),t('组合中的一层',['服务可以单独约定。','练习纸可随课提供。','示范课描述怎样开始。'][i]))+cycle(['抽出工具层','抽出教学层','合上套盒'])+cycle(['改看时间顺序','改看组合关系'],'j')+t(j?'解释二 · 先后':'解释一 · 组合',j?'先参加示范课，再使用练习纸，后续答疑另行选择。':'三种内容也可能一起提供。名称相近，仍需核实实际安排。'),'词条示例');
craft('newsector','一个问题 · 三个资料夹',({i,cycle})=>paper(['问题','资料','比较'],i,'sc-stack')+cycle(['抽出资料夹','翻看比较页','返回问题目录'])+t(['问题 01','材料 01','再次打开'][i],['谁在使用这类产品？','标出材料里的实际使用者，和宣传中提到的对象分开。','对照两个出处。尚缺使用行为记录，问题 01 保留。'][i]),'试用目录');
craft('workshop','三张桌 · 同一张需求签',({i,cycle})=>ink(['“我总找不到昨天读到哪儿。”'],0)+paper(['产品','推广','沟通'],i)+cycle(['传到推广桌','传到沟通桌','退回产品桌'])+t(['需求分析','推广主张','首次沟通'][i],['上次读到的页码能否再次定位？','演示从书架返回上次读到的一页，先验证能否实现。','“上次找不到的是哪一本书，还是书里的具体一页？”'][i]),'岗位演练');
craft('acquisition','街角招牌 · 走近三次',({i,j,cycle})=>stage(svg(line('M16 158L99 30M284 158L201 30M150 16V155','thin')+rect(100-i*39,44-i*11,100+i*78,62+i*22,'panel')+label(150,81,j?'找回上次那页':'阅读工具','focus')),t(['远处 · 看见','中间 · 理解','近处 · 信任'][i],[j?'能读出具体用途吗？':'能看出属于哪类工具吗？',j?'能否说出离开后怎样回来？':'还看不出它解决什么麻烦。','还缺第一次使用的完整演示。'][i]))+cycle(['走近一点','站到招牌前','回到远处'])+cycle(['换个说法','恢复原招牌'],'j')+t('验证空格','尚无真实访客反馈和转化记录。'),'服务构想');
craft('consulting-flow','访谈顺序 · 漏掉了哪一句',({i,cycle})=>flow(['困扰','复述','确认','讨论范围'],i===0?0:i===1?0:i===2?1:2)+cycle(['提前谈费用','回到遗漏的问题','假设对方确认','重看问题'])+t(['需求原句','停在确认前','复述草稿','表达范围'][i],['“资料太多，想整理一下。”','还没问对方想把资料用在什么场景。价格差异也没有证据。','“你想在下次改稿时立刻找到旧版本，我理解对吗？”','只有回答确认，才讨论交付哪些版本。这里不产生实际报价。'][i]),'示例访谈');
craft('customer-view','两条视线 · 第一次困惑',({i,cycle})=>duo('设计者预期',['看见「继续阅读」','回到上次那本书','接着读原页'][i],'模拟访客',['我知道可以继续。','继续的是哪一本？','没看到书名，停在上一步。'][i],i?1:0)+ticks(3,i===0?1:2)+cycle(['回放第二步','标出第一处分歧','回到初次接触'])+t(['同一步','分歧停在第二步','真人复测待做'][i],['两侧都识别了按钮。','提示里只有动作，缺少操作对象。','在入口补入书名与页码，再观察能否选对原书。'][i]),'模拟检验');
(window.TideStudios||=[]).push({ids:Object.keys(presets),render});
})();

