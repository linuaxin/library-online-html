// 显示登录用户手机号
const showUserPhone = () => {
    const userPhoneDisplay = document.getElementById('userPhoneDisplay');
    if (!userPhoneDisplay) return;

    const userPhone = localStorage.getItem('userPhone');
    if (userPhone) {
        userPhoneDisplay.textContent = '手机号: ' + userPhone;
        userPhoneDisplay.style.display = 'block'; // 显示手机号
    } else {
        userPhoneDisplay.style.display = 'none'; // 未登录则隐藏
    }
};

// 页面加载时执行
window.addEventListener('DOMContentLoaded', function() {
    showUserPhone();
    
    // 这里可以添加资源页面的其他初始化代码
    console.log('资源页面加载完成');
});
