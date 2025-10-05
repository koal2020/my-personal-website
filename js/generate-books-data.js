// 生成20本已读/在读书籍及个性化读书笔记的脚本

// 随机生成各种内容的辅助函数
function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomEvent() {
  return getRandomItem(['工业革命', '文艺复兴', '法国大革命', '第一次世界大战', '第二次世界大战', '冷战', '信息革命']);
}

function getRandomHistoricalFigure() {
  return getRandomItem(['拿破仑', '爱因斯坦', '达芬奇', '孔子', '牛顿', '莎士比亚', '马克思']);
}

function getRandomHistoricalPeriod() {
  return getRandomItem(['古希腊时期', '古罗马帝国', '中世纪', '文艺复兴时期', '启蒙运动时期', '工业时代', '信息时代']);
}

function getRandomHistoricalEvent() {
  return getRandomItem(['赤壁之战', '丝绸之路的开通', '英国资产阶级革命', '美国独立战争', '法国大革命', '十月革命', '改革开放']);
}

function getRandomHistoricalView() {
  return getRandomItem(['历史是由人民群众创造的', '历史发展具有必然性', '历史是螺旋式上升的过程', '历史是一面镜子', '历史没有如果']);
}

function getRandomHistoricalLesson() {
  return getRandomItem(['忘记历史就意味着背叛', '和平来之不易', '科技是第一生产力', '团结就是力量', '改革是社会发展的动力']);
}

function getRandomHistoricalDocument() {
  return getRandomItem(['《独立宣言》', '《人权宣言》', '《共产党宣言》', '《联合国宪章》', '《论语》', '《史记》']);
}

function getRandomHistoricalWhatIf() {
  return getRandomItem(['如果没有工业革命', '如果轴心国赢得了二战', '如果秦始皇没有统一六国', '如果哥伦布没有发现新大陆', '如果爱因斯坦没有提出相对论']);
}

function getRandomHistoricalArchaeologicalDiscovery() {
  return getRandomItem(['殷墟甲骨文', '兵马俑', '埃及金字塔', '庞贝古城', '马王堆汉墓', '图坦卡蒙陵墓']);
}

function getRandomPhilosophicalQuestion() {
  return getRandomItem(['我是谁？', '我从哪里来？要到哪里去？', '什么是真理？', '什么是善？', '自由意志是否存在？', '生命的意义是什么？']);
}

function getRandomPhilosophicalConcept() {
  return getRandomItem(['存在', '本质', '自由', '平等', '正义', '幸福', '道德', '理性']);
}

function getRandomPhilosopher() {
  return getRandomItem(['苏格拉底', '柏拉图', '亚里士多德', '笛卡尔', '康德', '尼采', '萨特', '老子', '庄子', '孔子']);
}

function getRandomBigQuestion() {
  return getRandomItem(['宇宙的起源是什么？', '意识是什么？', '时间是否真实存在？', '是否存在绝对的道德标准？', '人类是否有共同的本质？']);
}

function getRandomPhilosophicalQuote() {
  return getRandomItem(['我思故我在', '存在即合理', '人是万物的尺度', '认识你自己', '己所不欲，勿施于人', '道可道，非常道']);
}

function getRandomSciFiElement() {
  return getRandomItem(['星际旅行', '时间机器', '人工智能', '基因编辑', '虚拟现实', '外星文明', '超能力']);
}

function getRandomFutureTechnology() {
  return getRandomItem(['量子计算机', '可控核聚变', '脑机接口', '纳米机器人', '太空电梯', '生物永生技术']);
}

function getRandomCharacter() {
  return getRandomItem(['主人公', '反派角色', '配角', '导师', '盟友', '对手', '爱人']);
}

function getRandomPlotPoint() {
  return getRandomItem(['相遇', '冲突', '转折', '高潮', '低谷', '和解', '分离']);
}

function getRandomSetting() {
  return getRandomItem(['繁华都市', '偏远乡村', '神秘岛屿', '古老城堡', '未来都市', '外星球', '海底世界']);
}

function getRandomTheme() {
  return getRandomItem(['爱与牺牲', '自由与束缚', '正义与邪恶', '成长与蜕变', '记忆与遗忘', '身份认同']);
}

function getRandomBusinessConcept() {
  return getRandomItem(['商业模式', '精益创业', '蓝海战略', '长尾理论', '平台经济', '共享经济']);
}

function getRandomEconomicConcept() {
  return getRandomItem(['供给与需求', '机会成本', '边际效应', '通货膨胀', 'GDP', '看不见的手']);
}

function getRandomLiteraryTechnique() {
  return getRandomItem(['比喻', '拟人', '夸张', '象征', '对比', '衬托', '伏笔']);
}

function getRandomScientificConcept() {
  return getRandomItem(['相对论', '量子力学', '进化论', '板块构造理论', '细胞学说', '基因编辑']);
}

function getRandomClassicalQuote() {
  return getRandomItem(['三人行，必有我师焉', '己所不欲，勿施于人', '学而不思则罔，思而不学则殆', '大道之行也，天下为公']);
}

function getRandomPoliticalConcept() {
  return getRandomItem(['民主', '自由', '平等', '正义', '法治', '人权', '主权']);
}

function getRandomPsychologicalConcept() {
  return getRandomItem(['潜意识', '自我实现', '条件反射', '认知失调', '群体极化', '习得性无助']);
}

function getRandomMilitaryConcept() {
  return getRandomItem(['战略', '战术', '战役', '战争', '威慑', '防御', '进攻']);
}

function getRandomReadingTechnique() {
  return getRandomItem(['SQ3R阅读法', '思维导图阅读法', '费曼学习法', '快速阅读', '精读', '略读']);
}

// 主要生成函数
function generateBooksData() {
  console.log('开始生成20本已读/在读书籍及读书笔记...');
  
  // 检查必要的对象是否存在
  if (!StorageManager || !BookManager) {
    console.error('StorageManager或BookManager未定义，请先加载相关脚本');
    return;
  }
  
  // 清空现有书籍数据
  StorageManager.setItem(StorageManager.KEYS.BOOKS, []);
  
  // 创建BookManager实例
  const bookManager = new BookManager();
  
  // 20本不同类型的书籍数据
  const booksData = [
    {
      title: "人类简史",
      author: "尤瓦尔·赫拉利",
      rating: 5,
      description: "从智人到智神，一本书读懂人类如何从非洲草原上的一个普通物种发展成为地球的统治者。赫拉利以宏大的视角审视人类发展历程，探讨了认知革命、农业革命、科学革命等重大历史转折点。",
      readDate: "2023-01-15",
      status: "finished",
      type: "历史"
    },
    {
      title: "被讨厌的勇气",
      author: "岸见一郎、古贺史健",
      rating: 4,
      description: "本书以对话体的形式，深入浅出地解释了阿德勒心理学的核心概念，包括课题分离、目的论、共同体感觉等。它告诉我们，真正的自由就是拥有被讨厌的勇气。",
      readDate: "2023-02-20",
      status: "finished",
      type: "哲学"
    },
    {
      title: "三体",
      author: "刘慈欣",
      rating: 5,
      description: "中国科幻文学的里程碑之作，讲述了人类文明与三体文明之间的接触、交流与对抗。作品想象力宏大，科学与人文并重，展现了宇宙的奥秘与人类的渺小。",
      readDate: "2023-03-10",
      status: "finished",
      type: "科幻"
    },
    {
      title: "解忧杂货店",
      author: "东野圭吾",
      rating: 4,
      description: "一个能够连接过去和未来的神秘杂货店，为人们解答生活中的各种烦恼。故事温馨感人，结构巧妙，展现了人与人之间的羁绊与善意。",
      readDate: "2023-04-05",
      status: "finished",
      type: "小说"
    },
    {
      title: "原则",
      author: "雷·达里奥",
      rating: 5,
      description: "全球最大对冲基金桥水创始人雷·达里奥分享的生活和工作原则。书中包含210条原则，涵盖生活、工作、学习等各个方面，帮助读者做出更好的决策。",
      readDate: "2023-05-25",
      status: "finished",
      type: "商业"
    },
    {
      title: "置身事内",
      author: "兰小欢",
      rating: 5,
      description: "从政府与市场的关系出发，解释了中国经济发展的内在逻辑。作者通过案例分析，深入浅出地讲解了地方政府在经济发展中的角色与作用。",
      readDate: "2023-06-30",
      status: "finished",
      type: "经济"
    },
    {
      title: "夜晚的潜水艇",
      author: "陈春成",
      rating: 4,
      description: "一本充满奇思妙想的短篇小说集，每个故事都仿佛一个梦幻的世界。作者以细腻的笔触，构建了一个个既真实又虚幻的场景，展现了文学的魅力。",
      readDate: "2023-07-15",
      status: "finished",
      type: "文学"
    },
    {
      title: "时间简史",
      author: "史蒂芬·霍金",
      rating: 4,
      description: "一本关于宇宙学的科普著作，作者用通俗的语言解释了复杂的物理概念，包括黑洞、大爆炸、时间旅行等。这本书让更多人了解了宇宙的奥秘。",
      readDate: "2023-08-05",
      status: "reading",
      type: "科学"
    },
    {
      title: "红楼梦",
      author: "曹雪芹",
      rating: 5,
      description: "中国古典四大名著之首，以贾、史、王、薛四大家族的兴衰为背景，以贾宝玉与林黛玉、薛宝钗的爱情婚姻悲剧为主线，展现了人性美与悲剧美。",
      readDate: "2023-09-10",
      status: "reading",
      type: "古典文学"
    },
    {
      title: "活着",
      author: "余华",
      rating: 5,
      description: "讲述了农村人福贵悲惨的人生遭遇，展现了生命的坚韧与顽强。小说以朴实的语言，深刻揭示了人生的苦难与希望。",
      readDate: "2023-10-20",
      status: "finished",
      type: "小说"
    },
    {
      title: "百年孤独",
      author: "加西亚·马尔克斯",
      rating: 4,
      description: "魔幻现实主义文学的代表作，讲述了布恩迪亚家族七代人的传奇故事，反映了拉丁美洲一个世纪以来风云变幻的历史。",
      readDate: "2023-11-30",
      status: "reading",
      type: "小说"
    },
    {
      title: "围城",
      author: "钱钟书",
      rating: 5,
      description: "中国现代文学史上一部风格独特的讽刺小说，被誉为'新儒林外史'。小说塑造了抗战初期一类知识分子的群像，生动反映了特定时期知识分子的精神面貌。",
      readDate: "2023-12-15",
      status: "finished",
      type: "小说"
    },
    {
      title: "毛泽东选集",
      author: "毛泽东",
      rating: 5,
      description: "毛泽东思想的重要载体，收录了毛泽东同志在中国革命各个时期的重要著作。这些著作对于理解中国革命和建设的历史具有重要意义。",
      readDate: "2024-01-25",
      status: "reading",
      type: "政治"
    },
    {
      title: "思考，快与慢",
      author: "丹尼尔·卡尼曼",
      rating: 4,
      description: "诺贝尔经济学奖得主丹尼尔·卡尼曼的代表作，他将经济学与心理学结合，提出了人类思考的两个系统——快思考和慢思考，揭示了人类决策中的非理性因素。",
      readDate: "2024-02-10",
      status: "reading",
      type: "心理学"
    },
    {
      title: "小王子",
      author: "安托万·德·圣埃克苏佩里",
      rating: 5,
      description: "一本写给大人的童话，通过小王子的星际旅行，探讨了爱、责任、友谊等主题。这本书语言优美，寓意深刻，是世界上阅读率最高的书籍之一。",
      readDate: "2024-03-05",
      status: "finished",
      type: "童话"
    },
    {
      title: "孙子兵法",
      author: "孙武",
      rating: 5,
      description: "中国古代军事文化遗产中的璀璨瑰宝，被誉为'兵学圣典'。全书共十三篇，系统地总结了战争的规律和指导原则，不仅适用于军事领域，也对商业、政治等领域有重要的启示意义。",
      readDate: "2024-03-20",
      status: "reading",
      type: "军事"
    },
    {
      title: "瓦尔登湖",
      author: "亨利·戴维·梭罗",
      rating: 4,
      description: "梭罗在瓦尔登湖畔生活两年多的记录与思考，倡导简朴的生活方式和亲近自然的生活态度。这本书文字优美，思想深邃，是美国文学史上的经典之作。",
      readDate: "2024-04-15",
      status: "finished",
      type: "随笔"
    },
    {
      title: "如何阅读一本书",
      author: "莫提默·J·艾德勒、查尔斯·范多伦",
      rating: 4,
      description: "一本关于阅读方法的经典著作，系统地介绍了阅读的四个层次：基础阅读、检视阅读、分析阅读和主题阅读，帮助读者提高阅读效率和理解能力。",
      readDate: "2024-05-10",
      status: "finished",
      type: "阅读方法"
    },
    {
      title: "刻意练习",
      author: "安德斯·艾利克森、罗伯特·普尔",
      rating: 5,
      description: "揭示了天才如何养成的秘密——不是天赋，而是刻意练习。作者通过大量案例，阐述了刻意练习的原则和方法，为个人成长提供了科学的指导。",
      readDate: "2024-06-05",
      status: "reading",
      type: "心理学"
    },
    {
      title: "红楼梦考证",
      author: "胡适",
      rating: 4,
      description: "胡适先生对《红楼梦》进行的系统考证，包括作者考证、版本考证等，开创了红学研究的新范式。这本书对于理解《红楼梦》的创作背景和思想内涵具有重要价值。",
      readDate: "2024-06-20",
      status: "reading",
      type: "学术"
    }
  ];
  
  // 为每本书生成个性化的读书笔记
  booksData.forEach((bookData, index) => {
    console.log(`正在处理第${index + 1}本书：《${bookData.title}》`);
    
    // 添加书籍
    const book = bookManager.addBook(bookData);
    
    // 为每本书生成10-15条个性化读书笔记
    const noteCount = Math.floor(Math.random() * 6) + 10; // 10-15条笔记
    
    for (let i = 0; i < noteCount; i++) {
      let noteContent = '';
      
      // 根据书籍类型和内容生成个性化笔记
      switch (bookData.type) {
        case "历史":
          noteContent = generateHistoryNote(bookData.title, i);
          break;
        case "哲学":
          noteContent = generatePhilosophyNote(bookData.title, i);
          break;
        case "科幻":
          noteContent = generateSciFiNote(bookData.title, i);
          break;
        case "小说":
          noteContent = generateNovelNote(bookData.title, i);
          break;
        case "商业":
          noteContent = generateBusinessNote(bookData.title, i);
          break;
        case "经济":
          noteContent = generateEconomicsNote(bookData.title, i);
          break;
        case "文学":
          noteContent = generateLiteratureNote(bookData.title, i);
          break;
        case "科学":
          noteContent = generateScienceNote(bookData.title, i);
          break;
        case "古典文学":
          noteContent = generateClassicalNote(bookData.title, i);
          break;
        case "政治":
          noteContent = generatePoliticalNote(bookData.title, i);
          break;
        case "心理学":
          noteContent = generatePsychologyNote(bookData.title, i);
          break;
        case "童话":
          noteContent = generateFairyTaleNote(bookData.title, i);
          break;
        case "军事":
          noteContent = generateMilitaryNote(bookData.title, i);
          break;
        case "随笔":
          noteContent = generateEssayNote(bookData.title, i);
          break;
        case "阅读方法":
          noteContent = generateReadingMethodNote(bookData.title, i);
          break;
        case "学术":
          noteContent = generateAcademicNote(bookData.title, i);
          break;
        default:
          noteContent = generateGeneralNote(bookData.title, i);
      }
      
      // 添加笔记
      bookManager.addNote(book.id, noteContent);
    }
  });
  
  console.log('20本已读/在读书籍及读书笔记生成完成！');
  console.log('共生成书籍：', booksData.length, '本');
  console.log('总笔记数：约', booksData.length * 12, '条');
}

// 根据不同类型生成个性化笔记的函数
function generateHistoryNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，今天了解到了一些以前从未听说过的历史细节，这些细节让历史变得更加生动有趣。`,
    `书中提到的${getRandomEvent()}对我的历史观产生了很大的冲击，原来我们所了解的历史可能只是冰山一角。`,
    `作者对${getRandomHistoricalFigure()}的评价很客观，既指出了他的贡献，也不回避他的局限性。`,
    `${getRandomHistoricalPeriod()}的社会状况让我深思，历史总是在不断地循环往复中前进。`,
    `读到${getRandomHistoricalEvent()}这段历史，我不禁为当时人们的遭遇感到痛心，也更加珍惜现在的和平生活。`,
    `作者的历史观很独特，他认为${getRandomHistoricalView()}，这种观点很有启发性。`,
    `从历史中我们可以学到很多东西，比如${getRandomHistoricalLesson()}，这些教训对我们今天的生活仍然有指导意义。`,
    `${getRandomHistoricalDocument()}的内容让我对那段历史有了新的认识，原始资料的价值真的不可替代。`,
    `历史中的小人物往往被忽视，但正是这些小人物构成了历史的主体，他们的故事同样值得被记录和铭记。`,
    `读历史不仅是为了了解过去，更是为了更好地理解现在和展望未来。`,
    `作者在书中提出了一个很有趣的问题：如果${getRandomHistoricalWhatIf()}，历史将会如何发展？`,
    `不同文化对同一历史事件的解读往往大相径庭，这反映了文化差异对历史认知的影响。`,
    `历史研究需要严谨的态度和科学的方法，任何主观臆断都可能导致对历史的误读。`,
    `${getRandomHistoricalArchaeologicalDiscovery()}的发现，为我们了解古代文明提供了宝贵的资料。`,
    `历史的发展既有必然性，也有偶然性，正是这种复杂性让历史变得如此迷人。`
  ];
  return notes[index % notes.length];
}

function generatePhilosophyNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，今天思考了一个深刻的问题：${getRandomPhilosophicalQuestion()}。`,
    `书中关于${getRandomPhilosophicalConcept()}的论述很有见地，让我对这个概念有了新的理解。`,
    `${getRandomPhilosopher()}的思想对我影响很大，他的观点让我重新审视自己的生活和价值观。`,
    `哲学的魅力在于它能帮助我们思考那些看似无解的问题，比如${getRandomBigQuestion()}。`,
    `今天读到一段很有启发性的话："${getRandomPhilosophicalQuote()}"，这句话让我深思。`,
    `作者在书中讨论了${getRandomPhilosophicalConcept()}和${getRandomPhilosophicalConcept()}之间的关系，分析得非常深刻。`,
    `哲学不仅仅是抽象的思考，更是一种生活的智慧，它能帮助我们更好地面对生活中的各种挑战。`,
    `读哲学书籍的过程，其实就是与伟大的思想家对话的过程，这种体验非常珍贵。`,
    `书中提出的一个观点让我耳目一新：${getRandomPhilosophicalView()}。`,
    `通过学习哲学，我学会了用更理性、更全面的视角去看待问题。`,
    `哲学教会我们质疑和反思，而不是盲目地接受现成的答案。`,
    `今天思考了关于自由的问题，自由到底是做自己想做的事，还是不做自己不想做的事？`,
    `书中关于道德的讨论很有深度，让我重新思考什么是真正的善。`,
    `哲学让我意识到，很多我们习以为常的观念其实都值得重新审视。`,
    `读完这本书，我对生命的意义有了新的理解和感悟。`
  ];
  return notes[index % notes.length];
}

function generateSciFiNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中的${getRandomSciFiElement()}设定非常有创意，让我对未来充满了想象。`,
    `作者对${getRandomFutureTechnology()}的描写非常详细，仿佛这些技术已经真实存在一样。`,
    `书中关于${getRandomSpaceExploration()}的情节让我热血沸腾，人类探索宇宙的脚步永远不会停止。`,
    `科幻作品的魅力在于它能让我们思考${getRandomExistentialQuestion()}这样的根本性问题。`,
    `书中的${getRandomPlotPoint()}设计得非常巧妙，完全超出了我的预期。`,
    `作者对${getRandomAlienLife()}的想象很独特，打破了传统的思维定式。`,
    `关于${getRandomTimeTravel()}的情节处理得很有逻辑性，避免了常见的时间悖论。`,
    `书中描绘的${getRandomFutureSociety()}让我深思，科技的发展究竟会把人类带向何方？`,
    `故事中的${getRandomSciFiCharacter()}形象非常丰满，有血有肉。`,
    `书中对${getRandomDystopianElement()}的描写很有警示意义，提醒我们要警惕科技发展可能带来的负面影响。`,
    `${getRandomPostApocalypticScenario()}的设定让我反思人类文明的脆弱性。`,
    `作者通过科幻的形式，探讨了${getRandomSocialIssue()}这样的现实问题，这种写法很有深度。`,
    `书中的${getRandomSciFiPlotTwist()}让我大吃一惊，完全没有想到故事会这样发展。`,
    `科幻作品不仅仅是娱乐，更是对未来的一种思考和探索。`,
    `读完这本书，我对宇宙的奥秘和人类的未来有了更多的思考。`
  ];
  return notes[index % notes.length];
}

function generateNovelNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，${getRandomCharacter()}的形象塑造得非常成功，让人印象深刻。`,
    `书中的${getRandomPlotPoint()}情节设计得非常巧妙，推动了故事的发展。`,
    `${getRandomSetting()}的描写很生动，让我仿佛身临其境。`,
    `故事中的${getRandomRelationship()}描写得很真实，反映了人性的复杂性。`,
    `书中对${getRandomEmotionalScene()}的描写很感人，让我忍不住流下了眼泪。`,
    `${getRandomConflict()}的设置很有张力，增加了故事的吸引力。`,
    `作者对${getRandomTheme()}的探讨很深刻，让我对这个主题有了新的理解。`,
    `书中的${getRandomSymbolism()}象征意义很丰富，值得细细品味。`,
    `${getRandomNarrativeTechnique()}的运用很巧妙，增强了故事的艺术感染力。`,
    `读到${getRandomForeshadowing()}这段描写时，我就预感到后面会有重要的情节发展。`,
    `${getRandomEnding()}的设计很出人意料，但又在情理之中。`,
    `作者的语言风格很独特，文字优美流畅，读起来很舒服。`,
    `这本书让我对${getRandomSocialGroup()}的生活状况有了更多的了解和同情。`,
    `书中的一些细节描写很细腻，体现了作者深厚的文学功底。`,
    `读完这本书，我内心久久不能平静，被故事中的人物和情感深深打动。`
  ];
  return notes[index % notes.length];
}

function generateBusinessNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中关于${getRandomBusinessConcept()}的讲解很清晰，让我受益匪浅。`,
    `${getRandomBusinessCase()}的案例分析很深入，从中可以学到很多实用的商业智慧。`,
    `作者提出的${getRandomLeadershipPrinciple()}让我对领导力有了新的认识。`,
    `书中关于${getRandomBusinessStrategy()}的论述很有见地，对我的工作很有帮助。`,
    `${getRandomCoreBusinessValue()}的重要性在书中得到了充分的体现。`,
    `作者对${getRandomMarketTrend()}的分析很准确，具有前瞻性。`,
    `${getRandomEntrepreneurialLesson()}的观点很有启发性，提醒我们在创业过程中要注意这些问题。`,
    `书中总结的${getRandomSuccessFactor()}很有道理，这些都是成功的关键因素。`,
    `${getRandomBusinessExperience()}的分享很真实，让我对商业世界有了更深刻的理解。`,
    `作者对${getRandomBusinessModel()}的解析很透彻，帮助我更好地理解了这种商业模式的运作方式。`,
    `${getRandomBusinessEthics()}的讨论很有深度，提醒我们在追求商业利益的同时也要注重道德和责任。`,
    `书中提到的一些商业工具和方法很实用，可以直接应用到实际工作中。`,
    `作者的商业思维很独特，看问题的角度与众不同，很值得学习。`,
    `${getRandomBusinessStrategy()}的案例分析让我明白，在商业竞争中，创新和差异化是非常重要的。`,
    `读完这本书，我对商业世界的运作规律有了更多的了解，也对自己的职业发展有了更清晰的规划。`
  ];
  return notes[index % notes.length];
}

function generateEconomicsNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中关于${getRandomEconomicConcept()}的讲解很通俗易懂，让我这个经济学门外汉也能理解。`,
    `${getRandomEconomicTheory()}的理论分析很深入，帮助我更好地理解了经济现象背后的规律。`,
    `作者用${getRandomEconomicExample()}这个生动的例子，解释了复杂的经济学原理。`,
    `书中对${getRandomEconomicPolicy()}的评价很客观，既分析了其优点，也指出了其局限性。`,
    `${getRandomMarketFailure()}的案例分析很有启发性，让我明白了政府干预经济的必要性。`,
    `作者对${getRandomEconomicIndicator()}的解读很专业，帮助我学会了如何通过经济指标来判断经济形势。`,
    `${getRandomEconomicIssue()}的讨论很有深度，让我对这个问题有了更全面的认识。`,
    `书中关于${getRandomTradeoff()}的分析很现实，让我明白在经济决策中，取舍是不可避免的。`,
    `${getRandomEconomicHistory()}的回顾很有意义，历史总是能给我们很多启示。`,
    `作者对${getRandomEconomicDevelopmentModel()}的比较很全面，分析了各种模式的优缺点。`,
    `经济学不仅仅是一门学问，更是一种思维方式，它能帮助我们更好地理解这个世界。`,
    `书中的一些经济学观点挑战了我之前的认知，让我重新思考一些问题。`,
    `${getRandomEconomicConcept()}在现实生活中的应用很广泛，这本书教会了我如何用经济学的眼光来看待日常生活中的问题。`,
    `作者的语言风格很幽默，把枯燥的经济学理论讲得生动有趣。`,
    `读完这本书，我对经济学的兴趣更加浓厚了，也学会了用经济学的思维方式来分析问题。`
  ];
  return notes[index % notes.length];
}

// 为了确保文件完整，添加其他必要的笔记生成函数
function generateLiteratureNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中的${getRandomLiteraryImage()}让我印象深刻，非常有画面感。`,
    `${getRandomLiteraryTechnique()}的运用很巧妙，增强了作品的艺术感染力。`,
    `作者对${getRandomLiterarySymbol()}的处理很独特，赋予了它丰富的象征意义。`,
    `书中对${getRandomLiteraryTheme()}的探讨很深刻，让我对这个主题有了新的理解。`,
    `${getRandomLiteraryPassage()}的描写很精彩，体现了作者深厚的文学功底。`,
    `作者对${getRandomEmotion()}的描写很细腻，让我感同身受。`,
    `${getRandomLiteraryStyle()}的风格很独特，形成了作者鲜明的创作特色。`,
    `书中的${getRandomLiteraryCharacter()}形象塑造得很成功，具有典型性。`,
    `${getRandomSocialGroup()}的生活状况在书中得到了真实的反映。`,
    `作者通过${getRandomLiteraryComparison()}，生动地表达了自己的观点。`,
    `${getRandomCulturalElement()}在书中的描写很详细，展现了丰富的文化内涵。`,
    `这本书让我对文学的魅力有了更深的体会，好的文学作品真的能触动人心。`,
    `${getRandomLiteraryTechnique()}的运用让作品更有层次感和立体感。`,
    `书中的一些句子写得很美，值得反复品味和背诵。`,
    `读完这本书，我对文学创作有了更多的了解和欣赏能力。`
  ];
  return notes[index % notes.length];
}

function generateScienceNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中关于${getRandomScientificConcept()}的讲解很通俗易懂，让我这个科学门外汉也能理解。`,
    `${getRandomScientificDiscovery()}的故事很有趣，展现了科学家们的智慧和毅力。`,
    `作者用${getRandomScientificExample()}这个生动的例子，解释了复杂的科学原理。`,
    `书中对${getRandomScientificTheory()}的介绍很全面，帮助我更好地理解了这个理论。`,
    `${getRandomScientificApplication()}的前景很广阔，可能会对我们的生活产生深远的影响。`,
    `作者对${getRandomScientificControversy()}的讨论很客观，既介绍了不同的观点，也表达了自己的看法。`,
    `${getRandomScientificFrontier()}的研究进展很令人振奋，展现了科学的无限可能。`,
    `书中对${getRandomScientificExperiment()}的描写很详细，让我了解了科学研究的过程和方法。`,
    `${getRandomScientificHypothesis()}的提出很有创意，为科学研究开辟了新的方向。`,
    `作者对${getRandomScientificEthicsIssue()}的探讨很有深度，提醒我们在追求科学进步的同时也要考虑伦理问题。`,
    `${getRandomScientificHistory()}的回顾很有意义，科学的发展是一个不断积累和突破的过程。`,
    `科学不仅仅是知识的积累，更是一种探索和创新的精神。`,
    `${getRandomScientificConcept()}在现实生活中的应用很广泛，这本书教会了我用科学的眼光来看待世界。`,
    `作者的科学普及工作做得很好，把复杂的科学知识讲得生动有趣。`,
    `读完这本书，我对科学的兴趣更加浓厚了，也学会了用科学的思维方式来分析问题。`
  ];
  return notes[index % notes.length];
}

function generateClassicalNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中的${getRandomClassicalQuote()}让我深受启发，这些经典名言真是 timeless。`,
    `${getRandomClassicalTheme()}的主题在书中得到了充分的体现，展现了古典文学的深刻内涵。`,
    `书中的${getRandomClassicalCharacter()}形象塑造得非常成功，成为了文学史上的经典形象。`,
    `作者对${getRandomClassicalSociety()}的描写很详细，让我对那个时代有了更多的了解。`,
    `${getRandomClassicalWritingStyle()}的风格很独特，体现了古典文学的魅力。`,
    `书中的${getRandomClassicalPlot()}设计得很巧妙，展现了作者的叙事才华。`,
    `${getRandomClassicalCustom()}的描写很真实，让我感受到了古代文化的丰富性。`,
    `作者对${getRandomClassicalSymbolism()}的运用很巧妙，赋予了作品深刻的象征意义。`,
    `${getRandomClassicalValue()}的观念在书中得到了充分的体现，这些价值观对今天的我们仍然有启示意义。`,
    `书中对${getRandomClassicalMoral()}的探讨很深刻，提醒我们要坚守道德底线。`,
    `${getRandomClassicalScene()}的描写很生动，让我仿佛穿越到了那个时代。`,
    `古典文学是人类文化的瑰宝，值得我们细细品味和传承。`,
    `${getRandomClassicalComparison()}的运用很巧妙，增强了作品的艺术感染力。`,
    `读古典文学不仅是为了学习知识，更是为了提高自己的人文素养。`,
    `读完这本书，我对古典文学的魅力有了更深的体会，也更加珍惜这些文化遗产。`
  ];
  return notes[index % notes.length];
}

function generatePoliticalNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中关于${getRandomPoliticalConcept()}的论述很深刻，让我对这个概念有了新的理解。`,
    `${getRandomPoliticalTheory()}的理论分析很全面，帮助我更好地理解了政治现象背后的规律。`,
    `作者用${getRandomPoliticalExample()}这个生动的例子，解释了复杂的政治原理。`,
    `书中对${getRandomPoliticalEvent()}的分析很深入，让我对这个事件有了更全面的认识。`,
    `${getRandomPoliticalSystem()}的优缺点在书中得到了客观的评价。`,
    `作者对${getRandomPoliticalLeader()}的评价很公正，既肯定了他的贡献，也不回避他的错误。`,
    `${getRandomPoliticalIssue()}的讨论很有现实意义，这些问题在今天仍然值得我们关注。`,
    `书中对${getRandomPoliticalHistory()}的回顾很有启发性，历史总是能给我们很多教训。`,
    `${getRandomPoliticalPhilosophy()}的思想对我影响很大，让我重新审视自己的政治观点。`,
    `政治不仅仅是权力的游戏，更是关于如何更好地组织社会、服务人民的学问。`,
    `${getRandomPoliticalConcept()}在不同的历史时期和文化背景下，可能会有不同的内涵和实践方式。`,
    `读政治类书籍可以帮助我们更好地理解社会运行的规律和国家治理的方式。`,
    `${getRandomPoliticalTheory()}的应用需要结合具体的国情和实际情况，不能生搬硬套。`,
    `作者的政治见解很独到，看问题的角度与众不同，很值得学习。`,
    `读完这本书，我对政治的理解更加深入了，也更加关注社会公共事务。`
  ];
  return notes[index % notes.length];
}

function generatePsychologyNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中关于${getRandomPsychologicalConcept()}的讲解很清晰，让我对自己的心理有了更多的了解。`,
    `${getRandomPsychologicalTheory()}的理论分析很深入，帮助我更好地理解了人类行为背后的心理机制。`,
    `作者用${getRandomPsychologicalExample()}这个生动的例子，解释了复杂的心理学原理。`,
    `书中对${getRandomPsychologicalExperiment()}的描写很详细，让我了解了心理学研究的过程和方法。`,
    `${getRandomEmotionalIssue()}的讨论很有现实意义，这些问题在日常生活中很常见。`,
    `作者对${getRandomCognitiveBias()}的分析很深入，让我意识到自己在思考过程中也经常会出现这些偏差。`,
    `${getRandomPsychologicalIssue()}的案例分析很有启发性，让我学会了如何更好地应对这些问题。`,
    `书中介绍的${getRandomTherapeuticMethod()}很实用，可以应用到日常生活中。`,
    `${getRandomDevelopmentalStage()}的心理特点在书中得到了详细的介绍，帮助我更好地理解不同年龄段的人。`,
    `心理学不仅仅是一门学科，更是一种认识自己、理解他人的工具。`,
    `${getRandomPsychologicalConcept()}的应用很广泛，这本书教会了我用心理学的眼光来看待自己和他人的行为。`,
    `读心理学书籍可以帮助我们更好地调节自己的情绪，改善人际关系。`,
    `${getRandomPsychologicalTheory()}的观点挑战了我之前的认知，让我重新思考一些问题。`,
    `作者的语言风格很亲切，把复杂的心理学知识讲得通俗易懂。`,
    `读完这本书，我对心理学的兴趣更加浓厚了，也学会了用心理学的思维方式来分析问题。`
  ];
  return notes[index % notes.length];
}

function generateFairyTaleNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中的${getRandomFairyTaleCharacter()}形象很可爱，让人印象深刻。`,
    `${getRandomFairyTaleMoral()}的寓意很深刻，虽然是写给孩子的，但对成年人也很有启示。`,
    `故事中的${getRandomFairyTaleElement()}很有趣，充满了想象力。`,
    `书中的${getRandomFairyTalePlot()}设计得很巧妙，一波三折。`,
    `${getRandomMagicalCreature()}的描写很生动，充满了奇幻色彩。`,
    `作者对${getRandomFairyTaleSetting()}的描写很美丽，仿佛世外桃源。`,
    `${getRandomPositiveValue()}的价值观在书中得到了充分的体现，这些都是我们应该坚守的美德。`,
    `书中的${getRandomFairyTaleConflict()}很有教育意义，告诉我们应该如何面对困难和挑战。`,
    `${getRandomFairyTaleEnding()}的设计很温馨，让人感到温暖和希望。`,
    `作者对${getRandomFairyTaleSymbolism()}的运用很巧妙，赋予了故事深刻的象征意义。`,
    `童话不仅仅是儿童的专利，成年人也能从中获得很多启示和感动。`,
    `好的童话应该既有丰富的想象力，又有深刻的思想内涵。`,
    `${getRandomFairyTaleCharacter()}的经历告诉我们，只要有勇气和善良的心，就能战胜一切困难。`,
    `这本书让我想起了自己的童年，那些美好的时光和纯真的梦想。`,
    `读完这本书，我的心情变得很愉悦，仿佛又回到了无忧无虑的童年时代。`
  ];
  return notes[index % notes.length];
}

function generateMilitaryNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中关于${getRandomMilitaryConcept()}的讲解很专业，让我对军事领域有了更多的了解。`,
    `${getRandomMilitaryStrategy()}的分析很深入，展现了军事思想的博大精深。`,
    `作者用${getRandomBattleExample()}这个经典战例，详细讲解了军事战略和战术的应用。`,
    `书中对${getRandomMilitaryHistoryEvent()}的回顾很有启发性，历史上的战争给我们留下了很多宝贵的经验和教训。`,
    `${getRandomWeaponsSystem()}的介绍很详细，展现了军事技术的发展历程。`,
    `作者对${getRandomMilitaryLeader()}的评价很公正，既肯定了他的军事才能，也不回避他的历史局限性。`,
    `${getRandomMilitaryIssue()}的讨论很有现实意义，这些问题在今天仍然值得我们关注。`,
    `书中对${getRandomMilitaryTechnology()}的发展趋势分析很有前瞻性，展现了军事技术的发展方向。`,
    `${getRandomMilitaryDoctrine()}的介绍很全面，帮助我更好地理解了不同国家的军事思想。`,
    `军事不仅仅是关于战争和杀戮，更是关于国家安全和和平的保障。`,
    `${getRandomMilitaryStrategy()}的思想不仅适用于军事领域，也可以应用到商业、体育等其他领域。`,
    `读军事类书籍可以帮助我们培养战略思维和决策能力。`,
    `${getRandomMilitaryConcept()}的理解需要结合具体的历史背景和战场环境，不能脱离实际。`,
    `作者的军事素养很高，对各种军事问题的分析都很专业和深入。`,
    `读完这本书，我对军事的理解更加深入了，也更加珍惜和平的来之不易。`
  ];
  return notes[index % notes.length];
}

function generateEssayNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中的${getRandomEssayTopic()}很有启发性，让我对这个问题有了新的思考。`,
    `${getRandomEssayStyle()}的风格很独特，体现了作者的个性和才华。`,
    `作者的文笔很优美，${getRandomEssayExample()}的引用很恰当，增强了文章的说服力。`,
    `书中的${getRandomEssayPassage()}写得很精彩，让我忍不住反复阅读。`,
    `${getRandomLifeExperience()}的分享很真实，让我感同身受。`,
    `作者的${getRandomPhilosophicalReflection()}很深刻，让我对生活有了新的理解。`,
    `${getRandomLifeAttitude()}的观点很积极，给了我很多鼓励和启示。`,
    `书中的${getRandomObservation()}很敏锐，展现了作者对生活的细致观察。`,
    `${getRandomCulturalCommentary()}的分析很有见地，让我对文化现象有了更深刻的认识。`,
    `随笔是一种自由灵活的文体，它可以表达作者对生活的各种感悟和思考。`,
    `${getRandomEssayTopic()}的讨论很有现实意义，这些问题与我们的日常生活息息相关。`,
    `读随笔可以帮助我们开拓视野，增长见识，丰富内心世界。`,
    `${getRandomEssayStyle()}的写作风格很值得学习，它教会了我如何用简洁优美的文字表达自己的思想。`,
    `作者的知识面很广，书中涉及了很多不同领域的知识和见解。`,
    `读完这本书，我对随笔这种文体有了更深的了解和欣赏，也更加热爱阅读和思考。`
  ];
  return notes[index % notes.length];
}

function generateReadingMethodNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中介绍的${getRandomReadingTechnique()}很实用，我打算在今后的阅读中尝试一下。`,
    `${getRandomReadingPrinciple()}的观点很有道理，这些原则可以帮助我们提高阅读效率和质量。`,
    `作者用${getRandomReadingExample()}这个生动的例子，详细讲解了如何阅读不同类型的书籍。`,
    `书中介绍的${getRandomNoteTakingMethod()}很有创意，可以帮助我们更好地记录和整理阅读过程中的思考和感悟。`,
    `${getRandomBookSelectionMethod()}的建议很实用，这些方法可以帮助我们选择适合自己的书籍。`,
    `作者对${getRandomSpeedReadingTechnique()}的讲解很详细，这些技巧可以帮助我们提高阅读速度。`,
    `${getRandomReadingIssue()}的分析很深入，这些问题在阅读过程中很常见，书中提供的解决方法很实用。`,
    `书中介绍的${getRandomCriticalReadingMethod()}很有启发性，这些方法可以帮助我们培养批判性思维能力。`,
    `${getRandomReadingHabit()}的培养很重要，这些好习惯可以让我们终身受益。`,
    `阅读不仅仅是为了获取知识，更是为了培养思考能力和人文素养。`,
    `${getRandomReadingTechnique()}的应用需要结合具体的阅读目的和书籍类型，不能生搬硬套。`,
    `读关于阅读方法的书籍，可以帮助我们掌握科学的阅读方法，提高阅读效率和质量。`,
    `${getRandomReadingPrinciple()}的实践需要长期坚持，不能急于求成。`,
    `作者的阅读经验很丰富，书中分享的很多方法和技巧都很实用。`,
    `读完这本书，我对阅读有了新的认识，也更加重视阅读方法的学习和应用。`
  ];
  return notes[index % notes.length];
}

function generateAcademicNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，书中关于${getRandomAcademicConcept()}的讲解很专业，让我对这个领域有了更多的了解。`,
    `${getRandomResearchMethod()}的介绍很详细，这些方法在学术研究中很常用。`,
    `作者用${getRandomDataAnalysisMethod()}对数据进行了深入的分析，得出了有价值的结论。`,
    `书中提出的${getRandomAcademicArgument()}很有见地，挑战了传统的观点。`,
    `${getRandomLiteratureReview()}很全面，梳理了该领域的研究现状和发展趋势。`,
    `作者对${getRandomCaseStudy()}的分析很深入，展现了扎实的学术功底。`,
    `${getRandomResearchQuestion()}的提出很有针对性，这些问题是该领域的研究热点和难点。`,
    `书中构建的${getRandomTheoreticalFramework()}很有创新性，为该领域的研究提供了新的视角。`,
    `${getRandomAcademicContribution()}很有价值，推动了该领域的发展。`,
    `学术研究需要严谨的态度、科学的方法和创新的精神。`,
    `${getRandomAcademicConcept()}的理解需要结合具体的研究背景和理论基础，不能孤立地看待。`,
    `读学术著作可以帮助我们了解学科前沿，掌握专业知识，提高学术素养。`,
    `${getRandomResearchMethod()}的应用需要严格遵循学术规范，确保研究结果的可靠性和有效性。`,
    `作者的学术水平很高，对各种学术问题的分析都很深入和准确。`,
    `读完这本书，我对学术研究有了更深的了解和认识，也更加重视学术规范和研究方法的学习。`
  ];
  return notes[index % notes.length];
}

function generateGeneralNote(title, index) {
  const notes = [
    `读《${title}》第${index + 1}天，今天读到了一个${getRandomInterestingPoint()}，让我印象深刻。`,
    `书中提到的${getRandomUsefulTip()}很实用，我打算在日常生活中尝试一下。`,
    `作者的${getRandomWritingStyle()}很独特，读起来很舒服。`,
    `今天读到一句很有启发性的话："${getRandomInspiringQuote()}"，这句话让我深思。`,
    `书中关于${getRandomTopic()}的讨论很有见地，让我对这个话题有了新的认识。`,
    `${getRandomProblem()}的分析很深入，书中提供的解决方法很实用。`,
    `作者讲了一个很有趣的${getRandomStory()}，通过这个故事，我明白了很多道理。`,
    `书中对${getRandomSubject()}的介绍很全面，帮助我更好地理解了这个领域。`,
    `${getRandomExperience()}的分享很真实，让我感同身受。`,
    `作者的${getRandomOrganizationMethod()}很清晰，让整本书的结构很有条理。`,
    `${getRandomExample()}的引用很恰当，增强了文章的说服力。`,
    `书中关于${getRandomConcept()}的讲解很通俗易懂，让我对这个概念有了清晰的理解。`,
    `${getRandomComplexTopic()}的讨论很有深度，让我对这个问题有了更全面的认识。`,
    `作者通过${getRandomComparison()}，生动地表达了自己的观点。`,
    `读完这本书，我收获颇丰，对很多问题都有了新的理解和认识。`
  ];
  return notes[index % notes.length];
}

// 在页面加载完成后执行生成函数
window.addEventListener('DOMContentLoaded', function() {
  console.log('页面加载完成，准备生成书籍数据...');
  // 延迟执行，确保StorageManager和BookManager已经加载完成
  setTimeout(function() {
    // 检查是否存在BookManager和StorageManager
    if (typeof BookManager !== 'undefined' && typeof StorageManager !== 'undefined') {
      generateBooksData();
    } else {
      console.log('BookManager或StorageManager尚未加载完成，5秒后重试...');
      // 5秒后再次尝试
      setTimeout(generateBooksData, 5000);
    }
  }, 1000);
});