(()=>{
 let old
 try{old=JSON.parse(sessionStorage.getItem('arc9'))}catch{}
 if(!old||location.pathname!==old.link)return
 const u=new URL(old.href),safe=new URL('archive/index.html',document.currentScript.src)
 if(document.referrer&&new URL(document.referrer).pathname!==safe.pathname&&new URL(document.referrer).pathname!==location.pathname)return
 if(u.origin!==safe.origin||u.pathname!==safe.pathname||u.protocol!==safe.protocol||u.username||u.password)return
 const target=[...document.querySelectorAll('a[href]')].find(x=>x.href===safe.href)
 for(let l of document.querySelectorAll('.toall,#returnFull')){l.href=u.href;l.setAttribute('aria-label','返回检索');l.textContent='← 返回检索'}
 if(!target)return
 target.href=u.href;target.textContent='返回检索 ↩'
})()
