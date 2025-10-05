/**
 * 兴趣爱好数据生成脚本
 * 用于生成兴趣爱好分类和详情数据，并存储到localStorage
 */

// 生成唯一ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 生成示例兴趣爱好数据
function generateHobbiesData() {
  const hobbies = [
    {
      id: 'hobby_001',
      name: '摄影',
      description: '记录生活中的美好瞬间，捕捉自然与人文的精彩画面。',
      image: 'https://picsum.photos/seed/photo1/800/600',
      coverImage: 'https://picsum.photos/seed/photo-cover1/1200/600',
      detailDescription: `摄影是我生活中不可或缺的一部分。通过镜头，我学会了用不同的视角观察世界，发现日常生活中容易被忽视的美好。

从最初的手机摄影到现在的专业相机，我不断探索各种摄影技巧和风格。特别喜欢的是风景摄影和街头人文摄影，这些让我能够记录下旅途中的难忘瞬间和城市中的人文故事。

摄影不仅是一种记录方式，更是一种表达情感和思想的艺术形式。每一张照片背后都有一个故事，都承载着拍摄时的心境和感悟。`,
      works: [
        {
          id: 'work_001_01',
          title: '山间晨雾',
          image: 'https://picsum.photos/seed/photo-work1/500/500',
          description: '清晨的山间，云雾缭绕，宛如仙境',
          date: '2023-05-15'
        },
        {
          id: 'work_001_02',
          title: '城市夜景',
          image: 'https://picsum.photos/seed/photo-work2/500/500',
          description: '华灯初上的城市，展现出不一样的魅力',
          date: '2023-06-20'
        },
        {
          id: 'work_001_03',
          title: '街头瞬间',
          image: 'https://picsum.photos/seed/photo-work3/500/500',
          description: '捕捉城市中普通人的生活瞬间',
          date: '2023-07-10'
        },
        {
          id: 'work_001_04',
          title: '自然之美',
          image: 'https://picsum.photos/seed/photo-work4/500/500',
          description: '大自然的鬼斧神工，令人叹为观止',
          date: '2023-08-05'
        }
      ],
      timeline: [
        {
          id: 'timeline_001_01',
          date: '2020-03',
          title: '开始接触摄影',
          description: '购买了第一台单反相机，开始学习基础摄影知识'
        },
        {
          id: 'timeline_001_02',
          date: '2021-06',
          title: '参加摄影课程',
          description: '系统学习摄影构图、光线控制等专业知识'
        },
        {
          id: 'timeline_001_03',
          date: '2022-09',
          title: '首次摄影展',
          description: '作品《城市之光》入选当地摄影展'
        },
        {
          id: 'timeline_001_04',
          date: '2023-11',
          title: '开设摄影工作室',
          description: '与朋友合作开设了自己的摄影工作室'
        }
      ],
      stats: {
        worksCount: 4,
        timelineEvents: 4,
        lastUpdated: '2023-11-15'
      }
    },
    {
      id: 'hobby_002',
      name: '绘画',
      description: '用画笔描绘内心世界，表达情感与创意。',
      image: 'https://picsum.photos/seed/paint1/800/600',
      coverImage: 'https://picsum.photos/seed/paint-cover1/1200/600',
      detailDescription: `绘画是我表达内心世界的重要方式。从小就喜欢涂涂画画，长大后更是把绘画作为一种放松和自我表达的途径。

我尝试过多种绘画风格和媒介，包括水彩、油画、素描等。最近特别着迷于水彩画，喜欢它那种透明、流动的质感，以及在创作过程中出现的意外效果。

通过绘画，我学会了观察生活中的细节，发现美的存在。每一幅作品都是我内心世界的一个窗口，记录着我当时的情感和思考。`,
      works: [
        {
          id: 'work_002_01',
          title: '海边日落',
          image: 'https://picsum.photos/seed/paint-work1/500/500',
          description: '用水彩描绘海边日落的绚丽色彩',
          date: '2023-04-10'
        },
        {
          id: 'work_002_02',
          title: '城市速写',
          image: 'https://picsum.photos/seed/paint-work2/500/500',
          description: '用钢笔和淡彩记录城市街景',
          date: '2023-05-25'
        },
        {
          id: 'work_002_03',
          title: '花卉静物',
          image: 'https://picsum.photos/seed/paint-work3/500/500',
          description: '用油画技法描绘瓶中花卉',
          date: '2023-07-15'
        },
        {
          id: 'work_002_04',
          title: '人物肖像',
          image: 'https://picsum.photos/seed/paint-work4/500/500',
          description: '用素描表现人物的神态和情感',
          date: '2023-09-05'
        }
      ],
      timeline: [
        {
          id: 'timeline_002_01',
          date: '2018-02',
          title: '重拾绘画爱好',
          description: '工作之余重新开始绘画创作'
        },
        {
          id: 'timeline_002_02',
          date: '2019-07',
          title: '参加水彩画课程',
          description: '系统学习水彩画技巧和理论知识'
        },
        {
          id: 'timeline_002_03',
          date: '2021-10',
          title: '个人画展',
          description: '在当地艺术馆举办首次个人画展'
        },
        {
          id: 'timeline_002_04',
          date: '2023-08',
          title: '出版画集',
          description: '出版了第一本个人水彩画集'
        }
      ],
      stats: {
        worksCount: 4,
        timelineEvents: 4,
        lastUpdated: '2023-09-05'
      }
    },
    {
      id: 'hobby_003',
      name: '烹饪',
      description: '探索世界各地美食文化，创造美味佳肴。',
      image: 'https://picsum.photos/seed/cooking1/800/600',
      coverImage: 'https://picsum.photos/seed/cooking-cover1/1200/600',
      detailDescription: `烹饪是我最大的爱好之一。我喜欢探索不同国家和地区的美食文化，尝试制作各种风味的菜肴。

对我来说，烹饪不仅是为了满足味蕾，更是一种创造和分享的过程。每次看到家人和朋友品尝我做的菜时露出的笑容，我都会感到无比的满足和幸福。

近年来，我开始关注健康饮食，尝试用更健康的食材和烹饪方式来制作美食。同时，我也喜欢记录自己的烹饪过程和心得，希望能够与更多的人分享美食的乐趣。`,
      works: [
        {
          id: 'work_003_01',
          title: '法式煎牛排',
          image: 'https://picsum.photos/seed/cooking-work1/500/500',
          description: '外焦里嫩的牛排，搭配红酒酱汁',
          date: '2023-06-15'
        },
        {
          id: 'work_003_02',
          title: '日式寿司拼盘',
          image: 'https://picsum.photos/seed/cooking-work2/500/500',
          description: '精心制作的各式寿司，色彩丰富',
          date: '2023-07-20'
        },
        {
          id: 'work_003_03',
          title: '意大利手工披萨',
          image: 'https://picsum.photos/seed/cooking-work3/500/500',
          description: '薄脆的饼底，新鲜的 toppings',
          date: '2023-08-25'
        },
        {
          id: 'work_003_04',
          title: '中式红烧肉',
          image: 'https://picsum.photos/seed/cooking-work4/500/500',
          description: '肥而不腻的传统中式菜肴',
          date: '2023-09-10'
        }
      ],
      timeline: [
        {
          id: 'timeline_003_01',
          date: '2019-01',
          title: '开始学习烹饪',
          description: '受家人影响，开始学习基础烹饪技巧'
        },
        {
          id: 'timeline_003_02',
          date: '2020-05',
          title: '参加烹饪培训',
          description: '报名参加专业烹饪课程，提升技艺'
        },
        {
          id: 'timeline_003_03',
          date: '2022-03',
          title: '开设美食博客',
          description: '创建个人美食博客，分享烹饪心得',
        },
        {
          id: 'timeline_003_04',
          date: '2023-10',
          title: '参加美食节',
          description: '在当地美食节展示自己的特色菜肴'
        }
      ],
      stats: {
        worksCount: 4,
        timelineEvents: 4,
        lastUpdated: '2023-10-15'
      }
    },
    {
      id: 'hobby_004',
      name: '编程',
      description: '用代码创造工具，解决问题，实现创意。',
      image: 'https://picsum.photos/seed/programming1/800/600',
      coverImage: 'https://picsum.photos/seed/programming-cover1/1200/600',
      detailDescription: `编程对我来说既是一种职业技能，也是一种充满乐趣的爱好。我喜欢通过编写代码来解决实际问题，实现自己的创意想法。

从最初的HTML、CSS到现在的JavaScript、Python等多种编程语言，我不断学习和探索新的技术和框架。编程让我学会了逻辑思维和问题解决能力，也让我能够创造出有实际价值的应用和工具。

除了专业领域的项目，我也喜欢开发一些个人项目，比如这个个人成长记录网站。通过这些项目，我不仅提升了自己的技术水平，也找到了一种表达自我的方式。`,
      works: [
        {
          id: 'work_004_01',
          title: '个人博客系统',
          image: 'https://picsum.photos/seed/programming-work1/500/500',
          description: '使用React和Node.js开发的个人博客系统',
          date: '2022-11-20'
        },
        {
          id: 'work_004_02',
          title: '数据可视化工具',
          image: 'https://picsum.photos/seed/programming-work2/500/500',
          description: '基于ECharts开发的数据可视化仪表盘',
          date: '2023-02-15'
        },
        {
          id: 'work_004_03',
          title: '个人成长记录网站',
          image: 'https://picsum.photos/seed/programming-work3/500/500',
          description: '记录个人兴趣爱好、读书、旅行等成长历程',
          date: '2023-05-10'
        },
        {
          id: 'work_004_04',
          title: '简易记账应用',
          image: 'https://picsum.photos/seed/programming-work4/500/500',
          description: '基于Vue.js开发的个人财务管理应用',
          date: '2023-08-05'
        }
      ],
      timeline: [
        {
          id: 'timeline_004_01',
          date: '2017-09',
          title: '开始学习编程',
          description: '自学HTML、CSS和JavaScript基础'
        },
        {
          id: 'timeline_004_02',
          date: '2019-03',
          title: '转行成为前端开发',
          description: '从零基础到专业前端开发工程师'
        },
        {
          id: 'timeline_004_03',
          date: '2021-07',
          title: '学习后端技术',
          description: '开始学习Node.js和数据库知识',
        },
        {
          id: 'timeline_004_04',
          date: '2023-04',
          title: '全栈开发项目',
          description: '独立完成多个全栈开发项目'
        }
      ],
      stats: {
        worksCount: 4,
        timelineEvents: 4,
        lastUpdated: '2023-08-05'
      }
    }
  ];

  return hobbies;
}

// 存储数据到localStorage
function storeHobbiesData() {
  try {
    const hobbiesData = generateHobbiesData();
    
    // 检查是否已经引入了StorageManager
    if (typeof StorageManager !== 'undefined') {
      // 使用StorageManager存储数据
      const result = StorageManager.setItem(StorageManager.KEYS.HOBBIES, hobbiesData);
      
      if (result) {
        console.log('兴趣爱好数据存储成功！');
        return true;
      } else {
        console.error('兴趣爱好数据存储失败！');
        return false;
      }
    } else {
      // 如果没有StorageManager，则直接使用localStorage
      localStorage.setItem('personal_growth_hobbies', JSON.stringify(hobbiesData));
      console.log('兴趣爱好数据存储成功！');
      return true;
    }
  } catch (error) {
    console.error('存储兴趣爱好数据时发生错误：', error);
    return false;
  }
}

// 生成并存储数据
function initHobbiesData() {
  // 检查是否已经存在数据
  let existingData = null;
  
  if (typeof StorageManager !== 'undefined') {
    existingData = StorageManager.getItem(StorageManager.KEYS.HOBBIES);
  } else {
    existingData = localStorage.getItem('personal_growth_hobbies');
    existingData = existingData ? JSON.parse(existingData) : null;
  }
  
  // 如果不存在数据或数据为空，则生成新数据
  if (!existingData || existingData.length === 0) {
    return storeHobbiesData();
  } else {
    console.log('兴趣爱好数据已存在，跳过生成。');
    return true;
  }
}

// 当页面加载完成时初始化数据
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', function() {
    initHobbiesData();
  });
}

// 导出函数，方便在其他地方调用
if (typeof module !== 'undefined') {
  module.exports = {
    generateHobbiesData,
    storeHobbiesData,
    initHobbiesData
  };
}