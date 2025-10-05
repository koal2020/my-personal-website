/**
 * 兴趣爱好列表页面功能逻辑
 * 负责加载、展示兴趣爱好数据，实现页面交互
 */

class HobbiesManager {
  constructor() {
    this.hobbiesContainer = document.getElementById('hobbies-container');
    this.loadingIndicator = document.querySelector('.loading');
    this.init();
  }

  // 初始化函数
  async init() {
    // 首先检查是否有数据，如果没有则生成数据
    await this.ensureDataExists();
    
    // 加载并显示兴趣爱好数据
    this.loadAndDisplayHobbies();
    
    // 添加页面事件监听
    this.addEventListeners();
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

  // 加载并显示兴趣爱好数据
  loadAndDisplayHobbies() {
    try {
      // 显示加载指示器
      this.showLoading();
      
      // 从localStorage获取数据
      let hobbiesData = null;
      
      if (typeof StorageManager !== 'undefined') {
        hobbiesData = StorageManager.getItem(StorageManager.KEYS.HOBBIES, []);
      } else {
        hobbiesData = localStorage.getItem('personal_growth_hobbies');
        hobbiesData = hobbiesData ? JSON.parse(hobbiesData) : [];
      }
      
      // 如果数据为空，显示空状态
      if (!hobbiesData || hobbiesData.length === 0) {
        this.showEmptyState();
        return;
      }
      
      // 渲染兴趣爱好卡片
      this.renderHobbies(hobbiesData);
      
    } catch (error) {
      console.error('加载兴趣爱好数据时发生错误：', error);
      this.showErrorState();
    } finally {
      // 隐藏加载指示器
      this.hideLoading();
    }
  }

  // 渲染兴趣爱好卡片
  renderHobbies(hobbies) {
    if (!this.hobbiesContainer) return;
    
    // 清空容器
    this.hobbiesContainer.innerHTML = '';
    
    // 创建网格容器
    const gridContainer = document.createElement('div');
    gridContainer.className = 'hobbies-grid';
    
    // 为每个兴趣爱好创建卡片
    hobbies.forEach(hobby => {
      const card = this.createHobbyCard(hobby);
      gridContainer.appendChild(card);
    });
    
    // 将网格容器添加到页面
    this.hobbiesContainer.appendChild(gridContainer);
  }

  // 创建兴趣爱好卡片
  createHobbyCard(hobby) {
    const card = document.createElement('div');
    card.className = 'hobby-card';
    
    // 为卡片添加点击事件，跳转到详情页
    card.addEventListener('click', () => {
      window.location.href = `hobby-detail.html?id=${hobby.id}`;
    });
    
    // 卡片内容
    card.innerHTML = `
      <div class="hobby-image">
        <img src="${hobby.image || 'https://picsum.photos/seed/hobby' + hobby.id + '/800/600'}" alt="${hobby.name}">
      </div>
      <div class="hobby-content">
        <h3 class="hobby-title">${hobby.name}</h3>
        <p class="hobby-description">${hobby.description}</p>
        <div class="hobby-stats">
          <div class="stat-item">
            <i class="fas fa-image"></i>
            <span>${hobby.stats?.worksCount || 0} 作品</span>
          </div>
          <div class="stat-item">
            <i class="fas fa-history"></i>
            <span>${hobby.stats?.timelineEvents || 0} 事件</span>
          </div>
        </div>
      </div>
    `;
    
    return card;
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

  // 显示空状态
  showEmptyState() {
    if (!this.hobbiesContainer) return;
    
    this.hobbiesContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          <i class="fas fa-paint-brush fa-5x"></i>
        </div>
        <h3 class="empty-state-title">暂无兴趣爱好</h3>
        <p class="empty-state-description">还没有添加任何兴趣爱好，快来创建你的第一个兴趣爱好吧！</p>
      </div>
    `;
  }

  // 显示错误状态
  showErrorState() {
    if (!this.hobbiesContainer) return;
    
    this.hobbiesContainer.innerHTML = `
      <div class="error-state">
        <div class="error-state-icon">
          <i class="fas fa-exclamation-triangle fa-5x"></i>
        </div>
        <h3 class="error-state-title">加载失败</h3>
        <p class="error-state-description">加载兴趣爱好数据时发生错误，请刷新页面重试。</p>
        <button class="btn btn-primary" onclick="location.reload()">
          <i class="fas fa-sync-alt"></i> 刷新页面
        </button>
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
    // 创建HobbiesManager实例
    new HobbiesManager();
  });
}

// 导出模块，方便其他文件使用
if (typeof module !== 'undefined') {
  module.exports = HobbiesManager;
}