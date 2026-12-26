(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const toggle=(cls,idx)=>all(cls).forEach((b,i)=>b.setAttribute("aria-pressed",i===idx))
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function drift(){document.body.style.setProperty('--drift',reduced?0.85:Math.min(1,scrollY/innerHeight))}
drift();window.addEventListener('scroll',drift,{passive:true})
const reveal=()=>$('#after').scrollIntoView({behavior:reduced?'instant':'smooth'})
if($('#unlock'))$('#unlock').onclick=()=>{$('#unlock').setAttribute('aria-expanded',String(!document.body.classList.contains('opened')));$('#unlock').textContent=document.body.classList.toggle('opened')?'合上舱门　−':'打开舱门　＋'}
if($('#loc')){
 let locate=()=>{let n=+$('#loc').value,j=[70,146,222,298,365].findIndex(v=>v>=n);$('#part').textContent='第'+'一二三四五'[j]+'部\n'+n+' / 365';all('.dial path').forEach((p,i)=>{p.classList.toggle('active',+p.dataset.group===j);p.style.stroke=i===n-1?'#ff5634':'';p.style.strokeWidth=i===n-1?6:''});toggle('.cuts button',j)}
 $('#loc').oninput=locate;locate();all('.cuts button').forEach(b=>b.onclick=()=>{$('#loc').value=b.dataset.ch;locate();window.scrollTo({top:0,behavior:reduced?'instant':'smooth'})})
}
if($('.mirror'))all('.mirror button').forEach((b,i)=>b.onclick=()=>{toggle('.mirror button',i);document.body.dataset.side=i;$('output').textContent=i?'我知道答案，却不能说出未来。':'我可以问十年后的自己一个问题。'})
if($('.read')){$('.read').onclick=reveal;$('#font').onclick=()=>{let on=$('#font').textContent==='放大字号';$('#font').textContent=on?'恢复字号':'放大字号';$('article').style.fontSize=on?'1.25em':''}}
if($('#lamp'))$('#lamp').onclick=()=>$('#lamp').textContent=document.body.classList.toggle('lit')?'熄灭港灯':'点亮港灯'
all('[data-paper]').forEach((b,i)=>b.onclick=()=>{toggle('[data-paper]',i);$('#picked').textContent='第 '+(i+1)+' 张 · 《'+b.lastChild.textContent+'》　试稿存档'})
all('[data-question]').forEach((b,i)=>b.onclick=()=>{toggle('[data-question]',i);$('#idea').textContent=b.lastChild.textContent;$('#ideaInfo').textContent=i===8?'这一条设定已经延伸成作品，有细纲与首章试稿。':'这条设想保留在灵感档案中。另一个设问「神明是炼出来的」已写出首章。';reveal()})
})()
