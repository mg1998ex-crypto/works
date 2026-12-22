const parameters = new URLSearchParams(window.location.search);
const screenshotMode = parameters.get('screenshot') === '1';
const reduction = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(pointer: fine)');
const root = document.documentElement;
const stage = document.querySelector('.stage');
const cover = document.querySelector('.cover');
const mast = document.querySelector('.mast');
const finale = document.querySelector('.finale');

let pointerX = 0;
let pointerY = 0;
let pendingFrame = 0;
const reduced = () => reduction.matches || parameters.get('reducedMotion') === '1';
const clamp = (value, low, high) => Math.max(low, Math.min(value, high));

function renderMotion() {
  pendingFrame = 0;
  const viewportHeight = window.innerHeight;
  const coverBottom = cover.getBoundingClientRect().bottom;
  const scroll = clamp(window.scrollY, 0, viewportHeight);
  const motion = reduced() ? 0 : scroll;
  const px = reduced() ? 0 : pointerX;
  const py = reduced() ? 0 : pointerY;
  const values = [
    ['far', -px * 6, -motion * 0.085 - py * 5],
    ['mid', px * 12, -motion * 0.28 + py * 8],
    ['near', px * 19, -motion * 0.53 + py * 13]
  ];
  for (const [name, x, y] of values) {
    stage.style.setProperty('--' + name + '-x', x.toFixed(2) + 'px');
    stage.style.setProperty('--' + name + '-y', y.toFixed(2) + 'px');
  }
  stage.style.setProperty('--hero-cut', clamp(viewportHeight - coverBottom, 0, viewportHeight) + 'px');
  stage.style.visibility = coverBottom > 0 ? 'visible' : 'hidden';
  const navVisible = coverBottom < viewportHeight * .65;
  mast.classList.toggle('is-shown', navVisible);
  mast.inert = !navVisible;
  const finalTop = finale.getBoundingClientRect().top;
  finale.style.setProperty('--finale-y', (reduced() ? 0 : clamp((viewportHeight * .35 - finalTop) * .08, -38, 38)) + 'px');
}

function requestRender() {
  if (!pendingFrame) pendingFrame = window.requestAnimationFrame(renderMotion);
}

window.addEventListener('scroll', requestRender, {passive:true});
window.addEventListener('resize', requestRender);
reduction.addEventListener('change', requestRender);
cover.addEventListener('pointermove', (event) => {
  if (screenshotMode || reduced() || !finePointer.matches) return;
  pointerX = event.clientX / window.innerWidth * 2 - 1;
  pointerY = event.clientY / window.innerHeight * 2 - 1;
  requestRender();
}, {passive:true});
cover.addEventListener('pointerleave', () => {
  pointerX = pointerY = 0;
  requestRender();
});
renderMotion();

const entries = [
  ['把主线接回来', '项目多、工作容易中断时，恢复已做的事、待定的事和眼下真正需要推进的结果。', '手上有几条工作线，需要确定先推进哪一项。', '当前主线、最值得推进的一项工作及验收条件。'],
  ['把产品问题变成能验证的尝试', '厘清用户的问题、当前做法和产品约束，再决定该验证哪一个假设。', '想知道用户为什么会在首次体验时放弃。', '已有证据、待验证假设，以及一次能区分原因的试验。'],
  ['找到客户会关心的话题', '从产品、知识与客户证据出发，判断说给谁听、在哪个渠道测试。', '有一项能力，想找到最值得先接触的一类人。', '面向该人群的话题和第一轮测试安排。'],
  ['把客户问题推进到下一步', '结合客户原话识别需求、证据缺口和下一次沟通要确认的事。', '客户有兴趣，但一直没有明确下一步。', '已确认的需求、尚需澄清的问题和可用的跟进草稿。'],
  ['把素材做成可审的内容', '承接账号定位，从有依据的素材里选题，做出符合平台和读者需求的成品。', '有一段访谈或一份长材料，需要产出可审的内容。', '有原始材料支撑的内容稿和交付所需素材。'],
  ['让下一章承接已经发生的事', '恢复人物、剧情与未收伏笔，按本章任务组织情节、正文和审查。', '要继续连载，人物状态和前章细节容易写乱。', '能接上前文的章节成稿与需要人工判断的问题。'],
  ['把来源变成可判断的证据', '围绕一个具体问题找原始来源，保留证据与结论的对应关系。', '看到一项新技术，需要确认它能不能用于手里的项目。', '已核实的能力、限制、来源和待测试的问题。']
];
const tabs = [...document.querySelectorAll('.role-tabs button')];
if (tabs.length) {
  const panel = document.querySelector('#role-detail');
  const fields = ['role-name','role-description','role-input','role-result'].map(id => document.getElementById(id));
  function chooseRole(index, moveFocus = false) {
    tabs.forEach((tab, n) => {
      tab.setAttribute('aria-selected', String(n === index));
      tab.tabIndex = n === index ? 0 : -1;
    });
    fields.forEach((field, n) => { field.textContent = entries[index][n]; });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    if (moveFocus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseRole(index));
    tab.addEventListener('keydown', (event) => {
      const next = {
        ArrowRight:(index + 1) % tabs.length,
        ArrowDown:(index + 1) % tabs.length,
        ArrowLeft:(index + tabs.length - 1) % tabs.length,
        ArrowUp:(index + tabs.length - 1) % tabs.length,
        Home:0,
        End:tabs.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      chooseRole(next, true);
    });
  });
}

const ideaForm = document.querySelector('.idea-form');
if (ideaForm) {
  const deck = [
    ['雨伞','灯塔','车票','纸箱','旧照片','风铃','茶杯','橡皮','地图'],
    ['公交站','旧书店','楼梯间','厨房','天台','轮渡','学校门口','小公园','候车室'],
    ['留言','等待','重逢','交换','倒数','记忆','迷路','好奇','守约']
  ];
  const cardElements = [...document.querySelectorAll('.word-draw span')];
  const ideaInput = document.querySelector('#idea-input');
  const status = document.querySelector('#idea-status');
  const list = document.querySelector('#saved-ideas');
  const savedArea = document.querySelector('.saved');
  const savedCount = document.querySelector('#saved-count');
  const storageKey = 'linggan-parallax-ideas-v1';

  function readIdeas() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      return Array.isArray(data) ? data.filter(item =>
        typeof item?.text === 'string' && Array.isArray(item.words)
      ) : [];
    } catch {
      return [];
    }
  }
  function showIdeas(items) {
    list.replaceChildren(...items.map(({ text, words }) => {
      const row = document.createElement('li');
      const context = document.createElement('span');
      context.textContent = words.join(' · ');
      row.textContent = text;
      row.append(context);
      return row;
    }));
    savedCount.textContent = items.length ? '(' + items.length + ')' : '';
    savedArea.hidden = items.length === 0;
  }
  showIdeas(readIdeas());

  document.querySelector('#redraw').addEventListener('click', () => {
    cardElements.forEach((card, i) => {
      const alternatives = deck[i].filter(word => word !== card.textContent);
      card.textContent = alternatives[Math.floor(Math.random() * alternatives.length)];
    });
    status.textContent = '';
  });
  ideaForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = ideaInput.value.trim();
    if (!text) {
      status.textContent = '先写下一句话。';
      ideaInput.focus();
      return;
    }
    const words = cardElements.map(card => card.textContent);
    const items = [{text, words}, ...readIdeas()];
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      status.textContent = '浏览器未能保存，输入还保留在这里。';
      return;
    }
    showIdeas(items);
    savedArea.open = true;
    ideaInput.value = '';
    status.textContent = '已保存到这个浏览器。';
  });
}

if (screenshotMode) {
  root.style.scrollBehavior = 'auto';
  const images = [...document.images];
  Promise.all([document.fonts.ready, ...images.map(image => image.decode().catch(() => {}))])
    .then(() => {
      const p = Number(parameters.get('p') || '0');
      window.scrollTo(0, Math.round((root.scrollHeight - window.innerHeight) * clamp(p, 0, 1)));
      renderMotion();
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
        document.body.id = 'screenshot-ready';
      }));
    });
}

if(ideaForm){ideaForm.querySelector('button').disabled=false;document.querySelector('#redraw').disabled=false}

// React to the action the visitor has just taken. Keep both original sites independent.
function enterWork(el,delay=0){
 if(!el||reduced()||screenshotMode)return;
 el.animate([{opacity:.35,transform:'perspective(1100px) translateY(27px) rotateX(9deg)'},{opacity:1,transform:'none'}],{delay,duration:610,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})
}
const arrivals=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){arrivals.unobserve(e.target);enterWork(e.target)}
}),{threshold:.12})
document.querySelectorAll('.movie,.flow li,.phone,.experiment,.role-tabs,.finale-content').forEach(el=>arrivals.observe(el))
tabs.forEach(t=>t.addEventListener('click',()=>enterWork(document.querySelector('#role-detail'))))
document.querySelector('#redraw')?.addEventListener('click',()=>document.querySelectorAll('.word-draw>*').forEach((el,j)=>enterWork(el,85*j)))
