// 本地存储封装
const storage = {
    get: (key) => {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    },
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    remove: (key) => {
        localStorage.removeItem(key);
    }
};

// 时间格式化函数
const formatTime = (date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
};

// 表单验证函数
const formValidate = {
    // 身份证号验证
    idCard: function(id) {
        const reg = /^\d{15}$|^\d{18}$|^\d{17}(\d|X|x)$/;
        return reg.test(id);
    },
    // 手机号验证
    phone: function(phone) {
        const reg = /^1[3-9]\d{9}$/;
        return reg.test(phone);
    },
    // 密码验证（至少6位）
    password: function(pwd) {
        return pwd.length >= 6;
    }
};

// 显示登录用户手机号
const showUserPhone = () => {
    const userPhoneDisplay = document.getElementById('userPhoneDisplay');
    if (!userPhoneDisplay) return;
    
    const userPhone = localStorage.getItem('userPhone');
    if (userPhone) {
        userPhoneDisplay.textContent = userPhone;
        userPhoneDisplay.style.display = 'block'; // 显示手机号
    } else {
        userPhoneDisplay.style.display = 'none'; // 未登录则隐藏
    }
};

// 页面加载时执行
window.addEventListener('DOMContentLoaded', showUserPhone);

