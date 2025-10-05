// 相册页面核心功能实现 - 版本号: 20251004.1

// 相册数据管理
class PhotoManager {
  constructor() {
    this.photos = [];
    this.categories = ['旅行', '美食', '风景', '人文', '建筑'];
    this.tags = ['日出', '日落', '城市', '自然', '海滩', '山脉', '湖泊', '夜景', '美食', '建筑'];
    this.currentPage = 1;
    this.pageSize = 12;
    this.loadedCount = 0;
    this.currentCategory = 'all';
    this.selectedTags = [];
    this.likedPhotos = new Set();
    this.initialized = false;
    
    // 存储键名
    this.STORAGE_KEYS = {
      PHOTOS: 'personal_growth_photos',
      LIKED_PHOTOS: 'personal_growth_liked_photos'
    };
    
    // DOM元素
    this.elements = {
      columns: document.querySelectorAll('.photo-column'),
      loadMore: document.getElementById('load-more'),
      photoModal: document.getElementById('photo-modal'),
      modalPhoto: document.getElementById('modal-photo'),
      closeModal: document.getElementById('close-modal'),
      likeBtn: document.getElementById('like-btn'),
      likeCount: document.getElementById('like-count'),
      photoCategory: document.getElementById('photo-category'),
      photoTags: document.getElementById('photo-tags'),
      addPhotoBtn: document.getElementById('add-photo-btn'),
      photoInput: document.getElementById('photo-input'),
      categoryBtns: document.querySelectorAll('.category-btn'),
      tagsContainer: document.querySelector('.tags-container')
    };
  }

  // 初始化相册
  init() {
    if (this.initialized) return;
    
    // 从本地存储加载相册数据
    this.loadPhotosFromStorage();
    
    // 生成默认占位图片
    if (this.photos.length === 0) {
      this.generatePlaceholderPhotos();
    }
    
    // 初始化UI
    this.renderCategories();
    this.renderTags();
    this.loadMorePhotos();
    
    // 绑定事件
    this.bindEvents();
    
    this.initialized = true;
    console.log('相册初始化完成');
  }

  // 从本地存储加载数据
  loadPhotosFromStorage() {
    try {
      // 首先尝试使用storage.js中的键名
      const storedPhotos = StorageManager.getItem(StorageManager.KEYS.PHOTOS);
      // 如果没有数据，尝试使用自定义键名作为后备
      if (!storedPhotos) {
        this.photos = StorageManager.getItem(this.STORAGE_KEYS.PHOTOS, []);
      } else {
        this.photos = storedPhotos;
      }
      
      // 加载点赞数据
      const storedLikedPhotos = StorageManager.getItem(this.STORAGE_KEYS.LIKED_PHOTOS);
      if (storedLikedPhotos) {
        this.likedPhotos = new Set(storedLikedPhotos);
      } else {
        this.likedPhotos = new Set();
      }
    } catch (error) {
      console.error('加载相册数据失败:', error);
      this.photos = [];
      this.likedPhotos = new Set();
    }
  }

  // 保存数据到本地存储
  savePhotosToStorage() {
    try {
      // 使用storage.js中的键名保存照片数据
      if (StorageManager.KEYS && StorageManager.KEYS.PHOTOS) {
        StorageManager.setItem(StorageManager.KEYS.PHOTOS, this.photos);
      } else {
        StorageManager.setItem(this.STORAGE_KEYS.PHOTOS, this.photos);
      }
      
      // 保存点赞数据
      StorageManager.setItem(this.STORAGE_KEYS.LIKED_PHOTOS, Array.from(this.likedPhotos));
    } catch (error) {
      console.error('保存相册数据失败:', error);
    }
  }

  // 生成默认占位图片
  generatePlaceholderPhotos() {
    const placeholderPhotos = [];
    // 移除了可能导致问题的中文字符相关代码
    const colors = ['#f8b195', '#f67280', '#c06c84', '#6c5b7b', '#355c7d', '#487eb0', '#16a085', '#27ae60'];
    
    for (let i = 0; i < 24; i++) {
      const width = Math.floor(Math.random() * 300) + 200;
      const height = Math.floor(Math.random() * 300) + 200;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const category = this.categories[Math.floor(Math.random() * this.categories.length)];
      
      // 随机选择2-4个标签
      const photoTags = [];
      const tagsCount = Math.floor(Math.random() * 3) + 2;
      const shuffledTags = [...this.tags].sort(() => 0.5 - Math.random());
      
      for (let j = 0; j < tagsCount; j++) {
        if (shuffledTags[j]) {
          photoTags.push(shuffledTags[j]);
        }
      }
      
      // 使用在线占位图服务，完全避免Base64编码
      // 使用固定seed确保图片一致性
      const seed = `photo_${i}`;
      const placeholderUrl = `https://picsum.photos/seed/${seed}/${width}/${height}`;
      
      placeholderPhotos.push({
        id: `photo_${Date.now()}_${i}`,
        url: placeholderUrl,
        width,
        height,
        category,
        tags: photoTags,
        likes: Math.floor(Math.random() * 100),
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString()
      });
    }
    
    this.photos = placeholderPhotos;
    this.savePhotosToStorage();
  }

  // 渲染分类按钮
  renderCategories() {
    // 添加动态分类按钮
    this.categories.forEach(category => {
      const categoryBtn = document.createElement('button');
      categoryBtn.className = 'category-btn';
      categoryBtn.dataset.category = category;
      categoryBtn.textContent = category;
      
      categoryBtn.addEventListener('click', () => {
        this.currentCategory = category;
        this.resetAndLoadPhotos();
        this.updateActiveCategories();
      });
      
      this.elements.categoryBtns[0].parentNode.appendChild(categoryBtn);
    });
  }

  // 更新活动分类
  updateActiveCategories() {
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === this.currentCategory);
    });
  }

  // 渲染标签筛选
  renderTags() {
    this.elements.tagsContainer.innerHTML = '';
    
    // 计算每个标签的照片数量
    const tagCounts = {};
    this.tags.forEach(tag => {
      tagCounts[tag] = this.photos.filter(photo => photo.tags.includes(tag)).length;
    });
    
    this.tags.forEach(tag => {
      const tagItem = document.createElement('div');
      tagItem.className = `tag-item ${this.selectedTags.includes(tag) ? 'active' : ''}`;
      tagItem.dataset.tag = tag;
      tagItem.innerHTML = `${tag} <span class="tag-count">(${tagCounts[tag]})</span>`;
      
      tagItem.addEventListener('click', () => {
        this.toggleTag(tag);
        this.resetAndLoadPhotos();
      });
      
      this.elements.tagsContainer.appendChild(tagItem);
    });
  }

  // 切换标签选择
  toggleTag(tag) {
    const index = this.selectedTags.indexOf(tag);
    if (index > -1) {
      this.selectedTags.splice(index, 1);
    } else {
      this.selectedTags.push(tag);
    }
    
    this.renderTags();
  }

  // 过滤照片
  filterPhotos() {
    let filteredPhotos = [...this.photos];
    
    // 根据分类过滤
    if (this.currentCategory !== 'all') {
      filteredPhotos = filteredPhotos.filter(photo => 
        photo.category === this.currentCategory
      );
    } else if (this.currentCategory === 'liked') {
      filteredPhotos = filteredPhotos.filter(photo => 
        this.likedPhotos.has(photo.id)
      );
    }
    
    // 根据标签过滤
    if (this.selectedTags.length > 0) {
      filteredPhotos = filteredPhotos.filter(photo => 
        this.selectedTags.every(tag => photo.tags.includes(tag))
      );
    }
    
    return filteredPhotos;
  }

  // 加载更多照片
  loadMorePhotos() {
    const filteredPhotos = this.filterPhotos();
    const startIndex = this.loadedCount;
    const endIndex = Math.min(startIndex + this.pageSize, filteredPhotos.length);
    const photosToLoad = filteredPhotos.slice(startIndex, endIndex);
    
    if (photosToLoad.length === 0) {
      this.elements.loadMore.innerHTML = '<span>没有更多照片了</span>';
      return;
    }
    
    // 渲染照片到瀑布流
    this.renderPhotosToColumns(photosToLoad);
    
    this.loadedCount += photosToLoad.length;
    
    // 更新加载更多提示
    if (this.loadedCount >= filteredPhotos.length) {
      this.elements.loadMore.innerHTML = '<span>没有更多照片了</span>';
    }
  }

  // 渲染照片到瀑布流列
  renderPhotosToColumns(photos) {
    photos.forEach((photo, index) => {
      // 选择高度最小的列
      let minHeight = Infinity;
      let targetColumn = this.elements.columns[0];
      
      this.elements.columns.forEach(column => {
        const height = column.offsetHeight;
        if (height < minHeight) {
          minHeight = height;
          targetColumn = column;
        }
      });
      
      // 创建照片卡片
      const photoCard = this.createPhotoCard(photo);
      targetColumn.appendChild(photoCard);
    });
  }

  // 创建照片卡片
  createPhotoCard(photo) {
    const isLiked = this.likedPhotos.has(photo.id);
    
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.dataset.id = photo.id;
    
    // 设置照片容器的宽高比
    card.innerHTML = `
      <div class="photo-img-container" style="padding-bottom: ${(photo.height / photo.width) * 100}%">
        <img class="photo-img" src="${photo.url}" alt="相册照片">
        <div class="photo-overlay">
          <div class="photo-meta">
            <span class="category-tag">${photo.category}</span>
          </div>
          <div class="photo-tags-list">
            ${photo.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="photo-info">
        <div class="photo-actions">
          <button class="like-btn ${isLiked ? 'liked' : ''}" data-id="${photo.id}">
            <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
            <span>${photo.likes}</span>
          </button>
        </div>
      </div>
    `;
    
    // 绑定点击事件查看大图
    card.addEventListener('click', (e) => {
      // 如果点击的是点赞按钮，不打开大图
      if (e.target.closest('.like-btn')) {
        return;
      }
      this.openPhotoModal(photo);
    });
    
    // 绑定点赞事件
    const likeBtn = card.querySelector('.like-btn');
    likeBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // 阻止事件冒泡
      this.toggleLike(photo.id);
    });
    
    return card;
  }

  // 打开照片查看弹窗
  openPhotoModal(photo) {
    this.elements.modalPhoto.src = photo.url;
    this.elements.photoCategory.textContent = photo.category;
    
    // 更新弹窗中的标签
    this.elements.photoTags.innerHTML = photo.tags
      .map(tag => `<span class="tag">${tag}</span>`)
      .join('');
    
    // 更新点赞状态
    const isLiked = this.likedPhotos.has(photo.id);
    this.elements.likeBtn.className = `like-btn ${isLiked ? 'liked' : ''}`;
    this.elements.likeBtn.innerHTML = `
      <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
      <span id="like-count">${photo.likes}</span>
    `;
    
    // 存储当前查看的照片ID
    this.elements.likeBtn.dataset.id = photo.id;
    
    // 显示弹窗
    this.elements.photoModal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // 防止背景滚动
  }

  // 关闭照片查看弹窗
  closePhotoModal() {
    this.elements.photoModal.style.display = 'none';
    document.body.style.overflow = ''; // 恢复背景滚动
  }

  // 切换点赞状态
  toggleLike(photoId) {
    const photo = this.photos.find(p => p.id === photoId);
    if (!photo) return;
    
    const isLiked = this.likedPhotos.has(photoId);
    
    if (isLiked) {
      this.likedPhotos.delete(photoId);
      photo.likes = Math.max(0, photo.likes - 1);
    } else {
      this.likedPhotos.add(photoId);
      photo.likes += 1;
    }
    
    // 更新所有相关UI
    this.updateLikeUI(photoId, photo.likes, !isLiked);
    
    // 保存到本地存储
    this.savePhotosToStorage();
    
    // 如果当前在已点赞分类，检查是否需要重新加载
    if (this.currentCategory === 'liked') {
      this.resetAndLoadPhotos();
    }
  }

  // 更新点赞UI
  updateLikeUI(photoId, likesCount, isLiked) {
    // 更新瀑布流中的点赞按钮
    const cardLikeBtn = document.querySelector(`.photo-card[data-id="${photoId}"] .like-btn`);
    if (cardLikeBtn) {
      cardLikeBtn.className = `like-btn ${isLiked ? 'liked' : ''}`;
      cardLikeBtn.innerHTML = `
        <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
        <span>${likesCount}</span>
      `;
    }
    
    // 更新弹窗中的点赞按钮
    if (this.elements.likeBtn.dataset.id === photoId) {
      this.elements.likeBtn.className = `like-btn ${isLiked ? 'liked' : ''}`;
      this.elements.likeCount.textContent = likesCount;
      this.elements.likeBtn.querySelector('i').className = `${isLiked ? 'fas' : 'far'} fa-heart`;
    }
  }

  // 重置并重新加载照片
  resetAndLoadPhotos() {
    // 清空所有列
    this.elements.columns.forEach(column => {
      column.innerHTML = '';
    });
    
    this.loadedCount = 0;
    this.elements.loadMore.innerHTML = '<span>滚动加载更多...</span>';
    this.loadMorePhotos();
  }

  // 绑定事件
  bindEvents() {
    // 滚动加载更多
    window.addEventListener('scroll', () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        this.loadMorePhotos();
      }
    });
    
    // 关闭弹窗
    this.elements.closeModal.addEventListener('click', () => {
      this.closePhotoModal();
    });
    
    // 点击弹窗外部关闭
    this.elements.photoModal.addEventListener('click', (e) => {
      if (e.target === this.elements.photoModal) {
        this.closePhotoModal();
      }
    });
    
    // 弹窗点赞按钮
    this.elements.likeBtn.addEventListener('click', () => {
      const photoId = this.elements.likeBtn.dataset.id;
      this.toggleLike(photoId);
    });
    
    // 添加照片按钮
    this.elements.addPhotoBtn.addEventListener('click', () => {
      this.elements.photoInput.click();
    });
    
    // 文件选择变化
    this.elements.photoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        this.handleFileUpload(file);
      }
    });
    
    // ESC键关闭弹窗
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.elements.photoModal.style.display === 'block') {
        this.closePhotoModal();
      }
    });
    
    // 分类切换
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentCategory = btn.dataset.category;
        this.resetAndLoadPhotos();
        this.updateActiveCategories();
      });
    });
  }

  // 处理文件上传
  handleFileUpload(file) {
    // 这里只是临时显示，不保存到本地存储
    const reader = new FileReader();
    
    reader.onload = (e) => {
      // 创建新照片对象，但不添加到photos数组，而是直接添加到DOM中
      const newPhoto = {
        id: `photo_temp_${Date.now()}`,
        url: e.target.result,
        width: 400, // 实际项目中可以从图片元数据获取
        height: 300, // 实际项目中可以从图片元数据获取
        category: '上传', // 上传的照片使用单独的分类
        tags: [],
        likes: 0,
        createdAt: new Date().toISOString(),
        isTemp: true // 标记为临时照片
      };
      
      // 直接创建照片卡片并添加到DOM中
      const photoCard = this.createPhotoCard(newPhoto);
      
      // 选择第一个列作为目标
      const targetColumn = this.elements.columns[0];
      
      // 如果列中有其他照片，插入到第一个位置
      if (targetColumn.firstChild) {
        targetColumn.insertBefore(photoCard, targetColumn.firstChild);
      } else {
        targetColumn.appendChild(photoCard);
      }
      
      // 显示成功提示
      alert('照片已添加（临时显示，离开页面后将消失）！');
      
      // 清空文件输入
      this.elements.photoInput.value = '';
    };
    
    reader.readAsDataURL(file);
  }
}

// 页面加载完成后初始化相册
document.addEventListener('DOMContentLoaded', () => {
  // 确保StorageManager已加载
  if (typeof StorageManager === 'undefined') {
    console.error('StorageManager未加载，请检查storage.js文件');
    return;
  }
  
  const photoManager = new PhotoManager();
  photoManager.init();
});