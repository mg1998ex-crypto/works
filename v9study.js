(()=>{
const one=x=>document.querySelector(x),all=x=>Array.from(document.querySelectorAll(x)), body=document.body,id=body.dataset.id,out=one('output');
function choose(items,fn,i=0){
 const set=k=>{items.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));fn(k,items[k])};
 items.forEach((b,j)=>b.addEventListener('click',()=>set(j)));set(i)
}
const buttons=all('button[aria-pressed]');
if(id==='tree')choose(buttons,k=>{
 all('.part').forEach((g,j)=>g.classList.toggle('active',j===k));
 out.textContent=['如果没人知道这件事，我最想保留的是什么？','我希望谁在什么时候，做出怎样的回应？','事情刚发生时，我最先注意到了哪一种感受？'][k]
});
if(id==='ddc'){
 const list=all('input'),update=()=>{
  const n=list.filter(b=>b.checked).length,next=list.find(b=>!b.checked);
  one('.stamp').textContent=n+' / 4';out.textContent=next?'下一步　'+next.parentNode.textContent:'合上笔记，试试能否凭记忆复述。';
 };
 list.forEach(b=>b.onchange=update);update();
}
if(id==='kong'){
 const tags=all('.tickets i');tags.forEach((e,j)=>e.style.setProperty('--delay',((j%10)*24+Math.floor(j/10)*27)+'ms'));
 choose(buttons,k=>{
 const n=[1,3,5][k];tags.forEach((b,j)=>b.classList.toggle('omit',(j+1)%n!==0));out.textContent='入选 '+(60/n)+' 条　／　略过 '+(60-60/n)+' 条';
 })
}
if(id==='zero'){
 const range=one('#marker');one('.matrix').innerHTML='<i></i>'.repeat(1141);
 const points=all('.matrix i');let previous=0;
 range.oninput=()=>{
 const n=+range.value;out.textContent=String(n).padStart(4,'0')+' / 1141';
 if(previous)points[previous-1].classList.remove('current');
 for(let i=Math.min(n,previous);i<Math.max(n,previous);i++)points[i].classList.toggle('selected',i<n);
 points[n-1].classList.add('current');previous=n;
 };range.oninput()
}
if(id==='news')choose(buttons,k=>{
 one('.sun').style.setProperty('--rise',k*-32+'px');
 out.replaceChildren();const title=document.createElement('b');title.textContent=['暂存待查','保留出处','补充实测'][k];
 const text=document.createElement('p');text.textContent=['一句转述还缺少版本、时间和来源。先留在待查列表，等找到发布说明再整理。','标明原作者、发布日期和具体版本。把发布者声称的变化，单独写成摘记。','把实际运行的环境、方法和结果写进另一栏。对照原文，说明还有哪些变化没试到。'][k];
 out.append(title,text);
});
if(id==='drive'){
 let k=0,revealed=false;const reveal=one('#reveal');
 function show(){
 out.textContent=revealed?['哪两句提示听起来最像？写下它们的区别，再拿学习笔记核对。','在哪个位置最容易忘掉下一段？先画出自己的记忆，再对照原有记录。'][k]:['回想一对容易混淆的提示。','试着连起两处熟悉的路标。'][k];
 reveal.textContent=revealed?'收起复习问题':'揭开复习问题';
 reveal.setAttribute('aria-expanded',revealed);
 }
 reveal.onclick=()=>{revealed=!revealed;show()};
 choose(buttons,i=>{k=i;revealed=false;body.classList.toggle('route',i===1);show()});
}
if(id==='notes8'){
 const list=all('.rulings button'),search=one('#filter');
 choose(list,(i,b)=>{one('.ribbon strong').textContent=b.lastChild.textContent;one('.ribbon small').textContent=b.dataset.topic},4);
 search.oninput=()=>{
 const q=search.value.trim();list.forEach(b=>b.hidden=!(b.textContent+b.dataset.topic).includes(q));const found=list.filter(b=>!b.hidden);
 out.textContent=found.length?'找到 '+found.length+' 则':'没有匹配的题名，试试“写作”。';one('.ribbon').hidden=!found.length;
 if(found.length&&!found.some(b=>b.matches('[aria-pressed=true]')))found[0].click()
 };search.oninput()
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('appeared');observer.unobserve(e.target)}}));
 all('main>section+section, .line, .limit, .ribbon, footer').forEach(el=>observer.observe(el));
 if(id==='news'||id==='tree'){
 let pending=false;function repaint(){body.style.setProperty('--offset',Math.min(86,window.scrollY*.14)+'px');pending=false}
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(repaint)}},{passive:true});repaint()
 }
}
})();
