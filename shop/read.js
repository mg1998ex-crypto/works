(()=>{
 'use strict';
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), put=(s,t)=>$(s).textContent=t;
 const world=$('#world'),start=$('#start'),leaf=$('#leaf'),panel=$('#panel'),switcher=$('#switch'),task=$('#task');
 const sites=['门厅','法律书架','经营书架','公共讨论桌','书架背面'];
 const cues=['书架上有两本书，桌上留着一封信。','读一读双方当时写下的约定。','算一算旧书店还能留多久。','换到房东和街坊的位置，再看这件事。','同一座书架，背面留着另一种看法。'];
 const readings=[
  ['约定中的那一行','“在同样条件下，原店可优先续租。”这是店主和房东当时写下的一行字。店主能给的租金更低，却愿意每周办一场免费读书会。对你而言，什么才算“同样条件”？'],
  ['店主的账本','新租金每月多六百元。店里每多卖一本旧书，扣除成本后能留下十元。要填上这个差额，每个月要再卖六十本。读书会会占用营业时间，也给店里带来新读者。']
 ];
 const picks=['让老书店续租','把铺面交给出价更高的人','再商量一次'];
 let studio=null,mode='map',spot=0,selection=-1,first=-1,chapter=0,final=-1,notice=null,failed=false,oldFocus;
 const actions=['加入读书会','选一本书','翻看笔记','再选一次','回看选择'];
 function say(t){clearTimeout(notice);put('#say',t);notice=setTimeout(()=>put('#say',''),3400)}
 function update(){
  put('#mode',(mode==='flat'?'平面导览':'三维漫游')+'　/　空间原型');
  put('#where',sites[spot]);put('#help',matchMedia('(max-width:800px)').matches?'拖动环顾，点下方站点移动':'拖动环顾　·　方向键前进转向　·　点书架选书');
  if(mode==='flat'){world.style.setProperty('--still','url(view'+spot+'.webp)');put('#start .cap','平面导览　/　景位图');put('#start h1',sites[spot]);put('#start p',cues[spot])}
  all('[data-stop],[data-plan]').forEach(b=>{const on=+(b.dataset.plan||b.dataset.stop)===spot;b.classList.toggle('chosen',on);b.setAttribute('aria-pressed',on)});
  if(chapter===0)task.textContent=actions[0]+'　→';
  else task.textContent=actions[chapter]+'　→';
 }
 function hide(){panel.hidden=true;world.classList.remove('reading');if(oldFocus?.isConnected&&oldFocus.offsetParent)oldFocus.focus({preventScroll:true});else task.focus({preventScroll:true})}
 function arrive(id){
  spot=id;if(mode==='room')studio.go(id);
  update()
 }
 function begin(id,toFlat=false){
  if(!panel.hidden)hide();
  if(!toFlat&&!failed&&!studio)try{studio=openStudio($('#walk'),pick,()=>{failed=true;begin(spot,true);say('三维画面暂不可用，已切换到平面导览。')})}catch(e){failed=true}
  mode=toFlat||failed?'flat':'room';
  if(mode==='flat')studio?.stop();
  world.className=mode;switcher.hidden=false;switcher.textContent=mode==='room'?'平面导览':failed?'返回店门':'进入三维';
  start.hidden=mode!=='flat';$('#tools').hidden=false;$('#aim').hidden=mode==='flat';$('#notes').hidden=true;
  arrive(id);scrollTo(0,0);
  if(!toFlat&&failed)say('浏览器暂不支持三维漫游，已切换为平面导览。')
 }
 function pick(id){arrive(id);if(id===1||id===2){if(chapter>0&&chapter<4)read(id-1);else show()}else if(id===3){show()}}
 function choice(label,fn,key=false){
  const b=document.createElement('button');b.textContent=label;b.className=key?'primary':'';b.addEventListener('click',fn);leaf.append(b)
 }
 function page(title,body){
  put('#say','');
  if(panel.hidden)oldFocus=document.activeElement;
  panel.hidden=false;world.classList.add('reading');panel.scrollTop=0;leaf.replaceChildren();
  for(let [tag,t] of [['small','读书会　 /　 '+(chapter+1)+'　·　'+actions[chapter]],['h3',title],['p',body]]){
   const a=document.createElement(tag);a.textContent=t;leaf.append(a)
  }
  const h=leaf.querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true});update()
 }
 function read(i){selection=i;chapter=2;arrive(i+1);show()}
 function show(){
  if(chapter===0){
   page('把书店留给谁？','租期将满，老店主付不起新租金。有人愿意出更高的价钱开一家咖啡馆。老店每周的免费读书会，又是街坊唯一的聚会。你怎么选？');
   picks.forEach((name,i)=>choice(name,()=>{first=i;chapter=1;show()}))
  }else if(chapter===1){
   page('先翻开哪一本？','你刚才选了“'+picks[first]+'”。架子上有两本关于这间店的薄册。');
   readings.forEach((v,i)=>choice((i?'经营':'法律')+'书架　《'+v[0]+'》',()=>read(i)))
  }else if(chapter===2){
   page('《'+readings[selection][0]+'》',readings[selection][1]);
   choice('读一读另一方的信　→',()=>{chapter=3;arrive(3);show()},true);
   choice('翻另一本　《'+readings[1-selection][0]+'》',()=>read(1-selection))
  }else if(chapter===3){
   const quotes=[['房东捎来的信','“这间铺子的租金要供两位老人生活。上个月屋顶漏了，我也得出钱修。你们说读书会重要，我相信。可多出来的这笔钱，该由谁担呢？”'],['读者留的便笺','“我和孩子每周来听故事。多出来的租金看得见，可我们失去的这张桌子，谁会记在账上？”'],['租客的回信','“我愿意和大家坐下来谈。可如果一周后仍然没有结果，我就会错过另一家铺面的签约。等待的代价应该由谁承担？”']];
   page(...quotes[first]);picks.forEach((n,i)=>choice(n+(i===first?'　·　原选择':''),()=>{chapter=4;final=i;show()}))
  }else{
   page(first===final?'你保留了原来的选择':'你改变了主意','最初，你想“'+picks[first]+'”。读完《'+readings[selection][0]+'》，读过另一方的信，这一次你选了“'+picks[final]+'”。哪一句话对你的判断影响最大？');
   choice('合上书，回到店里',hide,true);
   choice('换个角度再来一次',()=>{chapter=0;first=selection=final=-1;arrive(0);show()});
   const fine=document.createElement('p');fine.className='fine';fine.textContent='虚构讨论，选择仅保留在当前页面。';leaf.append(fine)
  }
 }
 $('#enter').onclick=()=>begin(0);$('#flat').onclick=()=>begin(0,true);
 switcher.onclick=()=>{if(failed&&mode==='flat'){location.reload();return}begin(spot,mode==='room')};
 $('#close').onclick=hide;task.onclick=show;
 all('[data-plan],[data-stop]').forEach(b=>b.onclick=()=>{const n=+(b.dataset.plan||b.dataset.stop);if(mode==='map')begin(n);else{if(!panel.hidden)hide();arrive(n);if(mode==='room')say(cues[n])}});
 all('[data-look]').forEach(b=>b.onclick=()=>studio?.turn(+b.dataset.look));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)hide()});
})();
