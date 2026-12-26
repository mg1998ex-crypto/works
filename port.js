(()=>{
const map={index:'archive',archive:'cinema',film:'cinema',system:'personal-ai',demo:'apps',apps:'apps',games:'games',books:'books',music:'music',research:'archive/index.html?c=研究',talent:'project/talent'}
let view=map[location.hash.slice(1)]
if(typeof view==='string')location.replace(view+(view.includes('?')?'':'/index.html'))
addEventListener('DOMContentLoaded',()=>{
if(!window.ArchiveData)return
const d=window.ArchiveData,pics={jp:'listen',tech:'ai',film:'film',games:'games',novels:'wind',writing:'yuanyuan',design:'fashion',tools:'linggan',mind:'ice',venture:'campus'}
for(let el of document.querySelectorAll('.subjects'))el.innerHTML=Object.entries(pics).map(([k,img])=>`<a href="${k}.html"><img src="covers/${img}.jpg" alt="" loading="lazy"><b>${d.topics[k]}</b><span>${d.list.filter(i=>i.g===k&&!i.group).length} 项　↗</span></a>`).join('')
},{once:true})
const popup=document.querySelector('#library9')
document.querySelector('#menu').onclick=()=>popup.showModal()
popup.querySelector('button').onclick=()=>popup.close()
popup.onclick=e=>{if(e.target===popup)popup.close()}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
const port=document.querySelector('#harbour'),spread=document.querySelector('.spread')
function update(){port.style.setProperty('--p',Math.min(1,Math.max(0,scrollY/port.clientHeight)));spread.style.setProperty('--open',Math.max(0,Math.min(1,(innerHeight-spread.getBoundingClientRect().top)/(innerHeight*.47))))}
let ticking=false;function frame(){if(!ticking)requestAnimationFrame(()=>{ticking=false;update()});ticking=true}
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);update()
}
})()
