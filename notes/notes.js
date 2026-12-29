// Reading diagrams. Only the public project descriptions are illustrated.
// Controls highlight parts of the diagrams. No drafts, learning data or executable tasks are stored.
(()=>{
const paper='var(--wash)',ink='var(--ink)',soft='var(--pale)',red='var(--seal)';
const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),group=(x,y,children,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${children}</g>`;
const P=(d,f='none',w=1.55)=>`<path d="${d}" fill="${f}" stroke-width="${w}"/>`;
const R=(x,y,w,h,f=paper,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}"/>`;
const O=(x,y,r,f=paper)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const T=(x,y,label)=>`<text x="${x}" y="${y+5}">${label}</text>`;
const wash=(s,opacity=.38)=>`<g opacity="${opacity}">${s}</g>`;
const lines=(n,w=42)=>loop(n,j=>P('M0 '+(j*7)+'h'+(j===n-1?w*.61:w),'none',1));
const doc=(x,y,mark='')=>group(x,y,R(-29,-35,58,70,soft,2)+R(-32,-38,58,70,paper,2)+T(-3,-22,mark)+group(-23,-6,lines(5,39)));
const star=(x,y)=>group(x,y,P('M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12Z',red,1));
const book=(x,y)=>group(x,y,P('M-49 -21 Q-18 -27 0 -15 Q17 -26 49 -21 V27 Q19 22 0 32 Q-20 22 -49 27Z',soft)+P('M-45 -28 Q-18 -30 0 -19 Q16 -31 45 -28 V20 Q18 18 0 27 Q-16 17 -45 20 Z M0 -19V27',paper)+group(-37,-15,lines(4,27),7)+group(11,-11,lines(4,26),-8));
const lens=(x,y,r=21)=>group(x,y,O(0,0,r,'none')+P('M'+(r*.71)+' '+(r*.71)+'l17 17','none',6)+P('M-9 -2Q-8 -10 1 -10'));
const tag=(x,y,t)=>group(x,y,R(-38,-16,76,32,paper,16)+T(0,0,t));
const eye=(x,y)=>group(x,y,P('M-31 0Q0 -32 31 0 Q0 32 -31 0Z',paper)+O(0,0,12,soft)+O(0,0,5,ink));
const person=(x,y)=>group(x,y,O(0,-12,9)+P('M-16 17Q-15 -1 0 0 Q15 -1 16 17Z',soft));
const arrow=(x,y,w=36)=>group(x,y,P('M0 0h'+w+'l-6 -5m6 5l-6 5'));
const wave=(x,y,n=24)=>group(x,y,loop(n,j=>{let h=2+Math.abs(Math.sin((j+2)*.55)*Math.sin(j*.213))*17;return P('M'+j*4+' '+(-h)+'V'+h,'none',2.2)}));
const film=(x,y,w)=>group(x,y,R(0,0,w,49,soft)+loop(Math.floor(w/10),i=>R(i*10+3,3,4,4,paper,0)+R(i*10+3,42,4,4,paper,0)));
const radar=(x,y)=>group(x,y,O(0,0,50,soft)+O(0,0,34,'none')+O(0,0,17,'none')+P('M-60 0H60M0 -60V60M0 0L38 -32'));
const dots=(x,y,n)=>group(x,y,loop(n,i=>O(i*8,0,1.1,ink)));
const flag=(x,y,t)=>group(x,y,P('M0 38V-28H46L36 -13L46 3H0',soft)+T(18,-13,t));
const pages={};
function add(id,num,title,parts,draw){
 pages[id]={num,title,parts:parts.split('／').map(p=>p.split('|')),draw}
}
function render(q,i){
 const part=(k,s)=>k===i?`<g class="pn-focus">${s}</g>`:wash(s,.75);
 const picks=(n,f)=>loop(n,j=>part(j,f(j)));
 const marks=()=>q.parts.map(t=>t[0]);
 const svg=q.draw(part,picks,marks(),i);
 return `<svg viewBox="0 0 336 150" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${svg}</svg>`
}
add('decision-aid',0,'决策依据的三栏','判断|案例里，哪些内容已经是判断？／事实|什么事实还需要查证？／条件|哪些条件需要进一步追问？',(p,m,t)=>R(32,18,272,114,soft,5)+m(3,j=>doc(84+87*j,77,t[j])+O(65+87*j,38,3,ink)));
add('needs-ai',1,'需求的变化','长期需求|从一直存在的需求出发。／实现成本|技术会怎样改变实现需求的成本？／新需求|成本降低后，哪些新需求可能出现？',(p,m,t)=>wash(P('M24 111C82 110 80 32 167 66S239 92 312 34'))+p(0,O(80,84,35,soft)+T(80,84,'需求'))+p(1,tag(166,68,'成本')+P('M166 89V118l-6 -6M166 118l6 -6'))+p(2,star(269,35)+star(301,59)+star(235,39)+T(267,84,'新需求')));
add('product-chain',2,'产品如何组合','教学案例|同一案例可以有不同解释。／销售路径|从案例中还原销售路径。／组合产品|哪些产品放在一起，形成怎样的组合？',(p,m,t)=>p(0,book(71,78))+p(1,arrow(125,77,51)+P('M150 77Q145 32 192 32M150 77Q145 121 192 121'))+p(2,loop(3,j=>group(220+j*28,77+j%2*22-12,P('M0 -24L25 -10V22L0 36L-25 22V-10Z M0 36V4L25 -10M0 4L-25 -10',j%2?soft:paper)))));
add('film-language',3,'故事与银幕','故事|故事里，事情按什么顺序发生？／银幕|观众在银幕上先看见什么？／声音|对白和声音又交代了哪些信息？',(p,m,t)=>p(0,T(46,26,'故事')+arrow(88,26,213)+loop(3,j=>O(117+73*j,26,5,red)))+p(1,T(46,75,'银幕')+film(84,50,222)+loop(3,j=>R(90+j*73,60,62,29)+[eye(121,75),star(194,75),P('M243 88L268 61L286 88Z',soft)][j]))+p(2,T(46,122,'声音')+wave(88,122,54)));
add('study-log',4,'一题的练习记录','初答|保留第一次回答。／误解|回看原来是怎样理解这道题的。／变式|同一问题，换一种方式练习。／复测|把复测与初答放回同一条记录。',(p,m,t)=>P('M45 74H293M291 83Q289 142 164 131Q45 141 45 84')+m(4,j=>O(45+82*j,74,24,soft)+T(45+82*j,74,t[j])+T(45+82*j,26,'0'+(j+1))));
add('method-lab',2,'表达方法对照','原句|从课程中的实例提取候选方法。／问答改写|原来的话怎样转成问答？／实际使用|改写后在实际使用中效果如何？',(p,m,t)=>p(0,doc(66,74,'原句'))+p(1,P('M125 24h103v42h-74l-15 12v-12h-14Z',soft)+T(174,47,'问')+P('M107 85H210V124H190V136L176 124H107Z',paper)+T(156,103,'答'))+p(2,eye(271,79)+T(271,115,'效果')));
add('customer-view',5,'模拟一次初次接触','初次接触|模拟客户最先接触到了什么？／产品介绍|听完介绍，服务步骤容易理解吗？／提出问题|模拟客户还想问什么？',(p,m,t)=>p(0,person(58,73)+T(58,113,'客户'))+arrow(82,74,40)+p(1,doc(169,76,'介绍'))+arrow(207,74,40)+p(2,P('M255 44Q255 32 271 32H292Q306 32 306 48V77H276L261 92V77H255Z',soft)+T(280,56,'？')+T(281,111,'问题')));
add('repair-story',3,'首章改稿研究','人物信息|首章里有哪些人物信息？／场景关系|这些人物信息怎样与场景发生联系？',(p,m,t)=>wash(R(30,24,276,105,'none',3))+p(1,P('M39 124L98 63H235L297 124M98 63V31M235 63V31M181 124V78H234V124')+T(207,99,'场景'))+p(0,person(131,82)+T(131,114,'人物')));
add('myth-story',1,'两条叙事线','调查|调查怎样推动情节？／神话设定|神话设定怎样与调查合在一起？',(p,m,t)=>p(0,lens(65,65,26)+T(66,120,'调查')+P('M100 64Q158 31 167 76'))+p(1,star(267,60)+O(267,60,26,'none')+star(291,35)+T(267,120,'神话')+P('M236 65Q175 32 167 76'))+tag(168,86,'情节'));
add('listen-pair',0,'双语听读方式','课文|比较原声、解释和逐句对照。／词汇|把词汇独立出来练习。／逐句对照|日语原声和中文解释如何对应？',(p,m,t)=>p(0,book(79,69)+T(79,121,'课文'))+p(1,R(148,31,55,75,soft)+R(141,24,55,75)+T(168,62,'词汇'))+p(2,wave(221,51,21)+P('M223 82H300M223 90H283')+T(264,119,'对照')));
add('newsreader',4,'检索界面构想','主题|想围绕什么主题读资讯？／来源|从哪家来源找到这条资讯？／地区|想查看哪个地区？／关键词|从关键词回到出处和原文。',(p,m,t)=>R(49,15,238,118,soft,9)+m(4,j=>tag(108+122*(j%2),49+49*Math.floor(j/2),t[j]))+lens(167,74,14));
add('portfolio',1,'同一作品的两条路','作品归档|沿作品归档查找。／主题海图|从所属主题逐层展开。／同一作品|不同入口是否都能找到这件作品？',(p,m,t)=>p(0,tag(64,39,'归档')+P('M102 39Q150 39 199 76'))+p(1,tag(64,111,'海图')+P('M102 111Q150 111 199 76')+O(137,103,4,red))+p(2,group(243,78,P('M-45 11L0 24L45 11L27 33H-26ZM-3 11V-44L-34 4ZM6 -32L31 4H6Z',soft))+star(292,44)));

add('source-check',0,'追溯资料的来源','原始记录|最初的记录在哪里？／转述|哪些信息经人转述？／推断|哪些结论还属于推断？',(p,m,t)=>m(3,j=>group(70+99*j,73,(j===0?doc(0,-4,'原始'):j===1?R(-31,-36,62,49,soft,9)+P('M-9 13L-24 26V12',soft)+group(-18,-22,lines(3,36)):O(0,-9,28,'none')+T(0,-10,'？'))+T(0,45,t[j])))+dots(110,67,3)+dots(209,67,3));
add('country-study',2,'两个观察时点','当时的证据|那时候究竟能看到哪些证据？／事后判断|回头观察，哪些认识是后来才有的？',(p,m,t)=>P('M168 16V131M36 116H302')+p(0,eye(92,59)+T(92,96,'当时')+O(92,116,5,red))+p(1,lens(243,56)+T(243,96,'事后')+O(243,116,5,red)));
add('market-watch',1,'变化观察手册','发生的事|这次记录了什么？／前后变化|和过去相比，变化在哪里？／待证线索|哪些线索仍然需要核实？',(p,m,t)=>p(0,doc(64,73,'事件'))+p(1,radar(166,75)+O(188,57,5,red)+O(152,95,5,red))+p(2,tag(266,74,'待核实')+star(283,34)));
add('qa-research',4,'问答的依据','问题|先分清问题属于哪一类。／检索|在原来的问答资料中找相关内容。／回答条件|材料足够支撑回答吗？',(p,m,t)=>p(0,O(55,74,26,soft)+T(55,74,'问'))+arrow(89,74,27)+p(1,doc(160,75,'资料')+lens(184,87,19))+arrow(216,74,25)+p(2,O(276,74,26,soft)+T(276,74,'答')));
add('process-library',0,'写作试点索引','案例|从具体的写作案例进入。／步骤|定位相应的写作步骤。／模板|回查这个步骤的模板。／工具|找到同一索引里的工具。',(p,m,t)=>R(27,24,282,102,soft,5)+m(4,j=>group(71+65*j,76,R(-24,-42,48,85)+P('M-20 -30H20M-20 26H20')+T(0,-13,t[j][0])+T(0,8,t[j][1]))));
add('edit-lexicon',3,'剪辑时间轴','目的|这一处剪辑要解决什么问题？／时间位置|回到案例中变化发生的位置。／画面变化|观察这个位置前后的画面如何变化。',(p,m,t,i)=>film(27,35,281)+p(2,loop(5,j=>P('M'+(34+j*55)+' 74l8 -13 9 4 13 -'+(12+j)+' 16 '+(21+j)+'Z',soft)))+p(0,wave(33,112,68))+p(1,group([43,168,291][i],0,P('M0 20V133','none',2.4)+P('M-8 16H8L0 29Z',red))));
add('behavior-lexicon',2,'观察词条','候选|哪些观察还处在候选词库？／已收录|区分候选条目和已收录条目。／条件|对应的例子在什么条件下适用？',(p,m,t)=>p(0,R(29,42,85,61,soft)+R(36,35,85,61)+T(77,66,'候选'))+p(1,R(211,35,85,61,soft)+R(218,42,85,61)+T(261,72,'已收录'))+p(2,eye(167,59)+P('M117 96L165 118L216 96')+tag(167,118,'条件')));
add('agent-core',5,'岗位之间的交接','重复提问|记录同类问题怎样处理。／交接任务|任务从谁手里交给谁？／辅助培训|不同岗位分别负责什么？',(p,m,t)=>p(0,person(64,67)+tag(64,118,'提问')+O(91,33,14)+T(91,33,'？'))+p(1,doc(171,71,'交接')+arrow(92,69)+arrow(210,69))+p(2,person(272,66)+tag(272,118,'培训')+star(244,32)));
add('marketing-flow',4,'联系条件','内容制作|从内容制作开始梳理步骤。／首次购买|标出首次购买这个节点。／许可后沟通|明确获得许可后才进行后续沟通。',(p,m,t)=>p(0,doc(56,76,'内容'))+arrow(92,74,20)+p(1,tag(162,75,'首购'))+p(2,R(223,39,13,70,soft)+P('M229 51L263 24M239 74H301V111H239ZM239 74L270 95L301 74',paper)+T(259,128,'获许可后')));
add('client-life',0,'人工试点设计','客户需求|分阶段梳理客户当前的需要。／联系条件|哪些条件下适合后续联系？／人工试点|设计具体步骤，尚未接入实际发送。',(p,m,t)=>P('M28 125H114V97H216V68H308')+p(0,person(69,97)+T(69,47,'需求'))+p(1,O(165,65,23,soft)+T(165,65,'条件'))+p(2,flag(243,46,'试点')));
add('consulting-flow',2,'一次提问的顺序','实际问题|先确认需要解决的实际问题。／表达方式|以什么顺序、怎样表达问题？／判断依据|判断所依据的是什么？',(p,m,t)=>p(0,person(58,83)+O(85,38,14)+T(85,38,'？'))+p(1,P('M111 36H212V77H132L115 91V77H111Z',soft)+T(160,56,'提问')+P('M124 97H225V127H124Z',paper)+group(141,108,lines(2,64)))+p(2,person(270,84)+T(270,124,'判断')));
add('field-research',1,'长期观察','内部积累|这个领域已经积累了哪些材料？／外部反馈|外部反馈中出现了什么线索？／下次验证|由此留下哪个待查的问题？',(p,m,t)=>p(0,O(122,74,56,soft)+T(106,74,'积累'))+p(1,O(209,74,56,'none')+T(224,74,'反馈'))+p(2,O(166,74,19,paper)+T(166,74,'？')+star(268,34)));
add('agent-roles',5,'七个岗位的索引','职责|按岗位区分各自职责。／交接|交接建立在什么条件上？／共同约定|回到岗位共用的工作约定。',(p,m,t)=>m(3,j=>j===0?loop(7,k=>group(168,75,O(0,-55,9,soft),k*360/7)):j===1?loop(7,k=>group(168,75,P('M0 -46V-29'),k*360/7)):O(168,75,29,soft)+T(168,75,'约定'))+T(57,75,'岗位')+T(276,75,'交接'));
add('method-audit',4,'转化前后的对照','原始方法|原来的判断条件是什么？／实际工具|工具实际保留了哪些条件？／核对|对照两边，看条件有没有丢失。',(p,m,t)=>p(0,doc(89,78,'方法'))+p(1,doc(247,78,'工具'))+p(2,P('M112 22H224M112 128H224')+lens(164,67,27)+T(164,67,'？')));
add('brief-maker',1,'情报任务的配置','对象|打算研究什么？／范围|需要观察多大的范围？／输出|任务应该交付什么？／时间|什么时候触发任务？',(p,m,t)=>m(4,j=>group(58,27+j*32,T(0,0,t[j])+P('M38 0H228')+O(67+[1,3,0,2][j]*43,0,7,soft))));
add('novel-review',3,'叙事方法的三种用法','写作计划|一部小说准备怎样写？／正文|将方法用在正文写作中。／审稿|用审阅标准回看作品。',(p,m,t)=>p(0,doc(65,66,'计划'))+p(1,book(163,65))+p(2,lens(259,60,26)+group(244,51,lines(3,29)))+m(3,j=>T(63+j*103,122,t[j])));
add('shot-continuity',1,'相邻镜头','人物|先确定角色的外观。／动作|用分镜描述人物动作。／方向|比较前后镜头里的人物和方向。',(p,m,t)=>film(23,46,290)+m(3,j=>R(29+j*96,52,86,37)+group(67+j*99,69,person(0,0),j*5))+p(2,arrow(44,115,247))+p(1,dots(97,31,19)));
add('study-create',2,'从课程到创作','课程|从教学材料里找到对应课程。／实践任务|区分每种练习的使用条件。／作品审阅|作品完成后进入审阅。',(p,m,t)=>p(0,book(76,60))+p(1,group(167,66,R(-24,-29,48,58)+P('M-10 18L-7 4L20 -24L27 -18L0 12Z',soft)))+p(2,lens(250,62,22))+m(3,j=>T(76+j*93,119,t[j])));
add('quality-check',5,'交付核对','原始目标|最初要求交付什么？／实际产出|实际拿到的是什么？／是否能用|过程中的评分和最终可用性分开看。',(p,m,t)=>p(0,flag(53,61,'目标'))+p(1,doc(175,68,'产出'))+p(2,O(264,68,32,soft)+T(264,68,'能用？'))+P('M34 118H301')+m(3,j=>O([73,173,264][j],118,4,red)));
add('business-choice',0,'商业机会的四个问题','需求|需求是否成立？／持续|这件事能否持续？／调整|是否值得调整？／停止|在什么条件下停止？',(p,m,t)=>P('M46 112L124 43L210 109L290 40')+m(4,j=>group(46+j*81,j%2?42:109,O(0,0,25,soft)+T(0,0,t[j]))));
add('acquisition',4,'潜在使用者的视角','发现|在哪里发现这项服务？／理解|如何理解它的价值？／信任|信任可能怎样逐步建立？',(p,m,t)=>p(0,eye(67,65))+p(1,book(166,65))+p(2,person(250,65)+person(289,65))+m(3,j=>T(66+j*101,122,t[j])));
add('strategy-studio',2,'策略从哪里来','产品|从产品本身出发。／资源约束|把可用资源和限制放进考虑。／验证步骤|将策略拆成待验证的步骤。',(p,m,t)=>p(0,tag(72,40,'产品')+P('M110 40L145 71'))+p(1,tag(72,110,'资源')+P('M110 110L145 79'))+O(167,75,24,soft)+T(167,75,'策略')+p(2,arrow(198,75,27)+doc(266,75,'验证')));
add('business-cases',1,'同一判断，换个条件','案例|选取可以对照的案例。／证据|原来的判断有哪些依据？／适用边界|换了条件，这个判断还成立吗？',(p,m,t)=>p(0,doc(76,71,'案例'))+p(1,lens(159,66,24)+T(159,66,'依据'))+p(2,O(256,72,44,'none')+O(256,72,31,soft)+T(256,72,'边界'))+P('M52 126H284'));
add('resilience',3,'经营依赖示意','关键依赖|经营活动依靠哪些关键环节？／中断风险|其中哪一环可能发生中断？／定位|怎样通过提问定位薄弱环节？',(p,m,t)=>p(0,loop(2,k=>group(27+k*166,74,loop(3,j=>R(32*j,-11,46,22,'none',11)))))+p(1,P('M151 40L174 59L157 82L181 104','none',3.3))+p(2,lens(164,72,46)+T(168,132,'定位')));


window.noteView=function(x){
 if(!Object.hasOwn(pages,x.id))return '';
 const q=pages[x.id];
 const label=['暂停','已停止'].includes(x.stage)?'留档图解':x.isIdea?'构想图解':'内容图解';
 return `<section class="paper-note" data-field="${q.num}" data-paper="${x.id}" aria-label="${q.title}"><div class="pn-line"><b>${q.title}</b><span>${label}</span></div><div class="pn-art">${render(q,0)}</div><div class="pn-actions" role="group" aria-label="切换图中重点">${q.parts.map(([name],i)=>`<button type="button" data-paper-tab="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div><div class="pn-caption" aria-live="polite">${q.parts[0][1]}</div></section>`
};
document.addEventListener('click',ev=>{
 const el=ev.target.closest('#drawer .paper-note [data-paper-tab]');
 if(!el)return;
 const block=el.closest('.paper-note'),q=pages[block.dataset.paper],n=+el.dataset.paperTab;
 if(!q||!q.parts[n])return;
 block.querySelectorAll('[data-paper-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
 block.querySelector('.pn-art').innerHTML=render(q,n);
 block.querySelector('.pn-caption').textContent=q.parts[n][1];
});
})();

