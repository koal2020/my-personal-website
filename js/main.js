// 网站主JavaScript文件

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 汉堡菜单交互
  const hamburgerMenu = document.getElementById('hamburger-menu');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburgerMenu && navMenu) {
    hamburgerMenu.addEventListener('click', function() {
      hamburgerMenu.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }
  
  // 导航链接点击后关闭汉堡菜单（移动端）
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // 不阻止默认行为，让链接正常跳转
      // 只在移动端关闭汉堡菜单
      if (hamburgerMenu && navMenu && hamburgerMenu.classList.contains('active')) {
        hamburgerMenu.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });
  
  // 高亮当前页面导航链接
  highlightActiveNavLink();
  
  // 平滑滚动
  enableSmoothScroll();
});

// 高亮当前页面导航链接
function highlightActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    // 移除所有active类
    link.classList.remove('active');
    
    // 检查链接的href是否匹配当前路径
    const linkPath = new URL(link.href).pathname;
    
    // 如果是首页，特殊处理
    if (linkPath.includes('app.html') && currentPath.includes('app.html')) {
      link.classList.add('active');
    }
    // 其他页面，检查路径是否包含相同的文件名
    else if (linkPath !== '/' && currentPath.includes(linkPath.split('/').pop())) {
      link.classList.add('active');
    }
  });
}

// 启用平滑滚动
function enableSmoothScroll() {
  // 只对页面内部锚点链接应用平滑滚动，不对跨页面链接应用
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 70, // 考虑导航栏高度
          behavior: 'smooth'
        });
      }
    });
  });
}

// 防抖函数
function debounce(func, wait) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}

// 节流函数
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const context = this;
    const args = arguments;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// 模态框管理
class ModalManager {
  constructor() {
    this.currentModal = null;
  }
  
  // 创建模态框
  createModal(id, title, content, options = {}) {
    // 检查是否已存在相同ID的模态框
    let modalElement = document.getElementById(id);
    
    if (modalElement) {
      // 如果已存在，则移除它
      modalElement.remove();
    }
    
    // 创建新的模态框元素
    modalElement = document.createElement('div');
    modalElement.id = id;
    modalElement.className = 'modal';
    modalElement.style.display = 'none';
    
    // 模态框内容
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    // 模态框头部
    const modalHeader = document.createElement('div');
    modalHeader.className = 'modal-header';
    
    const modalTitle = document.createElement('h3');
    modalTitle.textContent = title;
    
    const closeButton = document.createElement('button');
    closeButton.className = 'close-btn';
    closeButton.innerHTML = '&times;';
    closeButton.addEventListener('click', () => this.closeModal(id));
    
    modalHeader.appendChild(modalTitle);
    modalHeader.appendChild(closeButton);
    
    // 模态框主体
    const modalBody = document.createElement('div');
    modalBody.className = 'modal-body';
    
    if (typeof content === 'string') {
      modalBody.innerHTML = content;
    } else if (content instanceof Node) {
      modalBody.appendChild(content);
    }
    
    // 模态框操作按钮
    const modalActions = document.createElement('div');
    modalActions.className = 'modal-actions';
    
    // 如果有确认按钮
    if (options.showConfirm) {
      const confirmButton = document.createElement('button');
      confirmButton.className = 'btn btn-primary';
      confirmButton.textContent = options.confirmText || '确认';
      confirmButton.addEventListener('click', () => {
        if (options.onConfirm) {
          options.onConfirm();
        }
        this.closeModal(id);
      });
      modalActions.appendChild(confirmButton);
    }
    
    // 如果有取消按钮
    if (options.showCancel) {
      const cancelButton = document.createElement('button');
      cancelButton.className = 'btn';
      cancelButton.textContent = options.cancelText || '取消';
      cancelButton.addEventListener('click', () => {
        if (options.onCancel) {
          options.onCancel();
        }
        this.closeModal(id);
      });
      modalActions.appendChild(cancelButton);
    }
    
    modalBody.appendChild(modalActions);
    
    // 组装模态框
    modalContent.appendChild(modalHeader);
    modalContent.appendChild(modalBody);
    modalElement.appendChild(modalContent);
    
    // 添加到文档中
    document.body.appendChild(modalElement);
    
    // 添加点击背景关闭模态框的功能
    modalElement.addEventListener('click', (e) => {
      if (e.target === modalElement && options.closeOnBackgroundClick !== false) {
        this.closeModal(id);
      }
    });
    
    return modalElement;
  }
  
  // 显示模态框
  showModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.style.display = 'flex';
      this.currentModal = modal;
      // 禁止背景滚动
      document.body.style.overflow = 'hidden';
    }
  }
  
  // 关闭模态框
  closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.style.display = 'none';
      this.currentModal = null;
      // 恢复背景滚动
      document.body.style.overflow = 'auto';
    }
  }
  
  // 关闭当前模态框
  closeCurrentModal() {
    if (this.currentModal) {
      this.closeModal(this.currentModal.id);
    }
  }
}

// 创建模态框管理器实例
const modalManager = new ModalManager();

// 导出工具函数，方便其他文件使用
if (typeof module !== 'undefined') {
  module.exports = {
    debounce,
    throttle,
    highlightActiveNavLink,
    enableSmoothScroll,
    modalManager
  };
}