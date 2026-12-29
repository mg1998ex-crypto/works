(()=>{
'use strict';
function setup(){
 const k=document.body.dataset.id,stage=document.querySelector('#fExtra'),root=document.querySelector('.reel9');
 if(!root||!stage||root.dataset.enhanced||!['short','sword','songlab','essay','culturelab','life','animate'].includes(k))return;
 root.dataset.enhanced=k;root.classList.add('vTail');
 const head=root.querySelector('.take9'),result=root.querySelector('.result9'),cue=root.querySelector('.cue9'),board=document.createElement('div');
 board.className='vBoard';root.insertBefore(board,result);
 const get=s=>board.querySelector(s),many=s=>[...board.querySelectorAll(s)],orig=s=>stage.querySelector(s);
 const svg=(v,content)=>'<svg viewBox="'+v+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+content+'</svg>';
 const btn=(i,name,content)=>'<button type="button" data-v="'+i+'" aria-label="'+name+'">'+(content||name)+'</button>';
 const tag=(text)=>'<div class="vTag">'+text+'</div>';
 const jolt=el=>{if(el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.5,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:260})};
 const keys=()=>many('[data-v]');
 const choose=i=>{for(const n of keys())n.setAttribute('aria-pressed',Number(n.dataset.v)===i)};
 const relay=i=>orig('[data-index="'+i+'"]')?.click();
 const input=v=>{const old=orig('input');old.value=v;old.dispatchEvent(new Event('input',{bubbles:true}))};
 let sync=()=>{},onClick=relay;
 if(k==='short'){
  const shots=['人物在暗处','抬头看向远处','灯亮，留出剪点'];
  const panel=i=>svg('0 0 300 163','<rect width="300" height="163" fill="'+['#0d1726','#1c314c','#254062'][i]+'" stroke="none"/><path d="M0 119L48 68 74 90 131 51 186 110 257 71 300 114V163H0Z" fill="#142337" stroke="none"/><path d="M0 121Q140 96 300 124V163H0Z" fill="#08111c" stroke="none"/><path d="M241 111V58h-12" stroke="#a2b5c8"/><circle cx="226" cy="61" r="6" fill="'+(i===2?'#ffdf91':'#788b95')+'" stroke="none"/>'+(i===2?'<circle cx="226" cy="61" r="30" fill="#ffe3a0" opacity=".2" stroke="none"/><path d="M170 135h61m-45 7h26" stroke="#ffd98e"/>':'')+'<g transform="translate(75 108) rotate('+[10,-10,-21][i]+')"><path d="M-30 66V8Q-11-9 12 0L30 67" fill="#050b15" stroke="#526a85"/><path d="M-14-6Q-24-39 7-33L14-22 19-14 12-12V-5Z" fill="#070d16" stroke="#9cabb7"/></g>'+(i===1?'<path d="M108 83 214 61" stroke="#f3c481" stroke-dasharray="4 7"/>':''));
  board.innerHTML=tag('分镜练习　/　选择一格查看接续')+'<div class="vFilm">'+shots.map((s,i)=>btn(i,s,panel(i)+'<span>0'+(i+1)+'　'+s+'</span>')).join('')+'</div><label class="vCut">推演位置 <input type="range" min="0" max="100" value="0" aria-label="逐段查看分镜"><b></b></label>';
  get('input').oninput=e=>input(e.target.value);onClick=i=>input([0,50,100][i]);sync=()=>{let v=+orig('input').value;choose(v<35?0:v<70?1:2);get('input').value=v;get('.vCut b').textContent=v+'%'};
 }
 if(k==='sword'){
  const poses=[[99,71,171,45,144,83,226,65],[94,93,160,94,140,106,239,136],[140,71,176,54,171,43,245,29]];
  const paths=['M110 129 84 196 55 214M110 129 163 175 177 215','M113 151 63 172 32 214M113 151 178 162 176 214','M133 121 110 168 165 214M133 121 168 169 109 214'];
  const pose=i=>{const [cx,cy,hx,hy,fx,fy,tx,ty]=poses[i],ax=[110,113,133][i],ay=[129,151,121][i];return svg('0 0 260 240','<g opacity=".28" stroke-dasharray="2 7"><path d="M0 50H260M0 100H260M0 150H260M0 200H260"/></g><path d="M0 216H260" stroke="#d39176"/><path class="vGravity" d="M'+ax+' '+ay+'V215" stroke-dasharray="4 4" stroke="#ffd391"/><g stroke="#e7c49b" stroke-width="12"><path d="'+paths[i]+'"/><path d="M'+ax+' '+ay+'L'+cx+' '+cy+'L'+hx+' '+hy+'" /><path d="M'+cx+' '+cy+'L'+fx+' '+fy+'"/></g><circle cx="'+cx+'" cy="'+(cy-23)+'" r="15" fill="#efcfac" stroke="none"/><circle cx="'+ax+'" cy="'+ay+'" r="10" fill="#da4e3f" stroke="#ffdbab"/><path d="M'+hx+' '+hy+'L'+tx+' '+ty+'" stroke="#fffcec" stroke-width="4"/><path d="M'+(hx-4)+' '+(hy-13)+'l8 26" stroke="#d69d65" stroke-width="4"/><circle cx="'+ax+'" cy="216" r="4" fill="#ffba7c"/>')};
  board.innerHTML='<div class="vPose"></div><div class="vPoses">'+tag('存档图解　/　动作示意')+['闪避','低架收势','错步'].map((t,i)=>btn(i,t,'<small>0'+(i+1)+'</small>　'+t)).join('')+'<label><input type="checkbox" checked> 显示重心垂线</label></div>';
  get('input').onchange=e=>board.classList.toggle('vNoG',!e.target.checked);
  sync=()=>{let j=+(stage.dataset.step||0);choose(j);get('.vPose').innerHTML=pose(j);jolt(get('.vPose'))};
 }
 if(k==='songlab'){
  board.innerHTML='<div class="vRain">'+svg('0 0 520 245','<circle cx="410" cy="59" r="39" fill="#fad390" stroke="none"/><path d="M0 185H520M0 204H520M0 221H520M36 181V28H263L321 59H0" stroke="#b2a1bb" stroke-width="5"/><path d="M38 65H216V141H38ZM58 76H99V128H58ZM117 76H156V128H117Z" fill="#273352"/><path d="M289 167Q330 97 385 167Z" fill="#a24f50" stroke="#e6aa89"/><path d="M337 126V193q0 16-12 7" stroke="#e6aa89"/>'+Array.from({length:52},(_,i)=>'<path d="M'+(i*31%540)+' '+(i*67%220)+'l-7 14" stroke="#dbe6ee" opacity=".4"/>').join('')+'<circle class="vEye" cx="0" cy="0" r="31" stroke="#ffe08e" stroke-dasharray="4 5"/>')+'</div><div class="vSong">'+tag('站台速写　/　同一场雨')+'<div class="vTalk">'+['我','你','他'].map((t,i)=>btn(i,'切换到'+t,t)).join('')+'</div><p></p><button type="button" class="vKeep">把这句收入手记　＋</button><ol class="vNotes"></ol></div>';
  get('.vKeep').onclick=()=>{[...stage.querySelectorAll('button')].find(t=>t.textContent.includes('留下一种视角'))?.click()};
  sync=()=>{let j=+(stage.dataset.step||0);choose(j);get('.vEye').setAttribute('transform','translate('+['55 50','139 101','335 152'][j]+')');get('.vSong p').textContent=orig('blockquote').textContent;get('.vNotes').replaceChildren(...[...stage.querySelectorAll('.voiceNotes li')].map(li=>li.cloneNode(true)))};
 }
 if(k==='essay'){
  board.innerHTML='<div class="vManuscript">'+tag('一段话，两种声音')+'<div class="vLine"><span>01</span> 我听到的是一句话。</div><div class="vSilence"><i></i><b></b></div><div class="vLine"><span>02</span> 我理解的，是它背后的意思。</div></div><div class="vMargin">'+tag('页边批注')+btn(0,'资料 · 查出处')+btn(1,'判断 · 看范围')+'<p></p><label>两句间隔<input type="range" min="0" max="8" value="0" aria-label="朗读间隔"></label></div>';
  onClick=i=>{choose(i);many('.vLine').forEach((el,n)=>el.classList.toggle('vOn',i===n));get('.vMargin p').textContent=['听到的话能否回到当时的记录？先找原话和语境。','对话背后的意思属于自己的理解。把它成立的条件说清楚。'][i]};
  get('input').oninput=e=>input(e.target.value);
  sync=()=>{const v=+orig('input').value;get('input').value=v;get('.vSilence b').textContent=(v/4).toFixed(2)+' 秒';get('.vSilence i').style.width=8+v*8+'%'};
  onClick(0);
 }
 if(k==='life'){
  board.innerHTML='<div class="vClock">'+svg('0 0 220 219','<circle cx="110" cy="109" r="94" fill="#f7efdb" stroke="#c5a370"/><path d="M110 109V21A88 88 0 0 1 186 153Z" fill="#e1af78" stroke="none"/>'+Array.from({length:12},(_,i)=>'<path d="M110 20V29" transform="rotate('+i*30+' 110 109)" stroke="#1d4343"/>').join('')+'<path d="M110 109l-35-22M110 109l65 37" stroke-width="5" stroke="#183f40"/><circle cx="110" cy="109" r="6" fill="#ab5529"/>')+'<b>等了二十分钟</b></div><div class="vChat">'+tag('虚构对话　/　选一句开场白')+'<p>对不起，刚才堵车了。</p>'+btn(0,'说说等待','我担心的是你一直没回消息。')+btn(1,'问问路况','路上是不是发生了什么？')+'<button type="button" class="vUndo">重选 ↺</button><div class="vReply"></div></div>';
  get('.vUndo').onclick=()=>orig('#undo').click();sync=()=>{let i=orig('.response').textContent?+stage.dataset.step:-1;choose(i);get('.vReply').textContent=i===-1?'':i===0?'现在谈的是失去联系时的担心。':'现在谈的是迟到者路上的处境。';jolt(get('.vReply'))};
 }
 if(k==='culturelab'){
  board.innerHTML=tag('选题笔记　/　逐层打开')+'<div class="vFolios">'+['原话','情境','问题'].map((t,i)=>btn(i,t,'<span>0'+(i+1)+'　'+t+'</span><b></b>')).join('')+'</div>';
  const rows=['我只是想帮忙。','当时对方有没有提出请求？','什么时候，帮忙会让对方觉得为难？'];
  onClick=i=>{let j=stage.querySelectorAll('.fgPlay ol li').length-1;for(let n=0;n<(i-j+3)%3;n++)orig('.fgPlay button').click()};
  sync=()=>{let n=stage.querySelectorAll('.fgPlay ol li').length-1;choose(n);keys().forEach((el,i)=>{el.querySelector('b').textContent=i<=n?rows[i]:i===1?'补上情境　＋':'提炼问题　＋';el.classList.toggle('vSealed',i>n)})};
 }
 if(k==='animate'){
  board.innerHTML='<div class="vInspect">'+svg('0 0 350 240','<path d="M30 46h196v138H30Z" fill="#234853"/><path d="M34 164 96 85 152 140 186 91 221 136" stroke="#92d6b8" stroke-width="6"/><circle cx="149" cy="85" r="19" fill="#e7c584" stroke="none"/><g class="vScope"><path d="M158 134l61 60" stroke="#f4e6bf" stroke-width="13"/><circle cx="117" cy="93" r="59" fill="#b6d6dd" fill-opacity=".2" stroke="#f5e4c2" stroke-width="6"/></g>')+'<strong>选择材料，核对结论</strong></div><div class="vFolder">'+tag('证据档案　/　可多次核对')+['截图上的笔触','评论区的猜测','制作方演示操作'].map((v,i)=>btn(i,v,'<span>□</span>'+v+'<b></b>')).join('')+'<p></p></div>';
  sync=()=>{let i=stage.dataset.step==null?-1:+stage.dataset.step;choose(i);if(i<0)return;keys()[i].querySelector('span').textContent='☑';keys()[i].querySelector('b').textContent=['观察','线索','证据'][i];get('.vScope').setAttribute('transform','translate('+['-12 0','39 31','78 7'][i]+')');get('.vInspect strong').textContent=['可以描述画面','保留待核说法','限定到演示工序'][i];get('.vFolder p').textContent=orig('.fgPlay output').textContent};
 }
 for(const el of keys())el.onclick=()=>onClick(+el.dataset.v);
 stage.addEventListener('input',sync);
 stage.addEventListener('click',sync);
 sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
window.addEventListener('load',setup,{once:true});
})();
