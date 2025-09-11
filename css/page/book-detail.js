// 借阅按钮功能
const initBorrowButton = () => {
    const borrowBtn = getElement('.borrow-btn');
    
    if (borrowBtn) {
        borrowBtn.addEventListener('click', () => {
            const isLoggedIn = false;
            
            if (isLoggedIn) {
                alert('借阅成功！请前往服务台领取图书。');
            } else {
                if (confirm('您尚未登录，是否前往登录？')) {
                    window.location.href = 'login.html';
                }
            }
        });
    }
};

// 收藏按钮功能
const initCollectButton = () => {
    const collectBtn = getElement('.collect-btn');
    
    if (collectBtn) {
        collectBtn.addEventListener('click', () => {
            // 检查是否已登录
            const isLoggedIn = false;
            
            if (isLoggedIn) {
                if (collectBtn.classList.contains('collected')) {
                    collectBtn.classList.remove('collected');
                    collectBtn.innerHTML = '<i class="icon-star"></i> 收藏';
                    alert('已取消收藏');
                } else {
                    collectBtn.classList.add('collected');
                    collectBtn.innerHTML = '<i class="icon-star-filled"></i> 已收藏';
                    alert('收藏成功');
                }
            } else {
                if (confirm('您尚未登录，是否前往登录？')) {
                    window.location.href = 'login.html';
                }
            }
        });
    }
};

// 分享功能
const initShareButton = () => {
    const shareBtn = getElement('.share-btn');
    
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            alert('分享功能：可通过微信、微博等方式分享本书信息');
        });
    }
};

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    initBorrowButton();
    initCollectButton();
    initShareButton();
});
