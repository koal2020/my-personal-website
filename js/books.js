// 读书模块JavaScript文件

// 书籍数据管理类
class BookManager {
  constructor() {
    this.storageKey = StorageManager.KEYS.BOOKS;
    this.books = this.loadBooks();
    this.viewMode = localStorage.getItem('books_view_mode') || 'list'; // 默认列表视图
  }

  // 从localStorage加载书籍数据
  loadBooks() {
    return StorageManager.getItem(this.storageKey, []);
  }

  // 保存书籍数据到localStorage
  saveBooks() {
    StorageManager.setItem(this.storageKey, this.books);
  }

  // 获取所有书籍
  getAllBooks() {
    return this.books;
  }

  // 根据ID获取书籍
  getBookById(id) {
    return this.books.find(book => book.id === id);
  }

  // 添加新书
  addBook(bookData) {
    const newBook = {
      id: this.generateId(),
      title: bookData.title,
      author: bookData.author || '',
      coverUrl: bookData.coverUrl || '',
      rating: bookData.rating || 0,
      description: bookData.description || '',
      readDate: bookData.readDate || new Date().toISOString().split('T')[0],
      status: bookData.status || 'reading', // reading, finished, planned
      notes: []
    };
    
    this.books.push(newBook);
    this.saveBooks();
    return newBook;
  }

  // 更新书籍信息
  updateBook(id, bookData) {
    const index = this.books.findIndex(book => book.id === id);
    if (index !== -1) {
      this.books[index] = {
        ...this.books[index],
        ...bookData
      };
      this.saveBooks();
      return this.books[index];
    }
    return null;
  }

  // 删除书籍
  deleteBook(id) {
    const index = this.books.findIndex(book => book.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      this.saveBooks();
      return true;
    }
    return false;
  }

  // 添加笔记
  addNote(bookId, content) {
    const book = this.getBookById(bookId);
    if (book) {
      const newNote = {
        id: this.generateId(),
        content: content,
        timestamp: new Date().toISOString()
      };
      
      book.notes.push(newNote);
      this.saveBooks();
      return newNote;
    }
    return null;
  }

  // 更新笔记
  updateNote(bookId, noteId, newContent) {
    const book = this.getBookById(bookId);
    if (book) {
      const note = book.notes.find(note => note.id === noteId);
      if (note) {
        note.content = newContent;
        // 不更新时间戳
        this.saveBooks();
        return note;
      }
    }
    return null;
  }

  // 删除笔记
  deleteNote(bookId, noteId) {
    const book = this.getBookById(bookId);
    if (book) {
      const index = book.notes.findIndex(note => note.id === noteId);
      if (index !== -1) {
        book.notes.splice(index, 1);
        this.saveBooks();
        return true;
      }
    }
    return false;
  }

  // 获取特定书籍的所有笔记
  getBookNotes(bookId) {
    const book = this.getBookById(bookId);
    return book ? book.notes : [];
  }

  // 生成唯一ID
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // 设置视图模式
  setViewMode(mode) {
    if (mode === 'list' || mode === 'grid') {
      this.viewMode = mode;
      localStorage.setItem('books_view_mode', mode);
      return true;
    }
    return false;
  }

  // 获取视图模式
  getViewMode() {
    return this.viewMode;
  }

  // 搜索书籍
  searchBooks(query) {
    if (!query.trim()) return this.getAllBooks();
    
    const lowerQuery = query.toLowerCase();
    return this.books.filter(book => 
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.description.toLowerCase().includes(lowerQuery)
    );
  }

  // 生成模拟数据
  generateMockData() {
    const mockBooks = [
      {
        title: "人类简史",
        author: "尤瓦尔·赫拉利",
        rating: 5,
        description: "从智人到智神，人类如何一步步走到今天？这是一部宏大的人类发展史，从远古智人到21世纪，跨越数百万年的历史长河，探讨了人类是如何崛起、如何创造文明，以及未来又将走向何方。",
        readDate: "2023-05-15",
        status: "finished"
      },
      {
        title: "被讨厌的勇气",
        author: "岸见一郎、古贺史健",
        rating: 4,
        description: "本书以对话体的形式，深入浅出地讲解了阿德勒心理学的核心思想，告诉你如何在日常生活中获得真正的自由和幸福。阿德勒心理学认为，人的烦恼皆源于人际关系，而要获得幸福，就需要有被讨厌的勇气。",
        readDate: "2023-03-22",
        status: "finished"
      },
      {
        title: "解忧杂货店",
        author: "东野圭吾",
        rating: 5,
        description: "僻静的街道旁有一家杂货店，只要写下烦恼投进卷帘门的投信口，第二天就会在店后的牛奶箱里得到回答。人们将困惑写成信投进杂货店，奇妙的事情随即不断发生。",
        readDate: "2023-01-18",
        status: "finished"
      },
      {
        title: "三体",
        author: "刘慈欣",
        rating: 5,
        description: "文化大革命如火如荼地进行，天文学家叶文洁在期间历经劫难，被带到军方绝秘计划'红岸工程'。叶文洁以太阳为天线，向宇宙发出地球文明的第一声啼鸣，取得了探寻外星文明的突破性进展。",
        readDate: "2023-07-08",
        status: "reading"
      },
      {
        title: "小王子",
        author: "安托万·德·圣埃克苏佩里",
        rating: 5,
        description: "这是一本关于爱与责任的童话，讲述了小王子从自己星球出发前往地球的过程中，所经历的各种历险。作者以小王子的孩子式的眼光，透视出成人的空虚、盲目，愚妄和死板教条，用浅显天真的语言写出了人类的孤独寂寞、没有根基随风流浪的命运。",
        readDate: "2023-02-14",
        status: "finished"
      },
      {
        title: "活着",
        author: "余华",
        rating: 5,
        description: "讲述了农村人福贵悲惨的人生遭遇。福贵本是个阔少爷，可他嗜赌如命，终于赌光了家业，一贫如洗。他的父亲被他活活气死，母亲则在穷困中患了重病，福贵前去求药，却在途中被国民党抓去当壮丁。经过几番波折回到家里，才知道母亲早已去世，妻子家珍含辛茹苦地带大了一双儿女。此后更加悲惨的命运一次又一次降临到福贵身上，他的妻子、儿女和孙子相继死去，最后只剩福贵和一头老牛相依为命，但老人依旧活着，仿佛比往日更加洒脱与坚强。",
        readDate: "2023-04-05",
        status: "finished"
      },
      {
        title: "百年孤独",
        author: "加西亚·马尔克斯",
        rating: 4,
        description: "作品描写了布恩迪亚家族七代人的传奇故事，以及加勒比海沿岸小镇马孔多的百年兴衰，反映了拉丁美洲一个世纪以来风云变幻的历史。作品融入神话传说、民间故事、宗教典故等神秘因素，巧妙地糅合了现实与虚幻，展现出一个瑰丽的想象世界。",
        readDate: "2023-06-30",
        status: "reading"
      },
      {
        title: "追风筝的人",
        author: "卡勒德·胡赛尼",
        rating: 5,
        description: "12岁的阿富汗富家少爷阿米尔与他父亲仆人儿子哈桑之间的友情故事，作者以温暖细腻的笔法勾勒人性的本质与救赎，读来令人荡气回肠。",
        readDate: "2023-04-28",
        status: "finished"
      },
      {
        title: "围城",
        author: "钱钟书",
        rating: 5,
        description: "《围城》是中国现代文学史上一部风格独特的讽刺小说。被誉为'新儒林外史'。小说塑造了抗战开初一类知识分子的群像，生动反映了在国家特定时期，特殊人群的行为操守、以及困惑。从另一个角度记述了当时的情景、氛围。",
        readDate: "2023-05-20",
        status: "finished"
      },
      {
        title: "月亮与六便士",
        author: "毛姆",
        rating: 4,
        description: "一个英国证券交易所的经纪人，本已有牢靠的职业和地位、美满的家庭，但却迷恋上绘画，像'被魔鬼附了体'，突然弃家出走，到巴黎去追求绘画的理想。他的行径没有人能够理解。他在异国不仅肉体受着贫穷和饥饿煎熬，而且为了寻找表现手法，精神亦在忍受痛苦折磨。经过一番离奇的遭遇后，主人公最后离开文明世界，远遁到与世隔绝的塔希提岛上。他终于找到灵魂的宁静和适合自己艺术气质的氛围。他同一个土著女子同居，创作出一幅又一幅使后世震惊的杰作。在他染上麻风病双目失明之前，曾在自己住房四壁画了一幅表现伊甸园的伟大作品。但在逝世之前，他却命令土著女子在他死后把这幅画作付之一炬。",
        readDate: "2023-06-15",
        status: "finished"
      },
      {
        title: "红楼梦",
        author: "曹雪芹",
        rating: 5,
        description: "中国古典四大名著之首，清代作家曹雪芹创作的章回体长篇小说。小说以贾、史、王、薛四大家族的兴衰为背景，以富贵公子贾宝玉为视角，描绘了一批举止见识出于须眉之上的闺阁佳人的人生百态，展现了真正的人性美和悲剧美，可以说是一部从各个角度展现中国古代社会百态的史诗性著作。",
        readDate: "2023-08-10",
        status: "reading"
      },
      {
        title: "西游记",
        author: "吴承恩",
        rating: 5,
        description: "中国古典四大名著之一，是由明代小说家吴承恩所创作的中国古代第一部浪漫主义的长篇神魔小说。主要描写了孙悟空、猪八戒、沙僧三人保护唐僧西行取经，沿途遇到八十一难，一路降妖伏魔，化险为夷，最后到达西天、取得真经的故事。",
        readDate: "2023-01-05",
        status: "finished"
      },
      {
        title: "水浒传",
        author: "施耐庵",
        rating: 4,
        description: "中国古典四大名著之一，全书描写北宋末年以宋江为首的108位好汉在梁山聚义，以及聚义之后接受招安、四处征战的故事。小说形象地描绘了农民起义从发生、发展直至失败的全过程，深刻揭示了起义的社会根源，满腔热情地歌颂了起义英雄的反抗斗争和他们的社会理想，也具体揭示了起义失败的内在历史原因。",
        readDate: "2023-02-28",
        status: "finished"
      },
      {
        title: "三国演义",
        author: "罗贯中",
        rating: 5,
        description: "中国古典四大名著之一，全名为《三国志通俗演义》。作者是元末明初的著名小说家罗贯中。描写了从东汉末年到西晋初年之间近105年的历史风云，以描写战争为主，诉说了东汉末年的群雄割据混战和魏、蜀、吴三国之间的政治和军事斗争，最终司马炎一统三国，建立晋朝的故事。反映了三国时代各类社会斗争与矛盾的转化，并概括了这一时代的历史巨变，塑造了一群叱咤风云的三国英雄人物。",
        readDate: "2023-03-15",
        status: "finished"
      },
      {
        title: "我们仨",
        author: "杨绛",
        rating: 5,
        description: "这是钱钟书夫人杨绛撰写的家庭生活回忆录。1998年，钱钟书逝世，而他和杨绛唯一的女儿钱瑗已于此前（1997年）先他们而去。在人生的伴侣离去四年后，杨绛在92岁高龄的时候用心记述了他们这个特殊家庭63年的风风雨雨、点点滴滴，结成回忆录《我们仨》。",
        readDate: "2023-07-25",
        status: "finished"
      },
      {
        title: "平凡的世界",
        author: "路遥",
        rating: 5,
        description: "这是一部全景式地表现中国当代城乡社会生活的长篇小说，全书共三部。该书以中国70年代中期到80年代中期十年间为背景，通过复杂的矛盾纠葛，以孙少安和孙少平两兄弟为中心，刻画了当时社会各阶层众多普通人的形象；劳动与爱情、挫折与追求、痛苦与欢乐、日常生活与巨大社会冲突纷繁地交织在一起，深刻地展示了普通人在大时代历史进程中所走过的艰难曲折的道路。",
        readDate: "2023-08-05",
        status: "reading"
      },
      {
        title: "人间草木",
        author: "汪曾祺",
        rating: 4,
        description: "《人间草木》是汪曾祺先生的散文精选集。在他的笔下，一草一木，一茶一饭，皆有温度，皆有诗意。文字质朴而不雕琢，情感真挚而不矫情。读他的散文，如同坐在老藤椅上，听一位阅历丰富的老者，缓缓讲述着生活中的琐碎与美好。",
        readDate: "2023-04-12",
        status: "finished"
      },
      {
        title: "天才在左疯子在右",
        author: "高铭",
        rating: 4,
        description: "本书以访谈录的形式记载了生活在另一个角落的人群（精神病患者、心理障碍者等边缘人）深刻、视角独特的所思所想，让人们可以了解到疯子抑或天才真正的内心世界。此书是国内第一本具有人文情怀的精神病患谈访录。",
        readDate: "2023-06-20",
        status: "finished"
      },
      {
        title: "深夜的文学课",
        author: "李尚龙",
        rating: 4,
        description: "这是一本关于文学的随笔集，作者李尚龙以独特的视角解读经典文学作品，探讨文学与生活的关系。书中既有对经典作品的深入分析，也有对当下社会现象的思考，语言犀利而不失温度，观点独到而富有启发。",
        readDate: "2023-07-15",
        status: "reading"
      },
      {
        title: "如何阅读一本书",
        author: "莫提默·J·艾德勒、查尔斯·范多伦",
        rating: 5,
        description: "这是一本讲解阅读的专业指南，本书初版于1940年，1972年大幅增订改写为新版。不论什么时候读，都不能不叹服作者对阅读用心之深，视野之广。不懂阅读的人，初探阅读的人，读是一本学习阅读的入门书；对阅读有所体会的人，读是一本有深度的指南书。",
        readDate: "2023-08-20",
        status: "reading"
      }
    ];

    // 检查是否已有数据
    if (this.books.length === 0) {
      // 添加书籍和笔记
      mockBooks.forEach(bookData => {
        const book = this.addBook(bookData);
        
        // 为每本书添加10条以上的笔记
        const noteCount = Math.floor(Math.random() * 5) + 10; // 10-14条笔记
        for (let i = 0; i < noteCount; i++) {
          // 根据书籍内容生成相关的笔记内容
          let noteContent = this.generateNoteContent(bookData.title, i);
          this.addNote(book.id, noteContent);
        }
      });
      
      console.log('已生成20本模拟书籍，每本包含10条以上读书笔记');
    }
  }

  // 生成笔记内容
  generateNoteContent(bookTitle, index) {
    const noteTemplates = {
      "人类简史": [
        "今天读到关于认知革命的部分，智人之所以能够征服世界，是因为我们能够创造并相信虚构的故事。这让我想到了现代社会中的各种制度和规则，其实也是基于共同的想象。",
        "农业革命真的是人类的进步吗？作者认为，从某种角度来说，农业革命是一个陷阱，让人类陷入了更辛苦的劳作和更拥挤的居住环境。这是一个很有意思的观点。",
        "金钱是有史以来最普遍也最有效的互信系统，这个比喻非常贴切。金钱的价值在于人们共同相信它有价值，这又是一个典型的虚构故事。",
        "帝国的崛起与衰落，本质上是文化和制度的扩张与融合。历史上的大帝国虽然征服了领土，但最终往往被当地文化所影响和改变。",
        "科学革命的核心是承认自己的无知，这与传统宗教和哲学有很大不同。正是这种谦卑的态度，推动了人类知识的快速增长。",
        "工业革命不仅改变了生产方式，更深刻地改变了人类的生活方式和社会组织结构。我们现在的生活，很大程度上是工业革命的结果。",
        "生物科技和信息技术的结合，可能会彻底改变人类的定义。未来的'人类'，可能与我们现在理解的人类有很大不同。",
        "快乐到底是什么？作者认为，快乐更多地取决于期望与现实的差距，而不是客观条件。这让我开始重新思考生活的意义。",
        "人类的未来会走向何方？是成为'智神'，还是被自己创造的技术所取代？这本书给了我很多思考。",
        "书中提到的'数据主义'很有前瞻性，在大数据时代，我们确实越来越依赖数据来做决策，这可能会形成一种新的宗教。",
        "认知革命、农业革命、科学革命，这三次革命塑造了人类的历史。每一次革命，都让人类的能力得到了质的飞跃，但也带来了新的问题和挑战。",
        "阅读这本书，让我对人类的历史有了更宏观的认识，也对未来有了更多的思考。历史不是线性发展的，而是充满了偶然和必然。"
      ],
      "被讨厌的勇气": [
        "今天开始读这本书，对话体的形式很新颖，让复杂的心理学理论变得容易理解。",
        "阿德勒心理学强调目的论，而不是原因论。也就是说，我们的行为不是由过去的经历决定的，而是由我们现在的目的和选择决定的。这对我很有启发。",
        "课题分离是这本书的核心概念之一。分清什么是自己的课题，什么是别人的课题，是获得自由的关键。",
        "困扰我们的不是事情本身，而是我们对事情的看法。这让我想起了埃利斯的理性情绪行为疗法。",
        "人之所以会感到痛苦，很多时候是因为我们太在意别人的评价，害怕被别人讨厌。但其实，我们不可能让所有人都喜欢我们。",
        "活在当下，关注现在的每时每刻，而不是沉浸在过去的回忆或未来的担忧中。这是一种重要的生活态度。",
        "共同体感觉是指把自己看作是某个共同体的一部分，并为这个共同体做出贡献。这种感觉能给人带来真正的幸福。",
        "勇气不是没有恐惧，而是尽管有恐惧，仍然选择去做应该做的事情。被讨厌的勇气，就是这种勇气的体现。",
        "读完这本书，我开始重新审视自己的生活方式和思维方式。很多时候，我们的烦恼其实是自找的。",
        "阿德勒心理学是一种关于勇气的心理学，它告诉我们，每个人都有改变自己的能力，只要我们有勇气去面对和行动。",
        "不要过度关注他人的评价，专注于自己的成长和进步。这是我从这本书中学到的最重要的一课。",
        "真正的自由，是即使被别人讨厌，也能坦然做自己的自由。这种自由，需要勇气去争取。"
      ],
      "解忧杂货店": [
        "这本书的设定很有趣，一个可以连接过去和未来的杂货店，帮助人们解决烦恼。",
        "每个烦恼背后，其实都有一个关于亲情、友情或爱情的故事。这些故事让我感动。",
        "人们遇到烦恼时，其实心中往往已经有了答案，只是需要有人来肯定他们的选择。",
        "浪矢爷爷的回信，不仅解决了人们的烦恼，也温暖了他们的心灵。有时候，一句鼓励的话，就能改变一个人的一生。",
        "书中的几个故事看似独立，实则相互关联，形成了一个完整的闭环。这种叙事手法很巧妙。",
        "读完这本书，我感到很温暖。在这个快节奏的社会里，我们需要更多这样的温暖和善意。",
        "每个人的人生都有自己的轨迹，我们无法预知未来，但可以把握现在，做出自己认为正确的选择。",
        "书中的人物虽然都有各自的烦恼，但他们都在努力生活，这种积极的态度值得我们学习。",
        "东野圭吾的作品总是能在悬疑中融入深刻的人性思考，这本书也不例外。",
        "解忧杂货店不仅是一个解决烦恼的地方，更是一个让人们找回自我、重新认识生活的地方。",
        "有时候，帮助别人也是在帮助自己。书中的三个小偷，在帮助别人的过程中，也完成了自我救赎。",
        "生活中总会有各种烦恼，但只要我们保持善良和真诚，总能找到解决的方法。"
      ]
    };

    // 通用笔记模板
    const commonNotes = [
      `第${index + 1}次阅读，每次读都有新的收获。`,
      `这段内容写得真好，让我深受启发。`,
      `书中的这个观点很独特，值得深入思考。`,
      `作者的文字很有感染力，让我仿佛身临其境。`,
      `读到这里，我想起了自己的经历，有很多共鸣。`,
      `这个故事告诉我们，${Math.random() > 0.5 ? '坚持' : '选择'}的重要性。`,
      `书中的人物形象很丰满，每个人都有自己的特点和故事。`,
      `这部分情节很精彩，让我忍不住一口气读完。`,
      `作者的见解很深刻，对我很有帮助。`,
      `这本书真的很值得一读，推荐给大家。`,
      `阅读是一种享受，尤其是读一本好书的时候。`,
      `书中的这段描写很细腻，让我感受到了作者的用心。`,
      `读完这一章，我对接下来的内容更加期待了。`,
      `这本书让我对${bookTitle}这个主题有了新的认识。`
    ];

    // 根据书名选择笔记内容，如果没有特定模板则使用通用模板
    const bookNotes = noteTemplates[bookTitle] || commonNotes;
    const noteIndex = index % bookNotes.length;
    return bookNotes[noteIndex];
  }
}

// 导出BookManager类，方便其他文件使用
if (typeof module !== 'undefined') {
  module.exports = BookManager;
} else {
  // 如果不是Node环境（浏览器环境），将BookManager挂载到window对象上
  window.BookManager = BookManager;
}