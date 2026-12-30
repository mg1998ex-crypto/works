(()=>{
const boot=document.currentScript,base=new URL('../',boot.src), id=boot.dataset.key;
let start;try{start=JSON.parse(sessionStorage.getItem('tideReturn'))}catch{}
let old=false;if(start?.to===location.pathname){try{const u=new URL(start.url);old=u.protocol===location.protocol&&u.host===location.host&&[base.pathname,base.pathname+'index.html'].includes(u.pathname)}catch{}}
const dock=document.createElement('div');dock.id='anchorage';
dock.style.cssText='position:fixed;right:14px;bottom:max(14px,env(safe-area-inset-bottom));z-index:3000;display:flex;align-items:center;padding:4px 7px;gap:4px;border:1px solid #c6a76e93;background:#071c30f2;box-shadow:0 4px 16px #00132533;border-radius:80px;line-height:1.4;max-width:94vw';
const btn=(label,where)=>{let el=document.createElement('a');el.href=where;el.style.cssText='display:inline-block;box-sizing:border-box;vertical-align:baseline;font:500 13px/1.4 "PingFang SC",sans-serif;color:#ffdfa6;text-decoration:none;padding:7px;white-space:nowrap;letter-spacing:1px;min-height:0;width:auto;height:auto;background:none;border:none';el.textContent=label;dock.append(el);return el};
const home=btn(old?'← 返回原处':'← 世界海图',old?start.url:new URL('index.html#map',base));
if(old)home.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&history.length>1){e.preventDefault();
 const dest=window.navigation?.entries?.().find(x=>x.key===start.key&&x.url===start.url);
 if(dest){window.navigation.traverseTo(dest.key).finished.catch(()=>location.assign(start.url));return}
 const steps=history.length-start.length;
 if(steps>=1&&steps<25){history.go(-steps);return}
 if(location.hash||history.length>=50){location.assign(start.url);return}
 history.back()}};
const locate=btn(id?'项目分支':'结构总图',new URL('index.html#'+(id?'piece/'+id:'atlas'),base));
locate.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button||!window.HTMLDialogElement)return;
 e.preventDefault();
 const root=document.createElement('dialog'),frame=document.createElement('iframe');
 root.id='atlasPortal';root.setAttribute('aria-label','当前位置与所属分支');
 root.style.cssText='position:fixed;inset:0;margin:0;padding:0;max-width:none;max-height:none;width:100%;height:100%;border:0;background:#031627;box-sizing:border-box;z-index:99999';
 frame.style.cssText='display:block;border:none;width:100%;height:100%;margin:0';frame.title='整站结构';frame.dataset.atlasFrame='true';
 const url=new URL(locate.href);
 if(old&&/^#leaf\/\d+$/.test(new URL(start.url).hash))url.hash=new URL(start.url).hash;
 url.search='?embedded=1';
 if(old&&start.via&&/^[0-9.]+$/.test(start.via))url.searchParams.set('via',start.via);
 if(old&&['works','ideas','projects'].includes(start.medium))url.searchParams.set('medium',start.medium);
 frame.src=url.href;
 document.querySelectorAll('audio,video').forEach(m=>m.pause());
 const finish=()=>{removeEventListener('message',relay);root.close();root.remove();locate.focus({preventScroll:true})};
 const relay=t=>{
  if(t.source!==frame.contentWindow||!t.data)return;
  if(t.data.type==='wake:exit')finish();
  if(t.data.type==='wake:work'&&typeof t.data.link==='string'){
   let go;try{go=new URL(t.data.link)}catch{return}
   if(go.protocol!==base.protocol||go.host!==base.host||!go.pathname.startsWith(base.pathname)||!go.pathname.endsWith('.html'))return;
   finish();if(go.href!==location.href)location.assign(go.href)
  }
 };
 addEventListener('message',relay);
 root.oncancel=ev=>{ev.preventDefault();finish()};
 root.append(frame);document.body.append(root);root.showModal();
 root.style.setProperty('display','block','important');root.style.setProperty('overflow','hidden','important');
 frame.style.cssText='position:absolute!important;inset:0!important;width:100%!important;height:100%!important;display:block!important;max-width:none!important;max-height:none!important;border:0!important;margin:0!important;padding:0!important;transform:none!important';
 frame.focus()
});
if(id&&['campus','shelf','music'].includes(id)&&!['shop','book','listen'].some(t=>location.pathname.endsWith('/'+t+'/index.html'))){
 const link=({campus:['进书店','shop'],shelf:['翻书','book'],music:['听歌','listen']})[id];btn(link[0],new URL(link[1]+'/index.html',base));
}
const hide=btn('⌄','#');hide.setAttribute('aria-label','收起或展开海图导航');hide.onclick=e=>{e.preventDefault();const now=home.style.display==='none';for(let a of dock.children)if(a!==hide&&!a.classList.contains('my-view'))a.style.display=now?'inline-block':'none';hide.textContent=now?'⌄':'✦ 海图';hide.setAttribute('aria-expanded',String(now))}
document.body.append(dock);
if(innerWidth<=680){
 document.body.style.paddingBottom='calc(65px + env(safe-area-inset-bottom))';dock.style.right='8px';
 home.textContent=old?'← 返回':'← 海图';
 for(const t of dock.children){t.style.fontSize='12px';t.style.padding='7px 5px';t.style.letterSpacing='0'}
}
document.querySelectorAll('a[href="../#map"]').forEach(a=>{a.href=home.href;if(old)a.onclick=home.onclick});
document.addEventListener('fullscreenchange',()=>{dock.style.visibility=document.fullscreenElement?'hidden':'visible'});
})();

;(()=>{
const dock=document.querySelector('#anchorage');if(!dock)return;
const rules=document.createElement('style');
rules.textContent='.micro.m-h3 .trial button[aria-pressed=true],.micro.m-h3 .trial button:hover,.micro.m-h3 .trial button:focus-visible{background:#ffdea2!important;color:#142236!important}.micro.m-h3 .trial button[aria-pressed=true] small{color:inherit!important}';
document.head.append(rules);
if(!['shop','listen','book'].some(s=>location.pathname.endsWith('/'+s+'/index.html'))){
 const tail=document.createElement('div');tail.style.cssText='height:73px;display:block;width:100%;pointer-events:none;background:#061a2b;flex-shrink:0';tail.setAttribute('aria-hidden','true');document.body.append(tail);document.body.style.paddingBottom='';
}
let id;
function anchor(){
 id=0;
 const controls=Array.from(document.querySelectorAll('a,button,input,select,textarea,summary,audio[controls],video[controls],[role=button]')).filter(x=>!dock.contains(x)&&!x.closest('[hidden],[inert]')).map(a=>a.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>innerHeight-250);
 const w=dock.offsetWidth,h=dock.offsetHeight;
 if(!w)return;
 let best=Infinity,spot;
 for(let dy of [14,72,132,192])for(let side of ['right','left']){
 let x=side==='right'?innerWidth-w-9:9,y=innerHeight-dy-h,score=dy*.22+(side==='left'?9:0);
 for(let r of controls){
 if(r.right<x-2||r.left>x+w+2||r.bottom<y-2||r.top>y+h+2)continue;
 const a=r.left+r.width/2,b=r.top+r.height/2;
 score+=(a>=x&&a<=x+w&&b>=y&&b<=y+h?2000:100);
 }
 if(score<best){best=score;spot={side,dy}}
 }
 dock.style.right=spot.side==='right'?'9px':'auto';dock.style.left=spot.side==='left'?'9px':'auto';dock.style.bottom=spot.dy+'px'
}
function update(){if(!id)id=requestAnimationFrame(anchor)}
window.addEventListener('load',update);window.addEventListener('resize',update);window.addEventListener('scroll',update,{passive:true});
if(window.ResizeObserver)new ResizeObserver(update).observe(document.body);update()
})();
