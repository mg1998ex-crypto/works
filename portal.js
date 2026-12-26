;(()=>{
const items=[['jp','日语学习','listen'],['tech','个人 AI 与模型','ai'],['film','音乐与影像','film'],['games','游戏','light'],['novels','小说书房','wind'],['writing','书稿与文字研究','yuanyuan'],['design','服装与视觉设计','fashion'],['mind','心理与学习研究','eq'],['tools','创意与生活应用','linggan'],['venture','创业构想','campus']]
const b=document.createElement('button'),m=document.createElement('dialog')
b.id='themes';b.innerText='十个主题　☰';b.setAttribute('aria-haspopup','dialog')
m.id='ports';m.setAttribute('aria-label','从主题进入')
m.innerHTML='<div><h2>作品选</h2><button>关闭　×</button></div><section>'+items.map(([k,t,id])=>'<a href="'+k+'.html"><img alt="" src="covers/'+id+'.jpg"><strong>'+t+'</strong></a>').join('')+'</section><div><a href="archive/index.html">搜索全部项目 ↗</a><a href="about/index.html">关于我 ↗</a></div>'
document.body.append(b,m)
b.onclick=()=>m.showModal();m.querySelector('button').onclick=()=>m.close()
m.onclick=e=>{if(e.target===m)m.close()}
})()
