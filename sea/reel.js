/* Each score uses only the public object supplied by the catalogue. */
(()=>{
'use strict';
const el=(tag,cls,txt)=>{const a=document.createElement(tag);a.className=cls||'';if(txt)a.textContent=txt;return a};
const add=(a,tag,cls,txt)=>a.appendChild(el(tag,cls,txt));
const link=(a,to,title)=>{let n=add(a,'a','folioLink',title);n.href=to;return n};
const key=(a,title,run)=>{const b=add(a,'button','',title);b.type='button';b.onclick=run;return b};
const letter=n=>String(n).padStart(2,'0');
const image=(a,src,alt,cls='')=>{
 let n=add(a,'img',cls);n.alt=alt;n.decoding='async';n.draggable=false;
 n.addEventListener('error',()=>{n.hidden=true;if(!alt)return;add(a,'span','plateLost',alt+' · 图片暂未载入')},{once:true});
 n.src=src;return n
};
const clamp=v=>Math.max(0,Math.min(1,v));
// gallery pages are actual public captures; these positions are not progress claims.
const spreads={
 kanji:['字头与读音','例词与练习','回到字卡'],cards:['语言词卡','卡片背面','复习界面'],listen:['听词界面','播放控制','练习设置'],verbs:['动词词卡','词形回忆'],train:['选择练习','变形练习','校对界面'],linggan:['记录','整理','回看'],
 oracle:[8,9,14],daughter:[61,62,63,64],yuanyuan:[20,21,146,147]
};
const notes={
 'listen-pair':'课文 日语 中文 逐句对照','newsreader':'主题 关键词 地区 原始出处','shot-continuity':'人物 方向 动作 下个镜头','agent-core':'需求 分派 交接 核对','agent-roles':'输入 分工 协作 结果','study-log':'首答 误解 变式 复测','marketing-flow':'线索 内容 触达 反馈','client-life':'初识 使用 沉默 唤回','field-research':'领域 积累 外部反馈 待查问题','market-watch':'基线 变化 线索 核实','brief-maker':'问题 渠道 证据 选题','qa-research':'提问 分类 原材料 答复','process-library':'案例 步骤 模板 工具','method-audit':'方法 条件 反例 适用范围','quality-check':'要求 原件 复核 交付',
 resilience:'依赖 中断 影响 恢复','business-choice':'机会 条件 代价 取舍','strategy-studio':'目标 资源 策略 检验','business-cases':'案例 假设 反证 再验证','product-chain':'需求 单品 组合 解释',acquisition:'对象 渠道 初遇 后续','consulting-flow':'倾听 提问 理解 建议','customer-view':'接触 产品 服务 提问',
 'study-create':'问题 学习 应用 创作','decision-aid':'案例 判断 事实 追问','behavior-lexicon':'场景 行为 记录 解释','novel-review':'人物 冲突 选择 变化','method-lab':'原句 问题 改写 使用','film-language':'事件 顺序 画面 声音','edit-lexicon':'意图 入点 切换 出点','source-check':'记录 转述 推断 求证','country-study':'政策 日常 当时 事后','needs-ai':'需求 成本 门槛 新用途'
};
const plots={
 'listen-pair':'M42 150H99L115 110 136 225 151 58 166 206 190 150H295L328 120 350 180 367 74 384 202 407 150H534',
 'newsreader':'M50 80H208V214H385V80H520M50 210H145V144H450V204H530',
 'shot-continuity':'M42 70H232V225H42ZM342 70H532V225H342ZM120 190L188 137H395L458 90M425 90H458V122',
 'agent-roles':'M52 150H142L235 55H344L440 150 344 244H235L142 150M52 150H530',
 'field-research':'M42 238L181 113L234 168L359 59L450 147L534 80M43 260H534',
 'edit-lexicon':'M42 76H274L216 217H42ZM302 76H532V217H244ZM279 38V256',
 'film-language':'M42 77H537M42 217H537M79 77L369 217M226 77L120 217M378 77L240 217M495 77L450 217',
 'client-life':'M86 150C86 0 281 0 281 150C281 290 493 290 493 150C493 0 281 0 281 150C281 295 86 295 86 150',
 'product-chain':'M46 214H166V163H288V108H393V59H529V221H46Z',
 'quality-check':'M72 160L192 252L499 36M80 63H220M495 231H370',
 'study-log':'M80 94H442Q530 94 530 162T442 230H109Q48 230 48 156T109 53H300',
 'customer-view':'M43 166C156 46 200 40 283 146S427 251 530 138M43 82H260V222H530'
};
function diagram(a,id){
 const symbols=(notes[id]||'缘起 过程 依据 问题').split(' ');
 const n=Object.keys(notes).indexOf(id),rev=n%2===0;
 const path=plots[id]||['M49 210L203 60L365 213L522 68M48 253L201 103L363 256L521 112','M48 161Q114 19 277 133T529 98M49 184Q145 284 276 134T529 163','M52 148L181 42H389L525 148L389 252H181ZM181 42L389 252M389 42L181 252','M62 229V90H183V229H294V62H426V229H518V135','M55 154H192L284 54L383 154H526M192 154L284 256L383 154'][Math.abs(n)%5];
 a.innerHTML=`<svg viewBox="0 0 580 300" aria-hidden="true" fill="none" stroke="currentColor">
 <g class="instrument"><circle cx="288" cy="150" r="131" stroke-dasharray="1 6" stroke-width="7"/><circle cx="288" cy="150" r="115"/><path d="M9 150H570M288 5V295" stroke-dasharray="2 9"/></g>
 <path d="${path}" opacity=".24" stroke-width="1.5"/><path class="writing" d="${path}" pathLength="1" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
 </svg>`;
 let list=add(a,'ol','register');if(rev)list.classList.add('raised');
 symbols.forEach((w,i)=>{let b=add(list,'li');add(b,'small','',letter(i+1));add(b,'b','',w)})
}
function read(x,cat){
 const id=x.id,w=window.ArchiveData.works||[];
 let entries=w.map((e,i)=>({src:e.img,title:e.n,url:'#leaf/'+i,orig:e.orig})).filter(e=>e.orig===id);
 if(id==='fashion'||id==='film'||id==='music')return entries;
 if(id==='souls'||id==='isolated')return w.map((e,i)=>({src:e.img,title:e.n,url:'#leaf/'+i,orig:e.orig})).filter(e=>e.orig==='film'&&e.title.startsWith(id==='souls'?'灵魂':'孤独'));
 if(spreads[id])return spreads[id].map((v,i)=>({src:'media/'+id+'-'+(typeof v==='number'?v:i+1)+'.webp',title:typeof v==='number'?'样页 '+v:'界面 '+letter(i+1)}));
 if(id==='campus')return ['0','1','3'].map((j,i)=>({src:'shop/view'+j+'.webp',title:['门厅','书架','讨论桌'][i]}));
 if(id==='shelf')return ['yuanyuan','oracle','daughter','aiessay'].map((key,i)=>({src:'media/'+['yuanyuan-cover','oracle-8','daughter-cover','ai-essay'][i]+'.webp',title:['渊源','甲骨文词典','女儿，我想对你说','AI 真的会毁灭人类吗'][i],url:'#piece/'+key}));
 if(id==='portfolio')return ['bow','deck','stars','map'].map((v,i)=>({src:'sea/'+v+'.webp',url:'#'+['sail','deck','constellation','map'][i],title:['书船','甲板','星图','海图'][i]}));
 if(id==='games')return ['light','fold','town'].map((k,i)=>({src:'media/'+k+'.webp',url:'#piece/'+k,title:['潮灯镇','折境','回味城'][i]}));
 if(['ai','h3','ferry'].includes(id))return [{src:'media/'+(id==='ai'?'system':id)+'.webp',title:'录像画面'}];
 return x.img?[{src:x.img,title:'项目图'}]:[]
}
function view(id,cat,len){
 if(id==='campus')return 'doors';
 if(id==='fashion')return 'lineup';
 if(id==='music')return 'crate';
 if(['film','souls','isolated'].includes(id))return 'screening';
 if(cat==='apps'&&spreads[id])return 'devices';
 if(cat==='books'&&len>1)return 'proof';
 if(cat==='novels')return 'landscape';
 if(!len)return 'diagram';
 if(['light','fold','town','games','h3','ai','ferry','portfolio'].includes(id))return 'cinema';
 return ({video:'splice',music:'take',systems:'console',design:'swatch',games:'board',learning:'indexcard',research:'proofmark',books:'letterpress',ventures:'build',websites:'browser',apps:'browser'})[cat]||'build'
}
const fiction={
 robin:['荒岛与残骸','M0 238L112 222 163 197 182 132 205 165 238 109 295 175 349 201 403 218 580 240','d88b52'],
 machine:['共生与刺杀','M0 255L35 255 35 118 73 118 73 165 115 165 115 70 132 70 132 160 166 160 166 202 210 202 210 134 271 134 271 197 312 197 312 60 356 60 356 216 450 216 450 150 502 150 502 255 580 255','688896'],
 wind:['两份长篇稿本','M0 218Q88 140 145 181Q246 239 318 130Q392 32 475 135L580 184','6ba899'],
 police:['未来警视厅','M0 240V142H75V108H126V162H166V81H235V197H315V126H376V111H413V165H460V63H532V189H580V240','4d638c'],
 alch:['神明的诞生','M0 245L145 123 175 150 217 66 303 171 381 126 580 240','ab7c43'],
 tarot:['机械黎明','M0 238L50 216 191 83 239 103 270 181 300 124 363 65 428 209 580 246','82587e'],
 magic:['中式魔法学校','M0 231L87 180 179 180 150 129 202 133 255 55 312 131 380 124 359 180 472 180 580 231','977341'],
 detect:['从一次占卜开始','M0 243H128V133H185V48H344V198H409V99H480V243H580','545096'],
 fantasy:['异世大陆','M0 219L96 101 185 168 251 62 332 171 389 125 463 201 580 164','326b5b'],
 lastdoor:['一扇借门','M0 243H127V57L289 26V243H331V64H411V243H580','876155'],
 rain:['收摊之前','M0 240L128 184V120L244 57 349 120V187L580 240','44667c'],
 port:['鹿尾港','M0 240L197 171 220 59 239 59 259 173 310 137 330 142 368 201 580 240','506f8d'],
 'repair-story':['灾后维修','M0 220L54 161 102 196 156 118 200 168 254 135 321 194 390 153 461 176 517 132 580 212','96604a'],
 'myth-story':['追问神迹','M0 208L169 187V105H133L220 66 300 105H275V183L401 165 580 225','826246']
};
function horizon(id){
 // Illustrated dividers, not scenes from the text. Every rotation has one local centre.
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const littleLights=repeat(85,i=>`<circle cx="${(137*i+19)%576}" cy="${(73*i+18)%175}" r="${i%4===0?.74:.38}" opacity="${.18+i%7/10}"/>`);
 let prop='';
 if(id==='robin'){
   prop=`<circle cx="509" cy="69" r="24" fill="#f3a387"/>
   <path fill="#121f28" d="M224 197l-21-44 7-13 25 31 45 4-15 9 20 12zm-17-41-32-24 44 9 25-21-9 29z"/>
   <path stroke="#ffecbb" stroke-width=".85" d="M285 201L339 217M258 194l51 15M353 251l76-1m-53 5h106m-76 9h41"/>
   <g class="skiff" fill="#09151e"><path d="M304 255h58l-14 7h-33ZM331 253v-44l-22 42zm4-34 18 31-18-2z"/></g>`
 }else if(id==='port'){
  prop=`<path fill="#0d1b24" d="M425 233l9-77h20l8 77zM428 154h33v6h-33zm3-4 13-15 15 15z"/><path d="M444 154l148-39v64z" fill="#ffdf9944"/><circle cx="444" cy="154" r="4" fill="#ffeaab"/>`;
 }else if(id==='rain'){
   prop=`<g class="downpour" stroke="#fff" stroke-width=".55" opacity=".43">${repeat(115,i=>`<path d="M${(i*103+95)%650} ${(i*83+62)%333}l-6 18"/>`)}</g>
   <path fill="#0a1421" d="M290 182q45-43 90 0h-44v58h-2v-58z"/><path d="M314 177q26-23 52 0" fill="#ce583a"/>`;
 }else if(id==='machine'||id==='police'){
  prop=`<g fill="#ffdea7">${repeat(48,i=>`<rect x="${(i%6)*7+304}" y="${172+Math.floor(i/6)*7}" height="2.6" width="3" opacity="${.05+(i*47%13)*.065}"/>`)}</g>
   <g fill="#0b1729"><path d="M459 220V108h48v112zm47 0v-49h45v49zm-42-112 19-31 13 31z"/></g>
   <g fill="#c5dbe6">${repeat(42,i=>`<rect x="${(i%6)*6+465}" y="${120+Math.floor(i/6)*12}" height="4" width="2.6" opacity="${.12+(i*51%11)*.069}"/>`)}</g>`;
 }else if(id==='tarot'||id==='detect'){
  prop=`<g class="skyDial" transform="translate(407 120)"><g stroke="#613d46" stroke-width=".9" fill="none"><circle r="56" stroke-dasharray="1 6" stroke-width="9"/><circle r="43"/><path d="M0-50L30 40L-47-14H47L-30 40Z"/></g><circle r="10" fill="#201932"/></g>`;
 }else if(id==='wind'){
  prop=`<g fill="none" class="gusts" stroke="#fefbe1aa" stroke-width="1.1"><path d="M40 134C205 163 268 47 439 99S566 57 509 88"/><path d="M0 160C150 225 328 23 462 127"/><path d="M105 154C279 124 411 65 580 103"/></g>
  <g fill="none" stroke="#192834" stroke-width="2.7" stroke-linecap="round">${repeat(6,i=>`<path d="M${335+i*28} ${78+(i*27%47)}q6-3 11 4 4-10 10-9"/>`)}</g>`;
 }else if(id==='lastdoor'){
  prop=`<path fill="#ffdf9e" d="M346 206V93H408V206Z"/><path class="portal" fill="#061522" d="M346 93l54 11v89l-54 13Z"/><path fill="#ffc96666" d="M346 206h62l126 55H361Z"/>`
 }else if(id==='magic'||id==='myth-story'||id==='alch'){
  prop=`<g class="lights">${repeat(15,i=>`<g transform="translate(${310+89*i%252},${44+(i*67)%172}) scale(${.5+(i%4)*.25})"><path fill="#fc9a55" d="M-6-8Q-10 0-4 8H4Q10 0 6-8Z"/><circle r="3" fill="#fff5bb"/></g>`)}</g>`
 }else{
  prop=`<g transform="translate(395 94) rotate(-15)" fill="none" stroke="#e0c09a" stroke-width=".95"><path d="M0 22Q28 6 74 20V91Q24 80 0 104Q-22 80-74 91V20Q-19 6 0 22V104M9 98Q51 92 81 102V33M-9 98Q-51 92-81 102V33"/></g>`;
 }
 return `<g fill="#ffffdc">${littleLights}</g><g class="inkDetail">${prop}</g>`
}

function novel(a,id){
 const [name,d,ink]=fiction[id]||['故事札记','M0 238Q138 112 263 189T580 164','647e83'];
 a.style.setProperty('--tint','#'+ink);
 a.innerHTML=`<svg viewBox="0 0 580 300" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${name} · 题材示意插画">
 <g class="farSide"><circle cx="403" cy="112" r="69" fill="#ffe3ae"/><circle cx="403" cy="112" r="96" fill="none" stroke="#ffdfb150"/></g>
 <path d="M-45 236Q120 101 280 175T649 180V350H-45Z" fill="#151e365d"/>
 <path class="headland" d="${d}V359H0Z" fill="#122432"/>
 ${horizon(id)}<g class="foreshore"><path d="M-80 240Q74 208 230 235T660 223V350H-80Z" fill="#071620"/>
 <path d="M100 259H240M300 282H404M355 272H579M17 266H91" stroke="#d6b98d" opacity=".45"/></g></svg>`;
 add(a,'span','folioSceneName',name);
}

const titles={devices:'界面实拍',screening:'镜头与片单',crate:'从一首歌出发',lineup:'按图选穿搭',doors:'从门厅到讨论桌',proof:'公开选页',landscape:'稿本记录',diagram:'问题的来路',cinema:'画面留档',splice:'影像札记',take:'创作手记',swatch:'设计记录',board:'玩法札记',proofmark:'研究记录',build:'设想与试验',browser:'项目画面',indexcard:'练习记录',console:'系统记录',letterpress:'文稿记录'};
const altActions={devices:'查看应用演示',screening:'打开影像档案',doors:'走进三维书店',crate:'进入唱片室',lineup:'对照穿搭',proof:'查看选读',landscape:'查阅作品记录',board:'查看游戏档案'};
function carousel(a,mode,id,entries,storage){
 let index=Number(storage('folio/'+id).index)||0;
 if(index<0||index>=entries.length)index=0;
 const multi=entries.length>1,showAdjacent=['devices','proof','lineup','crate','screening','splice'].includes(mode);
 const cabinet=add(a,'div','folioCabinet'),back=add(cabinet,'div','folioBack'),rack=add(cabinet,'div','folioRack');
 if(mode==='doors'){
   for(let i=0;i<2;i++)add(cabinet,'div','shopShutter shutter'+i).setAttribute('aria-hidden','true')
 }
 const caption=add(a,'div','folioCaption');
 const label=add(caption,'span','folioLabel');label.setAttribute('aria-live','polite');
 const controls=add(caption,'div','folioPaging');
 if(multi){
  const t=key(controls,'←',()=>choose(index-1)),u=key(controls,'→',()=>choose(index+1));
  t.setAttribute('aria-label','上一幅');u.setAttribute('aria-label','下一幅');
  a.onkeydown=e=>{
   if(e.target.nodeName==='SELECT'||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose(index+(e.key==='ArrowLeft'?-1:1))}
  };
 }
 const select=entries.length>5?add(a,'select','folioList'):null;
 if(select){
  select.setAttribute('aria-label',id==='music'?'选择歌曲':id==='fashion'?'选择穿搭':'选择片目');
  entries.forEach((v,n)=>add(select,'option','',letter(n+1)+'　'+v.title).value=n);
  select.onchange=()=>choose(Number(select.value));
 }
 const result=add(a,'div','folioDest');
 function choose(v,initial=false){
  index=(v+entries.length)%entries.length;
  if(!initial)storage('folio/'+id,{index});
  const entry=entries[index];
  if(select)select.value=index;
  label.textContent=multi?letter(index+1)+' / '+letter(entries.length)+'　'+entry.title:entry.title;
  caption.hidden=!multi&&!entry.url;
  result.replaceChildren();
  if(entry.url)link(result,entry.url,(entry.url.startsWith('#leaf')?'查看这件作品':entry.title)+'　→');
  const cards=multi&&showAdjacent?(entries.length===2?[1,0]:[-1,1,0]):[0];
  const frag=document.createDocumentFragment();
  cards.forEach(d=>{
    const j=(index+d+entries.length)%entries.length,item=entries[j];
    const plate=add(frag,'div','folioPlate '+(d===0?'mainPlate':d>0?'nextPlate':'prevPlate'));
    if(d)plate.setAttribute('aria-hidden','true');
    if(mode==='crate')add(plate,'div','vinyl');
    image(plate,item.src,d?'':item.title);
  });
  if(['cinema','screening','doors','crate'].includes(mode))back.style.backgroundImage='url("'+entry.src+'")';
  rack.replaceChildren(frag);
  if(!initial)a.classList.add('curated');
 }
 a.followEntry=v=>{if(index!==v)choose(v)};
 choose(index,true);
}
function enlarge(section,visual,heading){
 const rack=visual.querySelector('.folioRack');
 if(!rack)return ()=>{};
 let dialog=null;
 const zoom=key(visual.querySelector('.folioCabinet'),'⤢　放大',()=>{
  const img=rack.querySelector('.mainPlate img');
  if(!img||img.hidden||dialog?.open)return;
  const before=zoom.closest('dialog'),y=before?.scrollTop;
  dialog=add(document.body,'dialog','folioLoupe');
  const dlg=dialog;
  dlg.setAttribute('aria-label',heading+' · 查看大图');
  const bar=add(dlg,'header','');
  add(bar,'span','',heading+'　/　'+img.alt);
  const bigger=key(bar,'查看细节',()=>{
   const on=dlg.classList.toggle('actual');bigger.textContent=on?'适应窗口':'查看细节';
   bigger.setAttribute('aria-pressed',String(on))
  });
  const close=key(bar,'关闭　×',()=>dlg.close());
  const well=add(dlg,'div','loupeBody');well.tabIndex=0;
  image(well,img.src,img.alt);
  dlg.addEventListener('close',()=>{
   dlg.remove();if(dialog===dlg)dialog=null;
   if(zoom.isConnected&&before?.open){zoom.focus({preventScroll:true});before.scrollTop=y}
  },{once:true});
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target===well)dlg.close()});
  dlg.showModal();close.focus({preventScroll:true});
 });
 zoom.className='folioZoom';
 rack.onclick=e=>{if(e.target.closest('.mainPlate'))zoom.click()};
 const fallback=()=>{
   const img=rack.querySelector('.mainPlate img');
   zoom.hidden=!img||img.hidden||!!(img.complete&&!img.naturalWidth);
 };
 rack.addEventListener('error',fallback,true);rack.addEventListener('load',fallback,true);fallback();
 return ()=>{if(dialog)dialog.close()}
}

function mount({drawer,stage,top,x,cat,storage,real,body,summary,aim}){
 const entries=read(x,cat),mode=view(x.id,cat,entries.length);
 const section=el('section','folio reel-'+mode);section.dataset.score=x.id;section.setAttribute('aria-label','项目细读');
 const visual=add(section,'div','folioVisual');
 const copy=add(section,'div','folioStory');
 const source=x.l||x.kind||x.stage, phase=x.stage||x.s||x.kind;
 let lead=x.a||x.note||'';
 let cut=lead.search(/[。！？]/);
 const h=cut>=4&&cut<34?lead.slice(0,cut+1):'';
 if(h)lead=lead.slice(cut+1).trim();
 add(copy,'div','folioOver',(titles[mode]||'制作手记')+'　　 /　　 '+phase);
 add(copy,'h2','',h||source);
 if(lead)add(copy,'p','',lead);
 if(h&&source!==phase)add(copy,'p','folioEvidence',source);
 if(x.note&&x.note!==x.a)add(copy,'p','folioNote',x.note);
 if(mode==='landscape')novel(visual,x.id);
 else if(!entries.length)diagram(visual,x.id);
 else carousel(visual,mode,x.id,entries,storage);
 if(real)link(copy,real,(altActions[mode]||'打开原项目')+'　↗');
 const hideZoom=enlarge(section,visual,x.n);
 // Follow the originating exhibit. Browsing further down never restarts playback.
 const indexFromStage=()=>{
   const rec=storage(x.id);
   if(x.id==='music'||x.id==='film'||x.id==='souls')return Number(rec.i||0);
   if(x.id==='fashion'){
     const code=stage.querySelector('.sa-sets button')?.innerText.match(/(\d{3})[ABC]/);
     return code?(Number(code[1])-1)*3+(rec.lock?.at(-1)??0):0;
   }
   return null;
 };
 let oldIndex=indexFromStage();
 const follow=()=>{
   const next=indexFromStage();
   if(next==null||oldIndex===next||!entries[next])return;
   oldIndex=next;visual.followEntry?.(next)
 };
 const selWatch=oldIndex===null?null:new MutationObserver(follow);
 selWatch?.observe(stage,{childList:true,subtree:true});
 const first=top.querySelector('.tideStrip');
 let next=first.querySelector('.tideAbout');next.replaceChildren();
 const peek=key(next,titles[mode]+'　↓',()=>aim(section));
 peek.className='peekNext';
 const progress=add(next,'div','folioProgress');add(progress,'i');progress.setAttribute('aria-hidden','true');
 first.after(section);
 // Only the repeated image and précis move here. Keep source navigation, notes and every standalone link.
 if(body){
   for(const child of [...body.children]){
    if(child.matches('p')&&!child.children.length&&[x.note,x.a].includes(child.textContent))child.remove();
    if(child.matches('img.cover')&&mode!=='landscape'&&entries.some(e=>e.src===child.getAttribute('src')))child.remove();
   }
 }
 const mq=matchMedia('(prefers-reduced-motion:reduce)');
 let rid=0,observer;
 let active=true,last='';
 const frame=()=>{
   rid=0;
   if(!active||!drawer.open)return;
   const h=drawer.clientHeight,b=stage.getBoundingClientRect(),f=section.getBoundingClientRect();
   const still=mq.matches||document.documentElement.classList.contains('still');
   const v=still?0:clamp((drawer.scrollTop)/Math.max(200,drawer.scrollTop+b.bottom-140));
   const z=still?1:clamp((h-f.top)/(h*.84));
   const deep=still?.45:clamp((h*.45-f.top)/Math.max(1,f.height));
   const step=[v,z,deep].map(t=>+t.toFixed(4));const k=step.join('|');if(k===last)return;last=k;
   for(const [n,value] of [['--voy',step[0]],['--fold',step[1]],['--pass',step[2]]])top.style.setProperty(n,value);
   const reveal=clamp((z-.12)/.7);
   const opened=mode==='doors'?Math.min(reveal,clamp(drawer.scrollTop/(h*.32))):reveal;
   section.style.setProperty('--emerge',still?1:opened);
 };
 const schedule=()=>{if(!rid)rid=requestAnimationFrame(frame)};
 drawer.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);mq.addEventListener('change',schedule);
 if('ResizeObserver'in window){observer=new ResizeObserver(schedule);observer.observe(stage);observer.observe(section)}
 schedule();
 return ()=>{active=false;selWatch?.disconnect();hideZoom();cancelAnimationFrame(rid);drawer.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);mq.removeEventListener('change',schedule);observer?.disconnect()}
}
window.reelV13={mount};
})();
