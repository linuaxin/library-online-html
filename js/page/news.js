// 新闻筛选功能
const initNewsFilter = () => {
    const filterButtons = getElements('.filter-group button');
    const newsItems = getElements('.news-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 更新按钮状态
            filterButtons.forEach(btn => btn.classList.remove('filter-active'));
            button.classList.add('filter-active');
            
            const category = button.getAttribute('data-category');
            
            // 筛选新闻
            newsItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
};

// 新闻搜索功能
const initNewsSearch = () => {
    const searchBtn = getElement('#searchBtn');
    const searchInput = getElement('#newsSearch');
    const newsItems = getElements('.news-item');
    
    const performSearch = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        newsItems.forEach(item => {
            const title = item.querySelector('h2 a').textContent.toLowerCase();
            const summary = item.querySelector('.news-summary').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || summary.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    };
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
};

// 分页功能
const initPagination = () => {
    const pageButtons = getElements('.page-btn');
    
    pageButtons.forEach(button => {
        button.addEventListener('click', () => {
            pageButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
};

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    initNewsFilter();
    initNewsSearch();
    initPagination();
});
