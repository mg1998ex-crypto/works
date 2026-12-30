/* 书房 / 纸面实验。只选现有公开书架的节选，不加载私人档案。 */
(()=>{
'use strict';
const samples={"borrow": [{"label": "半张五块钱　1", "lines": ["孟平把笔尖挪到“屋内无人”那一栏，十二号门底下就吐出半张五块钱。", "纸币擦着他的鞋尖滑过去，停在黄线上。纸上有个小三角，是拿针线缝的。小时候他用他妈的钱折过青蛙，撕了一个角，怕挨打，把它缝好又塞回去。他妈拿那张钱买葱，卖葱的只肯收一半价。她就带回来，说等哪天孟平有了孩子，再给孩子买葱。"]}, {"label": "半张五块钱　2", "lines": ["她死了九天。孟平昨天清了她的抽屉，以为这钱早就丢了。", "他蹲下去捡。钱是湿的，断口露出一排细白的纸毛。上头还有一根短短的黑线，只剩一个线结。", "“唐姐，”他叫了一声，“先别盖章。”", "柜台后面，唐秀已经把印章举起来了。她看看墙上的钟，又看看他。"]}], "stories": [{"label": "修表铺内　1", "lines": ["老邱，开三轮车收旧货。", "柜台上一只蓝铁壳大钟，前后都有表盘。提环上挂着纸牌，上写「未领」。门玻璃上贴着一张手写告示「今日搬走，四点前取件」。从玻璃望出去，街上的光一阵比一阵暗。", "贺师傅把一块红砖端上买菜小拉车，套上带子，猛地将车往后一仰。砖掉下来，正砸在门槛上。", "小满　怎么，县城那边连砖都没有？"]}, {"label": "修表铺内　2", "lines": ["贺师傅把带子又缝低一截，再试。车轮从门槛蹦过去。砖没掉。", "他从拆下来的蓝篷布上剪一块，剪出个指头宽的洞。又回到柜台边，用小方钥匙给大钟上弦。钟壳上贴着一条起翘的胶布。他用指腹把它按实，钟摆还在一下一下地走。贺师傅把小钥匙揣进口袋，拖出门后那只鼓鼓的帆布提包。", "小满　我帮你把包拎去车站。包拎起来之前，六百八。"]}, {"label": "修表铺内　3", "lines": ["贺师傅拉着包带，没拉动。小满踩着带子另一头。", "贺师傅　老邱一来，一手交柜子，一手给你钱。", "小满　这句上个月能买六百八。今天我拿去问过了，买不了米。", "门外喇叭响两声。小满松脚。贺师傅带着剪剩的篷布出门，把门口打包好的纸箱盖住。"]}], "ways": [{"label": "第 1 章 不是所有痛都能靠想开", "lines": ["很多人在人生里最常听见的一句话，是“你想开一点”。", "这句话有时候有用。", "一个人因为一条消息没被回复，开始想“他是不是不在乎我了”；因为一篇文章没人看，开始想“我是不是没有才华”；因为一次失败，开始想“我这个人是不是就这样了”。这时候，如果他能停下来，把事实和解释分开，痛苦确实会松一点。", "可是这句话也常常没有用。"]}, {"label": "第 5 章 本相　你真正从哪里发心", "lines": ["很多人解释自己时，最先说出口的，通常不是本相。", "他说：“我想辞职，是因为这个公司没有前途。”", "他说：“我想做账号，是因为现在自媒体还有机会。”", "他说：“我不想再回消息，是因为对方太烦了。”"]}, {"label": "第 17 章 合实相　在因缘际会中行动", "lines": ["很多人最怕的，不是没有努力。", "而是努力了很久，事情还是没有成。", "一个人准备做一门课程。他有愿望，也有经验，甚至已经写好了大纲。他相信这门课可以帮到人，于是改标题，改文案，改价格，改海报，改了一轮又一轮。", "可是报名的人很少。"]}], "yuanyuan": [{"label": "人 · 字形演变（第20页）", "src": "media/yuanyuan-20.webp"}, {"label": "人 · 字义与场景（第21页）", "src": "media/yuanyuan-21.webp"}, {"label": "采 · 字形演变（第146页）", "src": "media/yuanyuan-146.webp"}, {"label": "采 · 字义与场景（第147页）", "src": "media/yuanyuan-147.webp"}], "oracle": [{"label": "人生 · 词条样章", "src": "media/oracle-14.webp"}, {"label": "山川 · 词条样章", "src": "media/oracle-9.webp"}, {"label": "光明 · 词条样章", "src": "media/oracle-8.webp"}], "daughter": [{"label": "生活册 · 第一章章末文章（第61页）", "src": "media/daughter-61.webp"}, {"label": "生活册 · 第一章章末文章（第62页）", "src": "media/daughter-62.webp"}, {"label": "生活册 · 第一章章末文章（第63页）", "src": "media/daughter-63.webp"}, {"label": "生活册 · 第一章章末文章（第64页）", "src": "media/daughter-64.webp"}], "aiessay": [{"label": "作者写作札记节选 · 个人 AI 与未来社会的畅想", "src": "media/ai-essay.webp"}]};
const groups=[
 'robin machine wind fiction police alch tarot magic detect fantasy lastdoor rain flash port stories repair-story myth-story',
 'shelf yuanyuan oracle daughter ways aiessay bio reflections notes8 food onehundred ice holmes',
 'kana assoc paper deck jl language eq feel ddc zero sop drive',
 'learning mind study-create decision-aid talent tree behavior-lexicon novel-review mckee myth method-lab film-language edit-lexicon culturelab kong source-check transcript world country-study needs-ai'
].map(g=>g.split(' '));
const join=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const pad=i=>String(i).padStart(2,0);
const safe=t=>String(t).replace(/[&<>"']/g,a=>'&#'+a.charCodeAt(0)+';');
const elm=(cl,body,style='')=>`<div class="sb-${cl}" style="${style}">${body}</div>`;
const tag=t=>elm('key',t), title=t=>elm('title',t), text=t=>elm('text',t), hero=t=>elm('hero',t);
const see=(key,caption='前往原页',index=0)=>`<a class="sb-link" href="book/index.html#${key}/${index+1}">${caption}　↗</a>`;
const relate=(key,t)=>`<a class="sb-link" href="#piece/${key}">${t}　↗</a>`;
const leaf=(t,extra='')=>elm('leaf '+extra,t), ink=(t,extra='')=>elm('ink '+extra,t);
const paired=(a,b,extra='')=>elm('pair '+extra,a+b);
const sv=(s,w=320,h=200)=>`<svg class="sb-svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${s}</svg>`;
const dots=(n,f,c=10)=>elm('dots',join(n,k=>`<i class="${f(k)?'lit':''}"></i>`),'--n:'+c);
const sketch=(caption,body,more='')=>elm('scene',tag(caption)+body+more);
const image=(src,alt)=>`<img src="${src}" alt="${safe(alt)}" decoding="async">`;
function render({id,root,state,save}){
 const stage=document.createElement('div');
 stage.className='sb sb-'+id+' sb-g'+groups.findIndex(g=>g.includes(id));
 stage.setAttribute('aria-label','项目互动');root.append(stage);
 let s={i:0,j:0,k:0,...state}, act=[];
 const btn=(label,set,cl='',on=false,aria='')=>{
   const num=act.push(set)-1;
   return `<button type="button" class="sb-btn ${cl}" data-run="${num}"${on?' aria-pressed="true"':''}${aria?' aria-label="'+safe(aria)+'"':''}>${label}</button>`;
 };
 const row=(body,extra='')=>elm('row '+extra,body);
 const options=(labels,fn=n=>({i:n,j:0}),sel=s.i,style='')=>row(labels.map((label,n)=>btn(label,fn(n),style,sel===n)).join(''));
 const cycle=(label,n=2,key='i')=>btn(label,{[key]:(s[key]+1)%n,...(id==='food'?{zoom:s.i?15:87}:{})},'sb-go');

 // The two film experiments share a protagonist. All shots are original vector studies.
 function shotArt(which,frame=1){
  const street=`<rect width="300" height="175" fill="#224365"/><circle cx="58" cy="41" r="27" fill="#ffdda2"/><path fill="#355674" d="M0 130V52H29V84H45V68H67V42H89V68H132V20H175V112H300V170H0Z"/><path fill="#102336" d="M0 146V98H47V76H113V145H0ZM119 141V69L217 25L300 41V170Z"/><g fill="#f3b461">${join(10,r=>`<rect x="${52+11*(r%5)}" y="${85+22*Math.floor(r/5)}" width="6" height="12"/>`)}</g><path fill="#076083" d="M0 147L300 140V175H0Z"/><path d="M247 146L300 172H42L177 144Z" fill="#7394a5"/><path d="M104 100L97 150H87L91 106H74L97 82L121 106H104Z" fill="#233748"/>`;
  const room=`<rect width="300" height="175" fill="#54302c"/><rect x="9" y="5" width="267" height="139" fill="#8b4837"/><path d="M0 145H300V175H0Z" fill="#351f22"/><g fill="#ffc479">${join(4,n=>`<rect x="${187+40*(n%2)}" y="${16+43*Math.floor(n/2)}" width="36" height="39"/>`)}</g><path d="M194 99L264 99 300 171H52Z" fill="#f9b761" opacity=".38"/><path d="M217 128H284V135H217ZM221 135H227V159H221ZM275 135H281V159H275Z" fill="#362332"/>`;
  const door=(x,at)=>`<g transform="translate(${x} 8)"><rect width="84" height="140" fill="#201c27"/><rect x="7" y="6" width="70" height="132" fill="#ffce8f"/><path d="M77 6L${12+at*28} ${6+8*at}V${138-8*at}L77 138Z" fill="#703932"/><circle cx="${18+28*at}" cy="77" r="3" fill="#ffda75"/></g>`;
  const envelope=`<rect x="-18" y="-11" width="36" height="22" fill="#fff0c8"/><path d="M-18 -11L0 3 18 -11" stroke="#8a492c" fill="none" stroke-width="1.2"/><circle r="3" fill="#b13d28"/>`;
  const walker=(x,y,k,pose,open=false)=>`<g transform="translate(${x} ${y}) scale(${k})">
  <ellipse cx="0" cy="1" rx="40" ry="5" fill="#06101b" opacity=".5"/>
  <g fill="none" stroke-width="10" stroke-linecap="round"><path d="M-7 -42L${-2-pose*6} -28 ${-6-pose*18} -6" stroke="#172238"/><path d="M4 -45L${13+pose*8} -30 ${6+pose*14} -5" stroke="#203148"/></g>
  <path d="M-15 -78Q-1 -87 12 -78L20 -37Q3 -28 -23 -37Z" fill="#e5452e"/><path d="M-12 -75L-5 -80 1 -36H-17Z" fill="#ac2f24"/>
  <path d="M1 -83Q-6 -85 -9 -96Q-8 -112 8 -109Q17 -106 16 -98L20 -92H16V-85H8V-78H1Z" fill="#ffc990"/>
  <path d="M-13 -98Q-9 -116 10 -110L17 -99L5 -101L3 -90L-9 -85Z" fill="#161523"/>
  <path d="M-8 -103L23 -101M-11 -85L9 -81M-9 -83L-32 -77" fill="none" stroke="#ffd263" stroke-width="5" stroke-linecap="round"/>
  <circle cx="13" cy="-97" r="1.7" fill="#0e1e2e"/>
  <path d="M4 -71L13 -56 29 ${open?-71:-59}" stroke="#f6673e" stroke-linecap="round" fill="none" stroke-width="10"/>
  <circle cx="32" cy="${open?-72:-59}" r="5" fill="#ffd59c"/>
  <g transform="translate(39 ${open?-78:-63}) rotate(${open?-21:9}) scale(.7)">${envelope}</g>
  </g>`;
  const guard=`<path d="M211 155L210 57Q225 47 242 60L260 152Z" fill="#17324b"/><path d="M219 61L171 76" stroke="#163245" stroke-width="15" stroke-linecap="round"/><path d="M172 76L166 74 166 60" stroke="#f8c492" stroke-width="8" stroke-linecap="round"/><circle cx="225" cy="40" r="16" fill="#ecaf82"/><path d="M205 37Q216 10 240 31L238 52 225 43 222 37Z" fill="#102036"/>`;
  const contents=[
    street+door(182,.22)+walker(74,146,.59,.9),
    street+door(178,1)+walker(106,149,1.08,.12)+guard,
    `<rect width="300" height="175" fill="#1a3445"/><path d="M91 0L300 0V175H180Z" fill="#334f62"/><path d="M0 0H66L135 56 112 87 0 56Z" fill="#ee5837"/><g transform="translate(181 83) rotate(-11) scale(2.76)">${envelope}</g><path d="M102 27Q119 39 168 46L159 59 145 57 151 79 138 87 103 68Z" fill="#fbc994"/><path d="M112 107L245 78 263 175H126Z" fill="#213747" stroke="#ffcd89" stroke-dasharray="4 4"/>`,
    street+door(162,1)+walker(127,149,.91,.65),
    room+door(60,1.5)+walker([78,139,210][frame],149,.91,[.02,.75,-.95][frame]),
    room+door(138,.5)+walker(113,150,1.08,.45),
    room+door(138,[0,1.35,2][frame])+walker([75,121,180][frame],150,1.08,[-.92,.63,-.66][frame]),
    room+walker(99,248,1.97,0,true),
    room+walker(96,[260,254,241][frame],2.13,0,frame!==2)
  ];
  return `<svg class="sb-cine" viewBox="0 0 300 175" fill="none" aria-hidden="true"><g>${contents[which]}</g></svg>`
 }
 function show(){
  let {i,j,k}=s;
  const pane=(hd,t,desc,more='')=>leaf(tag(hd)+title(t)+text(desc)+more);
  const film=(body)=>elm('film',body);
  const strips=(names,extra='',key='i')=>elm('strips '+extra,names.map((label,n)=>btn(label,{[key]:n},'sb-strip',s[key]===n)).join(''));
  const board=(heading,scene,labels,hints,footer='',theme='')=>paired(ink(scene+options(labels)),pane(heading,labels[i],hints[i],footer),theme);
  const dial=(labels,caption,key='i')=>elm('dial',join(labels.length,n=>`<span style="--t:${n*360/labels.length}deg">${btn(labels[n],{[key]:n},'',s[key]===n)}</span>`)+elm('dialcore',caption));
  const pin=(names,extra='')=>elm('pins '+extra,names.map((t,n)=>btn(tag(pad(n+1))+t,{i:n,j:i},'sb-pin',i===n)).join(''));
  const sliders=(n,txt='移至',key='i')=>row(btn('‹',{[key]:(s[key]+n-1)%n},'sb-nav',false,txt+'上一项')+tag(pad(s[key]+1)+' / '+pad(n))+btn('›',{[key]:(s[key]+1)%n},'sb-nav',false,txt+'下一项'));
  const reel=(labels,key='i',extra='')=>film(elm('reel '+extra,labels.map((t,n)=>btn(t,{[key]:n},'sb-frame',s[key]===n)).join('')));
  const docpage=(b,p=0)=>{let a=samples[b][p];return a.src?elm('proof',image(a.src,a.label))+tag(a.label):tag(a.label)+text(a.lines.map(safe).join('<br>'))};
  switch(id){

  case 'robin':{
   const mode=s.movie||0;
   const dunes=`<div class="sb-horizon" aria-hidden="true"><div class="sb-luna"></div><div class="sb-luna"></div>
   <svg viewBox="0 0 880 330" preserveAspectRatio="none"><g class="sb-away" fill="#643748"><path d="M0 170L90 143 224 177 322 154 430 176 515 157 594 173 685 166 745 131 853 161 880 154V330H0Z"/></g><g class="sb-close" fill="#170f22"><path d="M0 203Q190 179 358 210T880 197V330H0Z"/><g transform="translate(570 135) rotate(-8)"><path d="M0 92L50 14 64 16 47 79 134 60 151 35 184 36 167 72 238 69 271 86 266 119H0Z"/><path d="M80 100L114 2 135 0 109 98Z"/><path stroke="#170f22" stroke-width="2" fill="none" d="M51 20Q85 75 120 10Q121 50 160 46"/></g></g></svg></div>`;
   return elm('island',dunes+elm('opening',tag('长篇改写稿　/　20 章')+hero('第二个月亮正在升起')+text('167,765 个正文汉字。完整改写稿待审读。'))+
    elm('negative',row(cycle(i?'收起试拍对照，回到改写稿':'对照《走出残骸》两版试拍'))+
      (i?film(elm('compare',options(['二维试拍','真人电影风格'],n=>({movie:n}),mode)+title((mode?'16∶9　真人电影风格':'2D　二维试拍')+'　·　15.07 秒')+text('同一场景，两个试拍版本。这里只列记录，原片未公开。'))):
      elm('chapters',join(20,n=>btn(pad(n+1),{j:n},'',n===j)))+tag('改写稿目录定位　/　第 '+(j+1)+' 章　·　试拍不计入正文进度。'))),'--h:'+mode)}

  case 'machine':{
   const spans=[0,70,146,222,298,365],limit=spans[i+1]-spans[i],num=spans[i]+1+Math.min(k,limit-1);
   const parts=spans.slice(0,-1).map((v,n)=>[v+1,spans[n+1]].join(' — '));
   const nav=row(btn('‹',{k:(num-spans[i]+limit-2)%limit},'sb-nav',false,'上一章')+tag('第 '+num+' 章')+btn('›',{k:(num-spans[i])%limit},'sb-nav',false,'下一章'));
   return paired(ink(tag('五部 · 四十八卷 · 三百六十五章')+elm('strips',['第一部','第二部','第三部','第四部','第五部'].map((t,n)=>btn(t,{i:n,j:0,k:0},'sb-strip',i===n)).join(''))),
    pane(j?'修订稿　/　800,646 字':'修订目录　/　第'+(i+1)+'部',parts[i]+' 章',j?'以上章次可以从修订本目录核对。初版改动细节尚未公开。':'五部按全书章号连续编排。分卷对应关系未开放。',elm('meter',tag('本部位置 '+(num-spans[i])+' / '+limit), '--here:'+(num-spans[i])/limit)+nav+cycle(j?'返回各部目录':'查看修订本字数与章次',2,'j')))}


  case 'wind':{
   const inds=[j,k],u=inds[i],limit=i?136:42;
   return sketch('白风历险记　/　两种独立的编排',elm('editions',['候选稿','另一编排'].map((name,n)=>btn(tag(name)+hero(n?'136':'42')+text((n?'输出单元':'章')+'　·　书签 '+(1+inds[n])),{i:n},'sb-tome',i===n)).join(''))+
    elm('indexcard',title(i?u===0?'序章':u<7?'前篇 '+u:'正文 第 '+(u-6)+' 章':'第 '+(u+1)+' 章')+
      dots(limit,n=>n===u,i?17:14)+sliders(limit,'定位到',i?'k':'j')+
      (i?row(btn('序章',{k:0})+btn('前篇 6 篇',{k:1})+btn('正文 129 章',{k:7})):tag('42 章候选稿'))+text('两份目录分别记住位置。两稿待审改，章数不合计。')))}

  case 'fiction':
   return paired(ink(tag('科幻故事　/　写作档案')+pin(['人类曾拥有夜晚','AI时代的鲁滨逊漂流记','灾难维修局'],'sb-filing')),pane('题签　'+pad(i+1),['早期设想','长篇待审','已停止'][i],['保留题名，尚未公开故事正文。','已有全本改写稿和一场试拍记录。','只回看首章研究，停稿决定仍有效。'][i],i?relate(i===1?'robin':'repair-story','查阅独立记录'):''));

  case 'police':{
   const steps=['寄出','失踪','抵达'];
   return sketch('未来东京　/　线索推演 · 非章节复述',elm('skyway',sv(`<g class="sb-away">${join(35,n=>`<rect x="${n*20}" y="${68+35*Math.sin(n*3.72)}" width="19" height="110" fill="#467fa3" stroke="none"/>`)}</g><path d="M0 153H700" stroke="#9ce0ff" stroke-width="3"/>${join(3,n=>`<circle cx="${90+n*260}" cy="153" r="8" fill="${i>=n?'#ffd785':'#25344c'}"/>`)}<g class="sb-signal" style="--shift:${i*260}px"><path d="M65 117V72H115V117Z M65 72L90 97L115 72M90 117V143" fill="#0a1d35" stroke-width="3"/></g>`,700,180)+options(steps)),paired(ink(tag('事件发生的时间')+title(['寄往未来','收件人失踪','包裹抵达'][i])),pane('人物所知　/　有第 21 章连载记录',['寄出 ≠ 收到','人在何时离开？','抵达能证明什么？'][i],['先确认装置的时间规则。','此刻包裹仍在途中，尚无签收记录。','要分清货物的抵达和人物的行踪。'][i])))}

  case 'alch':
   return board('八卷 568 章细纲　/　首章修订中',sv(`<path d="M141 20h38m-29 0v52l-46 86q-8 20 15 20h82q20 0 14-20l-46-86V20"/><path class="sb-fluid" d="M133 113q20 -11 56 0l26 45q6 20-14 20h-82q-23 0-15-20Z" fill="currentColor" fill-opacity=".${3+i*2}"/><circle cx="160" cy="120" r="${15+i*13}"/><circle cx="160" cy="120" stroke-dasharray="3 6" r="${50+i*12}"/>`),['炼制配方','王朝召回','利益冲突'],['神明可以照方炼制。谁掌握配方？','一纸召回令改变了神明的归属。','谁最不愿意交还神明？这里保留故事提出的问题。']);

  case 'tarot':{
   const signs=['预示','选择'],x=s.faces??(i===1?1:i===2?2:0);
   return sketch('断开的连线　/　场景与大纲',paired(...signs.map((l,n)=>{
    const open=Boolean(x&(1<<n));
    return btn(open?tag(l)+title(n?'如果已知结果，还会这样做吗？':'预言出现在解释之前。'):hero(n?'☾':'✧')+title('翻开'+l),{i:n+1,faces:x^(1<<n)},'sb-card',open)
    })),text(['翻开两张牌，看看预言与选择有什么不同。','从连接中断开始，机器给出的是怎样的预示？','结局尚未确定。人物的选择仍是问题。','预示在前，决定仍由人作出。大纲尚未确定结局。'][x]))}

  case 'magic':
   return paired(leaf(tag('中式魔法学校　/　筹备草图')+sv('<path d="M20 72L160 15l140 57q-140 -17 -280 0ZM58 74v98m200 0V74M95 66v105m124 0V66M33 172h254M18 184h284M137 171V91h48v80M50 110h220M160 92v79"/>')+options(['山门','课堂','试炼'])),ink(tag('开篇设问　/　正文未写')+title(['凭什么进入学校？','用什么道具上课？','规则怎样变成阻力？'][i])+text('文化线索先成为一个可以看见的动作，再考虑它会怎样限制学生。')));
  case 'detect':
   return paired(ink(elm('phone',tag('序列之主')+hero(['？','◎','✉'][i])+text(['手机占卜','世界规则','材料整理'][i])+cycle(['展开预言','检查准备','收回设定'][i],3))),pane('早期题名　/　从手机占卜开始',['一次手机里的占卜','影响选择的预言','投稿准备文档'][i],['事情从一块小屏幕开始。','如果知道预言，人物会如何选？','留存过投稿准备材料。投稿结果未在此披露。'][i]));
  case 'fantasy':{
   let q=['天道破产以后','这片大陆是一艘船','皇帝死后，圣旨还在杀人','被删掉的历史开始复活','所有被治好的病都回来了','天下统一后，太阳不再升起','每次意见不合，世界就会分裂','天下神通，皆为双生','神明是炼出来的','所有新生儿都记得同一个前世','所有飞升者都在替它开门','召唤物不想再当召唤物'];
   return paired(ink(dial(q.map((_,n)=>pad(n+1)),'？')+elm('questions',q.map((v,n)=>btn(pad(n+1)+'　'+v,{i:n},'',i===n)).join(''))),pane('世界设问　/　'+pad(i+1),q[i],i===8?'这一题已经有细纲与首章试稿。':['谁来清算天道的欠账？','谁控制这艘船的方向？','谁还相信印章的效力？','活人的记忆会怎样改变？','谁最早发现病又回来了？','失去昼夜的人如何计时？','两个世界还能交流吗？','能力的另一半归谁？','','父母听到的第一句话是什么？','谁发现了那扇门？','召唤者还可以要求它做什么？'][i]+'　依题名追问，仅为构想。',i===8?relate('alch','看衍生作品'):btn('找到已延伸的设问',{i:8},'sb-go')))}
  case 'rain':case 'lastdoor':{
   let rain=id==='rain',b=rain?'stories':'borrow',n=samples[b].length;
   const flat=stage.closest('.still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
   if(flat&&!rain)return paired(ink(tag('静态阅读　/　公开选段')+title(rain?'修表铺内':'半张五块钱')+tag('书签 · 第 '+(i%n+1)+' 页')+sliders(n,'移至')+see(b,'放大原页',i%n)),leaf(join(n,t=>elm('excerpt',docpage(b,t),'opacity:'+(i%n===t?'1':'.83')))+tag('公开选段止于此页'),'sb-print'));
   const door=elm('threshold',(rain?elm('face','<i></i><b></b>'):'')+elm('post',rain?'四点前取件':'12')+elm('under',rain?'未领':'伍 圆'),'--z:'+(i/n));
   return paired(ink(door+cycle(!i?rain?'走进修表铺':'推开十二号门':i===n?'合起书页':'翻到下一页',n+1)+(i>0?btn('上一页',{i:i-1}):'')),leaf((i?docpage(b,i-1):tag('短篇试读')+title(rain?'玻璃外的天，在一点一点暗下来。':'从十二号门底下，出来了半张纸币。'))+(i===n?tag('公开选段止于此页'):'')+see(b,'在书架放大阅读',Math.max(i-1,0)),'sb-print'))}
  case 'flash':{
   const a=['已领','影子辞职','投过一次了','抖三下','掌声先欠着','最后一件','留半张','门口签收'];
   return sketch('八份试稿　/　挑两张便笺对读',pin(a),paired(...[j,i].map((n,w)=>pane(w?'所选题签':'上次钉选',a[n],w?'可见线索 · '+['领取','工作','次数','动作','掌声','数量','纸张','签收'][n]:'时间压力 · 只凭题名无法确定。'))))}
  case 'port':
   return paired(ink(elm('beacon',sv(`<path d="M143 167l9-95h16l9 95M146 72h28v-27h-28zM140 45l20-15 20 15Z M0 166H320M0 182q80 -10 160 0t160 0"/><path class="sb-beam" d="M160 60L${i?320:0} 12V105Z" fill="#fff0b7" fill-opacity=".45"/>`))+cycle(i?'回到开篇':'揭开设定层')),pane('试写稿　/　停在开篇',i?'世界如何运行':'读者看到的第一幕',i?'同一份文档保存了世界观底稿，具体规则未公开。':'背景资料和读者在第一幕知道的事情，需要分开标记。'));
  case 'stories':
   return sketch('三个开场　/　选择观察角度',options(['动作','物件','小钱']),elm('sheets',['大雨前收摊','已领','最后一扇借门'].map((x,n)=>leaf(tag(x)+title([[ '试着拖动小车','蓝铁壳大钟','六百八' ],['题名可查','场景待核','未公开'],['笔尖移向表格','带针脚的纸币','半张五块钱']][n][i])+(n===1?text('试稿'):see(n?'borrow':'stories','选读')))).join('')));

  case 'repair-story':
   return sketch('灾难维修局　/　停稿夹 · 只读',elm('files',elm('sheet',tag('首章研究')+title('人物知道了什么？')+btn('看人物信息',{i:0},'',i===0))+elm('thread','')+elm('sheet',tag('关系记录')+title('场景如何牵动人物？')+btn('看场景关系',{i:1},'',i===1)),'--flip:'+i),text(i?'检查留档里的场景顺序，不展开未公开情节。':'回看人物所知的范围。研究已停止。'));
  case 'myth-story':
   return paired(ink(tag('停稿夹　/　只读')+sv(`<path d="M60 159L160 27 260 159Z M85 146L160 49 235 146Z" stroke-dasharray="4 5"/><circle cx="160" cy="93" r="58"/><circle cx="${i?230:90}" cy="109" r="50" fill="#bbbbcc" fill-opacity=".15"/>`)+options(['调查线','神话设定'])),pane('已停止　/　原选题留档',i?'哪些属于世界设定？':'哪些细节可以查证？','虚线表示待核对的交点。仅保留选题问题，不补写情节。'));

  case 'shelf':{
   const keys=['yuanyuan','oracle','daughter','aiessay'],b=keys[i],n=samples[b].length;
   return paired(ink(tag('四册书稿　/　十二页选读')+elm('strips',['渊源','甲骨文词典','女儿，我想对你说','AI 与未来社会'].map((l,n)=>btn(l,{i:n,j:0},'sb-strip',i===n)).join(''))+see(b,'在书桌翻阅',j)),leaf(docpage(b,j)+(n>1?sliders(n,'翻到','j'):tag('开放一页'))))}
  case 'yuanyuan':{
   const p=i*2, figs=samples.yuanyuan;
   return sketch('十四卷 · 172 字　/　点校样看细节',options(['人','采'])+paired(...[p,p+1].map((n,t)=>btn(docpage('yuanyuan',n),{j:j===t+1?0:t+1},'sb-mat',j===t+1,'放大'+figs[n].label)),'sb-prints'),
   leaf((j?elm('blowup',image(figs[p+j-1].src,figs[p+j-1].label)):'')+text(i?'把「采」的字形与摘取的动作并读。':'并读人的侧影与动作场景。')+see('yuanyuan','查阅相邻页',p+(j?j-1:0))))}
  case 'oracle':{
   const a=['人生','山川','光明'],c=a[i][k],letters=[['人','生'],['山','川'],['光','明']];
   return paired(ink(tag('词典在编　/　计划 3,000 词')+options(a,n=>({i:n,j:0,k:0}))+options(letters[i],n=>({k:n}),k,'sb-char')+cycle(['展开词义','展开个人解读','核对出处'][j],3,'j')),
    leaf(tag(['词条样章　/　字形出处','词义层 · '+c,'个人解读　/　阅读提问'][j])+(j?title(j===1?[['人的侧影','幼芽破土'],['山峰','水流'],['光线','明亮']][i][k]:['怎样的环境有助于成长？','山与水的相遇，让人想起什么？','什么时候觉得眼前亮了？'][i])+text('个人联想与词条依据分开读。'):docpage('oracle',i))+see('oracle','打开词条原页',i)))}
  case 'daughter':
   return paired(ink(tag('主编 · 大海火焰　/　556 组问答 · 17 章')+elm('strips sb-fan',['生活册','公共上册','公共下册'].map((l,n)=>btn(l,{i:n,j:0},'sb-strip',i===n)).join(''))),i?pane('第 '+(i+1)+' 册','公共'+(i===1?'上':'下')+'册','公共议题分两册编排。开放的章末编辑文章在生活册。',btn('读生活册',{i:0},'sb-go')):leaf(docpage('daughter',j)+sliders(4,'翻到','j')+see('daughter','读章末文章',j)));
  case 'ways':return paired(ink(tag('三篇样稿　/　目录节选')+strips(['第一章　感受','第五章　动机','第十七章　行动'],'sb-rulers')+text('抽动纸签，换一个阅读切口。')),leaf(docpage('ways',i)+see('ways','在书架继续读',i),'sb-print'));
  case 'aiessay':
   return paired(leaf(tag('访谈索引　/　28 场')+dots(28,()=>true,7)+title('AI 改变了谁的判断？')+options(['个人生活','社会协作'])),ink(hero('？')+title(i?'每个人都把问题交给助手，谁来判断分歧？':'当助手替我筛选，我还能看到多少选择？')+tag('延伸提问　/　非受访者原话')+see('aiessay','打开作者札记')));
  case 'bio':
   return sketch('五部非虚构作品筹备　/　虚构访谈示例',elm('sheets',['回忆','追问','待核事实'].map((l,n)=>btn(tag(l)+title(n<=i?['我记得那年搬了家。','那天你先搬走了什么？','日期　＿＿　地点　＿＿'][n]:'＋'),{i:n},'sb-bound',i===n)).join('')),text(['回忆先保留原来的说法。','让追问落到一个可以想起的动作上。','时间和地点另找材料核对。'][i]));
  case 'reflections':
   return paired(leaf(tag('手稿题签　/　分层读法')+title('一个人开口求助时')+options(['情境','慈悲','布施'])),ink(title(['此刻发生了什么？','从对方的处境看呢？','我真正可以给出什么？'][i])+elm('blank',j?'写作线索 · 从同一件事改变观察位置。':'仅作提问示例，未公开的正文留白。')+cycle(j?'回到题签':'看对照办法',2,'j')));
  case 'notes8':{
   const a=['日语五十音的汉字联想记忆','这将是一封漫长的情书','写书参考作者','未来生活模拟与世界共建','思维稳态','你的生存','秩序与混乱、我们生长的时代','人生活中的假设'];
   return sketch('八则手写札记　/　仅开放题名与主题',pin(a),leaf(tag('依题名延伸的提问')+title(['怎样从汉字想到读音？','这封信为什么会很长？','哪种写法值得借鉴？','谁会参与建造这个世界？','什么条件使思考保持稳定？','这里的「生存」指什么？','变化发生时，哪些秩序还在？','什么结论依赖未察觉的假设？'][i])+(!i?relate('assoc','试用假名联想'):' ')))}

  case 'food':
   return sketch('非虚构选题　/　拖动取景线或点按按钮',elm('framing',elm('crop',tag('保留')+title(i?'食品安全':'多种生存风险'))+
     elm('aperture','<input type="range" min="0" max="100" value="'+(s.zoom??(i?87:15))+'" aria-label="缩小取景范围" data-zoom>')+
     cycle(i?'拉远取景':'聚焦单一议题'), '--zoom:'+(s.zoom??(i?87:15)))+
     title(i?'一份食物的来路':'不同风险之间的联系')+text(i?'追问来源和证据，暂时放下其他风险。':'保留跨领域的比较，每个案例能写到多深？')+tag('两种写法均为选题构想。'));

  case 'onehundred':
   return paired(ink(tag('题名一百　/　早期索引 16 条')+elm('matrix',join(16,n=>btn(pad(n+1),{i:n,j:0},'',i===n)))),pane('核查签　/　'+pad(i+1),['事实背景','出处','感受'][j],['先写可核查的动作。','有可回查的原始出处吗？','哪些是当事人的原话？哪些是作者的感想？'][j],elm('blank','示意空表 · 未展示个案')+cycle('切换核查栏',3,'j')));
  case 'ice':case 'tree':{
   let tree=id==='tree';
   return paired(ink(sv((tree?'<path d="M70 150V50m0 43L28 69m42 49 34-50m-34 82-28 28m28-28 42 30M12 48Q18 7 70 24q81 -11 58 56q-66 31-116-32Z"/>':'')+`<g transform="translate(${tree?48:0} 0)"><path d="M42 80L142 12l27 39 22-22 83 51-60 99-24-22-21 31-70-48Z" fill="#9ee0e8" fill-opacity=".25"/><path d="M142 12l-16 85 88 82m-23-150-16 44 99 7M42 80l84 17 48-24 40 106"/></g><path d="M0 80H320"/><path d="M0 ${[38,107,160][i]}H320" stroke-dasharray="6 5" stroke="#ffda86" stroke-width="4"/>`)+options(tree?['叶 · 感受','枝 · 期待','根 · 渴望']:['行为','感受','期待'])),pane(tree?'观察草稿　/　树与冰山':'写作提案　/　'+(j?'自我欣赏':'冰山心得'),(tree?['我感到失落','我期待说完这句话','我希望被听见']:j?['我做完了一件小事','我感到欣慰','我期待自己留意努力']:['我不再开口','我感到失落','我想把这句话说完'])[i],'自拟的观察例子。每一层都需要当事人自己核对。',!tree?cycle('换个选题',2,'j'):''))}

  case 'holmes':{
   const cols=['原著','扫描资料','AI 辅助译稿'], mask=i?[1,0,1]:[1,1,0],z=[j,k][i],size=i?16:44;
   return sketch('案件索引　/　仅按来源范围展示',options(['前 44 案','另 16 篇'],m=>({i:m}))+dots(size,n=>n===z,i?8:11)+sliders(size,'移至',i?'k':'j'),
    elm('sheets',cols.map((l,n)=>btn(tag(l)+title(mask[n]?'✓　'+pad(z+1):'—')+text('组内索引'),{column:n},'sb-bound',n===(s.column||0))).join(''))+text(cols[s.column||0]+'　·　'+(mask[s.column||0]?'该组有对应来源记录，逐案原件未公开。':'此处未列该类来源，不补写内容。')))}

  case 'kana':case 'paper':case 'assoc':case 'deck':{
   const store={kana:[['あ','ア','a'],['い','イ','i'],['う','ウ','u'],['え','エ','e'],['お','オ','o'],['か','カ','ka']],paper:[['駅','えき','车站'],['窓','まど','窗户'],['花','はな','花'],['雲','くも','云'],['川','かわ','河'],['森','もり','森林']],assoc:[['あ','安','a'],['い','以','i'],['う','宇','u']],deck:[['曖昧','あいまい','含糊'],['補う','おぎなう','补足'],['見通し','みとおし','展望']]};
   const a=store[id],r=a[i];
   if(id==='assoc')return paired(ink(elm('gridchar',hero(r[0])+(j?elm('hint',r[1]):''))+options(a.map(v=>v[0]))),pane('字形联想 · 记忆提示',j?r[1]+'　→　'+r[0]:'先自己读一遍',j?['下方绕一道弯。','看两边的提笔。','留意顶上的一点。'][i]+'　读作 '+r[2]:'先看假名，再找相似的笔画。',cycle(j?'遮住提示重读':'揭开汉字',2,'j')));
   if(id==='deck')return paired(ink(tag('10,641 词 · 学习包容量')+elm('stack',hero(r[0]))+sliders(3,'移至')),elm('fields',tag('字段配对示意　/　音频仅自用')+['词形','读音','中文','中文音频'].map((x,n)=>elm('cell',tag(x)+title(n===3?'仅本地':n&&!j?'·····':r[n]))).join('')+cycle(j?'折起字段':'显示读音和中文',2,'j')));
   const ka=id==='kana',ls=ka&&k?[2,1,0,5,4,3]:[0,1,2,3,4,5];
   return paired(ink(tag(ka?'双面反排　/　六格示意':'2,121 词裁切稿　/　自编六格')+elm('cut '+(k?'sb-flipped':''),ls.map(n=>btn(a[n][ka&&k?2:0],{i:n,j:i===n?1-j:0},'',i===n)).join(''))+(ka?cycle(k?'翻回整版正面':'沿长边翻转印版',2,'k'):text('抽出任意一张，再点同一格翻面。'))),
    leaf(tag((ka?'原格号 ':'抽卡 ')+pad(i+1))+hero(j?r[1]:r[0])+title(j?r[2]:ka?'先读假名':'请读出这个词')+cycle(j?'翻回正面':'单卡翻面',2,'j')+text(ka?'实物仍需按打印机进纸方向打样。':'纸卡离线抽练，屏幕即时对读。'),'sb-flip'))}
  case 'jl':{
   const rows=[
     ['今日は','いい天気','ですね。','きょうは','いいてんき','ですね。','今天天气真好呀。'],
     ['わたしは','学生','です。','わたしは','がくせい','です。','我是学生。'],
     ['川のそばに','木が','あります。','かわのそばに','きが','あります。','河边有树。'],
     ['あした','学校へ','行きます。','あした','がっこうへ','いきます。','明天去学校。'],
     ['ここで','少し','休みましょう。','ここで','すこし','やすみましょう。','在这里休息一下吧。'],
     ['窓を','開けて','ください。','まどを','あけて','ください。','请把窗户打开。'],
     ['これは','何','ですか。','これは','なん','ですか。','这是什么？'],
     ['いつか','海を','見たいです。','いつか','うみを','みたいです。','我想有一天去看海。']
   ],a=rows[k],b=a.slice(3,6);
   return paired(ink(tag('40 句慢读　/　以下为自拟八句练习')+dial(rows.map((_,n)=>pad(n+1)),'句 '+(k+1),'k')+options(a.slice(0,3))),pane('分段听写 · 文字练习',j?b[i]:a[i],j?a[6]+'　／　'+b.join(''):'先在心中读一遍，和相邻的词连起来。',cycle(j?'盖住读音':'核对整句',2,'j')+text('对照后自评哪里听不清，原音频未开放。')))}
  case 'language':
   return paired(ink(tag('练习安排　/　阻力与工具')+elm('tracks',['听写','识字','变形','模拟'].map((l,n)=>btn(l+dots(10,t=>t===2*n+1),{i:n},'',n===i)).join(''))),
   pane('从练习里长出来的工具',['反复拿起手机','同一个字有不同读法','知道规则却说不出词形','做过的错题找不到了'][i],['固定一组词，反复播放时可以腾出手来写。','把读音放回例词，比较读法。','换一个问法，立刻核对词形。','把模拟练习和错题回看分开。'][i],relate(['listen','kanji','train','n5'][i],['随身听','汉字词卡','变形训练','N5 模拟'][i])));

  case 'eq':{
   const answers=['那就算了。','你最想再看哪一段？','我来说明理由。'],notes=['暂时结束了交流。你希望谈话就此停下吗？','对方有机会说出疑虑。接下来先听哪部分？','可以补充理由。对方想听更多解释吗？'];
   const reply=(v,l)=>elm('reply',tag(l)+title(answers[v-1])+text(notes[v-1]));
   return sketch('听完提案后　/　自编对话',elm('talk','“这个方案，我们再看看。”')+options(answers,n=>({i:n+1,j:j||n+1}),i-1)+
    (i?elm('replies',reply(j||i,'第一次选择')+(j&&j!==i?reply(i,'第二种回应'):text('再选一句，比较两种回应带来的变化。'))):title('轮到你回应了。')),
     (i?tag('自我意识 · 自我激励 · 控制情绪 · 了解他人情绪 · 沟通和谐关系')+btn('从头试一次',{i:0,j:0}):'')+
     text('155 份分课题库，3,875 个题号。一次选择不能推断现实沟通水平。'))}
  case 'feel':{
   let words=['委屈','失落','不安'],captions=['我付出的部分有人看到吗？','原本希望发生的事落空了吗？','我还不能确定下一步会怎样吗？'];
   return sketch('情绪词卡构想　/　自编情境',elm('aura',hero('不舒服')+options(words,n=>({i:n,j:n===i?j:i})))+elm('comparewords',[i,j].map((v,n)=>n&&i===j?text('再选一个词，对照隐含的期待。'):elm('wish',title(words[v])+text(captions[v]))).join('')))}

  case 'ddc':
   return paired(leaf(tag('学习圈笔记 · 原课程归原作者')+title('读书笔记怎样落到行动上？')+text('暂停记录　/　整理方法示例')),ink(tag('我的操作页')+elm('tracks',['找回原始页码','用一句话写要点','挑一个能自己试的动作','重做并查漏'].map((t,n)=>btn((n===i-1?'▶　':pad(n+1)+'　')+t,{i:n===i-1?n:n+1},'',n===i-1)).join(''))+text(i?'方法回看　'+i+' / 4　·　只记录阅读位置':'点一步查看复习顺序。')));
  case 'zero':
   return paired(ink(tag('1,141 条索引　/　方法示例')+dots(60,n=>n%(i+2)===0,12)+options(['模型线索','安装线索','硬件线索'])),pane('零度解说　/　频道归原作者',['核对模型全名','查明版本','检查运行条件'][i],['从标题找回原视频，再对照官方发布页。','视频中的工具是哪个版本？文档有没有变化？','内存、系统和依赖符合要求吗？'][i],text('亮点只演示检索，实际部署需要另验。')));
  case 'sop':
   return paired(ink(tag('暂停　/　案例审阅记录')+hero('47 / 255')+dots(255,n=>n<47,17)+text('亮格为已接收数量，全部格子为候选数量。')),pane('手册方法示意',['输入','工具','动作','输出','核验'][i],['说明复做需要哪份材料。','标注工具条件和适用版本。','用具体动作替换模糊指令。','让人能认出做完留下的东西。','交给另一个人独立试跑。'][i],sliders(5,'切换至')));
  case 'drive':
   return paired(ink(tag('个人记忆复习　/　顺序示例')+sv(i?'<path d="M0 125h77V43h108v110h135" stroke-dasharray="8 6"/><circle cx="77" cy="43" r="12"/><circle cx="185" cy="153" r="12"/>':'<path d="M142 52H211A49 49 0 0 1 211 150H142Z M124 62H28M124 90H28M124 118H28M124 146H28"/><circle cx="215" cy="101" r="32" fill="#eac475" fill-opacity=".3"/>')+options(['灯光提示','路线记忆'])),pane('提示与先后顺序',j?'对照笔记的办法':'先试着回忆',j?(i?'把相似的地标分别放回路线图。':'把提示语和记忆中的第一步分栏比较。'):(i?'哪里最容易把前后两个位置记反？':'两句提示中，哪一个词容易听错？'),cycle(j?'盖住提示':'揭开记忆线索',2,'j')));

  case 'learning':{
   const labels=['层级认知','结构','目标','方式方法手段','应用','趣味性'];
   const history=Array.isArray(s.path)?s.path.filter(n=>Number.isInteger(n)&&n>=0&&n<6).slice(-8):[i], route=n=>({i:n,path:[...history,n].slice(-8)});
   const points=labels.map((_,n)=>[183+130*Math.sin(n*Math.PI/3),162-130*Math.cos(n*Math.PI/3)]);
   const diagram=`<div class="sb-compass">${sv(`<circle cx="183" cy="162" r="130"/><circle cx="183" cy="162" r="95" stroke-dasharray="2 6"/><circle cx="183" cy="162" r="80" stroke-opacity=".5"/>${history.slice(1).map((n,r)=>`<path class="sb-route" d="M${points[history[r]]}L${points[n]}" stroke-width="3" stroke="#efca84"/>`).join('')}`,366,324)}${join(6,n=>`<div style="top:${points[n][1]/3.24}%;left:${points[n][0]/3.66}%">${btn(labels[n],route(n),'',i===n)}</div>`)}<strong>${pad(i+1)}</strong></div>`;
   const next=[1,3,1,4,2,0][i];
   return paired(ink(diagram),elm('chart',tag('学习体系 · 研究暂停　/　日语情境演示')+title(labels[i])+text(['对照不同学习者怎样连句，比较断在词汇、连接方式还是练习情境。','从会话倒推，先把常用连接方式放到练习里，准备两种不同话题。','独立把两个意思连成一句，让对方听懂。换话题再试。','先跟读一句，再换掉里面的名词。把换话题的练习排进下一次会话。','练过的句子能说，换了话题却接不上。回查原目标，再查训练安排。','保留能迁移的练法，记录意外想到的题目。下轮从已有经验出发。'][i])+
     row(btn('回查'+labels[next],route(next),'sb-go')+(i!==4?btn('回到实际反馈',route(4)):btn('复盘新发现',route(5))))+
     tag('刚才查看的路径　/　不代表能力晋级')+elm('tracklog',history.filter(n=>Number.isInteger(n)&&n>=0&&n<labels.length).map(n=>labels[n]).join('　→　'))))}

  case 'mind':
   return paired(ink(tag('同一件事　/　复习总被打断')+elm('lenses',btn('记忆',{i:i^1},'',i&1)+btn('环境',{i:i^2},'',i&2))),pane('观察镜　/　可叠放',['选一枚镜片','可能忘了提示','可能被打扰','把解释放在一起'][i],['换一个角度，看假设会怎样改变。','安静的时候也会忘记吗？','拿走手机之后还会分心吗？','固定学习材料，只换环境。如果仍会中断，再查提醒方式。'][i],tag('示例推断 · 需要实测')));

  case 'study-create':
   return sketch('把一段话改成场景　/　方法演示',elm('chain', ['课程','实践任务','作品审阅'].map((v,n)=>btn(tag(pad(n+1))+title(v)+text((n<=i?['动作怎样承载意图？','试写一段不带解释的对话。','读者能认出谁想要什么吗？'][n]:'选择这个环节')),{i:n},'sb-step '+(n<i?'sb-past':''),i===n)).join('')),title(['先看已有的教学内容','练习用上一步的观察','从作品回查前面的动作'][i])+text('每一步都能往回查。这里只展示串联方式，配套教材的完整度待核。'));
  case 'decision-aid':
   return sketch('方法示例　/　空白决策纸',elm('crease',['初步判断','待查事实','追问条件'].map((v,n)=>btn(tag('第 '+(n+1)+' 栏')+title(v)+text(n<=i?['判断依赖什么？','每份依据的出处与日期','如果事实相反，判断会改变吗？'][n]:'沿折痕展开')+tag(n<=i?'＿＿＿＿＿＿':'＋'),{i:n},'sb-paperfold',n===i)).join('')),text('不展示个人投资资料。证据未填入前，保留未知。'));
  case 'novel-review':
   return paired(leaf(tag('自编片段　/　从'+['计划','正文','审稿'][i]+'观察')+title('一封信能否送到')+elm('marked',['被退回的信','在门口停了很久。','他抬手，把地址划掉了。'].map((t,n)=>`<span class="${i===n?'sb-mark':''}">${t}</span>`).join('')),'sb-print'),ink(tag('问题签　/　同一段落')+options(['写作计划','正文','审稿'])+title(['为什么一定要送到？','读者在哪里看见了犹豫？','哪个动作改变了原来的计划？'][i])+text('选取一个问题，回到标注的那句话。不展示第三方教材。')));

  case 'talent':
   return paired(leaf(tag('「生」　/　从字形开始提问')+sv(`<path d="M40 166H280M160 166V60Q160 18 102 32Q108 72 160 60M160 110Q158 54 226 71Q211 129 160 110" stroke-width="5"/><path d="M160 166l-30 20m30-20v30m0-30 40 19" stroke-dasharray="3 3"/>`)+options(['环境','行动','检验'])),ink(title(['怎样的环境让你更舒展？','回想一件忘记时间的事。','换一个地方再试一次。'][i])+text(['从幼芽破土的意象出发，先听对方自己的理解。','你当时做了什么？结果如何？周围的人怎么说？','哪些条件改变后，仍然能做得顺手？'][i])+tag('成长访谈示例 · 不作心理诊断')));
  case 'behavior-lexicon':
    return paired(ink(tag('候选与收录分开　/　示例词')+pin(['等待','打断','复述'])+cycle(j?'恢复情境':'撤去情境',2,'j')),pane(j?'缺少情境':'观察窗',['等待','打断','复述'][i],j?'没有具体行动和前后文，不能据此推断意图。':['对方停了两秒，他才开口。','在对方说完前，他接过了话。','他重复了对方最后一个问题。'][i],'浏览不会改变词条收录状态。'));



  case 'mckee':{
   const sections=['寄信','受阻','转折'];
   return sketch('冲突与镜头　/　自编试改',elm('conflict',tag('↑ 冲突强度（示意）　·　越高，送信受到的阻力越大　　→ 场景推进')+sv(`<g stroke="#98aeba" opacity=".4">${join(5,n=>`<path d="M0 ${20+26*n}H600" stroke-dasharray="1 7"/>`)}</g><path fill="#f3ab6530" stroke="#f3ab65" stroke-width="2" d="M0 128L100 100 255 100 300 22 426 74 500 67 600 92V156H0Z"/><path class="sb-route" d="M${100+200*i} 0V160" stroke="#f3ab65" stroke-dasharray="2 3"/><circle cx="${100+200*i}" cy="${[100,22,67][i]}" r="7" fill="#fff5cd"/>`,600,160)+elm('reel',sections.map((t,n)=>btn(pad(n+1)+'　'+t,{i:n},'sb-frame',n===i)).join('')))+paired(elm('script',tag('动作与意图　/　段落 '+pad(i+1))+title(['把信送出去','门口被堵住','换一种交付方式'][i])+text(['人从街角走来，手里攥着一封信。','门前的人伸出手，拦住了去路。','信从手中滑进对方的口袋。'][i])),elm('lensnote',tag('镜头选择 · 自编分镜示意')+shotArt(i)+hero(['远景','中景','近景'][i])+text(['交代人与目的地。','看到挡住去路的手。','只留下改变结果的动作。'][i]))))}
  case 'film-language':{
   const names=['写信','投递','拆信'],order=[2,0,1],n=order[i];
   return sketch('事件与银幕　/　自编镜头 · 拖动下方胶片或点选镜头',
     elm('twin',tag('事件顺序')+film(elm('reel sb-real',names.map((t,m)=>btn(pad(m+1)+'　'+t,{i:order.indexOf(m)},'sb-frame',m===n)).join('')))+
     sv(`<path d="M${100+200*n} 0C${100+200*n} 41 ${100+200*i} 19 ${100+200*i} 60" class="sb-route" stroke-width="3" stroke="#ffcd77"/>`,600,60)+
     reel(order.map(m=>names[m]))+tag('银幕顺序'))+
     elm('soundline',elm('wave',join(45,m=>'<i style="--h:'+(16+76*(Math.sin((n+1)*(m+1)*.54)**2))+'%"></i>'))+elm('title',['笔尖划过纸面','邮筒合上','撕纸声先出现'][n]))+
     text(['这时才知道写信的人。','最后看到信如何被送出。','先看到结果。写信的人还没有出现。'][n]+'　声音提示示意，未使用原片。'))}
  case 'edit-lexicon':{
   const ab=[['街口','屋内'],['推开门','跨过门槛'],['开信','人脸']][i];
   return sketch('剪辑目的　/　自编示意 · 原片时间待核',options(['建立空间','衔接动作','交代反应'])+
     elm('cutting',join(2,n=>elm('stillbox',shotArt(3+i*2+n,j)+tag((n?'后镜　':'前镜　')+ab[n]))), '--at:'+j)+
     elm('cutrail','<input type="range" min="0" max="2" step="1" value="'+j+'" data-cut aria-label="拖动剪点，对齐画面">'+row(btn('剪点前',{j:0},'',j===0)+btn('对齐剪点',{j:1},'',j===1)+btn('剪点后',{j:2},'',j===2)))+
     title([['人物退回门内，位置跳变','跨过同一扇门，动作相接','人物已走远，省去了进门过程'],['开门动作重复了','用脚步接住开门的方向','步子跳过了门槛'],['视线还没落到信上','顺着读信的目光切到脸','信已经放下，反应来晚了']][i][j])+text('前镜固定。拖动下方剪点，比较后镜的动作时机。'))}

  case 'myth':
   return paired(ink(tag('题材与地域　/　检索示范')+sv(`<path d="M35 38l75-17 93 30 82-13v120l-81 24-96-25-73 19ZM110 21l-2 136M203 51l2 131"/><path d="M65 87L160 105 260 72" stroke-dasharray="4 5"/>${join(3,n=>`<circle cx="${[65,160,260][n]}" cy="${[87,105,72][n]}" r="${n===i?6:13}" fill="currentColor"/>`)}`)+options(['考验','禁令','归返'])),pane('参考故事　/　原创设定分存',['谁设置了考验？','谁不能做这件事？','回到的是同一个家吗？'][i],'按题材跨地区回查，再核对原目录、地区和讲述者。图中点位只示范跨地区检索。'));
  case 'method-lab':
   return paired(leaf(tag('改写试验　/　自编示例')+title('把一句话拆开')+text('“他本来想走，看到桌边的信，又坐下了。”')+options(['原句结构','问答结构','改变次序'])),ink(tag('折页　'+pad(i+1))+title(['打算离开 → 看见信 → 坐下','他为什么又坐下？','是什么拦住了他？'][i])+text(['顺着动作，看转折从哪里出现。','因为桌边有一封信。提问把注意力留在结果。','那封信。他本来已经打算走了。先给原因，随后交代动作。'][i])+text('两种改写都留待实际阅读反馈。')));
  case 'culturelab':
   return paired(ink(tag('虚构访谈　/　话题交点')+options(['来访者','主持人'],n=>({i:n}),i)+elm('matrix sb-grid2',join(4,n=>btn(['起因','在场者','变化','例外'][n],{j:n},'',j===n)))),pane('选题纸　/　待核',i?['从哪天开始？','谁还在场？','有哪一句话让你改了主意？','有没有相反的例子？'][j]:['最初只打算试一天。','当时我和同伴一起去。','那天之后，我换了做法。','另一次却没有奏效。'][j],'回到原话前后，核对人物与情境，再决定适不适合成文。'));
  case 'kong':
   return paired(ink(tag('孔老師AI研習社　/　60 条标题样本')+dots(60,n=>n%[1,3,5][i]===0)+options(['全看','每 3 条','每 5 条'])),pane('按位置抽样　/　观察方向', [60,20,12][i]+' 条可见',j?'哪些提问方式会让人想点开？':'题名把注意力放在工具，还是使用结果？',cycle(j?'换回选题角度':'切到标题表达',2,'j')+text('不凭标题判断视频质量。')));
  case 'source-check':
   return paired(ink(tag('示例判断 · 这个工具很快')+strips(['推断','转述','原始记录'],'sb-layers')),pane('追溯一条判断',['「人人都能节省时间」','「他说用起来快」','原始记录缺失'][i],['从一次观察能推到所有人吗？','找到说这句话的人，问清使用条件。','缺少任务、用时与对照。不作结论。'][i],cycle(i===2?'返回原判断':'向下追一层',3)));

  case 'transcript':{
   const points=['00′06″','00′19″','00′42″'],layers=['听写','清理稿','字幕','笔记'];
   return sketch('155 集索引　/　模拟时间戳 · 未使用原音轨',
     elm('timeline',elm('wave',join(46,n=>'<i style="--h:'+(24+Math.round(72*(Math.sin(n*1.77)**2)))+'%"></i>'))+options(points,n=>({i:n}))+join(4,n=>btn(tag(layers[n])+text([['开场','例子','提问'][i]+'　·　待复听',['发言','举例','提问'][i]+'　·　核对原意','同一处的时间码','回看所依据的原句'][n])+tag(points[i]),{j:n},'sb-stem',j===n)),'--pos:'+([13,41,91][i])+'%'),
     text('当前定位　'+points[i]+'　/　'+layers[j]+'。沿同一时间点回查，笔记里的判断仍需听写依据。'))}

  case 'world':{
   const a=['人口','教育','就业','出行','文化','产业','能源','环境','城市','科技','贸易','生活'];
   return paired(ink(dial(a,a[i])+elm('dimensions',options(a))),pane('12 维 · 149 项指标 · 180 家媒体',a[i]+'　/　检索示例',['年龄结构','入学人数','统计周期','单程耗时','场馆数量','产业占比','能源种类','观测地点','城市边界','研究投入','计价单位','家庭支出'][i]+'。'+(j?'资料来源先按国家、领域筛选，再回查指标口径。':'先确认数据的范围、时间与单位。'),cycle(j?'回到指标':'切换到媒体索引',2,'j')+text('展示分类方法，未载入完整索引。')))}

  case 'country-study':
   return sketch('虚构街区　/　把政策和生活放到同一天',elm('rail',options(['通告发布','试行当天','一月之后'])+elm('travel','<i></i>','--stop:'+i))+
     paired(elm('policy',tag('当时的公告')+title(['宣布新增公交线','开始试行','收集运营记录'][i])),elm('daily',tag('街区观察')+title(['居民还不知道实际车程','首次通勤体验','能否稳定节约时间？'][i])))+
     row(cycle(j?'折起事后判断':'叠加回看意见',2,'j'))+text(j?'回看时要分清预期和实际用时。长期对照仍然缺失。':'先只看当下可得的资料。'));

  case 'needs-ai':
   return paired(ink(tag('研究稿 V0.2　/　推断示例')+options(['找资料','学语言','做样片'])+strips(['需求','成本','新问题'],'sb-layers','j')),pane(['长期需求','成本假设','仍待验证'][j],[['快速定位原文','在日常场景表达','预演一段镜头'],['检索时间可能缩短','获得反馈的等待可能缩短','试错成本可能降低'],['核对来源要多久？','能把提示变成独立表达吗？','修正错误是否反而更久？']][j][i],'保留问题与假设，真实使用结果另行核对。'));
  }
 }
 
 // Local scene elements use only published illustrations. Scroll variables come from the drawer.
 const illustration={
   machine:'stars.webp',fiction:'fiction',tarot:'tarot',magic:'magic',detect:'detect',fantasy:'fiction',rain:'clock',lastdoor:'door',port:'ferry',alch:'alch',police:'police',holmes:'holmes',wind:'wind',
   stories:'stories',flash:'short',shelf:'library.webp',yuanyuan:'yuanyuan',oracle:'oracle',daughter:'daughter',ways:'ways',aiessay:'aiessay',bio:'bio',reflections:'reflections',notes8:'notes',food:'food',onehundred:'onehundred',ice:'ice',kana:'kana',paper:'cards',deck:'kanji',assoc:'kana',jl:'jl',language:'language',eq:'eq',feel:'feel',ddc:'notes',sop:'sop',learning:'learning',mind:'mind',talent:'talent',world:'world',transcript:'transcript',myth:'myth',culturelab:'culturelab',kong:'radar','country-study':'travel',
   'study-create':'workflows','novel-review':'review','film-language':'film','edit-lexicon':'screen','decision-aid':'radar','method-lab':'essay',mckee:'mckee',tree:'ice',zero:'h3','behavior-lexicon':'feel','needs-ai':'ai','source-check':'notes','repair-story':'mechanic','myth-story':'myth',drive:'routes'
 }[id];
 if(illustration)stage.style.setProperty('--plate',`url("${new URL(illustration.endsWith('.webp')?'sea/'+illustration:'covers/'+illustration+'.jpg',document.baseURI).href}")`);
 const anims={
   bind:'shelf ways yuanyuan daughter oracle lastdoor stories magic onehundred paper decision-aid notes8',
   signal:'police deck jl fiction detect kana drive language zero transcript country-study source-check sop',
   lift:'talent ice tree wind mind alch myth port fantasy tarot feel world rain learning',
   stamp:'repair-story myth-story method-lab kong culturelab behavior-lexicon eq ddc flash holmes novel-review study-create',
   screen:'film-language mckee edit-lexicon machine robin aiessay food'
 };
 stage.dataset.room=Object.keys(anims).find(a=>anims[a].split(' ').includes(id))||'ink';
 function draw(prev){
  
  const old=stage.dataset.pos||'0';
  stage.dataset.pos=s.i;
  stage.dataset.prev=old;stage.dataset.layer=s.j;
  stage.style.setProperty('--pick',s.i);
  stage.style.setProperty('--past',old);
  stage.style.setProperty('--subpick',s.j);
  act=[];stage.innerHTML=show();
  stage.querySelectorAll('img').forEach(el=>{
   const notice=document.createElement('span');
   notice.className='sb-wait';notice.textContent='载入样页…';el.before(notice);
   const missing=()=>{notice.textContent='样页暂不可用，可查看下方页签或原件。';el.hidden=true};
   const ready=()=>notice.remove();
   if(el.complete){el.naturalWidth?ready():missing()}
   else{el.onload=ready;el.onerror=missing}
  });
  const buttons=[...stage.querySelectorAll('button[data-run]')];
  const moved=b=>Object.entries(act[+b.dataset.run]).some(([k,v])=>s[k]!==v);
  const canMove=b=>moved(b)&&b.offsetWidth>0;
  const first=buttons.find(b=>!b.hasAttribute('aria-pressed')&&canMove(b))||buttons.find(canMove)||buttons.find(moved);
  if(first)first.dataset.act='';
  if(prev!=null){
   const focus=buttons[prev]||first;focus?.focus({preventScroll:true});
   if(focus?.parentElement.classList.contains('sb-questions'))focus.parentElement.scrollTop=focus.offsetTop-focus.parentElement.offsetTop-45;
  }
 }
 stage.addEventListener('pointerdown',e=>{const plane=e.target.closest('.sb-reel');if(!plane||id!=='film-language'||plane.classList.contains('sb-real'))return;
   const start=e.clientX;
   const end=()=>{stage.removeEventListener('pointerup',finish);stage.removeEventListener('pointercancel',end)};

   const finish=event=>{
     end();
     if(Math.abs(event.clientX-start)<18||!stage.isConnected)return;
     const limits=plane.getBoundingClientRect();
     const n=Math.max(0,Math.min(2,Math.floor(3*(event.clientX-limits.x)/limits.width)));
     plane.querySelectorAll('button')[n]?.click();
   };
   stage.addEventListener('pointerup',finish,{once:true});stage.addEventListener('pointercancel',end,{once:true});
  });

 stage.addEventListener('input',e=>{
  const el=e.target;
  if(el.matches('[data-cut]')){
   const cut=stage.querySelector('.sb-cutting');
   cut.style.setProperty('--at',Number(el.value));
   cut.classList.add('sb-drag');
   cut.querySelector('.sb-stillbox:last-child .sb-cine').outerHTML=shotArt(4+s.i*2,Number(el.value));
   return;
  }
  if(!el.matches('[data-zoom]'))return;
  el.closest('.sb-framing').style.setProperty('--zoom',el.value);
 });
 stage.addEventListener('change',e=>{
  const el=e.target;
  if(el.matches('[data-cut]')){
   s={...s,j:Math.round(Number(el.value))};save({...s});draw();
   stage.querySelector('[data-cut]').focus({preventScroll:true});return;
  }
  if(!el.matches('[data-zoom]'))return;
  s={...s,i:Number(el.value)>=50?1:0,zoom:Number(el.value)};save({...s});draw();
  stage.querySelector('[data-zoom]').focus({preventScroll:true});
 });
 stage.addEventListener('pointerdown',e=>{
   if(!['ways','shelf','daughter','machine'].includes(id))return;
   const bar=e.target.closest('.sb-strip');if(!bar)return;
   const x=e.clientX,y=e.clientY;
   const end=()=>{bar.style.removeProperty('translate');bar.onpointerup=bar.onpointermove=bar.onpointercancel=null};
   bar.setPointerCapture(e.pointerId);
   bar.onpointermove=ev=>{if(!stage.closest('.still')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
     bar.style.translate=id==='ways'?Math.max(-18,Math.min(28,ev.clientX-x))+'px 0':'0 '+Math.max(-28,Math.min(18,ev.clientY-y))+'px';
   }};
   bar.onpointercancel=end;bar.onpointerup=end;
 });
 stage.onclick=e=>{
   const b=e.target.closest('button[data-run]');if(!b||!stage.contains(b))return;
   const n=+b.dataset.run; s={...s,...act[n]};save({...s});draw(n);
 };
 const selectEntry=({detail:{index:n}})=>{
   const entry={shelf:{i:n,j:0},oracle:{i:n,j:0,k:0},daughter:{i:0,j:n},yuanyuan:{i:Math.floor(n/2),j:n%2+1}}[id];
   if(!entry)return;
   s={...s,...entry};save({...s});draw()
 };
 root.addEventListener('tide-select-entry',selectEntry);
 draw();
 return ()=>{stage.onclick=null;root.removeEventListener('tide-select-entry',selectEntry)};
}
(window.TideStudios ||= []).push({ids:groups.flat(),render});
})();

