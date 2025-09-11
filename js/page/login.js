// 表单提交处理
const initFormSubmit = () => {
    console.log('初始化登录表单...');
    
    const accountForm = document.querySelector('form#account-form');
    
    if (!accountForm) {
        console.error('未找到登录表单！');
        return;
    }
    
    console.log('表单找到，绑定提交事件');

    accountForm.addEventListener('submit', (e) => {
        console.log('表单提交事件触发');

        // 获取三个输入字段的值
        const idCard = document.querySelector('#idCard').value.trim();
        const phone = document.querySelector('#phone').value.trim();
        const password = document.querySelector('#password').value.trim();

        console.log('输入值:', { idCard, phone, password });

        // 验证输入完整性
        if (!idCard) {
            alert('请输入身份证号');
            return;
        }
        if (!phone) {
            alert('请输入手机号');
            return;
        }
        if (!password) {
            alert('请输入密码');
            return;
        }
        
        // 验证身份证号格式
        if (!formValidate.idCard(idCard)) {
            alert('请输入有效的18位身份证号');
            return;
        }
        
        // 验证手机号格式
        if (!formValidate.phone(phone)) {
            alert('请输入有效的手机号');
            return;
        }

        // 验证密码是否为身份证后 6 位
        const idCardLast6 = idCard.slice(-6).toUpperCase();
        const inputPassword = password.toUpperCase();
        
        console.log('比较密码:', { idCardLast6, inputPassword });
        
        if (inputPassword !== idCardLast6) {
            alert('密码错误，请输入身份证后 6 位');
            return;
        }

        // 模拟登录成功
        alert('登录成功！');
        // 存储用户手机号用于显示
        localStorage.setItem('userPhone', phone);
        window.location.href = 'index.html';
    });
};

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    console.log('页面加载完成，开始初始化');
    initFormSubmit();
    
    // 检查是否已登录，若已登录则显示手机号
    const userPhone = localStorage.getItem('userPhone');
    if (userPhone) {
        const phoneDisplay = document.querySelector('#userPhoneDisplay');
        if (phoneDisplay) {
            phoneDisplay.textContent = '手机号: ' + userPhone;
            phoneDisplay.style.display = 'block';
        }
    }
});
