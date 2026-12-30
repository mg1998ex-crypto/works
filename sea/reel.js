/* Each score uses only the public object supplied by the catalogue. */
(()=>{
'use strict';
const el=(tag,cls,txt)=>{const a=document.createElement(tag);a.className=cls||'';if(txt)a.textContent=txt;return a};
const add=(a,tag,cls,txt)=>a.appendChild(el(tag,cls,txt));
const link=(a,to,title)=>{let n=add(a,'a','folioLink',title);n.href=to;return n};
const key=(a,title,run)=>{const b=add(a,'button','',title);b.type='button';b.onclick=run;return b};
const letter=n=>String(n).padStart(2,'0');
const image=(a,src,alt,cls='')=>{
 const n=add(a,'img',cls);n.alt=alt;n.decoding='async';n.draggable=false;
 const main=a.classList.contains('mainPlate'),side=a.classList.contains('folioPlate')&&!main;
 n.fetchPriority=side?'low':'high';
 let status,lost,timer;
 const finish=()=>{clearTimeout(timer);a.classList.remove('waitingForPlate');status?.remove()};
 const request=()=>{
   lost?.remove();n.hidden=false;
   if(main){
     a.classList.add('waitingForPlate');
     timer=setTimeout(()=>{
       if(!a.isConnected)return;
       status=add(a,'span','plateStatus',alt+' · 正在载入');status.setAttribute('role','status');
     },300);
   }
   n.src=src
 };
 n.addEventListener('load',finish);
 n.addEventListener('error',()=>{
   finish();n.hidden=true;if(!alt)return;
   lost=add(a,'span','plateLost',alt+' · 图片暂未载入');
   if(main){
     const retry=key(lost,'重新载入',e=>{
       e.stopPropagation();
       const zoom=a.closest('.folioCabinet')?.querySelector('.folioZoom');
       request();
       n.addEventListener('load',()=>{if(a.isConnected&&document.activeElement===document.body)zoom?.focus({preventScroll:true})},{once:true})
     });
     retry.className='plateRetry';
   }
 });
 request();return n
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
function anthology(id){
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 if(id==='fiction')return `<defs><linearGradient id="caseDepth" x2="0.8" y2="1"><stop stop-color="#285371"/><stop offset="1" stop-color="#071329"/></linearGradient></defs>
 <path fill="url(#caseDepth)" d="M0 0h580v300H0z"/>
 <g transform="translate(393 141) rotate(-8)" fill="none" stroke="#a0c7ec">
 <circle r="106" opacity=".28"/><circle r="90" stroke-dasharray="1 6"/><path d="M-180 0H174M0 -140V146" opacity=".28"/>
 <g class="f13-orbit"><ellipse rx="169" ry="37" opacity=".6" transform="rotate(-21)"/><circle cx="157" cy="-62" r="5" fill="#f7c988"/></g></g>
 <g transform="matrix(.98,-.16,.05,.98,302,100)"><path fill="#d8ac6f" d="M0 120V-13H66L78 0H186V120Z"/>
 ${repeat(4,i=>`<g class="f13-index" style="--rise:${43-i*11}px" transform="translate(7 ${i*18})"><path fill="${['#e9ddc4','#839eb3','#3f6b84','#243d54'][i]}" stroke="#ffe2af" d="M0 76V0H${44*i}v-10h39v10h${130-44*i}v76z"/><path d="M15 15H112M15 23H75" stroke="#203547"/></g>`)}
 <path fill="#132a42" stroke="#b68a55" d="M0 120L18 64H206L186 120Z"/><path d="M76 79h62l-7 22H69Z" stroke="#ebcb93" fill="#986039"/><path d="M82 88H126" stroke="#171d23" stroke-width="4"/></g>`;
 if(id==='flash')return `<rect width="580" height="300" fill="#472822"/>
 <path d="M0 20H580M0 42H580M0 272H580" stroke="#492c22" stroke-width="27"/>
 <circle cx="390" cy="149" r="164" fill="#d69e5c" opacity=".32"/>
 <g transform="translate(409 157)">
 ${repeat(3,i=>`<g class="f13-cards" style="--angle:${(i-1)*16}deg;--spread:${(i-1)*52}px"><rect x="-57" y="-71" width="114" height="148" fill="#1c1111" opacity=".56"/><rect x="-57" y="-79" width="114" height="148" fill="${['#dbb57b','#ffe9b7','#eee0c9'][i]}"/><rect x="-45" y="-57" width="34" height="4" fill="#a74329"/>
 ${repeat(8,j=>`<path d="M-45 ${j*10-37}h${j===2?52:89}" stroke="#795841" opacity=".6"/>`)}</g>`)}
 <g transform="translate(68 39)"><circle r="40" fill="#f6d9a6" stroke="#381d16" stroke-width="6"/>
 ${repeat(12,j=>`<path d="M0 -30V-35" stroke="#551712" stroke-width="2" transform="rotate(${30*j})"/>`)}
 <path d="M0 0L-15 6" stroke="#231a13" stroke-width="4"/><path class="f13-hand" d="M0 3V-29" stroke="#b23724" stroke-width="2"/></g></g>`;
 return `<rect width="580" height="300" fill="#142b32"/><g transform="translate(283 54) rotate(-4 110 110)">
 ${repeat(3,i=>`<g transform="translate(${i*81},${i===1?0:24})"><g class="f13-pane" style="--delay:${i===1?38:-26}px">
 <path fill="${['#5a8386','#cd8e4e','#965441'][i]}" d="M0 142V35a36 35 0 0 1 72 0v107z" stroke="#ffd599"/>
 ${[`<path d="M5 92q32-66 62 0M35 61v54q0 12 9 5" fill="#102434" stroke="#faedce"/>${repeat(13,j=>`<path d="M${(j*9)%55+11} ${(j*14)%46+17}l-5 12" stroke="#daf2f5" opacity=".56"/>`)}`,`<rect x="12" y="51" width="48" height="62" rx="3" fill="#ffe5b4" transform="rotate(8 36 83)"/><path d="M22 68h25M22 75h14m-12 15 8 9 17-18" fill="none" stroke="#88341f" stroke-width="2"/>`,`<path fill="#151826" d="M10 129V35H62V129Z"/><path fill="#f3c381" d="M17 128V46L48 40V128Z"/><path fill="#502f31" d="M22 50L43 56V113L22 124Z"/>`][i]}
 </g></g>`)}</g>`
}

function sail(id){
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const paint=(k,arr,r=false)=>{const tag=r?'radialGradient':'linearGradient';return `<${tag} id="s13-${id}-${k}" ${r?'':'x2="0" y2="1"'}>${arr.map((c,n)=>`<stop offset="${n/(arr.length-1)}" stop-color="#${c.slice(0,6)}" stop-opacity="${c.slice(6)||1}"/>`).join('')}</${tag}>`};
 const url=k=>'url(#s13-'+id+'-'+k+')';
 const fill=(k,d)=>`<path fill="${url(k)}" d="${d}"/>`;
 const sky=(colors,defs='')=>`<defs>${paint('sky',colors)}${defs}</defs>${fill('sky','M-70 -80H660V350H-70Z')}`;
 const sparkle=(n,x,y,w,c)=>`<g stroke="${c}">${repeat(n,i=>`<path opacity="${.16+i*13%70/100}" d="M${x+(137*i+9)%w} ${y+(i*29)%60}h${3+(i*13)%24}"/>`)}</g>`;
 if(id==='robin')return sky(['09172d','483751','e37848','ffda8b','38363e'],paint('wake',['ebb174','9b604c','183049','081d29'])+paint('sail',['ffe4a2','c9764e','813d30'])+paint('fire',['fffdb3','ffcf76.6','ff8d470'],true))+`
 <g class="s13-cloud"><ellipse cx="410" cy="176" rx="167" ry="88" fill="${url('fire')}"/><path fill="#4b3544" opacity=".54" d="M122 123q60-55 107-41q23-31 72-15q25-23 57 9l40 6-40 3q-30 21-94 13l-54 17zM640 33Q577 0 525 55l-66 19h40l-35 14h187z"/></g>
 <path fill="#644546" d="M192 209l50-41 28-8 37-49 15 28 35 25 43 18 28 25zM479 200l50-30 11 2 29-48 57 55v29z"/>
 ${fill('wake','M-50 191H660V340H-50Z')}${sparkle(55,309,193,214,'#ffd892')}
 <g class="s13-wreck"><g transform="rotate(9 402 202)">
 <path d="M318 192l42 2 26-7 9-7 10 12 16-2 8-5 55-8-15 28-33 15-44-7-7-11-8 7-38-1zM405 189l-7-114 5 5 7 110M346 189l-16-49 5 2 17 48M362 123l87-23 1 4-90 22Z" fill="#221d25"/>
 <path stroke="#3e2729" fill="none" d="M323 192L399 85l61 99M353 187l8-63 44 61m43-81 28 74M403 99l-47 90m48-59 47 54M349 155l50-70M411 132l-21 53"/>
 <g class="s13-canvas">${fill('sail','M406 118l41-11q-4 19 24 49l-17-3-1 10-9-4 1 8-14-2-2 8-19-4q9-21-4-51Z')}</g>
 <path d="M399 84q-21-12-37-1l7 3-10 8 40-4" fill="#9e3d23"/></g></g>
 <path d="M266 228l50-18 16 5 30-16 14 14 42 5 33-10 22 11 68 6-70 7z" fill="#192631"/><path class="s13-break" fill="#0b212c" d="M-64 204L98 178l123 25 32 30 61 5 60 28 56-8 38-14 56 6 62-24 98-6v118H-64z"/>`;
 if(id==='wind')return sky(['133c57','459caa','bce0cc','eccf8b'],paint('moor',['6fa779','28645e','0b2a39']))+`
 <path fill="#639e97" d="M122 220l36-27 24 6 43-32 36 17 57-46 20 7 43-33 35 25 18-8 102 48 38-17 67 40v107H100z"/>
 <path fill="#e8f4e5" d="M300 153l18-15 20 7 43-33 31 23-25-10-11 8 2-9-38 26-20-6z"/>
 ${fill('moor','M-60 173Q86 141 276 225Q394 240 498 183T640 185V343H-60Z')}
 <g class="s13-draft" fill="none" stroke="#ffffdc"><path stroke-width="2" d="M94 168Q188 229 344 168T479 109Q546 71 592 107"/><path d="M27 174Q230 233 355 171T522 92Q590 81 553 113Q518 129 536 103M273 123Q328 147 437 116M205 154Q396 219 592 113"/></g>
 <g class="s13-leaves">${repeat(4,i=>`<path transform="translate(${380+i*43} ${155-i*20}) rotate(${i*39}) scale(${1-i*.16})" fill="#ffffdc" d="M-13-13Q4-7 16-18Q7-1 14 15Q-5 22-14 11Q-7 2-13-13Z"/>`)}</g>
 <path fill="#163840" d="M309 224l30-53q26 6 45 32 26-23 83-20l-13 51-71 1z"/><path d="M319 217l23-43q27 4 42 31 34-28 77-20l-15 39-63 7z" fill="#fffbe0"/><path d="M383 231l1-28q-11-39-31-50l-19 44q37 14 49 34" fill="#c0d2c0"/><path class="s13-leaf" d="M383 231q5-51 39-72l27 40q-47 2-66 32Z" fill="#fffff1"/>
 <path class="s13-grass" d="M-65 248Q70 202 258 241Q415 206 640 234V341H-65Z" fill="#102f35"/>`;
 if(id==='rain'){
  const drops=(n,k)=>repeat(n,i=>`<path d="M${(137*i+52)%660} ${(101*i+21)%433-75}l-${k} ${k*2.9}" opacity="${.14+(i*23%53)/100}"/>`);
  return sky(['081a36','24354b','647c8a','1f3948'],paint('ground',['445963','0d2538'])+paint('glow',['ffe395','f9933c.76','6630230'],true)+paint('wall',['f79343','fae2a2','d06839']))+`
  <g stroke="#e3ecf9" fill="none" stroke-width=".7" class="s13-mist">${drops(170,5)}</g>
  <path d="M0 209V149l41-51 64 28v26l92 8 36-60 44 51v22h47v67zM486 230V141l120-56v166Z" fill="#182d40"/>
  <path d="M237 43Q376 77 634 30M246 50Q391 97 627 42" fill="none" stroke="#162d3a" stroke-width="1.6"/>
  ${fill('ground','M-40 219H640V351H-40Z')}
  <path d="M321 218l199 3 33 84H182Z" fill="#da8657" opacity=".18"/>
  <ellipse cx="415" cy="185" rx="144" ry="108" fill="${url('glow')}"/>
  <g fill="#0f2530">
   <path d="M287 121L427 81l110 41-15 12v95H303V130Z"/>
   ${fill('wall','M329 136H497V198H329Z')}
   <path d="M398 136h6v66h-6zm65 0h5v73h-5zm-142 43h181v6H321zM311 199h206v3H311z"/>
   <path fill="#673525" d="M330 204h165v14H330z"/>
   <path d="M308 199h198v8H308zm24 8h6v26h-6zm143 0h6v26h-6z" fill="#091928"/>
   ${repeat(7,i=>`<rect x="${344+17*i}" y="${170-i%3*5}" height="${10+i%3*5}" width="13" rx="2"/>`)}
   <g class="s13-canopy">
    <path d="M286 121L328 91H487L524 121V143H286Z" fill="#8f3b2d"/>
    ${repeat(10,i=>`<path fill="${i%2?'#dc9767':'#ad5035'}" d="M${286+i*24} 122L${328+i*16} 91h16l${(i+1)*8-42} 31v10q-12 16-24 0z"/>`)}
    <path d="M282 121h248" stroke="#53282b" stroke-width="2"/>
   </g>
   <g class="s13-lamp"><path d="M493 122v25" stroke="#291626" stroke-width="2"/><path d="M486 145h14l7 8h-28Z"/><path d="M485 153q7 21 16 0Z" fill="#fffde0"/><ellipse cx="493" cy="158" rx="39" ry="49" fill="${url('glow')}" opacity=".56"/></g>
   <path d="M320 197h59l6-12H318zm81 0h52l-5-9h-48z" fill="#894023"/>
   <path d="M269 236l-22-57q13 4 17 13l8 43zm-4-1-2-54q9-9 15-6l-7 61z"/>
  </g>
  <g class="s13-reflections">${sparkle(64,316,229,200,'#ffd08b')}</g>
  <g fill="none" opacity=".78" stroke="#91c2d0"><ellipse cx="451" cy="259" rx="24" ry="3"/><ellipse cx="359" cy="246" rx="15" ry="2"/><ellipse cx="292" cy="267" rx="33" ry="4"/></g>
  <g stroke="#d9f5ff" stroke-width="1.1" class="s13-rain">${drops(72,9)}</g>`;
 }
 if(id==='port'){
   return sky(['0b1829','273f64','7c96ae','c69378'],paint('blue',['557d91','183e54','08152b'])+paint('flare',['fffcdc','fdcd85.75','ffffbb0'],true))+`
   <g fill="#fffbcf" class="s13-cloud">${repeat(46,i=>`<circle opacity="${.23+(i%4)*.16}" r="${i%3?.49:.94}" cx="${(i*67+29)%588}" cy="${(i*157+31)%120}"/>`)}</g>
   <path d="M116 161l66-20 37 13 52-12 46 26 45 3 47-19 28 14 104-14 95 16v54H70Z" fill="#364b65"/>
   <path fill="#183041" d="M179 202V162l33-18 26 13v40h12v-43l34-31 29 31v37h15v-17l22-12 24 12v34z"/>
   <path fill="#f9c582" d="M196 165h12v7h-12zm28 7h11v5h-11zm39-14h10v6h-10zm21 0h10v6h-10zm47 21h15v6h-15z"/>
   ${fill('blue','M-50 189H660V350H-50Z')}
   ${sparkle(35,299,192,253,'#a3d4e0')}
   <path fill="#0f2735" d="M365 199l26-15 31-9 21-18 35 21 21-7 16 9 99-11v39H360z"/>
   <g class="s13-beam"><path d="M441 90L145 29v107Z" fill="#fff8cd" opacity=".35"/><path d="M441 90L145 53v53Z" fill="#fff5c6" opacity=".22"/></g>
   <path fill="#e3cba7" d="M427 177l6-76h16l9 76z"/>
   <path fill="#344962" d="M441 100h9l9 77h-16z"/>
   <path fill="#ac563b" d="M430 129h23l2 14h-26z"/>
   <path fill="#0a2030" d="M424 97h33v7h-33zm6-2V83l10-10 12 10v12zm4 82v-11h6v11z"/>
   <path d="M433 86h15v8h-15z" fill="#fff6b2"/>
   <ellipse cx="440" cy="90" rx="40" ry="31" fill="${url('flare')}" opacity=".8"/>
   <path d="M407 181v-20l-18 1v21zm61 4v-22l27 3v20z" fill="#102633"/>
   <path d="M393 170h8v4h-8zm83 0h9v5h-9z" fill="#f9df9f"/>
   <g class="s13-cutter">
    <path d="M276 207l25 6 92-5-20 16h-77zM333 211l-2-81h3l3 81" fill="#0c1c2b"/>
    <path d="M334 139q28 32 49 53l-44 11zm-6 9q-10 24-34 56l37-5Z" fill="#d2dfdf"/>
    <path d="M332 131l-31 6 31 4z" fill="#ff9752"/>
    <path d="M297 215l87-3" stroke="#f7b574" stroke-width="1.2"/>
   </g>
   <g class="s13-break" fill="#071723"><path d="M-80 273H640V340H-80zM400 240h260v11H400Zm13-11h10v45h-10zm68 0h10v46h-10zm61-15h11v61h-11z"/><path fill="none" stroke="#0b212f" stroke-width="3" d="M416 224q40 23 70 0 27 21 61-5"/>
   ${sparkle(15,237,217,137,'#9fc5c9')}</g>`;
 }
 return '';
}



function quill(id) {
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const bg=(dark,soft,warm,at='80%')=>`<defs><linearGradient id="quill-${id}" x2="0" y2="1"><stop stop-color="#${dark}"/><stop offset=".46" stop-color="#${soft}"/><stop offset="${at}" stop-color="#${warm}"/></linearGradient></defs><path fill="url(#quill-${id})" d="M-50 -30h680v390H-50Z"/>`;
 const sparks=(color,n=50)=>`<g fill="${color}">${many(n,i=>`<circle cx="${224+i*137%349}" cy="${30+i*97%228}" r="${.42+i%4*.23}" opacity="${.26+i%5*.15}"/>`)}</g>`;
 if(id==='tarot'){
  const card=(n,hue)=>`<g transform="translate(${390+50*n} ${160+n*n*12})"><g class="q13-card" style="--fan:${n}">
  <rect x="-42" y="-72" width="84" height="144" rx="5" fill="#140e29" stroke="#edb988" stroke-width="2"/>
  <rect x="-36" y="-66" width="72" height="132" rx="2" fill="${hue}" stroke="#ffdcb2" stroke-width=".8"/>
  <g stroke="#ffdcb2" fill="none"><path d="M-28 0L0-53L28 0L0 53Z M-31-59L-16-59L-31-43Z M31 59H16L31 43Z"/><path d="M0-63V63M-34 0H34" stroke-dasharray="1 4"/>
  ${n===0?' <path d="M-32 0Q0-32 32 0Q0 32-32 0Z" fill="#25152c"/><circle r="10" fill="#fcbd85"/><path d="M0-8Q-6 1 0 8Q6 1 0-8" fill="#1e1531"/>':n<0?'<path d="M-24-16H24L0 22Z M0-22L24 16H-24Z"/>':'<path d="M-20 17L0-26L20 17Z M-20 0H20M-9 23H9"/>'}</g></g></g>`;
  return bg('130f25','442344','a65567')+`<g class="q13-wires" fill="none" stroke="#e99d90" stroke-width="1.2">${many(8,i=>`<path d="M130 ${65+i*22}H${245+i*5}l33 33h42m140 ${-62+4*i}h24l26 26h92"/><circle cx="${320+5*i}" cy="${98+i*22}" r="2.1"/>`)}</g>${sparks('#f2c994')}<path d="M0 241L397 213L580 235V320H0Z" fill="#100f20"/><ellipse cx="393" cy="249" rx="141" ry="13" stroke="#c5978785" fill="none"/>${card(-1,'#342645')}${card(1,'#3a213e')}${card(0,'#813b54')}<g class="q13-fault"><path d="M378 13L405 38L393 56L405 66 389 92" fill="none" stroke="#ffe390" stroke-width="2.1"/><path d="M371 64L384 72 367 75M411 78L429 72 409 72" fill="#ffeab7"/></g>`
 }
 if(id==='magic'){
  const roof=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-91-9Q-68 11 0-25Q68 11 91-9L78 5H-78Z" fill="#14282e" stroke="#deb875" stroke-width="1.3"/><path d="M-70 5H70V12H-70Z" fill="#8c4431"/><path d="M-64 12H64V17H-64Z" fill="#322e2b"/>${many(7,i=>`<path d="M${-54+18*i} 11v31" stroke="#682c29" stroke-width="6"/>`)}${many(6,i=>`<path d="M${-49+18*i} 18h9v14h-9Z" fill="#ffc289"/>`)}</g>`;
  return bg('153448','81a9a0','f8d89f')+`<g class="q13-mist"><path fill="#3f7179" d="M0 203L95 111 178 181 237 128 251 133 315 74 362 188 460 115 491 134 528 83 630 189V310H0Z"/><path fill="#e2dbc3" opacity=".5" d="M169 175Q254 134 371 165T620 141L628 224 122 229Z"/></g>
  <path fill="#163338" d="M0 173L196 196 335 177 461 180 567 160 610 180V325H0Z"/>
  <g class="q13-academy">${roof(323,158,.49)}${roof(470,162,.63)}<path d="M397 52V97" stroke="#332821" stroke-width="3"/><path fill="#ae573d" d="M398 50L436 59 398 68Z"/>${roof(397,91,.57)}${roof(397,117,.78)}${roof(397,150,1.1)}<path d="M314 200V181H480V200Z" fill="#1a3431"/><path d="M377 199V168Q397 146 417 168V199Z" fill="#ffd289"/>
   <path fill="#8c735b" d="M369 199L277 315H521L425 199Z"/>${many(11,i=>`<path d="M${367-8*i} ${201+10*i}h${60+16*i}" stroke="#423b34" stroke-width="4"/>`)}
   </g><g class="q13-near" fill="#061a20"><path d="M546 318Q510 169 557 44L461 83 492 58 414 42 516 44 557 5H620V330Z"/><path d="M208 300L325 198 299 253 324 229 284 311Z"/></g>
   ${[[-1,308,127],[1,478,100],[1,517,162]].map(([n,x,y])=>`<g transform="translate(${x},${y})"><g class="q13-lantern" style="--dir:${n}"><path d="M0-46V34" stroke="#814534" stroke-width="1.5"/><rect x="-8" y="-13" width="16" height="29" fill="#65261f"/><path fill="#df512c" d="M-8-10Q-20 4-8 13H8Q20 4 8-10Z"/><path fill="#ffcd83" d="M-3-10Q-9 1-3 13H3Q9 1 3-10Z"/></g></g>`).join('')}`
 }
 if(id==='alch'){
  return bg('150f1a','4f2120','e07d34')+`<path d="M0 211H600V330H0Z" fill="#211119"/><path d="M302 302L372 206H420L516 302Z" fill="#e8752c" opacity=".3"/>
   <g class="q13-heat">${sparks('#ffcd69',80)}<path d="M367 237Q313 200 365 144Q349 195 389 178Q420 146 410 121Q490 184 424 233Z" fill="#f56421"/><path d="M389 237Q369 214 399 186T414 154Q455 196 412 231Z" fill="#fff6aa"/></g>
   <g fill="#282526" stroke="#c4955d" stroke-width="3"><path d="M351 206L335 267H350L380 211M433 208L453 268H469L450 197Z"/><path d="M334 173Q273 118 306 112Q333 113 342 153M452 175Q519 125 490 111Q461 113 447 150" fill="none" stroke-width="9"/><path d="M324 151H471Q465 220 418 227H378Q332 218 324 151Z"/><rect x="317" y="139" width="160" height="15" rx="6"/><path d="M347 188Q396 216 447 188M343 180Q396 208 451 180" fill="none"/></g>
   <g class="q13-lid" fill="#44352b" stroke="#ffbf65" stroke-width="2"><path d="M321 107Q340 88 373 84L379 76H414L421 84Q453 88 474 107Z"/><path d="M386 75L396 58 406 75Z"/></g>
   <g class="q13-elixir"><path d="M398 89L413 118 398 149 381 118Z" fill="#ffbc48"/><path d="M398 91L400 120L381 118Z" fill="#fffad2"/><path d="M400 120L413 118 398 149Z" fill="#f65a17"/></g>
   <g class="q13-decree" transform="translate(498,87)"><path d="M-17 0H17V121L0 107L-17 121Z" fill="#9f3322" stroke="#e7b675"/><path stroke="#e7b675" stroke-width="3" d="M-23 0H23"/><text x="1" y="36" text-anchor="middle" fill="#ffe7b1" font-size="16" font-family="serif">召<tspan x="1" dy="24">回</tspan></text></g>`
 }
 if(id==='detect'){
  return bg('10142c','223158','4862a0')+`<g class="q13-city">${many(14,i=>`<g transform="translate(${173+i*32} ${54+i*39%108})"><rect width="33" height="241" fill="${i%2?'#1b2341':'#161b39'}"/>${many(12,n=>`<rect x="${4+11*(n%2)}" y="${6+15*Math.floor(n/2)}" width="8" height="4" fill="${n%4?'#52a8bc':'#ed879c'}" opacity="${.15+(i*n)%8/11}"/>`)}</g>`)}</g>
  <g class="q13-phone"><g transform="rotate(9 402 153)"><path d="M411 334L391 259Q331 240 338 159T373 117L464 151Q491 185 484 256L504 332Z" fill="#643f59"/><rect x="337" y="44" width="124" height="214" rx="20" fill="#060f20" stroke="#afbee7" stroke-width="3"/><rect x="344" y="52" width="110" height="198" rx="14" fill="#193659"/><rect x="381" y="56" width="36" height="5" rx="2" fill="#010a23"/><path d="M392 243H407" stroke="#a8dbd7" stroke-width="3"/>
  <g fill="none" stroke="#69d5d9"><path d="M355 214L399 82 442 214Z M371 188H428M366 160H431M360 133H437" stroke-dasharray="3 3"/><path class="q13-trace" pathLength="1" d="M356 218L373 194 398 174 416 148 396 124 419 93" stroke-width="3"/></g>
  <g class="q13-alert"><rect x="323" y="94" width="147" height="46" rx="8" fill="#e8efe9"/><path d="M337 138V149L350 137Z" fill="#e8efe9"/><text x="340" y="121" font-size="13" fill="#283953" font-family="serif">如果已知预言……</text></g>
  <path d="M467 281Q435 256 433 232L402 190Q400 175 413 176L458 212V185Q482 189 493 240L512 287Z" fill="#db927d"/><path d="M454 276L520 247 568 323H470Z" fill="#111933"/></g></g>`
 }
 if(id==='fantasy'){
  return bg('103744','4c9995','efc680')+`<g class="q13-mist" fill="#ffeed1" opacity=".65"><path d="M128 139Q180 102 248 125T420 123T615 115L622 167Q439 121 359 160T121 155Z"/><path d="M130 230Q241 194 315 218T620 173V236Z"/></g><g class="q13-vessel">
   <path d="M272 166Q379 199 518 139L474 197 391 235 322 218Z" fill="#102c34"/><path d="M297 185Q383 218 502 163M334 211Q383 222 472 193" fill="none" stroke="#c8985b" stroke-width="3"/>
   <path d="M276 167L321 131 340 134 360 101 399 145 423 108 445 124 472 110 514 139Q386 194 276 167Z" fill="#28584b"/>
   <path d="M302 165L357 128 388 157 445 130 476 151Q368 176 302 165" fill="#9aa957"/>
   <path d="M388 162V44M318 150L388 52 489 130" fill="none" stroke="#3a332c" stroke-width="3"/><path d="M393 50Q446 72 460 114L395 130Q404 80 393 50Z" fill="#f4d7a6"/><path d="M381 68L338 125 380 116Z" fill="#d78647"/><path d="M388 42L426 52 388 59Z" fill="#b84823"/>
   ${many(9,i=>`<path d="M${302+22*i} ${162-i*3}l7 -26 7 26Z" fill="#08392e"/>`)}
   <path d="M339 173Q358 204 351 350L380 347Q368 208 363 172Z" fill="#75c9cb" opacity=".8"/><path class="q13-water" d="M344 172Q368 210 359 335M354 171Q371 223 373 312" stroke="#d4fff4" stroke-dasharray="12 13" fill="none" stroke-width="2"/></g>
   <g class="q13-near"><path d="M-10 280Q130 182 302 264T615 239V330H-10Z" fill="#082630"/></g>`
 }
 if(id==='lastdoor'){
  return bg('0d131d','392831','74503b')+`<path d="M0 218H600V322H0Z" fill="#16161f"/><path d="M284 218L510 218 651 335 79 335Z" fill="#3f2b29"/>
   <path d="M245 25H525V220H245Z" fill="#36232b"/><path d="M319 30H471V229H319Z" fill="#120f16" stroke="#977344" stroke-width="4"/><path d="M328 38H463V227H328Z" fill="#ffe6a1"/>
   <path class="q13-shaft" d="M320 226H463L598 318H144Z" fill="#ffbc64" opacity=".67"/>
   <g class="q13-door"><path d="M330 39H463V221L330 224Z" fill="#532e25"/><path d="M342 53H449V145H342ZM342 156H449V208H342Z" fill="#382024" stroke="#936243" stroke-width="2"/><rect x="378" y="76" width="38" height="32" fill="#c69762"/><text x="397" y="100" text-anchor="middle" fill="#361c1d" font-size="24" font-family="serif">12</text><circle cx="446" cy="143" r="6" fill="#cf9151"/></g>
   <path d="M180 269H576" stroke="#e5b445" stroke-width="3"/>
   <g class="q13-note"><g transform="translate(390 248) rotate(-7)"><path d="M-39-17H34L30-11 39-4 33 4 39 11 32 19H-39Z" fill="#c6b184"/><path d="M-34-12H24M-34-12V14H20" fill="none" stroke="#5e715e"/><text x="-25" y="6" fill="#3a5b4b" font-size="14" font-family="serif">伍 圆</text><path d="M-34-16L-23 0L-38 0Z" fill="none" stroke="#241e1a" stroke-dasharray="2 1"/></g></g>
   <path d="M529 39L538 152 539 213 590 260V0H524Z" fill="#18131d"/>`
 }
 return '';
}


function glyph(id){
  const many=(n,draw)=>Array.from({length:n},(_,k)=>draw(k)).join('');
  const path=(d,color,width=1)=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
  const rule=(d,fill)=>`<path d="${d}" fill="${fill}"/>`;
  const disk=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box=(x,y,w,h,color)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`;
  const group=(key,s)=>`<g class="g13-${key}">${s}</g>`;
  const rotate=(angle,s)=>`<g transform="rotate(${angle})">${s}</g>`;
  const move=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
  const tones={
    machine:['081520','263e4b','080f1b'],police:['090e22','173361','15112a'],
    'repair-story':['392b35','ed8145','522b26'],'myth-story':['0a1721','1b666b','081d20']
  }[id];
  if(!tones)return '';
  const k='g13-'+id,grad=(a,b,c)=>`<linearGradient id="${k}-${a}" x1="0%" x2="76%" y1="0%" y2="100%"><stop stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const paint=a=>'url(#'+k+'-'+a+')';
  const base=`<defs><linearGradient id="${k}-sky" x1="0%" x2="0%" y1="0%" y2="100%">${tones.map((tone,n)=>`<stop offset="${n*50}%" stop-color="#${tone}"/>`).join('')}</linearGradient>${grad('ore','#fff6c5','#a66021')}${grad('steel','#d0eef4','#40516c')}${grad('fog','#ffe9af68','#fff0ba00')}</defs>`+box(-60,-40,700,390,paint('sky'));
  const motes=(n,c)=>many(n,t=>disk(190+(73*t%428),27+(t*47%227),.42+(t*17%19)/22,c));
  if(id==='machine'){
    const wheel=(x,y,n,tone,name,phase)=>{
      const r=n*2.9;
      const teeth=many(n,m=>rotate(360*m/n+phase,rule(`M-5 ${-r+5}l2 -9h6l2 9Z`,paint(tone))));
      const spokes=many(6,m=>rotate(60*m,rule(`M-8 -12L-5 ${10-r}H5L8 -12Z`,paint(tone))));
      const bolts=many(n/2,m=>rotate(720*m/n,disk(0,10-r,1.35,'#0f2029')));
      return move(x,y,group(name,teeth+disk(0,0,r-3,paint(tone),'#ffe6b966')+disk(0,0,r-14,'#0e202a','#17222d',2)+spokes+bolts+disk(0,0,r*.38,paint(tone))+disk(0,0,r*.29,'#101b25','#ecfbff',.8)+disk(0,0,5,'#edc38e')));
    };
    return base+group('under',many(9,n=>path(`M${200+n*42} 0v${42+n%5*21}l-19 23V261l-13 17v40`,'#a5c9d132',1.3))+motes(64,'#dafcfc94'))+
      group('turret',disk(390,171,121,'#060e1ba8','#aec7d861',2)+disk(390,171,108,'none','#e5d7bd34')+move(390,171,many(60,n=>rotate(n*6,path('M0 -110v-6','#d1cdaa6b',n%5===0?2:.6)))))+
      group('cogtop',wheel(390,78.2,10,'steel','turn-up',18))+
      group('cogbottom',wheel(390,263.8,10,'steel','turn-up',18))+
      group('cogright',wheel(488.6,171,12,'steel','turn-right',0))+
      wheel(390,171,22,'ore','drive',0)+
      group('sight',disk(390,171,7,'#ff6443','#fff0cc',1)+path('M285 171H378M402 171H539M390 109V159M390 183V230','#ff886b',.9)+path('M359 149v-10h12M409 139h12v10M359 192v10h12M409 202h12v-10','#ffd1a3',1.5))+
      group('front',rule('M259 317L338 253L388 298H435L527 205L617 225V328Z','#060f18')+path('M429 310L529 210L609 226','#b8b1a485',2)+many(8,n=>path(`M${526+n*11} 245l14 19`,'#395363',3)));
  }
  if(id==='police'){
    const city=many(24,n=>{const x=185+n*18,y=96+(n*43%107);return box(x,y,16,270-y,'#0c1736')+many(10,m=>box(x+2,y+m*7+5,3+(n*31+m*13)%10,2,m%3?'#4ecee94f':'#fa81b381'))});
    const rail=(x,y,col,name)=>move(x,y,group(name,path('M-290 0H278',col,1.5)+many(45,n=>path(`M${n*12-257} -3v${n%5?6:15}`,col,n%5?.5:1.3))+many(5,n=>disk(n*97-195,0,4,'#131837',col,1.2))));
    const parcel=rule('M-40 -19L-1 -38L42 -20L2 1Z','#ffecbf')+rule('M-40 -19L2 1V41L-40 19Z','#bc713f')+rule('M2 1L42 -20V19L2 41Z','#e7a45a')+
      rule('M-24 -27L-15 -31L27 -12L18 -7V8L27 3V-12Z','#916134')+path('M-39 -19L2 1L41 -20M2 1V40','#ffe3b5')+rule('M-31 -7L-11 3V17L-31 7Z','#fff4dd')+many(6,n=>path(`M${-29+n*3} ${-4+1.5*n}v8`,'#30253b',n%2?1:2));
    return base+group('under',city+path('M314 234H590M273 244H582','#30527f')+many(32,n=>path(`M${188+n*14} 240l${n*6-93} 70`,'#37538866')))+
      group('rain',many(62,n=>path(`M${219+n*31%392} ${n*47%307-35}l-9 21`,'#a9edff40',.8)))+
      rule('M324 95H490L444 232H277Z','#f273b30d')+
      `<g transform="rotate(-8 410 158)">${rail(395,99,'#66e7fb','cyan')}${rail(394,224,'#ff7ba9','rose')}`+
      path('M330 99L458 224','#d1ebff91',1.8)+disk(330,99,6,'#40f2ff')+disk(458,224,6,'#ff77ab')+
      move(330,99,group('parcel',parcel))+'</g>'+
      group('front',rule('M203 287L568 242L614 248V339H203Z','#090f20')+path('M342 282L594 252','#fb73bd',2)+path('M448 282L600 264','#88b8ee',1));
  }
  if(id==='repair-story'){
    const crane=path('M463 248L470 59L482 29L492 61L500 244M478 36L347 81H552L482 29M350 81V93H554V81M472 56L555 81','#211e2a',3)+
      many(13,n=>path(`M${351+n*15} 92l7 -11 8 11`,'#2c2830',1.9))+
      many(9,n=>path(`M470 ${69+n*19}l23 18M493 ${69+n*19}l-23 18`,'#211e2a',2.2))+box(494,93,28,15,'#372531');
    return base+group('under',many(23,n=>{let h=n*23%83+116;return rule(`M${140+n*21} 263V${h}l5 3 9 -13 10 6V263Z`,n%3?'#5e3637':'#75413d')})+
      many(25,n=>path(`M${240+n*14} 257l-8 -63`,'#462f30',2)))+
      group('dust',motes(70,'#ffdda4'))+group('steel',crane)+
      group('hoist',path('M372 70V143M390 70V143M372 143L381 154L390 143Z','#261e25',2.4)+
       rule('M363 138H397V149L390 157H372L363 149Z','#392c32')+many(3,n=>path(`M${366+n*9} 140l7 10`,'#ffa739',4))+
       path('M381 156V163Q392 176 379 181Q367 183 370 170','#191920',5)+path('M378 181L338 215M378 181L423 215','#39242a',2)+
       box(326,214,112,17,'#29222a')+path('M327 218H436','#fba668',2))+
      group('front',rule('M120 283L245 218L302 234L313 227L354 271L423 263L465 206L520 230L610 158V327H110Z','#1c1924')+
      path('M307 227l-8 -21 23 14 -5 -20M478 225l18 -44 22 -3M522 238l22 -26','#1e1a22',3)+
      rule('M192 291L297 243L367 310Z','#312730')+path('M386 259L415 274L440 245','#e98349',2));
  }
  const stepwell=many(10,n=>{const x=375-7*n,y=201+n*10;return rule(`M${x} ${y}H${425+n*7}l7 10H${x-7}Z`,n%2?'#13333b':'#102e37')+path(`M${x} ${y}H${425+n*7}`,'#d8b976',1)});
  const half=(side)=>move(400,0,`<g transform="scale(${side} 1)">`+group('temple',rule('M8 60L115 115H88V211H108V227H33V207H48V116H13L28 96L4 88Z','#092832')+rule('M8 60L115 115H101L20 80Z',paint('ore'))+path('M13 116H100M52 126V205M61 129V200M79 129V200M39 207H96M7 61L4 88L28 96L13 116','#d7b977',1.4)+
      rule('M60 105L76 93L92 105Z','#d7b977')+disk(63,158,4,'#f3d593'))+'</g>');
  return base+group('under',many(5,n=>rule(`M${170+n*80} 282l49 -126 15 65 22 -13 33 51V310Z`,'#0c383a'))+motes(73,'#ffebb9'))+
    group('rays',rule('M386 12L424 20L494 287H266Z',paint('fog'))+path('M400 27V228','#fff5c1',1.4))+
    half(-1)+half(1)+group('shard',rule('M400 102L422 154L400 193L378 154Z','#fff0ae')+rule('M400 102V193L378 154Z','#bb8555')+rule('M378 154L400 144L422 154L400 166Z','#56998e'))+
    stepwell+group('front',rule('M202 208L308 220L347 257L285 319H202ZM453 260L485 220L630 165V329H541Z','#06191e'))+
    group('motes',many(24,n=>rotateAt(n)));
  function rotateAt(n){
    const x=n%2?431+(n*29%127):366-(n*17%91),y=62+(n*53%155);
    return move(x,y,rotate(27*n,rule(n%2?'M0 0L6 -8L8 4Z':'M-3 -3L4 0L0 4Z',n%3?'#d9b975':'#143135')));
  }
}

const storyArt={"robin":[sail,"荒岛与残骸"],"machine":[glyph,"共生与刺杀"],"wind":[sail,"两份长篇稿本"],"fiction":[anthology,"科幻构想档案"],"police":[glyph,"未来警视厅"],"alch":[quill,"神明的诞生"],"tarot":[quill,"机械黎明"],"magic":[quill,"中式魔法学校"],"detect":[quill,"从一次占卜开始"],"fantasy":[quill,"异世大陆"],"lastdoor":[quill,"一扇借门"],"rain":[sail,"收摊之前"],"flash":[anthology,"被时间追赶的开篇"],"port":[sail,"鹿尾港"],"stories":[anthology,"三种开场"],"repair-story":[glyph,"灾后维修"],"myth-story":[glyph,"追问神迹"]};

function novel(a,id){
 const [paint,name]=storyArt[id]||[anthology,'故事札记'];
 a.style.setProperty('--tint','#1d3543');
 a.innerHTML=`<svg viewBox="0 0 580 300" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${name} · 题材示意插画">${paint(id)}</svg>`;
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
 function choose(v,initial=false,following=false){
  index=(v+entries.length)%entries.length;
  if(!initial)storage('folio/'+id,{index});
  const entry=entries[index];
  if(select)select.value=index;
  label.textContent=multi?letter(index+1)+' / '+letter(entries.length)+'　'+entry.title:entry.title;
  caption.hidden=!multi&&!entry.url;
  result.replaceChildren();
  if(entry.url)link(result,entry.url,(entry.url.startsWith('#leaf')?'查看这件作品':entry.title)+'　→');
  const cards=multi&&showAdjacent?(entries.length===2?[0,1]:[0,-1,1]):[0];
  const frag=document.createDocumentFragment();
  cards.forEach(d=>{
    const j=(index+d+entries.length)%entries.length,item=entries[j];
    const plate=add(frag,'div','folioPlate '+(d===0?'mainPlate':d>0?'nextPlate':'prevPlate'));
    if(d)plate.setAttribute('aria-hidden','true');
    if(mode==='crate')add(plate,'div','vinyl');
    image(plate,item.src,d?'':item.title);
  });
  if(['cinema','screening','doors','crate'].includes(mode))back.style.backgroundImage='url("'+entry.src+'")';
  rack.replaceChildren(frag);rack.dispatchEvent(new Event('mountPlate'));
  a.dataset.entry=String(index);
  if(!initial)a.classList.add('curated');
  if(!initial&&!following)a.dispatchEvent(new CustomEvent('tide-gallery',{detail:{index,title:entry.title}}));
 }
 a.followEntry=v=>{if(index!==v)choose(v,false,true)};
 choose(index,true);
}
function enlarge(section,visual,heading){
 const rack=visual.querySelector('.folioRack');
 if(!rack)return ()=>{};
 let dialog=null;
 const zoom=key(visual.querySelector('.folioCabinet'),'⤢　放大',()=>{
  const img=rack.querySelector('.mainPlate img');
  if(!img||!img.naturalWidth||img.hidden||dialog?.open)return;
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
 rack.onclick=e=>{if(e.target.closest('.mainPlate:not(.waitingForPlate)')&&!e.target.closest('button'))zoom.click()};
 const fallback=()=>{
   const img=rack.querySelector('.mainPlate img');
   zoom.hidden=!img||img.hidden||!img.naturalWidth;
 };
 rack.addEventListener('mountPlate',fallback);rack.addEventListener('error',fallback,true);rack.addEventListener('load',fallback,true);fallback();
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
 if(h&&source!==phase&&lead!==source)add(copy,'p','folioEvidence',source);
 if(x.note&&x.note!==x.a&&![source,lead].some(v=>String(v).replace(/[。！？. ]+$/,'')===x.note.replace(/[。！？. ]+$/,'')))add(copy,'p','folioNote',x.note);
 if(mode==='landscape')novel(visual,x.id);
 else if(!entries.length)diagram(visual,x.id);
 else carousel(visual,mode,x.id,entries,storage);
 if(real)link(copy,real,(altActions[mode]||'打开原项目')+'　↗');
 const hideZoom=enlarge(section,visual,x.n);
 // Follow the originating exhibit. Browsing further down never restarts playback.
 const connect=new Set(['music','film','souls','fashion','games','oracle','yuanyuan','daughter','shelf']);
 const indexFromStage=()=>{
   const rec=storage(x.id);
   if(x.id==='music'||x.id==='film'||x.id==='souls'||x.id==='games')return Number(rec.i||0);
   if(x.id==='fashion'){
     if(Number.isInteger(rec.activeLook))return rec.activeLook;
     const code=stage.querySelector('.sa-sets button')?.innerText.match(/(\d{3})[ABC]/);
     return code?(Number(code[1])-1)*3+(rec.lock?.at(-1)??0):0;
   }
   return null;
 };
 let oldIndex=indexFromStage();
 if(oldIndex!==null)visual.followEntry?.(oldIndex);
 if(connect.has(x.id)){
   visual.addEventListener('tide-gallery',({detail})=>{
     const ctrl=document.activeElement;
     stage.dispatchEvent(new CustomEvent('tide-select-entry',{detail}));
     if(ctrl?.isConnected&&visual.contains(ctrl)&&document.activeElement!==ctrl)ctrl.focus({preventScroll:true});
   });
 }else if(x.id==='campus'){
   visual.addEventListener('tide-gallery',()=>{
     // Viewing a location photo doesn't constitute a decision in the story.
     const label=visual.querySelector('.folioLabel');
     label.textContent='空间预览 · '+label.textContent;
   });
 }
 const follow=()=>{
   const next=indexFromStage();
   if(next==null||!entries[next]||(oldIndex===next&&+visual.dataset.entry===next))return;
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
 // The record is owned by the original view. Every second scene is a projection of that record.
 const layer= ['novels','books','learning','research'].includes(cat)?'B':['ventures','systems'].includes(cat)?'C':'A';
 const drawFocus=window['Tide14'+layer];
 let animation=0,pending=false,previousKey=null;
 const drawRecord=(initial=false)=>{
   if(!section.isConnected||!drawFocus)return;
   const state=storage(x.id)||{},view=JSON.stringify(state);
   if(!initial&&previousKey===view)return;
   previousKey=view;
   try{
     drawFocus({id:x.id,x,state,stage,visual,copy,section,mode,go:i=>{if(entries.length&&Number.isInteger(i)&&i>=0&&i<entries.length)visual.followEntry?.(i)},first:initial});
     section.dataset.linked=layer;
   }catch(e){console.error('Projection',x.id,e)}
 };
 const changed=()=>{
   if(pending)return;pending=true;
   animation=requestAnimationFrame(()=>{pending=false;drawRecord(false)})
 };
 stage.addEventListener('exhibit-change',changed);
 drawRecord(true);
 const detach=()=>{stage.removeEventListener('exhibit-change',changed);cancelAnimationFrame(animation)};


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
 return ()=>{detach();active=false;selWatch?.disconnect();hideZoom();cancelAnimationFrame(rid);drawer.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);mq.removeEventListener('change',schedule);observer?.disconnect()}
}
window.reelV13={mount};
})();
