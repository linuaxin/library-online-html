// 移动端导航菜单初始化
const initMobileNav = () => {
    const hamburger = document.querySelector('.hamburger');
    const mainNav = document.querySelector('.main-nav');
    
    if (hamburger && mainNav) {
        hamburger.addEventListener('click', function() {
            const isVisible = mainNav.style.display === 'block';
            mainNav.style.display = isVisible ? 'none' : 'block';
        });
    }
};

// 导航栏滚动效果初始化
const initNavScroll = () => {
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                header.style.background = 'rgba(255,255,255,0.95)';
            } else {
                header.style.boxShadow = 'none';
                header.style.background = 'white';
            }
        });
    }
};


// 通知数据
const notices = [
    { id: 1, title: "浙江省图书馆2024年新增收入：2035.59.01", date: "2024-09-01" },
    { id: 2, title: "浙江省图书馆2024年新增收入：2035.59.02", date: "2024-09-02" },
    { id: 3, title: "江苏省图书馆2024年新增收入：2035.59.03", date: "2024-09-03" },
    { id: 4, title: "江苏省图书馆2024年新增收入：2035.59.04", date: "2024-09-04" },
    { id: 5, title: "浙江省图书馆2024年新增收入：2035.59.05", date: "2024-09-05" },
    { id: 6, title: "浙江省图书馆2024年新增收入：2035.59.06", date: "2024-09-06" },
    { id: 7, title: "浙江省图书馆2024年新增收入：2035.59.07", date: "2024-09-07" }
];

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initNavScroll();
    // 渲染通知列表
    renderNoticeList();
    
    // 选项卡切换功能
    initTabs();
    
    // 搜索表单提交
    initSearchForm();
    
    // 日历交互
    initCalendar();
    const userPhone = localStorage.getItem('userPhone');
    if (userPhone) {
        const phoneDisplay = document.getElementById('userPhoneDisplay');
        if (phoneDisplay) {
            phoneDisplay.textContent = `手机号: ${userPhone}`;
            phoneDisplay.style.display = 'block';
        }
    }

    function initBookDetails() {
    const bookCards = document.querySelectorAll('.book-card');
    const viewDetailBtns = document.querySelectorAll('.view-details-btn');
    
    // 为整个卡片添加点击事件
    bookCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 防止点击按钮时触发两次
            if (e.target.classList.contains('view-details-btn')) return;
            
            const bookId = this.dataset.bookId;
            navigateToBookDetail(bookId);
        });
    });
    
    // 为查看详情按钮添加点击事件
    viewDetailBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止事件冒泡
            const bookId = this.closest('.book-card').dataset.bookId;
            navigateToBookDetail(bookId);
        });
    });
}

/**
 * 跳转到书籍详情页
 * @param {string} bookId - 书籍ID
 */
function navigateToBookDetail(bookId) {
    window.location.href = `detail.html?id=${bookId}`;
}

    
});

/**
 * 渲染通知列表
 */
function renderNoticeList() {
    const noticeList = document.getElementById('noticeList');
    
    if (!noticeList) return;
    
    // 清空现有内容
    noticeList.innerHTML = '';
    
    // 动态生成列表项
    notices.forEach(notice => {
        const li = document.createElement('li');
        li.textContent = `${notice.date} - ${notice.title}`;
        noticeList.appendChild(li);
    });
}

/**
 * 初始化选项卡功能
 */
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabContainer = this.closest('.recommend-tabs');
            if (!tabContainer) return;
            
            // 移除所有active类
            tabContainer.querySelectorAll('.tab-btn').forEach(tb => {
                tb.classList.remove('active');
            });
            
            // 添加active类到当前按钮
            this.classList.add('active');
            
            // 显示对应内容
            const tabName = this.dataset.tab;
            if (tabName) {
                const tabPanes = document.querySelectorAll('.tab-pane');
                tabPanes.forEach(pane => {
                    pane.classList.remove('active');
                });
                
                const targetPane = document.getElementById(tabName);
                if (targetPane) {
                    targetPane.classList.add('active');
                }
            }
        });
    });
}

/**
 * 初始化搜索表单
 */
function initSearchForm() {
    const searchForm = document.querySelector('.search-form');
    
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const searchInput = this.querySelector('.search-input');
        const query = searchInput.value.trim();
        
        if (query === '') {
            alert('请输入搜索内容');
            searchInput.focus();
            return;
        }
        
        // 保存搜索历史
        saveSearchHistory(query);
        
        // 在实际应用中，这里会跳转到搜索结果页
        alert(`搜索: ${query}`);
    });
}

/**
 * 保存搜索历史
 * @param {string} query
 */
function saveSearchHistory(query) {
    let history = storage.get('searchHistory') || [];
    
    // 避免重复添加
    if (!history.includes(query)) {
        history.unshift(query);
        // 只保留最近10条
        history = history.slice(0, 10);
        storage.set('searchHistory', history);
    }
}

/**
 * 初始化日历交互
 */
function initCalendar() {
    const calendarCells = document.querySelectorAll('.calendar-table td');
    
    calendarCells.forEach(cell => {
        cell.addEventListener('click', function() {
            // 移除之前选中的日期
            document.querySelectorAll('.calendar-table td.selected').forEach(item => {
                item.classList.remove('selected');
            });
            
            // 添加选中样式
            this.classList.add('selected');
            
            // 获取选中的日期
            const day = this.textContent;
            if (day) {
                // 在实际应用中，这里会显示该日期的活动详情
                console.log(`选中日期: 9月${day}日`);
            }
        });
    });
}
