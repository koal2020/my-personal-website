// 数据存储管理模块
const StorageManager = {
  // 存储键名常量
  KEYS: {
    TRIPS: 'personal_growth_trips',
    PHOTOS: 'personal_growth_photos',
    BOOKS: 'personal_growth_books',
    HOBBIES: 'personal_growth_hobbies',
    PETS: 'personal_growth_pets',
    USER_INFO: 'personal_growth_user_info'
  },
  
  // 获取数据
  getItem(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('获取数据失败:', error);
      return defaultValue;
    }
  },
  
  // 保存数据
  setItem(key, value) {
    try {
      const data = JSON.stringify(value);
      localStorage.setItem(key, data);
      return true;
    } catch (error) {
      console.error('保存数据失败:', error);
      return false;
    }
  },
  
  // 导出所有数据
  exportAllData() {
    try {
      const allData = {};
      
      // 遍历所有存储键
      Object.values(this.KEYS).forEach(key => {
        const data = this.getItem(key);
        if (data !== null) {
          allData[key] = data;
        }
      });
      
      // 转换为JSON字符串
      const jsonData = JSON.stringify(allData, null, 2);
      
      // 创建Blob并下载
      const blob = new Blob([jsonData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `personal_growth_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      console.error('导出数据失败:', error);
      return false;
    }
  },
  
  // 导入数据
  importData(jsonData) {
    try {
      const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      
      // 遍历数据并保存
      Object.keys(data).forEach(key => {
        this.setItem(key, data[key]);
      });
      
      return true;
    } catch (error) {
      console.error('导入数据失败:', error);
      return false;
    }
  }
};

// 导出模块，方便其他文件使用
if (typeof module !== 'undefined') {
  module.exports = StorageManager;
}