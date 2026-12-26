(()=>{
const $=x=>document.getElementById(x),D=window.ArchiveData,all=D.list,by=Object.fromEntries(all.map(x=>[x.id,x])),f=new URL(location.href).searchParams
const g=f.get('topic')
if(g&&Object.hasOwn(D.topics,g)&&f.size===1){location.replace(new URL(g+'.html',document.baseURI).href);return}
const q=$('lookup'),esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=t=>t.normalize('NFKC').toLowerCase().replace(/[丶·、，,。/\s「」《》：_—-]/g,'').replaceAll('软体','app').replaceAll('软件','app').replaceAll('应用程序','app').replaceAll('看实录','看视频').replaceAll('日文','日语').replaceAll('甲骨文字典','甲骨文词典').replaceAll('样章','试读').replaceAll('能看视频','看视频').replaceAll('能试听','试听').replaceAll('能试读','试读').replaceAll('能体验','互动')
const lin=all.map(x=>({...x,parent:x.id})),works=D.works.map((r,i)=>({...by[r.orig],...r,parent:r.orig,id:'item'+i,group:false,a:r.l,stage:by[r.orig].stage}))
const labels={all:'全部项目',works:'具体成果',ideas:'灵感与探索',years:'成长时间轴'},titles={all:'按项目和作品查找',works:'按曲目、视频、穿搭或样章查找',ideas:'构想、原型和正在尝试的事',years:'按有据可查的版本、资料月份排列'}
let mode=Object.hasOwn(labels,f.get('view'))?f.get('view'):'all'
const inputs={g:['所有领域',Object.keys(D.topics)],kind:['成果形式',[...new Set([...lin,...works].map(x=>x.kind))]],skill:['相关能力',[...new Set(lin.map(x=>x.skill))]],stage:['当前进度',[...new Set(lin.map(x=>x.stage))]],date:['资料月份',[...new Set(lin.map(x=>x.date).filter(Boolean))].sort().reverse()]}
let action=f.get('action')||'',compact=f.get('list')==='1'
$('picks').innerHTML=Object.entries(inputs).map(([k,[label,options]])=>`<select aria-label="${label}" id="${k}"><option value="">${label}</option>${options.map(v=>`<option value="${v}">${k==='g'?D.topics[v]:v}</option>`).join('')}</select>`).join('')
q.value=q.value||f.get('q')||f.get('c')||''
for(let k in inputs){$(k).value=f.get(k)||(k==='g'?g||'':'');$(k).onchange=()=>paint()}
function sync(){
 const u=new URL(location.href)
 u.search='';u.hash=''
 for(let key of Object.keys(inputs))if($(key).value)u.searchParams.set(key,$(key).value)
 if(action)u.searchParams.set('action',action)
 if(q.value)u.searchParams.set('q',q.value)
 if(mode!='all')u.searchParams.set('view',mode)
 if(compact)u.searchParams.set('list',1)
 try{history.replaceState({},'',u)}catch{}
}
function why(t){
 if(action==='试听'&&!t.orig)return false
 if(Object.keys(inputs).some(k=>$(k).value&&$(k).value!==t[k])||action&&!t.action.includes(action))return false
 if(mode==='ideas'&&!['构想','实验','原型','创作中','暂停'].includes(t.stage))return false
 if(mode==='years'&&!t.date)return false
 let text=norm(q.value.trim())
 if(!text)return t.l
 if(text==='完稿待改')return t.g==='novels'&&t.stage==='待审改'?'手稿 · '+t.s:false
 if(text==='灵感')return ['linggan','bookplans'].includes(t.parent)?t.l:false
 if(text==='游戏试玩')return ['town','light','fold'].includes(t.parent)?t.l:false
 if(text==='看视频'||text==='互动'||text==='练习')return t.action.includes(text)?t.l:false
 let pairs=[['题名',t.n],['关联词',t.tags],['可体验',t.action.join(' ')],['主题',D.topics[t.g]],['进度',t.stage+' '+t.s],['形式',t.kind+' '+t.skill],['成果',t.l],['内容',t.a]]
 let hits=pairs.find(([a,b])=>norm(b).includes(text))
 if(text==='日语app'||text==='日语应用')return t.kind==='应用'&&t.g==='jp'?'日语学习 · 应用':false
 if(text==='试读'||text==='试听')return t.action.includes(text)?text+' · '+t.l:false
 if(hits)return hits[0]+' · '+(hits[0]==='内容'?t.a:hits[0]==='关联词'?t.tags:t.l)
 const words=q.value.trim().split(/\s+/).filter(Boolean)
 return words.length>1&&words.every(w=>norm(pairs.map(a=>a[1]).join(' ')).includes(norm(w)))?'多条件匹配 · '+t.l:false
}
const btns=[...document.querySelectorAll('[data-view]')]
function paint(first=false){
 document.querySelector('h1').textContent=labels[mode]
 document.querySelector('.intro small').textContent=titles[mode]
 btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===mode))
 $('choices').innerHTML=['练习','试读','看视频','试听','互动'].map(v=>`<button data-act="${v}" aria-pressed="${v===action}">${v}</button>`).join('')+Object.keys(inputs).filter(k=>$(k).value).map(k=>`<button data-cancel="${k}">${$(k).selectedOptions[0].text} ×</button>`).join('')
 let results=(mode==='works'||mode==='all'&&action==='试听'?works:lin).map(x=>[x,why(x)]).filter(x=>x[1])
 if(mode==='all'&&q.value.trim()&&action!=='试听'){
 const e=works.filter(x=>x.id&&x.orig&&['music','film','fashion'].includes(x.orig)).map(x=>[x,why(x)]).filter(x=>x[1])
 if(e.length)results.push(...e)
 if(['试听','试读'].includes(norm(q.value.trim())))results=results.filter(([x])=>!x.group)
 results.sort(([x],[y])=>Number(norm(y.n)===norm(q.value))-Number(norm(x.n)===norm(q.value)))
 }
 if(mode==='years')results.sort((a,b)=>b[0].date.localeCompare(a[0].date))
 if(!first)sync()
 $('matches').className=compact?'list9':'grid9'
 $('style').textContent=compact?'⊞　图像':'☷　列表'
 let agg=results.filter(([x])=>x.group).length,subs=results.filter(([x])=>x.orig).length
 $('tally').textContent=mode==='works'||subs===results.length&&subs>0?subs+' 条可定位成果':`${results.length-agg-subs} 个条目${agg?' · '+agg+' 个合集':''}${subs?' · '+subs+' 条成果':''}`
 let ts=''
 $('matches').classList.toggle('time9',mode==='years')
 const months=[...new Set(results.map(([x])=>x.date).filter(Boolean))]
 const focusMonth={'2026-12':'把日语练习装进口袋','2026-11':'把故事写成长篇','2026-10':'从书稿走向应用','2026-09':'整理文字与纸卡','2026-08':'为日常工作留下记录','2026-07':'从问题和想法开始'}
 $('assoc').innerHTML=['日语app','日语应用'].includes(norm(q.value))?'<a href="archive/index.html?q=纸质配套">另看日语纸质配套 ↗</a>':mode==='years'?'<span>按留存资料的月份排列，未注明月份的作品可在全部项目中查看。</span>':''
 $('matches').innerHTML=results.map(([x,why],i)=>{
 let label=''
 if(mode==='years'&&x.date!==ts){ts=x.date;label=`<h2 class="month" id="date-${ts}"><small>${focusMonth[ts]&&!q.value&&!action&&!Object.keys(inputs).some(k=>$(k).value)?focusMonth[ts]:"资料月份"}</small>${ts.replace('-',' 年 ')} 月</h2>`}
 const outside=x.link.startsWith('https://')
 return label+`<a class="tile9" data-ref="${x.id}" href="${esc(x.link)}" ${outside?'target="_blank" rel="noopener"':''}><div class="thumb9"><img alt="" src="${x.img}" loading="${i<6?'eager':'lazy'}"></div><div><small>${x.orig?x.kind:D.topics[x.g]}　 /　 ${x.group?'合集':x.orig?x.l:x.s}</small><h3>${esc(x.n)} ${outside?'↗':''}</h3><p>${esc(mode==='years'&&!q.value?x.a:x.orig&&why===x.l?(x.orig==='film'?'在 B 站看原作 ↗':x.orig==='fashion'?'打开此套搭配':x.orig==='music'?x.action.length?'进入单曲试听':'查看创作记录':x.n):why)}</p></div></a>`
 }).join('')||'<p class="empty">没有找到对应条目。试试减少一个条件，或切换到「具体成果」查找。<button id="again">清除所有条件</button></p>'
 if($('again'))$('again').onclick=reset
 $('monthNav').innerHTML=mode==='years'&&months.length>1?months.map(m=>`<button data-month="${m}">${+m.slice(-2)} 月</button>`).join(''):''
 $('monthNav').onclick=e=>{let m=e.target.dataset.month;if(m){let row=$('date-'+m);row.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});row.tabIndex=-1;row.focus({preventScroll:true})}}
}
function reset(){for(let k in inputs)$(k).value='';action=q.value='';paint()}
btns.forEach(b=>b.onclick=()=>{mode=b.dataset.view;paint()})
$('choices').onclick=e=>{let {act,cancel}=e.target.dataset;if(act)action=act===action?'':act;else if(cancel)$(cancel).value='';else return;paint()}
$('style').onclick=()=>{compact=!compact;paint()}
$('reset').onclick=reset;q.oninput=()=>paint()
$('matches').addEventListener('click',e=>{let link=e.target.closest('a');if(!link||link.target==='_blank')return
 const u=new URL(location.href);u.searchParams.set('at',link.dataset.ref);u.searchParams.set('offset',Math.round(link.getBoundingClientRect().top))
 try{history.replaceState({point:scrollY,ref:link.dataset.ref},'',u)}catch{}
 try{sessionStorage.setItem('arc9',JSON.stringify({link:new URL(link.href).pathname,href:location.href}))}catch{}})
paint(true)
const at=f.get('at')
if(at&&/^[\da-z-]+$/.test(at)){
 history.scrollRestoration='manual'
 function restore(){let tile=document.querySelector('[data-ref="'+at+'"]');if(!tile)return
 let y=Number(f.get('offset'));if(!Number.isFinite(y)||y>innerHeight-70||y< -80)y=110
 scrollBy({top:tile.getBoundingClientRect().top-y,behavior:'instant'});tile.focus({preventScroll:true})}
 requestAnimationFrame(restore);addEventListener('load',()=>requestAnimationFrame(restore),{once:true})
}
})()
