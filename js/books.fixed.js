// 使用立即执行函数表达式(IIFE)确保代码在全局作用域中正确执行
(function() {
  console.log('1. books.fixed.js 脚本开始执行');
  
  // 1. 定义StorageManager - 确保它存在于全局作用域中
  console.log('2. 开始定义StorageManager');
  window.StorageManager = window.StorageManager || {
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
    getItem: function(key, defaultValue = null) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (error) {
        console.error('获取数据失败:', error);
        return defaultValue;
      }
    },
    
    // 保存数据
    setItem: function(key, value) {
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
    exportAllData: function() {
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
    importData: function(jsonData) {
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
  
  console.log('3. StorageManager定义完成');
  console.log('4. StorageManager.KEYS:', window.StorageManager.KEYS);
  console.log('5. StorageManager.KEYS.BOOKS:', window.StorageManager.KEYS.BOOKS);
  
  // 2. 定义防抖函数
  console.log('6. 开始定义debounce函数');
  window.debounce = window.debounce || function(func, wait) {
    let timeout;
    return function() {
      const context = this;
      const args = arguments;
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(context, args), wait);
    };
  };
  
  console.log('7. debounce函数定义完成');
  
  // 3. 定义BookManager类 - 确保它存在于全局作用域中
  console.log('8. 开始定义BookManager类');
  window.BookManager = window.BookManager || class BookManager {
    constructor() {
      console.log('9. BookManager构造函数开始执行');
      console.log('10. 访问window.StorageManager:', window.StorageManager);
      
      // 使用try-catch包装关键访问，确保即使出错也能继续执行
      try {
        this.storageKey = window.StorageManager.KEYS.BOOKS;
        console.log('11. storageKey设置成功:', this.storageKey);
      } catch (e) {
        console.log('11. storageKey设置失败，使用备选键:', e.message);
        // 使用硬编码的存储键作为备选
        this.storageKey = 'personal_growth_books';
        console.log('12. 使用备选storageKey:', this.storageKey);
      }
      
      this.books = this.loadBooks();
      console.log('13. 书籍数据加载完成，数量:', this.books.length);
      
      this.viewMode = localStorage.getItem('books_view_mode') || 'list';
      console.log('14. 视图模式设置为:', this.viewMode);
    }

    // 从localStorage加载书籍数据
    loadBooks() {
      console.log('15. loadBooks方法执行');
      try {
        return window.StorageManager.getItem(this.storageKey, []);
      } catch (e) {
        console.log('15. loadBooks失败，返回空数组:', e.message);
        return [];
      }
    }

    // 保存书籍数据到localStorage
    saveBooks() {
      console.log('16. saveBooks方法执行');
      try {
        return window.StorageManager.setItem(this.storageKey, this.books);
      } catch (e) {
        console.log('16. saveBooks失败:', e.message);
        return false;
      }
    }

    // 获取所有书籍
    getAllBooks() {
      return this.books;
    }

    // 根据ID获取书籍
    getBookById(id) {
      return this.books.find(book => book.id === id);
    }

    // 添加新书
    addBook(bookData) {
      const newBook = {
        id: this.generateId(),
        title: bookData.title,
        author: bookData.author || '',
        coverUrl: bookData.coverUrl || '',
        rating: bookData.rating || 0,
        description: bookData.description || '',
        readDate: bookData.readDate || new Date().toISOString().split('T')[0],
        status: bookData.status || 'reading', // reading, finished, planned
        notes: []
      };
      
      this.books.push(newBook);
      this.saveBooks();
      return newBook;
    }

    // 更新书籍信息
    updateBook(id, bookData) {
      const index = this.books.findIndex(book => book.id === id);
      if (index !== -1) {
        this.books[index] = {
          ...this.books[index],
          ...bookData
        };
        this.saveBooks();
        return this.books[index];
      }
      return null;
    }

    // 删除书籍
    deleteBook(id) {
      const index = this.books.findIndex(book => book.id === id);
      if (index !== -1) {
        this.books.splice(index, 1);
        this.saveBooks();
        return true;
      }
      return false;
    }

    // 添加笔记
    addNote(bookId, content) {
      const book = this.getBookById(bookId);
      if (book) {
        const newNote = {
          id: this.generateId(),
          content: content,
          timestamp: new Date().toISOString()
        };
        
        book.notes.push(newNote);
        this.saveBooks();
        return newNote;
      }
      return null;
    }

    // 更新笔记
    updateNote(bookId, noteId, newContent) {
      const book = this.getBookById(bookId);
      if (book) {
        const note = book.notes.find(note => note.id === noteId);
        if (note) {
          note.content = newContent;
          this.saveBooks();
          return note;
        }
      }
      return null;
    }

    // 删除笔记
    deleteNote(bookId, noteId) {
      const book = this.getBookById(bookId);
      if (book) {
        const noteIndex = book.notes.findIndex(note => note.id === noteId);
        if (noteIndex !== -1) {
          book.notes.splice(noteIndex, 1);
          this.saveBooks();
          return true;
        }
      }
      return false;
    }

    // 搜索书籍
    searchBooks(query) {
      if (!query || query.trim() === '') {
        return this.getAllBooks();
      }
      
      const searchTerm = query.toLowerCase().trim();
      return this.books.filter(book => {
        return (
          book.title.toLowerCase().includes(searchTerm) ||
          (book.author && book.author.toLowerCase().includes(searchTerm)) ||
          (book.description && book.description.toLowerCase().includes(searchTerm))
        );
      });
    }

    // 设置视图模式
    setViewMode(mode) {
      this.viewMode = mode;
      localStorage.setItem('books_view_mode', mode);
    }

    // 获取视图模式
    getViewMode() {
      return this.viewMode;
    }

    // 生成唯一ID
    generateId() {
      return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // 生成模拟书籍数据
    generateMockData() {
      // 模拟书籍数据
      const mockBooks = [
        {
          title: "活着",
          author: "余华",
          rating: 5,
          description: "讲述了农村人福贵悲惨的人生遭遇。福贵本是个阔少爷，可他嗜赌如命，终于赌光了家业，一贫如洗。他的父亲被他活活气死，母亲则在穷困中患了重病，福贵前去求药，却在途中被国民党抓去当壮丁。经过几年的辗转，他终于幸运地被释放回家，却发现母亲早已去世，妻子家珍含辛茹苦地养大了一双儿女。但命运的不公似乎永远没有结束...",
          readDate: "2023-04-05",
          status: "finished"
        },
        {
          title: "百年孤独",
          author: "加西亚·马尔克斯",
          rating: 4,
          description: "作品描写了布恩迪亚家族七代人的传奇故事，以及加勒比海沿岸小镇马孔多的百年兴衰，反映了拉丁美洲一个世纪以来风云变幻的历史。作品融入神话传说、民间故事、宗教典故等神秘因素，巧妙地糅合了现实与虚幻...",
          readDate: "2023-06-30",
          status: "reading"
        },
        {
          title: "追风筝的人",
          author: "卡勒德·胡赛尼",
          rating: 5,
          description: "12岁的阿富汗富家少爷阿米尔与他父亲仆人儿子哈桑之间的友情故事，作者以温暖细腻的笔法勾勒人性的本质与救赎，读来令人荡气回肠。",
          readDate: "2023-04-28",
          status: "finished"
        },
        {
          title: "围城",
          author: "钱钟书",
          rating: 5,
          description: "《围城》是中国现代文学史上一部风格独特的讽刺小说。被誉为'新儒林外史'。小说塑造了抗战开初一类知识分子的群像，生动反映了在国家特定时期，特殊人群的行为操守、以及困惑。从另一个角度记述了当时中国知识分子的风貌。",
          readDate: "2023-05-20",
          status: "finished"
        }
      ];

      // 检查是否已有数据
      if (this.books.length === 0) {
        console.log('17. 开始生成模拟数据');
        // 添加书籍和笔记
        mockBooks.forEach(bookData => {
          const book = this.addBook(bookData);
          
          // 为每本书添加一些笔记
          const noteCount = Math.floor(Math.random() * 3) + 2; // 2-4条笔记
          for (let i = 0; i < noteCount; i++) {
            // 简单的笔记内容
            let noteContent = `第${i + 1}次阅读《${bookData.title}》的笔记。`;
            this.addNote(book.id, noteContent);
          }
        });
        
        console.log('18. 模拟数据生成完成');
      }
    }
  };
  
  console.log('19. BookManager类定义完成');
  
  console.log('20. books.fixed.js 脚本执行完成');
})();