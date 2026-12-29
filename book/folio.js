(()=>{
'use strict';
const $=s=>document.querySelector(s),rack=$('.rack'),dialog=$('#folio'),leaf=$('#leaf'),toc=$('#contents'),zoom=$('#zoom');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let book=null,pos=0,animate=!motion.matches,flip=null,notice=null,source=null;
const key='book-cabin.11';let state={};try{state=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}};
const say=t=>{clearTimeout(notice);$('.notice').textContent=t;$('.notice').classList.add('on');notice=setTimeout(()=>$('.notice').classList.remove('on'),1900)};
const icons=[
 '<path d="M34 84V18h39v66M35 19l26 11v57l-26-4M54 54h2m-36 36h66m-45-6L14 99m57-15 15 15"/><path d="M39 21l23 10v54l10-4V20Z" fill="currentColor" opacity=".5"/>',
 '<path d="M16 48Q49 2 84 48L49 29Zm34-18v47q-2 14-11 7l-2-4M21 55l-5 12m18-10-7 18M74 53L64 75m18-9-6 14M30 11l-4 9m29-17-5 12m20-1-5 11"/><circle cx="50" cy="50" r="45" stroke-dasharray="2 11"/>',
 Array.from({length:12},(_,j)=>'<ellipse cx="50" cy="30" rx="10" ry="20" transform="rotate('+j*30+' 50 50)"/>').join('')+'<circle cx="50" cy="50" r="14" fill="currentColor"/>',
 '<path d="M7 79l30-46 18 25m-19 20 28-53 29 54M4 84h90M20 89h50M33 94h26"/><circle cx="41" cy="23" r="13"/>',
 '<path d="M24 69Q60 48 58 12M56 30l23 30M20 85h62M40 86l22-19M38 45l-9-16M34 33l5-13"/><ellipse cx="50" cy="50" rx="40" ry="46" stroke-dasharray="4 3"/>',
 '<path d="M7 25l42 12 43-12v47L49 85 7 72Zm42 12v47m-33-47 23 7m-23 2 23 7m-23 2 23 7m22-18 23-7M61 53l23-7M61 62l23-7"/><circle cx="50" cy="13" r="8"/>',
 '<ellipse cx="50" cy="50" rx="44" ry="18" transform="rotate(35 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="18" transform="rotate(-35 50 50)"/><ellipse cx="50" cy="50" rx="18" ry="44"/><circle cx="50" cy="50" r="6" fill="currentColor"/>'
];
function tool(t,k){const e=document.createElement('button');e.textContent=t;e.type='button';if(k)e.className=k;return e}
editions.forEach((b,j)=>{
 const el=tool('','c');el.dataset.book=b.id;el.setAttribute('aria-label','试读《'+b.title+'》');el.style.setProperty('--leather',b.shade);
 el.innerHTML='<span class="cloth"><small>'+b.role+'</small><b>'+(b.id==='daughter'?'女儿，<br>我想对你说':b.id==='aiessay'?'AI 真的会<br>毁灭人类吗':b.title)+'</b><svg aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">'+icons[j]+'</svg><em>大海火焰</em></span><span hidden class="saved"></span>';
 el.onclick=()=>open(b,state[b.id]?.mark??state[b.id]?.read??0,el);
 rack.append(el);
 const dot=tool('');dot.setAttribute('aria-label','定位《'+b.title+'》');dot.onclick=()=>{reveal(j);el.focus({preventScroll:true})};$('.slots').append(dot);
});
function reveal(j){rack.children[j].scrollIntoView({behavior:animate?'smooth':'instant',block:'nearest',inline:'start'})}
function scroll(){const area=rack.getBoundingClientRect();Array.from(rack.children).forEach((el,i)=>{const r=el.getBoundingClientRect();$('.slots').children[i].setAttribute('aria-current',r.left>=area.left-2&&r.right<=area.right+2)});$('#left').disabled=rack.scrollLeft<2;$('#right').disabled=rack.scrollLeft+rack.clientWidth>=rack.scrollWidth-2}
function shift(dir){const stride=rack.children[1].offsetLeft-rack.children[0].offsetLeft;rack.scrollBy({left:dir*stride*(innerWidth<=850?2:3),behavior:animate?'smooth':'instant'})}
rack.onscroll=scroll;window.addEventListener('resize',scroll);$('#left').onclick=()=>shift(-1);$('#right').onclick=()=>shift(1);
function updateShelf(){
 const b=editions.find(x=>x.id===state.last),res=$('#resume');
 if(b){res.hidden=false;res.textContent='续读《'+b.title+'》';res.onclick=()=>open(b,state[b.id]?.read??0,res)}
 for(let i=0;i<editions.length;i++)rack.children[i].querySelector('.saved').hidden=state[editions[i].id]?.mark==null;
}
function shelfTool(){
 const existing=$('#anchorage .my-view');
 if(!existing||$('#insideDeck'))return;
 const btn=tool(existing.textContent);btn.id='insideDeck';
 btn.onclick=()=>existing.click();$('.rfoot').append(btn)
}
function open(b,j,el,route=true){
 if(!b)return;
 book=b;pos=0;source=el||document.querySelector('[data-book="'+b.id+'"]');document.body.dataset.project=b.project;
 $('#title').textContent=b.title;$('#source').href='../project/'+b.project+'/index.html';dialog.style.setProperty('--leather',b.shade);
 toc.innerHTML='<svg aria-hidden="true" class="stamp" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5">'+icons[editions.indexOf(b)]+'</svg><small>大海火焰　／　'+b.role+'</small><h3>'+b.title+'</h3><p>'+b.lead+'</p>';
 b.pages.forEach((page,i)=>{const n=tool('');n.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b><span>'+page.label+'</span>';n.onclick=()=>turn(i);toc.append(n)});
 shelfTool();if(!dialog.open){dialog.showModal();$('#close').focus({preventScroll:true})}
 if(route)history.pushState({shelf:true},'',location.pathname+location.search+'#'+b.id+'/'+(+j+1));
 turn(j,true);
}
function turn(j,initial=false){
 if(!book)return;
 j=Math.max(0,Math.min(book.pages.length-1,Math.floor(+j)||0));
 if(j===pos&&!initial)return;
 const p=book.pages[j],back=j<pos;pos=j;
 flip?.cancel();leaf.replaceChildren();
 if(p.src){
  const b=tool('','art'),img=new Image(),cap=document.createElement('span');
  img.alt=p.label;img.src='../'+p.src;cap.textContent='放大阅读　⤢';img.onerror=()=>cap.textContent='原页未加载，可打开作品档案';b.append(img,cap);
  b.onclick=()=>{if(!img.naturalWidth)return;$('#zoom img').src=img.src;$('#zoom img').alt=img.alt;zoom.showModal();zoom.scrollTop=0};
  leaf.append(b)
 }else{
  const block=document.createElement('div');block.className='passage';block.innerHTML='<small>选读　／　'+book.role+'</small><h3>'+p.label+'</h3>';
  p.lines.forEach(t=>{let l=document.createElement('p');l.textContent=t;block.append(l)});leaf.append(block)
 }
 leaf.scrollTop=0;
 const buttons=[...toc.querySelectorAll('button')];buttons.forEach((b,i)=>b.setAttribute('aria-current',i===j));
 if(innerWidth<=850)toc.scrollLeft=buttons[j].offsetLeft-14;
 $('#where').textContent=(j+1)+' / '+book.pages.length;$('#previous').disabled=j===0;$('#next').disabled=j===book.pages.length-1;
 state[book.id]={...state[book.id],read:j};state.last=book.id;save();updateMark();
 const to='#'+book.id+'/'+(j+1);if(location.hash!==to)history.replaceState(history.state,'',location.pathname+location.search+to);
 if(animate&&initial&&$('.spread').animate){
   $('.spread').animate([{transform:'translateY(6%) scale(.89)',opacity:0.62},{transform:'translateY(0) scale(1)',opacity:1}],{duration:540,easing:'cubic-bezier(.2,.55,.34,1)'});
 }
 if(animate&&leaf.animate){
   flip=leaf.animate([{transform:'rotateY('+(initial?-92:back?36:-73)+'deg)',opacity:.4,filter:'brightness(.68)'},{transform:'rotateY(0)',opacity:1,filter:'brightness(1)'}],{duration:initial?600:435,easing:'cubic-bezier(.2,.55,.34,1)'});
 }
}
function updateMark(){
 let m=state[book.id]?.mark,b=$('#bookmark');b.textContent=m===pos?'移除书签':m!=null?'移动书签':'加入书签';b.setAttribute('aria-pressed',m===pos);
 [...toc.querySelectorAll('button')].forEach((el,i)=>el.querySelector('span').textContent=(m===i?'◆　':'')+book.pages[i].label)
}
$('#bookmark').onclick=()=>{const old=state[book.id].mark;state[book.id].mark=old===pos?null:pos;const ok=save();updateMark();say(!ok?'浏览器禁止保存，本次打开期间有效':old===pos?'已移除书签':'已在当前浏览器保存书签')};
function motionLabel(){$('#motion').textContent=animate?'关闭动效':'开启动效';$('#motion').setAttribute('aria-pressed',!animate)}
$('#motion').onclick=()=>{animate=!animate;if(!animate){flip?.cancel();$('.spread').getAnimations().forEach(x=>x.cancel())}motionLabel()};
function release(){if(zoom.open)zoom.close();dialog.close();document.body.dataset.project='shelf';book=null;updateShelf();source?.focus({preventScroll:true});source?.scrollIntoView({block:'nearest',inline:'nearest'})}
function shut(){if(history.state?.shelf){history.back()}else{history.replaceState(null,'',location.pathname+location.search);release()}}
function route(){const match=location.hash.match(/^#([\w-]+)(?:\/(\d+))?$/),b=editions.find(e=>e.id===match?.[1]);if(!b){if(dialog.open)release();return}if(b!==book)open(b,(+match[2]||1)-1,null,false);else turn((+match[2]||1)-1)}
window.addEventListener('hashchange',route);
$('#previous').onclick=()=>turn(pos-1);$('#next').onclick=()=>turn(pos+1);$('#close').onclick=shut;
dialog.oncancel=e=>{e.preventDefault();shut()};$('#shrink').onclick=()=>zoom.close();
document.addEventListener('keydown',e=>{if(zoom.open)return;let dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(!dir)return;e.preventDefault();if(book)turn(pos+dir);else shift(dir)});
let finger=null;leaf.addEventListener('touchstart',e=>{finger=e.touches[0]},{passive:true});
leaf.addEventListener('touchend',e=>{if(!finger)return;const a=e.changedTouches[0],dx=a.clientX-finger.clientX,dy=a.clientY-finger.clientY;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))turn(pos-Math.sign(dx));finger=null},{passive:true});
scroll();motionLabel();updateShelf();route();window.addEventListener('load',shelfTool);
})();
