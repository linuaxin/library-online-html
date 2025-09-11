// 表单提交处理
const initFeedbackForm = () => {
    const form = getElement('#feedbackForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const content = getElement('#feedback-content').value;
        const verifyCode = getElement('#feedback-verify').value;
        
        // 简单验证
        if (!content) {
            alert('请输入反馈内容');
            return;
        }
        
        if (!verifyCode) {
            alert('请输入验证码');
            return;
        }
        
        // 模拟提交成功
        alert('感谢您的反馈！我们会尽快处理并回复您。');
        form.reset();
    });
};

// 平滑滚动
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
};

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    initFeedbackForm();
    initSmoothScroll();
});


