// 宠物数据生成模块

// 确保StorageManager已加载
if (typeof StorageManager === 'undefined') {
  console.error('StorageManager is not loaded');
}

/**
 * 生成宠物示例数据
 */
function generatePetsData() {
  // 示例宠物数据
  const petsData = {
    id: 'pet_001',
    name: '奥利奥',
    type: '猫',
    breed: '英国短毛猫',
    gender: '公',
    birthDate: '2022-03-15',
    avatar: 'https://picsum.photos/seed/cat1/200/200',
    description: '奥利奥是一只可爱的英短蓝猫，性格温顺粘人，喜欢撒娇和玩逗猫棒。平时最爱做的事情就是在沙发上晒太阳，偶尔也会调皮地打碎杯子。',
    personalityTags: ['温顺', '粘人', '聪明', '调皮', '爱撒娇'],
    weightRecords: [
      { date: '2022-03-15', weight: 0.15 },
      { date: '2022-04-15', weight: 0.5 },
      { date: '2022-05-15', weight: 0.85 },
      { date: '2022-06-15', weight: 1.2 },
      { date: '2022-07-15', weight: 1.55 },
      { date: '2022-08-15', weight: 1.9 },
      { date: '2022-09-15', weight: 2.25 },
      { date: '2022-10-15', weight: 2.5 },
      { date: '2022-11-15', weight: 2.75 },
      { date: '2022-12-15', weight: 3.0 },
      { date: '2023-01-15', weight: 3.2 },
      { date: '2023-02-15', weight: 3.4 },
      { date: '2023-03-15', weight: 3.55 },
      { date: '2023-04-15', weight: 3.7 },
      { date: '2023-05-15', weight: 3.85 }
    ],
    growthRecords: [
      {
        id: 'gr_001',
        date: '2022-03-15',
        title: '奥利奥出生啦！',
        description: '今天奥利奥来到了这个世界，是一窝小猫中最活泼的一只。',
        type: 'event'
      },
      {
        id: 'gr_002',
        date: '2022-04-20',
        title: '第一次打疫苗',
        description: '奥利奥第一次去宠物医院打疫苗，虽然很害怕但很勇敢。',
        type: 'event'
      },
      {
        id: 'gr_003',
        date: '2022-06-10',
        title: '学会使用猫砂盆',
        description: '奥利奥终于学会了使用猫砂盆，是个聪明的小猫！',
        type: 'milestone'
      },
      {
        id: 'gr_004',
        date: '2022-08-05',
        title: '第一次洗澡',
        description: '奥利奥第一次洗澡，全程都在惨叫，不过洗完后香喷喷的。',
        type: 'event'
      },
      {
        id: 'gr_005',
        date: '2022-10-15',
        title: '开始掉毛',
        description: '秋天到了，奥利奥开始掉毛，家里到处都是猫毛。',
        type: 'event'
      },
      {
        id: 'gr_006',
        date: '2023-01-20',
        title: '第一次外出',
        description: '带奥利奥第一次出门晒太阳，他紧张得缩成一团。',
        type: 'event'
      },
      {
        id: 'gr_007',
        date: '2023-03-15',
        title: '一周岁生日',
        description: '奥利奥一周岁了！给他买了蛋糕和新玩具，他很开心。',
        type: 'milestone'
      }
    ],
    photos: [
      {
        id: 'photo_001',
        url: 'https://picsum.photos/seed/cat1/600/400',
        date: '2022-03-15',
        description: '奥利奥出生第一天',
        likes: 32,
        tags: ['出生', '小猫'],
        width: 600,
        height: 400
      },
      {
        id: 'photo_002',
        url: 'https://picsum.photos/seed/cat2/600/800',
        date: '2022-04-20',
        description: '打疫苗前的留念',
        likes: 25,
        tags: ['疫苗', '医院'],
        width: 600,
        height: 800
      },
      {
        id: 'photo_003',
        url: 'https://picsum.photos/seed/cat3/800/600',
        date: '2022-06-10',
        description: '在沙发上睡觉',
        likes: 45,
        tags: ['睡觉', '可爱'],
        width: 800,
        height: 600
      },
      {
        id: 'photo_004',
        url: 'https://picsum.photos/seed/cat4/600/400',
        date: '2022-08-05',
        description: '洗完澡香喷喷',
        likes: 38,
        tags: ['洗澡', '干净'],
        width: 600,
        height: 400
      },
      {
        id: 'photo_005',
        url: 'https://picsum.photos/seed/cat5/600/900',
        date: '2022-10-15',
        description: '玩逗猫棒',
        likes: 52,
        tags: ['玩耍', '活泼'],
        width: 600,
        height: 900
      },
      {
        id: 'photo_006',
        url: 'https://picsum.photos/seed/cat6/800/600',
        date: '2023-01-20',
        description: '第一次出门',
        likes: 41,
        tags: ['外出', '害怕'],
        width: 800,
        height: 600
      },
      {
        id: 'photo_007',
        url: 'https://picsum.photos/seed/cat7/600/400',
        date: '2023-03-15',
        description: '一周岁生日',
        likes: 65,
        tags: ['生日', '蛋糕'],
        width: 600,
        height: 400
      }
    ],
    dailyDiaries: [
      {
        id: 'diary_001',
        date: '2023-05-01',
        content: '今天奥利奥特别调皮，把我的笔记本电脑从桌子上推下去了，幸好没坏。不过他好像知道自己做错了，一直用无辜的眼神看着我，真是拿他没办法。',
        tags: ['调皮', '电脑']
      },
      {
        id: 'diary_002',
        date: '2023-05-05',
        content: '带奥利奥去做了绝育手术，手术很成功。回来后他很没精神，一直在睡觉，希望他能快点恢复。',
        tags: ['绝育', '恢复']
      },
      {
        id: 'diary_003',
        date: '2023-05-10',
        content: '奥利奥终于恢复活力了！今天给他买了新的猫抓板，他特别喜欢，一直在上面磨爪子。',
        tags: ['恢复', '新玩具']
      },
      {
        id: 'diary_004',
        date: '2023-05-15',
        content: '今天称了体重，奥利奥已经3.85公斤了！比上个月重了0.15公斤，看来最近吃得不错。',
        tags: ['体重', '成长']
      },
      {
        id: 'diary_005',
        date: '2023-05-20',
        content: '奥利奥今天学会了新技能！他居然会自己开抽屉找零食，真是太聪明了。看来以后要把零食藏得更好了。',
        tags: ['聪明', '技能']
      },
      {
        id: 'diary_006',
        date: '2023-05-25',
        content: '外面下雨了，奥利奥一直在窗边看雨，看得特别入神。可能是在想什么时候才能出去玩吧。',
        tags: ['下雨', '观察']
      },
      {
        id: 'diary_007',
        date: '2023-05-30',
        content: '今天给奥利奥换了新的猫粮，他居然很喜欢吃！以前换粮他总是挑三拣四的，这次倒是很给面子。',
        tags: ['换粮', '饮食']
      }
    ]
  };

  // 保存到localStorage
  if (typeof StorageManager !== 'undefined') {
    StorageManager.setItem(StorageManager.KEYS.PETS, [petsData]);
    console.log('宠物数据已生成并保存到localStorage');
  } else {
    console.error('StorageManager is not available');
  }

  return petsData;
}

/**
 * 初始化宠物数据
 * 如果localStorage中没有宠物数据，则生成示例数据
 */
function initPetsData() {
  // 检查是否已有宠物数据
  let petsData = null;
  if (typeof StorageManager !== 'undefined') {
    petsData = StorageManager.getItem(StorageManager.KEYS.PETS);
  }

  // 如果没有数据，则生成示例数据
  if (!petsData || petsData.length === 0) {
    return generatePetsData();
  }

  return petsData;
}

// 导出函数，使其可以在其他文件中使用
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = { generatePetsData, initPetsData };
} else {
  // 浏览器环境下挂载到window对象
  window.generatePetsData = generatePetsData;
  window.initPetsData = initPetsData;
}