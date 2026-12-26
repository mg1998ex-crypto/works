// Save only the last visit inside this tab and this edition. Never persist a robot name.
(()=>{
const key=location.pathname.split('/').pop().replace('.html','')
const config={tech:['query','progress'],mind:['query','progress'],tools:['query','progress'],film:['q','stage'],games:['q','stage'],writing:['query','stageFilter'],design:['query','stageFilter'],jp:['query','stageFilter'],novels:['search','progress'],venture:['q','state']}[key]
if(!config)return
const name='works:visit:'+location.pathname
const $=s=>document.querySelector(s)
const read=()=>{try{return JSON.parse(sessionStorage.getItem(name))}catch{return null}}
const requested=new URLSearchParams(location.search).get('resume')
const back=performance.getEntriesByType('navigation')[0]?.type==='back_forward'
const special={'personal-ai':'ai',linggan:'linggan',books:'shelf',fashion:'fashion',eq:'eq',music:'music',cinema:'film',games:'games'}
const associated=(id)=>Array.from(document.links).filter(link=>['project','work'].some(root=>link.pathname.endsWith('/'+root+'/'+id+'/index.html'))||special[link.pathname.split('/').at(-2)]===id)
let readerOrigin
document.addEventListener('click',e=>{
 const trigger=e.target.closest('button[data-read],button[data-clue]')
 if(trigger)readerOrigin=trigger
 const link=e.target.closest('a[href]')
 if(!link||e.button>0||e.altKey)return
 const url=new URL(link.href),id=url.pathname.match(/\/(?:project|work)\/([a-z0-9-]+)\/(?:index\.html)?$/)?.[1]||special[url.pathname.split('/').at(-2)]
 if(!id)return
 const fields=config.map(t=>document.getElementById(t)?.value||'')
 const origin=link.closest('dialog')?readerOrigin:link
 const visit={id,fields,anchor:!!link.dataset.project,y:origin?.getBoundingClientRect().top??0,
   index:associated(id).indexOf(link),fromDialog:!!link.closest('dialog'),
   trigger:readerOrigin?.id,read:readerOrigin?.dataset.read,
   source:origin?.closest('section')?.id,
   book:$('.volume[aria-pressed=true]')?.dataset.book,story:$('.titleTab[aria-pressed=true]')?.dataset.story,
   opened:[...document.querySelectorAll('details[data-id][open]')].map(a=>a.dataset.id),
   state:window.sampleState?.capture?.()}
 try{sessionStorage.setItem(name,JSON.stringify(visit))}catch{}
 try{history.replaceState({...history.state,visit},'')}catch{}
},true)
const dest=back?history.state?.visit:read()
const id=back&&dest?dest.id:requested
if(!id||!/^[a-z0-9-]+$/.test(id))return
const known=dest?.id===id
if(back&&known)history.scrollRestoration='manual'
addEventListener('load',()=>{
 if(known){
  config.forEach((field,i)=>{
   const el=document.getElementById(field)
   if(el&&el.value!==dest.fields[i]){
     el.value=dest.fields[i];el.dispatchEvent(new Event(i?'change':'input',{bubbles:true}))
   }
  })
  if(dest.state)window.sampleState?.restore?.(dest.state)
  for(const d of document.querySelectorAll('details[data-id]'))if(dest.opened.includes(d.dataset.id))d.open=true
  if(dest.book)Array.from(document.querySelectorAll('.volume')).find(a=>a.dataset.book===dest.book)?.click()
  if(dest.story==='1')$('.titleTab[data-story="1"]')?.click()
 }
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   let entry=$('a[data-project="'+id+'"]')
   if(known&&!dest.anchor){
    const picked=associated(id)[dest.index]
    if(dest.fromDialog){
      const section=document.getElementById(dest.source)
      const trigger=document.getElementById(dest.trigger)
      const fromPage=section&&Array.from(section.querySelectorAll('[data-read]')).find(b=>b.dataset.read===dest.read)
      entry=(trigger?.matches('button')?trigger:fromPage)||entry
    }else if(picked&&!picked.closest('dialog'))entry=picked
   }
   if(!entry)return
   const fold=entry.closest('details');if(fold)fold.open=true
   if(!entry.getClientRects().length)return
   const y=known?Math.min(Math.max(76,dest.y),innerHeight*.73):innerHeight*.32
   scrollTo({top:entry.getBoundingClientRect().top+scrollY-y,behavior:'instant'})
   entry.focus({preventScroll:true})
   if(back)history.scrollRestoration='auto'
 }))
},{once:true})
})()
document.addEventListener('play',event=>{
 if(!event.target.matches('audio,video'))return
 document.querySelectorAll('audio,video').forEach(el=>{if(el!==event.target&&!el.paused)el.pause()})
},true)
