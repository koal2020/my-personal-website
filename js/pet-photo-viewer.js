// 宠物照片查看器模块

/**
 * 宠物照片查看器类
 */
class PetPhotoViewer {
  constructor() {
    this.photos = [];
    this.currentIndex = 0;
    this.isOpen = false;
    this.init();
  }

  /**
   * 初始化照片查看器
   */
  init() {
    // 创建查看器DOM元素
    this.createViewerElements();

    // 绑定事件
    this.bindEvents();

    // 监听照片点击事件（委托）
    document.addEventListener('click', (e) => {
      const photoItem = e.target.closest('.photo-item');
      if (photoItem && !this.isOpen) {
        const photoId = photoItem.dataset.id;
        this.openPhotoViewer(photoId);
      }
    });
  }

  /**
   * 创建查看器DOM元素
   */
  createViewerElements() {
    // 创建查看器容器
    this.viewerContainer = document.createElement('div');
    this.viewerContainer.className = 'photo-viewer';
    this.viewerContainer.innerHTML = `
      <div class="photo-viewer-overlay">
        <div class="photo-viewer-content">
          <button class="photo-viewer-close">
            <i class="fas fa-times"></i>
          </button>
          <button class="photo-viewer-prev">
            <i class="fas fa-chevron-left"></i>
          </button>
          <div class="photo-viewer-image-container">
            <img class="photo-viewer-image" src="" alt="">
          </div>
          <button class="photo-viewer-next">
            <i class="fas fa-chevron-right"></i>
          </button>
          <div class="photo-viewer-info">
            <div class="photo-viewer-counter"></div>
            <div class="photo-viewer-description"></div>
          </div>
          <div class="photo-viewer-controls">
            <button class="photo-viewer-like">
              <i class="far fa-heart"></i>
              <span></span>
            </button>
            <button class="photo-viewer-fullscreen">
              <i class="fas fa-expand"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    // 添加到body
    document.body.appendChild(this.viewerContainer);

    // 获取DOM元素
    this.overlay = this.viewerContainer.querySelector('.photo-viewer-overlay');
    this.closeBtn = this.viewerContainer.querySelector('.photo-viewer-close');
    this.prevBtn = this.viewerContainer.querySelector('.photo-viewer-prev');
    this.nextBtn = this.viewerContainer.querySelector('.photo-viewer-next');
    this.image = this.viewerContainer.querySelector('.photo-viewer-image');
    this.counter = this.viewerContainer.querySelector('.photo-viewer-counter');
    this.description = this.viewerContainer.querySelector('.photo-viewer-description');
    this.likeBtn = this.viewerContainer.querySelector('.photo-viewer-like');
    this.fullscreenBtn = this.viewerContainer.querySelector('.photo-viewer-fullscreen');
    this.imageContainer = this.viewerContainer.querySelector('.photo-viewer-image-container');

    // 添加样式
    this.addStyles();
  }

  /**
   * 添加样式
   */
  addStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .photo-viewer {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 2000;
        display: none;
      }
      
      .photo-viewer.active {
        display: block;
      }
      
      .photo-viewer-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
      }
      
      .photo-viewer-content {
        position: relative;
        max-width: 100%;
        max-height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .photo-viewer-image-container {
        max-width: 100%;
        max-height: 80vh;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .photo-viewer-image {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 4px;
      }
      
      .photo-viewer-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: none;
        background-color: rgba(255, 255, 255, 0.1);
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 10;
      }
      
      .photo-viewer-close:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
      
      .photo-viewer-prev,
      .photo-viewer-next {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 64px;
        height: 64px;
        border-radius: 50%;
        border: none;
        background-color: rgba(255, 255, 255, 0.1);
        color: white;
        font-size: 2rem;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .photo-viewer-prev {
        left: 1rem;
      }
      
      .photo-viewer-next {
        right: 1rem;
      }
      
      .photo-viewer-prev:hover,
      .photo-viewer-next:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
      
      .photo-viewer-info {
        position: absolute;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        text-align: center;
        color: white;
        max-width: 80%;
      }
      
      .photo-viewer-counter {
        font-size: 1.1rem;
        margin-bottom: 0.5rem;
        opacity: 0.9;
      }
      
      .photo-viewer-description {
        font-size: 1rem;
        opacity: 0.8;
        line-height: 1.4;
      }
      
      .photo-viewer-controls {
        position: absolute;
        bottom: 2rem;
        right: 2rem;
        display: flex;
        gap: 1rem;
      }
      
      .photo-viewer-like,
      .photo-viewer-fullscreen {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: none;
        background-color: rgba(255, 255, 255, 0.1);
        color: white;
        font-size: 1.25rem;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.25rem;
      }
      
      .photo-viewer-like:hover,
      .photo-viewer-fullscreen:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
      
      .photo-viewer-like.liked {
        background-color: #ff4757;
        color: white;
      }
      
      /* 响应式设计 */
      @media (max-width: 768px) {
        .photo-viewer-overlay {
          padding: 1rem;
        }
        
        .photo-viewer-prev,
        .photo-viewer-next {
          width: 48px;
          height: 48px;
          font-size: 1.5rem;
        }
        
        .photo-viewer-close,
        .photo-viewer-like,
        .photo-viewer-fullscreen {
          width: 40px;
          height: 40px;
          font-size: 1.25rem;
        }
        
        .photo-viewer-info {
          bottom: 8rem;
          max-width: 90%;
        }
        
        .photo-viewer-controls {
          bottom: 1rem;
          right: 50%;
          transform: translateX(50%);
        }
      }
      
      /* 加载动画 */
      .photo-viewer-image.loading {
        opacity: 0;
        transition: opacity 0.3s ease;
      }
      
      /* 动画效果 */
      .photo-viewer {
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
      }
      
      .photo-viewer.active {
        opacity: 1;
        visibility: visible;
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * 绑定事件
   */
  bindEvents() {
    // 关闭按钮事件
    this.closeBtn.addEventListener('click', () => {
      this.closePhotoViewer();
    });

    // 上一张按钮事件
    this.prevBtn.addEventListener('click', () => {
      this.showPrevPhoto();
    });

    // 下一张按钮事件
    this.nextBtn.addEventListener('click', () => {
      this.showNextPhoto();
    });

    // 点赞按钮事件
    this.likeBtn.addEventListener('click', () => {
      this.toggleLike();
    });

    // 全屏按钮事件
    this.fullscreenBtn.addEventListener('click', () => {
      this.toggleFullscreen();
    });

    // 点击空白处关闭
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) {
        this.closePhotoViewer();
      }
    });

    // 键盘事件
    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;

      switch (e.key) {
        case 'Escape':
          this.closePhotoViewer();
          break;
        case 'ArrowLeft':
          this.showPrevPhoto();
          break;
        case 'ArrowRight':
          this.showNextPhoto();
          break;
        case 'f':
          this.toggleFullscreen();
          break;
        case ' ': // 空格键点赞
          this.toggleLike();
          e.preventDefault(); // 阻止页面滚动
          break;
      }
    });

    // 图片加载完成事件
    this.image.addEventListener('load', () => {
      this.image.classList.remove('loading');
    });
  }

  /**
   * 打开照片查看器
   */
  openPhotoViewer(photoId) {
    // 获取当前宠物数据
    if (typeof window.petsManager !== 'undefined' && window.petsManager.currentPet) {
      this.photos = window.petsManager.currentPet.photos || [];
      
      // 查找当前照片索引
      this.currentIndex = this.photos.findIndex(photo => photo.id === photoId);
      
      if (this.currentIndex !== -1) {
        // 显示查看器
        this.viewerContainer.classList.add('active');
        this.isOpen = true;
        
        // 显示当前照片
        this.showCurrentPhoto();
        
        // 禁止页面滚动
        document.body.style.overflow = 'hidden';
      }
    }
  }

  /**
   * 关闭照片查看器
   */
  closePhotoViewer() {
    // 隐藏查看器
    this.viewerContainer.classList.remove('active');
    this.isOpen = false;
    
    // 恢复页面滚动
    document.body.style.overflow = 'auto';
  }

  /**
   * 显示当前照片
   */
  showCurrentPhoto() {
    if (!this.photos || this.photos.length === 0 || this.currentIndex < 0 || this.currentIndex >= this.photos.length) {
      return;
    }

    const currentPhoto = this.photos[this.currentIndex];

    // 显示加载状态
    this.image.classList.add('loading');

    // 设置图片源
    this.image.src = currentPhoto.url;
    this.image.alt = currentPhoto.description;

    // 更新信息
    this.counter.textContent = `${this.currentIndex + 1} / ${this.photos.length}`;
    this.description.textContent = currentPhoto.description;

    // 更新点赞状态
    const isLiked = currentPhoto.isLiked || false;
    this.likeBtn.classList.toggle('liked', isLiked);
    this.likeBtn.querySelector('i').className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    this.likeBtn.querySelector('span').textContent = currentPhoto.likes;
  }

  /**
   * 显示上一张照片
   */
  showPrevPhoto() {
    this.currentIndex = (this.currentIndex - 1 + this.photos.length) % this.photos.length;
    this.showCurrentPhoto();
  }

  /**
   * 显示下一张照片
   */
  showNextPhoto() {
    this.currentIndex = (this.currentIndex + 1) % this.photos.length;
    this.showCurrentPhoto();
  }

  /**
   * 切换点赞状态
   */
  toggleLike() {
    const currentPhoto = this.photos[this.currentIndex];
    if (!currentPhoto) return;

    // 切换点赞状态
    const isLiked = !currentPhoto.isLiked;
    currentPhoto.isLiked = isLiked;
    
    // 更新点赞数
    if (isLiked) {
      currentPhoto.likes++;
    } else {
      currentPhoto.likes = Math.max(0, currentPhoto.likes - 1);
    }

    // 更新UI
    this.likeBtn.classList.toggle('liked', isLiked);
    this.likeBtn.querySelector('i').className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    this.likeBtn.querySelector('span').textContent = currentPhoto.likes;

    // 保存数据
    if (typeof window.petsManager !== 'undefined') {
      window.petsManager.saveData();
    }
  }

  /**
   * 切换全屏
   */
  toggleFullscreen() {
    if (!document.fullscreenElement) {
      this.overlay.requestFullscreen().catch(err => {
        console.error(`全屏错误: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }
}

// 当DOM加载完成后初始化照片查看器
document.addEventListener('DOMContentLoaded', () => {
  // 延迟初始化，确保petsManager已加载
  setTimeout(() => {
    window.petPhotoViewer = new PetPhotoViewer();
  }, 500);
});