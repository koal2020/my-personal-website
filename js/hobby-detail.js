/**
 * 兴趣爱好详情页面功能逻辑
 * 负责加载、展示兴趣爱好详细数据
 */

class HobbyDetailManager {
  constructor() {
    this.hobbyDetailContainer = document.getElementById('hobby-detail-container');
    this.loadingIndicator = document.querySelector('.loading');
    this.hobbyId = this.getHobbyIdFromUrl();
    this.init();
  }

  // 初始化函数
  async init() {
    // 首先检查是否有数据，如果没有则生成数据
    await this.ensureDataExists();
    
    // 加载并显示兴趣爱好详情
    this.loadAndDisplayHobbyDetail();
    
    // 添加页面事件监听
    this.addEventListeners();
  }

  // 从URL获取兴趣爱好ID
  getHobbyIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
  }

  // 确保数据存在
  async ensureDataExists() {
    try {
      // 检查是否已经存在数据
      let hobbiesData = null;
      
      if (typeof StorageManager !== 'undefined') {
        hobbiesData = StorageManager.getItem(StorageManager.KEYS.HOBBIES);
      } else {
        hobbiesData = localStorage.getItem('personal_growth_hobbies');
        hobbiesData = hobbiesData ? JSON.parse(hobbiesData) : null;
      }
      
      // 如果数据不存在，则尝试加载生成数据的脚本
      if (!hobbiesData || hobbiesData.length === 0) {
        console.log('兴趣爱好数据不存在，尝试生成数据...');
        
        // 动态加载数据生成脚本
        await this.loadScript('../js/generate-hobbies-data.js');
        
        // 调用数据初始化函数
        if (window.initHobbiesData) {
          window.initHobbiesData();
        }
      }
    } catch (error) {
      console.error('确保数据存在时发生错误：', error);
    }
  }

  // 动态加载脚本
  loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // 加载并显示兴趣爱好详情
  loadAndDisplayHobbyDetail() {
    try {
      // 显示加载指示器
      this.showLoading();
      
      // 验证ID是否存在
      if (!this.hobbyId) {
        this.showErrorState('无效的兴趣爱好ID');
        return;
      }
      
      // 从localStorage获取数据
      let hobbiesData = null;
      
      if (typeof StorageManager !== 'undefined') {
        hobbiesData = StorageManager.getItem(StorageManager.KEYS.HOBBIES, []);
      } else {
        hobbiesData = localStorage.getItem('personal_growth_hobbies');
        hobbiesData = hobbiesData ? JSON.parse(hobbiesData) : [];
      }
      
      // 查找对应的兴趣爱好
      const hobby = hobbiesData.find(item => item.id === this.hobbyId);
      
      // 如果找不到兴趣爱好，显示错误状态
      if (!hobby) {
        this.showErrorState('找不到对应的兴趣爱好');
        return;
      }
      
      // 渲染兴趣爱好详情
      this.renderHobbyDetail(hobby);
      
      // 更新页面标题
      document.title = `个人成长记录 - ${hobby.name}详情`;
      
    } catch (error) {
      console.error('加载兴趣爱好详情时发生错误：', error);
      this.showErrorState('加载详情失败');
    } finally {
      // 隐藏加载指示器
      this.hideLoading();
    }
  }

  // 渲染兴趣爱好详情
  renderHobbyDetail(hobby) {
    if (!this.hobbyDetailContainer) return;
    
    // 清空容器
    this.hobbyDetailContainer.innerHTML = '';
    
    // 创建详情容器
    const detailContainer = document.createElement('div');
    detailContainer.className = 'hobby-detail-container';
    
    // 详情内容
    detailContainer.innerHTML = `
      <!-- 头部封面区域 -->
      <div class="hobby-detail-header">
        <img src="${hobby.coverImage || hobby.image || 'https://picsum.photos/seed/hobby' + hobby.id + '-cover/1200/600'}" alt="${hobby.name}" class="hobby-detail-cover">
        <div class="hobby-detail-overlay">
          <h1 class="hobby-detail-title">${hobby.name}</h1>
          <p class="hobby-detail-subtitle">${hobby.description}</p>
        </div>
      </div>
      
      <!-- 面包屑导航 -->
      <div class="breadcrumb">
        <div class="breadcrumb-item">
          <a href="../app.html">首页</a>
        </div>
        <span class="breadcrumb-separator">/</span>
        <div class="breadcrumb-item">
          <a href="hobbies.html">兴趣爱好</a>
        </div>
        <span class="breadcrumb-separator">/</span>
        <div class="breadcrumb-item">
          ${hobby.name}
        </div>
      </div>
      
      <!-- 内容区域 -->
      <div class="hobby-detail-content">
        <!-- 详细描述区域 -->
        <div class="hobby-detail-section">
          <h2 class="hobby-detail-section-title">
            <i class="fas fa-info-circle"></i>
            详细介绍
          </h2>
          <div class="hobby-detail-description">
            ${hobby.detailDescription || '暂无详细介绍'}
          </div>
        </div>
        
        <!-- 作品展示区域 -->
        ${this.renderWorksGallery(hobby.works || [])}
        
        <!-- 时间轴区域 -->
        ${this.renderTimeline(hobby.timeline || [])}
      </div>
    `;
    
    // 将详情容器添加到页面
    this.hobbyDetailContainer.appendChild(detailContainer);
  }

  // 渲染作品展示区
  renderWorksGallery(works) {
    if (!works || works.length === 0) {
      return '';
    }
    
    let galleryHTML = `
      <div class="hobby-detail-section">
        <h2 class="hobby-detail-section-title">
          <i class="fas fa-image"></i>
          代表作品
        </h2>
        <div class="works-gallery">
    `;
    
    // 添加每个作品
    works.forEach(work => {
      galleryHTML += `
        <div class="work-item">
          <img src="${work.image || 'https://picsum.photos/seed/work' + work.id + '/500/500'}" alt="${work.title}">
          <div class="work-overlay">
            <div class="work-title">${work.title}</div>
          </div>
        </div>
      `;
    });
    
    galleryHTML += `
        </div>
      </div>
    `;
    
    return galleryHTML;
  }

  // 渲染时间轴
  renderTimeline(timelineEvents) {
    if (!timelineEvents || timelineEvents.length === 0) {
      return '';
    }
    
    let timelineHTML = `
      <div class="hobby-detail-section">
        <h2 class="hobby-detail-section-title">
          <i class="fas fa-history"></i>
          成长历程
        </h2>
        <div class="timeline">
    `;
    
    // 添加每个时间轴事件
    timelineEvents.forEach(event => {
      timelineHTML += `
        <div class="timeline-item">
          <div class="timeline-content">
            <div class="timeline-date">${event.date}</div>
            <div class="timeline-title">${event.title}</div>
            <div class="timeline-description">${event.description}</div>
          </div>
        </div>
      `;
    });
    
    timelineHTML += `
        </div>
      </div>
    `;
    
    return timelineHTML;
  }

  // 显示加载状态
  showLoading() {
    if (this.loadingIndicator) {
      this.loadingIndicator.style.display = 'block';
    }
  }

  // 隐藏加载状态
  hideLoading() {
    if (this.loadingIndicator) {
      this.loadingIndicator.style.display = 'none';
    }
  }

  // 显示错误状态
  showErrorState(message) {
    if (!this.hobbyDetailContainer) return;
    
    this.hobbyDetailContainer.innerHTML = `
      <div class="error-state">
        <div class="error-state-icon">
          <i class="fas fa-exclamation-triangle fa-5x"></i>
        </div>
        <h3 class="error-state-title">${message}</h3>
        <p class="error-state-description">请返回兴趣爱好列表页查看其他兴趣爱好。</p>
        <a href="hobbies.html" class="btn btn-primary">
          <i class="fas fa-arrow-left"></i> 返回兴趣爱好列表
        </a>
      </div>
    `;
  }

  // 添加页面事件监听
  addEventListeners() {
    // 移动端菜单切换
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburgerMenu && navMenu) {
      hamburgerMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
      });
    }
    
    // 确保导航链接在点击后关闭移动端菜单
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
        }
      });
    });
  }
}

// 当页面加载完成时初始化
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', function() {
    // 创建HobbyDetailManager实例
    new HobbyDetailManager();
  });
}

// 导出模块，方便其他文件使用
if (typeof module !== 'undefined') {
  module.exports = HobbyDetailManager;
}