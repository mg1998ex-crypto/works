// A type is a second route to the original record. It never owns a copy.
window.makeProjectBrowser=({byId,h,hold,drawer,displayLinks})=>{
const book=window.ProjectShelves;
const icons={
 apps:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 music:'M8 17V5l12-3v13 M8 9l12-3 M8 17a3.3 2.6 0 1 1-6.6 0a3.3 2.6 0 1 1 6.6 0 M20 15a3.3 2.6 0 1 1-6.6 0a3.3 2.6 0 1 1 6.6 0',
 video:'M2 4h20v16H2z M2 8h20 M6 4l3 4 M12 4l3 4 M18 4l3 4 M10 11l5 3-5 3z',
 novels:'M2 4Q7 3 12 6Q17 3 22 4v15q-6-1-10 2-4-3-10-2z M12 6v15 M5 8l4 1 M15 9l4-1 M5 12l4 1 M15 13l4-1',
 books:'M4 20L7 12 17 2 22 7 12 17z M7 12l5 5 M14 5l5 5 M3 22h19',
 games:'M5 7Q12 5 19 7C22 9 24 22 20 20l-4-4H8l-4 4C0 22 2 9 5 7z M6 11h4 M8 9v4 M15 12h.2 M18 10h.2',
 websites:'M2 4h20v16H2z M2 8h20 M5 6h.1 M8 6h.1 M9 11l-3 3 3 3 M15 11l3 3-3 3',
 systems:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3 M15 2v3 M9 19v3 M15 19v3 M2 9h3 M2 15h3 M19 9h3 M19 15h3',
 design:'M7 3l-5 4 3 5 2-1v10h10V11l2 1 3-5-5-4C15 8 9 8 7 3z M7 3l3 10h4l3-10',
 ventures:'M4 11v10h16V11 M2 9l3-6h14l3 6q-2 5-5 1-2 4-5 0-2 4-5 0-3 4-5-1z M10 21v-7h4v7',
 learning:'M2 8l10-5 10 5-10 5z M6 11v6q6 4 12 0v-6 M22 9v9',
 research:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0z M15 15l7 7 M7 10h6 M10 7v6'
};
const glyph=(id)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[id]||icons.apps}"/></svg>`;
const art={apps:'sea/shelf.webp',music:'covers/music.jpg',video:'media/film.jpg',novels:'sea/library.webp',books:'covers/oracle.jpg',games:'media/fold.webp',websites:'sea/bow.webp',systems:'media/system.webp',design:'covers/fashion.jpg',ventures:'sea/shop.webp',learning:'covers/eq.jpg',research:'covers/radar.jpg'};
const intros={apps:'日语学习、创意与旅行',music:'歌曲、歌词与写歌实验',video:'动画、歌曲 MV 与短片',novels:'科幻、悬疑、奇幻与短篇',books:'书稿、词典与随笔',games:'实机录像与玩法构想',websites:'作品站与互动网页',systems:'个人 AI、模型与工作流',design:'穿搭、漫画、界面与标志',ventures:'文化体验书店与经营计划',learning:'日语纸卡、情商训练与课程',research:'学习方式、天赋与行为观察'};
const titles={campus:'文化体验书店 · 微型大学区',linggan:'灵感 App', 'listen-pair':'大家的日语双语听读'};
const brief={kanji:'在例词中切换汉字读音',cards:'三套词库与词卡练习',verbs:'动词词形与朗读',train:'动词、形容词活用练习',listen:'离线听词与例句复听','listen-pair':'双语听读网页原型 · 仅项目介绍',linggan:'打开独立的灵感记录工具',travel:'旅行计划与行程整理',newsreader:'产品设计稿 · 尚未开发',campus:'进入三维店堂，走近书架与讨论桌',music:'进入唱片室，选择已有试听片段'};
const modes={projects:'项目分类',works:'成果库',ideas:'灵感库'};
const label=id=>titles[id]||byId[id]?.n||id;
const match=(x,m)=>!!x&&(m==='projects'||(m==='works'?x.isWork:x.isIdea));
const where=new Map();
for(const c of book) for(const g of c.groups)for(const id of g.ids)where.set(id,{c,g});
const norm=t=>t==='all'?'projects':t==='cabin'?'projects/apps':t;
const isType=t=>Object.hasOwn(modes,norm(t).split('/')[0]);
function path(id,m='projects'){
 const here=where.get(id);
 if(!here)return [];
 if(!Object.hasOwn(modes,m)||!match(byId[id],m))m='projects';
 const {c,g}=here;
 return [[m,modes[m]],[m+'/'+c.id,c.name],[m+'/'+c.id+'/'+g.id,g.name]];
}
const modesSwitch=m=>'<div class="modesSwitch">'+Object.entries(modes).map(([key,name])=>`<a href="#${key}" ${key===m?'aria-current="page"':''}>${name}</a>`).join('')+'</div>';
const count=c=>c.groups.reduce((a,g)=>a+g.ids.length,0);
const short=s=>Array.from(s||'').length>29?Array.from(s).slice(0,28).join('')+'…':s;
function front(t){
 const [m,u,v]=norm(t).split('/');
 const cats=book.map(c=>({...c,groups:c.groups.map(g=>({...g,ids:g.ids.filter(id=>match(byId[id],m))})).filter(g=>g.ids.length)})).filter(count);
 const c=cats.find(c=>c.id===u),g=c?.groups.find(g=>g.id===v);
 const start=modes[m],total=cats.reduce((a,b)=>a+count(b),0);
 const page=g?.name||c?.name||start;
 const ancestors=[[m,start],...(c?[[m+'/'+c.id,c.name]]:[]),...(g?[[m+'/'+c.id+'/'+g.id,g.name]]:[])];
 const trail=`<div class="modecrumb" aria-label="浏览路径"><a href="#sail">大海火焰</a>${ancestors.map(([key,name],j)=>`<i>›</i>${j===ancestors.length-1?`<strong>${h(name)}</strong>`:`<a href="#${key}">${h(name)}</a>`}`).join('')}</div>`;
 const root=`<div class="rose"><i class="degree"></i><i class="sparks"></i>${c?`<img alt="" src="${art[c.id]||'sea/bow.webp'}">`:'<img alt="" class="flag" src="mark.svg">'}<div class="roseText"><h2>${h(page)}</h2><span>${g?g.ids.length+' 个项目':c?c.groups.length+' 组 · '+count(c)+' 个项目':cats.length+' 类 · '+total+' 个项目'}</span></div></div>`;
 function link({to,title,sub,tag,icon='',pic='',i=0,k='',id=''}){
  return `<a class="twign ${k}" href="${h(to)}" style="--j:${i}" ${id?'data-project="'+h(id)+'"':''}><i class="joint"></i><span class="typeGem">${pic?`<img loading="lazy" alt="" src="${h(pic)}">`:icon}</span><span class="twigname"><b>${h(title)}</b>${sub?`<small>${h(sub)}</small>`:''}</span><span class="twigmeta">${h(tag)}<i>›</i></span></a>`
 }
 let tree='',quick='';
 if(!c){
  const roots=cats.map((x,i)=>link({to:'#'+m+'/'+x.id,title:x.name,sub:m==='projects'?intros[x.id]:x.groups.map(w=>w.name).slice(0,2).join(' / '),icon:glyph(x.id),tag:count(x),i:i%6,k:'broad'}));
  const middle=Math.ceil(roots.length/2);
  tree=`<div class="arm west">${roots.slice(0,middle).join('')}</div>${root}<div class="arm east">${roots.slice(middle).join('')}</div>`;
 }else{
  const trailLink=m+'/'+c.id;
  const rows=g?g.ids.map((id,i)=>{
   const x=byId[id],tag=x.stage||x.s||x.kind;
   return link({to:'#piece/'+id,title:label(id),sub:brief[id]||short(x.l||x.note||''),pic:x.img,icon:glyph(c.id),tag,i,id,k:'end'});
  }):c.groups.map((z,i)=>link({to:'#'+trailLink+'/'+z.id,title:z.name,sub:short(z.ids.map(label).join('、')),icon:`<b>${String(i+1).padStart(2,'0')}</b>`,tag:z.ids.length+' 项',i,k:'group'}));
  const extra=({music:['listen/index.html','进入唱片室'],ventures:['shop/index.html','逛文化体验书店'],video:['cinema/index.html','进入放映室'],books:['book/index.html','翻开作品集']})[c.id];
  if(!g&&m==='projects'&&extra)quick=`<a class="to-experience" href="${extra[0]}">${extra[1]}　↗</a>`;
  tree=`<div class="origin">${root}${quick}<a class="typeup" href="#${g?trailLink:m}">↑　回到${h(g?c.name:start)}</a></div><div class="arm east">${rows.join('')}</div>`
 }
 return `<section class="browsing"><div class="modebar">${trail}${c?'<a class="magnifier" href="#find">搜索项目　⌕</a>':modesSwitch(m)}</div><div class="branching ${c?'inBranch':'atRoot'}" data-id="${c?.id||'root'}" data-mode="${m}"><svg class="loom" aria-hidden="true"></svg>${tree}</div></section>`;
}
let watcher;
function layout(){
 const box=hold.querySelector('.branching');if(!box)return;
 const rose=box.querySelector('.rose'),a=box.getBoundingClientRect(),r=rose.getBoundingClientRect();
 const compact=innerWidth<=800, port=box.querySelector('.loom');
 const orig=box.querySelector('.origin')?.getBoundingClientRect()||r;
 const [x,y]=compact?[18,orig.bottom-a.top-5]:[r.left-a.left+r.width/2,r.top-a.top+r.height/2];
 const paths=[...box.querySelectorAll('.joint')].map((el,i)=>{
  const b=el.getBoundingClientRect(), xx=b.x-a.x+b.width/2,yy=b.y-a.y+b.height/2;
  const left=xx<x,dx=left?-1:1;
  const x0=x+dx*r.width*.5, d=xx-x0;
  const p=compact?`M${x} ${y} V${yy-8} Q${x} ${yy} ${x+10} ${yy} H${xx}`:`M${x0} ${y} C${x0+.55*d} ${y},${xx-.51*d} ${yy},${xx} ${yy}`;
  return `<path pathLength="1" d="${p}" style="--t:${i%6*44}ms"/>`
 });
 port.innerHTML=paths.join('');
}
function mount(t){
 watcher?.disconnect();drawer.classList.toggle('isBrowse',isType(t));
 if(!isType(t))return;
 drawer.classList.add('isAtlas');
 hold.querySelector('.topline').classList.add('graphbar');
 hold.querySelector('.topline a').insertAdjacentHTML('beforebegin','<a class="atlas-title" href="#atlas">结构总图</a>');
 const a=hold.querySelector('.branching');
 if(!a)return;
 window.TideJourney?.branch(a,t,{byId,book,path,label});layout();if(window.ResizeObserver){watcher=new ResizeObserver(layout);watcher.observe(a);watcher.observe(a.querySelector('.east'))}
}
return {front,mount,path,isType,norm,label};
};

