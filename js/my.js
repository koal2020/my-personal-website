// 个人信息页面JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // 获取DOM元素
  const nicknameInput = document.getElementById('nickname');
  const birthdayInput = document.getElementById('birthday');
  const cityInput = document.getElementById('city');
  const bioInput = document.getElementById('bio');
  const avatarElement = document.getElementById('avatar');
  const changeAvatarBtn = document.getElementById('change-avatar');
  const avatarInput = document.getElementById('avatar-input');
  const saveBtn = document.getElementById('save-btn');
  const editBtn = document.getElementById('edit-btn');
  const exportDataBtn = document.getElementById('export-data');
  const importDataBtn = document.getElementById('import-data');
  const importInput = document.getElementById('import-input');
  
  // 表单输入元素集合
  const formInputs = [nicknameInput, birthdayInput, cityInput, bioInput];
  
  // 初始化页面
  initPage();
  
  // 绑定事件监听器
  bindEventListeners();
  
  // 初始化页面
  function initPage() {
    try {
      console.log('开始初始化个人信息页面');
      
      // 从localStorage加载用户信息
      let userInfo = StorageManager.getItem(StorageManager.KEYS.USER_INFO, {});
      
      console.log('加载的用户信息:', userInfo);
      
      // 默认用户信息 - 确保使用用户提供的准确信息
      const defaultUserInfo = {
        nickname: '汉堡侠',
        birthday: '2025-10-04',
        city: '广东',
        bio: 'AI破局',
        avatar: null
      };
      
      // 强制应用默认值，确保用户信息总是正确的
      // 无论localStorage中是否已有部分数据
      userInfo = {
        ...defaultUserInfo,
        ...userInfo
      };
      
      console.log('应用默认值后的用户信息:', userInfo);
      
      // 保存更新后的用户信息到localStorage
      StorageManager.setItem(StorageManager.KEYS.USER_INFO, userInfo);
      
      // 直接设置表单值为默认值，确保显示正确
      nicknameInput.value = defaultUserInfo.nickname;
      birthdayInput.value = defaultUserInfo.birthday;
      cityInput.value = defaultUserInfo.city;
      bioInput.value = defaultUserInfo.bio;
      
      console.log('已设置表单值为默认信息:', {
        nickname: nicknameInput.value,
        birthday: birthdayInput.value,
        city: cityInput.value,
        bio: bioInput.value
      });
      
      // 显示头像
      if (userInfo.avatar) {
        displayAvatar(userInfo.avatar);
      } else {
        // 强制使用默认头像
        displayAvatarDefault();
      }
      
      // 设置表单为只读状态
      setFormReadOnly(true);
      
      console.log('个人信息页面初始化完成');
    } catch (error) {
      console.error('初始化页面时出错:', error);
      // 出错时直接显示默认信息
      nicknameInput.value = '汉堡侠';
      birthdayInput.value = '2025-10-04';
      cityInput.value = '广东';
      bioInput.value = 'AI破局';
      displayAvatarDefault();
      setFormReadOnly(true);
    }
  }
  
  // 显示默认头像
  function displayAvatarDefault() {
    // 清空头像容器
    while (avatarElement.firstChild) {
      avatarElement.removeChild(avatarElement.firstChild);
    }
    
    // 创建img元素显示默认头像
    const img = document.createElement('img');
    img.src = '../assets/images/head.png';
    img.alt = '用户头像';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    
    avatarElement.appendChild(img);
  }
  
  // 绑定事件监听器
  function bindEventListeners() {
    // 编辑按钮点击事件
    editBtn.addEventListener('click', function() {
      setFormReadOnly(false);
    });
    
    // 保存按钮点击事件
    saveBtn.addEventListener('click', function() {
      saveUserInfo();
      setFormReadOnly(true);
    });
    
    // 更换头像按钮点击事件
    changeAvatarBtn.addEventListener('click', function() {
      avatarInput.click();
    });
    
    // 头像文件选择事件
    avatarInput.addEventListener('change', function(e) {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = function(event) {
          const avatarData = event.target.result;
          displayAvatar(avatarData);
          
          // 立即保存头像
          const userInfo = StorageManager.getItem(StorageManager.KEYS.USER_INFO, {});
          userInfo.avatar = avatarData;
          StorageManager.setItem(StorageManager.KEYS.USER_INFO, userInfo);
        };
        
        reader.readAsDataURL(file);
      }
    });
    
    // 导出数据按钮点击事件
    exportDataBtn.addEventListener('click', function() {
      const success = StorageManager.exportAllData();
      if (success) {
        alert('数据导出成功！');
      } else {
        alert('数据导出失败，请重试。');
      }
    });
    
    // 导入数据按钮点击事件
    importDataBtn.addEventListener('click', function() {
      importInput.click();
    });
    
    // 导入数据文件选择事件
    importInput.addEventListener('change', function(e) {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = function(event) {
          try {
            const jsonData = event.target.result;
            const success = StorageManager.importData(jsonData);
            
            if (success) {
              alert('数据导入成功！页面将刷新。');
              location.reload();
            } else {
              alert('数据导入失败，请检查文件格式。');
            }
          } catch (error) {
            alert('数据格式错误，请检查文件。');
            console.error('导入数据错误:', error);
          }
        };
        
        reader.readAsText(file);
      }
    });
  }
  
  // 设置表单只读状态
  function setFormReadOnly(isReadOnly) {
    formInputs.forEach(input => {
      input.readOnly = isReadOnly;
      input.classList.toggle('read-only', isReadOnly);
    });
    
    saveBtn.style.display = isReadOnly ? 'none' : 'block';
    editBtn.style.display = isReadOnly ? 'block' : 'none';
    
    // 如果是编辑模式，给输入框添加焦点效果
    if (!isReadOnly) {
      nicknameInput.classList.add('focus');
    }
  }
  
  // 保存用户信息
  function saveUserInfo() {
    const userInfo = {
      nickname: nicknameInput.value.trim(),
      birthday: birthdayInput.value,
      city: cityInput.value.trim(),
      bio: bioInput.value.trim(),
      avatar: StorageManager.getItem(StorageManager.KEYS.USER_INFO, {}).avatar || null
    };
    
    const success = StorageManager.setItem(StorageManager.KEYS.USER_INFO, userInfo);
    
    if (success) {
      alert('个人信息保存成功！');
    } else {
      alert('个人信息保存失败，请重试。');
    }
  }
  
  // 显示头像
  function displayAvatar(avatarData) {
    // 清空头像容器
    while (avatarElement.firstChild) {
      avatarElement.removeChild(avatarElement.firstChild);
    }
    
    // 创建img元素显示头像
    const img = document.createElement('img');
    img.src = avatarData;
    img.alt = '用户头像';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    
    avatarElement.appendChild(img);
  }
  
  // 添加表单样式
  const style = document.createElement('style');
  style.textContent = `
    .form-input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }
    
    .form-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
    }
    
    .form-input.read-only {
      background-color: #f5f5f5;
      cursor: not-allowed;
    }
    
    .btn-secondary {
      display: inline-block;
      padding: 1rem 2rem;
      background-color: #6c757d;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.3s ease;
    }
    
    .btn-secondary:hover {
      background-color: #5a6268;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
  `;
  document.head.appendChild(style);
});