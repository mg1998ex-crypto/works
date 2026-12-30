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
ink=(words,i)=>`<div class="sc-manuscript">${words.map((w,j)=>j===i?`<mark>${w}</mark>`:w).join('　')}</div>`;

// Each drawing uses local coordinates. Rotation always lives on the parent;
// animations that turn about the hub act on its children, never on both.
const pack=(cls,body,extra='')=>`<g class="${cls}" ${extra}>${body}</g>`,
 fill=(d,c)=>`<path d="${d}" fill="${c}" stroke="none"/>`,
 mark=(x,y,l)=>label(x,y,l,'focus'),
 light=(cx,cy,r,c='var(--accent)')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="none"/>`,
 lead=(x,y,w,h,c='var(--tint)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" stroke="none" fill="${c}"/>`,
 thread=(d,cls='ink')=>`<path class="sc-thread ${cls}" d="${d}" pathLength="1"/>`,
 travel=(x,y,draw)=>pack('sc-fly',draw,`style="--sx:${x}px;--sy:${y}px"`),
 contour=(cx,cy,w,h,count=6)=>list(count,n=>line(`M${cx} ${cy+n*h}h${w-(n%3)*3}`,'sc-rule')),
 bracket=(x,y,w,h)=>line(`M${x} ${y+9}v-9h9M${x+w-9} ${y}h9v9M${x} ${y+h-9}v9h9M${x+w-9} ${y+h}h9v-9`,'sc-spark');
function plot(id,{i,j},before){
 const d=i-before.i, dj=j-before.j, gold='var(--gold)',tint='var(--tint)',accent='var(--accent)',bg='var(--paper)';
 const picture={
 'agent-core':()=> pack('sc-far',rect(15,36,93,102,'panel')+contour(26,83,68,9,5)+label(61,64,'交接手册'))+
    line('M109 87Q179 87 188 36H283M109 87Q179 87 188 129H283','thin')+
    thread(i?'M109 87Q179 87 188 129H283':'M109 87Q179 87 188 36H283')+
    travel(0,-93*d,light(189,i?129:36,5))+
    label(235,25,'查位置',i?'':'focus')+label(235,117,'改期限',i?'focus':'')+
    rect(193,50,93,38,'halo')+label(239,74,i?'负责人':'直接答'),
 'models':()=>list(4,n=>{
     const x=10+n*74,y=87-n*22;
     return line(`M${x+30} ${y+17}v${117-y}H272`,n===3?'thin':'sc-rule')+
      list(6,k=>line(`M${x+7+k*9} ${y-6}v65`,'sc-rule'))+
      rect(x,y,58,53,n===i&&n!==3?'halo':n===3?'thin':'panel')+
      rect(x+5,y+5,48,43,'sc-rule')+label(x+29,y+32,['部署','量化','适配','待证'][n],n===i?'focus':'')+
      light(x+49,y+10,2,n===i?accent:tint)
   })+travel(-74*d,22*d,circ(39+i*74,76-i*22,4,i===3?'thin':'dot')),
 'workflows':()=>list(3,n=>rect(4,13+n*50,99,36,n===i?'halo':'panel')+
    light(92,31+n*50,3,n===i?accent:tint)+label(44,36+n*50,['图像','声音','识别'][n]))+
    list(4,n=>{const matched=n===[0,2,3][i],y=21+n*39;
     return rect(197,y-15,94,30,matched?'halo':'')+label(244,y+5,['图片','视频','音乐','转写'][n])+
      (matched?thread(`M103 ${31+i*50}C153 ${31+i*50} 141 ${y} 197 ${y}`):'')})+
    (i===0?line('M103 31Q162 31 197 60','thin'):i===1?rect(191,77,106,43,'thin'):''),
 'business-choice':()=>pack('sc-far',list(9,n=>line(`M${12+n*27} 154l60 -151`,'sc-rule')))+
    list(3,n=>{const d=`M12 80H92Q130 80 155 ${28+n*52}H278`;return(n===i?thread(d):line(d,'thin'))+
     label(222,19+n*52,['小范围验证','调整','暂停'][n],i===n?'focus':'')})+
    label(47,66,j?'定制品':'标准品')+light(92,80,5)+travel(0,-52*d,circ(278,28+i*52,8,'halo')),
 'clock':()=>circ(150,80,77,'sc-rim')+circ(150,80,72,'panel')+rings(150,80,69,60,-1)+circ(150,80,56,'thin')+
    circ(150,80,34,'halo')+line('M72 80H40M228 80H260','thin')+label(37,72,'触发')+label(263,72,'回执')+
    list(4,n=>label(150+[0,48,0,-48][n],85+[-48,0,48,0][n],['12','3','6','9'][n]))+
    thread(i?'M150 18A62 62 0 0 1 150 142':'M150 18A62 62 0 0 1 203.69 49')+
    rot(i?180:60,150,80,pack('sc-hand',line('M150 80V41','sc-spark')+fill('M147 80L150 41L153 80Z',gold),`style="--prev:${-120*d}deg"`))+
    circ(150,80,5,'dot'),
 'field-research':()=>fill('M142 139L150 32L158 139Z',tint)+line('M150 32V140M114 147H186L164 138H136Z')+
    rot(i?0:-9,150,54,pack('sc-balance',
     line('M45 54H255','sc-spark')+list(2,n=>`<g transform="translate(${n?236:64} 54) rotate(${i?0:9})">${line('M0 0L-42 60H42L0 0M-42 60Q0 87 42 60')+fill('M-42 60Q0 87 42 60Z',n||i?tint:gold)+label(0,51,n?'反馈':'材料')+circ(0,0,3,'dot')}</g>`),`style="--prev:${-9*d}deg"`))+
    circ(150,54,6,'dot'),
 'routes':()=>list(26,n=>rot(-65+n*5.2,150,147,pack('sc-rib',
    fill('M150 147L144 18L155 18Z',n===5||n===20?accent:n%2?tint:'var(--faint)')+
    line('M150 147V16',n===5||n===20?'sc-spark':'sc-rule')+circ(150,20,2),`style="--prev:${65-n*5.2}deg"`)))+
    circ(150,147,7,'dot')+label(34,24,'图文')+label(266,24,'活动')+rect(96,107,108,25,'panel')+
    label(150,124,['投入','协作','前提'][i]),
 'review':()=>list(2,n=>{const x=10+n*157;return rect(x,21,123,128,'panel')+lead(x+1,22,121,30)+list(4,k=>line(`M${x+17+30*k} 10v22`,'sc-spark'))+
     label(x+61,44,n?'00:05':'23:55')+contour(x+14,105,96,10,4)})+
     thread('M110 105C143 160 170 44 201 92')+
     travel(-157*d,0,lead(20+157*i,62,103,34,accent)+label(72+157*i,84,'缺少内页','sc-inverse')),
 'robot':()=>pack('sc-far',list(4,n=>circ(150,80,66+n*14,'sc-rule')))+
    line('M101 108L85 137M199 108L215 137','sc-rim')+
    fill('M100 150V114Q150 91 200 114V150Z',tint)+line('M100 150V114Q150 91 200 114V150')+
    pack('sc-robot',line('M87 72V47Q87 17 123 17H177Q213 17 213 47V72Q213 91 150 94Q87 91 87 72Z','panel')+
     rect(98,37,104,40,'halo')+list(2,n=>light(129+n*42,56,5,i?accent:gold))+
     line('M77 44V70M223 44V70','sc-rim')+line('M141 84H159','sc-spark'))+
    light(111,119,3,i?accent:tint)+label(150,136,i?'记忆开':'记忆关')+label(38,43,'温和')+label(262,43,'提问')+
    (j?thread('M198 122L253 91H285'):line('M119 120H172','thin')),
 'acquisition':()=>pack('sc-far',
    fill('M0 8L92 58V120L0 155ZM300 8L208 58V120L300 155Z',tint)+list(8,n=>line(`M${n*11} ${n*6+8}V${155-n*4}M${300-n*11} ${n*6+8}V${155-n*4}`,'sc-rule'))+
    line('M27 159L131 99M273 159L169 99M125 159L150 100M175 159L150 100','thin'))+
    pack('sc-sign',rect(103-37*i,47-i*14,94+74*i,66+28*i,'panel')+line(`M${108-37*i} ${52-i*14}h${84+74*i}v${56+i*28}h-${84+74*i}Z`,'sc-spark')+
    label(150,85,j?'找回上次那页':'阅读工具',i?'focus':''),`style="--zoom:${[1,.56,.72][i]}"`),
 'bugs':()=>list(3,n=>rot((n-1)*2,150,80,rect(14,9,272,142,'panel')))+
    list(6,n=>circ(24,20+n*23,3,'halo')+line(`M5 ${20+n*23}H24`,'sc-rim'))+
    pack('sc-far',line('M65 142Q140 60 247 22Q232 146 65 142M65 142L247 22','halo')+
    list(6,n=>line(`M${95+n*21} ${122-n*14}q29 5 43 -5`,'thin')))+
    `<g transform="translate(${113+j*5} ${94-j*3}) rotate(-30)">${circ(17,0,8,'dot')+line('M-12 -9l-10 -10M1 -16v-9M12 -11l9 -8M-12 10l-8 9M0 17v8M12 11l9 7')+light(0,0,17,'#d86234')+line('M0 -17v34')+list(6,n=>light(n%2?7:-7,9-Math.floor(n/2)*9,2,'#253b32'))}</g>`+
    label(75,42,`第 ${j+1} 日`,'focus')+label(236,131,['看见','想问','感受','回应'][i]),
 'leader':()=>rect(17,10,266,140,'panel')+line('M17 21H283M17 139H283','thin')+
    travel(-40*dj,0,line(`M${j?185:145} 12V148`,'thin'))+
    circ(88,77,35,'halo')+label(88,82,'邀请者')+
    travel(63*dj,0,circ(j?162:225,77,30,'panel')+label(j?162:225,82,'伙伴')),
 'ecom':()=>list(2,n=>{const x=11+148*n;return rect(x+5,39,120,92,'panel')+
     list(10,k=>fill(`M${x+8+k*11} 21h11l${k-4} 25q-6 11 -12 0Z`,k%2?tint:accent))+
     label(x+65,78,n?'淘宝':'独立站','focus')+line(`M${x+18} 89H${x+112}`,'thin')+label(x+65,111,i===2?'供货待查':i===1?(n?'更新商品':'维护站点'):(n?'上架条件':'页面准备'))+
     line(`M${x} 132h130`,'sc-spark')})+thread(i===2?'M133 61L166 103M166 61L133 103':'M130 82H170'),
 'sales':()=>list(3,n=>{const x=n===1?65:10,y=8+n*51;
   return rect(x,y,224,42,n===i?'halo':'panel')+label(x+112,y+26,['想给全组用','下周要演示','预算还没定'][n])+
     (n===i?thread(`M${x+56} ${y+34}l107 -2`):'')})+
     travel(0,-51*d,circ(i===1?43:254,29+51*i,12,'dot')),
 'mentor':()=>list(2,n=>{
    const x=n?226-5*i:74+5*i;
    return travel(n?5*d:-5*d,rect(x-19,62,38,38,'panel')+line(`M${x-17} 66v36h34V66M${x-17} 102l-7 24M${x+17} 102l7 24`,'sc-rim')+
      label(x,87,n?'你':'我')+label(x,147,n?'表达者':'倾听者'))})+
    travel(i===0?-36:28,-4,
      line('M55 5H245Q253 5 253 13V37Q253 45 245 45H218L226 56L198 45H55Q47 45 47 37V13Q47 5 55 5Z','panel')+
      label(150,30,['“想留个空的晚上。”','“我还没想好怎么做。”','“嗯，我想自己做主。”','“今天先说到这儿。”'][i],'focus')),
 'marketing':()=>rect(7,6,286,148,'panel')+
   list(4,n=>line(`M${20+n*66} 29h59`,n<1+i?'sc-spark':'thin'))+
   label(72,21,i?'02　复听剪辑':'01　第一遍')+
   mark(150,60,'次は東京です。')+
   label(150,82,i?'回到「東京」再听一次':'下一站是东京。')+
   circ(45,119,20,'halo')+(i?thread('M39 110A10 10 0 1 1 35 122M39 104L34 113L43 114'):fill('M39 109L55 119L39 129Z',gold))+
   list(30,n=>{let h=6+Math.abs(Math.sin(n*.77)*Math.cos(n*.31))*34;
     return lead(80+6.5*n,119-h/2,3.5,h,i&&!(n>=10&&n<=19)?tint:gold)})+
   (i?bracket(142,96,69,46):thread('M78 144H273')),
 'consulting-flow':()=>list(4,n=>{const x=33+78*n,y=[70,39,80,123][n];return (n?line(`M${x-78} ${[70,39,80][n-1]}L${x} ${y}`,'thin'):'')+circ(x,y,20,n===[0,0,1,2][i]?'halo':'panel')+label(x,y+4,['原句','复述','确认','范围'][n])})+
   (i===1?thread('M51 70Q144 154 231 113M121 94L148 123M148 94L121 123'):i>1?thread('M51 61L91 48'+(i===3?'M130 48L170 69':'')):''),
 'chance':()=>rect(14,24,272,116,'panel')+line('M197 24V140','thin')+
   list(12,n=>lead(32+n%4*39,43+Math.floor(n/4)*31,26,18,n===11&&i?tint:accent))+
   label(239,72,i===2?'费用':'席位')+mark(239,104,i===2?'待查':'已满'),
 'process-library':()=>list(4,n=>{const x=9+n*72,y=27+(n%2)*22;return rect(x,y,65,86,n===3-i?'halo':'panel')+contour(x+9,y+52,46,9,3)+label(x+32,y+30,['人物卡','场次表','章节稿','审稿'][n])})+
   travel(72*d,-22*((3-i)%2-(3-before.i)%2),light(41+72*(3-i),17+(3-i)%2*22,5))+
   thread(i===3?'M277 145H91L74 135':'M277 145H'+(42+72*(3-i))),
 'resilience':()=>fill('M0 122Q42 107 86 124T179 127T300 119V160H0Z',tint)+
   list(3,n=>line(`M${15+100*n} 79h68`,'sc-rim')+line(`M${28+100*n} 85v49M${70+100*n} 85v49`,'sc-spark')+label(49+100*n,56,['接收','制作','交付'][n]))+
   list(2,n=>pack(i===n+1?'sc-fall':'',line(`M${84+100*n} 79h30`,'sc-rim')))+
   thread(`M12 68H${[287,83,183][i]}`),
 'agent-roles':()=>{
   const names=['总管','产品','营销','销售','内容','小说','研究'],goal=[1,2,3,0,5,4,1][j];
   const pos=n=>[150+114*Math.sin(n*2*Math.PI/7),80-63*Math.cos(n*2*Math.PI/7)],from=pos(j),to=pos(goal);
   const px=i?to[0]:from[0],py=i?to[1]:from[1];
   return `<ellipse cx="150" cy="80" rx="115" ry="62" fill="${tint}"/>`+
    line('M48 82Q149 2 252 82Q149 162 48 82Z','sc-rule')+
    thread(`M${from}Q150 80 ${to}`)+
    names.map((name,n)=>{let [x,y]=pos(n);return rect(x-23,y-14,46,28,j===n||n===goal?'panel':'halo')+label(x,y+5,name,j===n?'focus':'')}).join('')+
    travel((from[0]-to[0])*d,(from[1]-to[1])*d,light(px-20,py-11,5,gold))+
    label(150,86,i?'可接收':'缺输入')
 },
 'studio':()=>list(3,n=>{
    const x=8+n*98;
    return rect(x,37,86,100,i===n?'halo':'panel')+lead(x+1,38,84,20)+
     label(x+43,53,'0'+(1+n))+label(x+43,122,['埋入线索','透露暗号','读到信'][n])+
     [line(`M${x+20} 72h46v24h-46z m0 0l23 13 23 -13`),
      line(`M${x+16} 91q3 -20 14 -7t12 -9t11 7t14 -2`),
      line(`M${x+18} 78l25 -14 25 14v22h-50z m0 22l25 -15 25 15`)][n]})+
    thread(i===2?'M247 36Q199 -15 149 35L162 27':'M51 37Q100 -17 149 34L135 25')+
    travel(-98*d,0,lead(13+i*98,141,75,4,gold)),
 'marketing-flow':()=>line('M10 81H291M10 95H291','thin')+
    list(11,n=>line(`M${16+26*n} 104l10 4`,'sc-rule'))+
    line('M121 64V112M110 112H133','sc-rim')+
    label(49,133,'首次购买')+label(248,133,'后续联系')+mark(222,40,i?'已许可':'无许可')+
    rot(i?-50:0,121,71,pack('sc-gate',line('M121 71H205','sc-rim')+list(6,n=>line(`M${130+13*n} 70l3 2`,'sc-spark')),`style="--prev:${d*50}deg"`))+
    travel(-145*d,0,lead(56+145*i,72,36,19,accent)+line(`M${58+145*i} 74l16 10 16 -10`,'sc-inverse'))+circ(121,71,6,'dot'),
 'client-life':()=>list(2,n=>rot(n?-6:7,150,90,rect(49,53,202,86,'panel')))+
    fill('M50 54L150 5L250 54Z',tint)+
    travel(0,34,rect(66,20,168,101,'panel')+contour(79,63,141,9,4)+mark(150,48,['首次了解','试用后','已结束'][i]))+
    line('M50 54L150 111L250 54V140H50Z','panel')+
    line('M50 140L125 97M250 140L175 97')+light(150,110,13,gold)+label(150,115,'封','sc-inverse'),
 'radar':()=>rings(150,80,77,48,-1)+[25,45,64].map(r=>circ(150,80,r,'thin')).join('')+
   line('M150 8V152M78 80H222','sc-rule')+
   rot([20,90,154][i],150,80,pack('sc-scan',fill('M150 80V9Q98 10 82 66Z',tint)+line('M150 80V9','sc-spark')))+
   light(166,57,4)+label(180,59,'A')+
   (i?travel(i===2?-40:40,0,light(i===2?166:120,57,4)+label(i===2?253:103,51,i===2?'A+B+C':'B')):'')+
   (i===1?light(118,103,3)+label(100,108,'C'):i===2?light(177,116,5,gold)+label(211,131,'试用'):'')+
   mark(33,84,['首日','次日','合并'][i]),
 'market-watch':()=>rect(22,18,256,125,'panel')+line('M22 43H278')+list(3,n=>light(38+n*13,30,3))+
   contour(44,64,56,13,5)+contour(199,64,61,13,5)+
   (i?rect(108,69,84,37,'thin')+label(150,93,'未见'):rect(108,69,84,37,'halo')+label(150,93,'试用入口'))+
   travel(155*d,0,line(`M${231-155*i} 7V153`,'sc-spark')+circ(231-155*i,87,9,'dot')),
 'qa-research':()=>rect(36,9,155,139,'panel')+contour(49,32,128,11,10)+
   travel(-67*d,-30*d,circ(123+i*67,67+i*30,41,'panel')+circ(123+i*67,67+i*30,38,'sc-spark')+
   line(`M${155+i*67} ${96+i*30}l30 28`,'sc-rim')+mark(123+i*67,73+i*30,i?'未知':'地图')),
 'method-audit':()=>rect(35,6,132,148,'panel')+contour(50,52,92,26,4)+label(101,33,'原判断')+
   travel(-112,0,lead(135,9,132,143)+rect(135,9,132,143)+label(201,34,'工具检查')+contour(155,50,96,26,2))+
   travel(0,-26*d,bracket(44,40+i*26,205,26)+thread(`M93 ${54+i*26}H209`)),
 'quality-check':()=>rect(39,7,222,121,'panel')+rect(48,15,204,102)+line('M122 128L116 141H184L178 128','sc-rim')+
   (i===1?thread('M134 33L166 66M166 33L134 66'):i?rect(115,28,70,43,'halo')+line('M150 28V71')+contour(122,38,18,8,4)+contour(158,38,18,8,4):line('M123 55H177M150 35V75','sc-spark'))+mark(150,99,['待打开','打不开','补测翻页'][i]),
 'shop':()=>list(3,n=>line(`M149 ${132+n*4}Q82 ${104+n*4} 24 ${134+n*4}V33Q85 8 149 30Q211 8 276 33V${134+n*4}Q213 ${104+n*4} 149 ${132+n*4}Z`,'sc-rule'))+
   line('M149 132Q82 104 24 134V33Q85 8 149 30Q211 8 276 33V134Q213 104 149 132ZM149 30V132','panel')+
   list(5,n=>line(`M42 ${45+n*14}q51 -15 85 0M170 ${45+n*14}q50 -15 83 0`,'sc-rule'))+
   (i===1?circ(218,77,38,'hot'):i===2?travel(0,-80,fill('M204 23V86L217 76L232 86V23Z',accent)+line('M204 67H169L183 61','sc-spark')):line('M204 23V88L217 76L232 88V23Z','thin')),
 'bookplans':()=>pack(i?'sc-backward':'sc-zoom',
    circ(150,80,71,'thin')+circ(150,80,45,'sc-rule')+line('M150 26L112 105H188Z','sc-rule')+
    label(150,24,'云')+label(106,117,'邮筒')+label(189,117,'岛屿')+mark(150,77,i?'长期使用':'一次练习'))+
    (i?thread('M74 76H10M226 76H290')+label(32,63,'整理')+label(266,63,'回看'):''),
 'meaning':()=>line('M74 5H226V155H74Z','panel')+line('M75 5L225 155M225 5L75 155M150 6V154M75 80H225','thin')+
   label(150,111,'信','large')+(i?thread('M191 96L235 47H283')+label(258,34,i===1?'约定':'谁通知'):'')+
   (i===2?rect(37,85,24,57,'halo')+label(49,109,'何')+label(49,128,'时'):''),
 'culture':()=> list(36,n=>rect(30+n%6*41,8+Math.floor(n/6)*25,35,19,n===i*6+j?'halo':n%6===j?'panel':'thin'))+
   travel(-41*dj,-25*d,light(47.5+j*41,17+i*25,6,gold)+bracket(27+j*41,6+i*25,41,23)),
 'pitch':()=>list(3,n=>label(46,36+n*45,['短片','动画','游戏'][n],n===i?'focus':'')+
   list([4,3,2][n]+(j&&n===i?1:0),k=>{const x=90+k*40,y=15+n*45;const add=k===[4,3,2][n];
    const frame=rect(x,y,32,34,add?'halo':i===n?'panel':'thin')+list(4,u=>lead(x+4+u*7,y+3,4,4)+lead(x+4+u*7,y+27,4,4))+
      line(`M${x+4} ${y+21}l9 -8 8 6 6 -4`,'sc-rule');return add?travel(-40,0,frame):frame})),
 'strategy-studio':()=> list(3,n=>{const x=55+95*n,y=68;
    return (n===2&&i?circ(x,y,40,'thin'):'')+travel(0,n===2?-53*d:0,pack('sc-token',
     circ(x,y,40,'panel')+circ(x,y,34,'halo')+rings(x,y,37,18,-1)+
     mark(x,y+6,n===2&&i?'×':['人员','材料','场地'][n]),n===2&&i?'transform="translate(0 41)"':''))})+
     (j?thread(i?'M15 137H186L174 124':'M15 137H282L270 124'):''),
 'business':()=>list(2,n=>{const x=n?252:48;return circ(x,42,17,'halo')+line(`M${x-31} 89q6 -43 62 0Z`,'panel')+label(x,113,n?'组织者':'读者')})+
    thread('M90 45H210L200 38')+(i?line('M210 78H90L100 85','thin'):thread('M210 78H90L100 85'))+
    travel(i?-40:60,0,light(150,78,15,i?tint:gold)+label(150,83,i?'×':'¥',i?'':'sc-inverse'))+label(150,127,i?'无支付':'有支付'),
 'product-chain':()=>list(3,n=>{
    let x=j?9+98*(2-n):45+24*n,y=j?56:111-44*n,w=j?65:125;
    return travel(i===n?18:0,i===n?7:0,pack('sc-drawer',
     line(`M${x} ${y}l17 -14h${w}v41l-17 14h-${w}Z`,n===i?'halo':'panel')+
     line(`M${x} ${y}h${w}l17 -14m-17 14v41`)+label(x+w/2,y+25,['答疑','练习纸','示范课'][n],n===i?'focus':''),i===n?'transform="translate(-6 3)"':''))}),
 'customer-view':()=>list(2,n=>{const x=45+n*129;return rect(x,4,84,152,'panel')+rect(x+10,22,64,44,'halo')+
    contour(x+10,83,63,8,3)+rect(x+9,110,65,26,n&&i?'thin':'halo')+label(x+42,128,n&&i?'哪本书？':'继续')+
    label(x+42,49,n?(i?'？':'封面'):'书名')})+(i===2?thread('M170 45Q220 -6 270 45T170 45'):'')


 };
 return picture[id]?svg(picture[id](),'sc-plate'):''
}


function sheets(bench,id,{i,j},prev){
 const page=bench.querySelector('.sc-folio');if(!page)return;
 page.classList.add('sc-instrument');
 const words={
  brain:['保留语气',i?'留在 B':'删第二段'],
  manage:['35′',j===1?'待选':'25′',j===2?'30′':'待选'],
  notes:['平台','访谈','游戏','书店','平台','访谈','游戏','书店'],
  'study-log':['认读','遮答','待查'],
  pm:['问题','证据','验证'],
  news:['晨间','出处','后记'],
  'brief-maker':['对象','范围','输出','时机'],
  cardsbiz:i?['问','选','答']:['致','念','贺'],
  'business-cases':['可能','未必','待证'],
  newsector:['01','02','03'],
  workshop:['定位','表达','确认']
 }[id];
 [...page.children].forEach((card,n)=>{
   card.style.setProperty('--n',n);
   const b=document.createElement('span');b.className='sc-glyph';b.setAttribute('aria-hidden','true');b.textContent=words[n]||'';
   card.querySelector('small').after(b);
 });
 if(id==='workshop'){
  const pin=document.createElement('span');pin.className='sc-pass';pin.textContent='找回上次那页';pin.setAttribute('aria-hidden','true');
  pin.style.setProperty('--old',prev.i);page.append(pin)
 }
 if(id==='brain'){
   const change=document.createElement('span');change.className='sc-threadbook';change.setAttribute('aria-hidden','true');change.textContent=i?'C':'B';page.append(change);
 }
 if(id==='manage'){
  const tray=document.createElement('div');tray.className='sc-calendar';tray.setAttribute('aria-hidden','true');
  tray.innerHTML=[35,25,30].map((v,n)=>`<span class="${n===i?'sc-live':''}" style="--cut:${v/90};--px:${[0,35,60][n]/90};--wait:${n&&((n===1&&j===1)||(n===2&&j!==2))?1:0}">${['主线','轮换','储备'][n]}</span>`).join('');page.append(tray)
 }
 if(id==='notes'){
  const ribbon=document.createElement('span');ribbon.className='sc-unfold';ribbon.setAttribute('aria-hidden','true');
  ribbon.textContent=i?'主线　╱　旁线':'归入主线';page.append(ribbon)
 }
 if(id==='news'){
   const header=document.createElement('span');header.className='sc-press';header.setAttribute('aria-hidden','true');header.textContent='晨　报';page.append(header)
 }

}
function instrument(bench,id,data,prev){
 const graphic=plot(id,data,prev),page=bench.querySelector('.sc-folio');
 if(graphic){
   const fig=document.createElement('button');
   fig.type='button';fig.className='sc-instrument sc-drawing';
   const dest=bench.querySelector('button[data-act]');
   fig.dataset.scVal=dest.dataset.scVal;fig.setAttribute('aria-label',dest.innerText||dest.textContent);
   fig.innerHTML=graphic;bench.prepend(fig);
 }else if(page){bench.prepend(page);sheets(bench,id,data,prev)}
 if(graphic||page)bench.classList.add('sc-full');
 bench.style.setProperty("--rows",Math.max(1,bench.children.length-1));
 bench.style.setProperty('--old-i',prev.i);bench.style.setProperty('--old-j',prev.j);
 bench.style.setProperty('--i',data.i);bench.style.setProperty('--j',data.j);
 const f=bench.parentElement;f.dataset.i=data.i;f.dataset.j=data.j;
}


const tabsFor={brain:'j',manage:'i',notes:'j','study-log':'i',news:'i','brief-maker':'i',cardsbiz:'j','business-cases':'i',newsector:'i',workshop:'i'};
function makeTabs(panel,id,model){
 const key=tabsFor[id];if(!key)return;
 panel.querySelectorAll('.sc-folio>div').forEach((el,n)=>{
   const k=id==='brief-maker'?n+1:n;
   const b=document.createElement('button');
   b.type='button';b.className='sc-tab';b.setAttribute('aria-pressed',String(model[key]===k));
   const dest=id==='brief-maker'&&model.i===k?0:k;
   b.dataset.scVal=JSON.stringify({[key]:dest});
   b.setAttribute('aria-label',el.innerText.trim().replace(/\n/g,' '));
   el.append(b);
 })
}


function render({id,x,root,state={},save}){
 const spec=presets[id],data={i:0,j:0,k:0,...state};
 root.classList.add('sc');root.dataset.sc=id;
 root.innerHTML=`<section class="sc-frame sc-${spec.kind}"><header class="sc-header"><span>${spec.title}</span><em>${spec.tag}</em></header><div class="sc-movie"></div><div class="sc-bench" aria-live="polite" aria-atomic="true"></div></section>`;
 const bench=root.querySelector('.sc-bench'),movie=root.querySelector('.sc-movie');
 let count=0,ended=false,release,previous={...data};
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
  bench.innerHTML=body;makeTabs(bench,id,data);instrument(bench,id,data,previous);previous={...data};
  if(val)bench.querySelector('input[data-range="'+val+'"]')?.focus({preventScroll:true});
  else if(focus&&pos>=0)bench.querySelectorAll('button')[pos]?.focus({preventScroll:true});
  
 }
 function update(part,focus=true){Object.assign(data,part);save({...data});draw(focus)}
 bench.addEventListener('click',e=>{const b=e.target.closest('button[data-sc-val]');if(b)update(JSON.parse(b.dataset.scVal))});
 bench.addEventListener('input',e=>{
   if(!e.target.dataset.range)return;
   const q=e.target.dataset.range;data[q]=+e.target.value;save({...data});
   const drawing=bench.querySelector('.sc-drawing');
   drawing.innerHTML=plot(id,data,previous);
   e.target.previousElementSibling.textContent='翻到第 '+(data.j+1)+' 日';
   const message=bench.querySelector('.sc-message:last-child b');
   if(message)message.textContent=data.j===14?'第十五日 · 回顾':'下一页';
   previous={...data}
 });
 if(id==='ai'||id==='h3'){
   const h=id==='h3',file=h?'h3':'system',marks=h?[0,61/24,123/24]:[0,12,22,27,32,37,42];
   movie.innerHTML=`<div class="sc-screen"><video src="media/${file}.mp4" preload="metadata" controls muted playsinline poster="media/${file}.webp" aria-label="${h?'字形动画实测':'个人 AI 原型演示'}"></video><div class="sc-fallback" hidden>此处无法播放，仍可使用下方标记查看内容。</div></div><label class="sc-scrub"><output>定位</output><input type="range" aria-label="逐帧定位" min="0" max="${h?123:1223}" value="0" step="1"/></label>`;
   const video=movie.querySelector('video'),slider=movie.querySelector('input'),out=movie.querySelector('output');
   video.addEventListener('loadeddata',()=>{movie.classList.add('sc-ready')});
   video.addEventListener('error',()=>movie.querySelector('.sc-fallback').hidden=false);
   let pending=null,bufferURL='',fetching=false;
   const ctrl=new AbortController(), fallback=movie.querySelector('.sc-fallback');
   const announce=f=>{bench.style.setProperty('--playhead', (f / Number(slider.max))*100+'%');slider.value=String(f);out.textContent=h?`第 ${f+1} / 124 帧`:`00:${String(Math.floor(f/24)).padStart(2,'0')} / 00:51`};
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


craft('brain','两个版本 · 一句改稿意见',({i,j,cycle,buttons})=>paper(['长期约定','这篇手稿'],j,'sc-book')+t(j?'稿件 B · 批注 02':'通用 · 约定 01',j?'删去第二段场景。只适用于该稿。':'保持原句的语气。每次改稿都要核对。')+cycle(['换到另一篇稿子','返回稿件 B'])+buttons(['长期约定','这篇手稿'],'j')+t(i?'下一次会话 · 稿件 C':'当前会话 · 稿件 B',i?(j?'批注留在 B。不能把这次删除套到 C 的第二段。':'沿用通用约定，逐句检查保留的语气。'):(j?'只在 B 的第二段标记待删。':'把原稿与修改稿并排，标出语气变化。')));
craft('agent-core','培训室 · 这道题交给谁',({i,cycle})=>t('提问签 '+(i+1),i?'交稿时间可以改到周五吗？':'上次交接单放在哪里？')+cycle(['抽取下一张问题签','重看第一张'])+t(i?'超出手册权限':'可按手册回答',i?'手册只能指明谁可以确认延期。保留原截止时间，交负责人判断。':'交接单随项目版本存放。若版本未知，则先核对项目号。'));
craft('agent-roles','七席 · 交接会',({i,j,cycle,buttons})=>{
 const seats=['总管','产品','营销','销售','内容','小说','研究'],target=[1,2,3,0,5,4,1][j],item=['需求背景','产品试用范围','授权沟通条件','确认过的需求','作者授权的选段','作者确认的版本','原始材料出处'][j];
 return cycle(['补入'+item,'移走'+item])+buttons(seats,'j')+t(seats[j]+' → '+seats[target],(i?'可供接收席核对的材料为':'交接停在接收席前，缺少')+item+'。由'+seats[target]+'席核对适用范围。');
},'协作约定示意');
craft('studio','长篇校读 · 谁先知道',({i,cycle})=>ink(['信放在窗边。','“暗号是潮汐。”','他第一次拆信。'],i)+cycle(['跳到下一场','回查首次获知','退到埋线处'])+t(['未回收的线索','知情疑点','校读建议'][i],['此时只有读者知道信的存在。','他还没拆信，怎么能说出信中的暗号？','把拆信场次提前，或交代另一个来源。作者尚未取舍。'][i]),'虚构场次');
craft('manage','本周 · 三段可用时间',({i,j,buttons,cycle})=>buttons(['60 分钟','35 分钟','90 分钟'],'j').replaceAll('data-act','')+ticks(18,[12,7,18][j])+paper([['主线 35′','轮换 25′','储备待选'],['主线 35′','轮换待选','储备待选'],['主线 35′','轮换 25′','储备 30′']][j],i)+cycle(['看轮换项','看储备项','回到主线']).replace('<button','<button data-act')+t('周三 · '+['主线','轮换','储备'][i],['校对稿件，优先保留完整时间。',j===1?'位置不够，暂留待选区。':'尚有时间听一段日语。',j===2?'余下 30 分可读新资料。':'新资料留待下一个空档，不占主线。'][i]),'临时试排');
craft('review','跨过午夜 · 留给明天',({i,cycle})=>duo('当日　23:55','交付要求为可翻阅的书册。已交一张封面图。','次日　00:05',i?'接回原稿，打开书册，翻到第二页检验。':'哪一项还没收尾？',i)+flow(['要求','交付','反馈','复测'],i?2:1)+cycle(['把未结项接到次日','回看当日反馈'])+t(i?'待复测':'反馈原句',i?'封面代替了整本书。检查可否连续翻阅，再核对对方是否需要打印。':'“我只能看到封面。” 对照原要求，仍欠内页。'));
craft('clock','双环 · 唤醒与执行',({i,cycle})=>t(i?'到期任务 · 06:00':'空唤醒 · 02:00',i?'内圈检查到任务，等待运行回执。':'触发成功，但当前没有需要执行的任务。')+cycle(['切换到期时刻','回到空唤醒'])+flow(['已触发','已检查',i?'已交任务':'无需执行','结果待核'],i?2:1),'模拟调度');
craft('notes','纸角 · 一签多题',({i,j,cycle,buttons})=>{
 const themes=['平台观察','访谈想法','游戏机制','书店计划'],a=j%4,b=(j+1+(j>3?1:0))%4;
 return paper(Array.from({length:8},(_,n)=>'签 '+(n+1)),j,'sc-stack')+cycle(['拆出一条旁线','收回旁线'])+buttons(['一','二','三','四','五','六','七','八'],'j')+duo('原签 '+(j+1)+' · 主线',themes[a]+' → 对照已有项目',i?'旁线 · 待调研':'旁线',i?themes[b]+' → 另找一个可核对的例子。':'纸签可能同时指向第二个主题。',i);
},'归类示意');
craft('study-log','练习册 · 封存页',({i,cycle})=>paper(['初答','订正','复测'],i,'sc-book')+cycle(['揭开当日订正','查看延迟复测页','回到初答'])+t(['初答 · 原题','同轮订正','复测空页'][i],['看见例句就能认出读音。','遮住读音后犹豫。认得和能主动说出有差别。','缺少隔天新题记录，不能据本次订正标成掌握。'][i]),'暂停 · 结构示例');
craft('models','H3 · 产物谱系',({i,cycle,buttons})=>t(['已留样片','配置核对','pi-H3','未证实'][i],['有本地推理和样片记录。','核对权重规格和内存占用，量化不等于重训。','已有适配器文件，需另查是否成功加载。','自行训练仍是学习方向，缺训练过程和前后样本。'][i])+cycle(['查看量化','查看适配器','查看训练依据','回到部署'])+buttons(['部署','量化','适配','蒸馏']),'实验记录');
craft('workflows','共用文件架 · 依赖',({i,cycle})=>t('引用关系示例',['图片工作区使用，视频工作区可能复用。','音乐工作区使用，另一份同名文件待比对。','转写工作区使用，其他目录的配置尚未试跑。'][i])+cycle(['查看声音模型','检查转写引用','回到图像权重'])+ticks(4,[2,3,4][i])+t('文件边界','同名文件仅作重复候选。引用关系需以实际配置为准。'));
craft('pm','描图纸 · 产品判断',({i,cycle})=>paper(['岗位要求','用户行为','验收文档'],i,'sc-overlay')+ink(['定位问题','回看点击','返回练习'],i)+cycle(['揭开要求','翻到验收页','盖上描图纸'])+t(['需求分析','假设','验收动作'][i],['找出用户为何没能继续上次练习。','可能是返回位置丢失。还缺一次实际点击记录。','离开词卡后再回来，检查词条与读音是否仍对应。'][i]));
craft('marketing','同一句车站广播 · 两种剪法',({i,cycle})=>
  '<div class="sc-cutlines">'+
  '<div class="'+(!i?'sc-on':'')+'"><small>01　初学者</small><strong>下一站是哪儿？</strong><span>放完整句，先给中文提示。</span></div>'+
  '<div class="'+(i?'sc-on':'')+'"><small>02　复习者</small><strong>刚才报了哪个站名？</strong><span>暂时遮住翻译，圈出站名复听。</span></div></div>'+
  cycle(['对照复习版','回看初学版'])+
  t(i?'复习版 · 待观察':'初学版 · 待观察',i?'看过原句的人，能否自己找到需要重听的词？':'第一次接触这句日语的人，能否借助字幕听懂站名？'),'通勤短视频分镜 · 无声示意 · 尚未投放');
craft('sales','批注 · 说出口的需求',({i,cycle})=>ink(['“想给全组用。”','“下周要演示。”','“预算还没定。”'],i)+cycle(['标注下一句','查付款依据','回到第一句'])+duo('不能据此确认',['人数和席位','购买时间','已批准预算'][i],'待核对的草稿',['预计有几个人一起操作？','下周需要展示哪个环节？','何时方便确认可用范围？'][i]),'虚构对话 · 未发送');
craft('marketing-flow','联系许可 · 单独的一道门',({i,cycle})=>t(i?'仅限许可范围':'线路暂停',i?'核对联系目的与撤销状态，交人工检查。':'完成首次购买不能替代联系许可。')+cycle(['加入示例许可','撤掉许可'])+flow(['内容','购买','复核许可','人工检查'],i?3:2),'模拟 · 不发送');
craft('client-life','三封未寄出的信',({i,cycle})=>t('当前需要',['产品能否解决问题','试用中的具体疑问','是否还需要联系'][i])+cycle(['打开试用信','切到结束阶段','回到首次了解'])+t('人工核对',['缺少联系许可，信封留在桌上。','需要对照本人反馈和允许回复的范围。','没有再次联系的依据，保持未寄。'][i]),'人工试点示意');
craft('field-research','证据天平 · 谁在使用',({i,cycle})=>t('课题 · 阅读工具',i?'外部试用记录仍为空。':'已有内容整理和内部样稿。')+cycle(['单看外部依据','放回内部材料'])+t('下一处要观察',i?'第一次使用的人，能否自己找到原来读到的一页？':'内部样稿数量只能说明制作投入。'));
craft('news','晨报 · 二〇二六年十月',({i,cycle})=>paper(['采集','筛选','整理'],i,'sc-book')+cycle(['展开采编依据','查看未决问题','合起报纸'])+t(['归档 · 晨间流程','来源栏','后记'][i],['留有采编脚本，此处仅复原旧版报纸的阅读次序。','核对事件发生日与引用出处。未展示原始新闻正文。','摘要是否保留了原话的适用范围？此页不会重新启动采编。'][i]),'已暂停 · 历史版式');
craft('chance','商机日报 · 二〇二六年七月',({i,cycle})=>ink(['线索 01','活动座位很快约满','有人愿意付费吗？'],i)+cycle(['翻出机会假设','查付费依据','折回线索'])+t(['示例观察','可能的解释','仍待验证'][i],['这里只能确认示例中的座位已满。','也可能只是免费名额有限，需区分人数与需求强度。','改成有明确费用的活动后，是否还愿参加？未获得订单。'][i]),'虚构线索');
craft('radar','同一条消息 · 多个出处',({i,cycle})=>t(['发布说明','两份转载','新增依据'][i],['示例源 A 提到新功能。','B 和 C 都引用了 A，暂不增加趋势数。','合并 A、B、C，另挂一次试用结果。'][i])+cycle(['拨到次日','收拢重复来源','还原首日'])+t('可查路径','原始公告 → 转载出处 → 独立试用。此处只演示归并方法。'),'来源示意');
craft('market-watch','观察册 · 前后两页',({i,cycle})=>duo('早期页','示意目录中有试用入口。','后期页',i?'截图缺少该入口。':'沿分界线揭开。',i)+cycle(['展开后期观察','盖回对照线'])+t(i?'推测与缺口':'历史模板',i?'入口可能移位，无法据此认定取消试用。缺连续观察。':'只对比同一位置的现象。'),'暂停 · 虚构案例');


craft('brief-maker','四槽任务单',({i,cycle})=>paper(['阅读工具','更新记录','一页简报','周末'].map((x,n)=>i===n+1?'空槽':x),i-1)+cycle(['抽走对象','抽走范围','抽走输出','抽走时机','还原四槽'])+t(['配置齐全','还缺对象','还缺范围','还缺输出','还缺时机'][i],['这是一张可检查的任务草图，未启用调度。','要跟踪什么？','观察哪些变化？','交出的内容是什么？','在什么时候检查？'][i]),'配置示意 · 未启用');
craft('qa-research','检索台 · 哪句有根据',({i,cycle})=>ink(['书店有地图吗？','每周都有读书会吗？'],i)+cycle(['试一个证据不足的问题','返回原问题'])+duo('材料签 · 网页原型','原型中可见店外地图与门厅。','可答范围',i?'材料未说明活动频次。需另外核对，保留未知。':'能回答有地图。不能据此判断实体店运营情况。',i));
craft('process-library','装订线 · 接手写作',({i,cycle})=>flow(['人物卡','场次表','章节稿','审稿'],3-i)+cycle(['倒查章节稿','倒查场次','倒查人物','回到审稿'])+t(['审稿 · 所需材料','章节稿 · 所需材料','场次 · 所需材料','人物卡 · 缺件'][i],['需要明确的稿件版本和本次审读问题。','先找该场谁在场、谁知道秘密。','找出首次获知信息的情节。','尚缺首次获知的原文位置。能否跨会话找回仍待验证。'][i]));
craft('method-audit','对光 · 遗漏的前提',({i,cycle})=>duo('原判断',['能打开','能按原路径返回','关掉动效后能操作'][i],'工具检查',['返回了页面','只记录了网址','未测试'][i],i===2?1:0)+ticks(3,i===2?0:1)+cycle(['叠上返回条件','检查减少动效','重新对照第一项'])+t('差异批注',['缺少打开后的实际操作。','还要核对展开位置与选择是否一致。','缺项。静态对照不能代替实测。'][i]));
craft('quality-check','终检 · 这一份能交吗',({i,cycle})=>duo('过程表','排版完成，导出完成。','实际委托','拿到一份能翻页的文档。',i?1:0)+cycle(['尝试打开示例','定位返工位置','清空试验'])+t(['等待使用验证','失败 · 文件无法打开','交付条件需补全'][i],['仅凭过程表不能评为通过。','交付停在打开动作，暂不判断内页。','重新导出后再次打开、翻页，核对内容和页序。'][i]),'失败示例');
kind='venture';
craft('bugs','十五日 · 观察日记',({i,j,cycle,act,buttons,range})=>t(['孩子 · 看见','孩子 · 想问','孩子 · 感受','家长 · 回应'][i],['用一句话记录看见的动作。','跟上一次看到的有什么不同？','哪一个小变化最意外？','先保留孩子的描述，问他下一次想看什么。'][i])+range('翻到第 '+(j+1)+' 日',j,0,14,'j')+cycle(['揭开问题栏','翻到感受栏','看家长回应','回到观察栏'])+t(j===14?'第十五日 · 回顾':'下一页','留下同一观察点，日后按日期比较。示意昆虫的位置不代表生长数据。'),'受托活动原型 · 空白日记');
craft('leader','三天 · 站位练习',({i,j,cycle,buttons})=>t(['第一天 · 相识','第二天 · 分工','第三天 · 调整'][i],['谁决定靠近的距离？','移近以后，谁有权更改原约定？','哪句话能明确需要重新确认的边界？'][i])+cycle(['把伙伴移近','恢复原距离'],'j')+buttons(['第一天','第二天','第三天'])+t(j?'已移近':'各在一侧',j?'站得更近后，还需要对方如何表达同意？':'两人分别描述自己能决定的事。'),'体验课程草案');
craft('shop','物件草图 · 留住这一页',({i,cycle})=>t(['阅读中断','不便之处','叠入书签夹'][i],['经常在看完一段时合上书。','下次找到页数，也未必记得读到哪一行。','沿页边固定指向某一行的纸夹。'][i])+cycle(['找出不便的动作','加上设想中的小物件','收起轮廓'])+t('还需验证','能否留下阅读位置又不压坏纸张？这里是用途草图。'),'新情境示意 · 构想');
craft('cardsbiz','折页 · 从字段到样稿',({i,j,cycle})=>paper(i?['情境题','两个选择','反馈页']:['收件称呼','一句回忆','生日折卡'],j,'sc-book')+cycle(['换成互动测试','换回生日卡'])+cycle(['查看第二栏','折成样稿','拆回输入栏'],'j')+t(['示意输入','内容字段','人工核对'][j],(i?['想在雨天去哪里？','书店或美术馆。','确认两种选择的反馈各自对应，不作人格判断。']:['称呼位置保留空白。','去年一起看过的第一场雪。','核对称呼与回忆是否来自同一份表单。'])[j]),'脚本原型 · 未发货');
craft('bookplans','三词之外 · 长期工具',({i,cycle})=>t(i?'拟议方向':'已有应用',i?'把零散词签接成能回看的创意档案。':'抽取三个词，再写下彼此的联系。')+cycle(['拉远到计划书','回到三词练习'])+t('需求依据',i?'隔一周还会回来整理的人有多少？尚缺持续使用记录。':'一次有趣的体验无法直接证明长期需求。')+'<a class="sc-link" href="linggan/index.html">查看灵感应用 ↗</a>','产品设想');
craft('robot','三层反应 · 记得哪一件事',({i,j,cycle})=>t('同一句 · 选哪本书？',i?'“还想看看上次的游记吗？”':'“今天想读哪一类书？”')+cycle(['接入示例偏好','撤去这条偏好'])+cycle(['换成独立服务','换回整机内置'],'j')+t(j?'独立服务':'整机内置',j?'需要确认跨设备授权。偏好变化不改变温和的语气。':'需要核对本机偏好的保存范围。语气保持一致。'),'情境推演 · 无实机验证');
craft('mentor','倾听练习 · 先听完这一句',({i,act})=>
 '<div class="sc-voice">“忙了一整周，我只想有个晚上，什么都不安排。”</div>'+
 (i===0?'<div class="sc-question">你会怎么接这句话？</div>'+
    act('我帮你列个休息计划吧。',{i:1})+act('你想留一晚自己做主，对吗？',{i:2}):
   i===1?t('你先给出了办法','你提出了休息计划，对方表达的愿望是留出空白。可以复述你听到的意思，等对方确认。')+
    act('改成复述，再听对方怎么说',{i:2})+act('重新选择',{i:0}):
   i===2?t('你把确认的机会留给了对方','你说“你想留一晚自己做主，对吗？”对方在示例中表示认同。这时可以问对方是否还想聊。')+
    act('还想再聊一会儿吗？',{i:3})+act('对照直接给建议的说法',{i:1}):
    t('尊重结束的选择','对方决定今天先停下。没有约定具体行动，也不用替对方填写计划。')+act('回到最初那句话',{i:0})),
 '虚构对话 · 不收集个人经历');
craft('meaning','信 · 从一个字到一件事',({i,cycle})=>t(['材料索引','个人解释','访谈问题'][i],['这里展示的是现代字形，古文字出处另查。','把“信”暂时理解为对约定有明确回应。','上一次发现不能按时交付时，谁先通知了谁？'][i])+cycle(['翻开个人旁注','改写成问题','回到字形'])+t('待验证','需要对照实际协作记录，不能从一个字推断组织效率。'),'释义示意');
craft('culture','品质 × 载体',({i,j,buttons,cycle})=>t(['制度','故事','日常行为'][j],['规则里是否写明','同事讲过哪一次','遇到例外，是否仍能看见'][j]+['按约回应','分享经验','承认误差'][i]+'？')+cycle(['换一种品质','看第三种品质','回到第一种'])+buttons(['制度','故事','日常行为'],'j')+duo('示意品质',['守信','分享','诚实'][i],'相反线索',['延期却无人告知','只分享结论','只保留成功案例'][i])+t('访谈空格','点亮处仅为提问位置。这里演示三项，其他格未判定。'),'六维框架 · 示例选格');
craft('resilience','断桥 · 谁能接手',({i,cycle})=>cycle(['抽走需求单','改抽交付权限','修复示意桥'])+t(['两个依赖点','制作与交付受阻','只能停在制作'][i],['谁确认需求，谁保管交付权限？','能否从原始委托中恢复并复核版本？','谁可在原负责人缺席时获准交付？'][i]),'情境推演');
craft('routes','二十六条路径 · 抽两条比较',({i,cycle})=>cycle(['比协作','比前提','比投入'])+duo('图文制作',['按写作和校对时间计算','插图可能需要合作','须有可公开的素材'][i],'活动组织',['另算场地与现场时长','场地与带领人要配合','须先核实场地安排'][i])+t('研究笔记','从 26 条路径的研究出发，用两类服务示范比较。实际工时与收入未计入。'),'对比示意');
craft('ecom','两间空店 · 同一件商品',({i,cycle})=>duo('独立站',['页面与维护','由站点维护方核对运行条件','缺供货凭据'][i],'淘宝',['开店与上架条件','平台规则与商品更新','同样缺供货凭据'][i])+cycle(['核对维护项目','追查供货依据','返回开店准备'])+t(['开店准备','成本边界','比较暂停'][i],['先固定同一种商品，再看各自准备什么。','费用项目有差别，本页未填金额。','开店准备与实际销售分别记，未验证成交。'][i]),'历史研究 · 暂停');


craft('pitch','创作试算 · 改一轮会怎样',({i,j,buttons,cycle})=>t(['旅游短片','剧情动画','游戏原型'][i],['按剪辑段落看受影响的片段。','按镜头核对动作和连续性。','按可操作功能核对回归范围。'][i])+cycle(['增加一轮修改','还原工序'],'j')+buttons(['短片','动画','游戏'])+t(j?'追加后':'试算口径',j?['重剪目标段，核对相邻剪点。','重做动作，核对前后镜头。','修改玩法后再测一次操作闭环。'][i]:'色块代表受影响工序，实际单价和工时未填。'),'假设试算');
craft('business-choice','分路 · 哪一步转向',({i,j,buttons,cycle})=>t(['需求待复核','撤去持续性','撤去需求'][i],['设想有人愿意尝试。','只出现一次，无法说明下次仍有需要。','尚无证据说明这件事带来实际困扰。'][i])+cycle(['拿走持续性假设','拿走需求假设','还原示意条件'])+buttons(['标准品','定制品'],'j')+t('判断手册',i===2?'先退回问题本身。':(j?'逐次确认交付范围。':'检查能否用同一种规格回应。')+(i?' 单次与重复需求分开观察。':' 暂不推断长期需求。')));
craft('strategy-studio','三枚筹码 · 两张策略纸',({i,j,cycle})=>ticks(3,i?2:3)+duo('甲 · 到场活动',i?'缺场地，暂缓。':'需要场地、材料和人员。','乙 · 线上阅读','需要材料和人员。',i)+cycle(['拿走场地筹码','放回场地筹码'])+cycle(['将可行假设送去验证','收回试验计划'],'j')+t(j?'仍待验证':'示例约束',j?(i?'线上阅读时，读者能独自完成一次互动吗？':'同一段材料，到场和线上阅读会出现什么差异？'):'可用资源为人员、材料'+(i?'。':'和场地。')),'构想推演');
craft('business','使用者与付款人',({i,cycle})=>t(i?'反例':'正例假设',i?'读者喜欢活动，组织者没有购买安排。':'读者参与，组织者承担约定的活动费用。')+cycle(['调入未付费案例','切回付费假设'])+t('同一张评估表',i?'物料仍有消耗，不能把参与人数记作收入。':'记录付款来源，另外核对场地和物料成本。'),'两组虚构案例');
craft('business-cases','反例 · 缩小判断的范围',({i,cycle})=>paper(['单人试用','团体采购','未知用户'],i,'sc-overlay')+ink(['用了','就会','再次购买'],i)+cycle(['换入反例','查看材料空缺','收回反例'])+t(['暂时支持','不成立','证据不足'][i],['单人体验后再次购买。尚不能推广到其他条件。','使用者没有采购权，结论至少要限定决策角色。','既没有后续行为，也不知道谁决定购买。保留未知。'][i]),'工具测试 · 虚构案例');
craft('product-chain','拆开一盒产品',({i,j,cycle})=>t('组合中的一层',['服务可以单独约定。','练习纸可随课提供。','示范课描述怎样开始。'][i])+cycle(['抽出工具层','抽出教学层','合上套盒'])+cycle(['改看时间顺序','改看组合关系'],'j')+t(j?'解释二 · 先后':'解释一 · 组合',j?'先参加示范课，再使用练习纸，后续答疑另行选择。':'三种内容也可能一起提供。名称相近，仍需核实实际安排。'),'词条示例');
craft('newsector','一个问题 · 三个资料夹',({i,cycle})=>paper(['问题','资料','比较'],i,'sc-stack')+cycle(['抽出资料夹','翻看比较页','返回问题目录'])+t(['问题 01','材料 01','再次打开'][i],['谁在使用这类产品？','标出材料里的实际使用者，和宣传中提到的对象分开。','对照两个出处。尚缺使用行为记录，问题 01 保留。'][i]),'试用目录');
craft('workshop','三张桌 · 同一张需求签',({i,cycle})=>ink(['“我总找不到昨天读到哪儿。”'],0)+paper(['产品','推广','沟通'],i)+cycle(['传到推广桌','传到沟通桌','退回产品桌'])+t(['需求分析','推广主张','首次沟通'][i],['上次读到的页码能否再次定位？','演示从书架返回上次读到的一页，先验证能否实现。','“上次找不到的是哪一本书，还是书里的具体一页？”'][i]),'岗位演练');
craft('acquisition','街角招牌 · 走近三次',({i,j,cycle})=>t(['远处 · 看见','中间 · 理解','近处 · 信任'][i],[j?'能读出具体用途吗？':'能看出属于哪类工具吗？',j?'能否说出离开后怎样回来？':'还看不出它解决什么麻烦。','还缺第一次使用的完整演示。'][i])+cycle(['走近一点','站到招牌前','回到远处'])+cycle(['换个说法','恢复原招牌'],'j')+t('验证空格','尚无真实访客反馈和转化记录。'),'服务构想');
craft('consulting-flow','访谈顺序 · 漏掉了哪一句',({i,cycle})=>flow(['困扰','复述','确认','讨论范围'],i===0?0:i===1?0:i===2?1:2)+cycle(['提前谈费用','回到遗漏的问题','假设对方确认','重看问题'])+t(['需求原句','停在确认前','复述草稿','表达范围'][i],['“资料太多，想整理一下。”','还没问对方想把资料用在什么场景。价格差异也没有证据。','“你想在下次改稿时立刻找到旧版本，我理解对吗？”','只有回答确认，才讨论交付哪些版本。这里不产生实际报价。'][i]),'示例访谈');
craft('customer-view','两条视线 · 第一次困惑',({i,cycle})=>duo('设计者预期',['看见「继续阅读」','回到上次那本书','接着读原页'][i],'模拟访客',['我知道可以继续。','继续的是哪一本？','没看到书名，停在上一步。'][i],i?1:0)+ticks(3,i===0?1:2)+cycle(['回放第二步','标出第一处分歧','回到初次接触'])+t(['同一步','分歧停在第二步','真人复测待做'][i],['两侧都识别了按钮。','提示里只有动作，缺少操作对象。','在入口补入书名与页码，再观察能否选对原书。'][i]),'模拟检验');
(window.TideStudios||=[]).push({ids:Object.keys(presets),render});
})();
