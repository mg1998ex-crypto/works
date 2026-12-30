/* Project interactions are enhancements. The archive and taxonomy remain independently usable. */
(()=>{
'use strict';
const $=(root,q)=>root.querySelector(q), pool=new Map(), snapshots=new Map();
let dispose,stopReel;
const node=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!=null)n.textContent=t;return n};
const btn=(cls,text,action)=>{const b=node('button',cls,text);b.type='button';b.onclick=action;return b};
const link=(cls,text,href)=>{const a=node('a',cls,text);a.href=href;return a};
function storage(id,v){
 const k='tide.v12.'+location.pathname+'.'+id;
 if(v!==undefined){snapshots.set(k,v);try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}}
 if(!snapshots.has(k))try{snapshots.set(k,JSON.parse(sessionStorage.getItem(k)||'{}'))}catch{}
 return snapshots.get(k)||{};
}
function aim(el){
 if(!el)return;
 el.tabIndex=-1;el.focus({preventScroll:true});
 el.scrollIntoView({block:'start',behavior:document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}
function branches(root,id,info){
 const {blocks,guide,items}=info,pack=items[id];if(!pack)return;
 const records=pack.records, key='learning-'+id;
 let {book=0,at}=storage(key);
 const area=node('section','myArc'),badge=node('div','arcBadge','仅本人可见　 /　 学习与作品');
 const heading=node('h3','', '我在这里练了什么？');
 const list=node('div','arcChoose'),areaBody=node('div','arcMain');
 area.append(badge,heading,list,areaBody);root.append(area);
 function render(){
  const r=records[book]||records[0], proposed=r.ref==='建议',stop=pack.hold||r.hold;
  if(at==null)at=r.look-1;
  list.replaceChildren();areaBody.replaceChildren();
  if(records.length>1)records.forEach((m,i)=>{
   const b=btn('',m.n,()=>{book=i;at=m.look-1;storage(key,{book,at});render();list.children[i].focus({preventScroll:true})});
   b.setAttribute('aria-pressed',book===i);list.append(b);
  });
  const top=node('div','arcPair');
  const left=node('div'),right=node('div');
  left.append(node('small','',proposed?'尚缺独立档案 · 以下为待核建议':'训练动作与能力归属'));
  if(r.skills.length)left.append(node('strong','',r.skills.join('、')));
  for(const s of r.caps)left.append(node('div','arcPath',s.split(' · ').join('　›　')));
  if(r.basics.length)left.append(node('small','', '基础能力　'+r.basics.join(' · ')));
  right.append(node('small','',proposed?'已知范围':'判断依据'),node('div','',r.evidence),node('div','arcLimit',r.limit));
  top.append(left,right);areaBody.append(top);
  const line=node('div','arcRoute');
  line.setAttribute('aria-label','按需回查六块，星号是本次建议关注的位置');
  const row=node('div','arcContent');
  const choose=i=>{
   at=i;storage(key,{at,book});row.replaceChildren();
   Array.from(line.children).forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
   row.append(node('strong','',blocks[i]+'　/　'+guide[i].length+' 个查验方向'));
   const title=['拿哪一项实际表现和参照对比？','先解决哪个问题，才能继续？','什么结果能证明达到了目标？','练什么动作，用什么方法？','已有成果经过什么实际检验？','这轮留下了什么，下一轮可以复用什么？'];
   const desc=[r.limit, r.caps.join('、'), r.test, r.skills.join(' · ')||r.nxt, r.evidence,stop?'沿用原来的暂停或归档决定，仅回顾已保留的成果。':'回顾这轮的判断和练习。新灵感单独记录，下一轮由本人选择。'];
   row.append(node('p','',title[i]+(desc[i]?'　'+desc[i]:'')));
   const sub=node('details');sub.append(node('summary','', '展开'+blocks[i]+'的核对清单'));
   for(const [name,reason] of guide[i]){const q=node('p');q.append(node('b','',name+'　'),document.createTextNode(reason));sub.append(q)}row.append(sub);
  };
  blocks.forEach((s,i)=>line.append(btn('arcNode'+(i===r.look-1?' arcFocus':''),(i===r.look-1?'✦ ':'')+s,()=>choose(i))));
  areaBody.append(node('div','arcLegend',(stop?'原进度保留，暂不追加练习':'建议先回查「'+blocks[r.look-1]+'」')+'　·　六块可以相互回查，亮点不代表已经掌握。'),line,row);
  choose(at);
  const next=node('div','arcNext');
  if(!stop&&r.nxt)next.append(node('small','',proposed?'可以怎样补证':'下一次实际检验'),node('p','',r.nxt));
  if(!proposed){
   for(const [route,label]of [['p/','学习档案'],['net/','能力关系']]){
    const b=node('button','',label+'　↗');b.dataset.lesson=route+r.ref;next.append(b)
   }
  }
  areaBody.append(next);
 }
 render();return area;
}
function campus({root,state,save}){
 root.classList.add('tideShop');
 const place=node('div','shRoom'),answers=node('div','shPaper'),opts=node('div','shOpts'),spots=node('div','shSpots');
 root.append(place,answers);
 const titles=['旧书店的租约到期了','法律书架 · 约定中的一行字','同一座书架的背面','讨论桌 · 再选一次','两次决定之间','回到原来的书架'];
 const placeNames=['门厅','架前','架背','讨论桌','对照','归架'];
 const choices=['让老书店续租','把店面交给出价更高的人','再商量一次'];
 const letters=['房东的来信　这份租金还要供两位老人生活。上个月屋顶漏了，修缮的钱也是我出的。','街坊的便笺　每周我和孩子都来读书会。店里这张桌子没了，我们去哪儿碰头？','新租客的回信　如果一周后还没有结果，我就会错过另一处店面。'];
 const reasons=['租金与修缮','免费读书会','等待的代价','原有约定'];
 const stamp=node('small'),name=node('h3'),body=node('p'),post=node('div','shSlip'),reason=node('div','shReason');
 place.append(spots,post);answers.append(stamp,name,body,reason,opts);
 let {i=0,a=0,b=0,r=0}=state;
 function go(n){i=n;save({i,a,b,r});paint();opts.querySelector('button')?.focus({preventScroll:true})}
 function paint(){
  const pic=[0,1,4,3,3,1][i];
  place.style.backgroundImage='linear-gradient(0deg,#241308bb,transparent 58%),url("shop/'+(pic===4?'law-back.jpg':'view'+pic+'.webp')+'")';
  place.dataset.side=String(i);spots.replaceChildren();opts.replaceChildren();reason.replaceChildren();
  for(const j of [0,1,2,3]){const spot=btn('',placeNames[j],()=>go(j));spot.disabled=j>i;spot.setAttribute('aria-pressed',Math.min(i,3)===j);spots.append(spot)}
  post.textContent=['店外地图　/　法律书店','租约　·　优先续租','背面　·　另一种立场','案卷已到桌边','租约与来信','已归架　·　保留两次判断'][i];
  stamp.textContent='虚构读书会　 /　 空间原型';name.textContent=titles[i];
  body.textContent=['老店付不起上涨的租金。咖啡馆出了更高的价格，老书店却是街坊每周免费读书的地方。你怎么选？','“在同样条件下，原店可优先续租。” 老店出价低一些，但愿意保留免费读书会。什么才算同样条件？',letters[a],'哪一条对你影响最大？选好理由，再决定是否改主意。','初选　'+choices[a]+'。复选　'+choices[b]+'。','你把「'+reasons[r]+'」的批注夹进了租约。下次仍可从这里取出。'][i];
  if(i===3)reasons.forEach((s,k)=>{const rr=btn('',s,()=>{r=k;save({i,a,b,r});paint();reason.children[k].focus({preventScroll:true})});rr.setAttribute('aria-pressed',r===k);reason.append(rr)});
  if(i===4||i===5)reason.textContent='依据　'+reasons[r]+'　·　'+(a===b?'保留原选择':'调整了选择');
  if(i===0||i===3)choices.forEach((s,k)=>opts.append(btn('',s,()=>{if(i===0)a=k;else b=k;go(i+1)})));
  else opts.append(btn('',[null,'带着租约，绕到架背','带信去讨论桌',null,'带着批注回到原书架','重新打开案卷'][i]+'　→',()=>go(i===5?4:i+1)));
  opts.firstChild.dataset.act='';
  if(i>0)opts.append(btn('shBack',i===5?'从头再来':'上一步',()=>go(i===5?0:i-1)));
 }
 paint()
}
(window.TideStudios||=[]).push({ids:['campus'],render:campus});
for(const s of window.TideStudios)for(const id of s.ids)pool.set(id,s);
const lookups={kanji:'试用汉字词卡',campus:'进入三维书店',shelf:'翻开作品集',linggan:'打开灵感 App',music:'进入唱片室',fold:'看实机录像',ai:'播放系统演示',film:'打开放映室',eq:'试做一道题'};
window.stageWorks={
 clear(){stopReel?.();stopReel=null;if(typeof dispose==='function')dispose();dispose=null;document.getElementById('drawer').classList.remove('hasStudio')},
 mount({drawer,hold,x,browse,displayLinks,s}){
  const id=x.id,studio=pool.get(id),summary=$(hold,'.summary');
  if(!studio||!summary)return;
  const chain=browse.path(id,s?.atlas?.medium),cat=chain[1][0].split('/').at(-1);
  const top=node('section','tideIntro');top.dataset.kind=cat;
  const header=node('header','tideHead'),title=node('div'),trail=node('div','tideChain');
  chain.forEach(([k,n])=>trail.append(link('',n,'#'+k)));
  trail.append(node('span','',x.stage||x.s||x.kind));
  title.append(trail,node('h1','',browse.label(id)));
  const real=displayLinks[id]||x.link;top.dataset.item=id;
  const ctrl=node('div','tideControls');
  if(real)ctrl.append(link('tideOpen',(lookups[id]||'查看原项目')+'　↗',real));
  const path=()=>aim($(summary,'.typepath')||$(summary,'.realm'));
  ctrl.append(btn('','在树中定位　↓',path));
  header.append(title,ctrl);
  const stage=node('div','studioStage');stage.setAttribute('role','region');stage.setAttribute('aria-label',browse.label(id)+' · 互动展示');
  top.append(header,stage);summary.prepend(top);drawer.classList.add('hasStudio');
  try{
   dispose=studio.render({id,x,root:stage,state:storage(id),save:data=>{storage(id,data);stage.dispatchEvent(new Event("exhibit-change"))}});
   if(!stage.childElementCount)throw Error('空白项目 '+id);
   stage.dataset.live=id;
  }catch(e){console.error(e);top.remove();drawer.classList.remove('hasStudio');return}
  const shelf=node('div','tideStrip');
  const note=node('div','tideAbout',x.a||x.note||x.l||'');
  const jump=node('div');
  jump.append(btn('','分支与作品 ↓',path));
  const body=$(summary,'.description');
  if(body)jump.append(btn('','项目资料 ↓',()=>aim(body)));
  shelf.append(note,jump);top.append(shelf);
  stopReel=window.reelV13?.mount({drawer,stage,top,x,cat,storage,real,body,summary,aim});
  if(window.TideStudy){
    const arc=branches(top,id,window.TideStudy);
    if(arc)ctrl.append(btn('','学习位置　✦',()=>aim(arc)));
  }
  const jumpTop=btn('tideUp','↑　回到互动',()=>aim(top));
  $(hold,'.graphbar').insertBefore(jumpTop,$(hold,'[data-exit]'));window.TideJourney?.detail({id,top,summary,x,cat,drawer,stage,chain,aim,hold,storage});
  if(!s.restore&& !matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('still')){
    stage.animate?.([{opacity:.5,transform:'translateY(14px) scale(.985)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.16,.74,.28,1)'});
  }
 }
}
})();
