/**
 * 旅程详情页JavaScript
 * 实现旅程详情展示、照片管理、编辑和删除功能
 */

// 当前旅程数据
let currentTrip = null;
let currentRating = 0;

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取URL参数中的旅程ID
    const tripId = getTripIdFromUrl();
    
    if (!tripId) {
        alert('无效的旅程ID');
        window.location.href = 'trips.html';
        return;
    }
    
    // 加载旅程详情
    loadTripDetails(tripId);
    
    // 初始化事件监听
    initEventListeners();
});

/**
 * 从URL获取旅程ID
 */
function getTripIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    return id ? parseInt(id) : null;
}

/**
 * 加载旅程详情
 */
function loadTripDetails(tripId) {
    const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
    currentTrip = trips.find(trip => trip.id === tripId);
    
    if (!currentTrip) {
        alert('未找到指定的旅程记录');
        window.location.href = 'trips.html';
        return;
    }
    
    // 显示旅程信息
    displayTripDetails();
    
    // 渲染照片瀑布流
    renderPhotoMasonry();
}

/**
 * 显示旅程详情
 */
function displayTripDetails() {
    document.getElementById('province-title').textContent = currentTrip.province;
    document.getElementById('trip-time-display').textContent = formatTripTime(currentTrip.time);
    document.getElementById('travel-mates-display').textContent = currentTrip.travelMates || '--';
    document.getElementById('trip-notes-display').textContent = currentTrip.notes || '--';
    
    // 显示喜欢程度
    const likeDegreeDisplay = document.getElementById('like-degree-display');
    likeDegreeDisplay.innerHTML = getRatingStars(currentTrip.likeDegree);
}

/**
 * 格式化旅行时间
 */
function formatTripTime(time) {
    if (!time) return '';
    const date = new Date(time);
    return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}

/**
 * 获取评分星星HTML
 */
function getRatingStars(degree) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        stars += i < degree ? '<i class="fas fa-star active"></i>' : '<i class="fas fa-star inactive"></i>';
    }
    return stars;
}

/**
 * 渲染照片瀑布流
 */
function renderPhotoMasonry() {
    const masonryGrid = document.getElementById('photo-masonry');
    
    if (!currentTrip.photos || currentTrip.photos.length === 0) {
        masonryGrid.innerHTML = '<p class="no-photos">暂无照片，点击添加照片按钮上传</p>';
        return;
    }
    
    // 清空容器
    masonryGrid.innerHTML = '';
    
    // 渲染照片
    currentTrip.photos.forEach((photo, index) => {
        const photoItem = document.createElement('div');
        photoItem.className = 'masonry-item';
        photoItem.innerHTML = `
            <img src="${photo}" alt="旅行照片 ${index + 1}" class="gallery-photo">
            <button class="delete-photo-btn" data-index="${index}">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;
        
        masonryGrid.appendChild(photoItem);
    });
    
    // 添加照片点击事件
    document.querySelectorAll('.gallery-photo').forEach(photo => {
        photo.addEventListener('click', function() {
            showLargePhoto(this.src);
        });
    });
    
    // 添加删除照片事件
    document.querySelectorAll('.delete-photo-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止事件冒泡
            const index = parseInt(this.getAttribute('data-index'));
            deletePhoto(index);
        });
    });
}

/**
 * 显示大图照片
 */
function showLargePhoto(src) {
    const modal = document.getElementById('photo-viewer-modal');
    const largePhoto = document.getElementById('large-photo');
    
    largePhoto.src = src;
    modal.style.display = 'block';
    
    // 关闭弹窗
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // 点击外部关闭
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

/**
 * 删除照片
 */
function deletePhoto(index) {
    if (confirm('确定要删除这张照片吗？')) {
        currentTrip.photos.splice(index, 1);
        
        // 保存更新后的旅程数据
        saveCurrentTrip();
        
        // 重新渲染照片瀑布流
        renderPhotoMasonry();
    }
}

/**
 * 保存当前旅程数据
 */
function saveCurrentTrip() {
    const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
    const index = trips.findIndex(trip => trip.id === currentTrip.id);
    
    if (index !== -1) {
        trips[index] = currentTrip;
        StorageManager.setItem(StorageManager.KEYS.TRIPS, trips);
    }
}

/**
 * 初始化事件监听
 */
function initEventListeners() {
    // 返回按钮事件
    document.getElementById('back-btn').addEventListener('click', function() {
        window.location.href = 'trips.html';
    });
    
    // 添加照片按钮事件
    document.getElementById('add-photo-btn').addEventListener('click', function() {
        document.getElementById('photo-upload').click();
    });
    
    // 照片上传事件
    document.getElementById('photo-upload').addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            uploadPhoto(e.target.files[0]);
        }
    });
    
    // 编辑按钮事件
    document.getElementById('edit-trip-btn').addEventListener('click', function() {
        openEditModal();
    });
    
    // 删除按钮事件
    document.getElementById('delete-trip-btn').addEventListener('click', function() {
        openDeleteConfirmModal();
    });
    
    // 初始化编辑弹窗事件
    initEditModalEvents();
    
    // 初始化删除确认弹窗事件
    initDeleteConfirmModalEvents();
}

/**
 * 上传照片
 */
function uploadPhoto(file) {
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件');
        return;
    }
    
    // 读取文件并转换为DataURL
    const reader = new FileReader();
    reader.onload = function(e) {
        // 初始化photos数组（如果不存在）
        if (!currentTrip.photos) {
            currentTrip.photos = [];
        }
        
        // 添加照片
        currentTrip.photos.push(e.target.result);
        
        // 保存更新后的旅程数据
        saveCurrentTrip();
        
        // 重新渲染照片瀑布流
        renderPhotoMasonry();
        
        // 重置文件输入
        document.getElementById('photo-upload').value = '';
    };
    reader.readAsDataURL(file);
}

/**
 * 打开编辑弹窗
 */
function openEditModal() {
    const modal = document.getElementById('edit-trip-modal');
    
    // 填充表单数据
    document.getElementById('edit-province-name').value = currentTrip.province;
    document.getElementById('edit-trip-time').value = currentTrip.time;
    document.getElementById('edit-travel-mates').value = currentTrip.travelMates || '';
    document.getElementById('edit-trip-notes').value = currentTrip.notes || '';
    
    // 设置评分
    currentRating = currentTrip.likeDegree;
    updateEditRating(currentRating);
    
    // 显示弹窗
    modal.style.display = 'block';
}

/**
 * 初始化编辑弹窗事件
 */
function initEditModalEvents() {
    const modal = document.getElementById('edit-trip-modal');
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = document.getElementById('cancel-edit-trip');
    const confirmBtn = document.getElementById('confirm-edit-trip');
    const ratingStars = document.querySelectorAll('#edit-rating i');
    
    // 关闭弹窗
    function closeModal() {
        modal.style.display = 'none';
    }
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    // 点击外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // 确认保存
    confirmBtn.addEventListener('click', function() {
        saveEditedTrip();
    });
    
    // 评分星星事件
    ratingStars.forEach((star, index) => {
        star.addEventListener('click', function() {
            currentRating = index + 1;
            updateEditRating(currentRating);
        });
        
        star.addEventListener('mouseover', function() {
            highlightEditStars(index + 1);
        });
    });
    
    // 鼠标离开时恢复当前评分
    document.getElementById('edit-rating').addEventListener('mouseleave', function() {
        updateEditRating(currentRating);
    });
}

/**
 * 更新编辑弹窗中的评分显示
 */
function updateEditRating(rating) {
    const stars = document.querySelectorAll('#edit-rating i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
            star.classList.remove('inactive');
        } else {
            star.classList.remove('active');
            star.classList.add('inactive');
        }
    });
}

/**
 * 高亮编辑弹窗中的星星
 */
function highlightEditStars(rating) {
    const stars = document.querySelectorAll('#edit-rating i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('hover');
        } else {
            star.classList.remove('hover');
        }
    });
}

/**
 * 保存编辑后的旅程
 */
function saveEditedTrip() {
    const provinceName = document.getElementById('edit-province-name').value.trim();
    const tripTime = document.getElementById('edit-trip-time').value;
    const travelMates = document.getElementById('edit-travel-mates').value.trim();
    const tripNotes = document.getElementById('edit-trip-notes').value.trim();
    
    // 验证表单
    if (!provinceName || !tripTime) {
        alert('请填写必要的旅程信息');
        return;
    }
    
    // 更新旅程数据
    currentTrip.province = provinceName;
    currentTrip.provinceCode = provinceName; // 简化处理
    currentTrip.time = tripTime;
    currentTrip.likeDegree = currentRating;
    currentTrip.travelMates = travelMates;
    currentTrip.notes = tripNotes;
    
    // 保存更新后的旅程数据
    saveCurrentTrip();
    
    // 关闭弹窗
    document.getElementById('edit-trip-modal').style.display = 'none';
    
    // 更新页面显示
    displayTripDetails();
    
    // 显示成功提示
    alert('旅程信息已更新');
}

/**
 * 打开删除确认弹窗
 */
function openDeleteConfirmModal() {
    document.getElementById('delete-confirm-modal').style.display = 'block';
}

/**
 * 初始化删除确认弹窗事件
 */
function initDeleteConfirmModalEvents() {
    const modal = document.getElementById('delete-confirm-modal');
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = document.getElementById('cancel-delete');
    const confirmBtn = document.getElementById('confirm-delete');
    
    // 关闭弹窗
    function closeModal() {
        modal.style.display = 'none';
    }
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    // 点击外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // 确认删除
    confirmBtn.addEventListener('click', function() {
        deleteTrip();
    });
}

/**
 * 删除旅程
 */
function deleteTrip() {
    // 获取所有旅程数据
    const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
    
    // 过滤掉当前旅程
    const updatedTrips = trips.filter(trip => trip.id !== currentTrip.id);
    
    // 保存更新后的数据
    StorageManager.setItem(StorageManager.KEYS.TRIPS, updatedTrips);
    
    // 关闭弹窗
    document.getElementById('delete-confirm-modal').style.display = 'none';
    
    // 跳转到地图页面
    window.location.href = 'trips.html';
}