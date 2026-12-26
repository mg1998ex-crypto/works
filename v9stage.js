(()=>{'use strict';
 const stage=document.querySelector('#v9stage'),buttons=[...stage.querySelectorAll('[data-pick]')],out=stage.querySelector('output'),lines=JSON.parse(out.dataset.lines||'[]'),slider=stage.querySelector('input'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const pop=()=>{if(!reduce.matches)out.animate([{opacity:.4,transform:'translateY(6px)'},{}],{duration:320})}
 function change(i){
  stage.dataset.selection=i
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  out.textContent=lines[i];pop()
  if(slider){slider.value=i;slider.setAttribute('aria-valuetext',buttons[i].innerText);stage.style.setProperty('--pct',i/3*100+'%')}
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>change(i)))
 if(slider)slider.addEventListener('input',()=>change(+slider.value))
 const frames=[...stage.querySelectorAll('[data-frame]')]
 frames.forEach((b,i)=>b.addEventListener('click',()=>{
  frames.forEach((x,j)=>{x.setAttribute('aria-pressed',j===i);x.classList.toggle('pair',Math.floor(i/2)===Math.floor(j/2))})
  out.textContent=b.dataset.frame+'　'+(i%2?'如今孤寂':'昔日繁华')+'　'+b.dataset.time;pop()
 }))
 if(frames.length)frames[1].classList.add('pair')
})()
