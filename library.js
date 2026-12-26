// A record belongs to one collection. Related work is linked separately.
const rooms = {
 jp:['日语学习','听写、背词、动词变形与测验','listen','日本語','#16534b',[
 ['记单词','cards kanji kana verbs'],['听与练','listen train n5 jl'],['学习计划与界面','language star']]],
 novels:['小说','长短篇、连载、待改稿与故事构想','wind','小説','#693426',[
 ['长篇与连载','wind alch police tarot'],['短篇与开篇','stories'],['故事构想与存档','magic detect fiction'],['写作工具与素材','studio mckee holmes myth']]],
 venture:['创业构想','产品、体验、内容与商业研究','campus','構想','#79381e',[
 ['产品与服务','bookplans robot mirror cardsbiz'],['线下空间与体验','campus meaning leader table murder'],['内容企划','virtual onehundred'],['经营与成本研究','pitch routes ecom business culture workshop']]],
 tech:['个人 AI 与模型','个人系统、智能体与本地部署','ai','AI','#193d64',[
 ['个人 AI 系统','ai brain review clock'],['本地生成与模型研究','h3 models workflows'],['岗位与工作流程','pm marketing sales sop'],['项目管理与情报','manage notes radar']]],
 film:['音乐与影像','歌曲、MV、短片与频道','film','映像','#582e58',[
 ['作品放映与试听','film music'],['歌曲与动画制作','weiping ferry cat filmideas'],['频道策划','door life essay'],['词曲与镜头方法','songlab short animate culturelab']]],
 games:['游戏','试玩实录、开发中作品与玩法','light','遊戯','#274139',[
 ['三款游戏与试玩','games light fold town'],['世界观与机制','sword mechanic']]],
 writing:['书稿与文字研究','非虚构、甲骨文、家书与随笔','yuanyuan','文字','#6f4529',[
 ['书架与样章','shelf daughter aiessay'],['甲骨文与字形影像','yuanyuan oracle glyphfilm talent'],['人物、议题与随笔','bio ways food reflections']]],
 design:['服装与视觉设计','穿搭、配色、结构与图形','fashion','設計','#604836',[
 ['服装设计','fashion style dictionary fabric'],['标志与动态画面','logo screen']]],
 mind:['心理与学习研究','情商课、心理成长与思维方法','eq','心','#52445f',[
 ['情商练习与心理成长','eq feel ice mentor'],['学习与研究方法','learning mind transcript world']]],
 tools:['创意与生活应用','灵感写作、旅行与自然观察','linggan','創意','#154453',[
 ['创意写作','linggan'],['出行与亲子体验','travel bugs']]]
}
const roomIds=key=>rooms[key][5].flatMap(([,a])=>a.split(' '))
const homeOf=Object.fromEntries(Object.keys(rooms).flatMap(k=>roomIds(k).map(i=>[i,k])))
const roomUrl=k=>Object.hasOwn(rooms,k)?k+'.html'+(homeOf[document.body.dataset.id]===k?'?resume='+document.body.dataset.id:''):'archive/index.html?topic='+k
const progressFor={wind:'全稿待审改',alch:'细纲与首章',police:'连载稿',tarot:'章节稿',stories:'试稿可读',fiction:'孵化与停稿',detect:'早期设定',magic:'故事构想',models:'蒸馏探索',bookplans:'商业计划',h3:'本机实测',onehundred:'写作计划',yuanyuan:'已完成',daughter:'已完成'}
const stageOf=k=>progressFor[k]||P[k].t
const connected={linggan:'bookplans studio',bookplans:'linggan routes',ai:'brain review pm marketing sales',robot:'brain',mirror:'fashion style',fashion:'mirror',dictionary:'fashion',talent:'mentor',campus:'learning',games:'pitch',music:'weiping film',film:'music short',pitch:'film weiping',light:'games',fold:'games',town:'games',transcript:'eq',eq:'transcript',h3:'glyphfilm',glyphfilm:'h3',onehundred:'shelf',shelf:'stories',table:'eq mechanic',virtual:'life',leader:'culture',murder:'mechanic',studio:'linggan',mechanic:'table',bugs:'learning',cardsbiz:'logo',songlab:'music',weiping:'music',stories:'studio',oracle:'talent',feel:'eq'}
const term={cards:'背词 背单词 记单词 词汇',kanji:'背词 汉字',verbs:'动词 背词',eq:'老梁 情商课',bookplans:'创业 灵感 商业计划',models:'部署 模型蒸馏 H3',film:'B站 视频 哔哩哔哩',music:'Suno 未音 歌曲 MV',wind:'写完 全本 待改 完稿 白风历险记',fiction:'小说构想',train:'动词 形容词 变形',listen:'听力 听写',linggan:'灵感 app',fashion:'服装设计 穿搭'}
const familyLinks=()=>Object.entries(rooms).map(([k,r])=>`<a href="${roomUrl(k)}">${r[0]}</a>`).join('')
