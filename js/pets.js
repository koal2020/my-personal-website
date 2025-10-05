// 宠物模块主脚本

// 确保StorageManager已加载
if (typeof StorageManager === 'undefined') {
  console.error('StorageManager is not loaded');
}

// 确保ECharts已加载
if (typeof echarts === 'undefined') {
  console.error('ECharts is not loaded');
}

/**
 * 宠物管理器类
 */
class PetsManager {
  constructor() {
    this.petData = null;
    this.currentTab = 'profile';
    this.currentMonth = new Date();
    this.weightChart = null;
    this.init();
  }

  /**
   * 初始化宠物模块
   */
  async init() {
    // 初始化数据
    this.initData();

    // 初始化UI
    this.initUI();

    // 绑定事件
    this.bindEvents();

    // 初始化筛选和搜索
    this.initFilters();

    // 渲染当前Tab
    this.renderCurrentTab();
  }

  /**
   * 初始化数据
   */
  initData() {
    // 尝试从localStorage获取数据
    if (typeof StorageManager !== 'undefined') {
      this.petData = StorageManager.getItem(StorageManager.KEYS.PETS);
    }

    // 如果没有数据，则初始化数据
    if (!this.petData || this.petData.length === 0) {
      if (typeof initPetsData !== 'undefined') {
        this.petData = initPetsData();
      } else {
        console.warn('initPetsData function is not available, creating mock data...');
        // 创建模拟数据
        this.petData = this.createMockPetData();
      }
    }

    // 取第一个宠物作为当前宠物
    this.currentPet = Array.isArray(this.petData) ? this.petData[0] : this.petData;
  }

  /**
   * 创建模拟宠物数据
   */
  createMockPetData() {
    const mockData = {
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
        }
      ]
    };

    // 保存到localStorage
    if (typeof StorageManager !== 'undefined') {
      StorageManager.setItem(StorageManager.KEYS.PETS, [mockData]);
    }

    return [mockData];
  }

  /**
   * 初始化UI
   */
  initUI() {
    // 获取DOM元素
    this.tabButtons = document.querySelectorAll('.tab-button');
    this.tabContents = document.querySelectorAll('.tab-content');
    this.petInfoCard = document.querySelector('.pet-info-card');
    this.weightChartContainer = document.querySelector('#weight-chart');
    this.timelineContainer = document.querySelector('.timeline');
    this.photoMasonry = document.querySelector('.photo-masonry');
    this.calendarContainer = document.querySelector('.calendar-days');
    this.calendarMonth = document.querySelector('.calendar-month');
    this.diaryList = document.querySelector('.diary-list');
    this.addRecordBtn = document.querySelector('.add-record-btn');
    this.modal = document.querySelector('.modal');
    this.modalClose = document.querySelector('.modal-close');
    this.modalSubmit = document.querySelector('.modal-submit');
    this.modalCancel = document.querySelector('.modal-cancel');
    this.calendarPrevBtn = document.querySelector('.calendar-prev');
    this.calendarNextBtn = document.querySelector('.calendar-next');
    this.photoFilter = document.querySelector('#photo-filter');
    this.diarySearch = document.querySelector('#diary-search');
  }

  /**
   * 绑定事件
   */
  bindEvents() {
    // Tab切换事件
    this.tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const tabId = button.dataset.tab;
        this.switchTab(tabId);
      });
    });

    // 添加记录按钮事件
    if (this.addRecordBtn) {
      this.addRecordBtn.addEventListener('click', () => {
        this.openModal('addRecord');
      });
    }

    // 关闭模态框事件
    if (this.modalClose) {
      this.modalClose.addEventListener('click', () => {
        this.closeModal();
      });
    }

    // 模态框提交事件
    if (this.modalSubmit) {
      this.modalSubmit.addEventListener('click', () => {
        this.submitModal();
      });
    }

    // 模态框取消事件
    if (this.modalCancel) {
      this.modalCancel.addEventListener('click', () => {
        this.closeModal();
      });
    }

    // 点击模态框外部关闭
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.closeModal();
        }
      });
    }

    // 日历导航事件
    if (this.calendarPrevBtn) {
      this.calendarPrevBtn.addEventListener('click', () => {
        this.currentMonth.setMonth(this.currentMonth.getMonth() - 1);
        this.renderCalendar();
      });
    }

    if (this.calendarNextBtn) {
      this.calendarNextBtn.addEventListener('click', () => {
        this.currentMonth.setMonth(this.currentMonth.getMonth() + 1);
        this.renderCalendar();
      });
    }

    // 照片点赞事件（委托）
    if (this.photoMasonry) {
      this.photoMasonry.addEventListener('click', (e) => {
        const likeBtn = e.target.closest('.photo-like');
        if (likeBtn) {
          e.stopPropagation();
          this.toggleLike(likeBtn);
        }
      });
    }

    // 照片筛选事件
    if (this.photoFilter) {
      this.photoFilter.addEventListener('change', () => {
        this.filterPhotos();
      });
    }

    // 日记搜索事件
    if (this.diarySearch) {
      this.diarySearch.addEventListener('input', () => {
        this.searchDiaries();
      });
    }
  }

  /**
   * 初始化筛选和搜索
   */
  initFilters() {
    // 初始化照片筛选
    this.currentPhotoFilter = 'all';
    
    // 初始化日记搜索
    this.currentSearchQuery = '';
  }

  /**
   * 筛选照片
   */
  filterPhotos() {
    if (!this.currentPet || !this.photoFilter) return;

    const filterValue = this.photoFilter.value;
    this.currentPhotoFilter = filterValue;

    let photos = [...this.currentPet.photos];

    // 根据筛选条件排序
    switch (filterValue) {
      case 'newest':
        // 按日期降序排列
        photos.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'most-liked':
        // 按点赞数降序排列
        photos.sort((a, b) => b.likes - a.likes);
        break;
      default:
        // 默认按日期降序排列
        photos.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // 重新渲染照片
    this.renderFilteredPhotos(photos);
  }

  /**
   * 渲染筛选后的照片
   */
  renderFilteredPhotos(photos) {
    if (!this.photoMasonry) return;

    // 渲染照片
    this.photoMasonry.innerHTML = photos.map(photo => {
      const date = new Date(photo.date);
      const formattedDate = `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, '0')}月${String(date.getDate()).padStart(2, '0')}日`;
      
      return `
        <div class="photo-item" data-id="${photo.id}">
          <img src="${photo.url}" alt="${photo.description}">
          <div class="photo-overlay">
            <div class="photo-date">${formattedDate}</div>
          </div>
          <div class="photo-like" data-photo-id="${photo.id}">
            <i class="far fa-heart"></i>
            <span>${photo.likes}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  /**
   * 搜索日记
   */
  searchDiaries() {
    if (!this.currentPet || !this.diarySearch) return;

    const searchQuery = this.diarySearch.value.toLowerCase().trim();
    this.currentSearchQuery = searchQuery;

    let diaries = [...this.currentPet.dailyDiaries];

    // 如果有搜索查询，则筛选日记
    if (searchQuery) {
      diaries = diaries.filter(diary => 
        diary.content.toLowerCase().includes(searchQuery) || 
        diary.tags.some(tag => tag.toLowerCase().includes(searchQuery))
      );
    }

    // 按日期排序
    diaries.sort((a, b) => new Date(b.date) - new Date(a.date));

    // 重新渲染日记
    this.renderFilteredDiaries(diaries);
  }

  /**
   * 渲染筛选后的日记
   */
  renderFilteredDiaries(diaries) {
    if (!this.diaryList) return;

    // 渲染日记
    if (diaries.length === 0) {
      this.diaryList.innerHTML = '<p class="no-records">没有找到匹配的记录</p>';
      return;
    }

    this.diaryList.innerHTML = diaries.map(diary => {
      const date = new Date(diary.date);
      const formattedDate = `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, '0')}月${String(date.getDate()).padStart(2, '0')}日`;
      
      return `
        <div class="diary-entry">
          <div class="diary-header">
            <div class="diary-date">${formattedDate}</div>
            <div class="diary-actions">
              <button class="diary-action-btn edit-btn" data-id="${diary.id}">
                <i class="fas fa-edit"></i>
              </button>
              <button class="diary-action-btn delete-btn" data-id="${diary.id}">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div class="diary-content">${diary.content}</div>
          <div class="diary-tags">
            ${diary.tags.map(tag => `<span class="diary-tag">${tag}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');

    // 绑定编辑和删除事件
    this.diaryList.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const diaryId = btn.dataset.id;
        this.openModal('editDiary', diaryId);
      });
    });

    this.diaryList.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const diaryId = btn.dataset.id;
        this.deleteDiary(diaryId);
      });
    });
  }

  /**
   * 切换Tab
   */
  switchTab(tabId) {
    // 更新当前Tab
    this.currentTab = tabId;

    // 更新Tab按钮状态
    this.tabButtons.forEach(button => {
      if (button.dataset.tab === tabId) {
        button.classList.add('active');
      } else {
        button.classList.remove('active');
      }
    });

    // 更新Tab内容显示
    this.tabContents.forEach(content => {
      if (content.id === `${tabId}-tab`) {
        content.classList.add('active');
      } else {
        content.classList.remove('active');
      }
    });

    // 渲染当前Tab内容
    this.renderCurrentTab();
  }

  /**
   * 渲染当前Tab内容
   */
  renderCurrentTab() {
    switch (this.currentTab) {
      case 'profile':
        this.renderPetProfile();
        break;
      case 'growth':
        this.renderGrowthRecords();
        break;
      case 'photos':
        // 如果有筛选条件，则使用筛选后的渲染
        if (this.currentPhotoFilter && this.currentPhotoFilter !== 'all') {
          this.filterPhotos();
        } else {
          this.renderPhotos();
        }
        break;
      case 'daily':
        this.renderCalendar();
        // 如果有搜索查询，则使用搜索后的渲染
        if (this.currentSearchQuery && this.currentSearchQuery !== '') {
          this.searchDiaries();
        } else {
          this.renderDiaries();
        }
        break;
    }
  }

  /**
   * 渲染宠物档案
   */
  renderPetProfile() {
    if (!this.currentPet || !this.petInfoCard) return;

    // 渲染宠物基本信息
    const petBasicInfo = this.currentPet;
    const birthDate = new Date(petBasicInfo.birthDate);
    const now = new Date();
    const ageInMonths = (now.getFullYear() - birthDate.getFullYear()) * 12 + (now.getMonth() - birthDate.getMonth());
    const ageText = ageInMonths < 12 ? `${ageInMonths}个月` : `${Math.floor(ageInMonths / 12)}岁${ageInMonths % 12}个月`;

    this.petInfoCard.innerHTML = `
      <div class="pet-basic-info">
        <div class="pet-avatar">
          <img src="${petBasicInfo.avatar}" alt="${petBasicInfo.name}">
        </div>
        <div>
          <h2 class="pet-name">${petBasicInfo.name}</h2>
          <div class="pet-meta">
            <div class="pet-meta-item">
              <i class="fas fa-paw"></i>
              <span>${petBasicInfo.breed}</span>
            </div>
            <div class="pet-meta-item">
              <i class="fas fa-venus-mars"></i>
              <span>${petBasicInfo.gender}</span>
            </div>
            <div class="pet-meta-item">
              <i class="fas fa-birthday-cake"></i>
              <span>${ageText}</span>
            </div>
          </div>
        </div>
      </div>
      <p class="pet-description">${petBasicInfo.description}</p>
      <div class="pet-tags">
        ${petBasicInfo.personalityTags.map(tag => `<span class="pet-tag">${tag}</span>`).join('')}
      </div>
    `;

    // 渲染体重折线图
    this.renderWeightChart();
  }

  /**
   * 渲染体重折线图
   */
  renderWeightChart() {
    if (!this.currentPet || !this.weightChartContainer || typeof echarts === 'undefined') return;

    // 准备数据
    const weightRecords = this.currentPet.weightRecords || [];
    const dates = weightRecords.map(record => {
      const date = new Date(record.date);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    });
    const weights = weightRecords.map(record => record.weight);

    // 初始化图表
    if (!this.weightChart) {
      this.weightChart = echarts.init(this.weightChartContainer);

      // 响应式调整
      window.addEventListener('resize', () => {
        if (this.weightChart) {
          this.weightChart.resize();
        }
      });
    }

    // 配置图表
    const option = {
      title: {
        text: '体重成长曲线',
        left: 'center',
        textStyle: {
          fontSize: 16,
          fontWeight: 'normal'
        }
      },
      tooltip: {
        trigger: 'axis',
        formatter: function(params) {
          const date = params[0].name;
          const weight = params[0].value;
          return `${date}<br/>体重: ${weight} kg`;
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: dates,
        axisLabel: {
          interval: Math.floor(dates.length / 10) || 1
        }
      },
      yAxis: {
        type: 'value',
        name: '体重 (kg)',
        nameLocation: 'middle',
        nameGap: 30
      },
      series: [{
        name: '体重',
        type: 'line',
        smooth: true,
        data: weights,
        lineStyle: {
          color: '#667eea'
        },
        itemStyle: {
          color: '#667eea'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
            { offset: 1, color: 'rgba(102, 126, 234, 0.1)' }
          ])
        }
      }]
    };

    // 设置图表配置
    this.weightChart.setOption(option);
  }

  /**
   * 渲染成长记录
   */
  renderGrowthRecords() {
    if (!this.currentPet || !this.timelineContainer) return;

    const growthRecords = this.currentPet.growthRecords || [];

    // 按日期排序
    growthRecords.sort((a, b) => new Date(b.date) - new Date(a.date));

    // 渲染时间轴
    this.timelineContainer.innerHTML = growthRecords.map(record => {
      const date = new Date(record.date);
      const formattedDate = `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, '0')}月${String(date.getDate()).padStart(2, '0')}日`;
      const isWeightRecord = record.weight !== undefined;
      const weightHtml = isWeightRecord ? `<div class="timeline-weight">体重: ${record.weight} kg</div>` : '';
      
      return `
        <div class="timeline-item ${isWeightRecord ? 'weight' : ''}">
          <div class="timeline-content">
            <div class="timeline-date">${formattedDate}</div>
            <h3 class="timeline-title">${record.title}</h3>
            <p class="timeline-description">${record.description}</p>
            ${weightHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  /**
   * 渲染照片合集
   */
  renderPhotos() {
    if (!this.currentPet || !this.photoMasonry) return;

    const photos = this.currentPet.photos || [];

    // 按日期排序
    photos.sort((a, b) => new Date(b.date) - new Date(a.date));

    // 渲染照片
    this.photoMasonry.innerHTML = photos.map(photo => {
      const date = new Date(photo.date);
      const formattedDate = `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, '0')}月${String(date.getDate()).padStart(2, '0')}日`;
      
      return `
        <div class="photo-item" data-id="${photo.id}">
          <img src="${photo.url}" alt="${photo.description}">
          <div class="photo-overlay">
            <div class="photo-date">${formattedDate}</div>
          </div>
          <div class="photo-like" data-photo-id="${photo.id}">
            <i class="far fa-heart"></i>
            <span>${photo.likes}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  /**
   * 渲染日历
   */
  renderCalendar() {
    if (!this.currentPet || !this.calendarContainer || !this.calendarMonth) return;

    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();

    // 更新月份显示
    this.calendarMonth.textContent = `${year}年${month + 1}月`;

    // 获取当月第一天是星期几
    const firstDay = new Date(year, month, 1).getDay();
    
    // 获取当月的天数
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // 获取上个月的天数
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // 清空日历
    this.calendarContainer.innerHTML = '';

    // 渲染上个月的日期
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      const date = new Date(year, month - 1, day);
      const hasRecord = this.hasDiaryRecord(date);
      
      const dayElement = document.createElement('div');
      dayElement.classList.add('calendar-day', 'other-month');
      if (hasRecord) dayElement.classList.add('has-record');
      dayElement.textContent = day;
      this.calendarContainer.appendChild(dayElement);
    }

    // 渲染当月的日期
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
    
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      const hasRecord = this.hasDiaryRecord(date);
      
      const dayElement = document.createElement('div');
      dayElement.classList.add('calendar-day');
      if (isCurrentMonth && today.getDate() === i) dayElement.classList.add('today');
      if (hasRecord) dayElement.classList.add('has-record');
      dayElement.textContent = i;
      dayElement.dataset.date = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      
      // 添加点击事件
      dayElement.addEventListener('click', () => {
        this.filterDiariesByDate(date);
      });
      
      this.calendarContainer.appendChild(dayElement);
    }

    // 计算需要渲染的下个月的日期数量
    const totalDays = firstDay + daysInMonth;
    const nextMonthDays = 42 - totalDays; // 6行7列 = 42天

    // 渲染下个月的日期
    for (let i = 1; i <= nextMonthDays; i++) {
      const dayElement = document.createElement('div');
      dayElement.classList.add('calendar-day', 'other-month');
      dayElement.textContent = i;
      this.calendarContainer.appendChild(dayElement);
    }
  }

  /**
   * 检查指定日期是否有日记记录
   */
  hasDiaryRecord(date) {
    if (!this.currentPet || !this.currentPet.dailyDiaries) return false;
    
    const dateStr = date.toISOString().split('T')[0];
    return this.currentPet.dailyDiaries.some(diary => diary.date === dateStr);
  }

  /**
   * 渲染日记列表
   */
  renderDiaries(filterDate = null) {
    if (!this.currentPet || !this.diaryList) return;

    let diaries = this.currentPet.dailyDiaries || [];

    // 按日期排序
    diaries.sort((a, b) => new Date(b.date) - new Date(a.date));

    // 过滤日期
    if (filterDate) {
      const dateStr = filterDate.toISOString().split('T')[0];
      diaries = diaries.filter(diary => diary.date === dateStr);
    }

    // 渲染日记
    if (diaries.length === 0) {
      this.diaryList.innerHTML = '<p class="no-records">暂无记录</p>';
      return;
    }

    this.diaryList.innerHTML = diaries.map(diary => {
      const date = new Date(diary.date);
      const formattedDate = `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, '0')}月${String(date.getDate()).padStart(2, '0')}日`;
      
      return `
        <div class="diary-entry">
          <div class="diary-header">
            <div class="diary-date">${formattedDate}</div>
            <div class="diary-actions">
              <button class="diary-action-btn edit-btn" data-id="${diary.id}">
                <i class="fas fa-edit"></i>
              </button>
              <button class="diary-action-btn delete-btn" data-id="${diary.id}">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div class="diary-content">${diary.content}</div>
          <div class="diary-tags">
            ${diary.tags.map(tag => `<span class="diary-tag">${tag}</span>`).join('')}
          </div>
        </div>
      `;
    }).join('');

    // 绑定编辑和删除事件
    this.diaryList.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const diaryId = btn.dataset.id;
        this.openModal('editDiary', diaryId);
      });
    });

    this.diaryList.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const diaryId = btn.dataset.id;
        this.deleteDiary(diaryId);
      });
    });
  }

  /**
   * 按日期过滤日记
   */
  filterDiariesByDate(date) {
    this.renderDiaries(date);
  }

  /**
   * 打开模态框
   */
  openModal(type, id = null) {
    if (!this.modal) return;

    // 保存当前操作类型
    this.currentModalType = type;
    this.currentModalId = id;

    // 根据类型设置模态框内容
    switch (type) {
      case 'addRecord':
        this.modal.querySelector('.modal-title').textContent = '添加成长记录';
        this.modal.querySelector('.modal-body').innerHTML = `
          <div class="form-group">
            <label class="form-label" for="record-date">日期</label>
            <input type="date" id="record-date" class="form-input" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="record-title">标题</label>
            <input type="text" id="record-title" class="form-input" placeholder="输入记录标题" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="record-description">描述</label>
            <textarea id="record-description" class="form-textarea" placeholder="输入记录描述" required></textarea>
          </div>
        `;
        break;
      case 'editDiary':
        const diary = this.currentPet.dailyDiaries.find(d => d.id === id);
        if (diary) {
          this.modal.querySelector('.modal-title').textContent = '编辑日记';
          this.modal.querySelector('.modal-body').innerHTML = `
            <div class="form-group">
              <label class="form-label" for="diary-date">日期</label>
              <input type="date" id="diary-date" class="form-input" value="${diary.date}" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="diary-content">内容</label>
              <textarea id="diary-content" class="form-textarea" required>${diary.content}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label" for="diary-tags">标签</label>
              <input type="text" id="diary-tags" class="form-input" placeholder="用逗号分隔" value="${diary.tags.join(', ')}">
            </div>
          `;
        }
        break;
    }

    // 显示模态框
    this.modal.classList.add('active');
  }

  /**
   * 关闭模态框
   */
  closeModal() {
    if (!this.modal) return;
    this.modal.classList.remove('active');
  }

  /**
   * 提交模态框
   */
  submitModal() {
    switch (this.currentModalType) {
      case 'addRecord':
        this.addGrowthRecord();
        break;
      case 'editDiary':
        this.updateDiary();
        break;
    }
  }

  /**
   * 添加成长记录
   */
  addGrowthRecord() {
    const date = document.getElementById('record-date').value;
    const title = document.getElementById('record-title').value;
    const description = document.getElementById('record-description').value;

    if (!date || !title || !description) {
      alert('请填写完整信息');
      return;
    }

    // 创建新记录
    const newRecord = {
      id: `gr_${Date.now()}`,
      date,
      title,
      description,
      type: 'event'
    };

    // 添加到数据中
    if (!this.currentPet.growthRecords) {
      this.currentPet.growthRecords = [];
    }
    this.currentPet.growthRecords.push(newRecord);

    // 保存到localStorage
    this.saveData();

    // 重新渲染
    this.renderGrowthRecords();

    // 关闭模态框
    this.closeModal();
  }

  /**
   * 更新日记
   */
  updateDiary() {
    const date = document.getElementById('diary-date').value;
    const content = document.getElementById('diary-content').value;
    const tagsInput = document.getElementById('diary-tags').value;
    const tags = tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag);

    if (!date || !content) {
      alert('请填写完整信息');
      return;
    }

    // 查找并更新日记
    const diaryIndex = this.currentPet.dailyDiaries.findIndex(d => d.id === this.currentModalId);
    if (diaryIndex !== -1) {
      this.currentPet.dailyDiaries[diaryIndex] = {
        ...this.currentPet.dailyDiaries[diaryIndex],
        date,
        content,
        tags
      };

      // 保存到localStorage
      this.saveData();

      // 重新渲染
      this.renderDiaries();
    }

    // 关闭模态框
    this.closeModal();
  }

  /**
   * 删除日记
   */
  deleteDiary(diaryId) {
    if (confirm('确定要删除这条日记吗？')) {
      // 过滤掉要删除的日记
      this.currentPet.dailyDiaries = this.currentPet.dailyDiaries.filter(d => d.id !== diaryId);

      // 保存到localStorage
      this.saveData();

      // 重新渲染
      this.renderDiaries();
    }
  }

  /**
   * 切换照片点赞状态
   */
  toggleLike(likeBtn) {
    const photoId = likeBtn.dataset.photoId;
    const photo = this.currentPet.photos.find(p => p.id === photoId);
    
    if (photo) {
      const isLiked = likeBtn.classList.contains('liked');
      
      if (isLiked) {
        photo.likes--;
        likeBtn.classList.remove('liked');
        likeBtn.innerHTML = '<i class="far fa-heart"></i><span>' + photo.likes + '</span>';
      } else {
        photo.likes++;
        likeBtn.classList.add('liked');
        likeBtn.innerHTML = '<i class="fas fa-heart"></i><span>' + photo.likes + '</span>';
      }

      // 保存到localStorage
      this.saveData();
    }
  }

  /**
   * 保存数据到localStorage
   */
  saveData() {
    if (typeof StorageManager !== 'undefined') {
      StorageManager.setItem(StorageManager.KEYS.PETS, [this.currentPet]);
    }
  }
}

// 当DOM加载完成后初始化宠物管理器
document.addEventListener('DOMContentLoaded', () => {
  // 延迟初始化，确保所有依赖都已加载
  setTimeout(() => {
    window.petsManager = new PetsManager();
  }, 100);
});