/**
 * 旅程模块主页面JavaScript
 * 实现中国地图显示、旅程管理和地图交互功能
 */

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 检查并初始化模拟数据
    initMockData();
    
    // 初始化地图
    initChinaMap();
    
    // 初始化弹窗事件
    initModalEvents();
    
    // 初始化评分功能
    initRating();
    
    // 渲染旅程列表
    renderTripList();
});

/**
 * 初始化模拟数据
 * 在localStorage中没有数据时，添加一些模拟旅程数据
 */
function initMockData() {
    const existingTrips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
    
    // 如果没有旅程数据，添加模拟数据
    if (existingTrips.length === 0) {
        const mockTrips = [
            {
                id: Date.now() + 1,
                province: '北京',
                provinceCode: '北京',
                time: '2023-05',
                likeDegree: 5,
                travelMates: '家人',
                notes: '北京是中国的首都，有着悠久的历史和丰富的文化遗产。游览了故宫、长城等著名景点，感受到了浓厚的历史氛围。',
                photos: [
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGZpbGw9IiM0YjU5NmQiIGZpbGwtb3BhY2l0eT0iMC4yIj4KICA8cGF0aCBkPSJNMjUsMjVIMTB2NzBoMTVWMjV6TTUwLDI1SDB2NzBoNTBWMjV6TTc1LDI1SDB2NzBoNzVWMjV6Ii8+CiAgPHBhdGggZD0iTTM1LDE1SDB2MTAwaDM1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KICA8cGF0aCBkPSJNNjUsMTVIMTB2MTAwaDU1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KPC9nPgoKPGRlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjMiLz4KPC9zdmc+',
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGZpbGw9IiNlM2U4ZmEiIGZpbGwtb3BhY2l0eT0iMC4yIj4KICA8cGF0aCBkPSJNMjUsMjVIMTB2NzBoMTVWMjV6TTUwLDI1SDB2NzBoNTBWMjV6TTc1LDI1SDB2NzBoNzVWMjV6Ii8+CiAgPHBhdGggZD0iTTM1LDE1SDB2MTAwaDM1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KICA8cGF0aCBkPSJNNjUsMTVIMTB2MTAwaDU1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KPC9nPgoKPGRlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjMiLz4KPC9zdmc+'
                ]
            },
            {
                id: Date.now() + 2,
                province: '上海',
                provinceCode: '上海',
                time: '2023-08',
                likeDegree: 4,
                travelMates: '朋友',
                notes: '上海是一座现代化的国际大都市，外滩的夜景令人难忘，东方明珠塔的高度令人惊叹。上海的美食也非常丰富。',
                photos: [
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGZpbGw9IiNiOGM3ZDQiIGZpbGwtb3BhY2l0eT0iMC4yIj4KICA8cGF0aCBkPSJNMjUsMjVIMTB2NzBoMTVWMjV6TTUwLDI1SDB2NzBoNTBWMjV6TTc1LDI1SDB2NzBoNzVWMjV6Ii8+CiAgPHBhdGggZD0iTTM1LDE1SDB2MTAwaDM1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KICA8cGF0aCBkPSJNNjUsMTVIMTB2MTAwaDU1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KPC9nPgoKPGRlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjMiLz4KPC9zdmc+'
                ]
            },
            {
                id: Date.now() + 3,
                province: '广东',
                provinceCode: '广东',
                time: '2023-12',
                likeDegree: 5,
                travelMates: '家人',
                notes: '广东的天气很温暖，粤菜非常美味。在广州塔上俯瞰整个城市，感觉很震撼。深圳的现代化程度也很高。',
                photos: [
                    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGZpbGw9IiM4MjQ2MGUiIGZpbGwtb3BhY2l0eT0iMC4yIj4KICA8cGF0aCBkPSJNMjUsMjVIMTB2NzBoMTVWMjV6TTUwLDI1SDB2NzBoNTBWMjV6TTc1LDI1SDB2NzBoNzVWMjV6Ii8+CiAgPHBhdGggZD0iTTM1LDE1SDB2MTAwaDM1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KICA8cGF0aCBkPSJNNjUsMTVIMTB2MTAwaDU1VjE1eiIgZmlsbD0iI2RkZCIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KPC9nPgoKPGRlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjMiLz4KPC9zdmc+'
                ]
            }
        ];
        
        StorageManager.setItem(StorageManager.KEYS.TRIPS, mockTrips);
    }
}

/**
 * 初始化中国地图
 */
function initChinaMap() {
    // 尝试获取地图容器
    const mapContainer = document.getElementById('china-map');
    if (!mapContainer) {
        console.error('地图容器未找到');
        return;
    }
    
    // 设置地图容器大小
    mapContainer.style.width = '100%';
    mapContainer.style.height = '500px';
    
    try {
        // 获取旅程数据
        const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
        
        // 创建一个简单的中国地图显示界面
        let mapHTML = `
            <div class="map-container">
                <h3>我的旅行足迹</h3>
                <div class="provinces-list">
        `;
        
        // 所有省份列表（简化版）
        const allProvinces = ['北京', '天津', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江', 
                             '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东', 
                             '河南', '湖北', '湖南', '广东', '广西', '海南', '重庆', 
                             '四川', '贵州', '云南', '西藏', '陕西', '甘肃', '青海', 
                             '宁夏', '新疆', '香港', '澳门', '台湾'];
        
        // 为每个省份创建一个按钮
        allProvinces.forEach(province => {
            // 检查该省份是否有旅程记录
            const hasTrip = trips.some(t => t.provinceCode === province);
            const trip = trips.find(t => t.provinceCode === province);
            
            let ratingHTML = '';
            if (trip) {
                ratingHTML = '<div class="province-rating">';
                for (let i = 0; i < trip.likeDegree; i++) {
                    ratingHTML += '★';
                }
                ratingHTML += '</div>';
            }
            
            mapHTML += `
                <button class="province-btn ${hasTrip ? 'has-trip' : ''}" 
                        data-province="${province}" 
                        data-trip-id="${trip ? trip.id : ''}" 
                        title="${trip ? `${province}\n旅行时间：${formatTripTime(trip.time)}\n喜欢程度：${trip.likeDegree}星` : province}">
                    ${province}
                    ${ratingHTML}
                </button>
            `;
        });
        
        mapHTML += `
                </div>
            </div>
        `;
        
        // 设置地图内容
        mapContainer.innerHTML = mapHTML;
        
        // 添加点击事件
        const provinceBtns = document.querySelectorAll('.province-btn');
        provinceBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tripId = this.getAttribute('data-trip-id');
                if (tripId) {
                    window.location.href = `trip-detail.html?id=${tripId}`;
                }
            });
        });
    } catch (error) {
        console.error('地图初始化失败:', error);
        mapContainer.innerHTML = '<div class="map-error">地图加载失败，请刷新页面重试</div>';
    }
}

/**
 * 获取省份的坐标
 */
function getProvinceCoord(provinceName) {
    const coords = {
        '北京': [116.407, 39.904],
        '上海': [121.473, 31.230],
        '广东': [113.264, 23.129],
        '江苏': [118.767, 32.041],
        '浙江': [120.155, 30.287],
        '山东': [117.000, 36.651],
        '河南': [113.665, 34.757],
        '四川': [104.065, 30.659],
        '湖北': [114.298, 30.584],
        '福建': [119.306, 26.075]
    };
    return coords[provinceName] || [105.000, 35.000]; // 默认坐标
}

/**
 * 根据喜欢程度获取颜色
 */
function getColorByDegree(degree) {
    const colors = ['#8FBC8F', '#90EE90', '#32CD32', '#228B22', '#006400'];
    return colors[degree - 1] || '#8FBC8F';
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
 * 初始化弹窗事件
 */
function initModalEvents() {
    const modal = document.getElementById('add-trip-modal');
    const addBtn = document.getElementById('add-trip-btn');
    const closeBtn = document.querySelector('#add-trip-modal .close-modal');
    const cancelBtn = document.getElementById('cancel-add-trip');
    const confirmBtn = document.getElementById('confirm-add-trip');
    
    // 打开弹窗
    addBtn.addEventListener('click', function() {
        modal.style.display = 'block';
        // 重置表单
        document.getElementById('add-trip-form').reset();
        resetRating();
    });
    
    // 关闭弹窗
    function closeModal() {
        modal.style.display = 'none';
    }
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    // 点击弹窗外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // 确认添加
    confirmBtn.addEventListener('click', function() {
        addNewTrip();
    });
}

/**
 * 初始化评分功能
 */
function initRating() {
    const stars = document.querySelectorAll('.rating i');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-index')) + 1;
            updateRating(rating);
        });
        
        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.getAttribute('data-index')) + 1;
            highlightStars(rating);
        });
    });
    
    // 鼠标离开时恢复当前评分
    document.querySelector('.rating').addEventListener('mouseleave', function() {
        const currentRating = getCurrentRating();
        updateRating(currentRating);
    });
}

/**
 * 重置评分
 */
function resetRating() {
    updateRating(0);
}

/**
 * 获取当前评分
 */
function getCurrentRating() {
    const stars = document.querySelectorAll('.rating i');
    for (let i = stars.length - 1; i >= 0; i--) {
        if (stars[i].classList.contains('active')) {
            return i + 1;
        }
    }
    return 0;
}

/**
 * 更新评分显示
 */
function updateRating(rating) {
    const stars = document.querySelectorAll('.rating i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
            star.classList.remove('inactive');
        } else {
            star.classList.remove('active');
            star.classList.add('inactive');
        }
        star.setAttribute('data-index', index);
    });
}

/**
 * 高亮显示星星
 */
function highlightStars(rating) {
    const stars = document.querySelectorAll('.rating i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('hover');
        } else {
            star.classList.remove('hover');
        }
    });
}

/**
 * 添加新旅程
 */
function addNewTrip() {
    const provinceName = document.getElementById('province-name').value.trim();
    const tripTime = document.getElementById('trip-time').value;
    const likeDegree = getCurrentRating();
    const travelMates = document.getElementById('travel-mates').value.trim();
    const tripNotes = document.getElementById('trip-notes').value.trim();
    
    // 验证表单
    if (!provinceName || !tripTime || likeDegree === 0) {
        alert('请填写必要的旅程信息');
        return;
    }
    
    // 创建新旅程对象
    const newTrip = {
        id: Date.now(),
        province: provinceName,
        provinceCode: provinceName, // 简化处理，实际应用中可能需要映射
        time: tripTime,
        likeDegree: likeDegree,
        travelMates: travelMates,
        notes: tripNotes,
        photos: []
    };
    
    // 获取现有旅程数据
    const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
    
    // 添加新旅程
    trips.push(newTrip);
    
    // 保存数据
    StorageManager.setItem(StorageManager.KEYS.TRIPS, trips);
    
    // 关闭弹窗
    document.getElementById('add-trip-modal').style.display = 'none';
    
    // 刷新地图和列表
    initChinaMap();
    renderTripList();
    
    // 显示成功提示
    alert('旅程添加成功！');
}

/**
 * 渲染旅程列表
 */
function renderTripList() {
    const tripListContainer = document.getElementById('trip-list');
    if (!tripListContainer) return;
    
    // 获取旅程数据
    const trips = StorageManager.getItem(StorageManager.KEYS.TRIPS, []);
    
    if (trips.length === 0) {
        tripListContainer.innerHTML = '<p class="no-data">暂无旅程记录</p>';
        return;
    }
    
    // 清空容器
    tripListContainer.innerHTML = '';
    
    // 渲染旅程卡片
    trips.forEach(trip => {
        const tripCard = document.createElement('div');
        tripCard.className = 'trip-card';
        tripCard.innerHTML = `
            <div class="trip-card-header">
                <h3>${trip.province}</h3>
                <span class="trip-time">${formatTripTime(trip.time)}</span>
            </div>
            <div class="trip-card-body">
                <div class="trip-rating">
                    ${getRatingStars(trip.likeDegree)}
                </div>
                ${trip.photos.length > 0 ? `
                <div class="trip-preview">
                    <img src="${trip.photos[0]}" alt="${trip.province}">
                </div>
                ` : ''}
                ${trip.notes ? `
                <p class="trip-notes">${truncateText(trip.notes, 100)}</p>
                ` : ''}
            </div>
            <div class="trip-card-footer">
                <button class="btn-secondary view-trip" data-id="${trip.id}">
                    查看详情
                </button>
            </div>
        `;
        
        tripListContainer.appendChild(tripCard);
    });
    
    // 添加查看详情事件
    document.querySelectorAll('.view-trip').forEach(button => {
        button.addEventListener('click', function() {
            const tripId = parseInt(this.getAttribute('data-id'));
            window.location.href = `trip-detail.html?id=${tripId}`;
        });
    });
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
 * 截断文本
 */
function truncateText(text, maxLength) {
    if (text.length <= maxLength) {
        return text;
    }
    return text.substring(0, maxLength) + '...';
}